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
var HD=(()=>{var fl=Object.defineProperty;var up=Object.getOwnPropertyDescriptor;var fp=Object.getOwnPropertyNames;var dp=Object.prototype.hasOwnProperty;var pp=(n,t)=>{for(var e in t)fl(n,e,{get:t[e],enumerable:!0})},mp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of fp(t))!dp.call(n,s)&&s!==e&&fl(n,s,{get:()=>t[s],enumerable:!(i=up(t,s))||i.enumerable});return n};var gp=n=>mp(fl({},"__esModule",{value:!0}),n);var J_={};pp(J_,{X:()=>Ue,Z:()=>Fe,choreography:()=>Wd,clear:()=>un,create:()=>Z_,ground:()=>mn,maps:()=>Ze,route:()=>du,sampleDuel:()=>Xd,screen:()=>Yi,setBridge:()=>cu,snap:()=>fu,strideLength:()=>jr,textures:()=>yd,walkable:()=>$s});var Ue=n=>(n-800)/90,Fe=n=>(n-530)/49,Yi=(n,t)=>({x:n*90+800,y:t*49+530}),ce=(n,t,e,i,s=0,r="stone",a=s)=>({l:n,n:t,r:e,b:i,h:s,mat:r,end:a}),nn=(n,t,e,i,s,r=0,a="brick")=>ce(n,t,e,i,s,a,r),ru=n=>({tiles:[ce(-6,-6,6,3,0,n?"walnut":"indigo"),nn(-1.65,3,1.65,5,0,-.9,"wood"),ce(-4,5,4,8,-.9,"wood")],blocks:[...n?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]],[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),Ze={quay:{tiles:[ce(-13,-3,13,5,0,"stone"),ce(-2,5,2,10.6,0,"wood"),ce(2,7.4,7.6,10.6,0,"wood"),ce(-7.6,7.4,-2,10.6,0,"wood"),ce(-6.1,5,-3.85,7.4,0,"wood"),ce(3.85,5,6.1,7.4,0,"wood"),ce(-13,-5,-9,-3),ce(9,-5,13,-3),nn(-2.22,-8,2.22,-3,2.4),nn(-12.7,-8,-9.25,-5,2.4),nn(9.25,-8,12.7,-5,2.4),ce(-13,-14,13,-8,2.4,"cobble"),nn(-5.6,-17,-2.35,-14,3.9,2.4),ce(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[ce(-9.27,-4,9.27,4,0,"walnut"),nn(-1.3,4,1.3,6.75,0,-1.4,"wood"),ce(-9,6.75,8.75,11,-1.4,"walnut"),nn(-4.55,4,-2.38,6.75,0,-1.4,"wood")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[ce(-10,-3.38,10,3.38,0,"slate"),nn(-10,3.38,-7.9,6.1,0,-1.5,"brass"),nn(7.9,3.38,10,6.1,0,-1.5,"brass"),ce(-10,6.1,10,9.4,-1.5,"wood"),ce(-1.55,3.38,1.55,6.1,0,"slate",-1.5),ce(-2,9.4,2,11.5,-1.5,"indigo")],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[ce(-12,-2,-5,8,0,"moss"),ce(5,-2,12,8,0,"moss"),ce(-5,4.55,5,7.22,0,"wood"),ce(-1.82,1.04,1.82,4.55,0,"indigo"),nn(-10.8,-6,-7.5,-2,2.1,0,"moss"),nn(6.72,-6,9.93,-2,2.1,0,"moss"),ce(-12,-11,-4,-6,2.1,"moss"),ce(4,-11.5,12,-6,2.1,"moss"),ce(-4,-9.59,4,-6.44,2.1,"wood"),nn(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),ce(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[ce(-9.7,0,9.7,8,0,"slate"),nn(-2.95,-4,2.95,0,1.8,0),ce(-8,-8,8,-4,1.8,"slate"),nn(-5.96,-11,-3,-8,3.4,1.8),nn(3,-11,5.96,-8,3.4,1.8),ce(-7.2,-15.6,7.2,-11,3.4,"slate"),nn(-1.59,-11,1.59,-8,3.4,1.8,"indigo")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},clock:ru(!0),customs:ru(!1)},ou=Ze.pass.tiles,au=ou.concat([{...ce(12,2.63,15.6,4.83,0,"indigo"),moving:!0},{...ce(15.6,1.95,18.3,5.36,0,"moss"),moving:!0}]);Ze.pass.tiles=au;function cu(n){let t=n?au:ou;Ze.pass.tiles!==t&&(Ze.pass.tiles=t,Jo.delete("pass"))}var lu=({l:n,n:t,r:e,b:i},s,r)=>s>=n-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=i+1e-7,$o=(n,t)=>n.h+(n.end-n.h)*(t-n.n)/(n.b-n.n);function jr(n,t,e,i,s){let r=1.38+.5*s,a=r;for(let o of Ze[n].tiles){if(o.h===o.end||t<o.l||t>o.r)continue;let c=Math.max(0,1-Math.max(0,o.n-e,e-o.b)/.67),l=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,l*2*(1+s)/Math.max(.01,Math.abs(i)));a=Math.min(a,r+(h-r)*c*c*(3-2*c))}return a}function mn(n,t,e){let i=Ze[n]?.tiles.find(s=>lu(s,t,e));return i?$o(i,e):0}function $s(n,t,e){let i=Ze[n];if(i.blocks.some(([s,r,a,o])=>t>=s-.21&&t<=a+.21&&e>=r-.21&&e<=o+.21))return!1;for(let[s,r]of xp)if(!i.tiles.some(a=>lu(a,t+s,e+r)))return!1;return!0}var xp=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],hu={};for(let[n,t]of Object.entries(Ze)){let e=new Set,i=new Set;for(let{l:s,n:r,r:a,b:o}of t.tiles)for(let c of[-.25,0,.25])e.add(s+c),e.add(a+c),i.add(r+c),i.add(o+c);for(let[s,r,a,o]of t.blocks)e.add(s-.21),e.add(a+.21),i.add(r-.21),i.add(o+.21);hu[n]=[[...e],[...i]]}function un(n,t,e,i,s){if(!$s(n,i,s))return!1;let r=i-t,a=s-e,[o,c]=hu[n],l=[0,1];if(r)for(let h of o){let f=(h-t)/r;f>0&&f<1&&l.push(f)}if(a)for(let h of c){let f=(h-e)/a;f>0&&f<1&&l.push(f)}l.sort((h,f)=>h-f);for(let h=1;h<l.length;h++){let f=(l[h-1]+l[h])*.5;if(!$s(n,t+r*f,e+a*f))return!1}return!0}var Jo=new Map,_p=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function uu(n){if(Jo.has(n))return Jo.get(n);let t=[],e=new Map,i=(r,a)=>a*512+r,s=Ze[n].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)$s(n,r/4,a/4)&&(e.set(i(r,a),t.length),t.push({x:r/4,z:a/4,edges:[]}));for(let r of t)for(let[a,o]of _p){let c=e.get(i(4*r.x+a,4*r.z+o));c!==void 0&&un(n,r.x,r.z,t[c].x,t[c].z)&&r.edges.push([c,a*o?Math.SQRT2:1])}return Jo.set(n,t),t}function dl(n,t,e){let i=1/0,s=0;for(let r=0;r<n.length;r++){let a=(n[r].x-t)**2+(n[r].z-e)**2;a<i&&(i=a,s=r)}return s}function fu(n,t,e){if($s(n,t,e))return Yi(t,e);let i=uu(n),s=i[dl(i,t,e)];return Yi(s.x,s.z)}function du(n,t,e){let i=Ue(t.x),s=Fe(t.y),r=Ue(e.x),a=Fe(e.y);if(un(n,i,s,r,a))return[Yi(r,a)];let o=uu(n),c=dl(o,i,s),l=dl(o,r,a),h=new Int32Array(o.length).fill(-1),f=new Float64Array(o.length).fill(1/0),d=new Uint8Array(o.length),u=new Map([[c,0]]);for(f[c]=0;u.size;){let m,v=1/0;for(let[_,y]of u)y<v&&(m=_,v=y);if(m===l)break;u.delete(m),d[m]=1;for(let[_,y]of o[m].edges){let b=f[m]+y;d[_]||b>=f[_]||(f[_]=b,h[_]=m,u.set(_,b+Math.hypot(o[_].x-o[l].x,o[_].z-o[l].z)*4))}}if(!Number.isFinite(f[l]))return[];let p=[{x:r,z:a}];for(let m=l;m!==-1;m=h[m])p.push(o[m]);let x=[],g={x:i,z:s};for(;p.length;){let m=p.findIndex(v=>un(n,g.x,g.z,v.x,v.z));if(m<0)return[];g=p[m],x.push(Yi(g.x,g.z)),p.length=m}return x}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $u=0,Ql=1,ju=2;var th=1,ec=2,mi=3,Cn=0,je=1,Ye=2,Bi=0,Ms=1,Hn=2,eh=3,nh=4,Ku=5,ts=100,Qu=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,wa=204,Ta=205,cf=206,lf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,nc=0,ic=1,sc=2,Ss=3,rc=4,oc=5,Rr=6,ac=7,Ro=0,xf=1,_f=2,Oi=0,vf=1,yf=2,bf=3,Mf=4,Sf=5,wf=6,Tf=7,Hl="attached",Ef="detached",ih=300,Fs=301,Bs=302,cc=303,lc=304,Io=306,mr=1e3,fi=1001,Ea=1002,on=1003,Af=1004;var Po=1005;var dn=1006,hc=1007;var rs=1008;var Pn=1009,sh=1010,rh=1011,Ir=1012,uc=1013,os=1014,Wn=1015,gi=1016,fc=1017,dc=1018,Pr=1020,oh=35902,ah=35899,ch=1021,lh=1022,Ln=1023,gr=1026,Lr=1027,pc=1028,mc=1029,hh=1030,gc=1031;var xc=1033,Lo=33776,Do=33777,Uo=33778,No=33779,_c=35840,vc=35841,yc=35842,bc=35843,Mc=36196,Sc=37492,wc=37496,Tc=37808,Ec=37809,Ac=37810,Cc=37811,Rc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Bc=37820,Oc=37821,kc=36492,zc=36494,Vc=36495,Gc=36283,Hc=36284,Wc=36285,Xc=36286;var fo=2300,Aa=2301,Sa=2302,Wl=2400,Xl=2401,ql=2402;var Cf=3200,qc=3201;var Yc=0,Rf=1,ki="",Je="srgb",ws="srgb-linear",po="linear",pe="srgb";var bs=7680;var Yl=519,If=512,Pf=513,Lf=514,uh=515,Df=516,Uf=517,Nf=518,Ff=519,Ca=35044,Fo=35048;var fh="300 es",ii=2e3,mo=2001;var Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,co=Math.PI/180,xr=180/Math.PI;function di(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function dh(n,t){return(n%t+t)%t}function vp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function yp(n,t,e){return n!==t?(e-n)/(t-n):0}function lo(n,t,e){return(1-e)*n+e*t}function bp(n,t,e,i){return lo(n,t,1-Math.exp(-e*i))}function Mp(n,t=1){return t-Math.abs(dh(n,t*2)-t)}function Sp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Tp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ep(n,t){return n+Math.random()*(t-n)}function Ap(n){return n*(.5-Math.random())}function Cp(n){n!==void 0&&(pu=n);let t=pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(n){return n*co}function Ip(n){return n*xr}function Pp(n){return(n&n-1)===0&&n!==0}function Lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Up(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Te={DEG2RAD:co,RAD2DEG:xr,generateUUID:di,clamp:ee,euclideanModulo:dh,mapLinear:vp,inverseLerp:yp,lerp:lo,damp:bp,pingpong:Mp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Cp,degToRad:Rp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Up,normalize:de,denormalize:ni},Pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==p){let g=1-o,m=c*d+l*u+h*p+f*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,m*v);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b}let y=o*v;if(c=c*g+d*y,l=l*g+u*y,h=h*g+p*y,f=f*g+x*y,g===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-o*u,t[e+2]=l*p+h*u+o*d-c*f,t[e+3]=h*p-o*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),u=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new k,mu=new si,Kt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],b=s[2],w=s[5],I=s[8];return r[0]=a*x+o*v+c*b,r[3]=a*g+o*_+c*w,r[6]=a*m+o*y+c*I,r[1]=l*x+h*v+f*b,r[4]=l*g+h*_+f*w,r[7]=l*m+h*y+f*I,r[2]=d*x+u*v+p*b,r[5]=d*g+u*_+p*w,r[8]=d*m+u*y+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ml.makeScale(t,e)),this}rotate(t){return this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new Kt;function ph(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=go("canvas");return n.style.display="block",n}var gu={};function _r(n){n in gu||(gu[n]=!0,console.warn(n))}function Of(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:t,whitePoint:i,transfer:po,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var re=Np();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=go("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,xl=new k,$e=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fi,s=fi,r=dn,a=rs,o=Ln,c=Pn,l=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=di(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=ih;$e.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(u+1)/2,b=(m+1)/2,w=(h+d)/4,I=(f+x)/4,R=(p+g)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=I/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=I/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xo=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Ko.subVectors(this.max,Kr),Ks.subVectors(t.a,Kr),Qs.subVectors(t.b,Kr),tr.subVectors(t.c,Kr),Zi.subVectors(Qs,Ks),Ji.subVectors(tr,Qs),xs.subVectors(Ks,tr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-xs.y,xs.x,0];return!_l(e,Ks,Qs,tr,Ko)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,Ks,Qs,tr,Ko))?!1:(Qo.crossVectors(Zi,Ji),e=[Qo.x,Qo.y,Qo.z],_l(e,Ks,Qs,tr,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new k,new k,new k,new k,new k,new k,new k,new k],Qn=new k,jo=new ri,Ks=new k,Qs=new k,tr=new k,Zi=new k,Ji=new k,xs=new k,Kr=new k,Ko=new k,Qo=new k,_s=new k;function _l(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_s.fromArray(n,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Op=new ri,Qr=new k,vl=new k,oi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Op.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(vl)),this.expandByPoint(Qr.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ei=new k,yl=new k,ta=new k,$i=new k,bl=new k,ea=new k,Ml=new k,Ts=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=$i.dot(this.direction),c=-$i.dot(ta),l=$i.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*c-o,d=a*o-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yl).addScaledVector(ta,d),u}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){bl.subVectors(e,t),ea.subVectors(i,t),Ml.crossVectors(bl,ea);let a=this.direction.dot(Ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);let c=o*this.direction.dot(ea.crossVectors($i,ea));if(c<0)return null;let l=o*this.direction.dot(bl.cross($i));if(l<0||c+l>a)return null;let h=-o*$i.dot(Ml);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g)}set(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+u*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d+x*o,e[4]=p*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d-x*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*c,u=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,zp)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(i,En),ji.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(i,En)),ji.normalize(),na.crossVectors(En,ji),s[0]=ji.x,s[4]=na.x,s[8]=En.x,s[1]=ji.y,s[5]=na.y,s[9]=En.y,s[2]=ji.z,s[6]=na.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],b=i[15],w=s[0],I=s[4],R=s[8],M=s[12],S=s[1],O=s[5],C=s[9],T=s[13],E=s[2],L=s[6],P=s[10],B=s[14],N=s[3],z=s[7],G=s[11],Y=s[15];return r[0]=a*w+o*S+c*E+l*N,r[4]=a*I+o*O+c*L+l*z,r[8]=a*R+o*C+c*P+l*G,r[12]=a*M+o*T+c*B+l*Y,r[1]=h*w+f*S+d*E+u*N,r[5]=h*I+f*O+d*L+u*z,r[9]=h*R+f*C+d*P+u*G,r[13]=h*M+f*T+d*B+u*Y,r[2]=p*w+x*S+g*E+m*N,r[6]=p*I+x*O+g*L+m*z,r[10]=p*R+x*C+g*P+m*G,r[14]=p*M+x*T+g*B+m*Y,r[3]=v*w+_*S+y*E+b*N,r[7]=v*I+_*O+y*L+b*z,r[11]=v*R+_*C+y*P+b*G,r[15]=v*M+_*T+y*B+b*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*u-i*c*u)+x*(+e*c*u-e*l*d+r*a*d-s*a*u+s*l*h-r*c*h)+g*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+m*(-s*o*h-e*c*f+e*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*l-x*d*l+x*c*u-o*g*u-f*c*m+o*d*m,_=p*d*l-h*g*l-p*c*u+a*g*u+h*c*m-a*d*m,y=h*x*l-p*f*l+p*o*u-a*x*u-h*o*m+a*f*m,b=p*f*c-h*x*c-p*o*d+a*x*d+h*o*g-a*f*g,w=e*v+i*_+s*y+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=v*I,t[1]=(x*d*r-f*g*r-x*s*u+i*g*u+f*s*m-i*d*m)*I,t[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*m+i*c*m)*I,t[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*u-i*c*u)*I,t[4]=_*I,t[5]=(h*g*r-p*d*r+p*s*u-e*g*u-h*s*m+e*d*m)*I,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*I,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*u+e*c*u)*I,t[8]=y*I,t[9]=(p*f*r-h*x*r-p*i*u+e*x*u+h*i*m-e*f*m)*I,t[10]=(a*x*r-p*o*r+p*i*l-e*x*l-a*i*m+e*o*m)*I,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*I,t[12]=b*I,t[13]=(h*x*s-p*f*s+p*i*d-e*x*d-h*i*g+e*f*g)*I,t[14]=(p*o*s-a*x*s-p*i*c+e*x*c+a*i*g-e*o*g)*I,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=c*l,_=c*h,y=c*f,b=i.x,w=i.y,I=i.z;return s[0]=(1-(x+m))*b,s[1]=(u+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+_)*I,s[9]=(g-v)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),o=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,h=1/a,f=1/o;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===ii)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===mo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===ii)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===mo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},er=new k,ti=new $t,kp=new k(0,0,0),zp=new k(1,1,1),ji=new k,na=new k,En=new k,vu=new $t,yu=new si,xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,bu=new k,nr=new si,Ai=new $t,ia=new k,to=new k,Gp=new k,Hp=new si,Mu=new k(1,0,0),Su=new k(0,1,0),wu=new k(0,0,1),Tu={type:"added"},Wp={type:"removed"},ir={type:"childadded",child:null},Sl={type:"childremoved",child:null},we=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new xn,i=new si,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(to,ia,this.up):Ai.lookAt(ia,to,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ai),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new k(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new k,Ci=new k,wl=new k,Ri=new k,sr=new k,rr=new k,Eu=new k,Tl=new k,El=new k,Al=new k,Cl=new Qt,Rl=new Qt,Il=new Qt,Ii=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Ci.subVectors(i,e),wl.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ci),c=ei.dot(wl),l=Ci.dot(Ci),h=Ci.dot(wl),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cl.setScalar(0),Rl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Ci.subVectors(t,e),ei.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,i),rr.subVectors(r,i),Tl.subVectors(t,i);let c=sr.dot(Tl),l=rr.dot(Tl);if(c<=0&&l<=0)return e.copy(i);El.subVectors(t,s);let h=sr.dot(El),f=rr.dot(El);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(sr,a);Al.subVectors(t,r);let u=sr.dot(Al),p=rr.dot(Al);if(p>=0&&u<=p)return e.copy(r);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(rr,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Eu.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Eu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=dh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pl(a,r,t+1/3),this.g=Pl(a,r,t),this.b=Pl(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return re.workingToColorSpace(rn.copy(this),t),Math.round(ee(rn.r*255,0,255))*65536+Math.round(ee(rn.g*255,0,255))*256+Math.round(ee(rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Je){re.workingToColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(sa);let i=lo(Ki.h,sa.h,e),s=lo(Ki.s,sa.s,e),r=lo(Ki.l,sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ot;Ot.NAMES=kf;var Xp=0,ai=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Ms,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ta,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Cn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ta&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new k,ra=new Pt,qp=0,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ca,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ca&&(t.usage=this.usage),t}};var Es=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _o=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=0,kn=new $t,Ll=new we,or=new k,An=new ri,eo=new ri,qe=new k,me=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?_o:Es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(An.min,eo.min),An.expandByPoint(qe),qe.addVectors(An.max,eo.max),An.expandByPoint(qe)):(An.expandByPoint(eo.min),An.expandByPoint(eo.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(or.fromBufferAttribute(t,l),qe.add(or)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new k,c[R]=new k;let l=new k,h=new k,f=new k,d=new Pt,u=new Pt,p=new Pt,x=new k,g=new k;function m(R,M,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let O=1/(u.x*p.y-p.x*u.y);isFinite(O)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(O),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(O),o[R].add(x),o[M].add(x),o[S].add(x),c[R].add(g),c[M].add(g),c[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,M=v.length;R<M;++R){let S=v[R],O=S.start,C=S.count;for(let T=O,E=O+C;T<E;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let _=new k,y=new k,b=new k,w=new k;function I(R){b.fromBufferAttribute(s,R),w.copy(b);let M=o[R];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(w,M);let O=y.dot(c[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,M=v.length;R<M;++R){let S=v[R],O=S.start,C=S.count;for(let T=O,E=O+C;T<E;T+=3)I(t.getX(T+0)),I(t.getX(T+1)),I(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new ye(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new $t,vs=new Ts,oa=new oi,Cu=new k,aa=new k,ca=new k,la=new k,Dl=new k,ha=new k,Ru=new k,ua=new k,Pe=class extends we{constructor(t=new me,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Dl.fromBufferAttribute(f,t),a?ha.addScaledVector(Dl,h):ha.addScaledVector(Dl.sub(e),h))}e.add(ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(oa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(oa,Cu)===null||vs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let w=o.getX(y),I=o.getX(y+1),R=o.getX(y+2);s=fa(this,m,t,i,l,h,f,w,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=fa(this,a,t,i,l,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let w=y,I=y+1,R=y+2;s=fa(this,m,t,i,l,h,f,w,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=fa(this,a,t,i,l,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zp(n,t,e,i,s,r,a,o){let c;if(t.side===je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Cn,o),c===null)return null;ua.copy(o),ua.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ua);return l<e.near||l>e.far?null:{distance:l,point:ua.clone(),object:n}}function fa(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,aa),n.getVertexPosition(c,ca),n.getVertexPosition(l,la);let h=Zp(n,t,e,i,aa,ca,la,Ru);if(h){let f=new k;Ii.getBarycoord(Ru,aa,ca,la,f),s&&(h.uv=Ii.getInterpolatedAttribute(s,o,c,l,f,new Pt)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,c,l,f,new Pt)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Ii.getNormal(aa,ca,la,d.normal),h.face=d,h.barycoord=f}return h}var ue=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function p(x,g,m,v,_,y,b,w,I,R,M){let S=y/I,O=b/R,C=y/2,T=b/2,E=w/2,L=I+1,P=R+1,B=0,N=0,z=new k;for(let G=0;G<P;G++){let Y=G*O-T;for(let J=0;J<L;J++){let lt=J*S-C;z[x]=lt*v,z[g]=Y*_,z[m]=E,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),f.push(J/I),f.push(1-G/R),B+=1}}for(let G=0;G<R;G++)for(let Y=0;Y<I;Y++){let J=d+Y+L*G,lt=d+Y+L*(G+1),St=d+(Y+1)+L*(G+1),At=d+(Y+1)+L*G;c.push(J,lt,At),c.push(lt,St,At),N+=6}o.addGroup(u,N,M),u+=N,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function Jp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Zc={clone:Os,merge:ln},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new k,Iu=new Pt,Pu=new Pt,Ge=class extends vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,cr=1,La=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ar,cr,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ar,cr,t,e);r.layers=this.layers,this.add(r);let a=new Ge(ar,cr,t,e);a.layers=this.layers,this.add(a);let o=new Ge(ar,cr,t,e);o.layers=this.layers,this.add(o);let c=new Ge(ar,cr,t,e);c.layers=this.layers,this.add(c);let l=new Ge(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yo=class extends $e{constructor(t=[],e=Fs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Da=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=dn),new La(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pi=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var As=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ca,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new k,Mr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},es=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,no=new k,hr=new k,ur=new k,fr=new Pt,io=new Pt,zf=new $t,da=new k,so=new k,pa=new k,Lu=new Pt,Ul=new Pt,Du=new Pt,Rs=class extends we{constructor(t=new es){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bo(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Mr(i,3,0,!1)),lr.setAttribute("uv",new Mr(i,2,3,!1))}this.geometry=lr,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ma(da.set(-.5,-.5,0),ur,a,hr,s,r),ma(so.set(.5,-.5,0),ur,a,hr,s,r),ma(pa.set(.5,.5,0),ur,a,hr,s,r),Lu.set(0,0),Ul.set(1,0),Du.set(1,1);let o=t.ray.intersectTriangle(da,so,pa,!1,no);if(o===null&&(ma(so.set(-.5,.5,0),ur,a,hr,s,r),Ul.set(0,1),o=t.ray.intersectTriangle(da,pa,so,!1,no),o===null))return;let c=t.ray.origin.distanceTo(no);c<t.near||c>t.far||e.push({distance:c,point:no.clone(),uv:Ii.getInterpolation(no,da,so,pa,Lu,Ul,Du,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ma(n,t,e,i,s,r){fr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(io.x=r*fr.x-s*fr.y,io.y=s*fr.x+r*fr.y):io.copy(fr),n.copy(t),n.x+=io.x,n.y+=io.y,n.applyMatrix4(zf)}var Uu=new k,Nu=new Qt,Fu=new Qt,Qp=new k,Bu=new $t,ga=new k,Nl=new oi,Ou=new $t,Fl=new Ts,pi=class extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hl,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ga),this.boundingBox.expandByPoint(ga)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ga),this.boundingSphere.expandByPoint(ga)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(s),t.ray.intersectsSphere(Nl)!==!1&&(Ou.copy(s).invert(),Fl.copy(t.ray).applyMatrix4(Ou),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Hl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Nu.fromBufferAttribute(s.attributes.skinIndex,t),Fu.fromBufferAttribute(s.attributes.skinWeight,t),Uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Fu.getComponent(r);if(a!==0){let o=Nu.getComponent(r);Bu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Qp.copy(Uu).applyMatrix4(Bu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},an=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends $e{constructor(t=null,e=1,i=1,s,r,a,o,c,l=on,h=on,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new $t,tm=new $t,Ui=class n{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:tm;ku.multiplyMatrices(o,e[r]),ku.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Is(e,t,t,Ln,Wn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new an),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Sr=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new $t,zu=new $t,xa=[],Vu=new ri,em=new $t,ro=new Pe,oo=new oi,Ni=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),Vu.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),oo.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),zu.multiplyMatrices(i,dr),ro.matrixWorld=zu,ro.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,pc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new k,nm=new k,im=new Kt,zn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||im.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new oi,sm=new Pt(.5,.5),_a=new k,wr=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-a,u-h,m-p,b-v).normalize(),s[1].setComponents(l+a,u+h,m+p,b+v).normalize(),s[2].setComponents(l+o,u+f,m+x,b+_).normalize(),s[3].setComponents(l-o,u-f,m-x,b-_).normalize(),i)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,u-d,m-g,b-y).normalize();else if(s[4].setComponents(l-c,u-d,m-g,b-y).normalize(),e===ii)s[5].setComponents(l+c,u+d,m+g,b+y).normalize();else if(e===mo)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=sm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_a.x=s.normal.x>0?t.max.x:t.min.x,_a.y=s.normal.y>0?t.max.y:t.min.y,_a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ns=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new $t,Zl=new Ts,va=new oi,ya=new k,Ps=class extends we{constructor(t=new me,e=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Gu.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let g=l.getX(p);ya.fromBufferAttribute(f,g),Hu(ya,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)ya.fromBufferAttribute(f,p),Hu(ya,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(n,t,e,i,s,r,a){let o=Zl.distanceSqToPoint(n);if(o<e){let c=new k;Zl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Mo=class extends $e{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class extends $e{constructor(t,e,i=os,s,r,a,o=on,c=on,l,h=gr,f=1){if(h!==gr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},So=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var _n=class n extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new Pt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function v(){let y=new k,b=new k,w=0,I=(e-t)/i;for(let R=0;R<=r;R++){let M=[],S=R/r,O=S*(e-t)+t;for(let C=0;C<=s;C++){let T=C/s,E=T*c+o,L=Math.sin(E),P=Math.cos(E);b.x=O*L,b.y=-S*i+g,b.z=O*P,f.push(b.x,b.y,b.z),y.set(L,I,P).normalize(),d.push(y.x,y.y,y.z),u.push(T,1-S),M.push(p++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let S=x[M][R],O=x[M+1][R],C=x[M+1][R+1],T=x[M][R+1];(t>0||M!==0)&&(h.push(S,O,T),w+=3),(e>0||M!==r-1)&&(h.push(O,C,T),w+=3)}l.addGroup(m,w,0),m+=w}function _(y){let b=p,w=new Pt,I=new k,R=0,M=y===!0?t:e,S=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*S,0),d.push(0,S,0),u.push(.5,.5),p++;let O=p;for(let C=0;C<=s;C++){let E=C/s*c+o,L=Math.cos(E),P=Math.sin(E);I.x=M*P,I.y=g*S,I.z=M*L,f.push(I.x,I.y,I.z),d.push(0,S,0),w.x=L*.5+.5,w.y=P*.5*S+.5,u.push(w.x,w.y),p++}for(let C=0;C<s;C++){let T=b+C,E=O+C;y===!0?h.push(E,E+1,T):h.push(E+1,E,T),R+=3}l.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ua=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,y=new k,b=new k;for(let w=0;w<e.length;w+=3)u(e[w+0],_),u(e[w+1],y),u(e[w+2],b),c(_,y,b,v)}function c(v,_,y,b){let w=b+1,I=[];for(let R=0;R<=w;R++){I[R]=[];let M=v.clone().lerp(y,R/w),S=_.clone().lerp(y,R/w),O=w-R;for(let C=0;C<=O;C++)C===0&&R===w?I[R][C]=M:I[R][C]=M.clone().lerp(S,C/O)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){let S=Math.floor(M/2);M%2===0?(d(I[R][S+1]),d(I[R+1][S]),d(I[R][S])):(d(I[R][S+1]),d(I[R+1][S+1]),d(I[R+1][S]))}}function l(v){let _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;a.push(y,1-b)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],b=a[v+4],w=Math.max(_,y,b),I=Math.min(_,y,b);w>.9&&I<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new k,_=new k,y=new k,b=new k,w=new Pt,I=new Pt,R=new Pt;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),b.copy(v).add(_).add(y).divideScalar(3);let O=g(b);x(w,S+0,v,O),x(I,S+2,_,O),x(R,S+4,y,O)}}function x(v,_,y,b){b<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Pt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,c=new $t;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Na=class extends wo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ba=new k,Ol=new gh,kl=new gh,zl=new gh,Fa=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ol.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,x,g),kl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,x,g),zl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),kl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),zl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ol.calc(c),kl.calc(c),zl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function rm(n,t){let e=1-n;return e*e*t}function om(n,t){return 2*(1-n)*n*t}function am(n,t){return n*n*t}function ho(n,t,e,i){return rm(n,t)+om(n,e)+am(n,i)}function cm(n,t){let e=1-n;return e*e*e*t}function lm(n,t){let e=1-n;return 3*e*e*n*t}function hm(n,t){return 3*(1-n)*n*n*t}function um(n,t){return n*n*n*t}function uo(n,t,e,i,s){return cm(n,t)+lm(n,e)+hm(n,i)+um(n,s)}var Ba=class extends Vn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(uo(t,s.x,r.x,a.x,o.x),uo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Vn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(uo(t,s.x,r.x,a.x,o.x),uo(t,s.y,r.y,a.y,o.y),uo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Vn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Vn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Vn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fi=class extends Vn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y),ho(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Wu(o,c.x,l.x,h.x,f.x),Wu(o,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},fm=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Fa,CubicBezierCurve:Ba,CubicBezierCurve3:Oa,EllipseCurve:wo,LineCurve:ka,LineCurve3:za,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Fi,SplineCurve:Ga});var Gn=class n extends Ua{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vn=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let _=0;_<l;_++){let y=_*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let _=v+l*m,y=v+l*(m+1),b=v+1+l*(m+1),w=v+1+l*m;u.push(_,y,w),u.push(y,b,w)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Tr=class n extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,d=new k,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=0;m===0&&a===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let w=b/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(w+y,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],b=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&u.push(_,y,w),(m!==i-1||c<Math.PI)&&u.push(y,b,w)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ci=class n extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new k,f=new k,d=new k;for(let u=0;u<=i;u++)for(let p=0;p<=s;p++){let x=p/s*r,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=s;p++){let x=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,v=(s+1)*u+p;a.push(x,g,v),a.push(g,m,v)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ds=class n extends me{constructor(t=new Fi(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new Pt,h=new k,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],b=a.binormals[_];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,R=Math.sin(I),M=-Math.cos(I);c.x=M*y.x+R*b.x,c.y=M*y.y+R*b.y,c.z=M*y.z+R*b.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),I=(s+1)*_+y,R=(s+1)*(_-1)+y;p.push(b,w,R),p.push(w,I,R)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Be=class extends ai{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cn=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Er=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ma(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,o=2*e-i;break;case ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:a=t,c=2*i-e;break;case ql:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-u)*g+(1.5+u)*x+.5*p,y=u*g-u*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[l+b]+_*a[c+b]+y*a[f+b];return r}},Xa=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},qa=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&dm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Aa;var is=class extends In{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=fo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)si.slerpFlat(r,0,a,l-o,a,l,c);return r}},To=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends In{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=fo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};$a.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vf=new ja,Ka=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Eo=class extends Ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vl=new $t,Xu=new k,qu=new k,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yu=new $t,ao=new k,Gl=new k,Jl=class extends Qa{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ao.setFromMatrixPosition(t.matrixWorld),i.position.copy(ao),Gl.copy(i.position),Gl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Gl),i.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,i.coordinateSystem,i.reversedDepth)}},Ao=class extends Ar{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ns=class extends vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends Qa{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xh="\\[\\]\\.:\\/",pm=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",mm="[^"+xh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",_h),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),ym=new RegExp("^"+gm+xm+_m+vm+"$"),bm=["material","materials","bones","map"],jl=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=jl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Zu=new $t,Co=class{constructor(t,e,i=0,s=1/0){this.ray=new Ts(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return Kl(t,this,i,e),i.sort(Ju),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kl(t[s],this,i,e);return i.sort(Ju),i}};function Ju(n,t){return n.distance-t.distance}function Kl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],t,e,!0)}}function vh(n,t,e,i){let s=Mm(i);switch(e){case ch:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case hh:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case lh:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case yc:return Math.max(n,8)*Math.max(t,8)/2;case Mc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kc:case zc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(n){switch(n){case Pn:case sh:return{byteLength:1,components:1};case Ir:case rh:case gi:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case os:case uc:case Wn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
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
}`,te={alphahash_fragment:Cm,alphahash_pars_fragment:Rm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Um,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:Om,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Vm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:$m,common:jm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Qm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:b0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:w0,lights_physical_fragment:T0,lights_physical_pars_fragment:E0,lights_fragment_begin:A0,lights_fragment_maps:C0,lights_fragment_end:R0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:B0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:k0,morphinstance_vertex:z0,morphcolor_vertex:V0,morphnormal_vertex:G0,morphtarget_pars_vertex:H0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:o1,roughnessmap_fragment:a1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:h1,shadowmap_vertex:u1,shadowmask_pars_fragment:f1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:x1,specularmap_pars_fragment:_1,tonemapping_fragment:v1,tonemapping_pars_fragment:y1,transmission_fragment:b1,transmission_pars_fragment:M1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:E1,background_vert:A1,background_frag:C1,backgroundCube_vert:R1,backgroundCube_frag:I1,cube_vert:P1,cube_frag:L1,depth_vert:D1,depth_frag:U1,distanceRGBA_vert:N1,distanceRGBA_frag:F1,equirect_vert:B1,equirect_frag:O1,linedashed_vert:k1,linedashed_frag:z1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:X1,meshmatcap_frag:q1,meshnormal_vert:Y1,meshnormal_frag:Z1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:j1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},Rt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},xi={basic:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:ln([Rt.lights,Rt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};xi.physical={uniforms:ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Jc={r:0,b:0,g:0},ks=new xn,ag=new $t;function cg(n,t,e,i,s,r,a){let o=new Ot(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,b=p(_);b===null?m(o,c):b&&b.isColor&&(m(b,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===Io)?(h===void 0&&(h=new Pe(new ue(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Os(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(y.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(ks)),h.material.toneMapped=re.getTransfer(b.colorSpace)!==pe,(f!==b||d!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Pe(new vn(2,2),new He({name:"BackgroundMaterial",uniforms:Os(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Jc,mh(n)),i.buffers.color.setClear(Jc.r,Jc.g,Jc.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(o,c)},render:x,addToRenderList:g,dispose:v}}function lg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,O,C,T,E){let L=!1,P=f(T,C,O);r!==P&&(r=P,l(r.object)),L=u(S,T,C,E),L&&p(S,T,C,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,y(S,O,C,T),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,O,C){let T=C.wireframe===!0,E=i[S.id];E===void 0&&(E={},i[S.id]=E);let L=E[O.id];L===void 0&&(L={},E[O.id]=L);let P=L[T];return P===void 0&&(P=d(c()),L[T]=P),P}function d(S){let O=[],C=[],T=[];for(let E=0;E<e;E++)O[E]=0,C[E]=0,T[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:C,attributeDivisors:T,object:S,attributes:{},index:null}}function u(S,O,C,T){let E=r.attributes,L=O.attributes,P=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let G=E[N],Y=L[N];if(Y===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(S,O,C,T){let E={},L=O.attributes,P=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let G=L[N];G===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));let Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),E[N]=Y,P++}r.attributes=E,r.attributesNum=P,r.index=T}function x(){let S=r.newAttributes;for(let O=0,C=S.length;O<C;O++)S[O]=0}function g(S){m(S,0)}function m(S,O){let C=r.newAttributes,T=r.enabledAttributes,E=r.attributeDivisors;C[S]=1,T[S]===0&&(n.enableVertexAttribArray(S),T[S]=1),E[S]!==O&&(n.vertexAttribDivisor(S,O),E[S]=O)}function v(){let S=r.newAttributes,O=r.enabledAttributes;for(let C=0,T=O.length;C<T;C++)O[C]!==S[C]&&(n.disableVertexAttribArray(C),O[C]=0)}function _(S,O,C,T,E,L,P){P===!0?n.vertexAttribIPointer(S,O,C,E,L):n.vertexAttribPointer(S,O,C,T,E,L)}function y(S,O,C,T){x();let E=T.attributes,L=C.getAttributes(),P=O.defaultAttributeValues;for(let B in L){let N=L[B];if(N.location>=0){let z=E[B];if(z===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let G=z.normalized,Y=z.itemSize,J=t.get(z);if(J===void 0)continue;let lt=J.buffer,St=J.type,At=J.bytesPerElement,Z=St===n.INT||St===n.UNSIGNED_INT||z.gpuType===uc;if(z.isInterleavedBufferAttribute){let j=z.data,H=j.stride,tt=z.offset;if(j.isInstancedInterleavedBuffer){for(let it=0;it<N.locationSize;it++)m(N.location+it,j.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<N.locationSize;it++)g(N.location+it);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let it=0;it<N.locationSize;it++)_(N.location+it,Y/N.locationSize,St,G,H*At,(tt+Y/N.locationSize*it)*At,Z)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)m(N.location+j,z.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<N.locationSize;j++)g(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let j=0;j<N.locationSize;j++)_(N.location+j,Y/N.locationSize,St,G,Y*At,Y/N.locationSize*j*At,Z)}}else if(P!==void 0){let G=P[B];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(N.location,G);break;case 3:n.vertexAttrib3fv(N.location,G);break;case 4:n.vertexAttrib4fv(N.location,G);break;default:n.vertexAttrib1fv(N.location,G)}}}}v()}function b(){R();for(let S in i){let O=i[S];for(let C in O){let T=O[C];for(let E in T)h(T[E].object),delete T[E];delete O[C]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let O=i[S.id];for(let C in O){let T=O[C];for(let E in T)h(T[E].object),delete T[E];delete O[C]}delete i[S.id]}function I(S){for(let O in i){let C=i[O];if(C[S.id]===void 0)continue;let T=C[S.id];for(let E in T)h(T[E].object),delete T[E];delete C[S.id]}}function R(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function hg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)a(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ug(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Ln&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let R=I===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Pn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Wn&&!R)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:w}}function fg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=h(p,d,_,u);for(let b=0;b!==_;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=u;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function dg(n){let t=new WeakMap;function e(a,o){return o===cc?a.mapping=Fs:o===lc&&(a.mapping=Bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===cc||o===lc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Da(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ur=4,Gf=[.125,.215,.35,.446,.526,.582],Gs=20,yh=new Ns,Hf=new Ot,bh=null,Mh=0,Sh=0,wh=!1,Vs=(1+Math.sqrt(5))/2,Dr=1/Vs,Wf=[new k(-Vs,Dr,0),new k(Vs,Dr,0),new k(-Dr,0,Vs),new k(Dr,0,Vs),new k(0,Vs,-Dr),new k(0,Vs,Dr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],pg=new k,Kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=pg}=r;bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bh,Mh,Sh),this._renderer.xr.enabled=wh,t.scissorTest=!1,$c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:gi,format:Ln,colorSpace:ws,depthBuffer:!1},s=Xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,yh)}_sceneToCubeUV(t,e,i,s,r){let c=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Hf),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ze({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Pe(new ue,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Hf),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;$c(s,y*b,_>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;$c(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,yh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wf[(s-r-1)%Wf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Pe(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Gs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let m=[],v=0;for(let I=0;I<Gs;++I){let R=I/x,M=Math.exp(-R*R/2);m.push(M),I===0?v+=M:I<g&&(v+=2*M)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[s],b=3*y*(s>_-Ur?s-_+Ur:0),w=4*(this._cubeSize-y);$c(e,b,w,3*y,2*y),c.setRenderTarget(e),c.render(f,yh)}};function mg(n){let t=[],e=[],i=[],s=n,r=n-Ur+1+Gf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Ur?c=Gf[a-n+Ur-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*u),_=new Float32Array(g*p*u),y=new Float32Array(m*p*u);for(let w=0;w<u;w++){let I=w%3*2/3-1,R=w>2?0:-1,M=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];v.set(M,x*p*w),_.set(d,g*p*w);let S=[w,w,w,w,w,w];y.set(S,m*p*w)}let b=new me;b.setAttribute("position",new ye(v,x)),b.setAttribute("uv",new ye(_,g)),b.setAttribute("faceIndex",new ye(y,m)),t.push(b),s>Ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xf(n,t,e){let i=new gn(n,t,e);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $c(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gg(n,t,e){let i=new Float32Array(Gs),s=new k(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function qf(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Yf(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function xg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===cc||c===lc,h=c===Fs||c===Bs;if(l||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Kc(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Kc(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function _g(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vg(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],w=v[_+1],I=v[_+2];d.push(b,w,w,I,I,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,w=_+1,I=_+2;d.push(b,w,w,I,I,b)}}else return;let g=new(ph(d)?_o:Es)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function yg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function bg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mg(n,t,e){let i=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let M=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*b*4*f),I=new xo(w,y,b,f);I.type=Wn,I.needsUpdate=!0;let R=_*4;for(let S=0;S<f;S++){let O=g[S],C=m[S],T=v[S],E=y*b*4*S;for(let L=0;L<O.count;L++){let P=L*R;u===!0&&(s.fromBufferAttribute(O,L),w[E+P+0]=s.x,w[E+P+1]=s.y,w[E+P+2]=s.z,w[E+P+3]=0),p===!0&&(s.fromBufferAttribute(C,L),w[E+P+4]=s.x,w[E+P+5]=s.y,w[E+P+6]=s.z,w[E+P+7]=0),x===!0&&(s.fromBufferAttribute(T,L),w[E+P+8]=s.x,w[E+P+9]=s.y,w[E+P+10]=s.z,w[E+P+11]=T.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new Pt(y,b)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var fd=new $e,Zf=new Ls(1,1),dd=new xo,pd=new Pa,md=new yo,Jf=[],$f=[],jf=new Float32Array(16),Kf=new Float32Array(9),Qf=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tl(n,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function Cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Xe(e,i)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),Xe(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Xe(e,i)}}function Pg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zf.compareFunction=uh,r=Zf):r=fd,e.setTexture2D(t||r,s)}function zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pd,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||md,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function Hg(n){switch(n){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(n,t){n.uniform1fv(this.addr,t)}function Xg(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function qg(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function Yg(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Zg(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jg(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $g(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jg(n,t){n.uniform1iv(this.addr,t)}function Kg(n,t){n.uniform2iv(this.addr,t)}function Qg(n,t){n.uniform3iv(this.addr,t)}function tx(n,t){n.uniform4iv(this.addr,t)}function ex(n,t){n.uniform1uiv(this.addr,t)}function nx(n,t){n.uniform2uiv(this.addr,t)}function ix(n,t){n.uniform3uiv(this.addr,t)}function sx(n,t){n.uniform4uiv(this.addr,t)}function rx(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fd,r[a])}function ox(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function ax(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||md,r[a])}function cx(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function lx(n){switch(n){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return cx}}var Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function hx(n,t,e){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),a=Th.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){td(e,l===void 0?new Eh(o,n,t):new Ah(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ch(o),td(e,f)),e=f}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hx(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ux=37297,fx=0;function dx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nd=new Kt;function px(n){re._getMatrix(nd,re.workingColorSpace,n);let t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case po:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(t),o)}else return r}function mx(n,t){let e=px(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gx(n,t){let e;switch(t){case vf:e="Linear";break;case yf:e="Reinhard";break;case bf:e="Cineon";break;case Mf:e="ACESFilmic";break;case wf:e="AgX";break;case Tf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new k;function xx(){re.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function vx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Bo(n){return n!==""}function sd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(bx,Sx)}var Mx=new Map;function Sx(n,t){let e=te[t];if(e===void 0){let i=Mx.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(wx,Tx)}function Tx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ax(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Bs:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case xf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function Ix(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Px(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ex(e),l=Ax(e),h=Cx(e),f=Rx(e),d=Ix(e),u=_x(e),p=vx(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(g=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?te.tonemapping_pars_fragment:"",e.toneMapping!==Oi?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),a=Rh(a),a=sd(a,e),a=rd(a,e),o=Rh(o),o=sd(o,e),o=rd(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+a,y=v+m+o,b=ed(s,s.VERTEX_SHADER,_),w=ed(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(O){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(w)||"",L=C.trim(),P=T.trim(),B=E.trim(),N=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,w);else{let G=id(s,b,"vertex"),Y=id(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||B==="")&&(z=!1);z&&(O.diagnostics={runnable:N,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(w),R=new Nr(s,x),M=yx(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,ux)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var Lx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ph(t),e.set(t,i)),i}},Ph=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Dx(n,t,e,i,s,r,a){let o=new yr,c=new Ih,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,O,C,T){let E=C.fog,L=T.geometry,P=M.isMeshStandardMaterial?C.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||P),N=B&&B.mapping===Io?B.image.height:null,z=p[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=G!==void 0?G.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let lt,St,At,Z;if(z){let jt=xi[z];lt=jt.vertexShader,St=jt.fragmentShader}else lt=M.vertexShader,St=M.fragmentShader,c.update(M),At=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let j=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),tt=T.isInstancedMesh===!0,it=T.isBatchedMesh===!0,dt=!!M.map,ot=!!M.matcap,U=!!B,gt=!!M.aoMap,rt=!!M.lightMap,st=!!M.bumpMap,nt=!!M.normalMap,It=!!M.displacementMap,ct=!!M.emissiveMap,pt=!!M.metalnessMap,wt=!!M.roughnessMap,Lt=M.anisotropy>0,F=M.clearcoat>0,A=M.dispersion>0,W=M.iridescence>0,K=M.sheen>0,ht=M.transmission>0,$=Lt&&!!M.anisotropyMap,Dt=F&&!!M.clearcoatMap,ft=F&&!!M.clearcoatNormalMap,bt=F&&!!M.clearcoatRoughnessMap,Ct=W&&!!M.iridescenceMap,mt=W&&!!M.iridescenceThicknessMap,Et=K&&!!M.sheenColorMap,Vt=K&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,Tt=!!M.specularColorMap,Ht=!!M.specularIntensityMap,V=ht&&!!M.transmissionMap,_t=ht&&!!M.thicknessMap,Mt=!!M.gradientMap,Nt=!!M.alphaMap,xt=M.alphaTest>0,ut=!!M.alphaHash,kt=!!M.extensions,qt=Oi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qt=n.toneMapping);let Gt={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:St,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:it,batchingColor:it&&T._colorsTexture!==null,instancing:tt,instancingColor:tt&&T.instanceColor!==null,instancingMorph:tt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ws,alphaToCoverage:!!M.alphaToCoverage,map:dt,matcap:ot,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:N,aoMap:gt,lightMap:rt,bumpMap:st,normalMap:nt,displacementMap:d&&It,emissiveMap:ct,normalMapObjectSpace:nt&&M.normalMapType===Rf,normalMapTangentSpace:nt&&M.normalMapType===Yc,metalnessMap:pt,roughnessMap:wt,anisotropy:Lt,anisotropyMap:$,clearcoat:F,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:bt,dispersion:A,iridescence:W,iridescenceMap:Ct,iridescenceThicknessMap:mt,sheen:K,sheenColorMap:Et,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:Tt,specularIntensityMap:Ht,transmission:ht,transmissionMap:V,thicknessMap:_t,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===Ms&&M.alphaToCoverage===!1,alphaMap:Nt,alphaTest:xt,alphaHash:ut,combine:M.combine,mapUv:dt&&x(M.map.channel),aoMapUv:gt&&x(M.aoMap.channel),lightMapUv:rt&&x(M.lightMap.channel),bumpMapUv:st&&x(M.bumpMap.channel),normalMapUv:nt&&x(M.normalMap.channel),displacementMapUv:It&&x(M.displacementMap.channel),emissiveMapUv:ct&&x(M.emissiveMap.channel),metalnessMapUv:pt&&x(M.metalnessMap.channel),roughnessMapUv:wt&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:Dt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(M.sheenRoughnessMap.channel),specularMapUv:Ft&&x(M.specularMap.channel),specularColorMapUv:Tt&&x(M.specularColorMap.channel),specularIntensityMapUv:Ht&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:_t&&x(M.thicknessMap.channel),alphaMapUv:Nt&&x(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(nt||Lt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(dt||Nt),fog:!!E,useFog:M.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:dt&&M.map.isVideoTexture===!0&&re.getTransfer(M.map.colorSpace)===pe,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&re.getTransfer(M.emissiveMap.colorSpace)===pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)S.push(O),S.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(v(S,M),_(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let S=p[M.type],O;if(S){let C=xi[S];O=Zc.clone(C.uniforms)}else O=M.uniforms;return O}function b(M,S){let O;for(let C=0,T=h.length;C<T;C++){let E=h[C];if(E.cacheKey===S){O=E,++O.usedTimes;break}}return O===void 0&&(O=new Px(n,S,M,r),h.push(O)),O}function w(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function I(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:R}}function Ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ld(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,u,p,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function o(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||Nx),i.length>1&&i.sort(d||cd),s.length>1&&s.sort(d||cd)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ld,n.set(i,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kx=0;function zx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vx(n){let t=new Bx,e=Ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new $t,a=new $t;function o(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,b=0,w=0,I=0;l.sort(zx);for(let M=0,S=l.length;M<S;M++){let O=l[M],C=O.color,T=O.intensity,E=O.distance,L=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=C.r*T,f+=C.g*T,d+=C.b*T;else if(O.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(O.sh.coefficients[P],T);I++}else if(O.isDirectionalLight){let P=t.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=O.shadow.matrix,v++}i.directional[u]=P,u++}else if(O.isSpotLight){let P=t.get(O);P.position.setFromMatrixPosition(O.matrixWorld),P.color.copy(C).multiplyScalar(T),P.distance=E,P.coneCos=Math.cos(O.angle),P.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),P.decay=O.decay,i.spot[x]=P;let B=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,B.updateMatrices(O),O.castShadow&&w++),i.spotLightMatrix[x]=B.matrix,O.castShadow){let N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=L,y++}x++}else if(O.isRectAreaLight){let P=t.get(O);P.color.copy(C).multiplyScalar(T),P.halfWidth.set(O.width*.5,0,0),P.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=P,g++}else if(O.isPointLight){let P=t.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),P.distance=O.distance,P.decay=O.decay,O.castShadow){let B=O.shadow,N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[p]=N,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=O.shadow.matrix,_++}i.point[p]=P,p++}else if(O.isHemisphereLight){let P=t.get(O);P.skyColor.copy(O.color).multiplyScalar(T),P.groundColor.copy(O.groundColor).multiplyScalar(T),i.hemi[m]=P,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==u||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,R.directionalLength=u,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=I,i.version=kx++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function hd(n){let t=new Vx(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Gx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hd(n),t.set(s,[o])):r>=a.length?(o=new hd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hx=`void main() {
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
}`;function Xx(n,t,e){let i=new wr,s=new Pt,r=new Pt,a=new Qt,o=new Er({depthPacking:qc}),c=new Ha,l={},h=e.maxTextureSize,f={[Cn]:je,[je]:Cn,[Ye]:Ye},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Hx,fragmentShader:Wx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let m=this.type;this.render=function(w,I,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Bi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=m!==mi&&this.type===mi,E=m===mi&&this.type!==mi;for(let L=0,P=w.length;L<P;L++){let B=w[L],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y)),N.map===null||T===!0||E===!0){let Y=this.type!==mi?{minFilter:on,magFilter:on}:{};N.map!==null&&N.map.dispose(),N.map=new gn(s.x,s.y,Y),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let G=N.getViewportCount();for(let Y=0;Y<G;Y++){let J=N.getViewport(Y);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(a),N.updateMatrices(B,Y),i=N.getFrustum(),y(I,R,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===mi&&v(N,R),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,S,O)};function v(w,I){let R=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,R,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,R,u,x,null)}function _(w,I,R,M){let S=null,O=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)S=O;else if(S=R.isPointLight===!0?c:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=S.uuid,T=I.uuid,E=l[C];E===void 0&&(E={},l[C]=E);let L=E[T];L===void 0&&(L=S.clone(),E[T]=L,I.addEventListener("dispose",b)),S=L}if(S.visible=I.visible,S.wireframe=I.wireframe,M===mi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=R}return S}function y(w,I,R,M,S){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let T=t.update(w),E=w.material;if(Array.isArray(E)){let L=T.groups;for(let P=0,B=L.length;P<B;P++){let N=L[P],z=E[N.materialIndex];if(z&&z.visible){let G=_(w,z,M,S);w.onBeforeShadow(n,w,I,R,T,G,N),n.renderBufferDirect(R,null,T,G,w,N),w.onAfterShadow(n,w,I,R,T,G,N)}}}else if(E.visible){let L=_(w,E,M,S);w.onBeforeShadow(n,w,I,R,T,L,null),n.renderBufferDirect(R,null,T,L,w,null),w.onAfterShadow(n,w,I,R,T,L,null)}}let C=w.children;for(let T=0,E=C.length;T<E;T++)y(C[T],I,R,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(let R in l){let M=l[R],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var qx={[nc]:ic,[sc]:Rr,[rc]:ac,[Ss]:oc,[ic]:nc,[Rr]:sc,[ac]:rc,[oc]:Ss};function Yx(n,t){function e(){let V=!1,_t=new Qt,Mt=null,Nt=new Qt(0,0,0,0);return{setMask:function(xt){Mt!==xt&&!V&&(n.colorMask(xt,xt,xt,xt),Mt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,ut,kt,qt,Gt){Gt===!0&&(xt*=qt,ut*=qt,kt*=qt),_t.set(xt,ut,kt,qt),Nt.equals(_t)===!1&&(n.clearColor(xt,ut,kt,qt),Nt.copy(_t))},reset:function(){V=!1,Mt=null,Nt.set(-1,0,0,0)}}}function i(){let V=!1,_t=!1,Mt=null,Nt=null,xt=null;return{setReversed:function(ut){if(_t!==ut){let kt=t.get("EXT_clip_control");ut?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),_t=ut;let qt=xt;xt=null,this.setClear(qt)}},getReversed:function(){return _t},setTest:function(ut){ut?j(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(ut){Mt!==ut&&!V&&(n.depthMask(ut),Mt=ut)},setFunc:function(ut){if(_t&&(ut=qx[ut]),Nt!==ut){switch(ut){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case Rr:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=ut}},setLocked:function(ut){V=ut},setClear:function(ut){xt!==ut&&(_t&&(ut=1-ut),n.clearDepth(ut),xt=ut)},reset:function(){V=!1,Mt=null,Nt=null,xt=null,_t=!1}}}function s(){let V=!1,_t=null,Mt=null,Nt=null,xt=null,ut=null,kt=null,qt=null,Gt=null;return{setTest:function(jt){V||(jt?j(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(jt){_t!==jt&&!V&&(n.stencilMask(jt),_t=jt)},setFunc:function(jt,en,Ve){(Mt!==jt||Nt!==en||xt!==Ve)&&(n.stencilFunc(jt,en,Ve),Mt=jt,Nt=en,xt=Ve)},setOp:function(jt,en,Ve){(ut!==jt||kt!==en||qt!==Ve)&&(n.stencilOp(jt,en,Ve),ut=jt,kt=en,qt=Ve)},setLocked:function(jt){V=jt},setClear:function(jt){Gt!==jt&&(n.clearStencil(jt),Gt=jt)},reset:function(){V=!1,_t=null,Mt=null,Nt=null,xt=null,ut=null,kt=null,qt=null,Gt=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,I=new Ot(0,0,0),R=0,M=!1,S=null,O=null,C=null,T=null,E=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=B>=2);let z=null,G={},Y=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),lt=new Qt().fromArray(Y),St=new Qt().fromArray(J);function At(V,_t,Mt,Nt){let xt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(V,ut),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Mt;kt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(_t+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return ut}let Z={};Z[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Ss),st(!1),nt(Ql),j(n.CULL_FACE),gt(Bi);function j(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function H(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function tt(V,_t){return f[V]!==_t?(n.bindFramebuffer(V,_t),f[V]=_t,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function it(V,_t){let Mt=u,Nt=!1;if(V){Mt=d.get(_t),Mt===void 0&&(Mt=[],d.set(_t,Mt));let xt=V.textures;if(Mt.length!==xt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,kt=xt.length;ut<kt;ut++)Mt[ut]=n.COLOR_ATTACHMENT0+ut;Mt.length=xt.length,Nt=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(Mt)}function dt(V){return p!==V?(n.useProgram(V),p=V,!0):!1}let ot={[ts]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};ot[ef]=n.MIN,ot[nf]=n.MAX;let U={[sf]:n.ZERO,[rf]:n.ONE,[of]:n.SRC_COLOR,[wa]:n.SRC_ALPHA,[ff]:n.SRC_ALPHA_SATURATE,[hf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[Ta]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(V,_t,Mt,Nt,xt,ut,kt,qt,Gt,jt){if(V===Bi){x===!0&&(H(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),V!==Ku){if(V!==g||jt!==M){if((m!==ts||y!==ts)&&(n.blendEquation(n.FUNC_ADD),m=ts,y=ts),jt)switch(V){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,b=null,w=null,I.set(0,0,0),R=0,g=V,M=jt}return}xt=xt||_t,ut=ut||Mt,kt=kt||Nt,(_t!==m||xt!==y)&&(n.blendEquationSeparate(ot[_t],ot[xt]),m=_t,y=xt),(Mt!==v||Nt!==_||ut!==b||kt!==w)&&(n.blendFuncSeparate(U[Mt],U[Nt],U[ut],U[kt]),v=Mt,_=Nt,b=ut,w=kt),(qt.equals(I)===!1||Gt!==R)&&(n.blendColor(qt.r,qt.g,qt.b,Gt),I.copy(qt),R=Gt),g=V,M=!1}function rt(V,_t){V.side===Ye?H(n.CULL_FACE):j(n.CULL_FACE);let Mt=V.side===je;_t&&(Mt=!Mt),st(Mt),V.blending===Ms&&V.transparent===!1?gt(Bi):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Nt=V.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function nt(V){V!==$u?(j(n.CULL_FACE),V!==O&&(V===Ql?n.cullFace(n.BACK):V===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),O=V}function It(V){V!==C&&(P&&n.lineWidth(V),C=V)}function ct(V,_t,Mt){V?(j(n.POLYGON_OFFSET_FILL),(T!==_t||E!==Mt)&&(n.polygonOffset(_t,Mt),T=_t,E=Mt)):H(n.POLYGON_OFFSET_FILL)}function pt(V){V?j(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function wt(V){V===void 0&&(V=n.TEXTURE0+L-1),z!==V&&(n.activeTexture(V),z=V)}function Lt(V,_t,Mt){Mt===void 0&&(z===null?Mt=n.TEXTURE0+L-1:Mt=z);let Nt=G[Mt];Nt===void 0&&(Nt={type:void 0,texture:void 0},G[Mt]=Nt),(Nt.type!==V||Nt.texture!==_t)&&(z!==Mt&&(n.activeTexture(Mt),z=Mt),n.bindTexture(V,_t||Z[V]),Nt.type=V,Nt.texture=_t)}function F(){let V=G[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(V){lt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),lt.copy(V))}function Vt(V){St.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),St.copy(V))}function Ft(V,_t){let Mt=l.get(_t);Mt===void 0&&(Mt=new WeakMap,l.set(_t,Mt));let Nt=Mt.get(V);Nt===void 0&&(Nt=n.getUniformBlockIndex(_t,V.name),Mt.set(V,Nt))}function Tt(V,_t){let Nt=l.get(_t).get(V);c.get(_t)!==Nt&&(n.uniformBlockBinding(_t,Nt,V.__bindingPointIndex),c.set(_t,Nt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,G={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,I=new Ot(0,0,0),R=0,M=!1,S=null,O=null,C=null,T=null,E=null,lt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:H,bindFramebuffer:tt,drawBuffers:it,useProgram:dt,setBlending:gt,setMaterial:rt,setFlipSided:st,setCullFace:nt,setLineWidth:It,setPolygonOffset:ct,setScissorTest:pt,activeTexture:wt,bindTexture:Lt,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:Ct,texImage3D:mt,updateUBOMapping:Ft,uniformBlockBinding:Tt,texStorage2D:ft,texStorage3D:bt,texSubImage2D:K,texSubImage3D:ht,compressedTexSubImage2D:$,compressedTexSubImage3D:Dt,scissor:Et,viewport:Vt,reset:Ht}}function Zx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return u?new OffscreenCanvas(F,A):go("canvas")}function x(F,A,W){let K=1,ht=Lt(F);if((ht.width>W||ht.height>W)&&(K=W/Math.max(ht.width,ht.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(K*ht.width),Dt=Math.floor(K*ht.height);f===void 0&&(f=p($,Dt));let ft=A?p($,Dt):f;return ft.width=$,ft.height=Dt,ft.getContext("2d").drawImage(F,0,0,$,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+$+"x"+Dt+")."),ft}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,A,W,K,ht=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $=A;if(A===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),A===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Dt=ht?po:re.getTransfer(K);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Dt===pe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(F,A){let W;return F?A===null||A===os||A===Pr?W=n.DEPTH24_STENCIL8:A===Wn?W=n.DEPTH32F_STENCIL8:A===Ir&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===Pr?W=n.DEPTH_COMPONENT24:A===Wn?W=n.DEPTH_COMPONENT32F:A===Ir&&(W=n.DEPTH_COMPONENT16),W}function b(F,A){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==on&&F.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function w(F){let A=F.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&h.delete(A)}function I(F){let A=F.target;A.removeEventListener("dispose",I),S(A)}function R(F){let A=i.get(F);if(A.__webglInit===void 0)return;let W=F.source,K=d.get(W);if(K){let ht=K[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&M(F),Object.keys(K).length===0&&d.delete(W)}i.remove(F)}function M(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let W=F.source,K=d.get(W);delete K[A.__cacheKey],a.memory.textures--}function S(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ht=0;ht<A.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(A.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)n.deleteFramebuffer(A.__webglFramebuffer[K]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=F.textures;for(let K=0,ht=W.length;K<ht;K++){let $=i.get(W[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(W[K])}i.remove(F)}let O=0;function C(){O=0}function T(){let F=O;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function E(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function L(F,A){let W=i.get(F);if(F.isVideoTexture&&pt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,F,A);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function P(F,A){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Z(W,F,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function B(F,A){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Z(W,F,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function N(F,A){let W=i.get(F);if(F.version>0&&W.__version!==F.version){j(W,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let z={[mr]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},G={[on]:n.NEAREST,[Af]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Y={[If]:n.NEVER,[Ff]:n.ALWAYS,[Pf]:n.LESS,[uh]:n.LEQUAL,[Lf]:n.EQUAL,[Nf]:n.GEQUAL,[Df]:n.GREATER,[Uf]:n.NOTEQUAL};function J(F,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===hc||A.magFilter===Po||A.magFilter===rs||A.minFilter===dn||A.minFilter===hc||A.minFilter===Po||A.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,G[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,G[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==Po&&A.minFilter!==rs||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function lt(F,A){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",w));let K=A.source,ht=d.get(K);ht===void 0&&(ht={},d.set(K,ht));let $=E(A);if($!==F.__cacheKey){ht[$]===void 0&&(ht[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ht[$].usedTimes++;let Dt=ht[F.__cacheKey];Dt!==void 0&&(ht[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(A)),F.__cacheKey=$,F.__webglTexture=ht[$].texture}return W}function St(F,A,W){return Math.floor(Math.floor(F/W)/A)}function At(F,A,W,K){let $=F.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,K,A.data);else{$.sort((mt,Et)=>mt.start-Et.start);let Dt=0;for(let mt=1;mt<$.length;mt++){let Et=$[Dt],Vt=$[mt],Ft=Et.start+Et.count,Tt=St(Vt.start,A.width,4),Ht=St(Et.start,A.width,4);Vt.start<=Ft+1&&Tt===Ht&&St(Vt.start+Vt.count-1,A.width,4)===Tt?Et.count=Math.max(Et.count,Vt.start+Vt.count-Et.start):(++Dt,$[Dt]=Vt)}$.length=Dt+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let mt=0,Et=$.length;mt<Et;mt++){let Vt=$[mt],Ft=Math.floor(Vt.start/4),Tt=Math.ceil(Vt.count/4),Ht=Ft%A.width,V=Math.floor(Ft/A.width),_t=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,Ht,V,_t,Mt,W,K,A.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function Z(F,A,W){let K=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=n.TEXTURE_3D);let ht=lt(F,A),$=A.source;e.bindTexture(K,F.__webglTexture,n.TEXTURE0+W);let Dt=i.get($);if($.version!==Dt.__version||ht===!0){e.activeTexture(n.TEXTURE0+W);let ft=re.getPrimaries(re.workingColorSpace),bt=A.colorSpace===ki?null:re.getPrimaries(A.colorSpace),Ct=A.colorSpace===ki||ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let mt=x(A.image,!1,s.maxTextureSize);mt=wt(A,mt);let Et=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),Ft=_(A.internalFormat,Et,Vt,A.colorSpace,A.isVideoTexture);J(K,A);let Tt,Ht=A.mipmaps,V=A.isVideoTexture!==!0,_t=Dt.__version===void 0||ht===!0,Mt=$.dataReady,Nt=b(A,mt);if(A.isDepthTexture)Ft=y(A.format===Lr,A.type),_t&&(V?e.texStorage2D(n.TEXTURE_2D,1,Ft,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Vt,null));else if(A.isDataTexture)if(Ht.length>0){V&&_t&&e.texStorage2D(n.TEXTURE_2D,Nt,Ft,Ht[0].width,Ht[0].height);for(let xt=0,ut=Ht.length;xt<ut;xt++)Tt=Ht[xt],V?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Vt,Tt.data):e.texImage2D(n.TEXTURE_2D,xt,Ft,Tt.width,Tt.height,0,Et,Vt,Tt.data);A.generateMipmaps=!1}else V?(_t&&e.texStorage2D(n.TEXTURE_2D,Nt,Ft,mt.width,mt.height),Mt&&At(A,mt,Et,Vt)):e.texImage2D(n.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Et,Vt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Ft,Ht[0].width,Ht[0].height,mt.depth);for(let xt=0,ut=Ht.length;xt<ut;xt++)if(Tt=Ht[xt],A.format!==Ln)if(Et!==null)if(V){if(Mt)if(A.layerUpdates.size>0){let kt=vh(Tt.width,Tt.height,A.format,A.type);for(let qt of A.layerUpdates){let Gt=Tt.data.subarray(qt*kt/Tt.data.BYTES_PER_ELEMENT,(qt+1)*kt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,qt,Tt.width,Tt.height,1,Et,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,mt.depth,Et,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Ft,Tt.width,Tt.height,mt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,mt.depth,Et,Vt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Ft,Tt.width,Tt.height,mt.depth,0,Et,Vt,Tt.data)}else{V&&_t&&e.texStorage2D(n.TEXTURE_2D,Nt,Ft,Ht[0].width,Ht[0].height);for(let xt=0,ut=Ht.length;xt<ut;xt++)Tt=Ht[xt],A.format!==Ln?Et!==null?V?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Et,Vt,Tt.data):e.texImage2D(n.TEXTURE_2D,xt,Ft,Tt.width,Tt.height,0,Et,Vt,Tt.data)}else if(A.isDataArrayTexture)if(V){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Ft,mt.width,mt.height,mt.depth),Mt)if(A.layerUpdates.size>0){let xt=vh(mt.width,mt.height,A.format,A.type);for(let ut of A.layerUpdates){let kt=mt.data.subarray(ut*xt/mt.data.BYTES_PER_ELEMENT,(ut+1)*xt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,mt.width,mt.height,1,Et,Vt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Vt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,mt.width,mt.height,mt.depth,0,Et,Vt,mt.data);else if(A.isData3DTexture)V?(_t&&e.texStorage3D(n.TEXTURE_3D,Nt,Ft,mt.width,mt.height,mt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Vt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,mt.width,mt.height,mt.depth,0,Et,Vt,mt.data);else if(A.isFramebufferTexture){if(_t)if(V)e.texStorage2D(n.TEXTURE_2D,Nt,Ft,mt.width,mt.height);else{let xt=mt.width,ut=mt.height;for(let kt=0;kt<Nt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Ft,xt,ut,0,Et,Vt,null),xt>>=1,ut>>=1}}else if(Ht.length>0){if(V&&_t){let xt=Lt(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Ft,xt.width,xt.height)}for(let xt=0,ut=Ht.length;xt<ut;xt++)Tt=Ht[xt],V?Mt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et,Vt,Tt):e.texImage2D(n.TEXTURE_2D,xt,Ft,Et,Vt,Tt);A.generateMipmaps=!1}else if(V){if(_t){let xt=Lt(mt);e.texStorage2D(n.TEXTURE_2D,Nt,Ft,xt.width,xt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Vt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Et,Vt,mt);g(A)&&m(K),Dt.__version=$.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function j(F,A,W){if(A.image.length!==6)return;let K=lt(F,A),ht=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+W);let $=i.get(ht);if(ht.version!==$.__version||K===!0){e.activeTexture(n.TEXTURE0+W);let Dt=re.getPrimaries(re.workingColorSpace),ft=A.colorSpace===ki?null:re.getPrimaries(A.colorSpace),bt=A.colorSpace===ki||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,mt=A.image[0]&&A.image[0].isDataTexture,Et=[];for(let ut=0;ut<6;ut++)!Ct&&!mt?Et[ut]=x(A.image[ut],!0,s.maxCubemapSize):Et[ut]=mt?A.image[ut].image:A.image[ut],Et[ut]=wt(A,Et[ut]);let Vt=Et[0],Ft=r.convert(A.format,A.colorSpace),Tt=r.convert(A.type),Ht=_(A.internalFormat,Ft,Tt,A.colorSpace),V=A.isVideoTexture!==!0,_t=$.__version===void 0||K===!0,Mt=ht.dataReady,Nt=b(A,Vt);J(n.TEXTURE_CUBE_MAP,A);let xt;if(Ct){V&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Ht,Vt.width,Vt.height);for(let ut=0;ut<6;ut++){xt=Et[ut].mipmaps;for(let kt=0;kt<xt.length;kt++){let qt=xt[kt];A.format!==Ln?Ft!==null?V?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,qt.width,qt.height,Ft,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Ht,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,qt.width,qt.height,Ft,Tt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Ht,qt.width,qt.height,0,Ft,Tt,qt.data)}}}else{if(xt=A.mipmaps,V&&_t){xt.length>0&&Nt++;let ut=Lt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Ht,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(mt){V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Et[ut].width,Et[ut].height,Ft,Tt,Et[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ht,Et[ut].width,Et[ut].height,0,Ft,Tt,Et[ut].data);for(let kt=0;kt<xt.length;kt++){let Gt=xt[kt].image[ut].image;V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,Gt.width,Gt.height,Ft,Tt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Ht,Gt.width,Gt.height,0,Ft,Tt,Gt.data)}}else{V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ft,Tt,Et[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ht,Ft,Tt,Et[ut]);for(let kt=0;kt<xt.length;kt++){let qt=xt[kt];V?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,Ft,Tt,qt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Ht,Ft,Tt,qt.image[ut])}}}g(A)&&m(n.TEXTURE_CUBE_MAP),$.__version=ht.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function H(F,A,W,K,ht,$){let Dt=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),bt=_(W.internalFormat,Dt,ft,W.colorSpace),Ct=i.get(A),mt=i.get(W);if(mt.__renderTarget=A,!Ct.__hasExternalTextures){let Et=Math.max(1,A.width>>$),Vt=Math.max(1,A.height>>$);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,$,bt,Et,Vt,A.depth,0,Dt,ft,null):e.texImage2D(ht,$,bt,Et,Vt,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),ct(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ht,mt.__webglTexture,0,It(A)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ht,mt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(F,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let K=A.depthTexture,ht=K&&K.isDepthTexture?K.type:null,$=y(A.stencilBuffer,ht),Dt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=It(A);ct(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,$,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,F)}else{let K=A.textures;for(let ht=0;ht<K.length;ht++){let $=K[ht],Dt=r.convert($.format,$.colorSpace),ft=r.convert($.type),bt=_($.internalFormat,Dt,ft,$.colorSpace),Ct=It(A);W&&ct(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,bt,A.width,A.height):ct(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,bt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let ht=K.__webglTexture,$=It(A);if(A.depthTexture.format===gr)ct(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(A.depthTexture.format===Lr)ct(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function dt(F){let A=i.get(F),W=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ht)};K.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=K}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=F.texture.mipmaps;K&&K.length>0?it(A.__webglFramebuffer[0],F):it(A.__webglFramebuffer,F)}else if(W){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=n.createRenderbuffer(),tt(A.__webglDepthbuffer[K],F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,$)}}else{let K=F.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),tt(A.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(F,A,W){let K=i.get(F);A!==void 0&&H(K.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&dt(F)}function U(F){let A=F.texture,W=i.get(F),K=i.get(A);F.addEventListener("dispose",I);let ht=F.textures,$=F.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=A.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let bt=0;bt<A.mipmaps.length;bt++)W.__webglFramebuffer[ft][bt]=n.createFramebuffer()}else W.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)W.__webglFramebuffer[ft]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,bt=ht.length;ft<bt;ft++){let Ct=i.get(ht[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ct(F)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<ht.length;ft++){let bt=ht[ft];W.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);let Ct=r.convert(bt.format,bt.colorSpace),mt=r.convert(bt.type),Et=_(bt.internalFormat,Ct,mt,bt.colorSpace,F.isXRRenderTarget===!0),Vt=It(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Et,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),J(n.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)H(W.__webglFramebuffer[ft][bt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else H(W.__webglFramebuffer[ft],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(A)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,bt=ht.length;ft<bt;ft++){let Ct=ht[ft],mt=i.get(Ct),Et=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Et=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),J(Et,Ct),H(W.__webglFramebuffer,F,Ct,n.COLOR_ATTACHMENT0+ft,Et,0),g(Ct)&&m(Et)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ft=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),J(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)H(W.__webglFramebuffer[bt],F,A,n.COLOR_ATTACHMENT0,ft,bt);else H(W.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,ft,0);g(A)&&m(ft),e.unbindTexture()}F.depthBuffer&&dt(F)}function gt(F){let A=F.textures;for(let W=0,K=A.length;W<K;W++){let ht=A[W];if(g(ht)){let $=v(F),Dt=i.get(ht).__webglTexture;e.bindTexture($,Dt),m($),e.unbindTexture()}}}let rt=[],st=[];function nt(F){if(F.samples>0){if(ct(F)===!1){let A=F.textures,W=F.width,K=F.height,ht=n.COLOR_BUFFER_BIT,$=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(F),ft=A.length>1;if(ft)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let bt=F.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let mt=i.get(A[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,W,K,0,0,W,K,ht,n.NEAREST),c===!0&&(rt.length=0,st.length=0,rt.push(n.COLOR_ATTACHMENT0+Ct),F.depthBuffer&&F.resolveDepthBuffer===!1&&(rt.push($),st.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let mt=i.get(A[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function It(F){return Math.min(s.maxSamples,F.samples)}function ct(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function wt(F,A){let W=F.colorSpace,K=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==ws&&W!==ki&&(re.getTransfer(W)===pe?(K!==Ln||ht!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=ot,this.setupRenderTarget=U,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ct}function Jx(n,t){function e(i,s=ki){let r,a=re.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===lh)return n.RGB;if(i===Ln)return n.RGBA;if(i===gr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===hh)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===No)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===vc||i===yc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===zc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $x=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:$x,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Lh,m={},v=e.getContextAttributes(),_=null,y=null,b=[],w=[],I=new Pt,R=null,M=new Ge;M.viewport=new Qt;let S=new Ge;S.viewport=new Qt;let O=[M,S],C=new tc,T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=b[Z];return j===void 0&&(j=new br,b[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=b[Z];return j===void 0&&(j=new br,b[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=b[Z];return j===void 0&&(j=new br,b[Z]=j),j.getHandSpace()};function L(Z){let j=w.indexOf(Z.inputSource);if(j===-1)return;let H=b[j];H!==void 0&&(H.update(Z.inputSource,Z.frame,l||a),H.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<b.length;Z++){let j=w[Z];j!==null&&(w[Z]=null,b[Z].disconnect(j))}T=null,E=null,g.reset();for(let Z in m)delete m[Z];t.setRenderTarget(_),u=null,d=null,f=null,s=null,y=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,tt=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=v.stencil?Lr:gr,tt=v.stencil?Pr:os);let dt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Ln,type:Pn,depthTexture:new Ls(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new gn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Z){for(let j=0;j<Z.removed.length;j++){let H=Z.removed[j],tt=w.indexOf(H);tt>=0&&(w[tt]=null,b[tt].disconnect(H))}for(let j=0;j<Z.added.length;j++){let H=Z.added[j],tt=w.indexOf(H);if(tt===-1){for(let dt=0;dt<b.length;dt++)if(dt>=w.length){w.push(H),tt=dt;break}else if(w[dt]===null){w[dt]=H,tt=dt;break}if(tt===-1)break}let it=b[tt];it&&it.connect(H)}}let N=new k,z=new k;function G(Z,j,H){N.setFromMatrixPosition(j.matrixWorld),z.setFromMatrixPosition(H.matrixWorld);let tt=N.distanceTo(z),it=j.projectionMatrix.elements,dt=H.projectionMatrix.elements,ot=it[14]/(it[10]-1),U=it[14]/(it[10]+1),gt=(it[9]+1)/it[5],rt=(it[9]-1)/it[5],st=(it[8]-1)/it[0],nt=(dt[8]+1)/dt[0],It=ot*st,ct=ot*nt,pt=tt/(-st+nt),wt=pt*-st;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(wt),Z.translateZ(pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),it[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Lt=ot+pt,F=U+pt,A=It-wt,W=ct+(tt-wt),K=gt*U/F*Lt,ht=rt*U/F*Lt;Z.projectionMatrix.makePerspective(A,W,K,ht,Lt,F),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,H=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(H=g.depthFar)),C.near=S.near=M.near=j,C.far=S.far=M.far=H,(T!==C.near||E!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),T=C.near,E=C.far),C.layers.mask=Z.layers.mask|6,M.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let tt=Z.parent,it=C.cameras;Y(C,tt);for(let dt=0;dt<it.length;dt++)Y(it[dt],tt);it.length===2?G(C,M,S):C.projectionMatrix.copy(M.projectionMatrix),J(Z,C,tt)};function J(Z,j,H){H===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(H.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Z){return m[Z]};let lt=null;function St(Z,j){if(h=j.getViewerPose(l||a),p=j,h!==null){let H=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let tt=!1;H.length!==C.cameras.length&&(C.cameras.length=0,tt=!0);for(let U=0;U<H.length;U++){let gt=H[U],rt=null;if(u!==null)rt=u.getViewport(gt);else{let nt=f.getViewSubImage(d,gt);rt=nt.viewport,U===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let st=O[U];st===void 0&&(st=new Ge,st.layers.enable(U),st.viewport=new Qt,O[U]=st),st.matrix.fromArray(gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(rt.x,rt.y,rt.width,rt.height),U===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),tt===!0&&C.cameras.push(st)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let U=f.getDepthInformation(H[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<H.length;U++){let gt=H[U].camera;if(gt){let rt=m[gt];rt||(rt=new So,m[gt]=rt);let st=f.getCameraImage(gt);rt.sourceTexture=st}}}}for(let H=0;H<b.length;H++){let tt=w[H],it=b[H];tt!==null&&it!==void 0&&it.update(tt,j,l||a)}lt&&lt(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let At=new ud;At.setAnimationLoop(St),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},zs=new xn,Kx=new $t;function Qx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,mh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,zs.copy(y),zs.x*=-1,zs.y*=-1,zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(zs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let b=_.program;i.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let _=f();v.__bindingPointIndex=_;let y=n.createBuffer(),b=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,I=y.length;w<I;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,S=R.length;M<S;M++){let O=R[M];if(u(O,w,M,b)===!0){let C=O.__offset,T=Array.isArray(O.value)?O.value:[O.value],E=0;for(let L=0;L<T.length;L++){let P=T[L],B=x(P);typeof P=="number"||typeof P=="boolean"?(O.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,C+E,O.__data)):P.isMatrix3?(O.__data[0]=P.elements[0],O.__data[1]=P.elements[1],O.__data[2]=P.elements[2],O.__data[3]=0,O.__data[4]=P.elements[3],O.__data[5]=P.elements[4],O.__data[6]=P.elements[5],O.__data[7]=0,O.__data[8]=P.elements[6],O.__data[9]=P.elements[7],O.__data[10]=P.elements[8],O.__data[11]=0):(P.toArray(O.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,y,b){let w=v.value,I=_+"_"+y;if(b[I]===void 0)return typeof w=="number"||typeof w=="boolean"?b[I]=w:b[I]=w.clone(),!0;{let R=b[I];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[I]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function p(v){let _=v.uniforms,y=0,b=16;for(let I=0,R=_.length;I<R;I++){let M=Array.isArray(_[I])?_[I]:[_[I]];for(let S=0,O=M.length;S<O;S++){let C=M[S],T=Array.isArray(C.value)?C.value:[C.value];for(let E=0,L=T.length;E<L;E++){let P=T[E],B=x(P),N=y%b,z=N%B.boundary,G=N+z;y+=z,G!==0&&b-G<B.storage&&(y+=b-G),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=B.storage}}}let w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Qc=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Je;let w=0,I=0,R=null,M=-1,S=null,O=new Qt,C=new Qt,T=null,E=new Ot(0),L=0,P=e.width,B=e.height,N=1,z=null,G=null,Y=new Qt(0,0,P,B),J=new Qt(0,0,P,B),lt=!1,St=new wr,At=!1,Z=!1,j=new $t,H=new k,tt=new Qt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ot(){return R===null?N:1}let U=i;function gt(D,X){return e.getContext(D,X)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let X="webgl2";if(U=gt(X,D),U===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let rt,st,nt,It,ct,pt,wt,Lt,F,A,W,K,ht,$,Dt,ft,bt,Ct,mt,Et,Vt,Ft,Tt,Ht;function V(){rt=new _g(U),rt.init(),Ft=new Jx(U,rt),st=new ug(U,rt,t,Ft),nt=new Yx(U,rt),st.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),It=new bg(U),ct=new Ux,pt=new Zx(U,rt,nt,ct,st,Ft,It),wt=new dg(y),Lt=new xg(y),F=new Am(U),Tt=new lg(U,F),A=new vg(U,F,It,Tt),W=new Sg(U,A,F,It),mt=new Mg(U,st,pt),ft=new fg(ct),K=new Dx(y,wt,Lt,rt,st,Tt,ft),ht=new Qx(y,ct),$=new Fx,Dt=new Gx(rt),Ct=new cg(y,wt,Lt,nt,W,u,c),bt=new Xx(y,W,st),Ht=new t_(U,It,st,nt),Et=new hg(U,rt,It),Vt=new yg(U,rt,It),It.programs=K.programs,y.capabilities=st,y.extensions=rt,y.properties=ct,y.renderLists=$,y.shadowMap=bt,y.state=nt,y.info=It}V();let _t=new Dh(y,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let D=rt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=rt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(P,B,!1))},this.getSize=function(D){return D.set(P,B)},this.setSize=function(D,X,Q=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,B=X,e.width=Math.floor(D*N),e.height=Math.floor(X*N),Q===!0&&(e.style.width=D+"px",e.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(P*N,B*N).floor()},this.setDrawingBufferSize=function(D,X,Q){P=D,B=X,N=Q,e.width=Math.floor(D*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,X,Q,et){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,X,Q,et),nt.viewport(O.copy(Y).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,X,Q,et){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,X,Q,et),nt.scissor(C.copy(J).multiplyScalar(N).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(D){nt.setScissorTest(lt=D)},this.setOpaqueSort=function(D){z=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(D=!0,X=!0,Q=!0){let et=0;if(D){let q=!1;if(R!==null){let vt=R.texture.format;q=vt===xc||vt===gc||vt===mc}if(q){let vt=R.texture.type,Ut=vt===Pn||vt===os||vt===Ir||vt===Pr||vt===fc||vt===dc,zt=Ct.getClearColor(),Bt=Ct.getClearAlpha(),Zt=zt.r,Jt=zt.g,Wt=zt.b;Ut?(p[0]=Zt,p[1]=Jt,p[2]=Wt,p[3]=Bt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Zt,x[1]=Jt,x[2]=Wt,x[3]=Bt,U.clearBufferiv(U.COLOR,0,x))}else et|=U.COLOR_BUFFER_BIT}X&&(et|=U.DEPTH_BUFFER_BIT),Q&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct.dispose(),$.dispose(),Dt.dispose(),ct.dispose(),wt.dispose(),Lt.dispose(),W.dispose(),Tt.dispose(),Ht.dispose(),K.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ve),_t.removeEventListener("sessionend",yi),Jn.stop()};function Mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=It.autoReset,X=bt.enabled,Q=bt.autoUpdate,et=bt.needsUpdate,q=bt.type;V(),It.autoReset=D,bt.enabled=X,bt.autoUpdate=Q,bt.needsUpdate=et,bt.type=q}function xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ut(D){let X=D.target;X.removeEventListener("dispose",ut),kt(X)}function kt(D){qt(D),ct.remove(D)}function qt(D){let X=ct.get(D).programs;X!==void 0&&(X.forEach(function(Q){K.releaseProgram(Q)}),D.isShaderMaterial&&K.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,Q,et,q,vt){X===null&&(X=it);let Ut=q.isMesh&&q.matrixWorld.determinant()<0,zt=ps(D,X,Q,et,q);nt.setMaterial(et,Ut);let Bt=Q.index,Zt=1;if(et.wireframe===!0){if(Bt=A.getWireframeAttribute(Q),Bt===void 0)return;Zt=2}let Jt=Q.drawRange,Wt=Q.attributes.position,ie=Jt.start*Zt,xe=(Jt.start+Jt.count)*Zt;vt!==null&&(ie=Math.max(ie,vt.start*Zt),xe=Math.min(xe,(vt.start+vt.count)*Zt)),Bt!==null?(ie=Math.max(ie,0),xe=Math.min(xe,Bt.count)):Wt!=null&&(ie=Math.max(ie,0),xe=Math.min(xe,Wt.count));let De=xe-ie;if(De<0||De===1/0)return;Tt.setup(q,et,zt,Q,Bt);let Me,ve=Et;if(Bt!==null&&(Me=F.get(Bt),ve=Vt,ve.setIndex(Me)),q.isMesh)et.wireframe===!0?(nt.setLineWidth(et.wireframeLinewidth*ot()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(q.isLine){let Xt=et.linewidth;Xt===void 0&&(Xt=1),nt.setLineWidth(Xt*ot()),q.isLineSegments?ve.setMode(U.LINES):q.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else q.isPoints?ve.setMode(U.POINTS):q.isSprite&&ve.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Xt=q._multiDrawStarts,Re=q._multiDrawCounts,ae=q._multiDrawCount,wn=Bt?F.get(Bt).bytesPerElement:1,Js=ct.get(et).currentProgram.getUniforms();for(let Tn=0;Tn<ae;Tn++)Js.setValue(U,"_gl_DrawID",Tn),ve.render(Xt[Tn]/wn,Re[Tn])}else if(q.isInstancedMesh)ve.renderInstances(ie,De,q.count);else if(Q.isInstancedBufferGeometry){let Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,Xt);ve.renderInstances(ie,De,Re)}else ve.render(ie,De)};function Gt(D,X,Q){D.transparent===!0&&D.side===Ye&&D.forceSinglePass===!1?(D.side=je,D.needsUpdate=!0,jn(D,X,Q),D.side=Cn,D.needsUpdate=!0,jn(D,X,Q),D.side=Ye):jn(D,X,Q)}this.compile=function(D,X,Q=null){Q===null&&(Q=D),m=Dt.get(Q),m.init(X),_.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),D!==Q&&D.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let et=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let zt=vt[Ut];Gt(zt,Q,q),et.add(zt)}else Gt(vt,Q,q),et.add(vt)}),m=_.pop(),et},this.compileAsync=function(D,X,Q=null){let et=this.compile(D,X,Q);return new Promise(q=>{function vt(){if(et.forEach(function(Ut){ct.get(Ut).currentProgram.isReady()&&et.delete(Ut)}),et.size===0){q(D);return}setTimeout(vt,10)}rt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let jt=null;function en(D){jt&&jt(D)}function Ve(){Jn.stop()}function yi(){Jn.start()}let Jn=new ud;Jn.setAnimationLoop(en),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(D){jt=D,_t.setAnimationLoop(D),D===null?Jn.stop():Jn.start()},_t.addEventListener("sessionstart",Ve),_t.addEventListener("sessionend",yi),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(X),X=_t.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,X,R),m=Dt.get(D,_.length),m.init(X),_.push(m),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),St.setFromProjectionMatrix(j,ii,X.reversedDepth),Z=this.localClippingEnabled,At=ft.init(this.clippingPlanes,Z),g=$.get(D,v.length),g.init(),v.push(g),_t.enabled===!0&&_t.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&bi(vt,X,-1/0,y.sortObjects)}bi(D,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(z,G),dt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,dt&&Ct.addToRenderList(g,D),this.info.render.frame++,At===!0&&ft.beginShadows();let Q=m.state.shadowsArray;bt.render(Q,D,X),At===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,q=g.transmissive;if(m.setupLights(),X.isArrayCamera){let vt=X.cameras;if(q.length>0)for(let Ut=0,zt=vt.length;Ut<zt;Ut++){let Bt=vt[Ut];Si(et,q,D,Bt)}dt&&Ct.render(D);for(let Ut=0,zt=vt.length;Ut<zt;Ut++){let Bt=vt[Ut];Mi(g,D,Bt,Bt.viewport)}}else q.length>0&&Si(et,q,D,X),dt&&Ct.render(D),Mi(g,D,X);R!==null&&I===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(y,D,X),Tt.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],At===!0&&ft.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function bi(D,X,Q,et){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||St.intersectsSprite(D)){et&&tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let Ut=W.update(D),zt=D.material;zt.visible&&g.push(D,Ut,zt,Q,tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||St.intersectsObject(D))){let Ut=W.update(D),zt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),tt.copy(D.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),tt.copy(Ut.boundingSphere.center)),tt.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(zt)){let Bt=Ut.groups;for(let Zt=0,Jt=Bt.length;Zt<Jt;Zt++){let Wt=Bt[Zt],ie=zt[Wt.materialIndex];ie&&ie.visible&&g.push(D,Ut,ie,Q,tt.z,Wt)}}else zt.visible&&g.push(D,Ut,zt,Q,tt.z,null)}}let vt=D.children;for(let Ut=0,zt=vt.length;Ut<zt;Ut++)bi(vt[Ut],X,Q,et)}function Mi(D,X,Q,et){let q=D.opaque,vt=D.transmissive,Ut=D.transparent;m.setupLightsView(Q),At===!0&&ft.setGlobalState(y.clippingPlanes,Q),et&&nt.viewport(O.copy(et)),q.length>0&&$n(q,X,Q),vt.length>0&&$n(vt,X,Q),Ut.length>0&&$n(Ut,X,Q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Si(D,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new gn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?gi:Pn,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let vt=m.state.transmissionRenderTarget[et.id],Ut=et.viewport||O;vt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);let zt=y.getRenderTarget(),Bt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(E),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),dt&&Ct.render(Q);let Jt=y.toneMapping;y.toneMapping=Oi;let Wt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),At===!0&&ft.setGlobalState(y.clippingPlanes,et),$n(D,Q,et),pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let xe=0,De=X.length;xe<De;xe++){let Me=X[xe],ve=Me.object,Xt=Me.geometry,Re=Me.material,ae=Me.group;if(Re.side===Ye&&ve.layers.test(et.layers)){let wn=Re.side;Re.side=je,Re.needsUpdate=!0,ui(ve,Q,et,Xt,Re,ae),Re.side=wn,Re.needsUpdate=!0,ie=!0}}ie===!0&&(pt.updateMultisampleRenderTarget(vt),pt.updateRenderTargetMipmap(vt))}y.setRenderTarget(zt,Bt,Zt),y.setClearColor(E,L),Wt!==void 0&&(et.viewport=Wt),y.toneMapping=Jt}function $n(D,X,Q){let et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,vt=D.length;q<vt;q++){let Ut=D[q],zt=Ut.object,Bt=Ut.geometry,Zt=Ut.group,Jt=Ut.material;Jt.allowOverride===!0&&et!==null&&(Jt=et),zt.layers.test(Q.layers)&&ui(zt,X,Q,Bt,Jt,Zt)}}function ui(D,X,Q,et,q,vt){D.onBeforeRender(y,X,Q,et,q,vt),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(y,X,Q,et,D,vt),q.transparent===!0&&q.side===Ye&&q.forceSinglePass===!1?(q.side=je,q.needsUpdate=!0,y.renderBufferDirect(Q,X,et,q,D,vt),q.side=Cn,q.needsUpdate=!0,y.renderBufferDirect(Q,X,et,q,D,vt),q.side=Ye):y.renderBufferDirect(Q,X,et,q,D,vt),D.onAfterRender(y,X,Q,et,q,vt)}function jn(D,X,Q){X.isScene!==!0&&(X=it);let et=ct.get(D),q=m.state.lights,vt=m.state.shadowsArray,Ut=q.state.version,zt=K.getParameters(D,q.state,vt,X,Q),Bt=K.getProgramCacheKey(zt),Zt=et.programs;et.environment=D.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(D.isMeshStandardMaterial?Lt:wt).get(D.envMap||et.environment),et.envMapRotation=et.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",ut),Zt=new Map,et.programs=Zt);let Jt=Zt.get(Bt);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===Ut)return Kn(D,zt),Jt}else zt.uniforms=K.getUniforms(D),D.onBeforeCompile(zt,y),Jt=K.acquireProgram(zt,Bt),Zt.set(Bt,Jt),et.uniforms=zt.uniforms;let Wt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=ft.uniform),Kn(D,zt),et.needsLights=Jr(D),et.lightsStateVersion=Ut,et.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.lightProbe.value=q.state.probe,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.directionalShadowMap.value=q.state.directionalShadowMap,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotShadowMap.value=q.state.spotShadowMap,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMap.value=q.state.pointShadowMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function wi(D){if(D.uniformsList===null){let X=D.currentProgram.getUniforms();D.uniformsList=Nr.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function Kn(D,X){let Q=ct.get(D);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function ps(D,X,Q,et,q){X.isScene!==!0&&(X=it),pt.resetTextureUnits();let vt=X.fog,Ut=et.isMeshStandardMaterial?X.environment:null,zt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ws,Bt=(et.isMeshStandardMaterial?Lt:wt).get(et.envMap||Ut),Zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Wt=!!Q.morphAttributes.position,ie=!!Q.morphAttributes.normal,xe=!!Q.morphAttributes.color,De=Oi;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(De=y.toneMapping);let Me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ve=Me!==void 0?Me.length:0,Xt=ct.get(et),Re=m.state.lights;if(At===!0&&(Z===!0||D!==S)){let hn=D===S&&et.id===M;ft.setState(et,D,hn)}let ae=!1;et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Re.state.version||Xt.outputColorSpace!==zt||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==Bt||et.fog===!0&&Xt.fog!==vt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ft.numPlanes||Xt.numIntersection!==ft.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==Jt||Xt.morphTargets!==Wt||Xt.morphNormals!==ie||Xt.morphColors!==xe||Xt.toneMapping!==De||Xt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Xt.__version=et.version);let wn=Xt.currentProgram;ae===!0&&(wn=jn(et,X,q));let Js=!1,Tn=!1,$r=!1,Ie=wn.getUniforms(),Bn=Xt.uniforms;if(nt.useProgram(wn.program)&&(Js=!0,Tn=!0,$r=!0),et.id!==M&&(M=et.id,Tn=!0),Js||S!==D){nt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ie.setValue(U,"projectionMatrix",D.projectionMatrix),Ie.setValue(U,"viewMatrix",D.matrixWorldInverse);let pn=Ie.map.cameraPosition;pn!==void 0&&pn.setValue(U,H.setFromMatrixPosition(D.matrixWorld)),st.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Tn=!0,$r=!0)}if(q.isSkinnedMesh){Ie.setOptional(U,q,"bindMatrix"),Ie.setOptional(U,q,"bindMatrixInverse");let hn=q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ie.setValue(U,"boneTexture",hn.boneTexture,pt))}q.isBatchedMesh&&(Ie.setOptional(U,q,"batchingTexture"),Ie.setValue(U,"batchingTexture",q._matricesTexture,pt),Ie.setOptional(U,q,"batchingIdTexture"),Ie.setValue(U,"batchingIdTexture",q._indirectTexture,pt),Ie.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ie.setValue(U,"batchingColorTexture",q._colorsTexture,pt));let On=Q.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&mt.update(q,Q,wn),(Tn||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,Ie.setValue(U,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Bn.envMap.value=Bt,Bn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Bn.envMapIntensity.value=X.environmentIntensity),Tn&&(Ie.setValue(U,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&ms(Bn,$r),vt&&et.fog===!0&&ht.refreshFogUniforms(Bn,vt),ht.refreshMaterialUniforms(Bn,et,N,B,m.state.transmissionRenderTarget[D.id]),Nr.upload(U,wi(Xt),Bn,pt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Nr.upload(U,wi(Xt),Bn,pt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ie.setValue(U,"center",q.center),Ie.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ie.setValue(U,"normalMatrix",q.normalMatrix),Ie.setValue(U,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let hn=et.uniformsGroups;for(let pn=0,ul=hn.length;pn<ul;pn++){let gs=hn[pn];Ht.update(gs,wn),Ht.bind(gs,wn)}}return wn}function ms(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Jr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,X,Q){let et=ct.get(D);et.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ct.get(D.texture).__webglTexture=X,ct.get(D.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,X){let Q=ct.get(D);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let hl=U.createFramebuffer();this.setRenderTarget=function(D,X=0,Q=0){R=D,w=X,I=Q;let et=!0,q=null,vt=!1,Ut=!1;if(D){let Bt=ct.get(D);if(Bt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(Bt.__webglFramebuffer===void 0)pt.setupRenderTarget(D);else if(Bt.__hasExternalTextures)pt.rebindTextures(D,ct.get(D.texture).__webglTexture,ct.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Wt=D.depthTexture;if(Bt.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(D.width!==Wt.image.width||D.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(D)}}let Zt=D.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);let Jt=ct.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?q=Jt[X][Q]:q=Jt[X],vt=!0):D.samples>0&&pt.useMultisampledRTT(D)===!1?q=ct.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[Q]:q=Jt,O.copy(D.viewport),C.copy(D.scissor),T=D.scissorTest}else O.copy(Y).multiplyScalar(N).floor(),C.copy(J).multiplyScalar(N).floor(),T=lt;if(Q!==0&&(q=hl),nt.bindFramebuffer(U.FRAMEBUFFER,q)&&et&&nt.drawBuffers(D,q),nt.viewport(O),nt.scissor(C),nt.setScissorTest(T),vt){let Bt=ct.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Bt.__webglTexture,Q)}else if(Ut){let Bt=X;for(let Zt=0;Zt<D.textures.length;Zt++){let Jt=ct.get(D.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,Q,Bt)}}else if(D!==null&&Q!==0){let Bt=ct.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(D,X,Q,et,q,vt,Ut,zt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){nt.bindFramebuffer(U.FRAMEBUFFER,Bt);try{let Zt=D.textures[zt],Jt=Zt.format,Wt=Zt.type;if(!st.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-et&&Q>=0&&Q<=D.height-q&&(D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(X,Q,et,q,Ft.convert(Jt),Ft.convert(Wt),vt))}finally{let Zt=R!==null?ct.get(R).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(D,X,Q,et,q,vt,Ut,zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt)if(X>=0&&X<=D.width-et&&Q>=0&&Q<=D.height-q){nt.bindFramebuffer(U.FRAMEBUFFER,Bt);let Zt=D.textures[zt],Jt=Zt.format,Wt=Zt.type;if(!st.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(X,Q,et,q,Ft.convert(Jt),Ft.convert(Wt),0);let xe=R!==null?ct.get(R).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,xe);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Of(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.deleteBuffer(ie),U.deleteSync(De),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,X=null,Q=0){let et=Math.pow(2,-Q),q=Math.floor(D.image.width*et),vt=Math.floor(D.image.height*et),Ut=X!==null?X.x:0,zt=X!==null?X.y:0;pt.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ut,zt,q,vt),nt.unbindTexture()};let Yo=U.createFramebuffer(),Zo=U.createFramebuffer();this.copyTextureToTexture=function(D,X,Q=null,et=null,q=0,vt=null){vt===null&&(q!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=q,q=0):vt=0);let Ut,zt,Bt,Zt,Jt,Wt,ie,xe,De,Me=D.isCompressedTexture?D.mipmaps[vt]:D.image;if(Q!==null)Ut=Q.max.x-Q.min.x,zt=Q.max.y-Q.min.y,Bt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,Jt=Q.min.y,Wt=Q.isBox3?Q.min.z:0;else{let On=Math.pow(2,-q);Ut=Math.floor(Me.width*On),zt=Math.floor(Me.height*On),D.isDataArrayTexture?Bt=Me.depth:D.isData3DTexture?Bt=Math.floor(Me.depth*On):Bt=1,Zt=0,Jt=0,Wt=0}et!==null?(ie=et.x,xe=et.y,De=et.z):(ie=0,xe=0,De=0);let ve=Ft.convert(X.format),Xt=Ft.convert(X.type),Re;X.isData3DTexture?(pt.setTexture3D(X,0),Re=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(pt.setTexture2DArray(X,0),Re=U.TEXTURE_2D_ARRAY):(pt.setTexture2D(X,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ae=U.getParameter(U.UNPACK_ROW_LENGTH),wn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Js=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),$r=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);let Ie=D.isDataArrayTexture||D.isData3DTexture,Bn=X.isDataArrayTexture||X.isData3DTexture;if(D.isDepthTexture){let On=ct.get(D),hn=ct.get(X),pn=ct.get(On.__renderTarget),ul=ct.get(hn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,pn.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ul.__webglFramebuffer);for(let gs=0;gs<Bt;gs++)Ie&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(D).__webglTexture,q,Wt+gs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(X).__webglTexture,vt,De+gs)),U.blitFramebuffer(Zt,Jt,Ut,zt,ie,xe,Ut,zt,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||D.isRenderTargetTexture||ct.has(D)){let On=ct.get(D),hn=ct.get(X);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Yo),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zo);for(let pn=0;pn<Bt;pn++)Ie?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,On.__webglTexture,q,Wt+pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,On.__webglTexture,q),Bn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,vt,De+pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,vt),q!==0?U.blitFramebuffer(Zt,Jt,Ut,zt,ie,xe,Ut,zt,U.COLOR_BUFFER_BIT,U.NEAREST):Bn?U.copyTexSubImage3D(Re,vt,ie,xe,De+pn,Zt,Jt,Ut,zt):U.copyTexSubImage2D(Re,vt,ie,xe,Zt,Jt,Ut,zt);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Bn?D.isDataTexture||D.isData3DTexture?U.texSubImage3D(Re,vt,ie,xe,De,Ut,zt,Bt,ve,Xt,Me.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,vt,ie,xe,De,Ut,zt,Bt,ve,Me.data):U.texSubImage3D(Re,vt,ie,xe,De,Ut,zt,Bt,ve,Xt,Me):D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,ie,xe,Ut,zt,ve,Xt,Me.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,ie,xe,Me.width,Me.height,ve,Me.data):U.texSubImage2D(U.TEXTURE_2D,vt,ie,xe,Ut,zt,ve,Xt,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Js),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$r),vt===0&&X.generateMipmaps&&U.generateMipmap(Re),nt.unbindTexture()},this.initRenderTarget=function(D){ct.get(D).__webglFramebuffer===void 0&&pt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?pt.setTextureCube(D,0):D.isData3DTexture?pt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?pt.setTexture2DArray(D,0):pt.setTexture2D(D,0),nt.unbindTexture()},this.resetState=function(){w=0,I=0,R=null,nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Oo=class n extends Pe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ge;let i=this,s=e.color!==void 0?new Ot(e.color):new Ot(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new zn,f=new k,d=new k,u=new k,p=new $t,x=new k(0,0,-1),g=new Qt,m=new k,v=new k,_=new Qt,y=new $t,b=this.camera,w=new gn(r,a,{samples:l,type:gi}),I=new He({name:c.name!==void 0?c.name:"unspecified",uniforms:Zc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=w.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(R,M,S){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),p.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(u),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(f),b.lookAt(v),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=b.projectionMatrix;_.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],_.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],_.z=-1,_.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(_)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-o,C.elements[14]=g.w,i.visible=!1;let T=R.getRenderTarget(),E=R.xr.enabled,L=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,b),R.xr.enabled=E,R.shadowMap.autoUpdate=L,R.setRenderTarget(T);let P=S.viewport;P!==void 0&&R.state.viewport(P),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Oo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Br(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new me,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=gd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let p=gd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function gd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+f,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yt=Math.PI,oe=yt*2,xd=yt/180;function _d(n=351){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var Y2=_d();function Nh(n,t=!1){let e=new $e(n);return e.colorSpace=Je,e.wrapS=e.wrapT=mr,e.magFilter=t?on:dn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function e_(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new Mo(n)}var vd=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic","indigo","bond","ivory","via","die","chrono","cell","register"],yd=vd,el=class{constructor(t,e,i){this.scene=t,this.images=e,this.key=i,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=e_(),this.r=_d(i.charCodeAt(0)*17+i.length),this.cube=new ue,this.bill=new vn}tex(t){return this.maps[t]||(this.maps[t]=Nh(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let i=vd.indexOf(e),s;if(i<0)s=new cn({vertexColors:!0});else{let r=i>=18&&i<27,a={vertexColors:!0,map:this.tex(t),side:r?Ye:Cn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut","indigo","bond","ivory","via","die","chrono"].includes(t)?s=new Be({...a,specular:t==="brass"?9793084:4602939,shininess:26}):s=new cn(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial","cell","die","chrono"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,i,s,r,a=1,o=1,c=1,l=[0,0,0],h=[1,1],f=16777215,d=!0){let u=typeof e=="number"?"flat":e;u==="flat"&&(f=e);let p=u+Number(d);this.groups.has(p)||this.groups.set(p,{type:u,casts:d,geos:[]});let x=t.index?t.toNonIndexed():t.clone(),{uv:g,position:m}=x.attributes,v=new Float32Array(m.count*3),_=new Ot(f);for(let y=0;y<m.count;y++)v[y*3]=_.r,v[y*3+1]=_.g,v[y*3+2]=_.b,g.setXY(y,g.getX(y)*h[0],g.getY(y)*h[1]);x.setAttribute("color",new ye(v,3)),x.scale(a,o,c),x.applyMatrix4(new $t().makeRotationFromEuler(new xn(...l,"YXZ"))),x.translate(i,s,r),this.groups.get(p).geos.push(x)}box(t,e,i,s,r,a,o,c=[0,0,0],l=[1,1],h=16777215,f=!0){this.put(this.cube,o,t,e,i,s,r,a,c,l,h,f)}panel(t,e,i,s,r,a,o=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,a,t,e,i,s,r,1,o,c,l,h)}floor(t,e,i,s,r,a=1,o=1,c=0,l=16777215){this.panel(t,c,e,i,s,r,[-yt/2,0,0],[a,o],l)}cyl(t,e,i,s,r,a,o=s,c=12,l=[0,0,0],h=!0){this.put(new Rn(o,s,r,c),a,t,e,i,1,1,1,l,[1,1],16777215,h)}hoop(t,e,i,s,r,a,o=0,c=0,l=oe){this.put(new ci(s,r,6,Math.max(16,Math.ceil(l*6)),l),a,t,e,i,1,1,1,[o,c,0])}beam(t,e,i,s){let r=new k(...t),a=new k(...e),o=a.clone().sub(r),c=new Rn(i,i*1.1,o.length(),7);c.applyQuaternion(new si().setFromUnitVectors(new k(0,1,0),o.normalize()));let l=r.lerp(a,.5);this.put(c,s,l.x,l.y,l.z)}mesh(t,e,i,s,r,a=!1){let o=new Pe(t,e);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(t,e,i,s,r,a=.6){let o=new Rs(new es({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Hn,opacity:a,fog:!1}));return o.position.set(t,e,i),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(c=>o.material.opacity=a*(.94+.06*Math.sin(4*c+t*9))),o}contact(t,e,i,s,r,a=.64){let o=this.mesh(this.bill,new ze({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),t,e+.018,i);return o.scale.set(s,r,1),o.rotation.x=-yt/2,o}lamp(t,e,i,s,r,a,o=.07){let c=new Ao(s,r,a,1.65);return c.position.set(t,e,i),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+o*Math.sin(2*l+t*8)+o*.38*Math.cos(6*l))),c}luminous(t,e,i,s,r,a=1.4){return this.mesh(t,new ze({color:new Ot(r).multiplyScalar(a)}),e,i,s)}finish(){for(let{type:t,geos:e,casts:i}of this.groups.values()){let s=this.mesh(Br(e,!1),this.surface(t),0,0,0,i);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var Or=14788180,ko=2636100,Hs=9658415,nl=class extends el{plant(t,e,i,s,r="leaves",a=!0){let o=a?3:1;for(let c=0;c<o;c++)this.panel(t,e+c*s*.045,i+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,i,s="leaves",r=0){this.cyl(t,r+i*.29,e,i*.067,i*.6,"wood",i*.035,9);for(let a=0;a<8;a++){let o=a*2.4,c=a/8,l=Math.cos(o)*i*c*.42,h=Math.sin(o)*i*c*.39,f=r+i*(.93-c*.38);this.beam([t,r+i*.31,e],[t+l,f,e+h],i*.03,5453611),this.plant(t+l,f,e+h,i*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,i*.88,i*.74)}pot(t,e,i=.8,s="pink",r=0){this.cyl(t,r+i*.26,e,i*.22,i*.52,11031089,i*.35),this.cyl(t,r+i*.49,e,i*.37,i*.1,16759153),this.plant(t,r+i*.78,e,i*1.22,s),r<.1&&this.contact(t,r,e,i*1.7,i)}lantern(t,e,i,s=1,r=0,a=!1){if(r){this.cyl(t,e+r*.5,i,.056*s,r,ko);for(let[o,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+o,i,c*s,.13,Hs);e+=r}this.cyl(t,e,i,.23*s,.11*s,ko,.17*s,6),this.cyl(t,e+.51*s,i,.33*s,.25*s,ko,.07*s,6),this.cyl(t,e+.66*s,i,.065*s,.18*s,Or,.025*s),this.luminous(new Rn(.18*s,.125*s,.38*s,6),t,e+.22*s,i,16759880,3.6);for(let o=0;o<6;o++){let c=o*yt/3;this.cyl(t+Math.cos(c)*.17*s,e+.22*s,i+Math.sin(c)*.17*s,.017*s,.39*s,Hs,.017*s,5)}this.glow(t,e+.2*s,i+.21*s,16755506,2.25*s,.88),a&&this.lamp(t,e+.18*s,i+.4*s,16750656,5.9*s,4.3*s)}column(t,e,i=5,s=.42,r="brick",a=0){this.cyl(t,a+i/2,e,s,i,r,s*.89,12);for(let[o,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,Or],[.51,1.17,.13,r],[i-.41,1.23,.13,Or],[i-.18,1.57,.31,r]])this.cyl(t,a+o,e,s*c,l,h,s*c,12)}rail(t,e,i,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((e-t)/1.8)),c=(e-t)/o,l=r?"wood":"brick";for(let h=0;h<=o;h++){let f=t+h*c;if(this.box(f,s+a*.55,i,.27,1.1*a,.26,l),this.box(f,s+a*1.16,i,.35,.087,.34,Or),h===o)break;if(r)this.beam([f,s+.08,i],[f+c,s+a*.77,i],.044,Hs),this.beam([f,s+a*.77,i],[f+c,s+.08,i],.044,Hs);else for(let d=1;d<5;d++)this.cyl(f+c*d/5,s+a*.5,i,.068,a*.86,l,.052,7)}this.box((t+e)*.5,s+a*.88,i,e-t,.13,.18,l,[0,0,0],[o,1]),this.box((t+e)*.5,s+.07,i,e-t,.15,.24,l,[0,0,0],[o,1])}barrel(t,e,i=1,s=0){this.cyl(t,s+.43*i,e,.38*i,.86*i,"wood",.38*i);for(let r of[.1,.67,.84])this.cyl(t,s+r*i,e,.393*i,.054*i,ko);this.cyl(t,s+.878*i,e,.334*i,.025,"wood"),this.contact(t,s,e,1.6*i,1.1*i)}stalls(t,e,i=!0){let s=i?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,Hs);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=t+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,e,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,e+.87,.35,.31,.062,o),this.cyl(a,2.024,e+.87,.177,.064,o,.177,12,[yt*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,i,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*yt/19;this.box(t+Math.cos(o)*s,e+Math.sin(o)*s,i,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(t,e,i+.19,s-.13,.037,Or,0,0,yt)}cog(t,e,i,s,r=.26,a=12683066){let o=new Pi;o.position.set(t,e,i),this.scene.add(o);let c=new Be({vertexColors:!0,specular:15184744,shininess:33}),l=[];function h(u,p=0,x=0,g=0,m=a){u.rotateZ(p),u.translate(Math.cos(p)*x,Math.sin(p)*x,g);let{count:v}=u.attributes.position,_=new Float32Array(v*3),y=new Ot(m);for(let b=0;b<v;b++)y.toArray(_,b*3);u.setAttribute("color",new ye(_,3)),l.push(u.index?u.toNonIndexed():u)}let f=(u,p,x,g)=>h(new Rn(u*s,u*s,p*s,12).rotateX(yt/2),0,0,x*s,g);h(new ci(s*.86,s*.116,6,40)),h(new ci(s*.78,s*.026,5,40),0,0,s*.087,16764795),f(.234,.26,0,a),f(.183,.044,.141,16764803),f(.147,.038,.169,1389636),f(.066,.044,.194,5611417);for(let u=0;u<20;u++)h(new ue(.18*s,.125*s,.16*s),oe*u/20,.982*s);for(let u=0;u<8;u++){let p=yt*u/4;h(new ue(s*.67,.09*s,.132*s),p,s*.49),h(new ue(s*.493,.03*s,.024*s),p,s*.504,s*.072,16764279),h(new ue(.117*s,.125*s,.039*s),p,s*.875,s*.119,6897973),h(new Rn(.037*s,.04*s,.035*s,6).rotateX(yt/2),p,s*.875,s*.146,16767626)}let d=new Pe(Br(l),c);return d.castShadow=d.receiveShadow=!0,o.add(d),this.effects.push(u=>o.rotation.z=u*r),o}gem(t,e,i,s,r=5435903){let a=this.luminous(new Gn(s),t,e,i,r,1.65);a.scale.y=1.76;let o=this.mesh(new Gn(s*1.04),new ze({color:16772540,wireframe:!0}),t,e,i);o.scale.y=a.scale.y;let c=this.glow(t,e,i+.08,r,6*s);return this.effects.push(l=>{a.position.y=o.position.y=e+.08*Math.sin(l*2.35+t),a.rotation.y=o.rotation.y=l*1.6}),this.hoop(t,e-.19,i,s*1.42,.028,Or,1.34),{core:a,halo:c}}wheel(t,e,i,s,r){let a=this.cog(t,e,i,s,r,9986866);for(let o=0;o<14;o++){let c=oe*o/14,l=this.mesh(new ue(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),a.add(l)}return this.hoop(t,e,i+s*.2,s*.88,.074,Hs),a}water(t,e,i,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new Oo(new vn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,i),h.rotation.x=-yt/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(f=>h.material.uniforms.clock.value=f);return}let c=new He({side:Ye,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),l=this.mesh(new vn(s,r),c,t,e,i);l.rotation.x=a?0:-yt/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function kr(n,t,e,i,s,r,a,o){n.cyl(t,e+r*.5,i,s,r,a,s,12,[0,0,0],!1),n.cyl(t,e+r-.172,i,s*1.08,.22,3158854,s*1.14),n.cyl(t,e+r,i,s*1.13,.2,15182930,s*1.13),n.cyl(t,e+r-1.53,i,s*1.054,.127,9788985,s*1.066),n.cyl(t,e+r-1.62,i,s*1.017,.061,14988400,s*1.018),n.cyl(t,e+r+s*.8,i,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),n.cyl(t,e+r+s*1.8,i,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82,h=t+Math.sin(l)*s,f=i+Math.cos(l)*s;n.box(h,e+r-.921,f,.551*s,1.123,.087,ko,[0,l,0]),n.panel(h+Math.sin(l)*.052,e+r-.941,f+Math.cos(l)*.052,.47*s,.99,"window",[0,l,0]),n.box(h,e+r-1.435,f,.67*s,.11,.268,Hs,[0,l,0])}}function il(n,t,e,i,s){let r=n.mesh(new _n(s,48),new ze({map:n.tex("rose")}),t,e,i);n.hoop(t,e,i,s,.094,15182930);for(let a=0;a<3;a++){let o=n.mesh(new ci(s*(1.24+a*.13),.04,7,76),new Be({color:15182930,emissive:10440469}),t,e,i,!0);n.effects.push(c=>o.rotation.set(.84+a*.81,c*.27+a*1.39,c*.45,"ZXY"))}n.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),n.glow(t,e,i+.2,4127487,s*2.69,.58)}var bd=4728882,Vr=1386808,zr=10640689,yn=15183456,sl=16768923,Md={watch:8601132,custom:1201001,pump:2516316,lab:2380410,side:6897994},Ws=n=>[0,0,n],n_=[yt/2,0,0];function Gr(n,t,e,i,s,r,a=0){let o=e-a;for(let l of[-1,1]){let h=t+l*s;n.box(h,a+o*.5,i,.211,o,.24,Vr),n.box(h,a+o*.5,i+.111,.128,o,.082,r),n.box(h-l*.051,a+o*.5,i+.16,.026,o,.035,yn);for(let[f,d,u,p]of[[a+.17,.34,.34,"quaywall"],[a+.38,.29,.075,zr],[e-.16,.25,.09,yn],[e-.05,.34,.11,"brass"]])n.box(h,f,i+.052,d,u,.32,p)}let c=11;for(let l=0;l<c;l++){let h=(l+.5)*yt/c,f=s+.029,d=Math.cos(h),u=Math.sin(h),p=l%5===0;n.box(t+f*d,e+f*u,i+.122,p?.248:.166,s*.264,.173,p?"brass":r,Ws(h)),l%2===1&&n.box(t+f*d,e+f*u,i+.218,.071,.071,.046,sl,Ws(h+yt*.25))}n.hoop(t,e,i+.217,s-.061,.026,yn,0,0,yt),n.box(t,e+s,i+.218,.194,.194,.109,Vr,Ws(yt*.25)),n.box(t,e+s,i+.281,.112,.112,.051,7331020,Ws(yt*.25))}function Sd(n,t,e,i,s,r,a,o){let c=Md[a]||Md.watch,l=t-s*.5,h=t+s*.5,f=s*.5,d=e===0&&n.key==="quay";for(let u of[-1,1]){let p=t+u*(f+1)*.49,x=f-1.21;for(let m of[-1,1]){let v=p+m*x*.5;n.box(v,e+1.62,i+.247,.106,2.19,.102,c),n.box(v,e+1.63,i+.309,.03,2.15,.033,yn),n.beam([v,e+2,i+.25],[v,e+2.54,i+.783],.054,bd),n.box(v,e+2.01,i+.335,.166,.155,.102,"brass"),x>1&&n.box(v-m*.16,e+.467,i+.436,.11,.31,.21,bd,[.5,0,0])}n.box(p,e+.613,i+.626,x+.272,.213,.14,c),n.box(p,e+.725,i+.682,x+.32,.052,.072,zr),n.box(p,e+2.53,i+.889,x+.55,.156,.105,c),n.box(p,e+2.625,i+.915,x+.61,.062,.083,yn);for(let m=-2;m<=2;m++)n.box(p+m*(x+.32)*.208,e+2.478,i+.949,.089,.089,.038,m?yn:sl,Ws(yt/4));let g=t+u*(f-.08);n.box(g,e+1.53,i+.153,.22,2.88,.216,"wood");for(let m of[.44,2.39,2.91])n.box(g,e+m,i+.178,.28,.109,.26,"brass");if(o>4){n.box(p,e+3.154,i+.361,x+.27,.17,.612,"wood"),n.box(p,e+3.206,i+.682,x+.32,.079,.08,yn);for(let m of[-1,1])n.box(p+m*x*.417,e+3.4,i+.638,.057,.426,.061,Vr);n.box(p,e+3.58,i+.65,x+.16,.063,.068,c)}}if(d){let u=i-r*.5;n.floor(t,u,s,r,a==="custom"?"greenroof":"clay",2.7,2,3.095,12038829);for(let p of[l,h])n.box(p,3.08,u,.18,.116,r,"wood");for(let p of[i,i-r])n.box(t,3.08,p,s,.116,.164,"wood"),n.box(t,3.144,p,s,.02,.055,zr);for(let p=-2;p<=2;p++){let x=t+p*s*.186;n.box(x,3.097,u,.07,.046,r-.16,Vr),n.box(x,3.124,u,.038,.021,r-.18,zr)}n.box(t,3.104,u,s,.035,.14,"wood"),n.floor(t,u,1.27,1.27,"bond",1,1,3.126),n.hoop(t,3.126,u,.647,.022,yn,yt*.5)}if(Gr(n,t,e+1.68,i+.31,1.01,c,e),a!=="side"){n.box(t,e+o-.21,i+.26,s+.52,.209,.353,"wood"),n.box(t,e+o-.316,i+.371,s+.61,.062,.147,zr);for(let u of[l+.26,h-.26])n.box(u,e+o-.48,i+.236,.202,.42,.24,c),n.box(u,e+o-.636,i+.294,.24,.081,.28,yn)}}function zi(n,t,e,i,s,r,a=Vr){for(let o of[-1,1]){n.box(t+o*s*.5,e,i,.109,r+.122,.143,a),n.box(t+o*(s*.5-.055),e,i+.075,.033,r,.047,yn),n.box(t,e+o*r*.5,i,s+.174,.107,.135,a),n.box(t,e+o*(r*.5-.055),i+.074,s,.033,.055,yn);for(let c of[-1,1]){let l=t+c*s*.5,h=e+o*r*.5;n.box(l,h,i+.084,.152,.152,.108,"brass",Ws(yt*.25)),n.cyl(l,h,i+.147,.045,.039,sl,.045,8,n_,!1)}}}function Fh(n,t,e,i,s,r){let a=e+r*.5;for(let o of[-1,1])n.box(t+o*s*.45,e,i,.093,r,.113,Vr),n.box(t+o*s*.45,e,i+.063,.031,r,.027,yn),n.box(t+o*s*.4,a+.108,i-.078,.094,.381,.153,zr),n.box(t+o*s*.4,a+.301,i-.078,.103,.103,.105,sl,Ws(yt/4));for(let o of[-1,1]){let c=e+o*(r*.5-.078);n.box(t,c,i-.218,s+.122,.143,.554,"brass"),n.box(t,c-o*.112,i,s+.018,.045,.116,yn)}n.cyl(t,a+.26,i-.24,.41,.48,"indigo",.07,8),n.cyl(t,a+.51,i-.24,.103,.135,yn,.062,8)}var qn=14459988,Xn=9918253,bn=5715501,wd=2437950,Bh=1533817,ge=[0,0,0];function Oh(n,t,e,i,s=.76){n.cyl(t,e+s*.5,i,.086,s,"wood"),n.cyl(t,e+s,i,.123,.104,qn)}function Dn(n,t,e,i,s=0,r=.65){let a=Math.ceil(Math.abs(i-e)/1.6);for(let o=0;o<=a;o++)Oh(n,t,s,e+o*(i-e)/a,r);for(let o of[.28,.91])n.beam([t,s+r*o,e],[t,s+r*o,i],.053,bn)}function Xs(n,t=0){for(let e of Ze[n.key].tiles.slice(t)){if(e.moving)continue;let{l:i,n:s,r,b:a,h:o,end:c,mat:l}=e,h=r-i,f=a-s,d=(r+i)/2,u=(a+s)/2,p=l==="wood"||l==="walnut",x=l==="moss"?"moss":n.key==="quay"?"quaywall":"brick";if(o===c){let v=p?.28:n.key==="spire"?o+5.65:n.key==="quay"?o+1.65:2.72;if(n.box(d,o-v/2-.019,u,h,v,f,p?"wood":x,ge,[Math.ceil(h/3),Math.ceil(v/3)]),n.floor(d,u,h,f,l,l==="indigo"?Math.ceil(h/2.6):h/(p?3:3.6),l==="indigo"?Math.ceil(f/2.6):f/(p?2.8:3.6),o),n.box(d,o-.12,a-.01,h,.21,.14,p?"wood":x,ge,[h/2,1]),p)for(let _ of[i+.18,r-.18]){n.box(_,o-.19,u,.17,.33,f+.12,"wood",ge,[1,f/2.5]);for(let y=s+.2;y<a;y+=2.73)n.cyl(_,o-2.1,y,.128,4.2,"wood")}continue}let g=Math.ceil(Math.abs(o-c)/.158),m=f/g;for(let v=0;v<g;v++){let _=s+(v+.5)*m,y=$o(e,_)+.019,b=p?.29:y-c+.31;if(n.box(d,y-b/2,_,h,b,m+.002,l,ge,[Math.round(h/1.55),1]),n.box(d,y-.017,_+m*.5,h,.039,.037,v%4===0?qn:p?Xn:12558965),v%4===0)for(let w of[i+.19,r-.19])n.box(w,y+.008,_,.14,.011,m*.68,"brass")}for(let v of[i+.02,r-.02]){let _=Math.ceil(f/1.77);for(let y=0;y<=_;y++){let b=s+y*f/_;Oh(n,v,$o(e,b),b,.68)}for(let y of[.12,.62])n.beam([v,o+y,s],[v,c+y,a],y>.2?.064:.092,y>.2?qn:bn)}}}function Vi(n,t,e,i,s,r,a,o=2){let c=a==="watch",l=a==="custom",h=l||a==="lab",f=c||a==="lab",d=s/2,u=o*2.62+.52,p=h?"greenroof":"clay",x=i-r/2,g=l?16698017:c?16768956:h?11062466:16769976;n.box(t,(e-1.92)*.5,x,s+.68,e+1.95,r+.46,"quaywall",ge,[2,2]),n.box(t,e-.27,i+.55,s+.63,.51,1.01,"quaywall",ge,[3,1]),n.box(t,e+u*.5-.07,x,s,u+.14,r,"lime",ge,[2,2],g),n.box(t,e+.33,x,s+.15,.66,r+.15,"quaywall",ge,[3,1]);for(let v=0;v<=o;v++){let _=e+(v?v*2.62+.4:.61);if(n.box(t,_,x,s+.25,.145,r+.26,"wood",ge,[3,1]),v>0&&v<o){n.panel(t,_+1.3,i+.097,s-.14,2.56,"bay",ge,[2,1]);for(let y of[-1,1])n.panel(t+y*(d+.02),_+1.31,x,r-.1,2.6,"bay",[0,y*yt/2,0],[2,1])}}for(let v of[-1,1]){let _=t+v*(d-.09);for(let b of[i,x,i-r])n.box(_+v*.07,e+u*.5,b,.19,u,.19,"wood",ge,[1,3]);for(let b=0;b<3;b++){let w=i-r*(b+.5)/3;n.panel(_+v*.126,e+1.6,w,1.21,1.76,a==="pump"?"cell":"window",[0,v*yt/2,0])}let y=t+v*(d+1)*.49;n.box(y,e+1.56,i+.14,d-1.1,2.4,.16,"wood"),n.panel(y,e+1.6,i+.231,d-1.27,2.2,a==="pump"?"cell":a==="lab"?"die":l?"register":f?"horology":"window"),n.box(y,e+.57,i+.34,d-1.06,.19,.56,"wood");for(let b=-1;b<=1;b++)n.plant(y+b*.52,e+.75,i+.61,.74,b===0||!f?"pink":"ivy",!1);n.box(y,e+2.82,i+.4,d-.69,.14,1.06,p,[.45,0,0],[1.8,1]),n.lantern(t+v*1.08,e+1.72,i+.48,.79);for(let b of[i+.17,i-r-.13])n.beam([_,e+2.19,b],[_-v*.88,e+2.99,b],.082,bn);if(o>1)for(let b=0;b<3;b++)n.plant(y+(b-1)*.55,e+3.28,i+.34,1.15+b*.15,b===1?"pink":"ivy",!1)}n.panel(t,e+1.33,i+.14,2.05,2.6,a==="pump"||l?"lift":"portal"),n.arch(t,e+1.68,i+.19,1.01),o>1&&Sd(n,t,e,i,s,r,a,u);for(let v=0;v<3;v++)n.box(t,e+.03+v*.073,i+.73-v*.22,2.34-.13*v,.092,.25,"brick",ge,[2,1]);let m=r*.37;for(let v of[-1,1]){n.box(t,e+u+m/2-.06,x+v*r*.25,s+.74,.19,r*.68+.64,p,[v*.64,0,0],[s/2.23,1.64]);for(let y of[-1,1])n.beam([t+v*d,e+u+m,x],[t+v*d,e+u-.03,x+y*r*.5],.11,bn);let _=new me;_.setAttribute("position",new ne([0,0,v*r/2,0,0,-v*r/2,0,m,0],3)),_.setAttribute("uv",new ne([0,0,1,0,.5,1],2)),_.computeVertexNormals(),n.put(_,"lime",t+v*d,e+u,x,1,1,1,ge,[1,1],g)}if(n.box(t,e+u+m,x,s+.68,.22,.26,Xn),n.box(t+d*.62,e+u+m,x-.57,.68,1.97,.71,"quaywall"),n.box(t+d*.62,e+u+m+1,x-.57,.88,.24,.88,"brick"),c||a==="lab"){let v=c?.92:1.35,_=e+u-.63;n.cyl(t,_,i+.34,v+.09,.26,Xn,v+.09,32,[yt/2,0,0]),n.put(new _n(v,48),c?"dial":"rose",t,_,i+.48),n.hoop(t,_,i+.51,v,.062,qn),c||n.cog(t,_,i+.54,v*1.22,.08)}(l||a==="pump")&&n.panel(t,e+u-.93,i+.39,1.24,1.89,"banner"),n.glow(t,e+1.1,i+.68,l?6149101:16752953,2.4,.52),(f||l)&&n.lamp(t,e+1.67,i+.86,l?8707305:16751666,l?5.4:5.9,4.3)}function i_(n,t,e,i){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])n.cyl(t,e+r,i,s,a,o,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);n.hoop(t,r,i,s,.069,qn,yt/2);let a=n.luminous(new _n(s,32),t,r+.015,i,3653052,.85);a.rotation.x=-yt/2}for(let s=0;s<9;s++){let r=oe*s/9,a=c=>new k(t+Math.cos(r)*c,e,i+Math.sin(r)*c),o=new Fi(a(.61).setY(e+1.19),a(1.05).setY(e+1.38),a(1.06).setY(e+.44));n.luminous(new Ds(o,7,.024,5),0,0,0,10616319,.85)}n.gem(t,e+1.79,i,.254),n.lamp(t,e+1.22,i,5171702,4.9,3.8)}function zo(n,t,e,i,s){let r=o=>[t+o*(e-t),i-.88*Math.sin(o*yt),s+.45*o],a=Math.floor((e-t)/.55);for(let o=0;o<a;o++){let c=r(o/a),l=r((o+1)/a);n.beam(c,l,.017,bn);let[h,f,d]=r((o+.5)/a);o%4===0?n.lantern(h,f-.34,d,.43):n.cyl(h,f-.29,d,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function Vo(n,t,e,i=!0){let s=(r,a,o)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[t-1.97+3.91*c,o+l,e+a*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let c=-1.31+.133*o;n.beam(s(a,r,c),s(a+1,r,c),o===5?.074:.094,[bn,3236964,Bh,8798500,bn,14196307][o])}a%2===0&&n.beam(s(a,r,-1.21),s(a,r,-.54),.047,Xn),n.beam(s(a,r,-1.15),s(a,0,-1.15),.19,bn)}for(let a of[0,10])n.beam(s(a,r,-.61),s(a,0,-.61),.079,Xn)}for(let r of[0,10])for(let a=0;a<5;a++)n.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,bn);for(let r of[1,3,7,9])n.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(n.barrel(t-.71,e,.51,-1.07),n.box(t-1.24,-.73,e,.49,.44,.41,"brass"),n.lantern(t+1.51,-.53,e-.14,.51),n.cyl(t+1.87,-.56,e,.073,.79,Xn),n.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Xn),i){n.cyl(t,.68,e,.061,3.47,"wood",.039),n.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,qn),n.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){n.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,bn);let a=(o,c)=>[t+r*(.066+1.29*(1-c)*o),.13+2.1*c+.067*o,e+.28*Math.sin(o*yt)*(1-c)+.06*r*o];for(let o=0;o<7;o++){let c=o/7,l=(o+1)/7,h=[],f=[];for(let u=0;u<6;u++){let p=u/6,x=(u+1)/6;for(let[g,m]of[[p,c],[x,c],[x,l],[p,c],[x,l],[p,l]])h.push(...a(g,m)),f.push(g,m)}let d=new me;d.setAttribute("position",new ne(h,3)),d.setAttribute("uv",new ne(f,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(u,p)=>h.length/3-1-p)),d.computeVertexNormals(),n.put(d,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),n.beam(a(0,c),a(1,c),.009,Xn)}}}}function Td(n){let e=new Gn(1,0),i=new ze,s=new we,r=new Ni(e,i,52);r.frustumCulled=!1,n.scene.add(r);let a=Array.from({length:52},(o,c)=>(r.setColorAt(c,new Ot([16762717,15164973,16572315,14129207][c%4])),[n.r()*26-13,n.r()*25-17,n.r()*6,.58+n.r()*.64]));n.effects.push(o=>{for(let c=0;c<52;c++){let[l,h,f,d]=a[c],u=(o*d+f)%6;s.position.set(l+.83*Math.sin(o*d+c)+u*.2,6.5-u,h+.44*Math.cos(o+c)),s.rotation.set(o*d*1.5,c+o*1.74,c+Math.cos(o*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-u)*2.1,u*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),n.track.push(r)}function Ed(n){n.water(0,-1.29,-6,97,86),Xs(n);for(let[t,e,i,s]of[[0,.95,4.67,4.67],[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])n.floor(t,e,i,s,"cobble",i/3,s/3,.009);n.floor(0,.95,2.81,2.81,"compass",1,1,.021);for(let t of[1.88,1.98])n.hoop(0,.031,.95,t,.023,qn,yt/2);for(let t of[-1,1]){n.box(t*5.12,.021,.94,6.1,.024,.033,qn);for(let e of[-2.54,4.54])for(let i=0;i<6;i++)n.floor(t*(2.78+i*1.65),e,1.65,.47,"mosaic",4,1,.019);for(let[e,i]of[[2.03,3.85],[6.1,13]])n.rail(t<0?-i:e,t<0?-e:i,4.99,0,!1,.61);n.lantern(t*2.37,0,4.84,1,1.65,!0),n.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),n.lantern(t*2.4,0,-2.64,1,2.16,!0),n.lantern(t*2.49,2.4,-8.81,.97,1.64),n.pot(t*2.79,-8.4,1.02,"daisy",2.4),n.pot(t*8.59,-1.99,1.13,"leaves"),n.lantern(t*9.1,.09,-4.78,.87,1.76),n.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),n.tree(t*13.62,-12.69,6.89,"leaves",1.45),n.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),n.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),n.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let i=e*2.39,s=Math.cos(i),r=Math.sin(i);n.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),(e<2||e>3)&&n.plant(t*(2.49+.98*e),-.12,5.21,1.14+n.r()*.75,e%4?"ivy":"daisy",!1)}Dn(n,t*13,-3,4.69),Dn(n,t*13,-13.9,-8.1,2.4),n.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}Vi(n,-5.57,0,-3,6.22,4.93,"watch"),Vi(n,5.57,0,-3,6.22,4.93,"custom"),Vi(n,-10.84,2.4,-14,5.76,4.67,"pump"),Vi(n,5.92,2.4,-14,6.8,5.61,"lab",3),Vi(n,12.33,2.4,-15.36,5.73,4.33,"watch"),Vi(n,-14.97,-.52,-.51,4,5.4,"side",3),Vi(n,15.62,-.72,1.11,5.09,6.71,"side",2),Td(n),n.stalls(-10.5,-.29),n.barrel(-9.18,-.49),n.barrel(10.94,3.25),n.barrel(6.88,10.04),n.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])Oh(n,t,0,e,.81);n.lantern(-1.84,0,10.22,.94,1.18,!0);for(let t of[-1,1])Dn(n,t*7.54,7.45,10.56,0,.45);for(let[t,e,i]of[[-5.61,12.61,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])Vo(n,t,e,i);zo(n,-2.78,2.78,4.73,-5.95),zo(n,8.11,13.42,3.81,-2.81),zo(n,-13.27,-8.47,4.42,-2.21),i_(n,0,2.4,-11.04);for(let t of[-1,1])n.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);n.rail(-8.06,-5.72,-13.93,2.4),n.rail(-2.22,2.47,-13.93,2.4),n.box(1.76,.65,-16.14,1.76,3.46,4.31,"quaywall",ge,[1,2]),n.floor(1.76,-16.14,1.76,4.31,"moss",1,2,2.388);for(let t=0;t<4;t++)n.panel(1.78,2.605,-14.46-t*.73,1.62,1.18,t%2?"ivy":"daisy",[-.61,-.13,0]);n.rail(-8.96,.96,-20.86,3.9),n.rail(-8.98,-5.78,-17.12,3.9,!0,.54),n.rail(-2.21,.93,-17.12,3.9,!0,.54),Dn(n,-8.91,-20.95,-17,3.9),Dn(n,.93,-21,-17,3.9),n.tree(-7.9,-20.17,4.76,"autumn",3.9),n.lantern(-.06,3.9,-20.77,.89,1.34,!0),n.pot(-1.07,-20.45,.88,"pink",3.9),n.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;n.column(e,-25.33,6.72,.41,"quaywall",-1.6),n.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&n.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}n.rail(-18,18,-25.33,5.09),n.box(0,4.99,-25.33,37,.31,1.42,"brick",ge,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,i=-31-n.r()*6,s=5+n.r()*8;n.box(e,s/2-2,i,3.63,s,4,"bay",ge,[1,4],16765621,!1),n.cyl(e,s-.6,i,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,yt*.25,0],!1)}}function Ad(n){n.water(0,-2.34,-6,83,72),Xs(n);for(let t=-8;t<=8;t++){let e=t*2.12,i=-20.33-n.r()*3,s=7.3+n.r()*6;n.box(e,s/2-3,i,2.78,s,4.38,"moss",ge,[1,3],8763526,!1),n.tree(e,i,s*.62,"leaves",s-3),t%3===0&&n.water(e,s/2-3,i+2.23,1.57,s,!0),n.plant(e,s-3,i+2.25,2.67,"ivy")}for(let t of[-1,1]){n.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),n.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),n.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),t===1?(Dn(n,11.91,-1.95,2.55),Dn(n,11.91,4.91,7.8)):Dn(n,t*11.91,-1.95,7.8),Dn(n,t*5.12,-1.91,4.47),n.tree(t*11.21,t>0?7.65:6.57,t>0?2.41:4.86,t>0?"autumn":"pine"),n.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),n.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),n.tree(t*3.29,-15.6,4.91,"leaves",3.55),n.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),n.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),n.lantern(t*4.83,0,7.08,.9,1.7,!0),n.wheel(t*4.79,.39,-3.31,1.84,.26*t),n.water(t*4.59,.08,-5.74,1.81,4.97,!0),n.water(t*5.32,1.22,-12.65,1.68,7.82,!0),n.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",ge,[1,3]),n.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let i=t*(5.28+e*.57);n.plant(i,.18,8.08,.82+n.r()*.87,e%3?"leaves":"fungi",!1),n.plant(i,2.11,-5.88,.97+n.r()*.67,e%4?"ivy":"pink",!1),(t<0||e<6||e>8)&&n.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++){let i=t*((t===1&&e>=3?22.85:13.36)+n.r()*2),s=-10+e*4.5;n.tree(i,s,5+n.r()*4,e%2?"leaves":"pine",-1),n.cyl(i,-2,s,1.94,3.24,"moss",1.25,9),n.cyl(i+.86,-2.06,s+.67,1.26,1.95,"moss",.72,7)}n.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){n.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",ge,[2,1]),n.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),n.column(t*3.79,-7.87,4.96,.42,"moss",-3),n.column(t*3.79,6.16,2.77,.36,"moss",-3),n.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,bn),n.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,bn),n.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Xn),n.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)n.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),n.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}n.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",ge,[2,2]),Td(n);for(let t of[-1,1]){for(let e=0;e<6;e++){let i=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);n.plant(i,2.46,s,1.13+n.r()*.32,e%2?"pine":"grass"),n.plant(i,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),n.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),n.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let i=yt*e/8;n.cyl(t*(4.61+1.22*Math.cos(i)),-2.21,-5.72+1.51*Math.sin(i),.37+n.r()*.32,.48+n.r()*.51,"moss",.26+n.r()*.18,7)}for(let e=0;e<4;e++){let i=n.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);n.effects.push(s=>{i.position.y=-1.88+.29*Math.sin(1.8*s+e),i.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}n.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)n.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+n.r(),"ivy",!1);n.rail(-5,-1.85,4.58,0,!0,.57),n.rail(1.85,5,4.58,0,!0,.57),n.rail(-5,5,7.14,0,!0,.52),n.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,i,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){n.column(e,i,1.13,.29,"brick",s);let r=n.gem(e,s+1.94,i,.344),a=n.lamp(e,s+1.52,i+.17,4061951,5,3);n.effects.push((o,c)=>{let l=c.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),a.color.setHex(l)}),n.hoop(e,s+.03,i,.63,.031,qn,yt/2)}for(let t of[-1,1])n.column(11.07*t,2.32,3.73,.41,"moss"),n.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),n.lantern(11.07*t,1.13,2.93,.7)}function kh(n){let t=n.key==="clock";n.scene.background.setHex(1446427),Xs(n),n.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",ge,[5,1]),n.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",ge,[3,1]);for(let e of[-1,1]){n.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",ge,[2,1]),n.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",ge,[3,1]),n.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",ge,[2,1]);for(let i=0;i<4;i++)n.box(e*2.87,.065+.14*i,3.99,1.12,.135,.87,[bn,qn,wd,Xn][i],[0,.16*i,0]);n.pot(e*4.79,4.08,1.16,"leaves")}n.box(0,2.25,-6.1,13,6.92,.41,"lime",ge,[3,2],t?9721661:7638407),n.box(0,4.76,-5.73,12.68,.28,.57,"wood",ge,[4,1]);for(let e=-2;e<=2;e++){let i=e*2.35;n.panel(i,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"register",ge,[1,2]),n.column(i-1.14,-5.68,5,.128,"wood"),zi(n,i,2.699,-5.718,2.15,3.48,t?bn:Bh),n.box(i,2.436,-5.692,2.14,.11,.139,"wood"),n.box(i,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&n.lantern(i,1.18,-4.97,.91,0,!0)}n.put(new _n(1.65,40),t?"chrono":"die",0,3.39,-5.44),n.hoop(0,3.39,-5.39,1.68,.11,qn),n.glow(0,3.39,-5.3,16758329,4,.42),n.floor(0,.89,3.16,4.19,t?"rug":"indigo",1,2,.021),n.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){n.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",ge,[3,2]);for(let i=0;i<4;i++)n.panel(e*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?t?"horology":"register":"bay",[0,-e*yt/2,0]);n.column(e*5.83,2.64,4.77,.27,"wood"),n.lantern(e*1.82,.06,2.94,1,1.37,!0),n.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),n.pot(e*5.21,2.22,1.42,"leaves"),n.pot(e*4.5,2.38,.91,"pink"),n.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),n.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),n.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),n.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),Dn(n,e*3.91,5,7.94,-.9),n.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?n.cog(e*2.09,1.71,-4.84,.91,e*.37):n.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}n.box(-3.72,1.42,-1.61,1.56,.16,.94,Xn,[.21,0,0]),n.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),n.glow(-3.76,1.56,-1.46,4653038,1.76,.77),n.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)n.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Xn,wd,qn,Bh][e%4],[0,n.r()*.6,0]);t?(n.cog(3.36,1.95,-2.39,.65,.54),n.cog(4.12,2.53,-2.44,.36,-.91)):(n.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),n.gem(3.31,2.61,-2.46,.28))}function Cd(n,t,e){let i=new k(12.4,16.22,-6.7),s=i.clone().normalize(),r=s.clone().cross(new k(0,1,0)).normalize(),a=r.clone().cross(s),o=28/t.shadow.mapSize.x,c=26/t.shadow.mapSize.y;n.effects.push(()=>{let l=e.dot(r),h=e.dot(a),f=t.target.position.copy(e);f.addScaledVector(r,Math.round(l/o)*o-l).addScaledVector(a,Math.round(h/c)*c-h),t.position.copy(f).add(i)})}function Rd(n){let t=new Set,e=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let i of n.scene.children){if(!e.has(i.name))continue;let s=["grass","pink","ivy","daisy"].includes(i.name)?.029:.063,r=a=>{a.uniforms.gustTime=n.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${s.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)};if(!t.has(i.material)){t.add(i.material);let a=i.material.onBeforeCompile;i.material.onBeforeCompile=o=>{a(o),r(o)},i.material.customProgramCacheKey=()=>i.name+"-leaves"}if(i.castShadow){let a=new Er({depthPacking:qc,map:i.material.map,alphaTest:i.material.alphaTest,side:Ye});a.onBeforeCompile=r,a.customProgramCacheKey=()=>i.name+"-wind-depth",i.customDepthMaterial=a,n.track.push(a)}}}function zh(n,t,e,i,s){let r=t.map(([c,l])=>new k(c,e,l)),a=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];n.beam(l.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])n.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),n.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=n.glow(0,0,0,s,.38,.88);n.effects.push(c=>{let l=(.22*c+i)%1,h=l*a.at(-1),f=1;for(;f<a.length-1&&h>a[f];)f++;o.position.lerpVectors(r[f-1],r[f],(h-a[f-1])/(a[f]-a[f-1])),o.position.y+=.041,o.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function s_(n){for(let t of[-1,1])for(let e=0;e<3;e++){let i=e*.149;if(n.key==="lab"){let s=1.2+t*(.95+i);zh(n,[[s,-1.64],[s,-1.33+i],[s+t*.62,-.71+i],[s+t*(1.4+e*.71),-.71+i]],.024,.061*e,5110766)}if(n.key==="spire"){let s=t*(2.32+i);zh(n,[[s,-13.86],[s,-12.37+i],[s+t*.84,-11.53+i],[t*(4.6+e*.69),-11.53+i]],3.426,.1*e,8911615)}if(n.key==="vault"){let s=t*(1.02+i);zh(n,[[s,-2.06],[s,-1.52+i],[s+t*.91,-.61+i],[t*(3.7+e*.31),-.61+i]],.027,.062*e,16698239)}}}function Vh(n,t,e,i,s){for(let r=0;r<48;r++){let a=oe*r/48,o=Math.cos(a),c=Math.sin(a),l=r%4===0;n.box(t+s*o,e,i+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-a,0],[1,1],16777215,!1),l&&n.cyl(t+(s-.165)*o,e,i+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function rl(n,t,e,i,s){let r=new Gn(1,0);for(let a=0;a<i;a++){let o=a*2.399,c=.77+2.27*n.r()**2,l=t+Math.cos(o)*c,h=e+Math.sin(o)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let f=.034+.058*n.r(),d=.029+.009*n.r();n.put(r,s[a%s.length],l,d,h,f,.012,f*.45,[.12,n.r()*yt,.19],[1,1],16777215,!1)}r.dispose()}function Hr(n,t,e,i,s,r){let a=new me,o=new Float32Array(r*3),c=new Float32Array(r*4);for(let f=0;f<r*4;f++)c[f]=n.r();let l=new ye(o,3).setUsage(Fo);a.setAttribute("position",l);let h=new Ps(a,new ns({map:n.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Hn}));h.frustumCulled=!1,n.scene.add(h),n.effects.push(f=>{for(let d=0;d<r;d++){let u=d*4,p=(c[u]+f*(.73+.34*c[u+1]))%1,x=c[u+2]-.5;l.setXYZ(d,t+x*s*(1+.5*p),e+(.34+c[u+1]*.84)*4*p*(1-p),i+p*c[u+3]*1.04)}l.needsUpdate=!0})}function Id(n){if(n.key==="quay"){Vh(n,0,.046,.95,1.933);for(let t of[-1,1]){rl(n,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),rl(n,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let i=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])n.hoop(i,r,s,.107,.022,13149291,yt/2)}}Hr(n,0,2.836,-10.88,1.68,68)}if(n.key==="pass")for(let t of[-1,1]){Hr(n,t*4.55,-2.25,-5.67,1.91,123),Hr(n,t*5.32,2.13,-12.52,1.64,65);let e=n.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);n.effects.push(i=>e.scale.x=3.03+.31*Math.sin(i*1.17));for(let i=0;i<6;i++){let r=t*(1.53+i*.41);n.plant(r,2.12,-6.56,.62+n.r()*.4,i%2?"ivy":"leaves",!1)}}n.key==="spire"&&(Vh(n,0,3.442,-13.45,1.97),Vh(n,0,.042,4,2.084)),["lab","spire","vault"].includes(n.key)&&s_(n)}var li=13999448,Go=8736820,Gh=2306372;function Pd(n,t){let e={time:{value:0},charge:{value:0},tide:{value:new Ot(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},n.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])n.hoop(0,.018,0,s,.022,s===1.89||s===4.49?Go:li,yt/2);let i=(s,r,a,o,c,l)=>n.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=oe*s/128,a=s%8===0;if(i(4.57,r,a?.32:.145,.018,a?.052:.022,li),s%2===0&&i(2.18,r,a?.19:.087,.022,.025,a?li:Go),!!a){i(5.62,r,6.52,.018,.028,Go),i(3.05,r+.049,1.12,.017,.016,li),i(3.05,r-.049,1.12,.017,.016,li);for(let o of[2.4,4.57,6.73]){let c=Math.cos(r)*o,l=Math.sin(r)*o,h=o===4.57?.139:.091;n.cyl(c,.039,l,h,.024,Go,h*1.15,8),n.cyl(c,.054,l,h*.65,.024,li,h*.51,6)}}}n.cyl(0,.014,0,1.63,.044,Gh,1.63,64),n.cyl(0,.039,0,1.58,.023,Go,1.58,64),n.cyl(0,.051,0,1.545,.025,1255482,1.545,64),n.hoop(0,.071,0,1.36,.017,li,yt/2);for(let s=0;s<4;s++){let r=yt*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),c=.85*Math.sin(r)-a*.117*Math.cos(r);n.box(o,.072,c,.38+.05*(a%2),.017,.041,li,[0,-r,0])}}n.box(0,.077,0,1.94,.028,1.94,li),n.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,c=-Math.cos(a)*9.39;if(n.cyl(o,.42,c,.105,.82,"brass",.085,8),n.cyl(o,.82,c,.137,.108,li,.068,8),n.cyl(o,.053,c,.16,.19,Gh,.12,8),r===7)break;let l=a+s*.197,h=Math.sin(l)*9.39,f=-Math.cos(l)*9.39;for(let d of[.28,.7])n.beam([o,d,c],[h,d,f],.035,d>.5?li:Gh)}}var r_=14986585,Ho=10311213,qs=2437439,Xh=13937258;var Un=[0,0,0],Hh=[0,0,yt/2],o_=[yt/2,0,0],{sin:Gi,cos:Wh}=Math,Dd={jelly:{map:"quay",build:a_,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:c_,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:l_,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:h_,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function Ud(n){let t=n.battlefield;n.scene.fog=new As(t.fog,20.5,t.far),n.scene.background.setHex(t.fog);let e=n.scene.children.find(i=>i.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),n.clock={value:0},n.energy={value:0},n.crystals=[],n.effects.push(i=>n.clock.value=i),t.build(n),n.bossLamp=n.lamp(-3.81,2.98,1.89,4056570,5,6),n.battleLight=n.lamp(3.3,2.55,1,16756037,9,5),n.hit=n.lamp(0,1.56,1.5,8912895,0,5.88)}function Nd(n,t){let e=new He({side:je,depthWrite:!1,uniforms:{t:n.clock,power:n.energy},vertexShader:`varying vec3 ray;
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
      }`}),i=n.mesh(new Tr(69,48,24),e,0,4.7,16);i.renderOrder=-10,i.name=t?"aurora":"evening"}function ol(n,t,e,i,s=.028,r=Xh){let a=t;for(let o=1;o<=12;o++){let c=o/12,l=t.map((h,f)=>h+(e[f]-h)*c-(f===1?i*4*c*(1-c):0));n.beam(a,l,s,r),a=l}}function Ld(n,t,e,i){n.cyl(t,i*.5-.47,e,.17,i+.94,"wood",.158,10),n.cyl(t,i+.033,e,.184,.089,Ho,.18,10);for(let s of[.12,.184,.248,.312])n.hoop(t,i-s,e,.172,.036,Xh,yt/2)}function a_(n){Nd(n,!1),n.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-n.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*n.r();n.cyl(r,-1.82,a,4.06,o,6895662,.02,9,Un,!1)}n.box(0,-.37,1.48,23,.51,7.61,"wood",Un,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+n.r()*3.99,11.5-a);n.box(a+o*.5,-.091-n.r()*.007,r,o-.018,.18,.467,"wood",Un,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[a+.129,a+o-.13])if(o>.45)for(let l of[-.132,.132])n.cyl(c,.002,r+l,.022,.008,qs,.025,6,Un,!1);a+=o}}n.box(0,.018,-2.41,22.94,.203,.156,"walnut",Un,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;Ld(n,r,-2.25,.85),s<3&&ol(n,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&n.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){n.barrel(s*7.69,-1.38,1.28),n.barrel(s*8.57,-.93,.93),n.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),n.pot(s*7.095,-1.38,.6,"pink"),n.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),n.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),ol(n,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),zo(n,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),Ld(n,s*6.11,4.3,1.09),n.barrel(s*6.55,4.28,1.33),n.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)n.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,Xh,yt/2);n.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Un,[4,2]);for(let r=0;r<2;r++)Vi(n,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);n.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),n.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;kr(n,a,-1.58,o,1.73,2.7+n.r()*3.01,13074784,r%2?"greenroof":"clay")}}Vo(n,-3.22,-8.36),Vo(n,4.72,-9.41),Vo(n,10.54,-19.2,!1);let t=-2.12,e=-17.59;n.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),kr(n,t,-.94,e,.72,4.67,16310200,"clay"),n.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=oe*s/9;n.panel(t+.76*Gi(r),3.035,e+.76*Wh(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])n.cyl(t,s,e,.739,.27,9644837);n.cyl(t,2.43,e,1.112,.156,"wood"),n.glow(t,2.97,e+.91,16759883,3.44,1.8);let i=n.luminous(new Tr(.128),t,3.105,e+.85,16766813,3.8);n.effects.push(s=>i.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,Wh(s*1.7))**9)),n.glow(4.37,3.93,-25,16758370,9.54,.96),n.glow(4.38,3.92,-25,16769447,3.38,1.86),n.lamp(1.7,3.7,-2.5,16745524,14,8),n.lamp(-6.24,2,-.33,16755802,6,4.1)}function c_(n){n.water(0,-1.09,-7.2,47,42,!1,!0),n.box(0,-.397,.91,22.5,.7,6.94,"brass",Un,[6,2]);for(let e=-5;e<=5;e++){let i=e*2.04;n.box(i,-.074,.94,2.012,.148,6.86,"slate",Un,[.76,2.47],8753305);for(let s of[-2.35,4.16]){n.box(i,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])n.cyl(i+r,.046,s,.056,.034,Ho,.058,6)}for(let s=0;s<5;s++)n.box(i,.012,-1.79+s*.129,1.23,.028,.081,qs)}for(let e of[-.99,2.3]){for(let i of[-.115,.115])n.box(0,.018,e+i,22.45,.042,.054,Ho);for(let i=-8;i<=8;i++){let s=n.luminous(new ue(1.21,.028,.055),1.32*i,.03,e,445406);n.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,Wh(r*3.46-i*.51*Math.sign(e)))**7+n.energy.value*.55))}}n.box(0,2.44,-10,30,13,1.06,"brick",Un,[6,4],3293519);for(let e of[-1,1]){let i=e*5.54;n.arch(i,1.91,-8.13,3.14,"slate"),n.water(i,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])n.column(i+r,-8.18,11,.46,"slate",-3);n.wheel(i,1.38,-6.81,2.674,.362*e),n.cog(i,1.38,-6.47,1.04,-.558*e,8607041),n.hoop(i,1.38,-6.21,.42,.064,r_),n.glow(i,1.38,-6.03,1502975,2.4,.79),Hr(n,i,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=e*(8.03+.74*r),o=-3.9+r*.8;n.cyl(a,2,o,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])n.cyl(a,c,o,.387,.165,qs);e===1&&n.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,Hh)}let s=e*1.89;n.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)n.cyl(s,r+.27,-6.53,.377,.121,qs);n.lantern(s,2.67,-6.113,.82),ol(n,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,qs),ol(n,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,Ho),n.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),n.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),n.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){n.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,Hh);for(let a=0;a<3;a++)n.cyl(e*(6.11+a*1.21),r,3.21,.219,.102,qs,.224,12,Hh)}}n.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Un,[3,1]),n.panel(0,1.095,-6.59,3.47,4.51,"lift"),n.cyl(0,2.21,-6.27,1.31,.39,qs,1.31,36,o_),n.put(new _n(1.145,56),"dial",0,2.21,-6.054),n.hoop(0,2.21,-6.017,1.134,.064,Ho);let t=n.luminous(new ue(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);n.effects.push(e=>t.rotation.z=.69*Gi(e*1.81)-n.energy.value*.64),n.lamp(0,2.89,-4.47,16741934,7.33,4.5),n.lamp(0,.39,-1.35,1223386,3.3,3.14)}function l_(n){n.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let c=o*2.38,l=-16-n.r()*3.4,h=5.43+3.27*n.r();n.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Un,[1.4,3],9945508,!1),n.tree(c,l,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&n.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),n.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let c=o*5.6;n.column(c-2.8,-11,5.43,.54,"moss",-2.16),n.arch(c,1.19,-11,2.79,"moss"),n.box(c,3.99,-11,5.61,.66,1.21,"moss",Un,[3,1]),n.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)n.plant(c-2.62+l*.84,3.72+n.r()*.45,-10.29,1.05+n.r(),l%3?"ivy":"leaves",!1)}n.box(0,-.74,1.16,21,1.38,6.42,"moss",Un,[7.7,2.4]),n.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let c=(o-6.5)*1.5;n.box(c,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&n.plant(c,.188,-1.74,.61+n.r()*.42,"grass",!1),o%4===0&&n.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let c=0;c<4;c++){let l=o*(3.82+c*2.01),h=-7.5+n.r()*1.7,f=n.r()*2.17+1.93;n.box(l,f*.5-1.75,h,2.48,f,3.4,"moss"),n.tree(l,h,4.54+n.r()*1.93,c===1&&o<0||c===2?"autumn":"leaves",f-1.76);for(let d=0;d<4;d++)n.plant(l-.93+d*.57,f-1.68,h+1.71,.87+n.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=o*(1.85+c*1.17),h=1.98-c*.54,f=-7.54-c*.71;n.box(l,h*.5-1.01,f-.51,1.44,h+2.12,1.11,"moss"),n.water(l,h*.5-.67,f+.096,1.24,h+1.34,!0,!0),Hr(n,l,-1.17,f+.24,1.46,102),n.glow(l,-.73,f+.29,9107963,3.58,.63)}n.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),n.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),n.column(o*7.17,-1.47,2.32,.264,"moss"),n.lantern(o*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+n.r()*4.16)*o,h=2.96+n.r()*.82;n.plant(l,.28,h,.63+n.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}n.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)n.plant(o*(6.77+.3*Gi(c)),.88+c*.27,4.02,.83+n.r(),c%3?"leaves":"pink",!1);rl(n,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),n.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let c=0;c<5;c++){let l=o*(1.47+.28*c),h=-7.27-c*.14;n.plant(l,1.88-.118*c,h,.55+n.r()*.71,"ivy",!1),n.plant(o*(3.29+n.r()*1.47),.26+n.r()*1.6,-4.86,1.24+c*.23,"leaves")}n.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let c=n.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);n.effects.push(l=>{c.position.y=-.5+.116*Gi(1.87*l+o),c.scale.x=6.32+.49*Gi(l+1.25*o)});for(let l=0;l<14;l++){let h=o*(1.71+l*.287),f=.184+n.r()*.14;n.plant(h,f,-1.9,.56+.51*n.r(),l%4?"grass":"daisy",!1)}}n.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new Gn(1,0),i=new cn,s=new Ni(e,i,t),r=new we;s.frustumCulled=!1,n.scene.add(s);let a=Array.from({length:t},(o,c)=>(s.setColorAt(c,new Ot([16757010,15881245,16507487,10467873][c%4])),[n.r(),n.r(),n.r(),n.r()]));n.effects.push(o=>{for(let[c,[l,h,f,d]]of a.entries()){let u=(l+o*(.099+.062*h))%1,p=h*24-12+u*3.4+.61*Gi(o*1.5+c),x=3.62+7.38*Te.smoothstep(Math.abs(p),7.6,9.75);r.position.set(p,6.45-7.17*u,f*x-7.02+Gi(o+c)*.35),r.rotation.set(o*3+c*.47,1.46*c+o*.96,Gi(c+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function h_(n){Nd(n,!0),n.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=n.mesh(new _n(9.69,64),new Be({map:n.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-yt/2,t.receiveShadow=!0,Pd(n,t);for(let e=-9;e<=9;e++){let i=e*2.31,s=-21-n.r()*6,r=6+n.r()*4.14;kr(n,i,-8,s,.92+.63*n.r(),r,4279928,e%3?"greenroof":"redroof"),n.glow(i,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){n.column(e*8.77,-5.66,13,.538,"slate",-4.36),n.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),n.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let i=0;i<3;i++){let s=e*(3.74+i*1.59),r=-8.23+i*1.18,a=.91+.52*i;n.column(s,r,a,.171,"brass"),n.crystals.push(n.gem(s,a+.66,r,.226+i*.027,9437183))}n.column(e*6.34,4.31,1.65,.284,"slate"),n.lantern(e*6.34,1.67,4.31,1.02),n.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}il(n,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let i=n.luminous(new ci(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);n.effects.push(s=>i.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let i=0;i<6;i++){let s=a=>[e*(3.24+a*1.33),3.77+.76*Gi(a*2.58+e),-13.98-a*.32],r=s(i);n.glow(...r,16768906,.71,1.26),i&&n.beam(s(i-1),r,.021,14596476)}n.lamp(0,2.76,-7.86,3395327,16,7.9)}function Fd(n){for(let t of n.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>n.pic+"-etched-"+t.name,e.onBeforeCompile=i=>{i.uniforms.t=n.clock,i.vertexShader=`varying vec3 wp;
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
        #include <opaque_fragment>`)}}}var Yt=15383142,cs=12018233,Ae="brass",Wo=1123636,Hi=16772540,le=4718559,al=7453439,Mn=16759880,Wr=16731974,Xr=[yt/2,0,0],u_=[0,0,0],{cos:as,sin:_i}=Math,Oe=(n,t=0)=>.23+.76*(.5+.5*as(n-t))**6,qh=n=>{let t=n%3.2;return t<.72?t%.24<.12:t>.88&&t<1.45};function f_(n){let t=[],e=(l,h,f,d,u,p,x,g=0)=>t.push({x:l,y:h,z:f,w:d,h:u,d:p,value:x,rz:g});function i(){if(!t.length)return;let l=new Ni(new ue,new ze,t.length),h=new we,f=new Ot;t.forEach(({x:d,y:u,z:p,w:x,h:g,d:m,rz:v},_)=>{h.position.set(d,u,p),h.scale.set(x,g,m),h.rotation.z=v,h.updateMatrix(),l.setMatrixAt(_,h.matrix)}),n.scene.add(l),n.track.push(l),n.effects.push((d,u,p)=>{t.forEach(({value:x},g)=>{let m=x(d,u,p);Array.isArray(m)?f.setHex(m[0]).multiplyScalar(m[1]):f.setHex(m),l.setColorAt(g,f)}),l.instanceColor.needsUpdate=!0})}function s(l,h,f,d=.04,u=Yt){let p=new k(...l),x=new k(...h),g=p.clone().lerp(x,.54);g.y+=f;let m=new Fi(p,g,x);n.put(new Ds(m,16,d,6,!1),u,0,0,0)}function r(l,h,f=Yt,d=.075){for(let u=1;u<h.length;u++){let[p,x]=h[u-1],[g,m]=h[u],v=Math.atan2(m-x,g-p);n.box((p+g)/2,l,(x+m)/2,Math.hypot(g-p,m-x)+d*.33,.016,d,f,[0,-v,0],[1,1],16777215,!1)}}function a(l,h,f,d=.56){n.floor(l,f,d,d,"via",1,1,h+.02),n.cyl(l,h+.034,f,d*.114,.03,Yt,d*.086,8,u_,!1)}function o(l,h,f,d,u=1){n.cyl(l,h,f-.12,d*1.08,.22,Ae,d*1.08,36,Xr),n.put(new _n(d,48),"chrono",l,h,f+.015),n.hoop(l,h,f+.07,d,.038,Hi),n.hoop(l,h,f+.08,d*1.055,.04,cs);let p=n.luminous(new ue(.04,.78*d,.037).translate(0,.34*d,0),l,h,f+.092,le);n.effects.push((x,g)=>{p.rotation.z=-x*(typeof u=="function"?u(g):u)}),n.cyl(l,h,f+.13,.085,.095,Yt,.085,12,Xr)}function c(l,h,f,d,u,p){n.cyl(l,h+u*.5,f,d*.88,u*.89,Wo,d*.88,20);for(let x of[-1,1])n.cyl(l,h+u*(.5+x*.415),f,d,.16,Ae,d,24),n.hoop(l,h+u*(.5+x*.35),f,d*.93,.032,Hi,yt/2);for(let x=0;x<8;x++){let g=x*oe/8;n.cyl(l+d*.91*as(g),h+u*.5,f+d*.91*_i(g),.041,u*.84,Yt)}for(let x=0;x<9;x++){let g=h+u*(.2+x*.073);e(l,g,f+.904*d,d*.77,u*.045,.052,(m,v,_)=>{let y=p(m,v,_);return y>x?[y<5?Wr:le,1.1+.35*_i(m*2+x*.2)]:2110268})}n.cyl(l,h+u*.94,f,d*.95,u*.13,Ae,d*.48,20),n.cyl(l,h+u*1.025,f,d*.36,u*.13,Wo,d*.27,12),n.glow(l,h+u*.54,f+d,le,d*2.6,.26)}return{a:n,light:e,wire:s,trace:r,via:a,chrono:o,tank:c,finish:i}}function Yh(n,t,e){let i;n.effects.push((s,r,a,o)=>{let c=Number(t(r));i=s&&i!=null?Te.damp(i,c,5.6,o):c,e(i)})}function d_({a:n,trace:t,light:e,wire:i,via:s,chrono:r}){n.floor(0,.95,4.39,4.39,"die",1,1,.07),n.floor(0,6.2,3.52,2.4,"indigo",2,1,.021);for(let a of[-1,1]){for(let h=0;h<4;h++){let f=a*(1.26+h*1.71);n.floor(f,9.06,1.61,2.79,"indigo",1,1,.018),n.floor(f,10,1.01,1.01,"bond",1,1,.032);let d=[f,.07,10.16],u=[f*1.15,-.18,12.04];i(d,u,1.47+.16*h,.047,Yt),n.box(u[0],-.51,u[2],1.02,.6,1,Ae),n.floor(u[0],u[2],.94,.94,"bond",1,1,-.198),t(.04,[[f,9.48],[f,8.74],[f-a*.26,8.48],[.55*a,8.48]],Yt,.045)}for(let[h,f]of[.36,.68,1,1.32].entries())t(.054,[[f*a,3.15],[f*a,6.73-h*.23],[(f+.61)*a,7.34-h*.23],[a*(3.08+.32*h),7.34-h*.23],[a*(4.3+.32*h),6.12-h*.23],[a*(4.3+.32*h),5.05]],h%2?cs:Yt,.078);for(let h=0;h<13;h++)e(a*.365,.072,3.42+h*.31,.066,.025,.15,(f,d)=>[d.stage>1?le:Mn,Oe(-f*4,h*.72)*1.6]);s(a*4.98,.05,6.13,.86);for(let h of[-1.31,3.21])t(.045,[[2.21*a,h],[4.9*a,h],[5.5*a,h+.5],[9.04*a,h+.5]],Yt,.063),s(a*9.04,.044,h+.5,.45);for(let h=0;h<4;h++){let f=a*(2.48+h*.68);t(.042,[[f,-1.27],[f,-1.89],[f+a*.32,-2.21]],cs,.054),n.floor(f+a*.32,-2.22,.31,.31,"bond",1,1,.058)}let o=5.57*a;for(let h of[-1,1]){let f=o+h*2.72;n.box(f,2.74,-2.71,.31,5.31,.27,Ae);for(let d=0;d<8;d++)e(f,1.01+d*.45,-2.552,.11,.28,.038,(u,p)=>[p.stage<2?Mn:le,Oe(u*3,d*.65)+.12]);i([f,4.74,-2.58],[o+h*.97,4.16,-2.54],.5,.052)}for(let h=0;h<6;h++)n.floor(a*(2.17+h*1.23),-10.94,1.17,1.17,h%2?"via":"indigo",1,1,2.44);for(let h=0;h<3;h++)t(2.435,[[1.5*a,-10.21+h*.18],[7.32*a,-10.21+h*.18],[(8.15+h*.2)*a,-11.04],[(8.15+h*.2)*a,-12.67]],Yt,.07);let c=a*.79;n.cyl(c,3.85,-10.65,.061,2.27,Yt);let l=n.mesh(new Rn(.21,.19,.24,14),new Be({color:Yt,emissive:9258513}),c,4,-10.65,!0);n.effects.push((h,f)=>{l.position.y=3.96+.42*_i(h*2)+(a>0&&f.stage>=1?.39:0)});for(let h=0;h<8;h++)n.box(c+a*.16,3.28+h*.22,-10.61,h%2?.13:.27,.035,.05,Hi)}for(let a=0;a<7;a++){let o=-8.18+a*.86;e(o,3.82,-2.075,.46,.135,.04,(c,l)=>[Yt,l.reserve==="shore"?c===0?1.7:1.15+Oe(c*2.1,a*.75):.08]),e(-o,3.82,-2.075,.46,.135,.04,(c,l)=>[le,l.reserve==="signal"?qh(c)||!c?2.2:.32:.08])}for(let a=0;a<5;a++)e(-10.84+(a-2)*.36,5.04,-13.018,.24,.26,.03,(o,c)=>[c.pump>=2?le:Wr,c.pump>=2?1.3:Oe(4*o,a*.52)+.33]);r(-5.57,4.65,-2.34,1.12,a=>a.stage>=4?2.3:1.15),zi(n,5.57,4.62,-2.204,2.34,2.27,1327956),zi(n,-10.84,6.43,-13.214,3.51,2.48,2577226),zi(n,5.92,7.03,-13.214,3.49,3.5,2110805),n.panel(5.57,4.62,-2.25,2.32,2.27,"register"),n.panel(-10.84,6.43,-13.26,3.49,2.46,"cell"),n.panel(5.92,7.03,-13.26,3.48,3.48,"die"),n.floor(0,-11.04,3.11,3.11,"via",1,1,2.463);for(let a=0;a<16;a++){let o=-3-(a+.5)*5/16;for(let c of[-1,1])e(c*1.77,.078+2.4*(a+.5)/16,o,.083,.028,.204,(l,h)=>[h.pump>=2?le:Mn,Oe(l*4,a*.5)+.26])}}function p_({a:n,light:t,chrono:e,trace:i,via:s}){n.floor(0,1,3.56,3.61,"chrono",1,1,.04);for(let c of[-1,1])e(3.75*c,3.31,-5.06,1.02,c<0?1.65:.825),n.cog(c*1.85,3.36,-5,.64,c*.42),i(.05,[[1.79*c,1],[2.15*c,1],[2.82*c,.33],[3.47*c,.33],[3.47*c,-.82]],Yt,.084),s(c*2.82,.05,.33,.5);let a=n.mesh(new ue(.075,2.21,.085).translate(0,-1.08,0),new Be({color:Yt}),0,3.42,-4.19,!0),o=n.mesh(new Rn(.31,.31,.19,20),new Be({color:Yt,emissive:6305032}),0,0,0,!0);o.rotation.x=yt/2,o.position.set(0,-2.19,0),a.add(o),n.effects.push(c=>a.rotation.z=.24*_i(c*3.3)),n.cyl(0,.33,-3.82,.73,.64,"walnut",.84,20);for(let c=0;c<3;c++){let l=[0,-3.75,3.75][c],h=4/2**c;for(let f=0;f<8;f++)t(l+(f-3.5)*.2,2.02,-4.38,.147,.12,.05,(d,u)=>[c===0?Mn:le,Math.floor(d*h)%8===f?2:u.finds.includes("divider")&&f%(1<<c)===0?.68:.07])}}function m_({a:n,light:t,trace:e,via:i}){for(let s=-1;s<=1;s++){let r=s*3.56;n.box(r,2.99,-4.94,3.37,3.72,.28,"walnut"),n.panel(r,2.98,-4.784,3.22,3.55,"register");for(let a=0;a<4;a++)t(r+(a-1.5)*.802,2.62,-4.74,.34,.065,.042,(o,c)=>c.finds.includes("tickets")&&s===1&&a>=2?[Wr,1.4]:[Mn,Math.floor(o*2)%4===a?1.5:.14]);n.box(r,4.88,-4.82,3.48,.15,.47,Ae)}for(let s of[-1,1]){let r=s*.96;n.box(r,.46,1.14,.47,.93,1.44,Ae),n.box(r,.97,1.14,.49,.14,1.47,"walnut"),n.floor(r,1.14,.45,1.36,"bond",1,3,1.055),t(r,.72,1.884,.325,.12,.04,a=>[s<0?Mn:le,qh(a+s*.18)?1.22:.11]);for(let a=0;a<6;a++){let o=-3.65+a*.58;e(.056,[[.38*s,o],[1.93*s,o]],a%2?Yt:cs,.058),i(.39*s,.056,o,.39)}e(.062,[[.96*s,-4.38],[.96*s,.4]],Yt,.06)}n.floor(0,6.46,3.62,2.55,"indigo",2,1,-.86)}function g_({a:n,light:t,tank:e,trace:i,wire:s,via:r}){let a=n.mesh(new ue(1.85,2.83,.36),new Be({map:n.tex("lift")}),9.02,-3.06,6.3,!0);Yh(n,o=>o.pump>=4,o=>{a.position.y=-3.03+2.96*o});for(let o of[-1,1])n.cyl(9.02+o*.96,-.38,6.31,.087,3.16,Ae),t(9.02+o*.96,1.24,6.31,.2,.15,.2,(c,l)=>l.pump>=4?le:Mn);for(let o of[-1,1]){for(let c=0;c<3;c++){let l=o*(7.59+c*1.09);e(l,-.27,-3.81,.49,3.66+c*.83,(h,f)=>f.pump>=2?8+_i(h*2):5+3.6*as(h*2-c*.6)),s([l,3.43+c*.86,-3.81],[o*5.37,2.6,-4.44],2.1+c*.11,.068)}n.panel(o*4.87,.69,-2.084,1.86,1.12,"cell");for(let c=0;c<4;c++){let l=o*(2.37+c*1.34);r(l,.027,1.82,.88),i(.043,[[l,1.41],[l,.62],[l+.29*o,.33],[l+.29*o,-.4]],Yt,.078)}for(let c=0;c<10;c++){let l=3.38+2.72*(c+.5)/10,h=.069-1.5*(c+.5)/10;t(o*.91,h,l,.16,.026,.21,(f,d)=>[d.pump>=2?le:Wr,Oe(f*(d.pump>=2?4:2),c*.78)+.17])}}for(let[o,c]of[-.52,.53].entries()){n.floor(0,c,19.68,.74,"indigo",18,1,.022),i(.047,[[-9.82,c],[9.82,c]],o?4351082:cs,.26);for(let l of[-1,1])i(.043,[[-9.6,c+.241*l],[9.6,c+.241*l]],Yt,.042);for(let l=0;l<36;l++)t(-9.29+.53*l,.067,c,.44,.022,.084,(h,f)=>{let d=f.pump>=2,u=!d&&l>18?Math.max(.14,.8+.65*_i(2*h)):.94;return[d?o?al:le:o?9466752:Wr,u*(.25+Oe(h*(d?5:2),(o?-l:l)*.47)*1.3)]})}for(let o=0;o<9;o++){let c=(o-4)*2.06;n.floor(c,7.65,2,2.09,"indigo",1,1,-1.458),t(c,-1.429,7.65,1.8,.015,.11,(l,h)=>[h.reserve==="shore"?Yt:le,h.pump>=4?Oe(l*4*(h.reserve==="shore"?-1:1),o)+.3:.12])}n.floor(0,10.34,1.61,1.61,"via",1,1,-1.465);for(let o=0;o<5;o++)n.box(.21*o-1.96,-1.29+o*.055,11.34,.09,.36+o*.11,.19,Yt)}function x_({a:n,light:t,trace:e,via:i,wire:s}){n.floor(1.2,-.62,3.58,1.77,"ivory",2,1,.023),n.floor(1.2,-.62,3.28,1.47,"die",1,1,.038);for(let a of[-1,1]){let o=n.mesh(new ue(1.07,.14,.17).translate(-a*.535,0,0),new Be({color:Yt}),7.49+a*1.08,1.52,-1.16,!0);n.cyl(7.49+a*1.08,1.52,-1.06,.18,.19,Ae,.18,10,Xr),Yh(n,c=>c.stage>=5,c=>{o.rotation.z=-a*c*1.45}),t(7.49+a*.27,3.17,-1.18,.42,.144,.065,(c,l)=>l.stage>=5?le:Mn)}n.box(1.19,.216,1.93,2.09,.433,.87,"walnut"),n.box(1.19,.46,1.93,2.16,.06,.92,Ae);let r=[.25,1.25,1.77,2.08];for(let a=0;a<4;a++){let o=8>>a;for(let c=0;c<o;c++){let l=r[a]+.113*c;n.floor(l,1.93,.106,.7,"bond",1,1,.494),t(l,.51,1.93,.069,.022,.43,(h,f)=>[a%2===0?le:Yt,f.stage>=5?a%2?.035:1.46:Oe(h*3,a*1.45)+.08])}}for(let a=0;a<4;a++){let o=3.09+a*.678;for(let c=0;c<8>>a;c++){let l=1.12+c*.437;n.box(o,l,-3.86,.56,.405,.23,Ae),n.panel(o,l,-3.73,.51,.35,"bond"),t(o,l,-3.71,.36,.184,.022,(h,f)=>[a%2?Yt:le,f.stage>=5?a%2?.025:1.55:.11+Oe(h*3,a*1.4)])}e(.048,[[o,-3.08],[o,.79-a*.186],[o-.49,1.28-a*.186],[1.48+a*.13,1.28-a*.186],[1.48+a*.13,1.51]],Yt,.049),i(o,.035,-2.96,.38)}for(let a of[-1,1]){s([1.2+a*1.04,.87,-2.82],[1.2+a*1.96,2.25,-3.85],.86,.044),e(.052,[[-5.32+a*.21,-1.28],[-5.32+a*.21,.7],[-4.39+a*.21,1.63],[-1.24+a*.21,1.63],[-.6+a*.21,1.03],[-.6+a*.21,-.41],[.17+a*.21,-1.18]],Yt,.062);for(let o=0;o<6;o++)n.floor(a*(1.21+o*1.24),8.19,1.16,1.31,o%2?"via":"indigo",1,1,-1.35)}for(let a=0;a<48;a++){let o=-7.58+a*.145;for(let c=0;c<2;c++){let l=2.74+c*.57+_i(a*oe*(c?3:1)/47)*.19;t(o,.057,l,.107,.022,.06,(h,f)=>[c?le:Mn,(f.stage>=4?c:!c)?1.15:.13])}}}function __({a:n,light:t,trace:e,via:i,chrono:s,wire:r}){let a=n.mesh(new ue(3.6,.18,2.2).translate(1.8,-.09,0),new Be({map:n.tex("indigo")}),12,.02,3.73,!0);Yh(n,l=>l.stage>=6,l=>{a.rotation.z=(1-l)*1.38});let o=new vn(3.53,1.89);for(let[l,h]of o.attributes.uv.array.entries())o.attributes.uv.array[l]=h*(l%2?2:4);let c=n.mesh(o,new Be({map:n.tex("via"),shininess:24}),1.8,.014,0);c.rotation.x=-yt/2,a.add(c),n.cyl(12,0,3.73,.117,2.54,Ae,.117,12,Xr);for(let l of[-1,1]){n.cyl(12,0,3.73+l*1.28,.21,.2,Yt,.21,10,Xr),n.hoop(12,0,3.73+l*1.386,.156,.031,Wo);let h=n.mesh(new ue(3.49,.024,.058),new ze({color:Yt}),1.8,.028,l*.78);a.add(h),n.effects.push((f,d)=>h.material.color.setHex(d.stage>=7?le:Yt).multiplyScalar(.44+Oe(f*3,0)))}for(let l of[-1,1]){let h=n.mesh(new ue(3.6,.12,.091),new Be({color:Yt}),1.8,.03,l*1.012,!0);a.add(h);for(let f of[11.94,15.62])n.cyl(f,-.73,3.73+l*1.15,.14,4.3,Ae),n.cyl(f,1.51,3.73+l*1.15,.22,.17,Yt),t(f,1.71,3.73+l*1.15,.19,.22,.19,(d,u)=>u.stage>=6?le:Mn);r([11.94,1.49,3.73+l*1.15],[15.62,1.49,3.73+l*1.15],-1.67,.047,Ae)}n.box(16.95,-1.6,3.655,2.7,3.18,3.41,"moss"),n.floor(16.95,3.655,2.7,3.41,"via",1,1,.012),n.box(16.95,2.6,1.52,2.91,6.54,.85,"indigo"),n.panel(16.95,1.82,1.97,2.44,3.6,"lift"),n.arch(16.95,2.39,2.03,1.21,"brass"),Gr(n,16.95,2.39,2.14,1.21,2316116);for(let l of[-1,1]){n.box(16.95+l*1.35,2.94,1.95,.157,5.85,.232,"wood");for(let h of[.38,2.41,3.82,5.68])n.box(16.95+l*1.35,h,1.98,.29,.145,.33,Ae)}n.box(16.95,5.96,1.51,3.28,.19,1.41,"greenroof",[.22,0,0],[2,1]),s(16.95,4.66,2.14,.91,l=>l.stage>=7?2.5:0);for(let l of[-1,1])n.plant(16.86+l*.98,-.46,5.43,1.7,"ivy",!1),n.plant(17.07+l*.57,.22,5.22,.91,l<0?"pink":"grass",!1);n.lantern(18.09,.03,5.16,1,1.53,!0),n.rail(15.7,18.2,5.32,0,!0,.48),n.cyl(0,-.06,1.48,.73,1.78,Ae,.6,16),n.cyl(0,1.14,1.48,.35,1.27,"slate"),s(0,1.77,1.94,.99,l=>.72+l.relay.length*.52),n.cog(0,1.76,1.35,1.31,.28);for(let l of[-1,1]){n.beam([0,1.7,1.43],[l*2.84,1.7,1.43],.105,Ae);for(let h of[-3.44,3.72])n.beam([l*2.84,1.7,1.43],[l*2.84,1.7,h],.092,Ae),n.beam([l*2.84,1.7,h],[l*4.66,1.7,h],.074,Yt),n.cyl(l*2.84,-.12,h,.22,3.74,"slate"),n.cyl(l*2.84,1.7,h,.36,.27,Ae),t(l*2.84,1.96,h,.27,.28,.27,(f,d)=>[d.relay.length===3?le:Mn,Oe(f*4,h<0?0:1.9)+.3]);for(let[h,f,d,u]of l===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]]){s(h,d+3.14,f-.27,.88,p=>p.relay.length===3?2.5:p.relay.includes(u)?1.87:.27);for(let p of[-1,1])n.beam([h+p*.61,d,f-.23],[h+p*.61,d+2.74,f-.23],.057,Yt),t(h+p*.61,d+1.58,f-.14,.067,1.75,.066,(x,g)=>[g.relay.length===3?al:g.relay.includes(u)?Yt:le,.4+Oe(x*4,g.relay.length===3?0:u)*1.36])}r([0,2.31,1.39],[l*4.11,3.28,-6.38],2.48,.044);for(let[h,f,d]of[[5.91,0,5],[-8,2.1,4]]){l===1&&n.floor(0,h,d*2,1.52,"indigo",d*2,1,f+.027),e(f+.05,[[-d,h+l*.49],[d,h+l*.49]],Yt,.085);for(let u=0;u<d*2;u++){let p=u-d+.5;l===1&&i(p,f+.046,h,.68),t(p,f+.064,h+l*.49,.48,.015,.047,(x,g)=>[g.stage>=6?le:Mn,.13+Oe(x*4,l*(u-d)*.95+(f?1.2:0))])}}n.floor(8*l,3.04,3.67,3.67,"chrono",1,1,.042)}for(let l=0;l<3;l++)n.floor(0,2.4+l*.77,.75,.75,"via",1,1,.04)}function v_({a:n,light:t,wire:e,trace:i,via:s}){n.floor(0,4,3.54,3.54,"die",1,1,.071);for(let r=0;r<8;r++){let a=oe*r/8,o=3.1*as(a),c=4+3.1*_i(a);n.floor(o,c,.9,.9,"bond",1,1,.04),t(o,.07,c,.42,.023,.42,(l,h)=>[h.checked?le:Yt,h.checked?1.5:.12+Oe(l*3,r*.78)])}for(let r of[-1,1]){let a=4.32*r;for(let o=0;o<4;o++){let c=r*(2.45+o*1.28),l=6.73-.49*o;n.box(c,l,-16.41,1.16,3.94,.38,"brass"),n.panel(c,l,-16.193,.99,3.52,"indigo"),Fh(n,c,l,-16.164,1.14,3.93);let h=r<0?4-o:5+o,f=["","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg"][h];for(let[d,[u,p]]of[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries())f.includes("abcdefg"[d])&&n.box(c+u*.15,l+1.27+p*.263,-16.107,u?.054:.3,u?.233:.05,.05,Hi);for(let d=0;d<4;d++)t(c,l-1.28+d*.58,-16.14,.56,.416,.04,(u,p)=>[p.checked?le:r>0?Mn:al,p.checked?qh(u-h*.12+3.2)?2:.59:.19+Oe(u*2,o*.43+d*.64)]);e([c,l+1.98,-16.4],[.35*r,7.17,-16.33],2.11+.36*o,.047,Yt),i(3.446,[[c,-15.2],[c,-13.64],[c*.8,-12.46],[1.07*r,-12.46]],Yt,.057)}for(let o=0;o<4;o++)s(r*(2.2+o*1.23),1.843,-5,.75);for(let o=0;o<3;o++)i(.046,[[1.77*r,4+o*.21],[a,4+o*.21],[a+r*.64,3.36+o*.21],[7.42*r,3.36+o*.21],[7.42*r,1.25]],Yt,.083)}for(let r=0;r<8;r++){let a=4.69+r%4*.54,o=-6.27+.52*Math.floor(r/4);n.floor(a,o,.51,.5,r%4===0||r%4===3?"via":"bond",1,1,1.842),t(a,1.86,o,.153,.018,.153,(c,l)=>[l.trim?le:Yt,l.trim?1.38:.21])}n.floor(0,-13.29,3.67,3.67,"chrono",1,1,3.46);for(let r=0;r<11;r++)t(0,1.88+1.6*(r+.5)/11,-8-3*(r+.5)/11,.87,.03,.09,(a,o)=>[o.checked?le:Yt,.23+Oe(a*3,r*.56)])}function y_({a:n,light:t,wire:e,tank:i,chrono:s,via:r,trace:a}){let o=c=>c?.foes?.find(l=>l.pic===n.pic);for(let c of[-1,1])if(n.pic==="jelly"){for(let l=0;l<4;l++){let h=c*(2.24+l*1.34),f=h*1.3;n.floor(h,-1.49,1.15,1.34,"bond",1,1,.012),n.cyl(f,.18,-5.7,.53,3.31,"indigo",.41,8),n.cyl(f,1.87,-5.7,.52,.32,Ae,.53,8);for(let d of[-1,1])n.hoop(f,1.86+d*.18,-5.7,.511,.034,Hi,yt/2),n.cyl(f,1.08+d*.19,-5.7,.504,.077,cs,.5,12);n.cyl(f,2.065,-5.7,.34,.113,Wo,.39,12),n.cyl(f,2.12,-5.7,.26,.067,Yt,.31,12),e([h,.05,-1.73],[f,2.09,-5.7],1.76+l*.5,.066),t(f,2.09,-5.7,.43,.17,.43,(d,u,p)=>[o(p)?.stun?le:Mn,.29+Oe(d*4,l)*1.3])}a(.018,[[c*1.41,-1.81],[c*1.41,1.44],[c*2.5,2.53],[c*7,2.53]],Yt,.048)}else if(n.pic==="ray"){for(let l=0;l<3;l++){let h=c*(2.26+l*.94);i(h,-.56,-4.58,.44,2.64+l*.89,(f,d,u)=>o(u)?.stun?9:o(u)?.phase?6.7+1.8*as(1.42*f+l*.8):4+4*as(3*f+l*.73));for(let f of[-1,1]){n.cyl(h+f*.245,.77+l*.445,-4.19,.037,1.31+l*.5,cs,.036,6);for(let d=0;d<5;d++)n.box(h+f*.219,(2.64+l*.89)*(.18+d*.157)-.56,-4.141,.108,.033,.077,Yt)}n.cyl(h,2.11+l*.89,-4.58,.232,.083,Hi,.193,10),e([h,2.12+l*.89,-4.58],[c*1.16,3.5,-6],1.42+l*.51,.052)}for(let l=0;l<5;l++)r(c*(1.47+l*.97),0,-1.67,.68)}else if(n.pic==="bug"){let l=4.88*c;n.cyl(l,1.88,-5.24,.19,6,"indigo"),s(l,3.8,-5,1.26,c>0?1.65:3.3);for(let h=0;h<12;h++){let f=h*yt/6;n.box(l+1.34*as(f),3.8+1.34*_i(f),-4.94,.184,.087,.103,h%3?Yt:Hi,[0,0,f])}n.cyl(l,3.8,-4.85,.16,.12,Ae,.139,10,Xr),t(l,3.8,-4.767,.147,.147,.058,()=>[le,1.42],yt/4),e([l,4.83,-5.22],[1.38*c,1.32,-5.28],2.88,.055);for(let h=0;h<9;h++){let f=c*(1.38+h*.39),d=1.33+h*.32;n.box(f,d,-5.26,.39,.16,.6,Ae),t(f,d+.11,-4.96,.23,.08,.1,(u,p,x)=>[le,Oe(u*5,h*.74+(c<0&&!o(x)?.stun?2:0))*1.8])}}else if(n.pic==="dragon"){for(let l=0;l<4;l++){let h=c*(2.26+l*1.28),f=4.97-l*.72,d=-7.03+l*.48;n.box(h,f*.5,d,1.11,f,.52,Ae),n.panel(h,f*.5,d+.283,.96,f-.23,"indigo"),Fh(n,h,f*.5,d+.295,1.09,f),e([h,f+.48,d],[c*.34,6.4,-9.66],3+l*.46,.047);for(let u of[-1,1]){n.box(h+u*.345,f*.5,d+.324,.034,f*.72,.062,Yt);for(let p of[.14,.86])n.box(h+u*.345,f*p,d+.363,.092,.092,.062,Hi,[0,0,yt/4])}for(let u=0;u<5;u++){let p=f*(.2+u*.15);n.box(h,p,d+.324,.68,.255,.089,cs),n.box(h,p,d+.376,.632,.214,.061,Wo);for(let x of[-1,1])n.box(h+x*.31,p,d+.416,.09,.09,.052,Yt,[0,0,yt/4]),n.box(h+x*.133,p,d+.427,.224,.154,.046,Ae);t(h,p,d+.467,.46,.113,.052,(x,g,m)=>{let v=o(m);return[v?.stun?le:v?.phase===2?Wr:v?.phase===1?Yt:al,.17+(v?.phase===1&&u===2?.015:Oe(x*3,v?.phase===2?l*1.51+c*1.18:l*.79+u*.4))*1.8]}),n.box(h,p,d+.51,.153,.153,.046,Yt,[0,0,yt/4]),t(h,p,d+.55,.103,.103,.046,(x,g,m)=>[o(m)?.stun?le:Hi,.48+Oe(x*3,l*.79+u*.4)],yt/4)}}for(let l=0;l<6;l++){let h=l*.41+.6;r(c*6.17*_i(h),-.004,6.17*as(h),.98)}}}var b_={quay:d_,clock:p_,customs:m_,vault:g_,lab:x_,pass:__,spire:v_,arena:y_};function Bd(n){let t=f_(n);b_[n.key](t),t.finish()}var ls=15182930;var Zh=2306881,Od=10047528;var Tb=[-yt/2,0,0];function Jh(n,t,e,i,s,r,a="brick",o=0,c=4){n.box(t,o-.95,e,i,1.88,s,a,[0,0,0],[Math.ceil(i/2.8),1]),n.floor(t,e,i,s,r,Math.ceil(i/c),Math.ceil(s/c),o);for(let l of[-1,1])n.box(t,o-.09,e+s*l/2,i+.07,.17,.17,a,[0,0,0],[i*.42,1])}function M_(n){Xs(n,1),n.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let e of[-1,1])n.box(e<0?-6.94:e*5.29,-1.24,5.32,e<0?4.46:7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),n.panel(e<0?-6.94:e*5.29,-.78,6.69,e<0?4.45:7.82,1.35,"shelf",[0,0,0],[5,1]),n.box(e<0?-6.94:e*5.29,-.04,5.32,e<0?4.44:7.81,.08,2.61,"wood",[0,0,0],[3,1]),n.rail(e<0?-9:1.42,e<0?-4.63:9,3.97,0,!0,.56),n.box(e*6.81,-.39,6.98,4.03,2.1,.74,"wood"),n.panel(e*6.81,-.39,7.371,3.98,2.07,e<0?"horology":"shelf",[0,0,0],[2,1]),n.lantern(e*4.67,-1.4,7.01,1,1.53,!0),n.column(e*8.91,9,6.75,.29,"wood",-1.41),n.box(e*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),n.lantern(e*3.78,-.33,10.5,.83),n.box(e*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),n.box(e*5.41,1.17,-5.1,9.47,10,1.94,"brick");n.floor(0,8.91,14,1.53,"rug",5,1,-1.38),n.rail(-8.81,8.72,10.96,-1.4,!0,.6),n.scene.background.setHex(1248794),Jh(n,0,-.19,20.6,8.36,"walnut","wood",0,3.82),n.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),n.floor(0,.48,17.94,1.82,"indigo",9,1,.016);for(let e=-4;e<=4;e++){let i=e*2.23;n.column(i-1.12,-4.03,6.8,.142,"wood"),n.panel(i,2.46,-4.19,2.17,4.86,e===0||e===-2?"window":"shelf",[0,0,0],[1,2]),e%2&&n.lantern(i-1.04,3.7,-3.7,.89,0,e===-1||e===3)}n.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),n.panel(1.2,3.57,-3.89,3,3,"rose"),n.hoop(1.2,3.57,-3.81,1.51,.065,ls),n.glow(1.2,3.57,-3.38,4259812,3,.59);for(let e of[-7.6,7.5])n.box(e,1.82,-2.69,2.76,3.64,2.71,"brass"),n.panel(e,1.74,-1.3,2.34,3.42,e<0?"portal":"lift"),n.arch(e,2.43,-1.28,1.21,"brass"),Gr(n,e,2.43,-1.18,1.21,e<0?9982263:1270646),n.pot(e-Math.sign(e)*1.72,-1.22,.73,"daisy");n.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),n.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),n.box(-5.27,2.11,-2.46,2.22,1.59,.64,Zh),n.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),zi(n,-5.27,2.11,-2.088,2.18,1.56),zi(n,-4.88,.647,-1.215,3.39,.925,6764331);for(let e=-1;e<=1;e++){let i=-4.88+e*1.064;n.box(i,.66,-1.122,.994,.734,.127,"walnut"),n.box(i,.66,-1.04,.283,.076,.082,ls)}n.glow(-5.24,2.09,-1.95,3604402,2.28,.45),n.lantern(-3.47,1.38,-1.64,.76,0,!0),n.cog(-2.32,1.82,-3.56,1.29,.31),n.cog(-1.26,.43,-3.53,.56,-.69);for(let[e,i,s]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,Zh]])n.cyl(1.2,i,-2.82,e,.25,s,e,24);let t=n.mesh(new ue(1.56,.21,1.56),new Be({map:n.tex("chip"),emissive:55807,emissiveMap:n.tex("chip")}),1.2,1.93,-2.65,!0);n.effects.push(e=>{t.rotation.set(.61,e*.64,.39),t.position.y=1.88+.13*Math.sin(2.2*e)}),n.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),n.glow(1.2,1.61,-2.34,2150143,3,.64);for(let e=0;e<2;e++)n.hoop(1.2,1.14+e*.34,-2.82,1.07+e*.19,.023,ls,yt/2+.19*e);for(let e=0;e<2;e++){let i=e?4.42:-6.42,s=e?6.41:3.36;n.box(i,.57,4.72,s,1.12,1.26,"wood",[0,0,0],[3,1]),n.box(i,1.17,4.72,s+.08,.17,1.4,"walnut"),n.lantern(i-.67,1.24,4.78,.99,0,!0);for(let r=0;r<10;r++)n.box(i+1.23,1.28+r*.081,4.6,.91,.077,.58,[Od,Zh,ls][r%3],[0,n.r()*.3,0]);n.pot(i+(e?2.24:-1.35),4.56,1.37,"leaves",1.21)}for(let e of[-9.34,9.34]){for(let s=-1;s<3;s++)n.column(e,s*1.8,6.6,.24,"wood");let i=Math.sign(e);n.box(e+i*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let s=0;s<5;s++)n.panel(e+i*.26,1.55,-3.22+s*1.82,1.74,3.1,"shelf",[0,-yt/2*i,0]);n.plant(e,1.49,3.65,3.01,"pine")}}function S_(n){Xs(n,1),n.water(0,-2.44,0,80,80,!1,!0),n.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]);for(let[i,s]of[[-10,-2],[2,10],[-2,2]])n.rail(i,s,i===-2?11.44:9.33,-1.5,!0,.56);for(let i of[-1,1])n.rail(i<0?-7.87:1.65,i<0?-1.65:7.87,6.15,-1.5,!0,.53),n.lantern(i*6,-1.5,9.13,.86,1.57,!0),n.cyl(i*7,.02,3.82,.71,1.31,"brass",.75,18,[yt*.5,0,0]),n.cyl(i*11,1,8,.51,8,"brass"),n.cog(i*11,1.5,8,1.27,.27*i),n.water(i*7,-.91,4.23,1.16,3.21,!0,!0);n.box(0,-.99,8.88,1.88,1.05,.9,"brass"),n.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),Jh(n,0,0,20,6.75,"slate");for(let i of[-1,1]){Jh(n,i*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let r of[-.79,1.52])n.rail(i<0?-14.61:9.86,i<0?-9.86:14.61,r,0,!0),n.column(i*8.96,r,3.45,.15,"brass");n.lantern(i*8.96,2.18,1.49,.92);for(let r=0;r<3;r++)for(let a of[-3.13,2.86])n.box(i*4.51,.02,a+r*.052,8.97,.03,.021,ls),n.cyl(i*(.6+r*.18),.035,a+r*.052,.092,.04,Od);let s=n.luminous(new ue(6.79,.02,.057),i*3.54,.03,-1.15,16732039);n.effects.push((r,a)=>s.material.color.setHex(a.pump>=2?2025954:15087700).multiplyScalar(1.65+.8*Math.sin(r*4)))}n.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let i=-3;i<=3;i++){let s=i*3.78;n.column(s,-6.4,9,.52,"slate",-2),n.arch(s+1.89,2.53,-6.41,1.84),n.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),n.cyl(s,2.4,-5.67,.21,9,"brass"),n.lantern(s,1.36,-5.29,.9)}for(let i of[-4.87,4.87]){n.wheel(i,1.56,-4.97,2.28,i>0?.55:-.55);let s=n.scene.children.at(-1);n.effects.push((r,a)=>s.rotation.z=Math.sign(i)*r*(a.pump>=2?.55:.074)),n.lamp(i,1.88,-3.1,i>0?16740659:2752511,12,5.54),n.box(i,.66,-2.7,2.22,1.29,1.21,"brass"),n.panel(i,1.15,-2,1.52,1.24,i>0?"cell":"scope",[-.28,0,0]),n.rail(i-2.91,i+2.91,3.37,0,!0),n.lantern(i,.01,3.14,.93,1.64,!0),n.barrel(i*1.29,3.21)}for(let i of[-1.74,1.74])n.column(i,-4.19,6.15,.31,"brass",-1.36),n.cyl(i,1.51,-3.61,.153,6,"brass"),n.cog(i,3.31,-3.51,.78,i*.22);let t=n.mesh(new ue(2.96,4.49,.44),new cn({map:n.tex("lift")}),0,1.26,-4.48,!0),e=n.gem(0,1.94,-3.3,.37,16663723);n.lamp(0,2.4,-2.61,16333471,9,4.31),n.effects.push((i,s)=>{t.position.y+=(s.pump>=3?5.04-t.position.y:1.26-t.position.y)*.1;let r=s.pump>=2?6291455:16729755;e.core.material.color.setHex(r).multiplyScalar(3),e.halo.material.color.setHex(r)});for(let i of[-1,1])for(let s=0;s<3;s++)n.cyl(i*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,yt/2])}function w_(n){n.water(0,-4.7,-16,100,80,!1,!0),Xs(n);for(let t=-7;t<=7;t++){let e=t*3.42,i=-25-n.r()*4,s=4+n.r()*6;kr(n,e,-3,i,1.41,s,3360375,t%3?"greenroof":"redroof"),n.glow(e,s-3,i+1.6,16758856,2.22,.82)}for(let t of[-1,1]){n.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),n.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),n.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),n.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),Dn(n,t*9.62,.5,7.95),Dn(n,t*7.86,-8,-4,1.8);for(let[e,i,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])n.lantern(t*e,s,i,.96,1.59,e<3.5);for(let[e,i,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])n.column(t*e,i,2.29,.5,"slate",s),n.gem(t*e,s+3.33,i,.65);n.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),n.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),n.arch(t*7.4,2.33,.78,1.07,"brass"),Gr(n,t*7.4,2.33,.871,1.07,3159909),n.lantern(t*7.36,.12,7.78,1,1.94),n.tree(t*8.92,8.46,4.54,"autumn",-1),n.column(t*8.49,-7.62,9,.51,"brass",-1.51),n.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),n.column(t*7.45,-14,13,.61,"slate",-1.84),n.cog(t*7.42,4.13,-13.39,1.42,t*.26),n.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),n.lamp(t*4.16,5.23,-15.53,3334143,11,6);for(let e=0;e<3;e++)n.box(t*(2.58+e*.18),.014,4,.034,.026,7.94,ls)}n.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),n.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]);for(let t=0;t<3;t++)n.hoop(0,.02,4,1.82+t*.18,.022,ls,yt/2);n.floor(0,4,3.42,3.42,"compass",1,1,.017),n.floor(0,-6,3.63,3.63,"mosaic",2,2,1.822),n.floor(0,-6,3.4,3.4,"via",1,1,1.843),n.hoop(0,3.43,-13.45,2.04,.037,ls,yt/2),n.lamp(0,5.36,-14.68,3267071,21,7.8),il(n,0,6.78,-16.04,2.38)}var kd={quay:Ed,lab:M_,pass:Ad,vault:S_,spire:w_,arena:Ud,clock:kh,customs:kh};function $h(n,t){let e=t?1600:1152,i=e*9/16;n.setSize(e,i,!1);let s=new Cs,r=new Ns(-1,1,1,-1,.1,10);r.position.z=1;let a=n.extensions.has("EXT_color_buffer_float")?gi:Pn,o=new gn(e,i,{type:a,depthTexture:new Ls(e,i),samples:t?4:0}),c={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Pt(e,i)},nearFar:{value:new Pt(.3,120)},phase:{value:0}},l={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new $t},lightFromWorld:{value:new $t},haze:{value:new k},viewAngle:{value:new Pt}});let h=new He({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
    }`}),f=new Pe(new vn(2,2),h);return s.add(f),{render(d,u,p,x,g,m,v,_){c.focus.value=p,c.aperture.value=x*(m==="arena"?.67:m==="quay"?.7:.82),n.setRenderTarget(o),n.render(d,u),c.sunDepth.value=g.shadow.map.texture,c.lightFromWorld.value.copy(g.shadow.matrix),c.worldFromEye.value.copy(u.matrixWorld),c.viewAngle.value.set(1/u.projectionMatrix.elements[0],1/u.projectionMatrix.elements[5]),c.phase.value=v,c.haze.value.fromArray(_||l[m]),n.setRenderTarget(null),n.render(s,r)},present(){n.setRenderTarget(null),n.render(s,r)},dispose(){h.dispose(),f.geometry.dispose(),o.dispose()}}}var zd=Te.smoothstep;function jh(n,t,e=.54){return n+e*t*zd(n,0,.15)}function Wi(n,t){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,e.width,e.height).data,r=Nh(e,!0);return r.wrapS=r.wrapT=fi,{map:r,data:s,slope:t}}function Xo(n){n.vertexShader=`attribute float cheekDepth;
`+n.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    if(cheekDepth!=0.){
      mat4 joint=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
      vec4 axis=bindMatrix*vec4(0.,.54,1.,0.);
      vec3 relief=(modelViewMatrix*(bindMatrixInverse*(joint*axis))).xyz*cheekDepth;
      vec3 mid=mvPosition.xyz-relief;
      mvPosition.xy=mix(mvPosition.xy,mid.xy*(mvPosition.z/mid.z),.87);
      gl_Position=projectionMatrix*mvPosition;
    }`)}function hi(n,t,e,i,s,r=null,{size:a=112,height:o=96,base:c=104}={}){let l=[],h=[],f=[],d=[],u=[],p=[],x=[],g=new Int32Array((a+1)*(a+1)).fill(-1),m=(w,I)=>w>=0&&w<a&&I>=0&&I<a&&e.data[((n*a+I)*e.map.image.width+t*a+w)*4+3]>120,v=new Float32Array(a*a);for(let w=1;w<a-1;w++)for(let I=1;I<a-1;I++){let R=w*a+I;m(I,w)&&(v[R]=Math.min(8,v[R-1]+1,v[R-a]+1,v[R-a-1]+1.41,v[R-a+1]+1.41))}for(let w=a-2;w>0;w--)for(let I=a-2;I>0;I--){let R=w*a+I;v[R]=Math.min(v[R],v[R+1]+1,v[R+a]+1,v[R+a+1]+1.41,v[R+a-1]+1.41)}function _(w,I){let R=w+I*(a+1);if(g[R]>=0)return g[R];let M=(w-a/2)/o,S=(c-I)/o,O=.023,C=I*a+w,T=Math.min(v[C],v[C-a],v[C-1],v[C-a-1]),E=.001+(.004+i(M,S))*Math.min(1,T/6),L=(i(M-O,S)-i(M+O,S))/(2*O),P=(i(M,S-O)-i(M,S+O))/(2*O),B=Math.hypot(L,P,1),[N,z]=s(M,S),G=l.length/3;g[R]=G;for(let Y of[1,-1])r?r(l,M,S,E,Y,w,I):l.push(M,jh(S,Y*E,e.slope),Y*E-S*.086),h.push(L/B,(P+.12)/B,Y/B),f.push((t*a+w)/e.map.image.width,1-(n*a+I)/e.map.image.height),u.push(...N),p.push(...z);if(a===112){let Y=(l[3*G+2]-l[3*G+5])*.5*zd(S,.49,.677);x.push(Y,-Y)}return G}function y(w,I){d.push(w,I+1,I,w,w+1,I+1)}for(let w=0;w<a;w++)for(let I=0;I<a;I++)if(m(I,w)){let R=_(I,w),M=_(I+1,w),S=_(I+1,w+1),O=_(I,w+1);d.push(R,O,S,R,S,M,R+1,M+1,S+1,R+1,S+1,O+1),m(I-1,w)||y(R,O),m(I,w+1)||y(O,S),m(I+1,w)||y(S,M),m(I,w-1)||y(M,R)}let b=new me;for(let[w,I,R]of[["position",l,3],["normal",h,3],["uv",f,2],["skinWeight",p,4]])b.setAttribute(w,new ne(I,R));return a===112&&b.setAttribute("cheekDepth",new ne(x,1)),b.setAttribute("skinIndex",new Es(u,4)),b.setIndex(d),b.computeBoundingBox(),b.computeBoundingSphere(),b.boundingSphere.radius+=.23,b}var Gd=["captain","qi","kid","merchant","owl"],Kh=[-1,1,1,1,-1],Vd=112,qr=Math.PI/4,Qh=Te.clamp,Qe=Te.smoothstep,qo=n=>Math.atan2(Math.sin(n),Math.cos(n)),T_=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function E_(n,t,e){let i=n===4,s=t===2||t===3,r=n===0||n===3,a=(c,l)=>{let h=(x,g,m,v,_)=>_*Math.sqrt(Math.max(0,1-((c-x)/m)**2-((l-g)/v)**2));if(i)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let f=h(s?.015:0,n===0?.774:.805,n===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),u=h(0,.314,s?.19:r||n===2?.285:.19,.233,r?.112:.09),p=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(f,d,u,p)*Qe(l,0,.095)};function o(c,l){if(i){let g=t===2?.133:t===1?.074:0,m=Math.max(Qe(-c+g,.132,.257),Qe(c-g,.162,.245))*Qe(l,.239,.475),v=(1-m)*(1-Qe(l,.17,.41)),_=(1-m-v)*Qe(l,.44,.55);return[[0,c<0?3:4,5,2],[1-m-v-_,m,v,_]]}let h=Math.abs(c),f=Qe(l,.22,.54),d=Qe(l,.572,.677),u=f*(1-d)*Qe(h,s?.035:.112,s?.107:.205)*(1-Qe(l,.557,.636)),p=n===0||n===2?Qe(h,.126,.253)*Qe(l,.428,.676)*(1-Qe(l,.76,.87)):0,x=(1-f)*Qe(h,.113,.22)*Qe(l,.036,.178)*(r||n===2?1:.28);return p>.001?[[0,1,2,6],[1-f,f*(1-d)*(1-p),f*d*(1-p),f*p]]:[[0,1,2,u>x?c<0?3:4:5],[1-f-x,f*(1-d)-u,f*d,u+x]]}return hi(n,t,e,a,o)}function A_(n,t,e){let i=N=>{let z=t.get(e,N);return n.track.includes(z)||n.track.push(z),z},s={value:new Qt},r={value:new k},a={value:new Pt(t.map.image.width,t.map.image.height)},o={value:0},c=new cn({map:t.map,side:Cn});c.onBeforeCompile=N=>{Xo(N),Object.assign(N.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),N.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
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
        #include <opaque_fragment>`)};let l=new pi(i(0),c);l.castShadow=l.receiveShadow=!0,l.name=Gd[e]+"-volume",l.renderOrder=2;let h=new an,f=new an,d=new an,u=new an,p=new an,x=new an,g=new an;h.add(f,x),f.add(d,u,p),d.add(g),f.position.y=.36,d.position.y=.255,u.position.set(-.13,.212,0),p.position.set(.13,.212,0),x.position.y=.42,g.position.y=.12;let m=new Ui([h,f,d,u,p,x,g]);l.add(h),l.bind(m),n.track.push(m),n.scene.add(l);let v=n.contact(0,0,0,1,1,.83),_=e===4?[]:[-1,1].map(()=>n.contact(0,0,0,1,1,.98)),y=Kh[e]*qr,b=Kh[e],w=!1,I=0,R=0,M=0,S=!1,O=0,C=0,T=0,E=0;function L(N,z){let G=qo(N-y);y+=Qh(G,-z*7.45,z*7.45);let Y=qo(y-b*qr);O=Math.max(0,O-z),Math.abs(Y)>.49&&O===0&&(b+=Math.sign(Y),b>4&&(b-=8),b<-4&&(b+=8),E=1,O=.081),E=Math.max(0,E-z*6.2)}let P=N=>{l.visible=v.visible=N;for(let z of _)z.visible=N};function B(N,z,G,Y,J,lt){P(!0);let St=Ue(N.x),At=Fe(N.y),Z=mn(n.key,St,At),j=Ue(z.x)-St,H=Fe(z.y)-At,tt=Math.hypot(j,H),it=N.height/90,dt=e===4,ot=z.speaker===N.id,gt=z.partner===N.id||tt<(w?4.7:3.67)&&un(n.key,St,At,Ue(z.x),Fe(z.y)),rt=Y*(1+e*.072)+e*1.73;o.value=rt*1.46;let st=(rt+e*2.5)%13.4,nt=lt&&!w&&!gt&&st>6&&st<10;M=Math.max(0,M-J),gt?(I=0,!w&&M<=0&&(R=.98,M=6.4),w=!0):(I+=J)>.84&&(w=!1),ot&&!S&&(R=.84),S=ot,R=Math.max(0,R-J);let It=nt?[0,-2,0,0,-1][e]*qr:Kh[e]*qr;w&&(It=gt&&tt>.12?qo(Math.atan2(j,H)-G):y),lt?L(It,J):(y=It,b=Math.round(It/qr),E=0);let ct=qo(y-b*qr),pt=Math.abs(b),wt=lt&&nt?Qe(st,6.64,7.16)*(1-Qe(st,8.1,8.56)):0,Lt=lt?Math.max(Math.sin(Math.PI*R),wt):0,F=lt?Math.sin(rt*2.52):0,A=lt?Math.sin(rt*2.17+Math.sin(rt*.87)):0;T+=(Number(ot)-T)*(1-Math.exp(-10*J)),C=dt&&pt===0&&lt&&rt%4.6<.146?5:pt,!dt&&pt===0&&Lt>.15&&!E&&((e===0||e===2)&&(C=Lt>.59?6:5),e===1&&(C=Lt>.58?7:5),e===3&&(C=Lt>.8?7:Lt>.47?6:5)),wt>.48&&pt===0&&(e===0||e===2)?C=7:wt&&e!==3&&(C=pt),l.geometry=i(C);let W=dt?b<0&&pt!==4?-1:1:b>0&&pt!==4?-1:1;l.scale.set(W*it,it,it);let K=dt?.43+.056*F+.034*Math.sin(rt*10.6):0;l.position.set(St,Z+.004+K,At),l.rotation.y=G+Qh(ct,-.47,.47)*.36;let ht=T_[e]?.[C],$=lt&&ht?Math.max(0,Math.min(1,(.092-Math.abs((rt+2.93)%4.11-2.01))/.028)):0;s.value.set(C*Vd,e*Vd,$,T),ht&&r.value.set(...ht);let Dt=lt?.032*Math.sin(rt*3.12)+.143*Lt+T*.078*Math.sin(rt*7.84):0;if(f.position.y=.36+.008*F-.009*E+.006*T,f.rotation.set(.033*Lt,W*ct*.074,.014*A),d.rotation.set(Dt,W*Qh(qo(It-y)*.24+ct*.24,-.23,.23),.024*A-.043*Lt),g.rotation.set(.039*A,.053*F,.061*A),x.rotation.set(.053*A,A*.075,.037*F),dt){let ft=lt?Math.sin(rt*10.6):.15;u.rotation.set(0,ft*.48,-ft*.38),p.rotation.set(0,-ft*.47,ft*.38),d.rotation.z+=A*.108}else{let ft=C===7&&e===2?.17*Math.sin(rt*12):0,bt=e===0?.16:e===1?.26:e===2?.31:.154;u.rotation.set(.061*F-bt*Lt,0,-.052*A-.131*Lt+ft),p.rotation.set(-.051*F+bt*Lt,0,.046*A+.11*Lt)}v.position.set(St,Z+.018,At+.026),v.scale.set(it*(dt?.96:1.29),it*(dt?.45:.59),1),v.material.opacity=dt?.47:.92;for(let ft=0;ft<_.length;ft++){let bt=(ft?1:-1)*(pt===2?.033:e===3?.117:.09)*it;_[ft].position.set(St+bt,Z+.026,At+.032),_[ft].scale.set(.36*it,.205*it,1)}}return{display:P,update:B,stats:()=>({pose:C,position:l.position.toArray(),facing:b,attention:T,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function Hd(n){let t=Wi(n.residents),e=new Map;t.get=(r,a)=>{let o=r*8+a;return e.has(o)||e.set(o,E_(r,a,t)),e.get(o)};let i=[];for(let r of[1,0,2,3,4,5,6,7])for(let a of[0,2,3,1,4])a===4&&r>5||a===1&&r===6||i.push([a,r]);let s=()=>{if(!i.length)return;let r=i.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let a=new Map;return{hide(){for(let o of a.values())o.display(!1)},draw(o,c,l,h,f,d){let u=Gd.indexOf(o.actor);return u===-1?!1:(a.has(o.id)||a.set(o.id,A_(r,t,u)),a.get(o.id).update(o,c,l,h,f,d),!0)},stats:()=>Object.fromEntries([...a].map(([o,c])=>[o,c.stats()]))}}}var C_=n=>Math.max(0,Math.min(1,n));function at(n,t,e){let i=C_((n-t)/(e-t));return i*i*(3-2*i)}function Wd(n,t=1,e=!1){let i=n==="assist",s=n==="surge",r=i||n==="strike"||s,a=n==="duet",o=n==="spread",c=["guard","heal","rescue"].includes(n),l=a||n==="sync",h=i?.347:a?.666:o?.584:s?.695:l?.59:r?.48:c?.355:.515,f=Array.from({length:t},(u,p)=>h+p*(a?.213:l?.205:.165)),d=f.at(-1)+(i?.282:s||l?.485:c?.36:.41);return{kind:n,counter:r,heavy:s,support:c,sync:l,duet:a,spread:o,protectedHit:e,contact:h,hits:f,end:d}}function Xd(n,t,e=!0){let{kind:i,counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u}=n||{},p=n?Math.min(t,u):0,x=f?.at(-1)||0;if(e&&!a&&n){let C=r||o?.057:.041,T=p-f.findLast(E=>E<=p);T<.155&&(p-=Math.min(T,C)*.88*(1-at(T,C,.155)))}let g=f?.map(C=>p-C)||[],m=Math.max(0,...g.map(C=>C<0?0:1-at(C,0,.175))),v=Math.max(0,...g.map(C=>at(C,-.005,.055)*(1-at(C,.078,.329)))),_=d-(a?.11:r?.315:.248),y=n?at(p,0,_-.025)*(1-at(p,_-.028,_+.09)):0,b=n?at(p,_-.062,_+.028)*(1-at(p,x+.025,u-.038)):0,w=n?at(p,_-.052,_+.122)*(1-at(p,x+.046,u)):0,I=n?at(p,0,_+.013)*(1-at(p,x-.08,u-.085)):0,R=i==="guard"?at(p,0,.205):h?1-at(p,x+.11,u):o?at(p,x-.03,u-.02):0,M=g.map(C=>C+(r?.315:.248)),S=Math.max(0,...M.map(C=>at(C,-.055,.032)*(1-at(C,.04,.14)))),O=Math.max(0,...M.map(C=>at(C,.016,.094)*(1-at(C,.112,.214))));return{kind:i||"idle",counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u,age:g,u:p,last:x,rise:_,ready:y,act:b,drive:w,charge:I,cover:R,peak:m,kick:v,impulse:S,follow:O,motion:e}}function qd(n,t,e){let i={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!n.motion)return i;let s=1-at(n.intro??1,.04,.94);if(i.yaw+=.029*Math.sin(t*.465)-s*.085,i.distance+=.132*Math.cos(t*.639)+1.68*s,i.angle+=.43*Math.sin(t*.52)+s*2.8,n.kind==="idle")return i;let r=n.tech==="gate",a=n.support&&!r,o=n.counter?-1:1,c=n.heavy||n.sync,l=n.units?.length??1,h=R=>Math.max(0,n.units?.findIndex(M=>M.id===R)??0),f=n.targets.length>1,d=n.foes.find(R=>R.id===(n.counter?n.source:n.targets[0])),u=d?.slot>0,p=n.counter?u?-.42:-.82:n.duet?.73:.58+.28*h(n.actor),x=n.counter||a?n.targets?.length>1?.82:.57+.37*h(n.targets?.[0]):f?-.62:u?-.38:-.91,g=1-at(n.u,n.last+.083,n.end),m=at(n.u,0,n.rise+.028)*g,v=at(n.u,n.rise-(n.support?.098:.033),n.contact-.012),_=at(n.u,n.contact-.109,n.contact+.012)*(1-at(n.u,n.last+.03,n.end-.055)),y=n.duet?Math.sin(Math.PI*at(n.u,.082,n.last+.178))*g:0,b=a?0:n.age.reduce((R,M)=>M<0?R:R+Math.sin(M*83)*Math.exp(-M*18),0)*g,w={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[n.tech]??.68,I=p+(x-p)*v;return i.x+=.115*y+m*(I>0?I*.65:I*.93)+b*o*(c?.146:.083),i.y+=m*(n.pic==="jelly"?.056:.066)+b*.067,i.distance-=m*(f?.62:1.04)+_*(n.duet?.69:.39)+.14*+(l===1)*m,i.distance+=.77*y+m*(n.pic==="bug"?.71:n.pic==="ray"?.33:0),i.angle+=y*2.54+Number(n.spread)*m*2.35,n.pic==="jelly"&&n.counter&&(i.y+=m*.05,i.distance+=m*.91),i.yaw+=.051*y+o*m*(.087-.132*v)+b*.003,i.angle+=m*(w*(1-.61*v)+.56*v),i.focus+=m*(n.counter||a?(1-h(n.targets?.[0]))*.59:f?-.18:d?.slot===2?-1.52:u?.83:-.17),i.roll=o*(.012*b+(a?0:.012*m*(1-1.61*v))),i}var R_={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},tu=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]},{x:73,y:398,parts:[[87,404,["..dkkkkd.","dkkknnwkd",".wnnhbw..",".wnnbbw..",".wbcccw..","..tct....","..st....."],["..vsssss.","vsssssssv",".spppps..",".dppdkd..",".pkkds...","..sss....","..pp....."]],[79,406,["kkd","nnw","nbw",".ct",".tw"],["vss","ssp","dkd",".ks",".sp"]],[83,413,["....sv.","svlmv..",".sspp.."]]]}];function Yd(){let t=24*tu.length,e=new Uint8Array(64*t*4);for(let[s,r]of tu.entries())for(let[a,o,c,l=c]of r.parts)for(let[h,f]of[c,l].entries())for(let[d,u]of f.entries())for(let p=0;p<u.length;p++){if(u[p]===".")continue;let x=R_[u[p]],g=h*32+a-r.x+p,m=s*24+o-r.y+d;e.set([x>>16,x>>8&255,x&255,255],4*(m*64+g))}let i=new Is(e,64,t);return i.colorSpace=Je,i.minFilter=i.magFilter=dn,i.needsUpdate=!0,i}function Zd(n,t,e){let i=tu[t];i?n.set(i.x,i.y,e,t*24):n.set(0,0,0,0)}var cl=(...n)=>new k(...n),tn=Math.sin,Jd=Math.cos,Yr={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357},I_=["jelly","bug","dragon","ray"],P_={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},L_=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],D_={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},hs=(n,t,e,i,s)=>s*Math.exp(-1.5*((n/e)**2+(t/i)**2));function nu(n,t,e,i,s){let r={value:new Qt},a={value:new Pt},o={value:0},c={value:t.faces?0:s===7?.78:.39},l={value:new Ot},h={value:0},f={value:0},d={value:0},u=new cn({map:t.map});u.onBeforeCompile=R=>{Object.assign(R.uniforms,{glow:l,flash:h,fade:f,tint:d,portrait:a,enamel:c,phase:o,expression:r,expressionKeys:{value:t.faces||t.map}}),R.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow; uniform vec4 expression; uniform vec2 portrait; uniform float enamel,phase;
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
        #include <opaque_fragment>`)};let p=new pi(i,u);p.name="duel-"+e,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let x=Array.from({length:s},()=>new an),g=cl();p.add(...x);let m=new Ui(x);p.bind(m),n.track.push(m),n.scene.add(p);let v=n.contact(0,.035,0,1,1,.97),_=cl(),y=cl(),b=(R,M,S,O=0,C=0,T=0,E=0,L=0,P=0)=>{let B=x[R];B.rotation.set(C,T,O,"YXZ"),B.position.set(M+E,S+L,P).sub(g.set(M,S,0).applyQuaternion(B.quaternion))};function w(R,M,S,O,C,T,E,L,P,B,N,z=0){p.geometry=R,p.scale.setScalar(T),p.position.set(S,O,C),p.rotation.set(0,E,L,"YXZ"),p.updateMatrixWorld(!0),p.getVertexPosition(R.userData.anchor,_).applyMatrix4(p.matrixWorld),y.set(S,O+.51*T,C+.14*T),v.position.set(S,.058,C),v.scale.set(T*1.51,T*.76,1),v.material.opacity=.91*(1-z),l.value.setHex(P),h.value=N,d.value=B,f.value=z,p.castShadow=z<.35,p.userData.pose=M}function I(){let R=p.geometry;return{id:e,form:p.userData.form,pose:p.userData.pose,triangles:R.index.count/3,depth:R.boundingBox.max.z-R.boundingBox.min.z,bones:x.length,angles:x.map(M=>M.rotation.z),socket:_.toArray(),position:p.position.toArray(),flash:h.value}}return{body:p,shadow:v,face:r,portrait:a,clock:o,bend:b,place:w,socket:_,center:y,stats:I}}function eu(n,[t,e]){let i=0,s=1/0,r=n.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-t)**2+(r.getY(a)-e)**2;o<s&&(s=o,i=a)}return i}var U_={jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]};function iu(n,t,e,i,s){let r=U_[i];return t.userData.crown=eu(t,r?[(r[0]-120)/s,(232-r[1])/s]:[0,1.09]),t.userData.anchor=eu(t,e),n.track.push(t),t}var $d=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function N_(n,t,e){let i=L_[e].map((o,c)=>{let l=c===5?.17:c===2?-.054:0,h=(p,x)=>.016+Math.max(hs(p-l,x-.795,.208,.23,.145),hs(p-l*.45,x-.463,.175,.258,.117),hs(Math.abs(p)-.19,x-.166,.085,.22,.066),hs(p-o[0],x-o[1],.118,.09,.068))*at(x,0,.1),[f,d]=$d[e][c];return iu(n,hi(e,c,t,h,(p,x)=>{if(x<.233&&Math.abs(p)>.073){let M=(1-at(x,.096,.233))*at(Math.abs(p),.073,.121);return[[0,p<0?7:8,0,0],[1-M,M,0,0]]}let g=1-at(Math.hypot((88+p*136-f)/17,(158-x*136-d)/(c===4?9:14)),.94,1.44),m=at(x,.06,.43),v=Math.max(g,at(x,.58,.71)),_=e?0:at(p,.12,.285)*at(x,.438,.571)*(1-at(x,.647,.782)),y=at(-p,.036,.165)*at(x,.31,.49)*(1-at(x,c===3?.714:.575,c===3?.82:.72)),b=at(Math.abs(p),.103,.258)*at(x,.06,.185)*(1-at(x,.322,.45)),w=Math.max(y,_,b),I=w*(1-g);return[[0,1,2,w===y?3:w===_?4:p<0?5:6],[(1-m)*(1-I),m*(1-v)*(1-I),m*v*(1-I),I]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][e],r=nu(n,t,s,i[0],9),a=[-1,1].map(o=>n.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let c of a)c.visible=o},r.draw=(o,c,l,h,f)=>{let d=tn(3.14*c+e*1.89),u=tn(4.8*c+e*2),p=h.hp<=0,x=o.counter&&o.targets.includes(s),g=o.sync&&s===(o.partner||"qi"),m=o.actor===s||g,v=!p&&m&&!o.counter&&o.kind!=="idle",_=h.guard||v&&o.kind==="guard"&&o.tech!=="gate",y=x?o.kick*(_?.29:1):0,b=x&&!_&&o.u>=o.contact&&o.u<o.contact+.232,w=o.rise+(g?o.duet?.174:.205:0),I=v?g?at(o.u,.09,w-.066)*(1-at(o.u,w-.06,w+.034)):o.ready:0,R=v?g?at(o.u,w-.095,w+.026)*(1-at(o.u,o.last+.025,o.end-.038)):o.act:0,M=v?g?at(o.u,w-.101,w+.095)*(1-at(o.u,o.last+.046,o.end)):o.drive:0,S=v&&!o.support?o.sync?at(o.u,w-.062,w+.041)*(1-at(o.u,w+.041,w+.139)):o.impulse:0,O=v&&!o.support?o.follow:0,C=x?y:0,T=x?at(o.u,.045,o.contact-.072)*(1-at(o.u,o.contact-.042,o.contact+.036)):0,E=x&&!_&&o.u>=o.contact+.232&&o.u<o.contact+.349,L=0;if(b)L=5;else if(_||p)L=4;else if(E)L=1;else if(v&&o.u>.036&&o.u<o.end-.054){let st=o.u<w-.036,nt=o.u>o.last+.19;if(e!==2&&(!o.support||o.tech==="gate")){let It=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;L=nt?6:st?o.u<w*.52?6:7:It?8:e===1?7:6}else e===2?L=nt?1:st?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:L=nt||st?1:3}r.clock.value=c;let[P,B]=$d[e][L];r.portrait.value.set(176*L+P,176*e+B);let N=(c+e*1.37)%(e?3.71:4.07);Zd(r.face.value,L===0?e:-1,at(N,1.38,1.414)*(1-at(N,1.472,1.498)));let z=(o.spread||o.duet)&&v?tn(Math.PI*M)*.12:0,G=z+.011*d-.052*I+.058*R-.087*C+.052*S-.031*O+.028*T,Y=.009*d-.026*I-.012*R+.011*C-.021*T+.01*S,J=(e?.84:1)*(S-.59*O),lt=v&&!o.support?(e?.29:.67)+(o.duet?.18:0):0,St=tn(Math.PI*M),At=o.u>o.last,Z=.039*C;r.bend(1,0,.27,G,.015*u,.05*R,0,Y),r.bend(2,0,.57,G*.56+.016*u+.031*T,.034*I,-.061*I,-G*.35,Y*1.21),r.bend(3,-.06,.55,L===8?0:G+.061*d+.196*I-.061*R-.097*J+.092*T,.044*J,.122*R,-.021*R-.043*J,Y+.006*u),r.bend(4,.079,.619,.12*u+.21*I-.167*R+.154*O-.203*C+.117*St,.055*d,.25*u,-G*.37,Y,.023*u),r.bend(5,-.1,.423,.077*u-.108*R,.09*u,0,0,Y*.5),r.bend(6,.104,.417,.113*tn(4.8*c-1.24)+.17*R,-.082*u,0,0,Y*.5);let j=o.units.length,H=(j===1?3:j===2?2.23+2.67*f:1.38+2.39*f)-lt*M+.04*I+.35*y,tt=z*2+(j===1?1.03:1.04-f*(j===2?1.58:1.07))+.21*M,it=(e===2?2.15:2.08)*(p&&!b?.78:1),dt=lt/it*(M-at(M,0,.71)),ot=lt/it*(M-at(M,.29,1)),U=lt*.066*tn(Math.PI*at(M,0,.71)),gt=lt*.061*tn(Math.PI*at(M,.29,1));r.bend(7,-.219,.13,(At?-.096:.126)*U*16,0,0,dt,U+Z),r.bend(8,.219,.13,(At?.112:-.11)*gt*16,0,0,ot,gt);let rt=Math.atan2(l.position.x-H,l.position.z-tt);r.place(i[L],p&&!b?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][L],H,.015,tt,it,rt+.04*I-.045*R,p?-.23:0,[7012335,16758080,7798669][e],p?-.46:R+I*.51,x&&!_&&o.motion?.219*o.peak:0),r.body.userData.form=L;for(let[st,nt]of a.entries())nt.position.set(H+(st?1:-1)*.435+it*(st?ot:dt),.069,tt+.023),nt.material.opacity=.91-8*(st?gt:U+Z)},r}function jd(n,t,e){let[i,s,r,a]=P_[e],o=I_.indexOf(e),c=(u,p)=>.014+Math.max(hs(u,p-.52,.344,.345,.149),hs(u-r*.74,p-a,.201,.15,.104),hs(u+.25,p-.36,.237,.25,.085));function l(u,p){let x=(_,y,b=0,w=0)=>[[0,_,b,0],[(1-w)*(1-y),(1-w)*y,w,0]];if(e==="jelly"){let _=Te.clamp((u+.442)*5.4,0,4.99),y=Math.floor(_),b=at(_-y,.23,.85),w=1-at(p,.238,.674);return[[1,2+y,3+y,0],[1-w,w*(1-b),w*b,0]]}if(e==="bug"){let _=at(u,.027,.229)*at(p,.215,.448),y=at(-u,.027,.31)*at(p,.34,.6),b=1-at(p,.093,.416),w=at(u,.29,.473)*at(p,.457,.65),I=at(p,.54,.82),R=at(u,-.205,-.097),M=at(u,.096,.215),S=(1-_-y)*b;return w>0?x(1,_,2,_*w):y>0?[[0,3,4,5],[(1-y)*(1-b),y*(1-I),y*I,S]]:[[0,1,u<0?5:7,6],[1-_-S,_,S*(u<0?1-R:M),S*(u<0?R:1-M)]]}if(e==="dragon"){let _=at(p,.49,.762)*at(u,-.25,.026),y=at(p,.61,.85)*at(-u,.03,.31),b=at(u,-.085,.263)*(1-at(p,.37,.49));if(b>0)return x(4,b,5,b*(1-at(p,.08,.236)));let w=_*at(u,.134,.33),I=y*(1-_);return[[0,1,2,3],[1-_-I,_-w,w,I]]}let g=at(p,.437,.69)*at(-u,-.084,.319),m=g*at(p,.723,.93),v=at(Math.abs(u),.112,.621)*(1-g);return[[0,1,2,u<0?3:4],[1-g-v,g-m,m,v]]}let h=iu(n,hi(0,o,t,c,l,null,{size:240,height:i,base:232}),[r,a],e,i),f=nu(n,t,e,h,8),d=D_[e].map(u=>eu(h,u));return f.pads=d.map(()=>cl()),f.draw=(u,p,x,g,m)=>{f.clock.value=p;let v=u.counter?u.ready:0,_=u.counter?u.act:0,y=u.counter?u.drive:0,b=!u.counter&&!u.support?u.kick:0,w=u.life<=0?at(u.u,u.last+.046,u.end-.016):0,I=u.stun?.8:0,R=1+.96*v+.75*_-I*.65,M=tn(p*2.7)*R,S=tn(p*4.1+.82)*R,O=u.counter?at(u.u,u.contact-.135,u.contact+.012)*(1-at(u.u,u.contact+.084,u.end)):0,C=u.counter?u.impulse:0,T=u.counter?u.follow:0,E=.124*v-.119*_+.15*b-.101*I+.07*T-.048*C;if(e==="jelly"){f.bend(1,.1,.57,.038*M+E*.4,.073*S,.08*M,.016*S,.025*M+.046*v-.077*O+.064*C);for(let G=0;G<6;G++){let Y=tn(3.82*p+G*1.23)*R,J=(G-2.5)*.146;f.bend(G+2,J,.58,.169*Y+-.53*J*v+J*(.72*_+.36*O)-.21*b-.131*T,.23*Jd(3.82*p+G),.147*Y,.018*S,.035*Jd(p*3.8+G),.045*Y)}}else if(e==="bug"){let G=tn(p*13.7)*R;f.bend(1,.07,.49,E+.044*S,.12*M,.071*S),f.bend(2,.21,.52,E+.1*S+.32*v-.44*O,.125*S,0,0,.114*E-.071*O),f.bend(3,-.035,.535,.082*G+.48*v-.17*_,.48*G,.22*S),f.bend(4,.013,.488,.057*G+.13*S+.12*v,.32*G,.25*M);for(let Y=5;Y<=7;Y++)f.bend(Y,(Y-6)*.24,.375,.1*tn(p*6+Y*4)+.21*_-.32*v+.24*O,.14*M,.097*S)}else if(e==="dragon")f.bend(1,-.066,.498,.06*M+E+.14*v-.18*O,.067*S,.115*M),f.bend(2,.136,.715,.074*M+E*1.25,.12*S,.094*M,-.21*E,.2*E+.027*M),f.bend(3,-.08,.724,.111*S-.14*_,.15*S,.22*M,0,.036*M),f.bend(4,.065,.302,.16*S-.46*_+.36*v,.1*S,.23*M),f.bend(5,.303,.184,.21*tn(p*4.1+.1)-.3*_,.21*S,-.35*M,0,.027*S);else{f.bend(1,-.21,.58,.106*M-.157*v,.135*M,.15*S),f.bend(2,-.356,.735,.137*tn(p*3.66)+.325*v-.29*_-.19*O,.19*S,.19*M,.021*M,.031*S);for(let G=0;G<2;G++){let Y=G?1:-1;f.bend(3+G,.07*Y,.37,Y*(.119*M+.33*v-.194*_-.22*O),.16*S,.197*S*Y)}}if(m){let{x:G,y:Y,z:J,h:lt,flip:St}=m;f.place(h,"idle",G,Y+.256+lt*(.034*M+.014*S),J,lt,x,.021*M,g,0,0),St&&(f.body.scale.x=-lt),f.shadow.position.y=Y+.046;return}let L=[.15*C-.069*T+.21*v,.279*v+.195*C-.12*O,.11*v-.033*y,.41*v-.24*O+.136*T][o],P=[.236,.268,.178,.476][o]+.041*M+.017*S+.028*v+.021*y-.063*I+L,B=[.25,.74,.48,.83][o]*(u.heavy?.93:1.29)*y+.098*C,N=[.025*S,.093*v-.068*_,-.033*v+.027*_,-.24*v+.15*_-.046*T][o],z=w?"fade":b>.05?"hurt":I?"stun":v>.06?"cast":_>.03?"attack":"idle";f.place(h,z,-4.66+.75*B-.234*v-.268*b,P,.55+.28*y,s*.86,x+.08+.056*S-.104*_,.021*M+E*.62+N,g,1.3*v+.52*_,u.motion&&!u.counter&&!u.support?u.peak*.271:0,w),u.counter&&d.forEach((G,Y)=>{let J=f.pads[Y];f.body.getVertexPosition(G,J).applyMatrix4(f.body.matrixWorld),J.z+=.153})},f}var F_=["crab","fish","cicada","shell"];function B_(n,t,e){let i=F_.indexOf(e),s=[143,141,143,134][i],r=[1.47,1.44,1.48,1.55][i],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i],o=(h,f)=>{let d=0,u=0;return i===0?h>.22&&f>.32?(d=1,u=at(h,.237,.382)):(d=h<0?2:3,u=1-at(f,.1,.37)):i===1?(d=h<-.12?1:f>.48?2:3,u=d===1?at(-h,.145,.361):at(Math.abs(f-.48),.24,.421)):i===2?(d=f>.41?1:2+(h>0?1:0),u=d===1?at(f,.412,.73)*(1-at(h,.018,.288)):1-at(f,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((f+.13*h)*6))),u=Math.max(at(h,.18,.426),1-at(f,.069,.36))),[[0,d,0,0],[1-u,u,0,0]]},c=iu(n,hi(0,4+i,t,(h,f)=>.018+hs(h,f-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a,e,s),l=nu(n,t,e,c,7);return l.pads=[l.socket],l.draw=(h,f,d,u,p)=>{l.clock.value=f;let x=i!==0,g=tn(f*(3.1+i*.28)+p*1.85),m=h.counter?h.ready:0,v=h.counter?h.drive:0,_=h.counter?h.impulse:0,y=!h.counter&&!h.support?h.kick:0,b=h.life?0:at(h.u,h.last+.013,h.end-.015),w=h.stun?.76:1,I=g*w;for(let C=1;C<=5;C++){let T=tn(f*5.67+C*1.25),E=.093*T,L=0;i===0&&(E=C===1?.125*g+.76*m-.47*v:(C===2?1:-1)*(.099*T+.24*v)),i===1&&(E=C===1?.18*T-.43*v:.063*I,L=.29*g),i===2&&(E=C===1?.139*T+.267*m-.148*_:.116*g,L=C===1?.69*tn(f*22):0),i===3&&(E=.14*T+.2*m-.35*v+.082*C*_,L=.22*I),l.bend(C,i===1?-.187:.101,i===0?.39:.47,E*w,.05*g,L)}let R=p===1?-1.88:-1.02,M=p===1?i===0?1.01:1.59:-2.35,S=x?(p===2?1.24:.32)+.087*I:.052+.027*I,O=b?"fade":y>.02?"hurt":h.stun?"stun":m>.04?"cast":v>.04?"attack":"idle";l.place(c,O,R+.596*v-.202*m-.256*y,S+.167*m+.105*_-(x?.17:0)*Number(h.stun),M+.115*v,r*.92,d+.13*m-.17*v,.048*I+.16*m-.189*v+.171*y-(1-w)*.69,u,m+.83*v,h.motion&&!h.counter&&!h.support?h.peak*.25:0,b)},l}function Kd(n,t){n.fieldSheet||(n.fieldSheet=Wi(n.images.guardians,.57),n.track.push(n.fieldSheet.map));let e=jd(n,n.fieldSheet,t),i={counter:!1,support:!0,life:1,stun:!1};return e.show=(s,r,a)=>{e.body.visible=e.shadow.visible=!0,e.draw(i,s,r,Yr[t],a)},e}function Qd(n){let t=Math.tan(n.battlefield.angle*Math.PI/180),e=Wi(n.images.duellists,t),i=Wi(n.images.guardians,t);e.faces=Yd(),n.track.push(e.map,i.map,e.faces);let s={},r={};function a(o,c,l,h,f){let d={};for(let u of Object.values(s))u.show(!1);o.units.forEach((u,p)=>{let x=["lu","qi","captain"].indexOf(u.id),g=s[u.id]??=N_(n,e,x);d[u.id]=g,g.show(!0),g.draw(o,c,f,u,p)});for(let u of Object.values(r))u.body.visible=u.shadow.visible=!1;for(let u of o.foes){let{id:p,pic:x,life:g,stun:m,slot:v}=u,_=r[p]??=v?B_(n,i,x):jd(n,i,x),y=o.counter&&p===o.source,b=!o.counter&&o.targets.includes(p);if(_.body.visible=_.shadow.visible=g>0||!!o.fallen?.includes(p),!_.body.visible)continue;let w={...o,life:g,stun:m,counter:y,support:!b||o.support};_.draw(w,c,l,h[x],v),d[p]=_}return d}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var _e=2225919,Zr=16730408,Ce=16757039,fe=16775372,Sn=5111696,su=16728522,tp=6455295,Le=Math.PI*2,{sin:Ee,cos:Nn}=Math,ep={latch:8575231,limit:8126350,compensate:60587,handshake:12297215,assertion:16742828,centroid:16761447,route:6665471,zero:5504985,fsm:12948735,proof:16749519,spectrum:_e,clamp:Sn,fanout:Ce,interleave:7001343,chop:7667665,buck:16763225,bridge:_e,sar:Ce,sync:11860735,pump:Sn,switch:10944324,supply:Sn,phase:6925567,edge:Ce,gate:Zr};function np({line:n,path:t,star:e,glow:i,ring:s}){return function(a,o,c,l,h,f,d){let u=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-u||c>.32)return;let p=at(c,-u,-u+.122)*(1-at(c,.018,.3))*d;if(p<.005)return;let x=at(c,-.149,.009),g=at(c,-u,-.147),m=at(c,.017,.28),v=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),_=(T,E,L=0)=>new k(a.x+T*v,.13+E*v+(h.rear?1.13:0),a.z+L*v-.27),y=(T,E)=>_(T,0,E),b=(T,E)=>_(T,E,.58),w=(T,E=l,L=.035,P=1,B=!1)=>{for(let N=1;N<T.length;N++)n(T[N-1],T[N],E,L*v,p*P,B)},I=(T,E=l,L=.061)=>{s(T,L*v,E,.03,p*1.6,!0,0,Le,8),i(T,E,.49,p*.84)},R=(T,E,L,P=.085)=>{n(T,E,L,P*v*2.4,p*.19),n(T,E,L,P*v,p*1.06),n(T,E,fe,.016,p*1.15)},M=(T,E,L,P,B=.62,N=.112)=>{w([_(T-N,E,B),_(T+N,E,B)],P,.048,1.6),L&&w([_(T,E-N,B),_(T,E+N,B)],P,.048,1.6)},S=(T,E,L,P,B)=>{let N=y(L,P),z=y(T,P);w([y(T,E),z,N],B,.039,1.2,!0),I(N,B)},O=[-1,1],C=(T,E,L,P)=>{for(let B of O)for(let N=0;N<L;N++){let z=T*1.7*(N/(L-1)-.5);w([y(z,B*E),y(z,B*(E+.18))],N===f%L?fe:P,.093,1.36,!0)}w([y(-T,-E),y(T,-E),y(T,E),y(-T,E),y(-T,-E)],P,.04,1.14,!0)};if(o==="latch"){C(1,.64,4,_e);for(let T of O){let E=T*(.93-.37*x),L=T===1?Ce:_e,P=b(E,1.85),B=b(-E,1.03);R(b(E,.36),P,L,.042),w([P,b(E*.59,1.85),b(-E*.57,1.03),B],L,.046,1.48);let N=1.84+T*(.1+.5*g);w([b(E,.45),b(E*1.39,.45),b(E*1.39,N),b(E,N)],L,.046,1.7),s(P,.12*v,fe,.031,p*1.5),M(E,N+.16,T===1,L),i(P,L,.46+.8*x,p*1.13)}}else if(o==="limit"){for(let T of O){let E=T*(1.28-.62*x);S(E,-.52,E*.5,.72,Sn),R(b(E,.28),b(E,2.27),l,.046),w([b(E,2.27),b(E-T*.34,1.96),b(E+T*.34,1.96),b(E,2.27)],fe,.04,1.54)}for(let T=0;T<3;T++)t(44,E=>{let L=E*Le,P=1.35-.14*T-.51*x;return _(Nn(L)*P,.52+T*.51+.21*Ee(L*3+c*9)*(1-g),Ee(L)*P)},T===1?Ce:l,.034,p*1.42)}else if(o==="compensate"){C(1.21,.71,5,l);for(let T of O){let E=T*(.41-.23*x);R(b(E,.68),b(E,2.03),T===1?l:Ce,.05),w([b(E,1.355),b(T*1.21,1.355),b(T*1.21,.15),y(0,.58)],l,.037,1.44)}t(80,T=>b(2.78*T-1.39,1.355+.78*Ee(Le*3*T-c*8)*Math.exp(-T*(.45+g*3.6+x*6))),fe,.043,p*1.65),s(_(0,.14),1.33*v,l,.046,p*1.6,!0,c*7,Le,16)}else if(o==="handshake"){for(let T of O){let E=T===1?l:Ce,L=T===1?1.81:.71,P=N=>b(T*(N*2.28-1.14),L);w([P(0),P(1)],E,.038,1.3),w([b(T*.91,L+.18),P(1),b(T*.91,L-.18)],fe,.042,1.52);let B=P(at(c,T===1?-.4:-.21,T===1?-.19:.005));e(B,.171,E,1.92*p),i(B,E,.86,p),R(b(T*1.15,.33),b(T*1.15,2.18),E,.037)}s(b(0,1.26),(.33+.28*x)*v,fe,.029,p*1.61,!1,c*7,Le,4)}else if(o==="assertion"){let T=-1.25+1.78*g-.53*x;for(let E of O){let L=1.32+E*.54;w([b(-1.35,L),b(-.74,L),b(-.74,L+.36),b(-.23,L+.36),b(-.23,L),b(.21,L),b(.21,L+(E>0?.39:0)),b(.68,L+(E>0?.39:0)),b(.68,L),b(1.34,L)],E>0?l:_e,.044,1.42);let P=T+E*(.67-.56*x);w([b(P-E*.27,.31),b(P,.31),b(P,2.6),b(P-E*.27,2.6)],fe,.04,1.35)}R(b(T,.55),b(T,2.36),l,.059),e(b(T,1.36),.32,l,1.7*p)}else if(o==="centroid"){for(let T=0;T<4;T++)for(let E of O){let L=(T-1.5)*(.85-.43*x),P=E*(.64-.37*x),B=(T===0||T===3)==E>0?Ce:_e,N=(z,G)=>_(L+z,.16+(.27+.13*E)*(1-g),P+G);w([N(-.18,-.19),N(.18,-.19),N(.18,.19),N(-.18,.19),N(-.18,-.19)],B,.046,1.9,!0),R(N(-.11,0),N(.11,0),B,.073),I(N(0,.18*E),fe,.047)}s(_(0,.23),v*(1.56-.61*x),Ce,.036,p*1.75,!0);for(let T of O)w([_(0,.23),_(0,1.59),_(.73*T,1.59+.71*(1-x))],T<0?_e:Ce,.048,1.36)}else if(o==="route")for(let T of[-1,0,1]){let E=T*(.91-.49*x),L=T?l:fe,P=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]],B=P.map(([N,z])=>_(N,.19,z+E));w(B,L,.062,1.65,!0);for(let N of[0,2,3,5]){let[z,G]=P[N];I(B[N],L,.085),T&&R(B[N],_(z,.26+g*(1-x)*(1.32+.23*Ee(N*2)),G+E),L,.037)}}else if(o==="zero"){for(let T of O){let E=T===1?l:Ce;for(let L=0;L<4;L++){let P=(L-2)*.63,B=T*(L%2?1:-1)*(.72-.69*x);w([b(P,1.29-B),b(P,1.29+B),b(P+.63,1.29+B)],E,.047,1.35)}R(b(-1.24,1.29+T*(1-x)),b(1.24,1.29-T*(1-x)),E,.041)}s(_(0,.17),v*(1.31-.81*x),l,.046,p*1.47,!0,c*6,Le,8)}else if(o==="fsm"){let T=[];for(let E=0;E<4;E++){let L=E*Le/4+c*.92,P=1.14-.85*x,B=b(P*Nn(L),1.32+P*Ee(L));T.push(B),s(B,.23*v,E===f%4?fe:l,.046,p*1.91,!1),e(B,.13,l,p*1.6)}for(let E=0;E<4;E++){let L=T[E],P=T[(E+1)%4];w([L,P],E===f%4?fe:l,.034,1.55),i(L.clone().lerp(P,g),fe,.48,p)}S(-1.12,.71,0,0,l),S(1.12,-.71,0,0,l)}else if(o==="proof"){for(let T of O){let E=T>0?l:_e,L=T*(1.22-.65*x);for(let P=0;P<4;P++){let B=.49+P*.56,N=P<2?.78:1.88;w([b(L,B),b(L*.81,B),b(L*.81,N),b(L*.48,N),b(0,1.33)],E,.037,1.45),i(b(L,B),E,.36,p*1.47)}w([b(-.45,1.33),b(0,1.33+T*.46),b(.45,1.33)],fe,.048,1.7)}e(b(0,1.33),.16+.34*x,l,p*1.9)}else if(o==="spectrum"||o==="interleave"){let T=o==="interleave",E=T?10:15;C(1.04,.77,6,_e);for(let P=0;P<E;P++){let B=P/(E-1),N=(B-.5)*2.48,z=(P+f)%2,G=T?z?Ce:_e:P===7?fe:P%3?_e:tp,J=.17+(T?z?1.17:2.25:.42+1.76*(.58+.42*Ee(B*19+c*8))*(.32+.75*Ee(Math.PI*B)))*at(c,-.42+.119*B,-.19+.11*B)*(1-.68*x),lt=b(N,J);n(b(N,.12),lt,G,v*(T?.067:.043),p*1.37),w([b(N-.052,J+.09),b(N+.052,J+.09)],fe,.044,1.7),P%4===1&&i(lt,G,.78,p*.79)}let L=2.68*at(c,-.356,.024)-1.34;R(b(L,.12),b(L,2.65),fe,.041),t(52,P=>_(2.55*P-1.275,1.48+.47*Ee(P*Le*1.6-c*11),.58),_e,.024,p*1.2)}else if(o==="clamp"||o==="crab"){let T=1.21-.14*g-.88*x+.47*m;for(let E of O){let L=E===1?Sn:_e,P=T*E;S(P,.54,1.42*E,.94,L);let B=b(P,.23),N=b(P,2.34);R(B,N,L,.057);for(let z=0;z<3;z++){let G=.57+z*.69,Y=b(P-.26*E,G);w([b(P+.168*E,G-.19),Y,b(P+.168*E,G+.19),b(P+.168*E,G-.19)],L,.053,1.58),R(b(P-.28*E,G-.205),b(P-.28*E,G+.205),Ce,.037)}i(b(P,1.23),L,1.9,p*.55)}s(_(0,.14),v*T,Sn,.059,p*1.26,!0,0,Le,8)}else if(o==="fanout"||o==="cicada"){let T=b(0,2.62);for(let E=0;E<4;E++){let L=(E-1.5)*.74,P=E%2?Ce:Sn,B=1.84-.26*(E%2),N=.185+(.82+.23*Ee(20*c+E))*(1-x);w([T,b(0,2.16),b(L,2.16),b(L,B)],P,.043,1.05);let z=b(L,N);R(b(L,B),z,P,.046),w([b(L-.22,N-.21),b(L-.22,N+.21),b(L+.22,N),b(L-.22,N-.21)],fe,.029,1.6),e(z,.153,P,p*1.66),S(L,.58,L+.18,.91,P)}s(T,.14,fe,.046,p*1.6,!1,Math.PI/4,Le,4)}else if(o==="chop")for(let T of O){let E=T>0?Sn:_e,L=1.31-.25*g-.72*x,P=z=>_(L*Nn(Le*z+T*c*4),1.29+T*L*Ee(Le*z),.46);t(40,P,E,.04,p*1.7);let B=b(T*L,.4),N=b(-T*L,2.18);R(B,N,E,.072),e(N,.26,fe,p),M(T*1.09,1.26,T===1,E);for(let z=0;z<6;z++)e(P(z/6),.121,E,p*1.35)}else if(o==="buck"||o==="fish"){for(let T=0;T<3;T++){let E=1.16-.36*x,L=(2.39-T*.74)*(1-.83*x),P=T*Le/3+c*6,B=[Ce,Sn,su][T];t(80,z=>_(E*Nn(P+z*Le),L+Ee(z*12*Math.PI)*.129,E*Ee(P+z*Le)),B,.063,p*1.42);let N=_(E*Nn(P),L,E*Ee(P));e(N,.286,fe,p*1.63),w([N,y(E*Nn(P),E*Ee(P))],B,.039,1.13)}C(.94,.64,5,Ce)}else if(o==="shell"){for(let T=0;T<3;T++){let E=T*Le/3+c*4;t(54,L=>{let P=(.19+1.12*L)*(1-.7*x);return b(P*Nn(E+L*6),1.35+P*Ee(E+L*6))},T===1?_e:l,.058,p*1.72)}s(b(0,1.35),.29,fe,.056,p*1.72,!1,c,Le,4)}else if(o==="bridge"){let T=1.23+.24*g;w([y(-1.24,-.88),y(1.24,-.88),y(0,1.17),y(-1.24,-.88)],_e,.05,1.45,!0),I(y(0,1.17),fe,.094);for(let E of O){let L=E*(1.44-.24*g-1.04*x+.71*m),P=E<0?_e:16756811;S(E*.9,-.88,E*1.52,.03,P),R(_(L,.21,-.17),_(L,2.18,.24),P),M(L,2.47,E<0,P,.21,.149);for(let B=0;B<3;B++){let N=B*.081;t(38,z=>_(L*(1-z*.93),T+E*(.23*Ee(z*Le*1.58+c*14)+N)*(1-x),.48),P,.022,p*(B?.47:1.67))}i(_(L,T,.19),P,1.72,p*.62)}}else if(o==="sar"){C(1.16,.82,8,Ce);for(let T=0;T<4;T++){let E=(T-1.5)*.672,L=T%2===0,P=L?Ce:_e,B=at(c,-.35+T*.064,-.24+T*.064),N=2.63-.34*B-(L?1.96:.92)*x+.33*m,z=.12+.202*2**-T;for(let G of O)R(b(E-z,N+G*.101),b(E+z,N+G*.101),P,.064);w([b(E,N-.12),b(E,.087)],P,.021,.61),L?w([b(E,2.58),b(E,2.84)],fe,.066,B*1.6):w([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([G,Y])=>b(E+.083*G,2.71+.123*Y)),P,.034,B*1.32),I(y(E,.58),P,.086),i(b(E,N),P,.9,p*.56)}}else if(o==="pump"||o==="supply"){let T=o==="supply";for(let E of O){let L=E*(T?.9:1.09),P=E<0||T?Sn:Ce;S(L,-.64,0,.79,P);let B=T?.48+1.76*g:1.32+.67*E*Ee(c*17+f*3)*(1-x);for(let N of O)R(_(L-.31,B+.124*N,.23),_(L+.31,B+.124*N,.23),P);w([_(L,.06,.23),_(L,B-.13,.23)],P),M(L,B+.412,E<0||T,P);for(let N=0;N<4;N++){let z=(c*3+3+N/4)%1,G=z*(B-.14);n(_(L-.091,G,.23),_(L+.091,G,.23),P,.078,p*1.5)}i(_(L,B,.22),P,1.2,p*.73)}for(let E=0;E<3;E++){let L=(.29+E*.29)*(T?1:.31+x);s(_(0,.08+(T?g:1-x)*E*.74),L*v,Sn,.055,p*1.38,!0,c*4+E,5.36,32)}}else if(o==="switch"){C(1.06,.88,7,Sn);for(let T of O){let E=T*1.17,L=T<0?1.88:1,P=b(E,L),B=b(T*.17,L),N=(1-at(c,-.26+.08*T,-.035+.045*T))*1.07,z=b(E-T*Nn(N),L+Ee(N));w([y(E,.58),P],Sn,.043),w([B,b(T*.17,.34),b(T*.64,.34)],Ce),R(P,z,Sn,.083);for(let G of[P,B])s(G,.118,Ce,.046,p*1.42);e(z,.216,fe,p*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let T=o==="gate",E=o==="sync",L=_(0,1.35,.12),P=v*(1.06+.22*g-.46*x+.45*m);for(let B of O){let N=B<0?E?_e:tp:T?Zr:Ce,z=Math.PI*.5+B*(1-x)*(2.7+c*5.3)+f*Math.PI,G=(Y,J)=>L.clone().add(new k(Nn(Y)*P*J,Ee(Y)*P*J,.33));s(L,P*(B<0?1:.86),N,.033,p*1.22,!1,z,5.98);for(let Y=0;Y<16;Y++){let J=z+Le*Y/16;w([G(J,1),G(J,Y%4?1.09:1.19)],N,Y%4?.021:.06,1.64)}T?R(b(.29*B,.66),b(.29*B,2.09),Zr,.205):R(G(z,.08),G(z,1),N,.043),e(G(z,1),.219,N,1.55*p)}s(L,.24,fe,.05,p*1.61,!1,Math.PI/2,Le,4),i(L,l,2.62,p*.38)}else if(o==="edge"||o==="bug"){let T=o==="bug",E=T?Zr:Ce,L=T?.85-.78*x:-.82+.83*x;for(let P=-1;P<=1;P++){let B=(T?2.49:1.83)+.25*P,N=L+.185*P,z=[b(-1.56,.44+.16*P),b(N,.44+.16*P),b(N,B),b(1.55,B)];w(z,E,P?.043:.094,P?.67:1.24),P||w(z,fe,.019,1.7)}for(let P of O){let B=P*(1.32-g*.26-.88*x);w([_(B,-.02,.19),_(B,2.71,.19),_(B-P*.22,2.71,.19)],T?Ce:_e,.046,1.53),S(B,.19,1.55*P,.82,E),T&&R(b(B-P*.24,2.21),b(B,1.38*(1-x)+.29),Zr,.13)}for(let P=-6;P<=6;P++)w([y(P*.23,1),y(P*.23,P%3?.85:.66)],E,.044,1.48,!0);T&&w([b(-1.24,.89),b(-.54,.89),b(-.54,2.77),b(-.35,2.77),b(-.35,.89),b(.87,.89)],Zr,.045,1.25),e(b(L,T?.41:1.89),.34,fe,1.48*p)}else if(o==="jelly"){let T=1.43-.32*g-.84*x+.44*m;for(let E of O){let L=E*T;for(let P=0;P<3;P++)R(_(L,.16,.46*P-.39),_(L,2.64,.46*P-.39),_e,.05);M(L,2.94,E===1,_e,.13,.146),i(_(L,1.26,.42),_e,1.81,p*.59)}for(let E=0;E<(h.heavy?5:3);E++)t(22,L=>_((2*L-1)*T,.51+E*(h.heavy?.45:.76)+Ee(L*42+E+c*37)*.133*Ee(Math.PI*L),.38),E%2?fe:_e,.027,p*1.23)}else if(o==="ray"){for(let E=0;E<6;E++){let L=.09+(1-x)*(.46+E*.48),P=v*(.33+E*.231+.13*m);s(_(0,L),P,su,.063,p*1.05,!0,c*6+E*2,4.9,26);let B=c*6+E*2;e(_(Nn(B)*P/v,L,Ee(B)*P/v),.195,_e,1.5*p)}let T=[b(-1.5,2.63)];for(let E=1;E<=5;E++){let L=E*.53-1.52;T.push(b(L,T.at(-1).y/v-.13/v),b(L,(2.61-E*.47)*(1-x)+.05))}w(T,_e,.048,1.57),i(_(0,.32),su,2.98,p*.93)}else if(o==="dragon"){let T=h.heavy?5:3,E=1.36-.53*x+.32*m,L=(P,B)=>_(E*Nn(P),1.51+E*Ee(P),B);for(let P=0;P<T;P++){let B=Le*P/T+c*3.87,N=P===Math.floor((c+1)*16)%T?_e:11429119,z=(J,lt)=>_((E+lt)*Nn(B)-J*Ee(B),1.51+(E+lt)*Ee(B)+J*Nn(B),.41),G=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];w(G,N,.143,.37),w(G,fe,.034,1.5),s(z(.35,0),.093*v,N,.056,p*1.7),t(16,J=>L(B+.36+J*(Le/T-.62),.41),N,.051,p*1.6),i(z(.35,0),N,1.1,p);let Y=Le*(c*1.68+P/T);e(L(Y,.47),.178,_e,p*2)}}}}var he=(...n)=>new k(...n),se=Math.sin,Ne=Math.cos,us=2423551,Yn=16757557,fs=4521901,Fn=16773581;function O_(n){let e=new me,i=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let _=0;_<10240*4;_+=4)r.push(_,_+1,_+2,_+2,_+1,_+3);e.setIndex(r);for(let[_,y]of[["position",i],["color",s]])e.setAttribute(_,new ye(y,3).setUsage(Fo));let a=new ze({vertexColors:!0,blending:Hn,depthWrite:!1,transparent:!0,side:Ye,fog:!1});a.forceSinglePass=!0;let o=n.mesh(e,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let c=new Ot,l=[],h=0,f=0;function d(_,y,b,w){if(w<=.003||b<=0)return;let I=l[f++];I||(I=new Rs(new es({map:n.halo,transparent:!0,blending:Hn,depthWrite:!1,fog:!1})),n.scene.add(I),I.renderOrder=6,l.push(I)),I.position.copy(_),I.visible=!0,I.material.color.setHex(y),I.scale.set(b,b,1),I.material.opacity=w}function u(_,y,b,w,I,R=!1){if(I<=.001||h>=10240)return;let M=y.x-_.x,S=R?y.z-_.z:y.y-_.y+.252*(y.z-_.z),O=w*.5/Math.max(1e-5,Math.hypot(M,S));c.setHex(b).multiplyScalar(I);let C=-S*O,T=R?0:M*O,E=R?M*O:0;for(let L=0;L<4;L++){let P=h*12+L*3,B=L%2?1:-1,N=L<2?_:y;i[P]=N.x+C*B,i[P+1]=N.y+T*B,i[P+2]=N.z+E*B,s[P]=c.r,s[P+1]=c.g,s[P+2]=c.b}h++}function p(_,y,b,w,I,R=!1){let M=y(0);for(let S=1;S<=_;S++){let O=S/_,C=y(O);u(M,C,b,typeof w=="number"?w:w(O),I,R),M=C}}function x(_,y,b,w,I,R=!1,M=0,S=oe,O=56){I<=.001||p(O,C=>{let T=M+S*C;return he(_.x+y*Ne(T),_.y+(R?0:y*se(T)),_.z+(R?y*se(T):0))},b,w,I,R)}function g(_,y,b,w){for(let I=0;I<4;I++){let R=I*yt/4,M=(I%2?.37:I===2?.84:1)*y,S=he(Ne(R)*M,se(R)*M,0);u(_.clone().sub(S),_.clone().add(S),b,.024,w*(I%2?.7:1.25))}d(_,b,y*2.9,w)}function m(){h=f=0}function v(){for(let _=f;_<l.length;_++)l[_].visible=!1;e.setDrawRange(0,h*6);for(let _ of Object.values(e.attributes))_.clearUpdateRanges(),h&&_.addUpdateRange(0,h*12),_.needsUpdate=!0;return h}return{glow:d,line:u,path:p,ring:x,star:g,begin:m,finish:v}}function ip(n){let t=Qd(n),e=O_(n),i=np(e),{begin:s,finish:r,line:a,path:o,ring:c,star:l,glow:h}=e,f=new Ot,d=new Ot(n.battlefield.sun),u=n.sun,p=n.scene.children.find(C=>C.isHemisphereLight),x;function g(C,T,E,L,P,B=!1){if(P<.01)return;let N=(z,G)=>he(C.x+Ne(G)*T*z,C.y+(B?0:se(G)*T*z),C.z+(B?se(G)*T*z:0));c(C,T,E,.016,P*1.22,B),c(C,T*.66,E,.011,P*.95,B),c(C,T*1.04,E,.08,P*.19,B);for(let z=0;z<4;z++){c(C,T*.87,Fn,.03,P*1.72,B,z*yt/2-L,1.05,12);let G=z*yt*.5+L*.53;a(N(.69,G),N(.69,G+yt*.5),E,.016,P,B),a(N(.69,G+yt*.25),N(.69,G+yt*.75),E,.016,P,B),l(N(1,G),.074,E,P)}for(let z=0;z<32;z++){let G=oe*z/32+L;a(N(z%4?.92:.81,G),N(1.01,G),E,.024,P*1.61,B)}}function m(C,T,E,L,P,B){if(E<0||E>.48)return;let N=P?1.33:1,z=1-at(E,.016,.398),G=1-(1-E/.48)**3,Y=(.13+1.24*G)*N;B&&c(C,Y,T,.043*(1-G)+.008,z*1.7),P&&c(C,Y*.91,Fn,.016,z*.92,!1,E*8,2.13),c(he(C.x,.15,C.z),Y*1.21,T,.045,z*.89,!0),h(C,T,3.56*N,z*.41),l(C,N*.597,16774861,1-at(E,0,.185));for(let J=0;J<(P?41:26);J++){let lt=J*2.4+L,St=.51+.55*se(53*J)**2,At=Y*St*(.8+J%7*.155),Z=he(Ne(lt)*At,se(lt)*At,Ne(J*2)*.67),j=C.clone().add(Z);j.y-=E*E*2;let H=J%3?T:Fn;a(j,j.clone().addScaledVector(Z,-.25*(1-G)-.09),H,(.019+.047*(J%4)/3)*(1-G*.62),2.25*z),J%5===0&&h(j,H,.52,z)}if(B)for(let J=0;J<15;J++){let lt=oe*J/15+L,St=Ne(lt),At=se(lt),Z=lt+E*(J%3-1)*9,j=C.clone().add(he(St*Y*1.21,At*Y*.92-E*E*1.7,.31)),H=tt=>j.clone().add(he(Ne(Z+tt)*.134,se(Z+tt)*.19,0));a(H(0),H(2.3),Yn,.045,z*3),a(H(2.3),H(3.5),Fn,.019,z*2),a(H(3.5),H(0),Yn,.024,z*2)}}function v(C,T,E,L,P){let B=at(E.u,.012,E.rise*.78)*(1-at(E.u,E.rise,E.rise+.084));if(!(B<=0))for(let N=0;N<12;N++){let z=N*2.4+L*2.8,G=P*(.82+.45*Ne(N*7)),Y=J=>{let lt=(1-J)*.26+1-at(E.u,0,E.rise+.045),St=G*lt,At=z+J*.62;return he(C.x+Ne(At)*St,C.y+se(At)*St*.91,C.z+se(At+N)*St*.612)};o(9,Y,T,J=>.006+.019*J,B*1.16),N%3===0?l(Y(1),.088,Fn,B):h(Y(1),T,.36,B)}}function _(C,T,E){if(T.support||T.kind==="idle")return;let L=T.heavy?1.25:1,P=T.counter?-1:1,B={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[T.pic];for(let N of T.age){if(N<0||N>.413)continue;let z=1-at(N,.044,.403),G=at(N,0,.361),Y=he(C.x,.124,C.z-.48);for(let J=0;J<19;J++){let lt=J*2.4+1.5,St=.84+se(J*21)*.26,At=L*(.19+(1.12+.53*St)*G),Z=(T.pic==="ray"?1.12:.76)*St*4*G*(1-G),j=Y.clone().add(he(Ne(lt)*At-.32*P*G,Z,se(lt)*At*.72));if(T.pic==="bug"){let H=lt+E*6,tt=he(Ne(H)*.082,se(H)*.102,0);a(j.clone().sub(tt),j.clone().add(tt),J%2?B:15619105,.048,z*1.36)}else T.pic==="ray"?a(j,j.clone().add(he(Ne(lt)*.14,(1-2*G)*.24,0)),B,.021,z*2.14):T.pic==="dragon"?c(j,.083*(1-.3*G),J%2?7667711:B,.018,z*1.75,!1,lt+3*G,oe,4):h(j,B,.254,z*1.28);J%4===2&&l(j,.091,Fn,z)}if(T.pic==="jelly")for(let J of[-1,1])c(Y,.58+G*1.25,B,.034,z,!0,E+J*1.53,2.33,23)}}function y(C,T,E){if(E<.01)return;let L=C.clone().add(he(-.794,0,.14)),P=(B,N)=>he(L.x+B*.54+.14*(B*B+N*N),L.y+N,L.z+B*.79);for(let B=-2;B<=2;B++)for(let N=-2;N<=2;N++){let z=B*.45,G=.52*N+Math.abs(B)%2*.26;Math.hypot(z,G)>1.055||o(6,Y=>P(z+.3*Ne(Y*oe),G+.3*se(Y*oe)),us,.018,E*(.79+.29*se(T*6+B+2*N)))}o(60,B=>P(Ne(B*oe)*1.22,se(B*oe)*1.22),Fn,.027,E*1.42),h(L,us,3.62,E*.61)}function b(C,T,E){for(let L=0;L<3;L++)o(56,P=>{let B=P*4.28+L*2.094+T*5;return he(C.x+.913*Ne(B),.17+P*2.07,C.z+.97*se(B))},fs,P=>.028*se(P*yt),E*1.33);for(let L=0;L<14;L++){let P=(L*.731+T*.95)%1,B=2.4*L,N=he(C.x+Ne(B)*.91,.12+2.41*P,C.z+se(B)*.93);l(N,.121,fs,E*se(yt*P))}h(C,fs,3.28,E*.41)}function w(C,T,E,L,P){if(P<.005)return;let B=at(T.u,.01,T.contact-.082),N=C.pads;N.forEach((z,G)=>{let Y=P*at(B,G*.49/N.length,.31+G*.55/N.length),J=G*1.5+E*4,lt=G%2?Fn:L,St=.084+Y*.144+.019*se(J);if(!(Y<.01))if(h(z,L,St*5.17,Y*.89),T.pic==="dragon")c(z,St*1.56,lt,.026,Y*1.71,!1,J,oe,6),c(z,St*.97,us,.04,Y*1.84,!1,-J,oe,3);else if(T.pic==="jelly")c(z,St,us,.023,Y*1.44,!1,J,4.6,14),l(z,St*.84,Fn,Y*1.67);else if(T.pic==="ray"){let At=.18+.1*se(J);for(let Z of[-1,1]){let j=z.clone().add(he(-.11,Z*At*.31,0));a(j,j.clone().add(he(.22,0,0)),lt,.042,Y*1.95)}}else{let At=z.x-St,Z=z.y-St*.5,j=[he(At,Z,z.z),he(z.x,Z,z.z),he(z.x,Z+St,z.z),he(z.x+St,Z+St,z.z)];for(let H=0;H<3;H++)a(j[H],j[H+1],lt,.041,Y*1.9)}})}let I=5154303,R=10939135;function M(C,T,E,L,P){let B=he(C.x,.119,C.z-.2),N=E.mp/E.maxMp;if(L){let Y=L.after>L.before,J=at(T.u,0,T.contact+.15),lt=se(yt*J);if(lt<.01)return;let St=Y?1-J:J,At=.61+.63*St,Z=Y?5896428:I;h(B,Z,2.53,.48*lt);for(let j=0;j<8;j++){let H=oe*j/8+.46*St,tt=(ot,U=0,gt=0)=>he(B.x+ot*Ne(H+gt),B.y+U,B.z+ot*se(H+gt)),it=ot=>tt(At-.31*ot*(Y?-1:1),.025+(.08+.69*St)*(1-.78*ot),-.32*ot);c(B,At,Z,.046,1.05*lt,!0,H+.07,.64,11),a(tt(.69),tt(1.18),R,.029,.8*lt,!0);for(let ot of[.86,.94])a(tt(ot,0,-.094),tt(ot,0,.094),Yn,.057,lt,!0);o(8,it,Z,ot=>.04*(1-ot)+.011,1.3*lt);let dt=it(0);l(dt,.081*(1+.49*lt),j%2?R:Fn,lt),j%2===0&&h(dt,Z,.56,.53*lt)}return}for(let Y=0;Y<4;Y++){let J=yt*(Y*.5+.25),lt=St=>he(B.x+St*Ne(J),B.y,B.z+St*se(J));a(lt(.77),lt(.98),P,.034,.79,!0),c(lt(.97),.061,Yn,.035,.96,!0,J,oe,4)}let z=.21*yt,G=.58*yt;c(B,1.01,I,.09,.21,!0,z,G,28),N>0&&c(B,1.01,I,.065,1.04,!0,z,N*G,28);for(let Y=0;Y<=8;Y++){let J=z+G*Y/8,lt=St=>he(B.x+St*Ne(J),B.y,B.z+St*se(J));a(lt(.95),lt(Y%4?1.04:1.11),Y/8<=N?R:I,.024,.95,!0)}}let S={};function O(C,T,E,L){s();let P=Yr[C.pic],B=C.motion?1:0,N=t.update(C,T,E,Yr,L),{lu:z}=N,G=N[C.counter?C.source:C.actor]||z,Y=C.counter?Yr[C.tech]:ep[C.tech]??(C.kind==="digital"?Yn:C.support&&C.kind!=="guard"?fs:us),J=C.targets,lt={};for(let ot of Object.keys(S))delete S[ot];for(let[ot,U]of Object.entries(N)){let gt=U.center.clone(),rt=C.units.find(nt=>nt.id===ot)?.guard;gt.z+=.165,gt.x+=rt&&C.counter?-.77:0,lt[ot]=gt;let st=gt.clone().project(L);if(S[ot]={x:(st.x+1)*800,y:(1-st.y)*450},C.aimedIds?.includes(ot)){let nt=U.body;nt.getVertexPosition(nt.geometry.userData.crown,st).applyMatrix4(nt.matrixWorld).project(L),S[ot].crown={x:(st.x+1)*800,y:(1-st.y)*450}}}let St=lt[J[0]]??lt[C.focusId]??G.center,At=N[C.source]||N.enemy||N[C.focusId]||G,Z=C.charge*B,j=C.peak*B,H=C.heavy||C.sync,tt=n.bossLamp,it=n.battleLight;f.setHex(P),n.energy.value=Z,u.color.copy(d).lerp(f,.038+Z*.092),u.intensity=n.battlefield.key*(1-Z*.29),p.intensity=n.battlefield.fill*(1-.27*Z),tt.color.copy(f),tt.position.set(At.center.x,2.47,2.51),tt.intensity=C.foes.some(ot=>ot.life>0)?4.1+1.19*se(T*2)+Z*(C.counter?4:0):0,it.position.set(z.center.x+.51,2.71,2.76),it.color.setHex(16759914),it.intensity=5.74,n.tide&&(n.tide.tide.value.copy(f),n.tide.time.value=T,n.tide.charge.value=Z);for(let[ot,{core:U,halo:gt}]of n.crystals.entries()){let rt=.71+.36*se(T*3.35-ot*.96)+Z*.54;U.material.color.copy(f).multiplyScalar(1.4*rt),gt.material.color.copy(f),gt.material.opacity=rt*.52}n.hit.position.copy(C.u>=C.contact-.133?St:G.socket),n.hit.position.z+=.69,n.hit.color.setHex(Y),n.hit.intensity=5.2*Z+(H?14:9)*j;let dt=B?T:C.u;for(let ot of C.foes){let U=N[ot.id];if(!ot.life||!U)continue;let gt=U.center,rt=Yr[ot.pic];if(h(U.socket,rt,.44,.42+.13*se(T*4.6)),ot.stun||ot.gated)for(let st=0;st<3;st++){let nt=dt*4+oe*st/3;l(he(gt.x+.48*Ne(nt),gt.y+(ot.slot?.83:1.46)+.084*se(nt),gt.z+.45*se(nt)),.122,Yn,1.55)}if(C.kind==="idle"&&(C.aimedIds?C.aimedIds.includes(ot.id):ot.id===C.focusId)){let st=he(gt.x,.096,gt.z-.18),nt=ot.slot?1.02:1.56,It=C.aimedIds?.length>1?us:Yn;for(let ct=0;ct<4;ct++){let pt=dt*.46+ct*yt/2;c(st,nt,It,.057,1.18,!0,pt,1.22,18),c(st,nt*.92,Fn,.024,.88,!0,pt+.17,.83,12)}h(st,It,2.9,.35)}}for(let ot of C.units){let U=N[ot.id].center,gt=ot.id===C.actor;if((ot.guard||C.wall)&&y(U,dt,(ot.guard?.67:.27)*(B?1:.41)),C.kind!=="idle"){let nt=B&&C.mana?.find(It=>It.id===ot.id);nt&&M(U,C,ot,nt);continue}if(C.aimedIds?.includes(ot.id)){let nt=he(U.x,.105,U.z-.21);c(nt,.97,fs,.06,1.25,!0),h(nt,fs,2.35,.52)}if(!gt||!ot.hp)continue;let rt=he(U.x,.1,U.z-.21),st={lu:us,qi:Yn,captain:fs}[ot.id];for(let nt=0;nt<3;nt++)c(rt,.84,st,.048,.77,!0,nt*oe/3+dt*.76,1.86,22);c(rt,.75,st,.026,.62,!0),h(rt,st,1.96,.24),ot.maxMp&&M(U,C,ot,null,st);for(let nt=0;nt<C.boost;nt++){let It=oe*nt/C.boost+dt*3;l(he(U.x+.85*Ne(It),.59+.27*se(It),U.z+.75*se(It)),.136,Yn,1.39)}}if(C.kind!=="idle"){let ot=C.charge*(B?1:.36),U=(gt,rt,st)=>{let nt=gt.socket.clone();nt.z+=.12,B&&v(nt,rt,C,T,st),(C.kind!=="guard"||C.tech==="gate")&&(g(nt,st*(.112+.167*C.charge),rt,dt*2.67,ot*.78),h(nt,rt,st*1.36,ot*.82),l(nt,st*.139,Fn,ot))};if(C.counter?(w(At,{...C,pic:C.tech},dt,Y,ot),B&&v(At.socket,Y,C,T,C.heavy?1.26:.86)):U(G,Y,1),C.partner&&U(N[C.partner],C.partner==="qi"?Yn:C.partner==="captain"?fs:us,1),C.duet){let gt=G.center,rt=N[C.partner].center,st=(It,ct,pt)=>he(It.x+ct,.115,It.z+pt),nt=1.13*ot;for(let[It,ct]of[gt,rt].entries()){let pt=It?Yn:Y;c(st(ct,0,0),nt,pt,.054,ot*1.6,!0,dt*.85+It*.32,oe,8);for(let wt=0;wt<8;wt++){let Lt=wt*yt/4+dt*.85+It*.32;l(st(ct,nt*Ne(Lt),nt*se(Lt)),.09,Fn,ot)}}}if(C.tech==="chop")for(let gt of C.units)gt.hp&&b(N[gt.id].center,dt,at(C.u,C.last-.09,C.last+.04)*(1-at(C.u,C.last+.11,C.end)));for(let gt of J){let rt=lt[gt];if(!rt)continue;C.support&&C.kind!=="guard"&&b(rt,dt,ot);let st=C.foes.find(It=>It.id===gt),nt=!!st?.slot;B&&_(rt,C,T),C.age.forEach((It,ct)=>{let pt=C.sync&&ct===1?Yn:Y;if(ct===0||It>-.095){let wt=ct===C.age.length-1?1:1-at(It,.025,.114);i(rt,C.tech,It,pt,{...C,minor:nt,rear:st?.slot===2},ct,wt*(B?1:.44))}B&&!C.support&&m(rt,pt,It,ct*1.17,!nt&&(H||st?.stun),st?.stun)})}}x={kind:C.kind,tech:C.tech,actor:C.actor,targets:J,aimedIds:C.aimedIds,u:C.u,segments:r(),power:n.hit.intensity,impact:St.toArray(),protectedHit:!!C.protectedHit}}return{draw:O,label:C=>S[C||"enemy"],stats:()=>({...x,label:S[x.targets[0]],labels:S,actors:t.stats()})}}var op=2*Math.PI,Zs=op/8,{clamp:Xi,smoothstep:be,damp:ll,lerp:ap}=Te,Ys=n=>Math.atan2(Math.sin(n),Math.cos(n)),sp=n=>(n%8+8)%8,k_=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],z_=[[66,21],null,null,null,null,[45,21],[57,20],[62,22]],V_=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var Zn=(n,t,e)=>[[n,t,0,0],[1-e,e,0,0]],qi={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},ds={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function cp(n,t,e){if(n===ds.lu)return V_[t][e];let i=Math.min(t,8-t),s=t>0&&t<4,r=n.shoulders[i][i===0||i===4||s?e:1-e];return[s?112-r:r,48]}function G_(n,t){if(n===ds.lu)return k_[t];let e=n.eyes[Math.min(t,8-t)];if(!e)return null;let[i,s,r]=e;return t>0&&t<4?[111-i,111-s,r]:e}function H_(n,t,e){let{row:i,halfWidth:s}=e,r=e!==ds.lu,a=e===ds.captain,o=t*Zs,c=Math.abs(Math.sin(o)),l=t===2||t===6,h=[],f=(p,x)=>{let g=(m,v,_,y,b)=>b*Math.sqrt(Math.max(0,1-((p-m)/_)**2-((x-v)/y)**2));return r?.02+Math.max(g(0,.79,a?.253:.224,.23,.147),g(0,.51,.205-.05*c,.245,.13),g(0,.345,a?.24:.17,.22,.095)):.017+Math.max(g(0,.82,.192,.19,.141),g(0,.506,.174-.03*c,.245,.117),g(0,.321,.218-.04*c,.24,.107),g(-.142,.385,.078,.079,.104))},d=(p,x)=>{let g=Math.abs(p),m=t<5?-p:p;if(r){if(x>.64)return Zn(2,3,.55*be(g,.12,.235)*(1-be(x,.66,.85)));if(a&&x>.36&&g>.134&&x<.62){let v=.45*be(g,.134,.245)*be(x,.36,.48)*(1-be(x,.53,.62));return[[1,2,4,0],[(1-v)*(1-be(x,.54,.64)),(1-v)*be(x,.54,.64),v,0]]}return x>.54?Zn(1,2,be(x,.54,.64)):x>.38?Zn(0,1,be(x,.38,.54)):Zn(0,6+(p>0?1:0),a?.74*(1-be(x,.12,.38)):0)}if(x>.43&&x<.685&&m>.116){let v=be(m,.122,.243)*(1-be(x,.607,.68)),_=be(m,.205,.302);if(v>.001)return[[1,4,5,0],[1-v,v*(1-_),v*_,0]]}return x>.68?Zn(2,3,be(g,.116,.223)*(1-be(x,.69,.86))):x>.544?Zn(1,2,be(x,.591,.676)):x>.39?Zn(0,1,be(x,.4,.54)):Zn(0,6+(p>0?1:0),(1-be(x,.185,.395))*(.25+.75*be(g,.041,.127)))};h.push(hi(i,t,n,f,d,r?(p,x,g,m,v)=>{let _=(a?.132:.085)*(1-be(g,.25,.47));p.push(x,jh(g,v*m)+_*.32,v*m-g*.086+_)}:null)),e!==ds.qi&&(t===0||t===1||t===7||a&&l)&&h.push(hi(i+4,t,n,()=>.008,(p,x)=>Zn(0,6+(p>0?1:0),1-be(x,.18,.42)),(p,x,g,m,v)=>p.push(x,g-.092,-.198+m*v+.06*Math.abs(x))));for(let p=0;p<2;p++){let x=p?1:-1,g=t<4?p===0:p===1,m=r?i+1+p:g||l?1:2,v=l&&!g,_=r?t===0?.135:t===4?-.085:g?.166:-.126:v?-.142:g&&c>.6?.159:c>.6?.004:.085,y=cp(e,t,p)[0];h.push(hi(m,t,n,(w,I)=>.022+.012*be(I,.37,.56),(w,I)=>Zn(qi.arm+p,qi.hand+p,1-be(I,.433,.555)),(w,I,R,M,S)=>{v&&!r&&(I=(2*y-112)/96-I),w.push(I,R+.016+_*.28,_+M*S-R*.086)}));let b=(w,I,R)=>r?ap(Xi((w-I)/(R-I),0,1),be(w,I,R),.24):be(w,I,R);h.push(hi(i+(r&&p===1?5:3),t,n,(w,I)=>.034+.018*be(I,.08,.237),(w,I)=>I>.203?Zn(qi.knee+p,0,b(I,.203,.395)):Zn(qi.boot+p,qi.knee+p,b(I,r?.071:.112,r?.203:.211)),(w,I,R,M,S)=>w.push(I+x*Math.cos(o)*s,R,-x*Math.sin(o)*.065-.014+M*S)))}let u=Br(h);for(let p of h)p.dispose();return u.computeBoundingSphere(),u.boundingSphere.radius+=.34,u.computeBoundingBox(),u}function W_(n,t,e,i){let s=new cn({map:n.map});return s.onBeforeCompile=r=>{Xo(r),Object.assign(r.uniforms,{eyeInfo:t,walkLight:e,hairpin:i}),r.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;uniform vec2 hairpin;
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
      #include <opaque_fragment>`)},s}function X_(n){let t=new ze({map:n.map,depthWrite:!1,depthFunc:Rr});return t.onBeforeCompile=e=>{Xo(e),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function rp(n,t,e,i){let s=Ze[n].tiles.find(o=>t>=o.l&&t<=o.r&&e>=o.n&&e<=o.b);if(!s)return i;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=Xi(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return ap(s.h,s.end,(a+.5)/r)+.02}function lp(n){let t=Wi(n.traveller),e=Wi(n.companions),i=new Map;function s(o,c){i.has(o)||i.set(o,[]);let l=i.get(o);return l[c]??=H_(o===ds.lu?t:e,c,o)}let r=Object.values(ds).flatMap(o=>[2,0,4,6,1,3,5,7].map(c=>[o,c])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(c,l){let h=ds[l],f=h.height,d=l==="lu"?t:e,u={value:new Qt},p={value:0},x={value:new Pt},g=new pi(s(h,2),W_(d,u,p,x)),m=new pi(g.geometry,X_(d));g.name=l+"-volume",g.renderOrder=2,m.renderOrder=1,g.castShadow=g.receiveShadow=!0;let v=Array.from({length:16},()=>new an);for(let J of v)g.add(J);let _=new Ui(v);g.bind(_),m.bind(_,g.bindMatrix),c.track.push(_),g.frustumCulled=m.frustumCulled=!1,c.scene.add(g,m);let y=[0,1].map(()=>c.contact(0,0,0,.53,.37,.95)),b=c.contact(0,0,0,1.76,.9,.93),w=0,I=0,R=0,M=0,S=0,O=0,C=0,T=1/0,E=0,L=-1,P=1.38,B=[{},{}],N=new k,z=(J,lt,St,At,Z,j,H,tt=0,it=0,dt=0)=>{let ot=v[J];ot.rotation.set(Z,j,H,"YXZ"),ot.position.set(lt+tt,St+it,At+dt).sub(N.set(lt,St,At).applyQuaternion(ot.quaternion))};function G(J,lt,St,At,Z,j){let H=Ue(J.x),tt=Fe(J.y),it=mn(c.key,H,tt),dt=Number.isFinite(J.heading)?J.heading:J.dir===3?(J.flip?-2:2)*Zs:J.dir===6?Math.PI:0,ot=Math.hypot(H-T,tt-E),U=J.slot||0,gt=j||At>.4||ot>1.2||L!==U;gt&&(w=dt,I=Math.round(Ys(w-lt)/Zs),C=((J.gait||0)+h.offset)%1,P=jr(c.key,H,tt,Math.cos(dt),J.runMix||0),S=O=R=M=0,L=U);let rt=U?!gt&&ot>1e-5:J.walk;if(U){if(rt){let Gt=Math.atan2(H-T,tt-E);dt+=Xi(Ys(Gt-dt),-.56,.56),P=jr(c.key,T,E,(tt-E)/ot,J.runMix||0),C=(C+ot/P)%1}}else{P=J.cycleLength??1.38+.5*(J.runMix||0);let Gt=J.gait??J.distance/1.38;Number.isFinite(Gt)&&(C=Gt%1)}T=H,E=tt;let st=Ys(dt-w),nt=Xi(st,-At*16.9,At*16.9);w=Ys(w+nt);let It=Ys(w-lt-I*Zs);Math.abs(It)>.454&&(I+=Math.sign(It));let ct=sp(I);I=ct;let pt=Ys(w-lt-ct*Zs);g.geometry=m.geometry=s(h,ct),S=ll(S,Xi(nt/Math.max(1e-4,At*13),-1,1),14,At),R=ll(R,rt?1:0,rt?22:19,At),M=ll(M,rt&&J.runMix||0,16,At),R<.002&&(R=0);let wt=C*op,Lt=Math.sin(wt),F=Math.cos(wt),A=Z?St+h.offset*3:0,W=Math.sin(A*2.73+.49*Math.sin(A*1.3));p.value=A;let K=G_(h,ct),ht=Z&&K?1-be(Math.abs((A+1.4)%4.3-2.95),.043,.084):0,$=l==="lu"&&z_[ct];$?x.value.set(112*ct+$[0],$[1]):x.value.x=0,K?u.value.set(112*ct+K[0],112*ct+K[1],K[2]+112*h.row,ht):u.value.set(0,0,0,0);let Dt=Xi(pt,-.43,.43)*.32,ft=lt+Dt;g.position.set(H,it+.006,tt),g.rotation.y=ft,g.scale.setScalar(f),m.position.copy(g.position),m.rotation.copy(g.rotation),m.scale.copy(g.scale);let bt=Math.sin(w-ft),Ct=Math.cos(w-ft),mt=Math.abs(S),Et=.005*W*(1-.73*R),Vt=(Lt*Lt*(.027+.026*M)-.01)*R-.009*mt,Ft=.021*Lt*R+.025*S,Tt=(.023+.088*M)*R,Ht=.012*R*Lt;z(0,0,.39,0,0,.098*F*R,-Ft,Ht*Ct,Vt,-Ht*bt),z(1,0,.4,0,Tt*Ct,-.13*F*R,-Tt*bt+Ft,Ht*Ct,Vt+Et,-Ht*bt);let V=Xi(Ys(dt-w)+pt*.4,-.29,.29),_t=bt*Tt*.32+Ht*Ct,Mt=Vt+Et,Nt=Ct*Tt*.32-Ht*bt,xt=(Z?.021*Math.sin(3.03*A):0)+R*.032*Math.sin(2*wt-.64)+(J.speaker===l?.056*Math.sin(A*7.5):0);z(2,0,.63,0,xt,V,-.32*Ft,_t,Mt,Nt),z(3,0,.65,0,xt,V*.72,-.59*Ft+.017*W,_t,Mt+.01*Lt*R,Nt);let ut=ct<5?1:-1;O=ll(O,R*(.18+.148*M+.06*Math.sin(2*wt-.88))+.067*W+.132*S*ut,10,At);for(let Gt=0;Gt<2;Gt++){let jt=O*(Gt?.97:.65);z(4+Gt,-ut*.088,.596,0,.03*W,-.27*S,-ut*jt,_t*.64,Mt+jt*.03,Nt*.74-.037*R)}for(let Gt=0;Gt<2;Gt++){let jt=Gt?1:-1,en=jt*F*R,Ve=jt*Math.sin(wt-.84)*R,yi=ct>=3&&ct<=5?.165*R:ct===2||ct===6?.072*R:0;z(6+Gt,0,.39,0,(.119*R+.081*Ve)*Ct,.1*S,-jt*(.036+.023*W+.05*R)-bt*(.21*R+.095*Ve),Ht*Ct,Vt+yi*.55,-Ht*bt+yi);let[Jn,bi]=cp(h,ct,Gt),Mi=(Jn-56)/96,Si=(104-bi)/96,$n=(ct<4?Gt===0:Gt===1)?.119:0,ui=((l==="captain"?.42:.53)+.24*M)*en+.027*M,jn=ui+.073*R+.075*M,wi=_t*.51,Kn=Vt+Et+.011*Ve,ps=Nt*.52,ms=Ct*(ct%2?.33:.52);z(qi.arm+Gt,Mi,Si,$n,-ui*ms,0,ui*bt+.04*jt*Ct,wi,Kn,ps),z(qi.hand+Gt,Mi,Si,$n,-jn*ms,0,jn*bt+.054*jt*Ct,wi,Kn+.02*M,ps)}let kt=P,qt=.5-.12*(J.runMix||0);for(let Gt=0;Gt<2;Gt++){let jt=Gt?1:-1,en=(C+Gt*.5)%1,Ve=Xi((en-qt)/(1-qt),0,1),yi=R*kt*(en<qt?qt*.5-en:-qt*.5*Math.cos(Math.PI*Ve)),Jn=(.112+.079*M)*R*Math.sin(Math.PI*Ve),bi=jt*Math.cos(ct*Zs)*h.halfWidth,Mi=-jt*Math.sin(ct*Zs)*.065,Si=H+Math.sin(w)*yi+f*(bi*Math.cos(ft)+Mi*Math.sin(ft)),$n=tt+Math.cos(w)*yi+f*(-bi*Math.sin(ft)+Mi*Math.cos(ft)),ui=rp(c.key,Si,$n,it),jn=Jn+.024*mt*(jt*S>0?1:0),wi=(ui-it+jn)/f,Kn=yi/f,ps=R*(.19*Math.sin(2*Math.PI*Ve)+.093*Math.sin(Math.PI*Ve));z(qi.boot+Gt,bi,.056,Mi,ps*Ct,0,-ps*bt,bt*Kn,wi,Ct*Kn);let ms=.391+Vt-wi,Jr=Math.max(.12,Math.hypot(ms,Kn)),hl=Math.sqrt(Math.max(0,.21**2-(Jr*.5)**2)),Yo=Math.min(l==="lu"?.128:.105,hl)*(.09+.91*R),Zo=Kn*.5+ms*Yo/Jr;z(qi.knee+Gt,0,.203,0,0,0,0,Zo*bt,(wi+Vt)*.5+Kn*Yo/Jr,Zo*Ct);let D=y[Gt];D.position.set(Si,ui+.013,$n),D.material.opacity=Xi(1.06-3.35*jn,.21,.98),D.scale.set(.52+.29*Math.abs(bt),.41+.13*Math.abs(Ct),1),Object.assign(B[Gt],{x:Si,z:$n,floor:ui,lift:jn,planted:en<qt})}b.position.set(H,rp(c.key,H,tt,it)+.008,tt+.034),b.material.opacity=.85-.13*R*Math.abs(Lt)}function Y(J,lt){g.visible=b.visible=J,m.visible=J&&lt;for(let St of y)St.visible=J}return{update:G,display:Y,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:sp(I),yaw:w,phase:C,weight:R,sprint:M,turn:S,feet:B,blink:u.value.w,cycle:P,stride:v.slice(14).map(J=>J.position.toArray()),bones:v.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var q_={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var vi=(...n)=>new k(...n),hp=Te.clamp;function Y_(n){let e=new me,i=new Float32Array(380*3);for(let r=0;r<380;r++)i[r*3]=n.r()*30-15,i[r*3+1]=n.r()*10-1,i[r*3+2]=n.r()*31-21;e.setAttribute("position",new ye(i,3));let s=new Ps(e,new ns({color:n.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Hn,map:n.halo,depthWrite:!1}));n.scene.add(s),n.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function Z_(n,t,e){let i=new Qc({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=ec;let s=e.quality!==!1,r=$h(i,s),a=new Ge(30,16/9,.3,120),o=new Co,c=lp(t),l=Hd(t),h=new Map,f=vi(),d=vi(),u=null,p=new Map,x,g=18,m=!0,v=0,_=0,y=vi(),b=vi(),w=vi(),I=0,R=0,M=0;function S(){u&&u.dispose();for(let H of h.values())H.dispose();h.clear(),u=null}function O(H,tt){let it=tt?"arena/"+tt:H,dt=h.get(it);if(h.delete(it),u&&h.set(u.id,u),h.size>2){let wt=h.keys().next().value;h.get(wt).dispose(),h.delete(wt)}if(m=!0,_=M=0,dt){u=dt,p=u.actors,x=u.sun;return}p=new Map;let ot=new Cs;u=new nl(ot,t,H),u.id=it,u.pic=tt,u.battlefield=Dd[tt],u.reflect=s&&i.extensions.has("EXT_color_buffer_float");let[U,gt,rt,st,nt,It]=q_[H];ot.background=new Ot(U),ot.fog=new As(U,H==="arena"?18.6:20.9,H==="arena"?34:H==="quay"?46:49),ot.add(new Eo(gt,rt,It)),x=new Cr(st,nt),x.castShadow=!0;let ct=x.shadow;Object.assign(ct.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),ct.camera.updateProjectionMatrix(),ct.bias=-3e-4,ct.normalBias=.024,ct.mapSize.setScalar(s?2048:1024),ot.add(x,x.target),u.sun=x,u.actors=p,u.residents=l(u);let pt=new Cr(H==="quay"?16774862:8964863,.49);pt.position.set(1,2,6),ot.add(pt),Cd(u,x,d),kd[H](u),Id(u),Bd(u),Y_(u),u.finish(),H!=="arena"&&(u.reveal=new k,u.partner=new k,u.frame={value:0},u.flares=u.scene.children.filter(wt=>wt.isSprite),u.sunTime={value:0},u.baseLevel={value:0},u.gallery={value:12}),u.reveal&&u.scene.traverse(wt=>{if(!wt.isMesh||wt.material.isShaderMaterial||wt.material.transparent)return;let Lt=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(wt.name);Lt&&(wt.material.customProgramCacheKey=()=>wt.name+"-patina"),wt.material.onBeforeCompile=F=>{F.uniforms.partner={value:u.partner},F.uniforms.frame=u.frame,F.uniforms.traveller={value:u.reveal},F.uniforms.sunTime=u.sunTime,F.uniforms.baseLevel=u.baseLevel,F.uniforms.gallery=u.gallery,F.vertexShader=`varying vec3 sight, townPos;
`+F.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;
          vec4 objectPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            objectPos=instanceMatrix*objectPos;
          #endif
          townPos=(modelMatrix*objectPos).xyz;`),F.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel,gallery; varying vec3 sight,townPos;
`+F.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
          }`),Lt&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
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
            #include <opaque_fragment>`))}}),u.battlefield&&(u.sunTime=u.clock,Fd(u)),Rd(u),m=!0}function C(H,tt,it,dt,ot){(!u||u.key!==H||u.pic!==ot?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(S(),s=e.quality!==!1,r.dispose(),r=$h(i,s)),O(H,ot?.pic));let U=H==="arena",gt=e.motion?1:0,rt=Ue(tt.x),st=Fe(tt.y),nt=mn(H,rt,st),It=["clock","customs","lab"].includes(H),ct=H==="quay"&&st>-7?Math.min(1,(st+7)*.24):0,pt=U?qd(ot,it,u.battlefield):null,wt=U?vi(pt.x,pt.y,0):vi(rt*.91,nt+.62,st-1.27-ct*.93);if(!U){let ht=tt.partnerPoint,$=!!ht&&!!gt;if($){let Dt=Ue(ht.x),ft=Fe(ht.y);b.set(Dt,mn(H,Dt,ft)+.79,ft);let bt=rt-Dt,Ct=st-ft;R=-.142+hp((rt+Dt)*.5*.019,-.1,.18);let mt=Math.atan2(bt,Ct)-R,Et=Math.atan2(Math.sin(mt)*Math.sign(Math.cos(mt)),Math.abs(Math.cos(mt))),Vt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(bt,Ct))));I=-Math.sign(Et||1)*Math.max(0,Vt-Math.abs(Et));let Ft=R+I,Tt=Math.cos(Ft),Ht=Math.sin(Ft);y.set((Dt+rt)*.5-.96*Tt+1.44*Ht,(nt+mn(H,Dt,ft))*.5+.67,(ft+st)*.5+.96*Ht+1.44*Tt)}_+=(Number($)-_)*(1-Math.exp(-($?5.8:7.2)*dt)),_<.001&&(_=0),M=gt?Te.damp(M,_,7.5,dt):0,!_&&M<.001&&(M=0),wt.lerp(y,_)}d.lerp(wt,U||m||!gt?1:1-Math.exp(-(_?13:7.8)*dt));let Lt=U?pt.distance:It?16.3:18.7+ct*2.36+Math.min(1.05,Math.max(0,nt)*.31),F=Te.lerp(Lt,11.18,_),A=Te.lerp(U?pt.angle:It?36.5:H==="pass"?36:34.4-ct*4.3,24.5,_)*xd,W=-.142+hp(d.x*.019,-.1,.18)*gt;v=U?pt.yaw:Te.lerp(W,R+I,M),a.position.set(Math.sin(v)*Math.cos(A)*F,Math.sin(A)*F,Math.cos(v)*Math.cos(A)*F).add(d),a.lookAt(d),pt&&a.rotateZ(pt.roll),a.updateMatrixWorld(!0),m=!1,g=U?F-pt.focus:-vi(Ue(tt.x),.74+mn(H,Ue(tt.x),Fe(tt.y)),Fe(tt.y)).applyMatrix4(a.matrixWorldInverse).z,u.reveal&&(u.reveal.set(rt,nt+.83,st).applyMatrix4(a.matrixWorldInverse),u.partner.copy(_?b:vi(rt,nt+.83,st)).applyMatrix4(a.matrixWorldInverse),u.frame.value=_,u.baseLevel.value=nt,u.sunTime.value=it,u.gallery.value=H==="quay"?Te.lerp(10,3.158,Te.smoothstep(-st,5.25,8.08)):128)}function T(H,tt,it=0){let dt=vi(Ue(H),it+mn(u?.key,Ue(H),Fe(tt)),Fe(tt)).project(a);return dt.z>1?{x:800+(Ue(H)-d.x)*55,y:1480}:{x:800+dt.x*800,y:450-dt.y*450}}function E(H,tt){o.setFromCamera({x:H/800-1,y:1-tt/450},a);let{origin:it,direction:dt}=o.ray,ot=1/0;for(let U of Ze[u.key]?.tiles||[]){let gt=(U.end-U.h)/(U.b-U.n),rt=(U.h-it.y+(it.z-U.n)*gt)/(dt.y-dt.z*gt);if(rt<=0||rt>=ot)continue;let st=it.x+dt.x*rt,nt=it.z+dt.z*rt;st>=U.l&&st<=U.r&&nt>=U.n&&nt<=U.b&&(ot=rt)}return Number.isFinite(ot)||(ot=(d.y-.62-it.y)/dt.y),o.ray.at(ot,f),{x:f.x*90+800,y:f.z*49+530}}function L(H,tt){u.duel??=ip(u),u.duel.draw(H,tt,v,a)}function P(H,tt,it,dt,ot){let U=u.team[H]??=c(u,H);U.display(!0,!tt.slot),U.update(tt,v,it,dt,e.motion,ot)}let B=[],N=[],z=[],G=(H,tt,it)=>!z[H]||un(u.key,z[H].x,z[H].z,tt,it);function Y(H,tt,it,dt,ot,U){let gt=Math.cos(dt),st=.86*(H?1:-1)*Te.smoothstep(Math.abs(gt),.77,1)*Te.clamp(U,0,1),nt=wt=>un(u.key,tt,it,tt+wt,it)&&G(H,tt+wt,it)&&un(u.key,tt+wt,it,tt+wt,it+gt*Math.abs(wt)*1.55);for(;Math.abs(st)>.08&&!nt(st);)st*=.65;Math.abs(st)<=.08&&(st=0);let It=N[H]??st,ct=ot*.68,pt=It+Te.clamp(st-It,-ct,ct);return pt&&!G(H,tt+pt,it)&&(pt=G(H,tt+It,it)?It:0),pt&&!un(u.key,tt,it,tt+pt,it)&&(pt=0),N[H]=pt,tt+pt}function J(H,tt,it,dt,ot){let U=(pt,wt,Lt)=>Math.hypot(pt-Lt.x,wt-Lt.z),gt=ot.reduce((pt,wt)=>U(tt,it,pt)<U(tt,it,wt)?pt:wt),rt=U(tt,it,gt),st=1.22;if(rt>=st)return B[H]=null,{x:tt,z:it};if(!B[H]){let pt=gt.heading,wt=Math.sin(dt)-(pt==null?0:Math.sin(pt)),Lt=Math.cos(dt)-(pt==null?0:Math.cos(pt)),F=.8/Math.max(.01,Math.hypot(wt,Lt)),A=Lt*F,W=-wt*F,K=$=>un(u.key,tt,it,tt+A*$,it+W*$)?U(tt+A*$,it+W*$,gt):-1,ht=K(-1)>K(1)?-1:1;B[H]={dx:A*ht,dz:W*ht}}let{dx:nt,dz:It}=B[H],ct=.5+.5*Math.cos(yt*rt/st);for(let pt=0;pt<5;pt++,ct*=.6){let wt=tt+ct*nt,Lt=it+ct*It;if(un(u.key,tt,it,wt,Lt)&&G(H,wt,Lt)&&U(wt,Lt,gt)>rt)return{x:wt,z:Lt}}return{x:tt,z:it}}let lt=[],St=0;function At(H,tt,it,dt,ot){let U=H.followers||[];if(!U.length){lt=[],St=0;return}let gt=Ue(H.x),rt=Fe(H.y),st=lt[0],nt=st?Math.hypot(gt-st.x,rt-st.z):1/0,It=1.34;if(ot||nt>.8||dt>.4||St!==U.length){B.length=N.length=z.length=0,St=U.length,ot=!0,lt=[{x:gt,z:rt,d:0}];let wt=H.heading||0;for(let Lt of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let F=wt+Lt,A=It*U.length+.01,W=gt-Math.sin(F)*A,K=rt-Math.cos(F)*A;if(un(u.key,gt,rt,W,K)){lt.push({x:W,z:K,d:A});break}}}else if(nt>1e-4){lt.unshift({x:gt,z:rt,d:0}),st.d=nt;let wt=0;for(let Lt=1;Lt<lt.length;Lt++)if(wt+=lt[Lt].d,wt>3.5){lt.length=Lt+1;break}}if(H.partnerPoint)return;let ct=[{x:gt,z:rt,heading:H.heading},...tt.filter(wt=>wt.actor).map(wt=>({x:Ue(wt.x),z:Fe(wt.y)}))],pt=rt;U.forEach((wt,Lt)=>{let F=It*(Lt+1);for(let A=1;A<lt.length;A++){let W=lt[A],K=lt[A-1];if(W.d<F){F-=W.d;continue}let ht=K.x+(W.x-K.x)*F/W.d,$=K.z+(W.z-K.z)*F/W.d,Dt=Math.atan2(K.x-W.x,K.z-W.z),ft=Y(Lt,ht,$,Dt,nt,Math.abs(pt-$)/It);pt=$;let bt=J(Lt,ft,$,Dt,ct);bt.heading=Dt,z[Lt]=bt,ct.push(bt),P(wt,{...H,...Yi(bt.x,bt.z),slot:Lt+1,heading:Dt},it,dt,ot);return}})}function Z(H,tt,it,dt,ot){u.residents.hide();for(let U of tt){let gt=Ue(U.x),rt=Fe(U.y),st=mn(u.key,gt,rt);U.actor&&u.residents.draw(U,H,v,it,dt,e.motion)||U.actor&&(p.has(U.id)||p.set(U.id,Kd(u,U.actor)),p.get(U.id).show(e.motion?it:0,v,{x:gt,y:st,z:rt,h:U.height/90,flip:U.actor==="bug"&&U.x>H.x+30}))}u.team??={};for(let U of Object.values(u.team))U.display(!1);P(H.leader||"lu",H,it,dt,ot),At(H,tt,it,dt,ot)}function j(H,tt,it,dt,ot,U=null){let gt=u;C(H,tt,dt,ot,U);for(let rt of p.values())rt.body.visible=rt.shadow.visible=!1;for(let rt of u.effects)rt(dt,tt,U,ot);if(_>.001&&u.flares)for(let rt of u.flares)w.copy(rt.position).applyMatrix4(a.matrixWorldInverse),Math.min(w.distanceTo(u.reveal),w.distanceTo(u.partner))>.62&&w.z>Math.min(u.partner.z,u.reveal.z)+.59&&(rt.material.opacity*=1-_*.97);U?L(U,dt):Z(tt,it,dt,ot,gt!==u),r.render(u.scene,a,g,e.dof===!1?0:1,u.sun,H,dt,u.battlefield?.haze)}return{paint:j,project:T,unproject:E,impactLabel:H=>u?.duel?.label(H),snapshot:H=>{u&&(r.present(),H.drawImage(n,0,0,H.canvas.width,H.canvas.height))},stats:()=>({combat:u?.duel?.stats(),field:u?.battlefield?.map,hero:u?.team?.lu?.stats(),people:{...u?.residents.stats(),...Object.fromEntries(Object.entries(u?.team||{}).filter(([H])=>H!=="lu").map(([H,tt])=>["party-"+H,tt.stats()]))},zoom:_,cache:[...h.keys()],map:u?.key,encounters:[...p.values()].filter(H=>H.body.visible).map(H=>H.stats()),meshes:u?.scene.children.length,geometries:i.info.memory.geometries,reflection:u?.scene.children.some(H=>H.isReflector),shadow:x?.shadow.map?.width,focus:g,eye:a.position.toArray()})}}return gp(J_);})();
