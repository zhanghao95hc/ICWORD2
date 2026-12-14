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
var HD=(()=>{var il=Object.defineProperty;var Jd=Object.getOwnPropertyDescriptor;var $d=Object.getOwnPropertyNames;var jd=Object.prototype.hasOwnProperty;var Kd=(n,t)=>{for(var e in t)il(n,e,{get:t[e],enumerable:!0})},Qd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of $d(t))!jd.call(n,s)&&s!==e&&il(n,s,{get:()=>t[s],enumerable:!(i=Jd(t,s))||i.enumerable});return n};var tp=n=>Qd(il({},"__esModule",{value:!0}),n);var U_={};Kd(U_,{X:()=>Le,Z:()=>Ue,choreography:()=>Rd,clear:()=>un,create:()=>D_,ground:()=>xn,maps:()=>Ze,route:()=>eu,sampleDuel:()=>Id,screen:()=>Hi,setBridge:()=>$h,snap:()=>tu,strideLength:()=>zr,textures:()=>cd,walkable:()=>Gs});var Le=n=>(n-800)/90,Ue=n=>(n-530)/49,Hi=(n,t)=>({x:n*90+800,y:t*49+530}),oe=(n,t,e,i,s=0,r="stone",a=s)=>({l:n,n:t,r:e,b:i,h:s,mat:r,end:a}),nn=(n,t,e,i,s,r=0,a="brick")=>oe(n,t,e,i,s,a,r),Yh=n=>({tiles:[oe(-6,-6,6,3,0,n?"walnut":"indigo"),nn(-1.65,3,1.65,5,0,-.9,"wood"),oe(-4,5,4,8,-.9,"wood")],blocks:[...n?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]],[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),Ze={quay:{tiles:[oe(-13,-3,13,5,0,"stone"),oe(-2,5,2,10.6,0,"wood"),oe(2,7.4,7.6,10.6,0,"wood"),oe(-7.6,7.4,-2,10.6,0,"wood"),oe(-6.1,5,-3.85,7.4,0,"wood"),oe(3.85,5,6.1,7.4,0,"wood"),oe(-13,-5,-9,-3),oe(9,-5,13,-3),nn(-2.22,-8,2.22,-3,2.4),nn(-12.7,-8,-9.25,-5,2.4),nn(9.25,-8,12.7,-5,2.4),oe(-13,-14,13,-8,2.4,"cobble"),nn(-5.6,-17,-2.35,-14,3.9,2.4),oe(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[oe(-9.27,-4,9.27,4,0,"walnut"),nn(-1.3,4,1.3,6.75,0,-1.4,"wood"),oe(-9,6.75,8.75,11,-1.4,"walnut"),nn(-4.55,4,-2.38,6.75,0,-1.4,"wood")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[oe(-10,-3.38,10,3.38,0,"slate"),nn(-10,3.38,-7.9,6.1,0,-1.5,"brass"),nn(7.9,3.38,10,6.1,0,-1.5,"brass"),oe(-10,6.1,10,9.4,-1.5,"wood"),oe(-1.55,3.38,1.55,6.1,0,"slate",-1.5),oe(-2,9.4,2,11.5,-1.5,"indigo")],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[oe(-12,-2,-5,8,0,"moss"),oe(5,-2,12,8,0,"moss"),oe(-5,4.55,5,7.22,0,"wood"),oe(-1.82,1.04,1.82,4.55,0,"indigo"),nn(-10.8,-6,-7.5,-2,2.1,0,"moss"),nn(6.72,-6,9.93,-2,2.1,0,"moss"),oe(-12,-11,-4,-6,2.1,"moss"),oe(4,-11.5,12,-6,2.1,"moss"),oe(-4,-9.59,4,-6.44,2.1,"wood"),nn(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),oe(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[oe(-9.7,0,9.7,8,0,"slate"),nn(-2.95,-4,2.95,0,1.8,0),oe(-8,-8,8,-4,1.8,"slate"),nn(-5.96,-11,-3,-8,3.4,1.8),nn(3,-11,5.96,-8,3.4,1.8),oe(-7.2,-15.6,7.2,-11,3.4,"slate"),nn(-1.59,-11,1.59,-8,3.4,1.8,"indigo")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},clock:Yh(!0),customs:Yh(!1)},Zh=Ze.pass.tiles,Jh=Zh.concat([{...oe(12,2.63,15.6,4.83,0,"indigo"),moving:!0},{...oe(15.6,1.95,18.3,5.36,0,"moss"),moving:!0}]);Ze.pass.tiles=Jh;function $h(n){let t=n?Jh:Zh;Ze.pass.tiles!==t&&(Ze.pass.tiles=t,Oo.delete("pass"))}var jh=({l:n,n:t,r:e,b:i},s,r)=>s>=n-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=i+1e-7,ko=(n,t)=>n.h+(n.end-n.h)*(t-n.n)/(n.b-n.n);function zr(n,t,e,i,s){let r=1.38+.5*s,a=r;for(let o of Ze[n].tiles){if(o.h===o.end||t<o.l||t>o.r)continue;let c=Math.max(0,1-Math.max(0,o.n-e,e-o.b)/.67),l=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,l*2*(1+s)/Math.max(.01,Math.abs(i)));a=Math.min(a,r+(h-r)*c*c*(3-2*c))}return a}function xn(n,t,e){let i=Ze[n]?.tiles.find(s=>jh(s,t,e));return i?ko(i,e):0}function Gs(n,t,e){let i=Ze[n];if(i.blocks.some(([s,r,a,o])=>t>=s-.21&&t<=a+.21&&e>=r-.21&&e<=o+.21))return!1;for(let[s,r]of ep)if(!i.tiles.some(a=>jh(a,t+s,e+r)))return!1;return!0}var ep=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],Kh={};for(let[n,t]of Object.entries(Ze)){let e=new Set,i=new Set;for(let{l:s,n:r,r:a,b:o}of t.tiles)for(let c of[-.25,0,.25])e.add(s+c),e.add(a+c),i.add(r+c),i.add(o+c);for(let[s,r,a,o]of t.blocks)e.add(s-.21),e.add(a+.21),i.add(r-.21),i.add(o+.21);Kh[n]=[[...e],[...i]]}function un(n,t,e,i,s){if(!Gs(n,i,s))return!1;let r=i-t,a=s-e,[o,c]=Kh[n],l=[0,1];if(r)for(let h of o){let u=(h-t)/r;u>0&&u<1&&l.push(u)}if(a)for(let h of c){let u=(h-e)/a;u>0&&u<1&&l.push(u)}l.sort((h,u)=>h-u);for(let h=1;h<l.length;h++){let u=(l[h-1]+l[h])*.5;if(!Gs(n,t+r*u,e+a*u))return!1}return!0}var Oo=new Map,np=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function Qh(n){if(Oo.has(n))return Oo.get(n);let t=[],e=new Map,i=(r,a)=>a*512+r,s=Ze[n].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)Gs(n,r/4,a/4)&&(e.set(i(r,a),t.length),t.push({x:r/4,z:a/4,edges:[]}));for(let r of t)for(let[a,o]of np){let c=e.get(i(4*r.x+a,4*r.z+o));c!==void 0&&un(n,r.x,r.z,t[c].x,t[c].z)&&r.edges.push([c,a*o?Math.SQRT2:1])}return Oo.set(n,t),t}function sl(n,t,e){let i=1/0,s=0;for(let r=0;r<n.length;r++){let a=(n[r].x-t)**2+(n[r].z-e)**2;a<i&&(i=a,s=r)}return s}function tu(n,t,e){if(Gs(n,t,e))return Hi(t,e);let i=Qh(n),s=i[sl(i,t,e)];return Hi(s.x,s.z)}function eu(n,t,e){let i=Le(t.x),s=Ue(t.y),r=Le(e.x),a=Ue(e.y);if(un(n,i,s,r,a))return[Hi(r,a)];let o=Qh(n),c=sl(o,i,s),l=sl(o,r,a),h=new Int32Array(o.length).fill(-1),u=new Float64Array(o.length).fill(1/0),d=new Uint8Array(o.length),f=new Map([[c,0]]);for(u[c]=0;f.size;){let p,b=1/0;for(let[y,M]of f)M<b&&(p=y,b=M);if(p===l)break;f.delete(p),d[p]=1;for(let[y,M]of o[p].edges){let v=u[p]+M;d[y]||v>=u[y]||(u[y]=v,h[y]=p,f.set(y,v+Math.hypot(o[y].x-o[l].x,o[y].z-o[l].z)*4))}}if(!Number.isFinite(u[l]))return[];let m=[{x:r,z:a}];for(let p=l;p!==-1;p=h[p])m.push(o[p]);let g=[],x={x:i,z:s};for(;m.length;){let p=m.findIndex(b=>un(n,x.x,x.z,b.x,b.z));if(p<0)return[];x=m[p],g.push(Hi(x.x,x.z)),m.length=p}return g}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ou=0,Wl=1,ku=2;var Xl=1,Wa=2,di=3,Cn=0,je=1,ke=2,Li=0,ps=1,Hn=2,ql=3,Yl=4,zu=5,$i=100,Vu=101,Gu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,da=204,pa=205,Ju=206,$u=207,ju=208,Ku=209,Qu=210,tf=211,ef=212,nf=213,sf=214,Xa=0,qa=1,Ya=2,ms=3,Za=4,Ja=5,Mr=6,$a=7,_o=0,rf=1,of=2,Di=0,af=1,cf=2,lf=3,hf=4,uf=5,ff=6,df=7,Ul="attached",pf="detached",Zl=300,Cs=301,Rs=302,ja=303,Ka=304,vo=306,ar=1e3,li=1001,ma=1002,on=1003,mf=1004;var yo=1005;var dn=1006,Qa=1007;var es=1008;var In=1009,Jl=1010,$l=1011,br=1012,tc=1013,ns=1014,Wn=1015,pi=1016,ec=1017,nc=1018,Sr=1020,jl=35902,Kl=35899,Ql=1021,th=1022,Pn=1023,cr=1026,wr=1027,ic=1028,sc=1029,eh=1030,rc=1031;var oc=1033,Mo=33776,bo=33777,So=33778,wo=33779,ac=35840,cc=35841,lc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,vc=37813,yc=37814,Mc=37815,bc=37816,Sc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,Cc=36492,Rc=36494,Ic=36495,Pc=36283,Lc=36284,Dc=36285,Uc=36286;var eo=2300,ga=2301,fa=2302,Nl=2400,Fl=2401,Bl=2402;var gf=3200,Nc=3201;var Fc=0,xf=1,Ui="",Je="srgb",gs="srgb-linear",no="linear",fe="srgb";var ds=7680;var Ol=519,_f=512,vf=513,yf=514,nh=515,Mf=516,bf=517,Sf=518,wf=519,xa=35044,To=35048;var ih="300 es",ti=2e3,io=2001;var Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,jr=Math.PI/180,lr=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function ip(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sp(n,t,e){return n!==t?(e-n)/(t-n):0}function Kr(n,t,e){return(1-e)*n+e*t}function rp(n,t,e,i){return Kr(n,t,1-Math.exp(-e*i))}function op(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function ap(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hp(n,t){return n+Math.random()*(t-n)}function up(n){return n*(.5-Math.random())}function fp(n){n!==void 0&&(nu=n);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(n){return n*jr}function pp(n){return n*lr}function mp(n){return(n&n-1)===0&&n!==0}function gp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _p(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fe={DEG2RAD:jr,RAD2DEG:lr,generateUUID:hi,clamp:te,euclideanModulo:sh,mapLinear:ip,inverseLerp:sp,lerp:Kr,damp:rp,pingpong:op,smoothstep:ap,smootherstep:cp,randInt:lp,randFloat:hp,randFloatSpread:up,seededRandom:fp,degToRad:dp,radToDeg:pp,isPowerOfTwo:mp,ceilPowerOfTwo:gp,floorPowerOfTwo:xp,setQuaternionFromProperEuler:_p,normalize:ue,denormalize:Qn},Dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-o,p=c*d+l*f+h*m+u*g,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let v=Math.sqrt(y),w=Math.atan2(v,p*b);x=Math.sin(x*w)/v,o=Math.sin(o*w)/v}let M=o*b;if(c=c*x+d*M,l=l*x+f*M,h=h*x+m*M,u=u*x+g*M,x===1-o){let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new O,iu=new ei,$t=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],g=s[0],x=s[3],p=s[6],b=s[1],y=s[4],M=s[7],v=s[2],w=s[5],C=s[8];return r[0]=a*g+o*b+c*v,r[3]=a*x+o*y+c*w,r[6]=a*p+o*M+c*C,r[1]=l*g+h*b+u*v,r[4]=l*x+h*y+u*w,r[7]=l*p+h*M+u*C,r[2]=d*g+f*b+m*v,r[5]=d*x+f*y+m*w,r[8]=d*p+f*M+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ol.makeScale(t,e)),this}rotate(t){return this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new $t;function rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=so("canvas");return n.style.display="block",n}var su={};function hr(n){n in su||(su[n]=!0,console.warn(n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ru=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let n={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gs]:{primaries:t,whitePoint:i,transfer:no,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var se=vp();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hs,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=so("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,cl=new O,$e=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=li,s=li,r=dn,a=es,o=Pn,c=In,l=n.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=hi(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Zl;$e.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(f+1)/2,v=(p+1)/2,w=(h+d)/4,C=(u+g)/4,P=(m+x)/4;return y>M&&y>v?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=C/i):M>v?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=P/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=C/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(u-g)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),Vo.subVectors(this.max,Vr),Ws.subVectors(t.a,Vr),Xs.subVectors(t.b,Vr),qs.subVectors(t.c,Vr),Wi.subVectors(Xs,Ws),Xi.subVectors(qs,Xs),ls.subVectors(Ws,qs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ls.z,ls.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ls.z,0,-ls.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ls.y,ls.x,0];return!ll(e,Ws,Xs,qs,Vo)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,Ws,Xs,qs,Vo))?!1:(Go.crossVectors(Wi,Xi),e=[Go.x,Go.y,Go.z],ll(e,Ws,Xs,qs,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new O,new O,new O,new O,new O,new O,new O,new O],$n=new O,zo=new ni,Ws=new O,Xs=new O,qs=new O,Wi=new O,Xi=new O,ls=new O,Vr=new O,Vo=new O,Go=new O,hs=new O;function ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bp=new ni,Gr=new O,hl=new O,ii=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(hl)),this.expandByPoint(Gr.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new O,ul=new O,Ho=new O,qi=new O,fl=new O,Wo=new O,dl=new O,xs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ul.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=qi.dot(this.direction),c=-qi.dot(Ho),l=qi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ul).addScaledVector(Ho,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){fl.subVectors(e,t),Wo.subVectors(i,t),dl.crossVectors(fl,Wo);let a=this.direction.dot(dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,t);let c=o*this.direction.dot(Wo.crossVectors(qi,Wo));if(c<0)return null;let l=o*this.direction.dot(fl.cross(qi));if(l<0||c+l>a)return null;let h=-o*qi.dot(dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class n{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,m,g,x)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,wp)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Yi.crossVectors(i,En),Yi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Yi.crossVectors(i,En)),Yi.normalize(),Xo.crossVectors(En,Yi),s[0]=Yi.x,s[4]=Xo.x,s[8]=En.x,s[1]=Yi.y,s[5]=Xo.y,s[9]=En.y,s[2]=Yi.z,s[6]=Xo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],g=i[6],x=i[10],p=i[14],b=i[3],y=i[7],M=i[11],v=i[15],w=s[0],C=s[4],P=s[8],_=s[12],S=s[1],D=s[5],B=s[9],A=s[13],E=s[2],I=s[6],R=s[10],k=s[14],F=s[3],z=s[7],q=s[11],J=s[15];return r[0]=a*w+o*S+c*E+l*F,r[4]=a*C+o*D+c*I+l*z,r[8]=a*P+o*B+c*R+l*q,r[12]=a*_+o*A+c*k+l*J,r[1]=h*w+u*S+d*E+f*F,r[5]=h*C+u*D+d*I+f*z,r[9]=h*P+u*B+d*R+f*q,r[13]=h*_+u*A+d*k+f*J,r[2]=m*w+g*S+x*E+p*F,r[6]=m*C+g*D+x*I+p*z,r[10]=m*P+g*B+x*R+p*q,r[14]=m*_+g*A+x*k+p*J,r[3]=b*w+y*S+M*E+v*F,r[7]=b*C+y*D+M*I+v*z,r[11]=b*P+y*B+M*R+v*q,r[15]=b*_+y*A+M*k+v*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+g*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+x*(+e*l*u-e*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],b=u*x*l-g*d*l+g*c*f-o*x*f-u*c*p+o*d*p,y=m*d*l-h*x*l-m*c*f+a*x*f+h*c*p-a*d*p,M=h*g*l-m*u*l+m*o*f-a*g*f-h*o*p+a*u*p,v=m*u*c-h*g*c-m*o*d+a*g*d+h*o*x-a*u*x,w=e*b+i*y+s*M+r*v;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=b*C,t[1]=(g*d*r-u*x*r-g*s*f+i*x*f+u*s*p-i*d*p)*C,t[2]=(o*x*r-g*c*r+g*s*l-i*x*l-o*s*p+i*c*p)*C,t[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*C,t[4]=y*C,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*C,t[6]=(m*c*r-a*x*r-m*s*l+e*x*l+a*s*p-e*c*p)*C,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*C,t[8]=M*C,t[9]=(m*u*r-h*g*r-m*i*f+e*g*f+h*i*p-e*u*p)*C,t[10]=(a*g*r-m*o*r+m*i*l-e*g*l-a*i*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*f-e*o*f)*C,t[12]=v*C,t[13]=(h*g*s-m*u*s+m*i*d-e*g*d-h*i*x+e*u*x)*C,t[14]=(m*o*s-a*g*s-m*i*c+e*g*c+a*i*x-e*o*x)*C,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*d+e*o*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,g=a*h,x=a*u,p=o*u,b=c*l,y=c*h,M=c*u,v=i.x,w=i.y,C=i.z;return s[0]=(1-(g+p))*v,s[1]=(f+M)*v,s[2]=(m-y)*v,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(x+b)*w,s[7]=0,s[8]=(m+y)*C,s[9]=(x-b)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),o=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let l=1/r,h=1/a,u=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===io)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===ti)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===io)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ys=new O,jn=new Zt,Sp=new O(0,0,0),wp=new O(1,1,1),Yi=new O,Xo=new O,En=new O,au=new Zt,cu=new ei,vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,lu=new O,Zs=new ei,bi=new Zt,qo=new O,Hr=new O,Ep=new O,Ap=new ei,hu=new O(1,0,0),uu=new O(0,1,0),fu=new O(0,0,1),du={type:"added"},Cp={type:"removed"},Js={type:"childadded",child:null},pl={type:"childremoved",child:null},we=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new vn,i=new ei,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new $t}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Hr,qo,this.up):bi.lookAt(qo,Hr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(bi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Js.child=t,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new O(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new O,Si=new O,ml=new O,wi=new O,$s=new O,js=new O,pu=new O,gl=new O,xl=new O,_l=new O,vl=new Qt,yl=new Qt,Ml=new Qt,Ti=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Si.subVectors(i,e),ml.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Si),c=Kn.dot(ml),l=Si.dot(Si),h=Si.dot(ml),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return vl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),Ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),js.subVectors(r,i),gl.subVectors(t,i);let c=$s.dot(gl),l=js.dot(gl);if(c<=0&&l<=0)return e.copy(i);xl.subVectors(t,s);let h=$s.dot(xl),u=js.dot(xl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector($s,a);_l.subVectors(t,r);let f=$s.dot(_l),m=js.dot(_l);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(js,o);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return pu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(pu,o);let p=1/(x+g+d);return a=g*p,o=d*p,e.copy(i).addScaledVector($s,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=sh(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=Af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return se.workingToColorSpace(rn.copy(this),t),Math.round(te(rn.r*255,0,255))*65536+Math.round(te(rn.g*255,0,255))*256+Math.round(te(rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Je){se.workingToColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Yo);let i=Kr(Zi.h,Yo.h,e),s=Kr(Zi.s,Yo.s,e),r=Kr(Zi.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Bt;Bt.NAMES=Af;var Rp=0,si=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ps,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==Cn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==da&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oe=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,Zo=new Dt,Ip=0,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xa,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}};var _s=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oo=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pp=0,On=new Zt,Sl=new we,Ks=new O,An=new ni,Wr=new ni,qe=new O,de=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?oo:_s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(An.min,Wr.min),An.expandByPoint(qe),qe.addVectors(An.max,Wr.max),An.expandByPoint(qe)):(An.expandByPoint(Wr.min),An.expandByPoint(Wr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(Ks.fromBufferAttribute(t,l),qe.add(Ks)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new O,c[P]=new O;let l=new O,h=new O,u=new O,d=new Dt,f=new Dt,m=new Dt,g=new O,x=new O;function p(P,_,S){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),o[P].add(g),o[_].add(g),o[S].add(g),c[P].add(x),c[_].add(x),c[S].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,_=b.length;P<_;++P){let S=b[P],D=S.start,B=S.count;for(let A=D,E=D+B;A<E;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new O,M=new O,v=new O,w=new O;function C(P){v.fromBufferAttribute(s,P),w.copy(v);let _=o[P];y.copy(_),y.sub(v.multiplyScalar(v.dot(_))).normalize(),M.crossVectors(w,_);let D=M.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,_=b.length;P<_;++P){let S=b[P],D=S.start,B=S.count;for(let A=D,E=D+B;A<E;A+=3)C(t.getX(A+0)),C(t.getX(A+1)),C(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Zt,us=new xs,Jo=new ii,gu=new O,$o=new O,jo=new O,Ko=new O,wl=new O,Qo=new O,xu=new O,ta=new O,Re=class extends we{constructor(t=new de,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(wl.fromBufferAttribute(u,t),a?Qo.addScaledVector(wl,h):Qo.addScaledVector(wl.sub(e),h))}e.add(Qo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Jo.containsPoint(us.origin)===!1&&(us.intersectSphere(Jo,gu)===null||us.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),us.copy(t.ray).applyMatrix4(mu),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],b=Math.max(x.start,f.start),y=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=b,v=y;M<v;M+=3){let w=o.getX(M),C=o.getX(M+1),P=o.getX(M+2);s=ea(this,p,t,i,l,h,u,w,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let b=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);s=ea(this,a,t,i,l,h,u,b,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],b=Math.max(x.start,f.start),y=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let M=b,v=y;M<v;M+=3){let w=M,C=M+1,P=M+2;s=ea(this,p,t,i,l,h,u,w,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let b=x,y=x+1,M=x+2;s=ea(this,a,t,i,l,h,u,b,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Lp(n,t,e,i,s,r,a,o){let c;if(t.side===je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Cn,o),c===null)return null;ta.copy(o),ta.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:n}}function ea(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,$o),n.getVertexPosition(c,jo),n.getVertexPosition(l,Ko);let h=Lp(n,t,e,i,$o,jo,Ko,xu);if(h){let u=new O;Ti.getBarycoord(xu,$o,jo,Ko,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,u,new Dt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,u,new Dt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};Ti.getNormal($o,jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var me=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(g,x,p,b,y,M,v,w,C,P,_){let S=M/C,D=v/P,B=M/2,A=v/2,E=w/2,I=C+1,R=P+1,k=0,F=0,z=new O;for(let q=0;q<R;q++){let J=q*D-A;for(let dt=0;dt<I;dt++){let wt=dt*S-B;z[g]=wt*b,z[x]=J*y,z[p]=E,l.push(z.x,z.y,z.z),z[g]=0,z[x]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(dt/C),u.push(1-q/P),k+=1}}for(let q=0;q<P;q++)for(let J=0;J<C;J++){let dt=d+J+I*q,wt=d+J+I*(q+1),It=d+(J+1)+I*(q+1),Pt=d+(J+1)+I*q;c.push(dt,wt,Pt),c.push(wt,It,Pt),F+=6}o.addGroup(f,F,_),f+=F,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function oh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Bc={clone:Is,merge:ln},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ao=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new O,_u=new Dt,vu=new Dt,Ve=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qs=-90,tr=1,Ma=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Qs,tr,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Qs,tr,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Qs,tr,t,e);o.layers=this.layers,this.add(o);let c=new Ve(Qs,tr,t,e);c.layers=this.layers,this.add(c);let l=new Ve(Qs,tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},co=class extends $e{constructor(t=[],e=Cs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ba=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Li});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=dn),new Ma(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ei=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new O,pr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ji=class extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,Xr=new O,nr=new O,ir=new O,sr=new Dt,qr=new Dt,Cf=new Zt,na=new O,Yr=new O,ia=new O,yu=new Dt,Tl=new Dt,Mu=new Dt,Ms=class extends we{constructor(t=new ji){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lo(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new pr(i,3,0,!1)),er.setAttribute("uv",new pr(i,2,3,!1))}this.geometry=er,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sa(na.set(-.5,-.5,0),ir,a,nr,s,r),sa(Yr.set(.5,-.5,0),ir,a,nr,s,r),sa(ia.set(.5,.5,0),ir,a,nr,s,r),yu.set(0,0),Tl.set(1,0),Mu.set(1,1);let o=t.ray.intersectTriangle(na,Yr,ia,!1,Xr);if(o===null&&(sa(Yr.set(-.5,.5,0),ir,a,nr,s,r),Tl.set(0,1),o=t.ray.intersectTriangle(na,ia,Yr,!1,Xr),o===null))return;let c=t.ray.origin.distanceTo(Xr);c<t.near||c>t.far||e.push({distance:c,point:Xr.clone(),uv:Ti.getInterpolation(Xr,na,Yr,ia,yu,Tl,Mu,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sa(n,t,e,i,s,r){sr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qr.x=r*sr.x-s*sr.y,qr.y=s*sr.x+r*sr.y):qr.copy(sr),n.copy(t),n.x+=qr.x,n.y+=qr.y,n.applyMatrix4(Cf)}var bu=new O,Su=new Qt,wu=new Qt,Bp=new O,Tu=new Zt,ra=new O,El=new ii,Eu=new Zt,Al=new xs,ui=class extends Re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ra),this.boundingSphere.expandByPoint(ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(s),t.ray.intersectsSphere(El)!==!1&&(Eu.copy(s).invert(),Al.copy(t.ray).applyMatrix4(Eu),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Al)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Su.fromBufferAttribute(s.attributes.skinIndex,t),wu.fromBufferAttribute(s.attributes.skinWeight,t),bu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=wu.getComponent(r);if(a!==0){let o=Su.getComponent(r);Tu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Bp.copy(bu).applyMatrix4(Tu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},an=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},bs=class extends $e{constructor(t=null,e=1,i=1,s,r,a,o,c,l=on,h=on,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new Zt,Op=new Zt,Ri=class n{constructor(t=[],e=[]){this.uuid=hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Op;Au.multiplyMatrices(o,e[r]),Au.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new bs(e,t,t,Pn,Wn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new an),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},mr=class extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Zt,Cu=new Zt,oa=[],Ru=new ni,kp=new Zt,Zr=new Re,Jr=new ii,Ii=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),Ru.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rr),Jr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Cu.multiplyMatrices(i,rr),Zr.matrixWorld=Cu,Zr.raycast(t,oa);for(let a=0,o=oa.length;a<o;a++){let c=oa[a];c.instanceId=r,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,ic,Wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cl=new O,zp=new O,Vp=new $t,kn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cl.subVectors(i,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ii,Gp=new Dt(.5,.5),aa=new O,gr=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],b=r[12],y=r[13],M=r[14],v=r[15];if(s[0].setComponents(l-a,f-h,p-m,v-b).normalize(),s[1].setComponents(l+a,f+h,p+m,v+b).normalize(),s[2].setComponents(l+o,f+u,p+g,v+y).normalize(),s[3].setComponents(l-o,f-u,p-g,v-y).normalize(),i)s[4].setComponents(c,d,x,M).normalize(),s[5].setComponents(l-c,f-d,p-x,v-M).normalize();else if(s[4].setComponents(l-c,f-d,p-x,v-M).normalize(),e===ti)s[5].setComponents(l+c,f+d,p+x,v+M).normalize();else if(e===io)s[5].setComponents(c,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Gp.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ki=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new Zt,kl=new xs,ca=new ii,la=new O,Ss=class extends we{constructor(t=new de,e=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Iu.copy(s).invert(),kl.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);la.fromBufferAttribute(u,x),Pu(la,x,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)la.fromBufferAttribute(u,m),Pu(la,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pu(n,t,e,i,s,r,a){let o=kl.distanceSqToPoint(n);if(o<e){let c=new O;kl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ho=class extends $e{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends $e{constructor(t,e,i=ns,s,r,a,o=on,c=on,l,h=cr,u=1){if(h!==cr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},uo=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var yn=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new Dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zn=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=i/2,p=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function b(){let M=new O,v=new O,w=0,C=(e-t)/i;for(let P=0;P<=r;P++){let _=[],S=P/r,D=S*(e-t)+t;for(let B=0;B<=s;B++){let A=B/s,E=A*c+o,I=Math.sin(E),R=Math.cos(E);v.x=D*I,v.y=-S*i+x,v.z=D*R,u.push(v.x,v.y,v.z),M.set(I,C,R).normalize(),d.push(M.x,M.y,M.z),f.push(A,1-S),_.push(m++)}g.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let S=g[_][P],D=g[_+1][P],B=g[_+1][P+1],A=g[_][P+1];(t>0||_!==0)&&(h.push(S,D,A),w+=3),(e>0||_!==r-1)&&(h.push(D,B,A),w+=3)}l.addGroup(p,w,0),p+=w}function y(M){let v=m,w=new Dt,C=new O,P=0,_=M===!0?t:e,S=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),m++;let D=m;for(let B=0;B<=s;B++){let E=B/s*c+o,I=Math.cos(E),R=Math.sin(E);C.x=_*R,C.y=x*S,C.z=_*I,u.push(C.x,C.y,C.z),d.push(0,S,0),w.x=I*.5+.5,w.y=R*.5*S+.5,f.push(w.x,w.y),m++}for(let B=0;B<s;B++){let A=v+B,E=D+B;M===!0?h.push(E,E+1,A):h.push(E+1,E,A),P+=3}l.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sa=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new O,M=new O,v=new O;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],M),f(e[w+2],v),c(y,M,v,b)}function c(b,y,M,v){let w=v+1,C=[];for(let P=0;P<=w;P++){C[P]=[];let _=b.clone().lerp(M,P/w),S=y.clone().lerp(M,P/w),D=w-P;for(let B=0;B<=D;B++)B===0&&P===w?C[P][B]=_:C[P][B]=_.clone().lerp(S,B/D)}for(let P=0;P<w;P++)for(let _=0;_<2*(w-P)-1;_++){let S=Math.floor(_/2);_%2===0?(d(C[P][S+1]),d(C[P+1][S]),d(C[P][S])):(d(C[P][S+1]),d(C[P+1][S+1]),d(C[P+1][S]))}}function l(b){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let b=new O;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let M=x(b)/2/Math.PI+.5,v=p(b)/Math.PI+.5;a.push(M,1-v)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],M=a[b+2],v=a[b+4],w=Math.max(y,M,v),C=Math.min(y,M,v);w>.9&&C<.1&&(y<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),v<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let b=new O,y=new O,M=new O,v=new O,w=new Dt,C=new Dt,P=new Dt;for(let _=0,S=0;_<r.length;_+=9,S+=6){b.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),w.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),v.copy(b).add(y).add(M).divideScalar(3);let D=x(v);g(w,S+0,b,D),g(C,S+2,y,D),g(P,S+4,M,D)}}function g(b,y,M,v){v<0&&b.x===1&&(a[y]=b.x-1),M.x===0&&M.z===0&&(a[y]=v/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Dt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,c=new Zt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wa=class extends fo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ha=new O,Rl=new ah,Il=new ah,Pl=new ah,Ta=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ha.subVectors(s[0],s[1]).add(s[0]),l=ha);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Rl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,g,x),Il.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,g,x),Pl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Il.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Pl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Rl.calc(c),Il.calc(c),Pl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function Hp(n,t){let e=1-n;return e*e*t}function Wp(n,t){return 2*(1-n)*n*t}function Xp(n,t){return n*n*t}function Qr(n,t,e,i){return Hp(n,t)+Wp(n,e)+Xp(n,i)}function qp(n,t){let e=1-n;return e*e*e*t}function Yp(n,t){let e=1-n;return 3*e*e*n*t}function Zp(n,t){return 3*(1-n)*n*n*t}function Jp(n,t){return n*n*n*t}function to(n,t,e,i,s){return qp(n,t)+Yp(n,e)+Zp(n,i)+Jp(n,s)}var Ea=class extends Vn{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(t,s.x,r.x,a.x,o.x),to(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Vn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(t,s.x,r.x,a.x,o.x),to(t,s.y,r.y,a.y,o.y),to(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Vn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Vn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Vn{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pi=class extends Vn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Lu(o,c.x,l.x,h.x,u.x),Lu(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},$p=Object.freeze({__proto__:null,ArcCurve:wa,CatmullRomCurve3:Ta,CubicBezierCurve:Ea,CubicBezierCurve3:Aa,EllipseCurve:fo,LineCurve:Ca,LineCurve3:Ra,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Pi,SplineCurve:Pa});var Gn=class n extends Sa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},cn=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let b=p*d-a;for(let y=0;y<l;y++){let M=y*u-r;m.push(M,-b,0),g.push(0,0,1),x.push(y/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let y=b+l*p,M=b+l*(p+1),v=b+1+l*(p+1),w=b+1+l*p;f.push(y,M,w),f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,f=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let b=[],y=p/i,M=0;p===0&&a===0?M=.5/e:p===i&&c===Math.PI&&(M=-.5/e);for(let v=0;v<=e;v++){let w=v/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(w+M,1-y),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let y=h[p][b+1],M=h[p][b],v=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&f.push(y,M,w),(p!==i-1||c<Math.PI)&&f.push(M,v,w)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/i*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;a.push(g,x,b),a.push(x,p,b)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ts=class n extends de{constructor(t=new Pi(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new Dt,h=new O,u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function g(){for(let y=0;y<e;y++)x(y);x(r===!1?e:0),b(),p()}function x(y){h=t.getPointAt(y/e,h);let M=a.normals[y],v=a.binormals[y];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,P=Math.sin(C),_=-Math.cos(C);c.x=_*M.x+P*v.x,c.y=_*M.y+P*v.y,c.z=_*M.z+P*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let v=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),C=(s+1)*y+M,P=(s+1)*(y-1)+M;m.push(v,w,P),m.push(w,C,P)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new $p[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ne=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ye=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_r=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ua(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Es=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends Es{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,o=2*e-i;break;case Bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:a=t,c=2*i-e;break;case Bl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,b=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-f)*x+(1.5+f)*g+.5*m,M=f*x-f*g;for(let v=0;v!==o;++v)r[v]=p*a[h+v]+b*a[l+v]+y*a[c+v]+M*a[u+v];return r}},Ua=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Na=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&jp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ga;var Qi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=eo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Fa.prototype.ValueTypeName="color";var Ba=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ei.slerpFlat(r,0,a,l-o,a,l,c);return r}},po=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Rn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=eo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="vector";var za=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rf=new za,Va=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},mo=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ll=new Zt,Du=new O,Uu=new O,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nu=new Zt,$r=new O,Dl=new O,zl=class extends Ga{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$r.setFromMatrixPosition(t.matrixWorld),i.position.copy($r),Dl.copy(i.position),Dl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Dl),i.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),Nu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu,i.coordinateSystem,i.reversedDepth)}},go=class extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},As=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends Ga{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ha=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ch="\\[\\]\\.:\\/",Kp=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",Qp="[^"+ch.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",lh),em=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),sm=new RegExp("^"+tm+em+nm+im+"$"),rm=["material","materials","bones","map"],Gl=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=sm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Gl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Fu=new Zt,xo=class{constructor(t,e,i=0,s=1/0){this.ray=new xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,i=[]){return Hl(t,this,i,e),i.sort(Bu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hl(t[s],this,i,e);return i.sort(Bu),i}};function Bu(n,t){return n.distance-t.distance}function Hl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hl(r[a],t,e,!0)}}function hh(n,t,e,i){let s=om(i);switch(e){case Ql:return n*t;case ic:return n*t/s.components*s.byteLength;case sc:return n*t/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case rc:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case oc:return n*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:case hc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Rc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(n){switch(n){case In:case Jl:return{byteLength:1,components:1};case br:case $l:case pi:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case ns:case tc:case Wn:return{byteLength:4,components:1};case jl:case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function um(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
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
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,f1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,L1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,O1=`#define TOON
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
}`,k1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,jt={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Um,common:Nm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Om,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:jm,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:E0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:O0,opaque_fragment:k0,packing:z0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:$0,skinbase_vertex:j0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:t1,specularmap_fragment:e1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:o1,uv_pars_fragment:a1,uv_pars_vertex:c1,uv_vertex:l1,worldpos_vertex:h1,background_vert:u1,background_frag:f1,backgroundCube_vert:d1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:_1,distanceRGBA_vert:v1,distanceRGBA_frag:y1,equirect_vert:M1,equirect_frag:b1,linedashed_vert:S1,linedashed_frag:w1,meshbasic_vert:T1,meshbasic_frag:E1,meshlambert_vert:A1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:I1,meshnormal_vert:P1,meshnormal_frag:L1,meshphong_vert:D1,meshphong_frag:U1,meshphysical_vert:N1,meshphysical_frag:F1,meshtoon_vert:B1,meshtoon_frag:O1,points_vert:k1,points_frag:z1,shadow_vert:V1,shadow_frag:G1,sprite_vert:H1,sprite_frag:W1},At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},mi={basic:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ln([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ln([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ln([At.points,At.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ln([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ln([At.common,At.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ln([At.sprite,At.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ln([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ln([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};mi.physical={uniforms:ln([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Oc={r:0,b:0,g:0},Ps=new vn,X1=new Zt;function q1(n,t,e,i,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1,v=m(y);v===null?p(o,c):v&&v.isColor&&(p(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===vo)?(h===void 0&&(h=new Re(new me(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Is(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(M.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Ps)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Re(new cn(2,2),new Ge({name:"BackgroundMaterial",uniforms:Is(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Oc,oh(n)),i.buffers.color.setClear(Oc.r,Oc.g,Oc.b,M,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:g,addToRenderList:x,dispose:b}}function Y1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,D,B,A,E){let I=!1,R=u(A,B,D);r!==R&&(r=R,l(r.object)),I=f(S,A,B,E),I&&m(S,A,B,E),E!==null&&t.update(E,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(S,D,B,A),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,B){let A=B.wireframe===!0,E=i[S.id];E===void 0&&(E={},i[S.id]=E);let I=E[D.id];I===void 0&&(I={},E[D.id]=I);let R=I[A];return R===void 0&&(R=d(c()),I[A]=R),R}function d(S){let D=[],B=[],A=[];for(let E=0;E<e;E++)D[E]=0,B[E]=0,A[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:A,object:S,attributes:{},index:null}}function f(S,D,B,A){let E=r.attributes,I=D.attributes,R=0,k=B.getAttributes();for(let F in k)if(k[F].location>=0){let q=E[F],J=I[F];if(J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==A}function m(S,D,B,A){let E={},I=D.attributes,R=0,k=B.getAttributes();for(let F in k)if(k[F].location>=0){let q=I[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),E[F]=J,R++}r.attributes=E,r.attributesNum=R,r.index=A}function g(){let S=r.newAttributes;for(let D=0,B=S.length;D<B;D++)S[D]=0}function x(S){p(S,0)}function p(S,D){let B=r.newAttributes,A=r.enabledAttributes,E=r.attributeDivisors;B[S]=1,A[S]===0&&(n.enableVertexAttribArray(S),A[S]=1),E[S]!==D&&(n.vertexAttribDivisor(S,D),E[S]=D)}function b(){let S=r.newAttributes,D=r.enabledAttributes;for(let B=0,A=D.length;B<A;B++)D[B]!==S[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function y(S,D,B,A,E,I,R){R===!0?n.vertexAttribIPointer(S,D,B,E,I):n.vertexAttribPointer(S,D,B,A,E,I)}function M(S,D,B,A){g();let E=A.attributes,I=B.getAttributes(),R=D.defaultAttributeValues;for(let k in I){let F=I[k];if(F.location>=0){let z=E[k];if(z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let q=z.normalized,J=z.itemSize,dt=t.get(z);if(dt===void 0)continue;let wt=dt.buffer,It=dt.type,Pt=dt.bytesPerElement,$=It===n.INT||It===n.UNSIGNED_INT||z.gpuType===tc;if(z.isInterleavedBufferAttribute){let tt=z.data,pt=tt.stride,ut=z.offset;if(tt.isInstancedInterleavedBuffer){for(let ft=0;ft<F.locationSize;ft++)p(F.location+ft,tt.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<F.locationSize;ft++)x(F.location+ft);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let ft=0;ft<F.locationSize;ft++)y(F.location+ft,J/F.locationSize,It,q,pt*Pt,(ut+J/F.locationSize*ft)*Pt,$)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)p(F.location+tt,z.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<F.locationSize;tt++)x(F.location+tt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let tt=0;tt<F.locationSize;tt++)y(F.location+tt,J/F.locationSize,It,q,J*Pt,J/F.locationSize*tt*Pt,$)}}else if(R!==void 0){let q=R[k];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}b()}function v(){P();for(let S in i){let D=i[S];for(let B in D){let A=D[B];for(let E in A)h(A[E].object),delete A[E];delete D[B]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let B in D){let A=D[B];for(let E in A)h(A[E].object),delete A[E];delete D[B]}delete i[S.id]}function C(S){for(let D in i){let B=i[D];if(B[S.id]===void 0)continue;let A=B[S.id];for(let E in A)h(A[E].object),delete A[E];delete B[S.id]}}function P(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:_,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:x,disableUnusedAttributes:b}}function Z1(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function J1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!P)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:v,maxSamples:w}}function $1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new kn,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let b=r?0:i,y=b*4,M=p.clippingState||null;c.value=M,M=h(m,d,y,f);for(let v=0;v!==y;++v)M[v]=e[v];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=f;y!==g;++y,M+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function j1(n){let t=new WeakMap;function e(a,o){return o===ja?a.mapping=Cs:o===Ka&&(a.mapping=Rs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ja||o===Ka)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ba(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Er=4,If=[.125,.215,.35,.446,.526,.582],Us=20,uh=new As,Pf=new Bt,fh=null,dh=0,ph=0,mh=!1,Ds=(1+Math.sqrt(5))/2,Tr=1/Ds,Lf=[new O(-Ds,Tr,0),new O(Ds,Tr,0),new O(-Tr,0,Ds),new O(Tr,0,Ds),new O(0,Ds,-Tr),new O(0,Ds,Tr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],K1=new O,Vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=K1}=r;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:pi,format:Pn,colorSpace:gs,depthBuffer:!1},s=Df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(r)),this._blurMaterial=tg(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,uh)}_sceneToCubeUV(t,e,i,s,r){let c=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pf),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Oe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),x=new Re(new me,g),p=!1,b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,p=!0):(g.color.copy(Pf),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let v=this._cubeSize;kc(s,M*v,y>2?v:0,v,v),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;kc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,uh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lf[(s-r-1)%Lf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Us-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Us;x>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Us}`);let p=[],b=0;for(let C=0;C<Us;++C){let P=C/g,_=Math.exp(-P*P/2);p.push(_),C===0?b+=_:C<x&&(b+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let M=this._sizeLods[s],v=3*M*(s>y-Er?s-y+Er:0),w=4*(this._cubeSize-M);kc(e,v,w,3*M,2*M),c.setRenderTarget(e),c.render(u,uh)}};function Q1(n){let t=[],e=[],i=[],s=n,r=n-Er+1+If.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Er?c=If[a-n+Er-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,b=new Float32Array(g*m*f),y=new Float32Array(x*m*f),M=new Float32Array(p*m*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,P=w>2?0:-1,_=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(_,g*m*w),y.set(d,x*m*w);let S=[w,w,w,w,w,w];M.set(S,p*m*w)}let v=new de;v.setAttribute("position",new Se(b,g)),v.setAttribute("uv",new Se(y,x)),v.setAttribute("faceIndex",new Se(M,p)),t.push(v),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Df(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tg(n,t,e){let i=new Float32Array(Us),s=new O(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Uf(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Nf(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function eg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ja||c===Ka,h=c===Cs||c===Rs;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Vc(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Vc(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ng(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ig(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let b=f.array;g=f.version;for(let y=0,M=b.length;y<M;y+=3){let v=b[y+0],w=b[y+1],C=b[y+2];d.push(v,w,w,C,C,v)}}else if(m!==void 0){let b=m.array;g=m.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let v=y+0,w=y+1,C=y+2;d.push(v,w,w,C,C,v)}}else return;let x=new(rh(d)?oo:_s)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function sg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,i,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*g[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function og(n,t,e){let i=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let _=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let M=o.attributes.position.count*y,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*v*4*u),C=new ro(w,M,v,u);C.type=Wn,C.needsUpdate=!0;let P=y*4;for(let S=0;S<u;S++){let D=x[S],B=p[S],A=b[S],E=M*v*4*S;for(let I=0;I<D.count;I++){let R=I*P;f===!0&&(s.fromBufferAttribute(D,I),w[E+R+0]=s.x,w[E+R+1]=s.y,w[E+R+2]=s.z,w[E+R+3]=0),m===!0&&(s.fromBufferAttribute(B,I),w[E+R+4]=s.x,w[E+R+5]=s.y,w[E+R+6]=s.z,w[E+R+7]=0),g===!0&&(s.fromBufferAttribute(A,I),w[E+R+8]=s.x,w[E+R+9]=s.y,w[E+R+10]=s.z,w[E+R+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Dt(M,v)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ag(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var td=new $e,Ff=new ws(1,1),ed=new ro,nd=new ya,id=new co,Bf=[],Of=[],kf=new Float32Array(16),zf=new Float32Array(9),Vf=new Float32Array(4);function Cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hc(n,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),We(e,i)}}function dg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),We(e,i)}}function pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),We(e,i)}}function mg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function vg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=nh,r=Ff):r=td,e.setTexture2D(t||r,s)}function wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function Tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||id,s)}function Eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function Ag(n){switch(n){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return yg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Cg(n,t){n.uniform1fv(this.addr,t)}function Rg(n,t){let e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ig(n,t){let e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function Pg(n,t){let e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function Lg(n,t){let e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Dg(n,t){let e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ug(n,t){let e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ng(n,t){n.uniform1iv(this.addr,t)}function Fg(n,t){n.uniform2iv(this.addr,t)}function Bg(n,t){n.uniform3iv(this.addr,t)}function Og(n,t){n.uniform4iv(this.addr,t)}function kg(n,t){n.uniform1uiv(this.addr,t)}function zg(n,t){n.uniform2uiv(this.addr,t)}function Vg(n,t){n.uniform3uiv(this.addr,t)}function Gg(n,t){n.uniform4uiv(this.addr,t)}function Hg(n,t,e){let i=this.cache,s=t.length,r=Hc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||td,r[a])}function Wg(n,t,e){let i=this.cache,s=t.length,r=Hc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function Xg(n,t,e){let i=this.cache,s=t.length,r=Hc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||id,r[a])}function qg(n,t,e){let i=this.cache,s=t.length,r=Hc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function Yg(n){switch(n){case 5126:return Cg;case 35664:return Rg;case 35665:return Ig;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Bg;case 35669:case 35673:return Og;case 5125:return kg;case 36294:return zg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},_h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Gf(n,t){n.seq.push(t),n.map[t.id]=t}function Zg(n,t,e){let i=n.name,s=i.length;for(gh.lastIndex=0;;){let r=gh.exec(i),a=gh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gf(e,l===void 0?new xh(o,n,t):new _h(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new vh(o),Gf(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Hf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jg=37297,$g=0;function jg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wf=new $t;function Kg(n){se._getMatrix(Wf,se.workingColorSpace,n);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case no:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jg(n.getShaderSource(t),o)}else return r}function Qg(n,t){let e=Kg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tx(n,t){let e;switch(t){case af:e="Linear";break;case cf:e="Reinhard";break;case lf:e="Cineon";break;case hf:e="ACESFilmic";break;case ff:e="AgX";break;case df:e="Neutral";break;case uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new O;function ex(){se.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function ix(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Eo(n){return n!==""}function qf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(n){return n.replace(rx,ax)}var ox=new Map;function ax(n,t){let e=jt[t];if(e===void 0){let i=ox.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(cx,lx)}function lx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function hx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function ux(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function dx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _o:t="ENVMAP_BLENDING_MULTIPLY";break;case rf:t="ENVMAP_BLENDING_MIX";break;case of:t="ENVMAP_BLENDING_ADD";break}return t}function px(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=hx(e),l=ux(e),h=fx(e),u=dx(e),d=px(e),f=nx(e),m=ix(r),g=s.createProgram(),x,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Eo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(x=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?jt.tonemapping_pars_fragment:"",e.toneMapping!==Di?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=yh(a),a=qf(a,e),a=Yf(a,e),o=yh(o),o=qf(o,e),o=Yf(o,e),a=Zf(a),o=Zf(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+x+a,M=b+p+o,v=Hf(s,s.VERTEX_SHADER,y),w=Hf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(D){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",A=s.getShaderInfoLog(v)||"",E=s.getShaderInfoLog(w)||"",I=B.trim(),R=A.trim(),k=E.trim(),F=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,w);else{let q=Xf(s,v,"vertex"),J=Xf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+q+`
`+J)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(R===""||k==="")&&(z=!1);z&&(D.diagnostics={runnable:F,programLog:I,vertexShader:{log:R,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(v),s.deleteShader(w),P=new Ar(s,g),_=sx(s,g)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Jg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var gx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bh(t),e.set(t,i)),i}},bh=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(n,t,e,i,s,r,a){let o=new fr,c=new Mh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,D,B,A){let E=B.fog,I=A.geometry,R=_.isMeshStandardMaterial?B.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||R),F=k&&k.mapping===vo?k.image.height:null,z=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=q!==void 0?q.length:0,dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let wt,It,Pt,$;if(z){let Kt=mi[z];wt=Kt.vertexShader,It=Kt.fragmentShader}else wt=_.vertexShader,It=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let tt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),ut=A.isInstancedMesh===!0,ft=A.isBatchedMesh===!0,H=!!_.map,ot=!!_.matcap,N=!!k,it=!!_.aoMap,et=!!_.lightMap,K=!!_.bumpMap,ct=!!_.normalMap,gt=!!_.displacementMap,lt=!!_.emissiveMap,St=!!_.metalnessMap,Xt=!!_.roughnessMap,kt=_.anisotropy>0,U=_.clearcoat>0,T=_.dispersion>0,G=_.iridescence>0,Y=_.sheen>0,nt=_.transmission>0,Z=kt&&!!_.anisotropyMap,yt=U&&!!_.clearcoatMap,st=U&&!!_.clearcoatNormalMap,Tt=U&&!!_.clearcoatRoughnessMap,Ct=G&&!!_.iridescenceMap,ht=G&&!!_.iridescenceThicknessMap,Mt=Y&&!!_.sheenColorMap,zt=Y&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,Et=!!_.specularColorMap,qt=!!_.specularIntensityMap,V=nt&&!!_.transmissionMap,mt=nt&&!!_.thicknessMap,bt=!!_.gradientMap,Ut=!!_.alphaMap,xt=_.alphaTest>0,at=!!_.alphaHash,vt=!!_.extensions,Vt=Di;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let ie={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:It,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ft,batchingColor:ft&&A._colorsTexture!==null,instancing:ut,instancingColor:ut&&A.instanceColor!==null,instancingMorph:ut&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:gs,alphaToCoverage:!!_.alphaToCoverage,map:H,matcap:ot,envMap:N,envMapMode:N&&k.mapping,envMapCubeUVHeight:F,aoMap:it,lightMap:et,bumpMap:K,normalMap:ct,displacementMap:d&&gt,emissiveMap:lt,normalMapObjectSpace:ct&&_.normalMapType===xf,normalMapTangentSpace:ct&&_.normalMapType===Fc,metalnessMap:St,roughnessMap:Xt,anisotropy:kt,anisotropyMap:Z,clearcoat:U,clearcoatMap:yt,clearcoatNormalMap:st,clearcoatRoughnessMap:Tt,dispersion:T,iridescence:G,iridescenceMap:Ct,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:Mt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:Et,specularIntensityMap:qt,transmission:nt,transmissionMap:V,thicknessMap:mt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ps&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:xt,alphaHash:at,combine:_.combine,mapUv:H&&g(_.map.channel),aoMapUv:it&&g(_.aoMap.channel),lightMapUv:et&&g(_.lightMap.channel),bumpMapUv:K&&g(_.bumpMap.channel),normalMapUv:ct&&g(_.normalMap.channel),displacementMapUv:gt&&g(_.displacementMap.channel),emissiveMapUv:lt&&g(_.emissiveMap.channel),metalnessMapUv:St&&g(_.metalnessMap.channel),roughnessMapUv:Xt&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:yt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(_.sheenRoughnessMap.channel),specularMapUv:Lt&&g(_.specularMap.channel),specularColorMapUv:Et&&g(_.specularColorMap.channel),specularIntensityMapUv:qt&&g(_.specularIntensityMap.channel),transmissionMapUv:V&&g(_.transmissionMap.channel),thicknessMapUv:mt&&g(_.thicknessMap.channel),alphaMapUv:Ut&&g(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ct||kt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(H||Ut),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:A.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:H&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ke,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(b(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function M(_){let S=m[_.type],D;if(S){let B=mi[S];D=Bc.clone(B.uniforms)}else D=_.uniforms;return D}function v(_,S){let D;for(let B=0,A=h.length;B<A;B++){let E=h[B];if(E.cacheKey===S){D=E,++D.usedTimes;break}}return D===void 0&&(D=new mx(n,S,_,r),h.push(D)),D}function w(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function P(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:v,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:P}}function _x(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function vx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $f(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,m,g,x){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function o(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||vx),i.length>1&&i.sort(d||$f),s.length>1&&s.sort(d||$f)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function yx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new jf,n.set(i,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sx=0;function wx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tx(n){let t=new Mx,e=bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new Zt,a=new Zt;function o(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,b=0,y=0,M=0,v=0,w=0,C=0;l.sort(wx);for(let _=0,S=l.length;_<S;_++){let D=l[_],B=D.color,A=D.intensity,E=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*A,u+=B.g*A,d+=B.b*A;else if(D.isLightProbe){for(let R=0;R<9;R++)i.probe[R].addScaledVector(D.sh.coefficients[R],A);C++}else if(D.isDirectionalLight){let R=t.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,F=e.get(D);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=D.shadow.matrix,b++}i.directional[f]=R,f++}else if(D.isSpotLight){let R=t.get(D);R.position.setFromMatrixPosition(D.matrixWorld),R.color.copy(B).multiplyScalar(A),R.distance=E,R.coneCos=Math.cos(D.angle),R.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),R.decay=D.decay,i.spot[g]=R;let k=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,k.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[g]=k.matrix,D.castShadow){let F=e.get(D);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=I,M++}g++}else if(D.isRectAreaLight){let R=t.get(D);R.color.copy(B).multiplyScalar(A),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=R,x++}else if(D.isPointLight){let R=t.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),R.distance=D.distance,R.decay=D.decay,D.castShadow){let k=D.shadow,F=e.get(D);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=D.shadow.matrix,y++}i.point[m]=R,m++}else if(D.isHemisphereLight){let R=t.get(D);R.skyColor.copy(D.color).multiplyScalar(A),R.groundColor.copy(D.groundColor).multiplyScalar(A),i.hemi[p]=R,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==x||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==y||P.numSpotShadows!==M||P.numSpotMaps!==v||P.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+v-w,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,P.directionalLength=f,P.pointLength=m,P.spotLength=g,P.rectAreaLength=x,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=y,P.numSpotShadows=M,P.numSpotMaps=v,P.numLightProbes=C,i.version=Sx++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(y.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(y.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:i}}function Kf(n){let t=new Tx(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ex(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kf(n),t.set(s,[o])):r>=a.length?(o=new Kf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Rx(n,t,e){let i=new gr,s=new Dt,r=new Dt,a=new Qt,o=new _r({depthPacking:Nc}),c=new La,l={},h=e.maxTextureSize,u={[Cn]:je,[je]:Cn,[ke]:ke},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Ax,fragmentShader:Cx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let p=this.type;this.render=function(w,C,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let A=p!==di&&this.type===di,E=p===di&&this.type!==di;for(let I=0,R=w.length;I<R;I++){let k=w[I],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();if(s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y)),F.map===null||A===!0||E===!0){let J=this.type!==di?{minFilter:on,magFilter:on}:{};F.map!==null&&F.map.dispose(),F.map=new _n(s.x,s.y,J),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let q=F.getViewportCount();for(let J=0;J<q;J++){let dt=F.getViewport(J);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),B.viewport(a),F.updateMatrices(k,J),i=F.getFrustum(),M(C,P,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===di&&b(F,P),F.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(_,S,D)};function b(w,C){let P=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,P,f,g,null)}function y(w,C,P,_){let S=null,D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=S.uuid,A=C.uuid,E=l[B];E===void 0&&(E={},l[B]=E);let I=E[A];I===void 0&&(I=S.clone(),E[A]=I,C.addEventListener("dispose",v)),S=I}if(S.visible=C.visible,S.wireframe=C.wireframe,_===di?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=P}return S}function M(w,C,P,_,S){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===di)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let A=t.update(w),E=w.material;if(Array.isArray(E)){let I=A.groups;for(let R=0,k=I.length;R<k;R++){let F=I[R],z=E[F.materialIndex];if(z&&z.visible){let q=y(w,z,_,S);w.onBeforeShadow(n,w,C,P,A,q,F),n.renderBufferDirect(P,null,A,q,w,F),w.onAfterShadow(n,w,C,P,A,q,F)}}}else if(E.visible){let I=y(w,E,_,S);w.onBeforeShadow(n,w,C,P,A,I,null),n.renderBufferDirect(P,null,A,I,w,null),w.onAfterShadow(n,w,C,P,A,I,null)}}let B=w.children;for(let A=0,E=B.length;A<E;A++)M(B[A],C,P,_,S)}function v(w){w.target.removeEventListener("dispose",v);for(let P in l){let _=l[P],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var Ix={[Xa]:qa,[Ya]:Mr,[Za]:$a,[ms]:Ja,[qa]:Xa,[Mr]:Ya,[$a]:Za,[Ja]:ms};function Px(n,t){function e(){let V=!1,mt=new Qt,bt=null,Ut=new Qt(0,0,0,0);return{setMask:function(xt){bt!==xt&&!V&&(n.colorMask(xt,xt,xt,xt),bt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,at,vt,Vt,ie){ie===!0&&(xt*=Vt,at*=Vt,vt*=Vt),mt.set(xt,at,vt,Vt),Ut.equals(mt)===!1&&(n.clearColor(xt,at,vt,Vt),Ut.copy(mt))},reset:function(){V=!1,bt=null,Ut.set(-1,0,0,0)}}}function i(){let V=!1,mt=!1,bt=null,Ut=null,xt=null;return{setReversed:function(at){if(mt!==at){let vt=t.get("EXT_clip_control");at?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),mt=at;let Vt=xt;xt=null,this.setClear(Vt)}},getReversed:function(){return mt},setTest:function(at){at?tt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(at){bt!==at&&!V&&(n.depthMask(at),bt=at)},setFunc:function(at){if(mt&&(at=Ix[at]),Ut!==at){switch(at){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case Mr:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=at}},setLocked:function(at){V=at},setClear:function(at){xt!==at&&(mt&&(at=1-at),n.clearDepth(at),xt=at)},reset:function(){V=!1,bt=null,Ut=null,xt=null,mt=!1}}}function s(){let V=!1,mt=null,bt=null,Ut=null,xt=null,at=null,vt=null,Vt=null,ie=null;return{setTest:function(Kt){V||(Kt?tt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(Kt){mt!==Kt&&!V&&(n.stencilMask(Kt),mt=Kt)},setFunc:function(Kt,en,pn){(bt!==Kt||Ut!==en||xt!==pn)&&(n.stencilFunc(Kt,en,pn),bt=Kt,Ut=en,xt=pn)},setOp:function(Kt,en,pn){(at!==Kt||vt!==en||Vt!==pn)&&(n.stencilOp(Kt,en,pn),at=Kt,vt=en,Vt=pn)},setLocked:function(Kt){V=Kt},setClear:function(Kt){ie!==Kt&&(n.clearStencil(Kt),ie=Kt)},reset:function(){V=!1,mt=null,bt=null,Ut=null,xt=null,at=null,vt=null,Vt=null,ie=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,b=null,y=null,M=null,v=null,w=null,C=new Bt(0,0,0),P=0,_=!1,S=null,D=null,B=null,A=null,E=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,k=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),R=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),R=k>=2);let z=null,q={},J=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),wt=new Qt().fromArray(J),It=new Qt().fromArray(dt);function Pt(V,mt,bt,Ut){let xt=new Uint8Array(4),at=n.createTexture();n.bindTexture(V,at),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<bt;vt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(mt+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return at}let $={};$[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(ms),K(!1),ct(Wl),tt(n.CULL_FACE),it(Li);function tt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function pt(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function ut(V,mt){return u[V]!==mt?(n.bindFramebuffer(V,mt),u[V]=mt,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function ft(V,mt){let bt=f,Ut=!1;if(V){bt=d.get(mt),bt===void 0&&(bt=[],d.set(mt,bt));let xt=V.textures;if(bt.length!==xt.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,vt=xt.length;at<vt;at++)bt[at]=n.COLOR_ATTACHMENT0+at;bt.length=xt.length,Ut=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(bt)}function H(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let ot={[$i]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Gu]:n.FUNC_REVERSE_SUBTRACT};ot[Hu]=n.MIN,ot[Wu]=n.MAX;let N={[Xu]:n.ZERO,[qu]:n.ONE,[Yu]:n.SRC_COLOR,[da]:n.SRC_ALPHA,[Qu]:n.SRC_ALPHA_SATURATE,[ju]:n.DST_COLOR,[Ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[Ku]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[tf]:n.CONSTANT_COLOR,[ef]:n.ONE_MINUS_CONSTANT_COLOR,[nf]:n.CONSTANT_ALPHA,[sf]:n.ONE_MINUS_CONSTANT_ALPHA};function it(V,mt,bt,Ut,xt,at,vt,Vt,ie,Kt){if(V===Li){g===!0&&(pt(n.BLEND),g=!1);return}if(g===!1&&(tt(n.BLEND),g=!0),V!==zu){if(V!==x||Kt!==_){if((p!==$i||M!==$i)&&(n.blendEquation(n.FUNC_ADD),p=$i,M=$i),Kt)switch(V){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,v=null,w=null,C.set(0,0,0),P=0,x=V,_=Kt}return}xt=xt||mt,at=at||bt,vt=vt||Ut,(mt!==p||xt!==M)&&(n.blendEquationSeparate(ot[mt],ot[xt]),p=mt,M=xt),(bt!==b||Ut!==y||at!==v||vt!==w)&&(n.blendFuncSeparate(N[bt],N[Ut],N[at],N[vt]),b=bt,y=Ut,v=at,w=vt),(Vt.equals(C)===!1||ie!==P)&&(n.blendColor(Vt.r,Vt.g,Vt.b,ie),C.copy(Vt),P=ie),x=V,_=!1}function et(V,mt){V.side===ke?pt(n.CULL_FACE):tt(n.CULL_FACE);let bt=V.side===je;mt&&(bt=!bt),K(bt),V.blending===ps&&V.transparent===!1?it(Li):it(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ut=V.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),lt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function ct(V){V!==Ou?(tt(n.CULL_FACE),V!==D&&(V===Wl?n.cullFace(n.BACK):V===ku?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),D=V}function gt(V){V!==B&&(R&&n.lineWidth(V),B=V)}function lt(V,mt,bt){V?(tt(n.POLYGON_OFFSET_FILL),(A!==mt||E!==bt)&&(n.polygonOffset(mt,bt),A=mt,E=bt)):pt(n.POLYGON_OFFSET_FILL)}function St(V){V?tt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function Xt(V){V===void 0&&(V=n.TEXTURE0+I-1),z!==V&&(n.activeTexture(V),z=V)}function kt(V,mt,bt){bt===void 0&&(z===null?bt=n.TEXTURE0+I-1:bt=z);let Ut=q[bt];Ut===void 0&&(Ut={type:void 0,texture:void 0},q[bt]=Ut),(Ut.type!==V||Ut.texture!==mt)&&(z!==bt&&(n.activeTexture(bt),z=bt),n.bindTexture(V,mt||$[V]),Ut.type=V,Ut.texture=mt)}function U(){let V=q[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(V){wt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),wt.copy(V))}function zt(V){It.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),It.copy(V))}function Lt(V,mt){let bt=l.get(mt);bt===void 0&&(bt=new WeakMap,l.set(mt,bt));let Ut=bt.get(V);Ut===void 0&&(Ut=n.getUniformBlockIndex(mt,V.name),bt.set(V,Ut))}function Et(V,mt){let Ut=l.get(mt).get(V);c.get(mt)!==Ut&&(n.uniformBlockBinding(mt,Ut,V.__bindingPointIndex),c.set(mt,Ut))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,q={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,b=null,y=null,M=null,v=null,w=null,C=new Bt(0,0,0),P=0,_=!1,S=null,D=null,B=null,A=null,E=null,wt.set(0,0,n.canvas.width,n.canvas.height),It.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:pt,bindFramebuffer:ut,drawBuffers:ft,useProgram:H,setBlending:it,setMaterial:et,setFlipSided:K,setCullFace:ct,setLineWidth:gt,setPolygonOffset:lt,setScissorTest:St,activeTexture:Xt,bindTexture:kt,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ct,texImage3D:ht,updateUBOMapping:Lt,uniformBlockBinding:Et,texStorage2D:st,texStorage3D:Tt,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:yt,scissor:Mt,viewport:zt,reset:qt}}function Lx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,T){return f?new OffscreenCanvas(U,T):so("canvas")}function g(U,T,G){let Y=1,nt=kt(U);if((nt.width>G||nt.height>G)&&(Y=G/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Z=Math.floor(Y*nt.width),yt=Math.floor(Y*nt.height);u===void 0&&(u=m(Z,yt));let st=T?m(Z,yt):u;return st.width=Z,st.height=yt,st.getContext("2d").drawImage(U,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+yt+")."),st}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,T,G,Y,nt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=T;if(T===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),T===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),T===n.RGBA){let yt=nt?no:se.getTransfer(Y);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=yt===fe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(U,T){let G;return U?T===null||T===ns||T===Sr?G=n.DEPTH24_STENCIL8:T===Wn?G=n.DEPTH32F_STENCIL8:T===br&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===Sr?G=n.DEPTH_COMPONENT24:T===Wn?G=n.DEPTH_COMPONENT32F:T===br&&(G=n.DEPTH_COMPONENT16),G}function v(U,T){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function w(U){let T=U.target;T.removeEventListener("dispose",w),P(T),T.isVideoTexture&&h.delete(T)}function C(U){let T=U.target;T.removeEventListener("dispose",C),S(T)}function P(U){let T=i.get(U);if(T.__webglInit===void 0)return;let G=U.source,Y=d.get(G);if(Y){let nt=Y[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&_(U),Object.keys(Y).length===0&&d.delete(G)}i.remove(U)}function _(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let G=U.source,Y=d.get(G);delete Y[T.__cacheKey],a.memory.textures--}function S(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let nt=0;nt<T.__webglFramebuffer[Y].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[Y][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=U.textures;for(let Y=0,nt=G.length;Y<nt;Y++){let Z=i.get(G[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(U)}let D=0;function B(){D=0}function A(){let U=D;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function E(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function I(U,T){let G=i.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let Y=U.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,U,T);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function R(U,T){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){$(G,U,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function k(U,T){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){$(G,U,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function F(U,T){let G=i.get(U);if(U.version>0&&G.__version!==U.version){tt(G,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let z={[ar]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},q={[on]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},J={[_f]:n.NEVER,[wf]:n.ALWAYS,[vf]:n.LESS,[nh]:n.LEQUAL,[yf]:n.EQUAL,[Sf]:n.GEQUAL,[Mf]:n.GREATER,[bf]:n.NOTEQUAL};function dt(U,T){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===dn||T.magFilter===Qa||T.magFilter===yo||T.magFilter===es||T.minFilter===dn||T.minFilter===Qa||T.minFilter===yo||T.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,z[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,q[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==yo&&T.minFilter!==es||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function wt(U,T){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",w));let Y=T.source,nt=d.get(Y);nt===void 0&&(nt={},d.set(Y,nt));let Z=E(T);if(Z!==U.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[Z].usedTimes++;let yt=nt[U.__cacheKey];yt!==void 0&&(nt[U.__cacheKey].usedTimes--,yt.usedTimes===0&&_(T)),U.__cacheKey=Z,U.__webglTexture=nt[Z].texture}return G}function It(U,T,G){return Math.floor(Math.floor(U/G)/T)}function Pt(U,T,G,Y){let Z=U.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Y,T.data);else{Z.sort((ht,Mt)=>ht.start-Mt.start);let yt=0;for(let ht=1;ht<Z.length;ht++){let Mt=Z[yt],zt=Z[ht],Lt=Mt.start+Mt.count,Et=It(zt.start,T.width,4),qt=It(Mt.start,T.width,4);zt.start<=Lt+1&&Et===qt&&It(zt.start+zt.count-1,T.width,4)===Et?Mt.count=Math.max(Mt.count,zt.start+zt.count-Mt.start):(++yt,Z[yt]=zt)}Z.length=yt+1;let st=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ht=0,Mt=Z.length;ht<Mt;ht++){let zt=Z[ht],Lt=Math.floor(zt.start/4),Et=Math.ceil(zt.count/4),qt=Lt%T.width,V=Math.floor(Lt/T.width),mt=Et,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,qt,V,mt,bt,G,Y,T.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function $(U,T,G){let Y=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=n.TEXTURE_3D);let nt=wt(U,T),Z=T.source;e.bindTexture(Y,U.__webglTexture,n.TEXTURE0+G);let yt=i.get(Z);if(Z.version!==yt.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let st=se.getPrimaries(se.workingColorSpace),Tt=T.colorSpace===Ui?null:se.getPrimaries(T.colorSpace),Ct=T.colorSpace===Ui||st===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ht=g(T.image,!1,s.maxTextureSize);ht=Xt(T,ht);let Mt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),Lt=y(T.internalFormat,Mt,zt,T.colorSpace,T.isVideoTexture);dt(Y,T);let Et,qt=T.mipmaps,V=T.isVideoTexture!==!0,mt=yt.__version===void 0||nt===!0,bt=Z.dataReady,Ut=v(T,ht);if(T.isDepthTexture)Lt=M(T.format===wr,T.type),mt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Lt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ht.width,ht.height,0,Mt,zt,null));else if(T.isDataTexture)if(qt.length>0){V&&mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Lt,qt[0].width,qt[0].height);for(let xt=0,at=qt.length;xt<at;xt++)Et=qt[xt],V?bt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,zt,Et.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Mt,zt,Et.data);T.generateMipmaps=!1}else V?(mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Lt,ht.width,ht.height),bt&&Pt(T,ht,Mt,zt)):e.texImage2D(n.TEXTURE_2D,0,Lt,ht.width,ht.height,0,Mt,zt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Lt,qt[0].width,qt[0].height,ht.depth);for(let xt=0,at=qt.length;xt<at;xt++)if(Et=qt[xt],T.format!==Pn)if(Mt!==null)if(V){if(bt)if(T.layerUpdates.size>0){let vt=hh(Et.width,Et.height,T.format,T.type);for(let Vt of T.layerUpdates){let ie=Et.data.subarray(Vt*vt/Et.data.BYTES_PER_ELEMENT,(Vt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Vt,Et.width,Et.height,1,Mt,ie)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,ht.depth,Mt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,Et.width,Et.height,ht.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,ht.depth,Mt,zt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,Et.width,Et.height,ht.depth,0,Mt,zt,Et.data)}else{V&&mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Lt,qt[0].width,qt[0].height);for(let xt=0,at=qt.length;xt<at;xt++)Et=qt[xt],T.format!==Pn?Mt!==null?V?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,zt,Et.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Mt,zt,Et.data)}else if(T.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Lt,ht.width,ht.height,ht.depth),bt)if(T.layerUpdates.size>0){let xt=hh(ht.width,ht.height,T.format,T.type);for(let at of T.layerUpdates){let vt=ht.data.subarray(at*xt/ht.data.BYTES_PER_ELEMENT,(at+1)*xt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ht.width,ht.height,1,Mt,zt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,zt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ht.width,ht.height,ht.depth,0,Mt,zt,ht.data);else if(T.isData3DTexture)V?(mt&&e.texStorage3D(n.TEXTURE_3D,Ut,Lt,ht.width,ht.height,ht.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,zt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ht.width,ht.height,ht.depth,0,Mt,zt,ht.data);else if(T.isFramebufferTexture){if(mt)if(V)e.texStorage2D(n.TEXTURE_2D,Ut,Lt,ht.width,ht.height);else{let xt=ht.width,at=ht.height;for(let vt=0;vt<Ut;vt++)e.texImage2D(n.TEXTURE_2D,vt,Lt,xt,at,0,Mt,zt,null),xt>>=1,at>>=1}}else if(qt.length>0){if(V&&mt){let xt=kt(qt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Lt,xt.width,xt.height)}for(let xt=0,at=qt.length;xt<at;xt++)Et=qt[xt],V?bt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Mt,zt,Et):e.texImage2D(n.TEXTURE_2D,xt,Lt,Mt,zt,Et);T.generateMipmaps=!1}else if(V){if(mt){let xt=kt(ht);e.texStorage2D(n.TEXTURE_2D,Ut,Lt,xt.width,xt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,zt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Lt,Mt,zt,ht);x(T)&&p(Y),yt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function tt(U,T,G){if(T.image.length!==6)return;let Y=wt(U,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let Z=i.get(nt);if(nt.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);let yt=se.getPrimaries(se.workingColorSpace),st=T.colorSpace===Ui?null:se.getPrimaries(T.colorSpace),Tt=T.colorSpace===Ui||yt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ct=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,Mt=[];for(let at=0;at<6;at++)!Ct&&!ht?Mt[at]=g(T.image[at],!0,s.maxCubemapSize):Mt[at]=ht?T.image[at].image:T.image[at],Mt[at]=Xt(T,Mt[at]);let zt=Mt[0],Lt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),qt=y(T.internalFormat,Lt,Et,T.colorSpace),V=T.isVideoTexture!==!0,mt=Z.__version===void 0||Y===!0,bt=nt.dataReady,Ut=v(T,zt);dt(n.TEXTURE_CUBE_MAP,T);let xt;if(Ct){V&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,zt.width,zt.height);for(let at=0;at<6;at++){xt=Mt[at].mipmaps;for(let vt=0;vt<xt.length;vt++){let Vt=xt[vt];T.format!==Pn?Lt!==null?V?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,Vt.width,Vt.height,Lt,Et,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,qt,Vt.width,Vt.height,0,Lt,Et,Vt.data)}}}else{if(xt=T.mipmaps,V&&mt){xt.length>0&&Ut++;let at=kt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,at.width,at.height)}for(let at=0;at<6;at++)if(ht){V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Mt[at].width,Mt[at].height,Lt,Et,Mt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,qt,Mt[at].width,Mt[at].height,0,Lt,Et,Mt[at].data);for(let vt=0;vt<xt.length;vt++){let ie=xt[vt].image[at].image;V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,ie.width,ie.height,Lt,Et,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,qt,ie.width,ie.height,0,Lt,Et,ie.data)}}else{V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt,Et,Mt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,qt,Lt,Et,Mt[at]);for(let vt=0;vt<xt.length;vt++){let Vt=xt[vt];V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Lt,Et,Vt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,qt,Lt,Et,Vt.image[at])}}}x(T)&&p(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function pt(U,T,G,Y,nt,Z){let yt=r.convert(G.format,G.colorSpace),st=r.convert(G.type),Tt=y(G.internalFormat,yt,st,G.colorSpace),Ct=i.get(T),ht=i.get(G);if(ht.__renderTarget=T,!Ct.__hasExternalTextures){let Mt=Math.max(1,T.width>>Z),zt=Math.max(1,T.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Tt,Mt,zt,T.depth,0,yt,st,null):e.texImage2D(nt,Z,Tt,Mt,zt,0,yt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,nt,ht.__webglTexture,0,gt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,nt,ht.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(U,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let Y=T.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,Z=M(T.stencilBuffer,nt),yt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=gt(T);lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Z,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,U)}else{let Y=T.textures;for(let nt=0;nt<Y.length;nt++){let Z=Y[nt],yt=r.convert(Z.format,Z.colorSpace),st=r.convert(Z.type),Tt=y(Z.internalFormat,yt,st,Z.colorSpace),Ct=gt(T);G&&lt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Tt,T.width,T.height):lt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,Tt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);let nt=Y.__webglTexture,Z=gt(T);if(T.depthTexture.format===cr)lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(T.depthTexture.format===wr)lt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function H(U){let T=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let Y=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=Y}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Y=U.texture.mipmaps;Y&&Y.length>0?ft(T.__webglFramebuffer[0],U):ft(T.__webglFramebuffer,U)}else if(G){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=n.createRenderbuffer(),ut(T.__webglDepthbuffer[Y],U,!1);else{let nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else{let Y=U.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ut(T.__webglDepthbuffer,U,!1);else{let nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(U,T,G){let Y=i.get(U);T!==void 0&&pt(Y.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&H(U)}function N(U){let T=U.texture,G=i.get(U),Y=i.get(T);U.addEventListener("dispose",C);let nt=U.textures,Z=U.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=T.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[st]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)G.__webglFramebuffer[st][Tt]=n.createFramebuffer()}else G.__webglFramebuffer[st]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)G.__webglFramebuffer[st]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(yt)for(let st=0,Tt=nt.length;st<Tt;st++){let Ct=i.get(nt[st]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&lt(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let st=0;st<nt.length;st++){let Tt=nt[st];G.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[st]);let Ct=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),Mt=y(Tt.internalFormat,Ct,ht,Tt.colorSpace,U.isXRRenderTarget===!0),zt=gt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Mt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,G.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(G.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),dt(n.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)pt(G.__webglFramebuffer[st][Tt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt);else pt(G.__webglFramebuffer[st],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);x(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let st=0,Tt=nt.length;st<Tt;st++){let Ct=nt[st],ht=i.get(Ct),Mt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),dt(Mt,Ct),pt(G.__webglFramebuffer,U,Ct,n.COLOR_ATTACHMENT0+st,Mt,0),x(Ct)&&p(Mt)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(st=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,Y.__webglTexture),dt(st,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)pt(G.__webglFramebuffer[Tt],U,T,n.COLOR_ATTACHMENT0,st,Tt);else pt(G.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,st,0);x(T)&&p(st),e.unbindTexture()}U.depthBuffer&&H(U)}function it(U){let T=U.textures;for(let G=0,Y=T.length;G<Y;G++){let nt=T[G];if(x(nt)){let Z=b(U),yt=i.get(nt).__webglTexture;e.bindTexture(Z,yt),p(Z),e.unbindTexture()}}}let et=[],K=[];function ct(U){if(U.samples>0){if(lt(U)===!1){let T=U.textures,G=U.width,Y=U.height,nt=n.COLOR_BUFFER_BIT,Z=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(U),st=T.length>1;if(st)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let Tt=U.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let ht=i.get(T[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,nt,n.NEAREST),c===!0&&(et.length=0,K.length=0,et.push(n.COLOR_ATTACHMENT0+Ct),U.depthBuffer&&U.resolveDepthBuffer===!1&&(et.push(Z),K.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let ht=i.get(T[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(U){return Math.min(s.maxSamples,U.samples)}function lt(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(U){let T=a.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Xt(U,T){let G=U.colorSpace,Y=U.format,nt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==gs&&G!==Ui&&(se.getTransfer(G)===fe?(Y!==Pn||nt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=B,this.setTexture2D=I,this.setTexture2DArray=R,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=ot,this.setupRenderTarget=N,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=lt}function Dx(n,t){function e(i,s=Ui){let r,a=se.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return n.BYTE;if(i===$l)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===tc)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===pi)return n.HALF_FLOAT;if(i===Ql)return n.ALPHA;if(i===th)return n.RGB;if(i===Pn)return n.RGBA;if(i===cr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===ic)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===eh)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===oc)return n.RGBA_INTEGER;if(i===Mo||i===bo||i===So||i===wo)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===cc||i===lc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===fc)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Rc||i===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:Ux,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new Sh,p={},b=e.getContextAttributes(),y=null,M=null,v=[],w=[],C=new Dt,P=null,_=new Ve;_.viewport=new Qt;let S=new Ve;S.viewport=new Qt;let D=[_,S],B=new Ha,A=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=v[$];return tt===void 0&&(tt=new dr,v[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=v[$];return tt===void 0&&(tt=new dr,v[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=v[$];return tt===void 0&&(tt=new dr,v[$]=tt),tt.getHandSpace()};function I($){let tt=w.indexOf($.inputSource);if(tt===-1)return;let pt=v[tt];pt!==void 0&&(pt.update($.inputSource,$.frame,l||a),pt.dispatchEvent({type:$.type,data:$.inputSource}))}function R(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",k);for(let $=0;$<v.length;$++){let tt=w[$];tt!==null&&(w[$]=null,v[$].disconnect(tt))}A=null,E=null,x.reset();for(let $ in p)delete p[$];t.setRenderTarget(y),f=null,d=null,u=null,s=null,M=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",R),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ut=null,ft=null;b.depth&&(ft=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=b.stencil?wr:cr,ut=b.stencil?Sr:ns);let H={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(H),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new _n(d.textureWidth,d.textureHeight,{format:Pn,type:In,depthTexture:new ws(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k($){for(let tt=0;tt<$.removed.length;tt++){let pt=$.removed[tt],ut=w.indexOf(pt);ut>=0&&(w[ut]=null,v[ut].disconnect(pt))}for(let tt=0;tt<$.added.length;tt++){let pt=$.added[tt],ut=w.indexOf(pt);if(ut===-1){for(let H=0;H<v.length;H++)if(H>=w.length){w.push(pt),ut=H;break}else if(w[H]===null){w[H]=pt,ut=H;break}if(ut===-1)break}let ft=v[ut];ft&&ft.connect(pt)}}let F=new O,z=new O;function q($,tt,pt){F.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(pt.matrixWorld);let ut=F.distanceTo(z),ft=tt.projectionMatrix.elements,H=pt.projectionMatrix.elements,ot=ft[14]/(ft[10]-1),N=ft[14]/(ft[10]+1),it=(ft[9]+1)/ft[5],et=(ft[9]-1)/ft[5],K=(ft[8]-1)/ft[0],ct=(H[8]+1)/H[0],gt=ot*K,lt=ot*ct,St=ut/(-K+ct),Xt=St*-K;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Xt),$.translateZ(St),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ft[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let kt=ot+St,U=N+St,T=gt-Xt,G=lt+(ut-Xt),Y=it*N/U*kt,nt=et*N/U*kt;$.projectionMatrix.makePerspective(T,G,Y,nt,kt,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,pt=$.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),B.near=S.near=_.near=tt,B.far=S.far=_.far=pt,(A!==B.near||E!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),A=B.near,E=B.far),B.layers.mask=$.layers.mask|6,_.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;let ut=$.parent,ft=B.cameras;J(B,ut);for(let H=0;H<ft.length;H++)J(ft[H],ut);ft.length===2?q(B,_,S):B.projectionMatrix.copy(_.projectionMatrix),dt($,B,ut)};function dt($,tt,pt){pt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=lr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function($){return p[$]};let wt=null;function It($,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;pt.length!==B.cameras.length&&(B.cameras.length=0,ut=!0);for(let N=0;N<pt.length;N++){let it=pt[N],et=null;if(f!==null)et=f.getViewport(it);else{let ct=u.getViewSubImage(d,it);et=ct.viewport,N===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let K=D[N];K===void 0&&(K=new Ve,K.layers.enable(N),K.viewport=new Qt,D[N]=K),K.matrix.fromArray(it.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(it.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(et.x,et.y,et.width,et.height),N===0&&(B.matrix.copy(K.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ut===!0&&B.cameras.push(K)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let N=u.getDepthInformation(pt[0]);N&&N.isValid&&N.texture&&x.init(N,s.renderState)}if(ft&&ft.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<pt.length;N++){let it=pt[N].camera;if(it){let et=p[it];et||(et=new uo,p[it]=et);let K=u.getCameraImage(it);et.sourceTexture=K}}}}for(let pt=0;pt<v.length;pt++){let ut=w[pt],ft=v[pt];ut!==null&&ft!==void 0&&ft.update(ut,tt,l||a)}wt&&wt($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Pt=new Qf;Pt.setAnimationLoop(It),this.setAnimationLoop=function($){wt=$},this.dispose=function(){}}},Ls=new vn,Fx=new Zt;function Bx(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,oh(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,b,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,b,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===je&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===je&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=t.get(p),y=b.envMap,M=b.envMapRotation;y&&(x.envMap.value=y,Ls.copy(M),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),x.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Ls)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,b,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let b=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ox(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let M=y.program;i.uniformBlockBinding(b,M)}function l(b,y){let M=s[b.id];M===void 0&&(m(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",x));let v=y.program;i.updateUBOMapping(b,v);let w=t.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let M=n.createBuffer(),v=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],M=b.uniforms,v=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=M.length;w<C;w++){let P=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,S=P.length;_<S;_++){let D=P[_];if(f(D,w,_,v)===!0){let B=D.__offset,A=Array.isArray(D.value)?D.value:[D.value],E=0;for(let I=0;I<A.length;I++){let R=A[I],k=g(R);typeof R=="number"||typeof R=="boolean"?(D.__data[0]=R,n.bufferSubData(n.UNIFORM_BUFFER,B+E,D.__data)):R.isMatrix3?(D.__data[0]=R.elements[0],D.__data[1]=R.elements[1],D.__data[2]=R.elements[2],D.__data[3]=0,D.__data[4]=R.elements[3],D.__data[5]=R.elements[4],D.__data[6]=R.elements[5],D.__data[7]=0,D.__data[8]=R.elements[6],D.__data[9]=R.elements[7],D.__data[10]=R.elements[8],D.__data[11]=0):(R.toArray(D.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,y,M,v){let w=b.value,C=y+"_"+M;if(v[C]===void 0)return typeof w=="number"||typeof w=="boolean"?v[C]=w:v[C]=w.clone(),!0;{let P=v[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return v[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function m(b){let y=b.uniforms,M=0,v=16;for(let C=0,P=y.length;C<P;C++){let _=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,D=_.length;S<D;S++){let B=_[S],A=Array.isArray(B.value)?B.value:[B.value];for(let E=0,I=A.length;E<I;E++){let R=A[E],k=g(R),F=M%v,z=F%k.boundary,q=F+z;M+=z,q!==0&&v-q<k.storage&&(M+=v-q),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=k.storage}}}let w=M%v;return w>0&&(M+=v-w),b.__size=M,b.__cache={},this}function g(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function x(b){let y=b.target;y.removeEventListener("dispose",x);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Gc=class{constructor(t={}){let{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,v=!1;this._outputColorSpace=Je;let w=0,C=0,P=null,_=-1,S=null,D=new Qt,B=new Qt,A=null,E=new Bt(0),I=0,R=e.width,k=e.height,F=1,z=null,q=null,J=new Qt(0,0,R,k),dt=new Qt(0,0,R,k),wt=!1,It=new gr,Pt=!1,$=!1,tt=new Zt,pt=new O,ut=new Qt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function ot(){return P===null?F:1}let N=i;function it(L,W){return e.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let W="webgl2";if(N=it(W,L),N===null)throw it(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let et,K,ct,gt,lt,St,Xt,kt,U,T,G,Y,nt,Z,yt,st,Tt,Ct,ht,Mt,zt,Lt,Et,qt;function V(){et=new ng(N),et.init(),Lt=new Dx(N,et),K=new J1(N,et,t,Lt),ct=new Px(N,et),K.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),gt=new rg(N),lt=new _x,St=new Lx(N,et,ct,lt,K,Lt,gt),Xt=new j1(M),kt=new eg(M),U=new um(N),Et=new Y1(N,U),T=new ig(N,U,gt,Et),G=new ag(N,T,U,gt),ht=new og(N,K,St),st=new $1(lt),Y=new xx(M,Xt,kt,et,K,Et,st),nt=new Bx(M,lt),Z=new yx,yt=new Ex(et),Ct=new q1(M,Xt,kt,ct,G,f,c),Tt=new Rx(M,G,K),qt=new Ox(N,gt,K,ct),Mt=new Z1(N,et,gt),zt=new sg(N,et,gt),gt.programs=Y.programs,M.capabilities=K,M.extensions=et,M.properties=lt,M.renderLists=Z,M.shadowMap=Tt,M.state=ct,M.info=gt}V();let mt=new wh(M,N);this.xr=mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(R,k,!1))},this.getSize=function(L){return L.set(R,k)},this.setSize=function(L,W,j=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=L,k=W,e.width=Math.floor(L*F),e.height=Math.floor(W*F),j===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(R*F,k*F).floor()},this.setDrawingBufferSize=function(L,W,j){R=L,k=W,F=j,e.width=Math.floor(L*j),e.height=Math.floor(W*j),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(J)},this.setViewport=function(L,W,j,Q){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,W,j,Q),ct.viewport(D.copy(J).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(dt)},this.setScissor=function(L,W,j,Q){L.isVector4?dt.set(L.x,L.y,L.z,L.w):dt.set(L,W,j,Q),ct.scissor(B.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(L){ct.setScissorTest(wt=L)},this.setOpaqueSort=function(L){z=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,j=!0){let Q=0;if(L){let X=!1;if(P!==null){let _t=P.texture.format;X=_t===oc||_t===rc||_t===sc}if(X){let _t=P.texture.type,Rt=_t===In||_t===ns||_t===br||_t===Sr||_t===ec||_t===nc,Ot=Ct.getClearColor(),Nt=Ct.getClearAlpha(),Wt=Ot.r,Yt=Ot.g,Gt=Ot.b;Rt?(m[0]=Wt,m[1]=Yt,m[2]=Gt,m[3]=Nt,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Wt,g[1]=Yt,g[2]=Gt,g[3]=Nt,N.clearBufferiv(N.COLOR,0,g))}else Q|=N.COLOR_BUFFER_BIT}W&&(Q|=N.DEPTH_BUFFER_BIT),j&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct.dispose(),Z.dispose(),yt.dispose(),lt.dispose(),Xt.dispose(),kt.dispose(),G.dispose(),Et.dispose(),qt.dispose(),Y.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",pn),mt.removeEventListener("sessionend",zi),mn.stop()};function bt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let L=gt.autoReset,W=Tt.enabled,j=Tt.autoUpdate,Q=Tt.needsUpdate,X=Tt.type;V(),gt.autoReset=L,Tt.enabled=W,Tt.autoUpdate=j,Tt.needsUpdate=Q,Tt.type=X}function xt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function at(L){let W=L.target;W.removeEventListener("dispose",at),vt(W)}function vt(L){Vt(L),lt.remove(L)}function Vt(L){let W=lt.get(L).programs;W!==void 0&&(W.forEach(function(j){Y.releaseProgram(j)}),L.isShaderMaterial&&Y.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,j,Q,X,_t){W===null&&(W=ft);let Rt=X.isMesh&&X.matrixWorld.determinant()<0,Ot=Br(L,W,j,Q,X);ct.setMaterial(Q,Rt);let Nt=j.index,Wt=1;if(Q.wireframe===!0){if(Nt=T.getWireframeAttribute(j),Nt===void 0)return;Wt=2}let Yt=j.drawRange,Gt=j.attributes.position,ee=Yt.start*Wt,pe=(Yt.start+Yt.count)*Wt;_t!==null&&(ee=Math.max(ee,_t.start*Wt),pe=Math.min(pe,(_t.start+_t.count)*Wt)),Nt!==null?(ee=Math.max(ee,0),pe=Math.min(pe,Nt.count)):Gt!=null&&(ee=Math.max(ee,0),pe=Math.min(pe,Gt.count));let Pe=pe-ee;if(Pe<0||Pe===1/0)return;Et.setup(X,Q,Ot,j,Nt);let Me,ve=Mt;if(Nt!==null&&(Me=U.get(Nt),ve=zt,ve.setIndex(Me)),X.isMesh)Q.wireframe===!0?(ct.setLineWidth(Q.wireframeLinewidth*ot()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if(X.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),ct.setLineWidth(Ht*ot()),X.isLineSegments?ve.setMode(N.LINES):X.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else X.isPoints?ve.setMode(N.POINTS):X.isSprite&&ve.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ht=X._multiDrawStarts,Ae=X._multiDrawCounts,re=X._multiDrawCount,wn=Nt?U.get(Nt).bytesPerElement:1,Vs=lt.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<re;Tn++)Vs.setValue(N,"_gl_DrawID",Tn),ve.render(Ht[Tn]/wn,Ae[Tn])}else if(X.isInstancedMesh)ve.renderInstances(ee,Pe,X.count);else if(j.isInstancedBufferGeometry){let Ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,Ht);ve.renderInstances(ee,Pe,Ae)}else ve.render(ee,Pe)};function ie(L,W,j){L.transparent===!0&&L.side===ke&&L.forceSinglePass===!1?(L.side=je,L.needsUpdate=!0,Sn(L,W,j),L.side=Cn,L.needsUpdate=!0,Sn(L,W,j),L.side=ke):Sn(L,W,j)}this.compile=function(L,W,j=null){j===null&&(j=L),p=yt.get(j),p.init(W),y.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),L!==j&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Q=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let Ot=_t[Rt];ie(Ot,j,X),Q.add(Ot)}else ie(_t,j,X),Q.add(_t)}),p=y.pop(),Q},this.compileAsync=function(L,W,j=null){let Q=this.compile(L,W,j);return new Promise(X=>{function _t(){if(Q.forEach(function(Rt){lt.get(Rt).currentProgram.isReady()&&Q.delete(Rt)}),Q.size===0){X(L);return}setTimeout(_t,10)}et.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Kt=null;function en(L){Kt&&Kt(L)}function pn(){mn.stop()}function zi(){mn.start()}let mn=new Qf;mn.setAnimationLoop(en),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(L){Kt=L,mt.setAnimationLoop(L),L===null?mn.stop():mn.start()},mt.addEventListener("sessionstart",pn),mt.addEventListener("sessionend",zi),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,W,P),p=yt.get(L,y.length),p.init(W),y.push(p),tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),It.setFromProjectionMatrix(tt,ti,W.reversedDepth),$=this.localClippingEnabled,Pt=st.init(this.clippingPlanes,$),x=Z.get(L,b.length),x.init(),b.push(x),mt.enabled===!0&&mt.isPresenting===!0){let _t=M.xr.getDepthSensingMesh();_t!==null&&ai(_t,W,-1/0,M.sortObjects)}ai(L,W,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(z,q),H=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,H&&Ct.addToRenderList(x,L),this.info.render.frame++,Pt===!0&&st.beginShadows();let j=p.state.shadowsArray;Tt.render(j,L,W),Pt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=x.opaque,X=x.transmissive;if(p.setupLights(),W.isArrayCamera){let _t=W.cameras;if(X.length>0)for(let Rt=0,Ot=_t.length;Rt<Ot;Rt++){let Nt=_t[Rt];ci(Q,X,L,Nt)}H&&Ct.render(L);for(let Rt=0,Ot=_t.length;Rt<Ot;Rt++){let Nt=_t[Rt];_i(x,L,Nt,Nt.viewport)}}else X.length>0&&ci(Q,X,L,W),H&&Ct.render(L),_i(x,L,W);P!==null&&C===0&&(St.updateMultisampleRenderTarget(P),St.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(M,L,W),Et.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Pt===!0&&st.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function ai(L,W,j,Q){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||It.intersectsSprite(L)){Q&&ut.setFromMatrixPosition(L.matrixWorld).applyMatrix4(tt);let Rt=G.update(L),Ot=L.material;Ot.visible&&x.push(L,Rt,Ot,j,ut.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||It.intersectsObject(L))){let Rt=G.update(L),Ot=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ut.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ut.copy(Rt.boundingSphere.center)),ut.applyMatrix4(L.matrixWorld).applyMatrix4(tt)),Array.isArray(Ot)){let Nt=Rt.groups;for(let Wt=0,Yt=Nt.length;Wt<Yt;Wt++){let Gt=Nt[Wt],ee=Ot[Gt.materialIndex];ee&&ee.visible&&x.push(L,Rt,ee,j,ut.z,Gt)}}else Ot.visible&&x.push(L,Rt,Ot,j,ut.z,null)}}let _t=L.children;for(let Rt=0,Ot=_t.length;Rt<Ot;Rt++)ai(_t[Rt],W,j,Q)}function _i(L,W,j,Q){let X=L.opaque,_t=L.transmissive,Rt=L.transparent;p.setupLightsView(j),Pt===!0&&st.setGlobalState(M.clippingPlanes,j),Q&&ct.viewport(D.copy(Q)),X.length>0&&Jn(X,W,j),_t.length>0&&Jn(_t,W,j),Rt.length>0&&Jn(Rt,W,j),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ci(L,W,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new _n(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?pi:In,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let _t=p.state.transmissionRenderTarget[Q.id],Rt=Q.viewport||D;_t.setSize(Rt.z*M.transmissionResolutionScale,Rt.w*M.transmissionResolutionScale);let Ot=M.getRenderTarget(),Nt=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(E),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),H&&Ct.render(j);let Yt=M.toneMapping;M.toneMapping=Di;let Gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),Pt===!0&&st.setGlobalState(M.clippingPlanes,Q),Jn(L,j,Q),St.updateMultisampleRenderTarget(_t),St.updateRenderTargetMipmap(_t),et.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let pe=0,Pe=W.length;pe<Pe;pe++){let Me=W[pe],ve=Me.object,Ht=Me.geometry,Ae=Me.material,re=Me.group;if(Ae.side===ke&&ve.layers.test(Q.layers)){let wn=Ae.side;Ae.side=je,Ae.needsUpdate=!0,vi(ve,j,Q,Ht,Ae,re),Ae.side=wn,Ae.needsUpdate=!0,ee=!0}}ee===!0&&(St.updateMultisampleRenderTarget(_t),St.updateRenderTargetMipmap(_t))}M.setRenderTarget(Ot,Nt,Wt),M.setClearColor(E,I),Gt!==void 0&&(Q.viewport=Gt),M.toneMapping=Yt}function Jn(L,W,j){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_t=L.length;X<_t;X++){let Rt=L[X],Ot=Rt.object,Nt=Rt.geometry,Wt=Rt.group,Yt=Rt.material;Yt.allowOverride===!0&&Q!==null&&(Yt=Q),Ot.layers.test(j.layers)&&vi(Ot,W,j,Nt,Yt,Wt)}}function vi(L,W,j,Q,X,_t){L.onBeforeRender(M,W,j,Q,X,_t),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(M,W,j,Q,L,_t),X.transparent===!0&&X.side===ke&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,M.renderBufferDirect(j,W,Q,X,L,_t),X.side=Cn,X.needsUpdate=!0,M.renderBufferDirect(j,W,Q,X,L,_t),X.side=ke):M.renderBufferDirect(j,W,Q,X,L,_t),L.onAfterRender(M,W,j,Q,X,_t)}function Sn(L,W,j){W.isScene!==!0&&(W=ft);let Q=lt.get(L),X=p.state.lights,_t=p.state.shadowsArray,Rt=X.state.version,Ot=Y.getParameters(L,X.state,_t,W,j),Nt=Y.getProgramCacheKey(Ot),Wt=Q.programs;Q.environment=L.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(L.isMeshStandardMaterial?kt:Xt).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",at),Wt=new Map,Q.programs=Wt);let Yt=Wt.get(Nt);if(Yt!==void 0){if(Q.currentProgram===Yt&&Q.lightsStateVersion===Rt)return Gi(L,Ot),Yt}else Ot.uniforms=Y.getUniforms(L),L.onBeforeCompile(Ot,M),Yt=Y.acquireProgram(Ot,Nt),Wt.set(Nt,Yt),Q.uniforms=Ot.uniforms;let Gt=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=st.uniform),Gi(L,Ot),Q.needsLights=Fo(L),Q.lightsStateVersion=Rt,Q.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.lightProbe.value=X.state.probe,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.directionalShadowMap.value=X.state.directionalShadowMap,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotShadowMap.value=X.state.spotShadowMap,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMap.value=X.state.pointShadowMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Yt,Q.uniformsList=null,Yt}function Vi(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Ar.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Gi(L,W){let j=lt.get(L);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Br(L,W,j,Q,X){W.isScene!==!0&&(W=ft),St.resetTextureUnits();let _t=W.fog,Rt=Q.isMeshStandardMaterial?W.environment:null,Ot=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,Nt=(Q.isMeshStandardMaterial?kt:Xt).get(Q.envMap||Rt),Wt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Yt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!j.morphAttributes.position,ee=!!j.morphAttributes.normal,pe=!!j.morphAttributes.color,Pe=Di;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pe=M.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ve=Me!==void 0?Me.length:0,Ht=lt.get(Q),Ae=p.state.lights;if(Pt===!0&&($===!0||L!==S)){let hn=L===S&&Q.id===_;st.setState(Q,L,hn)}let re=!1;Q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ae.state.version||Ht.outputColorSpace!==Ot||X.isBatchedMesh&&Ht.batching===!1||!X.isBatchedMesh&&Ht.batching===!0||X.isBatchedMesh&&Ht.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ht.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ht.instancing===!1||!X.isInstancedMesh&&Ht.instancing===!0||X.isSkinnedMesh&&Ht.skinning===!1||!X.isSkinnedMesh&&Ht.skinning===!0||X.isInstancedMesh&&Ht.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ht.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ht.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ht.instancingMorph===!1&&X.morphTexture!==null||Ht.envMap!==Nt||Q.fog===!0&&Ht.fog!==_t||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==st.numPlanes||Ht.numIntersection!==st.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Yt||Ht.morphTargets!==Gt||Ht.morphNormals!==ee||Ht.morphColors!==pe||Ht.toneMapping!==Pe||Ht.morphTargetsCount!==ve)&&(re=!0):(re=!0,Ht.__version=Q.version);let wn=Ht.currentProgram;re===!0&&(wn=Sn(Q,W,X));let Vs=!1,Tn=!1,kr=!1,Ce=wn.getUniforms(),Fn=Ht.uniforms;if(ct.useProgram(wn.program)&&(Vs=!0,Tn=!0,kr=!0),Q.id!==_&&(_=Q.id,Tn=!0),Vs||S!==L){ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ce.setValue(N,"projectionMatrix",L.projectionMatrix),Ce.setValue(N,"viewMatrix",L.matrixWorldInverse);let gn=Ce.map.cameraPosition;gn!==void 0&&gn.setValue(N,pt.setFromMatrixPosition(L.matrixWorld)),K.logarithmicDepthBuffer&&Ce.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ce.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Tn=!0,kr=!0)}if(X.isSkinnedMesh){Ce.setOptional(N,X,"bindMatrix"),Ce.setOptional(N,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ce.setValue(N,"boneTexture",hn.boneTexture,St))}X.isBatchedMesh&&(Ce.setOptional(N,X,"batchingTexture"),Ce.setValue(N,"batchingTexture",X._matricesTexture,St),Ce.setOptional(N,X,"batchingIdTexture"),Ce.setValue(N,"batchingIdTexture",X._indirectTexture,St),Ce.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Ce.setValue(N,"batchingColorTexture",X._colorsTexture,St));let Bn=j.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ht.update(X,j,wn),(Tn||Ht.receiveShadow!==X.receiveShadow)&&(Ht.receiveShadow=X.receiveShadow,Ce.setValue(N,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=Nt,Fn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Fn.envMapIntensity.value=W.environmentIntensity),Tn&&(Ce.setValue(N,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&el(Fn,kr),_t&&Q.fog===!0&&nt.refreshFogUniforms(Fn,_t),nt.refreshMaterialUniforms(Fn,Q,F,k,p.state.transmissionRenderTarget[L.id]),Ar.upload(N,Vi(Ht),Fn,St)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ar.upload(N,Vi(Ht),Fn,St),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ce.setValue(N,"center",X.center),Ce.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ce.setValue(N,"normalMatrix",X.normalMatrix),Ce.setValue(N,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let hn=Q.uniformsGroups;for(let gn=0,nl=hn.length;gn<nl;gn++){let cs=hn[gn];qt.update(cs,wn),qt.bind(cs,wn)}}return wn}function el(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Fo(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,W,j){let Q=lt.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),lt.get(L.texture).__webglTexture=W,lt.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let j=lt.get(L);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let Bo=N.createFramebuffer();this.setRenderTarget=function(L,W=0,j=0){P=L,w=W,C=j;let Q=!0,X=null,_t=!1,Rt=!1;if(L){let Nt=lt.get(L);if(Nt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Nt.__webglFramebuffer===void 0)St.setupRenderTarget(L);else if(Nt.__hasExternalTextures)St.rebindTextures(L,lt.get(L.texture).__webglTexture,lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Gt=L.depthTexture;if(Nt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(L.width!==Gt.image.width||L.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(L)}}let Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);let Yt=lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?X=Yt[W][j]:X=Yt[W],_t=!0):L.samples>0&&St.useMultisampledRTT(L)===!1?X=lt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[j]:X=Yt,D.copy(L.viewport),B.copy(L.scissor),A=L.scissorTest}else D.copy(J).multiplyScalar(F).floor(),B.copy(dt).multiplyScalar(F).floor(),A=wt;if(j!==0&&(X=Bo),ct.bindFramebuffer(N.FRAMEBUFFER,X)&&Q&&ct.drawBuffers(L,X),ct.viewport(D),ct.scissor(B),ct.setScissorTest(A),_t){let Nt=lt.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,j)}else if(Rt){let Nt=W;for(let Wt=0;Wt<L.textures.length;Wt++){let Yt=lt.get(L.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,j,Nt)}}else if(L!==null&&j!==0){let Nt=lt.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(L,W,j,Q,X,_t,Rt,Ot=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){ct.bindFramebuffer(N.FRAMEBUFFER,Nt);try{let Wt=L.textures[Ot],Yt=Wt.format,Gt=Wt.type;if(!K.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-Q&&j>=0&&j<=L.height-X&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(W,j,Q,X,Lt.convert(Yt),Lt.convert(Gt),_t))}finally{let Wt=P!==null?lt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,W,j,Q,X,_t,Rt,Ot=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt)if(W>=0&&W<=L.width-Q&&j>=0&&j<=L.height-X){ct.bindFramebuffer(N.FRAMEBUFFER,Nt);let Wt=L.textures[Ot],Yt=Wt.format,Gt=Wt.type;if(!K.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.bufferData(N.PIXEL_PACK_BUFFER,_t.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot),N.readPixels(W,j,Q,X,Lt.convert(Yt),Lt.convert(Gt),0);let pe=P!==null?lt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(N.FRAMEBUFFER,pe);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ef(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_t),N.deleteBuffer(ee),N.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(L.image.width*Q),_t=Math.floor(L.image.height*Q),Rt=W!==null?W.x:0,Ot=W!==null?W.y:0;St.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Rt,Ot,X,_t),ct.unbindTexture()};let Or=N.createFramebuffer(),Zd=N.createFramebuffer();this.copyTextureToTexture=function(L,W,j=null,Q=null,X=0,_t=null){_t===null&&(X!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=X,X=0):_t=0);let Rt,Ot,Nt,Wt,Yt,Gt,ee,pe,Pe,Me=L.isCompressedTexture?L.mipmaps[_t]:L.image;if(j!==null)Rt=j.max.x-j.min.x,Ot=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Yt=j.min.y,Gt=j.isBox3?j.min.z:0;else{let Bn=Math.pow(2,-X);Rt=Math.floor(Me.width*Bn),Ot=Math.floor(Me.height*Bn),L.isDataArrayTexture?Nt=Me.depth:L.isData3DTexture?Nt=Math.floor(Me.depth*Bn):Nt=1,Wt=0,Yt=0,Gt=0}Q!==null?(ee=Q.x,pe=Q.y,Pe=Q.z):(ee=0,pe=0,Pe=0);let ve=Lt.convert(W.format),Ht=Lt.convert(W.type),Ae;W.isData3DTexture?(St.setTexture3D(W,0),Ae=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(St.setTexture2DArray(W,0),Ae=N.TEXTURE_2D_ARRAY):(St.setTexture2D(W,0),Ae=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let re=N.getParameter(N.UNPACK_ROW_LENGTH),wn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Vs=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),kr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);let Ce=L.isDataArrayTexture||L.isData3DTexture,Fn=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Bn=lt.get(L),hn=lt.get(W),gn=lt.get(Bn.__renderTarget),nl=lt.get(hn.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,gn.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let cs=0;cs<Nt;cs++)Ce&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(L).__webglTexture,X,Gt+cs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(W).__webglTexture,_t,Pe+cs)),N.blitFramebuffer(Wt,Yt,Rt,Ot,ee,pe,Rt,Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||lt.has(L)){let Bn=lt.get(L),hn=lt.get(W);ct.bindFramebuffer(N.READ_FRAMEBUFFER,Or),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zd);for(let gn=0;gn<Nt;gn++)Ce?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bn.__webglTexture,X,Gt+gn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bn.__webglTexture,X),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hn.__webglTexture,_t,Pe+gn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hn.__webglTexture,_t),X!==0?N.blitFramebuffer(Wt,Yt,Rt,Ot,ee,pe,Rt,Ot,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Ae,_t,ee,pe,Pe+gn,Wt,Yt,Rt,Ot):N.copyTexSubImage2D(Ae,_t,ee,pe,Wt,Yt,Rt,Ot);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Ae,_t,ee,pe,Pe,Rt,Ot,Nt,ve,Ht,Me.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,_t,ee,pe,Pe,Rt,Ot,Nt,ve,Me.data):N.texSubImage3D(Ae,_t,ee,pe,Pe,Rt,Ot,Nt,ve,Ht,Me):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_t,ee,pe,Rt,Ot,ve,Ht,Me.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_t,ee,pe,Me.width,Me.height,ve,Me.data):N.texSubImage2D(N.TEXTURE_2D,_t,ee,pe,Rt,Ot,ve,Ht,Me);N.pixelStorei(N.UNPACK_ROW_LENGTH,re),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),_t===0&&W.generateMipmaps&&N.generateMipmap(Ae),ct.unbindTexture()},this.initRenderTarget=function(L){lt.get(L).__webglFramebuffer===void 0&&St.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?St.setTextureCube(L,0):L.isData3DTexture?St.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?St.setTexture2DArray(L,0):St.setTexture2D(L,0),ct.unbindTexture()},this.resetState=function(){w=0,C=0,P=null,ct.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ao=class n extends Re{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ve;let i=this,s=e.color!==void 0?new Bt(e.color):new Bt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new kn,u=new O,d=new O,f=new O,m=new Zt,g=new O(0,0,-1),x=new Qt,p=new O,b=new O,y=new Qt,M=new Zt,v=this.camera,w=new _n(r,a,{samples:l,type:pi}),C=new Ge({name:c.name!==void 0?c.name:"unspecified",uniforms:Bc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=w.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=M,this.material=C,this.onBeforeRender=function(P,_,S){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),b.subVectors(d,g),b.reflect(u).negate(),b.add(d),v.position.copy(p),v.up.set(0,1,0),v.up.applyMatrix4(m),v.up.reflect(u),v.lookAt(b),v.far=S.far,v.updateMatrixWorld(),v.projectionMatrix.copy(S.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(v.projectionMatrix),M.multiply(v.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(v.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=v.projectionMatrix;y.x=(Math.sign(x.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(x.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14],x.multiplyScalar(2/x.dot(y)),B.elements[2]=x.x,B.elements[6]=x.y,B.elements[10]=x.z+1-o,B.elements[14]=x.w,i.visible=!1;let A=P.getRenderTarget(),E=P.xr.enabled,I=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(_,v),P.xr.enabled=E,P.shadowMap.autoUpdate=I,P.setRenderTarget(A);let R=S.viewport;R!==void 0&&P.state.viewport(R),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Ao.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Rr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new de,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let m=sd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function sd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Se(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let g=h.getComponent(d,m);o.setComponent(d+u,m,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ft=Math.PI,ae=Ft*2,rd=Ft/180;function od(n=351){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var L2=od();function Co(n,t=!1){let e=new $e(n);return e.colorSpace=Je,e.wrapS=e.wrapT=ar,e.magFilter=t?on:dn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function kx(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new ho(n)}var ad=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic","indigo","bond","ivory","via","die","chrono","cell","register"],cd=ad,Wc=class{constructor(t,e,i){this.scene=t,this.images=e,this.key=i,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=kx(),this.r=od(i.charCodeAt(0)*17+i.length),this.cube=new me,this.bill=new cn}tex(t){return this.maps[t]||(this.maps[t]=Co(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let i=ad.indexOf(e),s;if(i<0)s=new Ye({vertexColors:!0});else{let r=i>=18&&i<27,a={vertexColors:!0,map:this.tex(t),side:r?ke:Cn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut","indigo","bond","ivory","via","die","chrono"].includes(t)?s=new Ne({...a,specular:t==="brass"?9793084:4602939,shininess:26}):s=new Ye(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial","cell","die","chrono"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,i,s,r,a=1,o=1,c=1,l=[0,0,0],h=[1,1],u=16777215,d=!0){let f=typeof e=="number"?"flat":e;f==="flat"&&(u=e);let m=f+Number(d);this.groups.has(m)||this.groups.set(m,{type:f,casts:d,geos:[]});let g=t.index?t.toNonIndexed():t.clone(),{uv:x,position:p}=g.attributes,b=new Float32Array(p.count*3),y=new Bt(u);for(let M=0;M<p.count;M++)b[M*3]=y.r,b[M*3+1]=y.g,b[M*3+2]=y.b,x.setXY(M,x.getX(M)*h[0],x.getY(M)*h[1]);g.setAttribute("color",new Se(b,3)),g.scale(a,o,c),g.applyMatrix4(new Zt().makeRotationFromEuler(new vn(...l,"YXZ"))),g.translate(i,s,r),this.groups.get(m).geos.push(g)}box(t,e,i,s,r,a,o,c=[0,0,0],l=[1,1],h=16777215,u=!0){this.put(this.cube,o,t,e,i,s,r,a,c,l,h,u)}panel(t,e,i,s,r,a,o=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,a,t,e,i,s,r,1,o,c,l,h)}floor(t,e,i,s,r,a=1,o=1,c=0,l=16777215){this.panel(t,c,e,i,s,r,[-Ft/2,0,0],[a,o],l)}cyl(t,e,i,s,r,a,o=s,c=12,l=[0,0,0],h=!0){this.put(new zn(o,s,r,c),a,t,e,i,1,1,1,l,[1,1],16777215,h)}hoop(t,e,i,s,r,a,o=0,c=0,l=ae){this.put(new fi(s,r,6,Math.max(16,Math.ceil(l*6)),l),a,t,e,i,1,1,1,[o,c,0])}beam(t,e,i,s){let r=new O(...t),a=new O(...e),o=a.clone().sub(r),c=new zn(i,i*1.1,o.length(),7);c.applyQuaternion(new ei().setFromUnitVectors(new O(0,1,0),o.normalize()));let l=r.lerp(a,.5);this.put(c,s,l.x,l.y,l.z)}mesh(t,e,i,s,r,a=!1){let o=new Re(t,e);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(t,e,i,s,r,a=.6){let o=new Ms(new ji({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Hn,opacity:a,fog:!1}));return o.position.set(t,e,i),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(c=>o.material.opacity=a*(.94+.06*Math.sin(4*c+t*9))),o}contact(t,e,i,s,r,a=.64){let o=this.mesh(this.bill,new Oe({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),t,e+.018,i);return o.scale.set(s,r,1),o.rotation.x=-Ft/2,o}lamp(t,e,i,s,r,a,o=.07){let c=new go(s,r,a,1.65);return c.position.set(t,e,i),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+o*Math.sin(2*l+t*8)+o*.38*Math.cos(6*l))),c}luminous(t,e,i,s,r,a=1.4){return this.mesh(t,new Oe({color:new Bt(r).multiplyScalar(a)}),e,i,s)}finish(){for(let{type:t,geos:e,casts:i}of this.groups.values()){let s=this.mesh(Rr(e,!1),this.surface(t),0,0,0,i);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var Ir=14788180,Xc=2636100,Pr=9658415,qc=class extends Wc{plant(t,e,i,s,r="leaves",a=!0){let o=a?3:1;for(let c=0;c<o;c++)this.panel(t,e+c*s*.045,i+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,i,s="leaves",r=0){this.cyl(t,r+i*.29,e,i*.067,i*.6,"wood",i*.035,9);for(let a=0;a<8;a++){let o=a*2.4,c=a/8,l=Math.cos(o)*i*c*.42,h=Math.sin(o)*i*c*.39,u=r+i*(.93-c*.38);this.beam([t,r+i*.31,e],[t+l,u,e+h],i*.03,5453611),this.plant(t+l,u,e+h,i*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,i*.88,i*.74)}pot(t,e,i=.8,s="pink",r=0){this.cyl(t,r+i*.26,e,i*.22,i*.52,11031089,i*.35),this.cyl(t,r+i*.49,e,i*.37,i*.1,16759153),this.plant(t,r+i*.78,e,i*1.22,s),r<.1&&this.contact(t,r,e,i*1.7,i)}lantern(t,e,i,s=1,r=0,a=!1){if(r){this.cyl(t,e+r*.5,i,.056*s,r,Xc);for(let[o,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+o,i,c*s,.13,Pr);e+=r}this.cyl(t,e,i,.23*s,.11*s,Xc,.17*s,6),this.cyl(t,e+.51*s,i,.33*s,.25*s,Xc,.07*s,6),this.cyl(t,e+.66*s,i,.065*s,.18*s,Ir,.025*s),this.luminous(new zn(.18*s,.125*s,.38*s,6),t,e+.22*s,i,16759880,3.6);for(let o=0;o<6;o++){let c=o*Ft/3;this.cyl(t+Math.cos(c)*.17*s,e+.22*s,i+Math.sin(c)*.17*s,.017*s,.39*s,Pr,.017*s,5)}this.glow(t,e+.2*s,i+.21*s,16755506,2.25*s,.88),a&&this.lamp(t,e+.18*s,i+.4*s,16750656,5.9*s,4.3*s)}column(t,e,i=5,s=.42,r="brick",a=0){this.cyl(t,a+i/2,e,s,i,r,s*.89,12);for(let[o,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,Ir],[.51,1.17,.13,r],[i-.41,1.23,.13,Ir],[i-.18,1.57,.31,r]])this.cyl(t,a+o,e,s*c,l,h,s*c,12)}rail(t,e,i,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((e-t)/1.8)),c=(e-t)/o,l=r?"wood":"brick";for(let h=0;h<=o;h++){let u=t+h*c;if(this.box(u,s+a*.55,i,.27,1.1*a,.26,l),this.box(u,s+a*1.16,i,.35,.087,.34,Ir),h===o)break;if(r)this.beam([u,s+.08,i],[u+c,s+a*.77,i],.044,Pr),this.beam([u,s+a*.77,i],[u+c,s+.08,i],.044,Pr);else for(let d=1;d<5;d++)this.cyl(u+c*d/5,s+a*.5,i,.068,a*.86,l,.052,7)}this.box((t+e)*.5,s+a*.88,i,e-t,.13,.18,l,[0,0,0],[o,1]),this.box((t+e)*.5,s+.07,i,e-t,.15,.24,l,[0,0,0],[o,1])}barrel(t,e,i=1,s=0){this.cyl(t,s+.43*i,e,.38*i,.86*i,"wood",.38*i);for(let r of[.1,.67,.84])this.cyl(t,s+r*i,e,.393*i,.054*i,Xc);this.cyl(t,s+.878*i,e,.334*i,.025,"wood"),this.contact(t,s,e,1.6*i,1.1*i)}stalls(t,e,i=!0){let s=i?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,Pr);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=t+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,e,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,e+.87,.35,.31,.062,o),this.cyl(a,2.024,e+.87,.177,.064,o,.177,12,[Ft*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,i,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*Ft/19;this.box(t+Math.cos(o)*s,e+Math.sin(o)*s,i,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(t,e,i+.19,s-.13,.037,Ir,0,0,Ft)}cog(t,e,i,s,r=.26,a=12683066){let o=new Ei;o.position.set(t,e,i),this.scene.add(o);let c=new Ne({color:a,specular:16763748,shininess:28}),l=[];function h(d,f=0,m=0){d.rotateZ(f),d.translate(Math.cos(f)*m,Math.sin(f)*m,0),l.push(d.index?d.toNonIndexed():d)}h(new fi(s*.86,s*.116,6,40)),h(new zn(.22*s,.22*s,.27*s,16).rotateX(Ft/2));for(let d=0;d<20;d++)h(new me(.18*s,.125*s,.16*s),ae*d/20,.982*s);for(let d=0;d<8;d++)h(new me(s*.7,.087*s,.13*s),Ft*d/4,s*.48);let u=new Re(Rr(l),c);return u.castShadow=u.receiveShadow=!0,o.add(u),this.effects.push(d=>o.rotation.z=d*r),o}gem(t,e,i,s,r=5435903){let a=this.luminous(new Gn(s),t,e,i,r,1.65);a.scale.y=1.76;let o=this.mesh(new Gn(s*1.04),new Oe({color:16772540,wireframe:!0}),t,e,i);o.scale.y=a.scale.y;let c=this.glow(t,e,i+.08,r,6*s);return this.effects.push(l=>{a.position.y=o.position.y=e+.08*Math.sin(l*2.35+t),a.rotation.y=o.rotation.y=l*1.6}),this.hoop(t,e-.19,i,s*1.42,.028,Ir,1.34),{core:a,halo:c}}wheel(t,e,i,s,r){let a=this.cog(t,e,i,s,r,9986866);for(let o=0;o<14;o++){let c=ae*o/14,l=this.mesh(new me(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),a.add(l)}return this.hoop(t,e,i+s*.2,s*.88,.074,Pr),a}water(t,e,i,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new Ao(new cn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,i),h.rotation.x=-Ft/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(u=>h.material.uniforms.clock.value=u);return}let c=new Ge({side:ke,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),l=this.mesh(new cn(s,r),c,t,e,i);l.rotation.x=a?0:-Ft/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function Lr(n,t,e,i,s,r,a,o){n.cyl(t,e+r*.5,i,s,r,a,s,12,[0,0,0],!1),n.cyl(t,e+r,i,s*1.13,.2,15182930,s*1.13),n.cyl(t,e+r+s*.8,i,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),n.cyl(t,e+r+s*1.8,i,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82;n.panel(t+Math.sin(l)*s,e+r-.95,i+Math.cos(l)*s,.47*s,.99,"window",[0,l,0])}}function Yc(n,t,e,i,s){let r=n.mesh(new yn(s,48),new Oe({map:n.tex("rose")}),t,e,i);n.hoop(t,e,i,s,.094,15182930);for(let a=0;a<3;a++){let o=n.mesh(new fi(s*(1.24+a*.13),.04,7,76),new Ne({color:15182930,emissive:10440469}),t,e,i,!0);n.effects.push(c=>o.rotation.set(.84+a*.81,c*.27+a*1.39,c*.45,"ZXY"))}n.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),n.glow(t,e,i+.2,4127487,s*2.69,.58)}var qn=14459988,Xn=9918253,Ln=5715501,ld=2437950,hd=1533817,ge=[0,0,0];function Eh(n,t,e,i,s=.76){n.cyl(t,e+s*.5,i,.086,s,"wood"),n.cyl(t,e+s,i,.123,.104,qn)}function Dn(n,t,e,i,s=0,r=.65){let a=Math.ceil(Math.abs(i-e)/1.6);for(let o=0;o<=a;o++)Eh(n,t,s,e+o*(i-e)/a,r);for(let o of[.28,.91])n.beam([t,s+r*o,e],[t,s+r*o,i],.053,Ln)}function Ns(n,t=0){for(let e of Ze[n.key].tiles.slice(t)){if(e.moving)continue;let{l:i,n:s,r,b:a,h:o,end:c,mat:l}=e,h=r-i,u=a-s,d=(r+i)/2,f=(a+s)/2,m=l==="wood"||l==="walnut",g=l==="moss"?"moss":n.key==="quay"?"quaywall":"brick";if(o===c){let b=m?.28:n.key==="spire"?o+5.65:n.key==="quay"?o+1.65:2.72;if(n.box(d,o-b/2-.019,f,h,b,u,m?"wood":g,ge,[Math.ceil(h/3),Math.ceil(b/3)]),n.floor(d,f,h,u,l,l==="indigo"?Math.ceil(h/2.6):h/(m?3:3.6),l==="indigo"?Math.ceil(u/2.6):u/(m?2.8:3.6),o),n.box(d,o-.12,a-.01,h,.21,.14,m?"wood":g,ge,[h/2,1]),m)for(let y of[i+.18,r-.18]){n.box(y,o-.19,f,.17,.33,u+.12,"wood",ge,[1,u/2.5]);for(let M=s+.2;M<a;M+=2.73)n.cyl(y,o-2.1,M,.128,4.2,"wood")}continue}let x=Math.ceil(Math.abs(o-c)/.158),p=u/x;for(let b=0;b<x;b++){let y=s+(b+.5)*p,M=ko(e,y)+.019,v=m?.29:M-c+.31;if(n.box(d,M-v/2,y,h,v,p+.002,l,ge,[Math.round(h/1.55),1]),n.box(d,M-.017,y+p*.5,h,.039,.037,b%4===0?qn:m?Xn:12558965),b%4===0)for(let w of[i+.19,r-.19])n.box(w,M+.008,y,.14,.011,p*.68,"brass")}for(let b of[i+.02,r-.02]){let y=Math.ceil(u/1.77);for(let M=0;M<=y;M++){let v=s+M*u/y;Eh(n,b,ko(e,v),v,.68)}for(let M of[.12,.62])n.beam([b,o+M,s],[b,c+M,a],M>.2?.064:.092,M>.2?qn:Ln)}}}function Ni(n,t,e,i,s,r,a,o=2){let c=a==="watch",l=a==="custom",h=l||a==="lab",u=c||a==="lab",d=s/2,f=o*2.62+.52,m=h?"greenroof":"clay",g=i-r/2,x=l?16698017:c?16768956:h?11062466:16769976;n.box(t,(e-1.92)*.5,g,s+.68,e+1.95,r+.46,"quaywall",ge,[2,2]),n.box(t,e-.27,i+.55,s+.63,.51,1.01,"quaywall",ge,[3,1]),n.box(t,e+f*.5-.07,g,s,f+.14,r,"lime",ge,[2,2],x),n.box(t,e+.33,g,s+.15,.66,r+.15,"quaywall",ge,[3,1]);for(let b=0;b<=o;b++){let y=e+(b?b*2.62+.4:.61);if(n.box(t,y,g,s+.25,.145,r+.26,"wood",ge,[3,1]),b>0&&b<o){n.panel(t,y+1.3,i+.097,s-.14,2.56,"bay",ge,[2,1]);for(let M of[-1,1])n.panel(t+M*(d+.02),y+1.31,g,r-.1,2.6,"bay",[0,M*Ft/2,0],[2,1])}}for(let b of[-1,1]){let y=t+b*(d-.09);for(let v of[i,g,i-r])n.box(y+b*.07,e+f*.5,v,.19,f,.19,"wood",ge,[1,3]);for(let v=0;v<3;v++){let w=i-r*(v+.5)/3;n.panel(y+b*.126,e+1.6,w,1.21,1.76,a==="pump"?"cell":"window",[0,b*Ft/2,0])}let M=t+b*(d+1)*.49;n.box(M,e+1.56,i+.14,d-1.1,2.4,.16,"wood"),n.panel(M,e+1.6,i+.231,d-1.27,2.2,a==="pump"?"cell":a==="lab"?"die":l?"register":u?"horology":"window"),n.box(M,e+.57,i+.34,d-1.06,.19,.56,"wood");for(let v=-1;v<=1;v++)n.plant(M+v*.52,e+.75,i+.61,.74,v===0||!u?"pink":"ivy",!1);n.box(M,e+2.82,i+.4,d-.69,.14,1.06,m,[.45,0,0],[1.8,1]),n.lantern(t+b*1.08,e+1.72,i+.48,.79);for(let v of[i+.17,i-r-.13])n.beam([y,e+2.19,v],[y-b*.88,e+2.99,v],.082,Ln);if(o>1)for(let v=0;v<3;v++)n.plant(M+(v-1)*.55,e+3.28,i+.34,1.15+v*.15,v===1?"pink":"ivy",!1)}n.panel(t,e+1.33,i+.14,2.05,2.6,a==="pump"?"lift":"portal"),n.arch(t,e+1.68,i+.19,1.01);for(let b=0;b<3;b++)n.box(t,e+.03+b*.073,i+.73-b*.22,2.34-.13*b,.092,.25,"brick",ge,[2,1]);let p=r*.37;for(let b of[-1,1]){n.box(t,e+f+p/2-.06,g+b*r*.25,s+.74,.19,r*.68+.64,m,[b*.64,0,0],[s/2.23,1.64]);for(let M of[-1,1])n.beam([t+b*d,e+f+p,g],[t+b*d,e+f-.03,g+M*r*.5],.11,Ln);let y=new de;y.setAttribute("position",new ne([0,0,b*r/2,0,0,-b*r/2,0,p,0],3)),y.setAttribute("uv",new ne([0,0,1,0,.5,1],2)),y.computeVertexNormals(),n.put(y,"lime",t+b*d,e+f,g,1,1,1,ge,[1,1],x)}if(n.box(t,e+f+p,g,s+.68,.22,.26,Xn),n.box(t+d*.62,e+f+p,g-.57,.68,1.97,.71,"quaywall"),n.box(t+d*.62,e+f+p+1,g-.57,.88,.24,.88,"brick"),c||a==="lab"){let b=c?.92:1.35,y=e+f-.63;n.cyl(t,y,i+.34,b+.09,.26,Xn,b+.09,32,[Ft/2,0,0]),n.put(new yn(b,48),c?"dial":"rose",t,y,i+.48),n.hoop(t,y,i+.51,b,.062,qn),c||n.cog(t,y,i+.54,b*1.22,.08)}(l||a==="pump")&&n.panel(t,e+f-.93,i+.39,1.24,1.89,"banner"),n.glow(t,e+1.1,i+.68,16752953,2.4,.61),(u||l)&&n.lamp(t,e+1.67,i+.86,16751666,6.7,4.3)}function zx(n,t,e,i){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])n.cyl(t,e+r,i,s,a,o,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);n.hoop(t,r,i,s,.069,qn,Ft/2);let a=n.luminous(new yn(s,32),t,r+.015,i,3653052,.85);a.rotation.x=-Ft/2}for(let s=0;s<9;s++){let r=ae*s/9,a=c=>new O(t+Math.cos(r)*c,e,i+Math.sin(r)*c),o=new Pi(a(.61).setY(e+1.19),a(1.05).setY(e+1.38),a(1.06).setY(e+.44));n.luminous(new Ts(o,7,.024,5),0,0,0,10616319,.85)}n.gem(t,e+1.79,i,.254),n.lamp(t,e+1.22,i,5171702,4.9,3.8)}function Ro(n,t,e,i,s){let r=o=>[t+o*(e-t),i-.88*Math.sin(o*Ft),s+.45*o],a=Math.floor((e-t)/.55);for(let o=0;o<a;o++){let c=r(o/a),l=r((o+1)/a);n.beam(c,l,.017,Ln);let[h,u,d]=r((o+.5)/a);o%4===0?n.lantern(h,u-.34,d,.43):n.cyl(h,u-.29,d,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function Io(n,t,e,i=!0){let s=(r,a,o)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[t-1.97+3.91*c,o+l,e+a*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let c=-1.31+.133*o;n.beam(s(a,r,c),s(a+1,r,c),o===5?.074:.094,[Ln,3236964,hd,8798500,Ln,14196307][o])}a%2===0&&n.beam(s(a,r,-1.21),s(a,r,-.54),.047,Xn),n.beam(s(a,r,-1.15),s(a,0,-1.15),.19,Ln)}for(let a of[0,10])n.beam(s(a,r,-.61),s(a,0,-.61),.079,Xn)}for(let r of[0,10])for(let a=0;a<5;a++)n.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,Ln);for(let r of[1,3,7,9])n.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(n.barrel(t-.71,e,.51,-1.07),n.box(t-1.24,-.73,e,.49,.44,.41,"brass"),n.lantern(t+1.51,-.53,e-.14,.51),n.cyl(t+1.87,-.56,e,.073,.79,Xn),n.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Xn),i){n.cyl(t,.68,e,.061,3.47,"wood",.039),n.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,qn),n.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){n.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,Ln);let a=(o,c)=>[t+r*(.066+1.29*(1-c)*o),.13+2.1*c+.067*o,e+.28*Math.sin(o*Ft)*(1-c)+.06*r*o];for(let o=0;o<7;o++){let c=o/7,l=(o+1)/7,h=[],u=[];for(let f=0;f<6;f++){let m=f/6,g=(f+1)/6;for(let[x,p]of[[m,c],[g,c],[g,l],[m,c],[g,l],[m,l]])h.push(...a(x,p)),u.push(x,p)}let d=new de;d.setAttribute("position",new ne(h,3)),d.setAttribute("uv",new ne(u,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(f,m)=>h.length/3-1-m)),d.computeVertexNormals(),n.put(d,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),n.beam(a(0,c),a(1,c),.009,Xn)}}}}function ud(n){let e=new Gn(1,0),i=new Oe,s=new we,r=new Ii(e,i,52);r.frustumCulled=!1,n.scene.add(r);let a=Array.from({length:52},(o,c)=>(r.setColorAt(c,new Bt([16762717,15164973,16572315,14129207][c%4])),[n.r()*26-13,n.r()*25-17,n.r()*6,.58+n.r()*.64]));n.effects.push(o=>{for(let c=0;c<52;c++){let[l,h,u,d]=a[c],f=(o*d+u)%6;s.position.set(l+.83*Math.sin(o*d+c)+f*.2,6.5-f,h+.44*Math.cos(o+c)),s.rotation.set(o*d*1.5,c+o*1.74,c+Math.cos(o*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-f)*2.1,f*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),n.track.push(r)}function fd(n){n.water(0,-1.29,-6,97,86),Ns(n);for(let[t,e,i,s]of[[0,.95,4.67,4.67],[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])n.floor(t,e,i,s,"cobble",i/3,s/3,.009);n.floor(0,.95,2.81,2.81,"compass",1,1,.021);for(let t of[1.88,1.98])n.hoop(0,.031,.95,t,.023,qn,Ft/2);for(let t of[-1,1]){n.box(t*5.12,.021,.94,6.1,.024,.033,qn);for(let e of[-2.54,4.54])for(let i=0;i<6;i++)n.floor(t*(2.78+i*1.65),e,1.65,.47,"mosaic",4,1,.019);for(let[e,i]of[[2.03,3.85],[6.1,13]])n.rail(t<0?-i:e,t<0?-e:i,4.99,0,!1,.61);n.lantern(t*2.37,0,4.84,1,1.65,!0),n.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),n.lantern(t*2.4,0,-2.64,1,2.16,!0),n.lantern(t*2.39,2.4,-8.12,.97,1.64),n.pot(t*2.79,-8.4,1.02,"daisy",2.4),n.pot(t*8.59,-1.99,1.13,"leaves"),n.lantern(t*9.1,.09,-4.78,.87,1.76),n.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),n.tree(t*13.62,-12.69,6.89,"leaves",1.45),n.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),n.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),n.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let i=e*2.39,s=Math.cos(i),r=Math.sin(i);n.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),(e<2||e>3)&&n.plant(t*(2.49+.98*e),-.12,5.21,1.14+n.r()*.75,e%4?"ivy":"daisy",!1)}Dn(n,t*13,-3,4.69),Dn(n,t*13,-13.9,-8.1,2.4),n.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}Ni(n,-5.57,0,-3,6.22,4.93,"watch"),Ni(n,5.57,0,-3,6.22,4.93,"custom"),Ni(n,-10.84,2.4,-14,5.76,4.67,"pump"),Ni(n,5.92,2.4,-14,6.8,5.61,"lab",3),Ni(n,12.33,2.4,-15.36,5.73,4.33,"watch"),Ni(n,-14.97,-.52,-.51,4,5.4,"side",3),Ni(n,15.62,-.72,1.11,5.09,6.71,"side",2),ud(n),n.stalls(-10.5,-.29),n.barrel(-9.18,-.49),n.barrel(10.94,3.25),n.barrel(6.88,10.04),n.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])Eh(n,t,0,e,.81);n.lantern(-1.84,0,10.22,.94,1.18,!0);for(let t of[-1,1])Dn(n,t*7.54,7.45,10.56,0,.45);for(let[t,e,i]of[[-5.61,12.61,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])Io(n,t,e,i);Ro(n,-2.78,2.78,4.73,-5.95),Ro(n,8.11,13.42,3.81,-2.81),Ro(n,-13.27,-8.47,4.42,-2.21),zx(n,0,2.4,-11.04);for(let t of[-1,1])n.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);n.rail(-8.06,-5.72,-13.93,2.4),n.rail(-2.22,2.47,-13.93,2.4),n.rail(-8.96,.96,-20.86,3.9),n.rail(-8.98,-5.78,-17.12,3.9,!0,.54),n.rail(-2.21,.93,-17.12,3.9,!0,.54),Dn(n,-8.91,-20.95,-17,3.9),Dn(n,.93,-21,-17,3.9),n.tree(-7.9,-20.17,4.76,"autumn",3.9),n.lantern(-.06,3.9,-20.77,.89,1.34,!0),n.pot(-1.07,-20.45,.88,"pink",3.9),n.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;n.column(e,-25.33,6.72,.41,"quaywall",-1.6),n.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&n.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}n.rail(-18,18,-25.33,5.09),n.box(0,4.99,-25.33,37,.31,1.42,"brick",ge,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,i=-31-n.r()*6,s=5+n.r()*8;n.box(e,s/2-2,i,3.63,s,4,"bay",ge,[1,4],16765621,!1),n.cyl(e,s-.6,i,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,Ft*.25,0],!1)}}function dd(n){n.water(0,-2.34,-6,83,72),Ns(n);for(let t=-8;t<=8;t++){let e=t*2.12,i=-20.33-n.r()*3,s=7.3+n.r()*6;n.box(e,s/2-3,i,2.78,s,4.38,"moss",ge,[1,3],8763526,!1),n.tree(e,i,s*.62,"leaves",s-3),t%3===0&&n.water(e,s/2-3,i+2.23,1.57,s,!0),n.plant(e,s-3,i+2.25,2.67,"ivy")}for(let t of[-1,1]){n.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),n.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),n.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),t===1?(Dn(n,11.91,-1.95,2.55),Dn(n,11.91,4.91,7.8)):Dn(n,t*11.91,-1.95,7.8),Dn(n,t*5.12,-1.91,4.47),n.tree(t*11.21,t>0?7.65:6.57,t>0?2.41:4.86,t>0?"autumn":"pine"),n.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),n.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),n.tree(t*3.29,-15.6,4.91,"leaves",3.55),n.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),n.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),n.lantern(t*4.83,0,7.08,.9,1.7,!0),n.wheel(t*4.79,.39,-3.31,1.84,.26*t),n.water(t*4.59,.08,-5.74,1.81,4.97,!0),n.water(t*5.32,1.22,-12.65,1.68,7.82,!0),n.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",ge,[1,3]),n.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let i=t*(5.28+e*.57);n.plant(i,.18,8.08,.82+n.r()*.87,e%3?"leaves":"fungi",!1),n.plant(i,2.11,-5.88,.97+n.r()*.67,e%4?"ivy":"pink",!1),(t<0||e<6||e>8)&&n.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++){let i=t*((t===1&&e>=3?22.85:13.36)+n.r()*2),s=-10+e*4.5;n.tree(i,s,5+n.r()*4,e%2?"leaves":"pine",-1),n.cyl(i,-2,s,1.94,3.24,"moss",1.25,9),n.cyl(i+.86,-2.06,s+.67,1.26,1.95,"moss",.72,7)}n.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){n.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",ge,[2,1]),n.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),n.column(t*3.79,-7.87,4.96,.42,"moss",-3),n.column(t*3.79,6.16,2.77,.36,"moss",-3),n.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,Ln),n.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,Ln),n.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Xn),n.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)n.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),n.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}n.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",ge,[2,2]),ud(n);for(let t of[-1,1]){for(let e=0;e<6;e++){let i=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);n.plant(i,2.46,s,1.13+n.r()*.32,e%2?"pine":"grass"),n.plant(i,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),n.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),n.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let i=Ft*e/8;n.cyl(t*(4.61+1.22*Math.cos(i)),-2.21,-5.72+1.51*Math.sin(i),.37+n.r()*.32,.48+n.r()*.51,"moss",.26+n.r()*.18,7)}for(let e=0;e<4;e++){let i=n.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);n.effects.push(s=>{i.position.y=-1.88+.29*Math.sin(1.8*s+e),i.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}n.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)n.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+n.r(),"ivy",!1);n.rail(-5,-1.85,4.58,0,!0,.57),n.rail(1.85,5,4.58,0,!0,.57),n.rail(-5,5,7.14,0,!0,.52),n.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,i,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){n.column(e,i,1.13,.29,"brick",s);let r=n.gem(e,s+1.94,i,.344),a=n.lamp(e,s+1.52,i+.17,4061951,5,3);n.effects.push((o,c)=>{let l=c.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),a.color.setHex(l)}),n.hoop(e,s+.03,i,.63,.031,qn,Ft/2)}for(let t of[-1,1])n.column(11.07*t,2.32,3.73,.41,"moss"),n.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),n.lantern(11.07*t,1.13,2.93,.7)}function Ah(n){let t=n.key==="clock";n.scene.background.setHex(1446427),Ns(n),n.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",ge,[5,1]),n.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",ge,[3,1]);for(let e of[-1,1]){n.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",ge,[2,1]),n.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",ge,[3,1]),n.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",ge,[2,1]);for(let i=0;i<4;i++)n.box(e*2.87,.065+.14*i,3.99,1.12,.135,.87,[Ln,qn,ld,Xn][i],[0,.16*i,0]);n.pot(e*4.79,4.08,1.16,"leaves")}n.box(0,2.25,-6.1,13,6.92,.41,"lime",ge,[3,2],t?9721661:7638407),n.box(0,4.76,-5.73,12.68,.28,.57,"wood",ge,[4,1]);for(let e=-2;e<=2;e++){let i=e*2.35;n.panel(i,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"register",ge,[1,2]),n.column(i-1.14,-5.68,5,.128,"wood"),n.box(i,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&n.lantern(i,1.18,-4.97,.91,0,!0)}n.put(new yn(1.65,40),t?"chrono":"die",0,3.39,-5.44),n.hoop(0,3.39,-5.39,1.68,.11,qn),n.glow(0,3.39,-5.3,16758329,4,.42),n.floor(0,.89,3.16,4.19,t?"rug":"indigo",1,2,.021),n.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){n.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",ge,[3,2]);for(let i=0;i<4;i++)n.panel(e*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?t?"horology":"register":"bay",[0,-e*Ft/2,0]);n.column(e*5.83,2.64,4.77,.27,"wood"),n.lantern(e*1.82,.06,2.94,1,1.37,!0),n.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),n.pot(e*5.21,2.22,1.42,"leaves"),n.pot(e*4.5,2.38,.91,"pink"),n.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),n.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),n.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),n.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),Dn(n,e*3.91,5,7.94,-.9),n.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?n.cog(e*2.09,1.71,-4.84,.91,e*.37):n.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}n.box(-3.72,1.42,-1.61,1.56,.16,.94,Xn,[.21,0,0]),n.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),n.glow(-3.76,1.56,-1.46,4653038,1.76,.77),n.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)n.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Xn,ld,qn,hd][e%4],[0,n.r()*.6,0]);t?(n.cog(3.36,1.95,-2.39,.65,.54),n.cog(4.12,2.53,-2.44,.36,-.91)):(n.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),n.gem(3.31,2.61,-2.46,.28))}function pd(n,t,e){let i=new O(12.4,16.22,-6.7),s=i.clone().normalize(),r=s.clone().cross(new O(0,1,0)).normalize(),a=r.clone().cross(s),o=28/t.shadow.mapSize.x,c=26/t.shadow.mapSize.y;n.effects.push(()=>{let l=e.dot(r),h=e.dot(a),u=t.target.position.copy(e);u.addScaledVector(r,Math.round(l/o)*o-l).addScaledVector(a,Math.round(h/c)*c-h),t.position.copy(u).add(i)})}function md(n){let t=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let e of n.scene.children){if(!t.has(e.name))continue;let i=["grass","pink","ivy","daisy"].includes(e.name)?.029:.063,s=a=>{a.uniforms.gustTime=n.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${i.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)},r=e.material.onBeforeCompile;if(e.material.onBeforeCompile=a=>{r(a),s(a)},e.material.customProgramCacheKey=()=>e.name+"-leaves",e.castShadow){let a=new _r({depthPacking:Nc,map:e.material.map,alphaTest:e.material.alphaTest,side:ke});a.onBeforeCompile=s,a.customProgramCacheKey=()=>e.name+"-wind-depth",e.customDepthMaterial=a,n.track.push(a)}}}function Ch(n,t,e,i,s){let r=t.map(([c,l])=>new O(c,e,l)),a=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];n.beam(l.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])n.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),n.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=n.glow(0,0,0,s,.38,.88);n.effects.push(c=>{let l=(.22*c+i)%1,h=l*a.at(-1),u=1;for(;u<a.length-1&&h>a[u];)u++;o.position.lerpVectors(r[u-1],r[u],(h-a[u-1])/(a[u]-a[u-1])),o.position.y+=.041,o.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function Vx(n){for(let t of[-1,1])for(let e=0;e<3;e++){let i=e*.149;if(n.key==="lab"){let s=1.2+t*(.95+i);Ch(n,[[s,-1.64],[s,-1.33+i],[s+t*.62,-.71+i],[s+t*(1.4+e*.71),-.71+i]],.024,.061*e,5110766)}if(n.key==="spire"){let s=t*(2.32+i);Ch(n,[[s,-13.86],[s,-12.37+i],[s+t*.84,-11.53+i],[t*(4.6+e*.69),-11.53+i]],3.426,.1*e,8911615)}if(n.key==="vault"){let s=t*(1.02+i);Ch(n,[[s,-2.06],[s,-1.52+i],[s+t*.91,-.61+i],[t*(3.7+e*.31),-.61+i]],.027,.062*e,16698239)}}}function Rh(n,t,e,i,s){for(let r=0;r<48;r++){let a=ae*r/48,o=Math.cos(a),c=Math.sin(a),l=r%4===0;n.box(t+s*o,e,i+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-a,0],[1,1],16777215,!1),l&&n.cyl(t+(s-.165)*o,e,i+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function Zc(n,t,e,i,s){let r=new Gn(1,0);for(let a=0;a<i;a++){let o=a*2.399,c=.77+2.27*n.r()**2,l=t+Math.cos(o)*c,h=e+Math.sin(o)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let u=.034+.058*n.r(),d=.029+.009*n.r();n.put(r,s[a%s.length],l,d,h,u,.012,u*.45,[.12,n.r()*Ft,.19],[1,1],16777215,!1)}r.dispose()}function Dr(n,t,e,i,s,r){let a=new de,o=new Float32Array(r*3),c=new Float32Array(r*4);for(let u=0;u<r*4;u++)c[u]=n.r();let l=new Se(o,3).setUsage(To);a.setAttribute("position",l);let h=new Ss(a,new Ki({map:n.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Hn}));h.frustumCulled=!1,n.scene.add(h),n.effects.push(u=>{for(let d=0;d<r;d++){let f=d*4,m=(c[f]+u*(.73+.34*c[f+1]))%1,g=c[f+2]-.5;l.setXYZ(d,t+g*s*(1+.5*m),e+(.34+c[f+1]*.84)*4*m*(1-m),i+m*c[f+3]*1.04)}l.needsUpdate=!0})}function gd(n){if(n.key==="quay"){Rh(n,0,.046,.95,1.933);for(let t of[-1,1]){Zc(n,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),Zc(n,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let i=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])n.hoop(i,r,s,.107,.022,13149291,Ft/2)}}Dr(n,0,2.836,-10.88,1.68,68)}if(n.key==="pass")for(let t of[-1,1]){Dr(n,t*4.55,-2.25,-5.67,1.91,123),Dr(n,t*5.32,2.13,-12.52,1.64,65);let e=n.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);n.effects.push(i=>e.scale.x=3.03+.31*Math.sin(i*1.17));for(let i=0;i<6;i++){let r=t*(1.53+i*.41);n.plant(r,2.12,-6.56,.62+n.r()*.4,i%2?"ivy":"leaves",!1)}}n.key==="spire"&&(Rh(n,0,3.442,-13.45,1.97),Rh(n,0,.042,4,2.084)),["lab","spire","vault"].includes(n.key)&&Vx(n)}var ri=13999448,Po=8736820,Ih=2306372;function xd(n,t){let e={time:{value:0},charge:{value:0},tide:{value:new Bt(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},n.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])n.hoop(0,.018,0,s,.022,s===1.89||s===4.49?Po:ri,Ft/2);let i=(s,r,a,o,c,l)=>n.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=ae*s/128,a=s%8===0;if(i(4.57,r,a?.32:.145,.018,a?.052:.022,ri),s%2===0&&i(2.18,r,a?.19:.087,.022,.025,a?ri:Po),!!a){i(5.62,r,6.52,.018,.028,Po),i(3.05,r+.049,1.12,.017,.016,ri),i(3.05,r-.049,1.12,.017,.016,ri);for(let o of[2.4,4.57,6.73]){let c=Math.cos(r)*o,l=Math.sin(r)*o,h=o===4.57?.139:.091;n.cyl(c,.039,l,h,.024,Po,h*1.15,8),n.cyl(c,.054,l,h*.65,.024,ri,h*.51,6)}}}n.cyl(0,.014,0,1.63,.044,Ih,1.63,64),n.cyl(0,.039,0,1.58,.023,Po,1.58,64),n.cyl(0,.051,0,1.545,.025,1255482,1.545,64),n.hoop(0,.071,0,1.36,.017,ri,Ft/2);for(let s=0;s<4;s++){let r=Ft*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),c=.85*Math.sin(r)-a*.117*Math.cos(r);n.box(o,.072,c,.38+.05*(a%2),.017,.041,ri,[0,-r,0])}}n.box(0,.077,0,1.94,.028,1.94,ri),n.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,c=-Math.cos(a)*9.39;if(n.cyl(o,.42,c,.105,.82,"brass",.085,8),n.cyl(o,.82,c,.137,.108,ri,.068,8),n.cyl(o,.053,c,.16,.19,Ih,.12,8),r===7)break;let l=a+s*.197,h=Math.sin(l)*9.39,u=-Math.cos(l)*9.39;for(let d of[.28,.7])n.beam([o,d,c],[h,d,u],.035,d>.5?ri:Ih)}}var Gx=14986585,Lo=10311213,Fs=2437439,Dh=13937258;var Un=[0,0,0],Ph=[0,0,Ft/2],Hx=[Ft/2,0,0],{sin:Fi,cos:Lh}=Math,vd={jelly:{map:"quay",build:Wx,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:Xx,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:qx,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:Yx,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function yd(n){let t=n.battlefield;n.scene.fog=new vs(t.fog,20.5,t.far),n.scene.background.setHex(t.fog);let e=n.scene.children.find(i=>i.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),n.clock={value:0},n.energy={value:0},n.crystals=[],n.effects.push(i=>n.clock.value=i),t.build(n),n.bossLamp=n.lamp(-3.81,2.98,1.89,4056570,5,6),n.battleLight=n.lamp(3.3,2.55,1,16756037,9,5),n.hit=n.lamp(0,1.56,1.5,8912895,0,5.88)}function Md(n,t){let e=new Ge({side:je,depthWrite:!1,uniforms:{t:n.clock,power:n.energy},vertexShader:`varying vec3 ray;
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
      }`}),i=n.mesh(new xr(69,48,24),e,0,4.7,16);i.renderOrder=-10,i.name=t?"aurora":"evening"}function Jc(n,t,e,i,s=.028,r=Dh){let a=t;for(let o=1;o<=12;o++){let c=o/12,l=t.map((h,u)=>h+(e[u]-h)*c-(u===1?i*4*c*(1-c):0));n.beam(a,l,s,r),a=l}}function _d(n,t,e,i){n.cyl(t,i*.5-.47,e,.17,i+.94,"wood",.158,10),n.cyl(t,i+.033,e,.184,.089,Lo,.18,10);for(let s of[.12,.184,.248,.312])n.hoop(t,i-s,e,.172,.036,Dh,Ft/2)}function Wx(n){Md(n,!1),n.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-n.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*n.r();n.cyl(r,-1.82,a,4.06,o,6895662,.02,9,Un,!1)}n.box(0,-.37,1.48,23,.51,7.61,"wood",Un,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+n.r()*3.99,11.5-a);n.box(a+o*.5,-.091-n.r()*.007,r,o-.018,.18,.467,"wood",Un,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[a+.129,a+o-.13])if(o>.45)for(let l of[-.132,.132])n.cyl(c,.002,r+l,.022,.008,Fs,.025,6,Un,!1);a+=o}}n.box(0,.018,-2.41,22.94,.203,.156,"walnut",Un,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;_d(n,r,-2.25,.85),s<3&&Jc(n,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&n.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){n.barrel(s*7.69,-1.38,1.28),n.barrel(s*8.57,-.93,.93),n.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),n.pot(s*7.095,-1.38,.6,"pink"),n.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),n.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),Jc(n,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),Ro(n,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),_d(n,s*6.11,4.3,1.09),n.barrel(s*6.55,4.28,1.33),n.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)n.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,Dh,Ft/2);n.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Un,[4,2]);for(let r=0;r<2;r++)Ni(n,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);n.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),n.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;Lr(n,a,-1.58,o,1.73,2.7+n.r()*3.01,13074784,r%2?"greenroof":"clay")}}Io(n,-3.22,-8.36),Io(n,4.72,-9.41),Io(n,10.54,-19.2,!1);let t=-2.12,e=-17.59;n.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),Lr(n,t,-.94,e,.72,4.67,16310200,"clay"),n.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=ae*s/9;n.panel(t+.76*Fi(r),3.035,e+.76*Lh(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])n.cyl(t,s,e,.739,.27,9644837);n.cyl(t,2.43,e,1.112,.156,"wood"),n.glow(t,2.97,e+.91,16759883,3.44,1.8);let i=n.luminous(new xr(.128),t,3.105,e+.85,16766813,3.8);n.effects.push(s=>i.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,Lh(s*1.7))**9)),n.glow(4.37,3.93,-25,16758370,9.54,.96),n.glow(4.38,3.92,-25,16769447,3.38,1.86),n.lamp(1.7,3.7,-2.5,16745524,14,8),n.lamp(-6.24,2,-.33,16755802,6,4.1)}function Xx(n){n.water(0,-1.09,-7.2,47,42,!1,!0),n.box(0,-.397,.91,22.5,.7,6.94,"brass",Un,[6,2]);for(let e=-5;e<=5;e++){let i=e*2.04;n.box(i,-.074,.94,2.012,.148,6.86,"slate",Un,[.76,2.47],8753305);for(let s of[-2.35,4.16]){n.box(i,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])n.cyl(i+r,.046,s,.056,.034,Lo,.058,6)}for(let s=0;s<5;s++)n.box(i,.012,-1.79+s*.129,1.23,.028,.081,Fs)}for(let e of[-.99,2.3]){for(let i of[-.115,.115])n.box(0,.018,e+i,22.45,.042,.054,Lo);for(let i=-8;i<=8;i++){let s=n.luminous(new me(1.21,.028,.055),1.32*i,.03,e,445406);n.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,Lh(r*3.46-i*.51*Math.sign(e)))**7+n.energy.value*.55))}}n.box(0,2.44,-10,30,13,1.06,"brick",Un,[6,4],3293519);for(let e of[-1,1]){let i=e*5.54;n.arch(i,1.91,-8.13,3.14,"slate"),n.water(i,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])n.column(i+r,-8.18,11,.46,"slate",-3);n.wheel(i,1.38,-6.81,2.674,.362*e),n.cog(i,1.38,-6.47,1.04,-.558*e,8607041),n.hoop(i,1.38,-6.21,.42,.064,Gx),n.glow(i,1.38,-6.03,1502975,2.4,.79),Dr(n,i,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=e*(8.03+.74*r),o=-3.9+r*.8;n.cyl(a,2,o,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])n.cyl(a,c,o,.387,.165,Fs);e===1&&n.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,Ph)}let s=e*1.89;n.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)n.cyl(s,r+.27,-6.53,.377,.121,Fs);n.lantern(s,2.67,-6.113,.82),Jc(n,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,Fs),Jc(n,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,Lo),n.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),n.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),n.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){n.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,Ph);for(let a=0;a<3;a++)n.cyl(e*(6.11+a*1.21),r,3.21,.219,.102,Fs,.224,12,Ph)}}n.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Un,[3,1]),n.panel(0,1.095,-6.59,3.47,4.51,"lift"),n.cyl(0,2.21,-6.27,1.31,.39,Fs,1.31,36,Hx),n.put(new yn(1.145,56),"dial",0,2.21,-6.054),n.hoop(0,2.21,-6.017,1.134,.064,Lo);let t=n.luminous(new me(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);n.effects.push(e=>t.rotation.z=.69*Fi(e*1.81)-n.energy.value*.64),n.lamp(0,2.89,-4.47,16741934,7.33,4.5),n.lamp(0,.39,-1.35,1223386,3.3,3.14)}function qx(n){n.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let c=o*2.38,l=-16-n.r()*3.4,h=5.43+3.27*n.r();n.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Un,[1.4,3],9945508,!1),n.tree(c,l,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&n.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),n.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let c=o*5.6;n.column(c-2.8,-11,5.43,.54,"moss",-2.16),n.arch(c,1.19,-11,2.79,"moss"),n.box(c,3.99,-11,5.61,.66,1.21,"moss",Un,[3,1]),n.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)n.plant(c-2.62+l*.84,3.72+n.r()*.45,-10.29,1.05+n.r(),l%3?"ivy":"leaves",!1)}n.box(0,-.74,1.16,21,1.38,6.42,"moss",Un,[7.7,2.4]),n.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let c=(o-6.5)*1.5;n.box(c,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&n.plant(c,.188,-1.74,.61+n.r()*.42,"grass",!1),o%4===0&&n.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let c=0;c<4;c++){let l=o*(3.82+c*2.01),h=-7.5+n.r()*1.7,u=n.r()*2.17+1.93;n.box(l,u*.5-1.75,h,2.48,u,3.4,"moss"),n.tree(l,h,4.54+n.r()*1.93,c===1&&o<0||c===2?"autumn":"leaves",u-1.76);for(let d=0;d<4;d++)n.plant(l-.93+d*.57,u-1.68,h+1.71,.87+n.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=o*(1.85+c*1.17),h=1.98-c*.54,u=-7.54-c*.71;n.box(l,h*.5-1.01,u-.51,1.44,h+2.12,1.11,"moss"),n.water(l,h*.5-.67,u+.096,1.24,h+1.34,!0,!0),Dr(n,l,-1.17,u+.24,1.46,102),n.glow(l,-.73,u+.29,9107963,3.58,.63)}n.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),n.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),n.column(o*7.17,-1.47,2.32,.264,"moss"),n.lantern(o*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+n.r()*4.16)*o,h=2.96+n.r()*.82;n.plant(l,.28,h,.63+n.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}n.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)n.plant(o*(6.77+.3*Fi(c)),.88+c*.27,4.02,.83+n.r(),c%3?"leaves":"pink",!1);Zc(n,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),n.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let c=0;c<5;c++){let l=o*(1.47+.28*c),h=-7.27-c*.14;n.plant(l,1.88-.118*c,h,.55+n.r()*.71,"ivy",!1),n.plant(o*(3.29+n.r()*1.47),.26+n.r()*1.6,-4.86,1.24+c*.23,"leaves")}n.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let c=n.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);n.effects.push(l=>{c.position.y=-.5+.116*Fi(1.87*l+o),c.scale.x=6.32+.49*Fi(l+1.25*o)});for(let l=0;l<14;l++){let h=o*(1.71+l*.287),u=.184+n.r()*.14;n.plant(h,u,-1.9,.56+.51*n.r(),l%4?"grass":"daisy",!1)}}n.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new Gn(1,0),i=new Ye,s=new Ii(e,i,t),r=new we;s.frustumCulled=!1,n.scene.add(s);let a=Array.from({length:t},(o,c)=>(s.setColorAt(c,new Bt([16757010,15881245,16507487,10467873][c%4])),[n.r(),n.r(),n.r(),n.r()]));n.effects.push(o=>{for(let[c,[l,h,u,d]]of a.entries()){let f=(l+o*(.099+.062*h))%1;r.position.set(h*24-12+f*3.4+.61*Fi(o*1.5+c),6.45-7.17*f,u*11-7.02+Fi(o+c)*.35),r.rotation.set(o*3+c*.47,1.46*c+o*.96,Fi(c+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function Yx(n){Md(n,!0),n.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=n.mesh(new yn(9.69,64),new Ne({map:n.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-Ft/2,t.receiveShadow=!0,xd(n,t);for(let e=-9;e<=9;e++){let i=e*2.31,s=-21-n.r()*6,r=6+n.r()*4.14;Lr(n,i,-8,s,.92+.63*n.r(),r,4279928,e%3?"greenroof":"redroof"),n.glow(i,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){n.column(e*8.77,-5.66,13,.538,"slate",-4.36),n.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),n.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let i=0;i<3;i++){let s=e*(3.74+i*1.59),r=-8.23+i*1.18,a=.91+.52*i;n.column(s,r,a,.171,"brass"),n.crystals.push(n.gem(s,a+.66,r,.226+i*.027,9437183))}n.column(e*6.34,4.31,1.65,.284,"slate"),n.lantern(e*6.34,1.67,4.31,1.02),n.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}Yc(n,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let i=n.luminous(new fi(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);n.effects.push(s=>i.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let i=0;i<6;i++){let s=a=>[e*(3.24+a*1.33),3.77+.76*Fi(a*2.58+e),-13.98-a*.32],r=s(i);n.glow(...r,16768906,.71,1.26),i&&n.beam(s(i-1),r,.021,14596476)}n.lamp(0,2.76,-7.86,3395327,16,7.9)}function bd(n){for(let t of n.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>n.pic+"-etched-"+t.name,e.onBeforeCompile=i=>{i.uniforms.t=n.clock,i.vertexShader=`varying vec3 wp;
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
        #include <opaque_fragment>`)}}}var Jt=15383142,Do=12018233,De="brass",Uh=1123636,$c=16772540,le=4718559,jc=7453439,Mn=16759880,Ur=16731974,Uo=[Ft/2,0,0],Zx=[0,0,0],{cos:Bs,sin:Bi}=Math,ze=(n,t=0)=>.23+.76*(.5+.5*Bs(n-t))**6,Nh=n=>{let t=n%3.2;return t<.72?t%.24<.12:t>.88&&t<1.45};function Jx(n){let t=[],e=(l,h,u,d,f,m,g,x=0)=>t.push({x:l,y:h,z:u,w:d,h:f,d:m,value:g,rz:x});function i(){if(!t.length)return;let l=new Ii(new me,new Oe,t.length),h=new we,u=new Bt;t.forEach(({x:d,y:f,z:m,w:g,h:x,d:p,rz:b},y)=>{h.position.set(d,f,m),h.scale.set(g,x,p),h.rotation.z=b,h.updateMatrix(),l.setMatrixAt(y,h.matrix)}),n.scene.add(l),n.track.push(l),n.effects.push((d,f,m)=>{t.forEach(({value:g},x)=>{let p=g(d,f,m);Array.isArray(p)?u.setHex(p[0]).multiplyScalar(p[1]):u.setHex(p),l.setColorAt(x,u)}),l.instanceColor.needsUpdate=!0})}function s(l,h,u,d=.04,f=Jt){let m=new O(...l),g=new O(...h),x=m.clone().lerp(g,.54);x.y+=u;let p=new Pi(m,x,g);n.put(new Ts(p,16,d,6,!1),f,0,0,0)}function r(l,h,u=Jt,d=.075){for(let f=1;f<h.length;f++){let[m,g]=h[f-1],[x,p]=h[f],b=Math.atan2(p-g,x-m);n.box((m+x)/2,l,(g+p)/2,Math.hypot(x-m,p-g)+d*.33,.016,d,u,[0,-b,0],[1,1],16777215,!1)}}function a(l,h,u,d=.56){n.floor(l,u,d,d,"via",1,1,h+.02),n.cyl(l,h+.034,u,d*.114,.03,Jt,d*.086,8,Zx,!1)}function o(l,h,u,d,f=1){n.cyl(l,h,u-.12,d*1.08,.22,De,d*1.08,36,Uo),n.put(new yn(d,48),"chrono",l,h,u+.015),n.hoop(l,h,u+.07,d,.038,$c),n.hoop(l,h,u+.08,d*1.055,.04,Do);let m=n.luminous(new me(.04,.78*d,.037).translate(0,.34*d,0),l,h,u+.092,le);n.effects.push((g,x)=>{m.rotation.z=-g*(typeof f=="function"?f(x):f)}),n.cyl(l,h,u+.13,.085,.095,Jt,.085,12,Uo)}function c(l,h,u,d,f,m){n.cyl(l,h+f*.5,u,d*.88,f*.89,Uh,d*.88,20);for(let g of[-1,1])n.cyl(l,h+f*(.5+g*.415),u,d,.16,De,d,24),n.hoop(l,h+f*(.5+g*.35),u,d*.93,.032,$c,Ft/2);for(let g=0;g<8;g++){let x=g*ae/8;n.cyl(l+d*.91*Bs(x),h+f*.5,u+d*.91*Bi(x),.041,f*.84,Jt)}for(let g=0;g<9;g++){let x=h+f*(.2+g*.073);e(l,x,u+.904*d,d*.77,f*.045,.052,(p,b,y)=>{let M=m(p,b,y);return M>g?[M<5?Ur:le,1.1+.35*Bi(p*2+g*.2)]:2110268})}n.cyl(l,h+f*.94,u,d*.95,f*.13,De,d*.48,20),n.cyl(l,h+f*1.025,u,d*.36,f*.13,Uh,d*.27,12),n.glow(l,h+f*.54,u+d,le,d*2.6,.26)}return{a:n,light:e,wire:s,trace:r,via:a,chrono:o,tank:c,finish:i}}function Fh(n,t,e){let i;n.effects.push((s,r,a,o)=>{let c=Number(t(r));i=s&&i!=null?Fe.damp(i,c,5.6,o):c,e(i)})}function $x({a:n,trace:t,light:e,wire:i,via:s,chrono:r}){n.floor(0,.95,4.39,4.39,"die",1,1,.07),n.floor(0,6.2,3.52,2.4,"indigo",2,1,.021);for(let a of[-1,1]){for(let h=0;h<4;h++){let u=a*(1.26+h*1.71);n.floor(u,9.06,1.61,2.79,"indigo",1,1,.018),n.floor(u,10,1.01,1.01,"bond",1,1,.032);let d=[u,.07,10.16],f=[u*1.15,-.18,12.04];i(d,f,1.47+.16*h,.047,Jt),n.box(f[0],-.51,f[2],1.02,.6,1,De),n.floor(f[0],f[2],.94,.94,"bond",1,1,-.198),t(.04,[[u,9.48],[u,8.74],[u-a*.26,8.48],[.55*a,8.48]],Jt,.045)}for(let[h,u]of[.36,.68,1,1.32].entries())t(.054,[[u*a,3.15],[u*a,6.73-h*.23],[(u+.61)*a,7.34-h*.23],[a*(3.08+.32*h),7.34-h*.23],[a*(4.3+.32*h),6.12-h*.23],[a*(4.3+.32*h),5.05]],h%2?Do:Jt,.078);for(let h=0;h<13;h++)e(a*.365,.072,3.42+h*.31,.066,.025,.15,(u,d)=>[d.stage>1?le:Mn,ze(-u*4,h*.72)*1.6]);s(a*4.98,.05,6.13,.86);for(let h of[-1.31,3.21])t(.045,[[2.21*a,h],[4.9*a,h],[5.5*a,h+.5],[9.04*a,h+.5]],Jt,.063),s(a*9.04,.044,h+.5,.45);for(let h=0;h<4;h++){let u=a*(2.48+h*.68);t(.042,[[u,-1.27],[u,-1.89],[u+a*.32,-2.21]],Do,.054),n.floor(u+a*.32,-2.22,.31,.31,"bond",1,1,.058)}let o=5.57*a;for(let h of[-1,1]){let u=o+h*2.72;n.box(u,2.74,-2.71,.31,5.31,.27,De);for(let d=0;d<8;d++)e(u,1.01+d*.45,-2.552,.11,.28,.038,(f,m)=>[m.stage<2?Mn:le,ze(f*3,d*.65)+.12]);i([u,4.74,-2.58],[o+h*.97,4.16,-2.54],.5,.052)}for(let h=0;h<6;h++)n.floor(a*(2.17+h*1.23),-10.94,1.17,1.17,h%2?"via":"indigo",1,1,2.44);for(let h=0;h<3;h++)t(2.435,[[1.5*a,-10.21+h*.18],[7.32*a,-10.21+h*.18],[(8.15+h*.2)*a,-11.04],[(8.15+h*.2)*a,-12.67]],Jt,.07);let c=a*.79;n.cyl(c,3.85,-10.65,.061,2.27,Jt);let l=n.mesh(new zn(.21,.19,.24,14),new Ne({color:Jt,emissive:9258513}),c,4,-10.65,!0);n.effects.push((h,u)=>{l.position.y=3.96+.42*Bi(h*2)+(a>0&&u.stage>=1?.39:0)});for(let h=0;h<8;h++)n.box(c+a*.16,3.28+h*.22,-10.61,h%2?.13:.27,.035,.05,$c)}for(let a=0;a<7;a++){let o=-8.18+a*.86;e(o,3.82,-2.075,.46,.135,.04,(c,l)=>[Jt,l.reserve==="shore"?c===0?1.7:1.15+ze(c*2.1,a*.75):.08]),e(-o,3.82,-2.075,.46,.135,.04,(c,l)=>[le,l.reserve==="signal"?Nh(c)||!c?2.2:.32:.08])}for(let a=0;a<5;a++)e(-10.84+(a-2)*.36,5.04,-13.018,.24,.26,.03,(o,c)=>[c.pump>=2?le:Ur,c.pump>=2?1.3:ze(4*o,a*.52)+.33]);r(-5.57,4.65,-2.34,1.12,a=>a.stage>=4?2.3:1.15),n.panel(5.57,4.62,-2.25,2.32,2.27,"register"),n.panel(-10.84,6.43,-13.26,3.49,2.46,"cell"),n.panel(5.92,7.03,-13.26,3.48,3.48,"die"),n.floor(0,-11.04,3.11,3.11,"via",1,1,2.463);for(let a=0;a<16;a++){let o=-3-(a+.5)*5/16;for(let c of[-1,1])e(c*1.77,.078+2.4*(a+.5)/16,o,.083,.028,.204,(l,h)=>[h.pump>=2?le:Mn,ze(l*4,a*.5)+.26])}}function jx({a:n,light:t,chrono:e,trace:i,via:s}){n.floor(0,1,3.56,3.61,"chrono",1,1,.04);for(let c of[-1,1])e(3.75*c,3.31,-5.06,1.02,c<0?1.65:.825),n.cog(c*1.85,3.36,-5,.64,c*.42),i(.05,[[1.79*c,1],[2.15*c,1],[2.82*c,.33],[3.47*c,.33],[3.47*c,-.82]],Jt,.084),s(c*2.82,.05,.33,.5);let a=n.mesh(new me(.075,2.21,.085).translate(0,-1.08,0),new Ne({color:Jt}),0,3.42,-4.19,!0),o=n.mesh(new zn(.31,.31,.19,20),new Ne({color:Jt,emissive:6305032}),0,0,0,!0);o.rotation.x=Ft/2,o.position.set(0,-2.19,0),a.add(o),n.effects.push(c=>a.rotation.z=.24*Bi(c*3.3)),n.cyl(0,.33,-3.82,.73,.64,"walnut",.84,20);for(let c=0;c<3;c++){let l=[0,-3.75,3.75][c],h=4/2**c;for(let u=0;u<8;u++)t(l+(u-3.5)*.2,2.02,-4.38,.147,.12,.05,(d,f)=>[c===0?Mn:le,Math.floor(d*h)%8===u?2:f.finds.includes("divider")&&u%(1<<c)===0?.68:.07])}}function Kx({a:n,light:t,trace:e,via:i}){for(let s=-1;s<=1;s++){let r=s*3.56;n.box(r,2.99,-4.94,3.37,3.72,.28,"walnut"),n.panel(r,2.98,-4.784,3.22,3.55,"register");for(let a=0;a<4;a++)t(r+(a-1.5)*.802,2.62,-4.74,.34,.065,.042,(o,c)=>c.finds.includes("tickets")&&s===1&&a>=2?[Ur,1.4]:[Mn,Math.floor(o*2)%4===a?1.5:.14]);n.box(r,4.88,-4.82,3.48,.15,.47,De)}for(let s of[-1,1]){let r=s*.96;n.box(r,.46,1.14,.47,.93,1.44,De),n.box(r,.97,1.14,.49,.14,1.47,"walnut"),n.floor(r,1.14,.45,1.36,"bond",1,3,1.055),t(r,.72,1.884,.325,.12,.04,a=>[s<0?Mn:le,Nh(a+s*.18)?1.22:.11]);for(let a=0;a<6;a++){let o=-3.65+a*.58;e(.056,[[.38*s,o],[1.93*s,o]],a%2?Jt:Do,.058),i(.39*s,.056,o,.39)}e(.062,[[.96*s,-4.38],[.96*s,.4]],Jt,.06)}n.floor(0,6.46,3.62,2.55,"indigo",2,1,-.86)}function Qx({a:n,light:t,tank:e,trace:i,wire:s,via:r}){let a=n.mesh(new me(1.85,2.83,.36),new Ne({map:n.tex("lift")}),9.02,-3.06,6.3,!0);Fh(n,o=>o.pump>=4,o=>{a.position.y=-3.03+2.96*o});for(let o of[-1,1])n.cyl(9.02+o*.96,-.38,6.31,.087,3.16,De),t(9.02+o*.96,1.24,6.31,.2,.15,.2,(c,l)=>l.pump>=4?le:Mn);for(let o of[-1,1]){for(let c=0;c<3;c++){let l=o*(7.59+c*1.09);e(l,-.27,-3.81,.49,3.66+c*.83,(h,u)=>u.pump>=2?8+Bi(h*2):5+3.6*Bs(h*2-c*.6)),s([l,3.43+c*.86,-3.81],[o*5.37,2.6,-4.44],2.1+c*.11,.068)}n.panel(o*4.87,.69,-2.084,1.86,1.12,"cell");for(let c=0;c<4;c++){let l=o*(2.37+c*1.34);r(l,.027,1.82,.88),i(.043,[[l,1.41],[l,.62],[l+.29*o,.33],[l+.29*o,-.4]],Jt,.078)}for(let c=0;c<10;c++){let l=3.38+2.72*(c+.5)/10,h=.069-1.5*(c+.5)/10;t(o*.91,h,l,.16,.026,.21,(u,d)=>[d.pump>=2?le:Ur,ze(u*(d.pump>=2?4:2),c*.78)+.17])}}for(let[o,c]of[-.52,.53].entries()){n.floor(0,c,19.68,.74,"indigo",18,1,.022),i(.047,[[-9.82,c],[9.82,c]],o?4351082:Do,.26);for(let l of[-1,1])i(.043,[[-9.6,c+.241*l],[9.6,c+.241*l]],Jt,.042);for(let l=0;l<36;l++)t(-9.29+.53*l,.067,c,.44,.022,.084,(h,u)=>{let d=u.pump>=2,f=!d&&l>18?Math.max(.14,.8+.65*Bi(2*h)):.94;return[d?o?jc:le:o?9466752:Ur,f*(.25+ze(h*(d?5:2),(o?-l:l)*.47)*1.3)]})}for(let o=0;o<9;o++){let c=(o-4)*2.06;n.floor(c,7.65,2,2.09,"indigo",1,1,-1.458),t(c,-1.429,7.65,1.8,.015,.11,(l,h)=>[h.reserve==="shore"?Jt:le,h.pump>=4?ze(l*4*(h.reserve==="shore"?-1:1),o)+.3:.12])}n.floor(0,10.34,1.61,1.61,"via",1,1,-1.465);for(let o=0;o<5;o++)n.box(.21*o-1.96,-1.29+o*.055,11.34,.09,.36+o*.11,.19,Jt)}function t_({a:n,light:t,trace:e,via:i,wire:s}){n.floor(1.2,-.62,3.58,1.77,"ivory",2,1,.023),n.floor(1.2,-.62,3.28,1.47,"die",1,1,.038);for(let a of[-1,1]){let o=n.mesh(new me(1.07,.14,.17).translate(-a*.535,0,0),new Ne({color:Jt}),7.49+a*1.08,1.52,-1.16,!0);n.cyl(7.49+a*1.08,1.52,-1.06,.18,.19,De,.18,10,Uo),Fh(n,c=>c.stage>=5,c=>{o.rotation.z=-a*c*1.45}),t(7.49+a*.27,3.17,-1.18,.42,.144,.065,(c,l)=>l.stage>=5?le:Mn)}n.box(1.19,.216,1.93,2.09,.433,.87,"walnut"),n.box(1.19,.46,1.93,2.16,.06,.92,De);let r=[.25,1.25,1.77,2.08];for(let a=0;a<4;a++){let o=8>>a;for(let c=0;c<o;c++){let l=r[a]+.113*c;n.floor(l,1.93,.106,.7,"bond",1,1,.494),t(l,.51,1.93,.069,.022,.43,(h,u)=>[a%2===0?le:Jt,u.stage>=5?a%2?.035:1.46:ze(h*3,a*1.45)+.08])}}for(let a=0;a<4;a++){let o=3.09+a*.678;for(let c=0;c<8>>a;c++){let l=1.12+c*.437;n.box(o,l,-3.86,.56,.405,.23,De),n.panel(o,l,-3.73,.51,.35,"bond"),t(o,l,-3.71,.36,.184,.022,(h,u)=>[a%2?Jt:le,u.stage>=5?a%2?.025:1.55:.11+ze(h*3,a*1.4)])}e(.048,[[o,-3.08],[o,.79-a*.186],[o-.49,1.28-a*.186],[1.48+a*.13,1.28-a*.186],[1.48+a*.13,1.51]],Jt,.049),i(o,.035,-2.96,.38)}for(let a of[-1,1]){s([1.2+a*1.04,.87,-2.82],[1.2+a*1.96,2.25,-3.85],.86,.044),e(.052,[[-5.32+a*.21,-1.28],[-5.32+a*.21,.7],[-4.39+a*.21,1.63],[-1.24+a*.21,1.63],[-.6+a*.21,1.03],[-.6+a*.21,-.41],[.17+a*.21,-1.18]],Jt,.062);for(let o=0;o<6;o++)n.floor(a*(1.21+o*1.24),8.19,1.16,1.31,o%2?"via":"indigo",1,1,-1.35)}for(let a=0;a<48;a++){let o=-7.58+a*.145;for(let c=0;c<2;c++){let l=2.74+c*.57+Bi(a*ae*(c?3:1)/47)*.19;t(o,.057,l,.107,.022,.06,(h,u)=>[c?le:Mn,(u.stage>=4?c:!c)?1.15:.13])}}}function e_({a:n,light:t,trace:e,via:i,chrono:s,wire:r}){let a=n.mesh(new me(3.6,.18,2.2).translate(1.8,-.09,0),new Ne({map:n.tex("indigo")}),12,.02,3.73,!0);Fh(n,l=>l.stage>=6,l=>{a.rotation.z=(1-l)*1.38});let o=new cn(3.53,1.89);for(let[l,h]of o.attributes.uv.array.entries())o.attributes.uv.array[l]=h*(l%2?2:4);let c=n.mesh(o,new Ne({map:n.tex("via"),shininess:24}),1.8,.014,0);c.rotation.x=-Ft/2,a.add(c),n.cyl(12,0,3.73,.117,2.54,De,.117,12,Uo);for(let l of[-1,1]){n.cyl(12,0,3.73+l*1.28,.21,.2,Jt,.21,10,Uo),n.hoop(12,0,3.73+l*1.386,.156,.031,Uh);let h=n.mesh(new me(3.49,.024,.058),new Oe({color:Jt}),1.8,.028,l*.78);a.add(h),n.effects.push((u,d)=>h.material.color.setHex(d.stage>=7?le:Jt).multiplyScalar(.44+ze(u*3,0)))}for(let l of[-1,1]){let h=n.mesh(new me(3.6,.12,.091),new Ne({color:Jt}),1.8,.03,l*1.012,!0);a.add(h);for(let u of[11.94,15.62])n.cyl(u,-.73,3.73+l*1.15,.14,4.3,De),n.cyl(u,1.51,3.73+l*1.15,.22,.17,Jt),t(u,1.71,3.73+l*1.15,.19,.22,.19,(d,f)=>f.stage>=6?le:Mn);r([11.94,1.49,3.73+l*1.15],[15.62,1.49,3.73+l*1.15],-1.67,.047,De)}n.box(16.95,-1.6,3.655,2.7,3.18,3.41,"moss"),n.floor(16.95,3.655,2.7,3.41,"via",1,1,.012),n.box(16.95,2.6,1.52,2.91,6.54,.85,"indigo"),n.panel(16.95,1.82,1.97,2.44,3.6,"lift"),n.arch(16.95,2.39,2.03,1.21,"brass"),s(16.95,4.66,2.14,.91,l=>l.stage>=7?2.5:0);for(let l of[-1,1])n.plant(16.86+l*.98,-.46,5.43,1.7,"ivy",!1),n.plant(17.07+l*.57,.22,5.22,.91,l<0?"pink":"grass",!1);n.lantern(18.09,.03,5.16,1,1.53,!0),n.rail(15.7,18.2,5.32,0,!0,.48),n.cyl(0,-.06,1.48,.73,1.78,De,.6,16),n.cyl(0,1.14,1.48,.35,1.27,"slate"),s(0,1.77,1.94,.99,l=>.72+l.relay.length*.52),n.cog(0,1.76,1.35,1.31,.28);for(let l of[-1,1]){n.beam([0,1.7,1.43],[l*2.84,1.7,1.43],.105,De);for(let h of[-3.44,3.72])n.beam([l*2.84,1.7,1.43],[l*2.84,1.7,h],.092,De),n.beam([l*2.84,1.7,h],[l*4.66,1.7,h],.074,Jt),n.cyl(l*2.84,-.12,h,.22,3.74,"slate"),n.cyl(l*2.84,1.7,h,.36,.27,De),t(l*2.84,1.96,h,.27,.28,.27,(u,d)=>[d.relay.length===3?le:Mn,ze(u*4,h<0?0:1.9)+.3]);for(let[h,u,d,f]of l===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]]){s(h,d+3.14,u-.27,.88,m=>m.relay.length===3?2.5:m.relay.includes(f)?1.87:.27);for(let m of[-1,1])n.beam([h+m*.61,d,u-.23],[h+m*.61,d+2.74,u-.23],.057,Jt),t(h+m*.61,d+1.58,u-.14,.067,1.75,.066,(g,x)=>[x.relay.length===3?jc:x.relay.includes(f)?Jt:le,.4+ze(g*4,x.relay.length===3?0:f)*1.36])}r([0,2.31,1.39],[l*4.11,3.28,-6.38],2.48,.044);for(let[h,u,d]of[[5.91,0,5],[-8,2.1,4]]){l===1&&n.floor(0,h,d*2,1.52,"indigo",d*2,1,u+.027),e(u+.05,[[-d,h+l*.49],[d,h+l*.49]],Jt,.085);for(let f=0;f<d*2;f++){let m=f-d+.5;l===1&&i(m,u+.046,h,.68),t(m,u+.064,h+l*.49,.48,.015,.047,(g,x)=>[x.stage>=6?le:Mn,.13+ze(g*4,l*(f-d)*.95+(u?1.2:0))])}}n.floor(8*l,3.04,3.67,3.67,"chrono",1,1,.042)}for(let l=0;l<3;l++)n.floor(0,2.4+l*.77,.75,.75,"via",1,1,.04)}function n_({a:n,light:t,wire:e,trace:i,via:s}){n.floor(0,4,3.54,3.54,"die",1,1,.071);for(let r=0;r<8;r++){let a=ae*r/8,o=3.1*Bs(a),c=4+3.1*Bi(a);n.floor(o,c,.9,.9,"bond",1,1,.04),t(o,.07,c,.42,.023,.42,(l,h)=>[h.checked?le:Jt,h.checked?1.5:.12+ze(l*3,r*.78)])}for(let r of[-1,1]){let a=4.32*r;for(let o=0;o<4;o++){let c=r*(2.45+o*1.28),l=6.73-.49*o;n.box(c,l,-16.41,1.16,3.94,.38,"brass"),n.panel(c,l,-16.193,.99,3.52,"indigo");let h=r<0?4-o:5+o,u=["","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg"][h];for(let[d,[f,m]]of[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries())u.includes("abcdefg"[d])&&n.box(c+f*.15,l+1.27+m*.263,-16.107,f?.054:.3,f?.233:.05,.05,$c);for(let d=0;d<4;d++)t(c,l-1.28+d*.58,-16.14,.56,.416,.04,(f,m)=>[m.checked?le:r>0?Mn:jc,m.checked?Nh(f-h*.12+3.2)?2:.59:.19+ze(f*2,o*.43+d*.64)]);e([c,l+1.98,-16.4],[.35*r,7.17,-16.33],2.11+.36*o,.047,Jt),i(3.446,[[c,-15.2],[c,-13.64],[c*.8,-12.46],[1.07*r,-12.46]],Jt,.057)}for(let o=0;o<4;o++)s(r*(2.2+o*1.23),1.843,-5,.75);for(let o=0;o<3;o++)i(.046,[[1.77*r,4+o*.21],[a,4+o*.21],[a+r*.64,3.36+o*.21],[7.42*r,3.36+o*.21],[7.42*r,1.25]],Jt,.083)}for(let r=0;r<8;r++){let a=4.69+r%4*.54,o=-6.27+.52*Math.floor(r/4);n.floor(a,o,.51,.5,r%4===0||r%4===3?"via":"bond",1,1,1.842),t(a,1.86,o,.153,.018,.153,(c,l)=>[l.trim?le:Jt,l.trim?1.38:.21])}n.floor(0,-13.29,3.67,3.67,"chrono",1,1,3.46);for(let r=0;r<11;r++)t(0,1.88+1.6*(r+.5)/11,-8-3*(r+.5)/11,.87,.03,.09,(a,o)=>[o.checked?le:Jt,.23+ze(a*3,r*.56)])}function i_({a:n,light:t,wire:e,tank:i,chrono:s,via:r,trace:a}){let o=c=>c?.foes?.find(l=>l.pic===n.pic);for(let c of[-1,1])if(n.pic==="jelly"){for(let l=0;l<4;l++){let h=c*(2.24+l*1.34),u=h*1.3;n.floor(h,-1.49,1.15,1.34,"bond",1,1,.012),n.cyl(u,.18,-5.7,.53,3.31,"indigo",.41,8),n.cyl(u,1.87,-5.7,.52,.32,De,.53,8),e([h,.05,-1.73],[u,2.09,-5.7],1.76+l*.5,.066),t(u,2.09,-5.7,.43,.17,.43,(d,f,m)=>[o(m)?.stun?le:Mn,.29+ze(d*4,l)*1.3])}a(.018,[[c*1.41,-1.81],[c*1.41,1.44],[c*2.5,2.53],[c*7,2.53]],Jt,.048)}else if(n.pic==="ray"){for(let l=0;l<3;l++){let h=c*(2.26+l*.94);i(h,-.56,-4.58,.44,2.64+l*.89,(u,d,f)=>o(f)?.stun?9:o(f)?.phase?6.7+1.8*Bs(1.42*u+l*.8):4+4*Bs(3*u+l*.73)),e([h,2.12+l*.89,-4.58],[c*1.16,3.5,-6],1.42+l*.51,.052)}for(let l=0;l<5;l++)r(c*(1.47+l*.97),0,-1.67,.68)}else if(n.pic==="bug"){let l=4.88*c;n.cyl(l,1.88,-5.24,.19,6,"indigo"),s(l,3.8,-5,1.26,c>0?1.65:3.3),e([l,4.83,-5.22],[1.38*c,1.32,-5.28],2.88,.055);for(let h=0;h<9;h++){let u=c*(1.38+h*.39),d=1.33+h*.32;n.box(u,d,-5.26,.39,.16,.6,De),t(u,d+.11,-4.96,.23,.08,.1,(f,m,g)=>[le,ze(f*5,h*.74+(c<0&&!o(g)?.stun?2:0))*1.8])}}else if(n.pic==="dragon"){for(let l=0;l<4;l++){let h=c*(2.26+l*1.28),u=4.97-l*.72,d=-7.03+l*.48;n.box(h,u*.5,d,1.11,u,.52,De),n.panel(h,u*.5,d+.283,.96,u-.23,"indigo"),n.cyl(h,u+.3,d,.48,.39,De,.26,8),e([h,u+.48,d],[c*.34,6.4,-9.66],3+l*.46,.047);for(let f=0;f<5;f++)t(h,u*(.2+f*.15),d+.31,.54,.19,.05,(m,g,x)=>{let p=o(x);return[p?.stun?le:p?.phase===2?Ur:p?.phase===1?Jt:jc,.17+(p?.phase===1&&f===2?.015:ze(m*3,p?.phase===2?l*1.51+c*1.18:l*.79+f*.4))*1.8]})}for(let l=0;l<6;l++){let h=l*.41+.6;r(c*6.17*Bi(h),-.004,6.17*Bs(h),.98)}}}var s_={quay:$x,clock:jx,customs:Kx,vault:Qx,lab:t_,pass:e_,spire:n_,arena:i_};function Sd(n){let t=Jx(n);s_[n.key](t),t.finish()}var Os=15182930;var Bh=2306881,wd=10047528;var rM=[-Ft/2,0,0];function Oh(n,t,e,i,s,r,a="brick",o=0,c=4){n.box(t,o-.95,e,i,1.88,s,a,[0,0,0],[Math.ceil(i/2.8),1]),n.floor(t,e,i,s,r,Math.ceil(i/c),Math.ceil(s/c),o);for(let l of[-1,1])n.box(t,o-.09,e+s*l/2,i+.07,.17,.17,a,[0,0,0],[i*.42,1])}function r_(n){Ns(n,1),n.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let e of[-1,1])n.box(e<0?-6.94:e*5.29,-1.24,5.32,e<0?4.46:7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),n.panel(e<0?-6.94:e*5.29,-.78,6.69,e<0?4.45:7.82,1.35,"shelf",[0,0,0],[5,1]),n.box(e<0?-6.94:e*5.29,-.04,5.32,e<0?4.44:7.81,.08,2.61,"wood",[0,0,0],[3,1]),n.rail(e<0?-9:1.42,e<0?-4.63:9,3.97,0,!0,.56),n.box(e*6.81,-.39,6.98,4.03,2.1,.74,"wood"),n.panel(e*6.81,-.39,7.371,3.98,2.07,e<0?"horology":"shelf",[0,0,0],[2,1]),n.lantern(e*4.67,-1.4,7.01,1,1.53,!0),n.column(e*8.91,9,6.75,.29,"wood",-1.41),n.box(e*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),n.lantern(e*3.78,-.33,10.5,.83),n.box(e*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),n.box(e*5.41,1.17,-5.1,9.47,10,1.94,"brick");n.floor(0,8.91,14,1.53,"rug",5,1,-1.38),n.rail(-8.81,8.72,10.96,-1.4,!0,.6),n.scene.background.setHex(1248794),Oh(n,0,-.19,20.6,8.36,"walnut","wood",0,3.82),n.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),n.floor(0,.48,17.94,1.82,"indigo",9,1,.016);for(let e=-4;e<=4;e++){let i=e*2.23;n.column(i-1.12,-4.03,6.8,.142,"wood"),n.panel(i,2.46,-4.19,2.17,4.86,e===0||e===-2?"window":"shelf",[0,0,0],[1,2]),e%2&&n.lantern(i-1.04,3.7,-3.7,.89,0,e===-1||e===3)}n.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),n.panel(1.2,3.57,-3.89,3,3,"rose"),n.hoop(1.2,3.57,-3.81,1.51,.065,Os),n.glow(1.2,3.57,-3.38,4259812,3,.59);for(let e of[-7.6,7.5])n.box(e,1.82,-2.69,2.76,3.64,2.71,"brass"),n.panel(e,1.74,-1.3,2.34,3.42,e<0?"portal":"lift"),n.arch(e,2.43,-1.28,1.21,"brass"),n.pot(e-Math.sign(e)*1.72,-1.22,.73,"daisy");n.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),n.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),n.box(-5.27,2.11,-2.46,2.22,1.59,.64,Bh),n.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),n.glow(-5.24,2.09,-1.95,3604402,2.28,.45),n.lantern(-3.47,1.38,-1.64,.76,0,!0),n.cog(-2.32,1.82,-3.56,1.29,.31),n.cog(-1.26,.43,-3.53,.56,-.69);for(let[e,i,s]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,Bh]])n.cyl(1.2,i,-2.82,e,.25,s,e,24);let t=n.mesh(new me(1.56,.21,1.56),new Ne({map:n.tex("chip"),emissive:55807,emissiveMap:n.tex("chip")}),1.2,1.93,-2.65,!0);n.effects.push(e=>{t.rotation.set(.61,e*.64,.39),t.position.y=1.88+.13*Math.sin(2.2*e)}),n.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),n.glow(1.2,1.61,-2.34,2150143,3,.64);for(let e=0;e<2;e++)n.hoop(1.2,1.14+e*.34,-2.82,1.07+e*.19,.023,Os,Ft/2+.19*e);for(let e=0;e<2;e++){let i=e?4.42:-6.42,s=e?6.41:3.36;n.box(i,.57,4.72,s,1.12,1.26,"wood",[0,0,0],[3,1]),n.box(i,1.17,4.72,s+.08,.17,1.4,"walnut"),n.lantern(i-.67,1.24,4.78,.99,0,!0);for(let r=0;r<10;r++)n.box(i+1.23,1.28+r*.081,4.6,.91,.077,.58,[wd,Bh,Os][r%3],[0,n.r()*.3,0]);n.pot(i+(e?2.24:-1.35),4.56,1.37,"leaves",1.21)}for(let e of[-9.34,9.34]){for(let s=-1;s<3;s++)n.column(e,s*1.8,6.6,.24,"wood");let i=Math.sign(e);n.box(e+i*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let s=0;s<5;s++)n.panel(e+i*.26,1.55,-3.22+s*1.82,1.74,3.1,"shelf",[0,-Ft/2*i,0]);n.plant(e,1.49,3.65,3.01,"pine")}}function o_(n){Ns(n,1),n.water(0,-2.44,0,80,80,!1,!0),n.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]);for(let[i,s]of[[-10,-2],[2,10],[-2,2]])n.rail(i,s,i===-2?11.44:9.33,-1.5,!0,.56);for(let i of[-1,1])n.rail(i<0?-7.87:1.65,i<0?-1.65:7.87,6.15,-1.5,!0,.53),n.lantern(i*6,-1.5,9.13,.86,1.57,!0),n.cyl(i*7,.02,3.82,.71,1.31,"brass",.75,18,[Ft*.5,0,0]),n.cyl(i*11,1,8,.51,8,"brass"),n.cog(i*11,1.5,8,1.27,.27*i),n.water(i*7,-.91,4.23,1.16,3.21,!0,!0);n.box(0,-.99,8.88,1.88,1.05,.9,"brass"),n.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),Oh(n,0,0,20,6.75,"slate");for(let i of[-1,1]){Oh(n,i*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let r of[-.79,1.52])n.rail(i<0?-14.61:9.86,i<0?-9.86:14.61,r,0,!0),n.column(i*8.96,r,3.45,.15,"brass");n.lantern(i*8.96,2.18,1.49,.92);for(let r=0;r<3;r++)for(let a of[-3.13,2.86])n.box(i*4.51,.02,a+r*.052,8.97,.03,.021,Os),n.cyl(i*(.6+r*.18),.035,a+r*.052,.092,.04,wd);let s=n.luminous(new me(6.79,.02,.057),i*3.54,.03,-1.15,16732039);n.effects.push((r,a)=>s.material.color.setHex(a.pump>=2?2025954:15087700).multiplyScalar(1.65+.8*Math.sin(r*4)))}n.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let i=-3;i<=3;i++){let s=i*3.78;n.column(s,-6.4,9,.52,"slate",-2),n.arch(s+1.89,2.53,-6.41,1.84),n.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),n.cyl(s,2.4,-5.67,.21,9,"brass"),n.lantern(s,1.36,-5.29,.9)}for(let i of[-4.87,4.87]){n.wheel(i,1.56,-4.97,2.28,i>0?.55:-.55);let s=n.scene.children.at(-1);n.effects.push((r,a)=>s.rotation.z=Math.sign(i)*r*(a.pump>=2?.55:.074)),n.lamp(i,1.88,-3.1,i>0?16740659:2752511,12,5.54),n.box(i,.66,-2.7,2.22,1.29,1.21,"brass"),n.panel(i,1.15,-2,1.52,1.24,i>0?"cell":"scope",[-.28,0,0]),n.rail(i-2.91,i+2.91,3.37,0,!0),n.lantern(i,.01,3.14,.93,1.64,!0),n.barrel(i*1.29,3.21)}for(let i of[-1.74,1.74])n.column(i,-4.19,6.15,.31,"brass",-1.36),n.cyl(i,1.51,-3.61,.153,6,"brass"),n.cog(i,3.31,-3.51,.78,i*.22);let t=n.mesh(new me(2.96,4.49,.44),new Ye({map:n.tex("lift")}),0,1.26,-4.48,!0),e=n.gem(0,1.94,-3.3,.37,16663723);n.lamp(0,2.4,-2.61,16333471,9,4.31),n.effects.push((i,s)=>{t.position.y+=(s.pump>=3?5.04-t.position.y:1.26-t.position.y)*.1;let r=s.pump>=2?6291455:16729755;e.core.material.color.setHex(r).multiplyScalar(3),e.halo.material.color.setHex(r)});for(let i of[-1,1])for(let s=0;s<3;s++)n.cyl(i*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,Ft/2])}function a_(n){n.water(0,-4.7,-16,100,80,!1,!0),Ns(n);for(let t=-7;t<=7;t++){let e=t*3.42,i=-25-n.r()*4,s=4+n.r()*6;Lr(n,e,-3,i,1.41,s,3360375,t%3?"greenroof":"redroof"),n.glow(e,s-3,i+1.6,16758856,2.22,.82)}for(let t of[-1,1]){n.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),n.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),n.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),n.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),Dn(n,t*9.62,.5,7.95),Dn(n,t*7.86,-8,-4,1.8);for(let[e,i,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])n.lantern(t*e,s,i,.96,1.59,e<3.5);for(let[e,i,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])n.column(t*e,i,2.29,.5,"slate",s),n.gem(t*e,s+3.33,i,.65);n.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),n.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),n.arch(t*7.4,2.33,.78,1.07,"brass"),n.lantern(t*7.36,.12,7.78,1,1.94),n.tree(t*8.92,8.46,4.54,"autumn",-1),n.column(t*8.49,-7.62,9,.51,"brass",-1.51),n.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),n.column(t*7.45,-14,13,.61,"slate",-1.84),n.cog(t*7.42,4.13,-13.39,1.42,t*.26),n.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),n.lamp(t*4.16,5.23,-15.53,3334143,11,6);for(let e=0;e<3;e++)n.box(t*(2.58+e*.18),.014,4,.034,.026,7.94,Os)}n.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),n.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]);for(let t=0;t<3;t++)n.hoop(0,.02,4,1.82+t*.18,.022,Os,Ft/2);n.floor(0,4,3.42,3.42,"compass",1,1,.017),n.floor(0,-6,3.63,3.63,"mosaic",2,2,1.822),n.floor(0,-6,3.4,3.4,"via",1,1,1.843),n.hoop(0,3.43,-13.45,2.04,.037,Os,Ft/2),n.lamp(0,5.36,-14.68,3267071,21,7.8),Yc(n,0,6.78,-16.04,2.38)}var Td={quay:fd,lab:r_,pass:dd,vault:o_,spire:a_,arena:yd,clock:Ah,customs:Ah};function kh(n,t){let e=t?1600:1152,i=e*9/16;n.setSize(e,i,!1);let s=new ys,r=new As(-1,1,1,-1,.1,10);r.position.z=1;let a=n.extensions.has("EXT_color_buffer_float")?pi:In,o=new _n(e,i,{type:a,depthTexture:new ws(e,i),samples:t?4:0}),c={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Dt(e,i)},nearFar:{value:new Dt(.3,120)},phase:{value:0}},l={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new Zt},lightFromWorld:{value:new Zt},haze:{value:new O},viewAngle:{value:new Dt}});let h=new Ge({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
    }`}),u=new Re(new cn(2,2),h);return s.add(u),{render(d,f,m,g,x,p,b,y){c.focus.value=m,c.aperture.value=g*(p==="arena"?.67:1),n.setRenderTarget(o),n.render(d,f),c.sunDepth.value=x.shadow.map.texture,c.lightFromWorld.value.copy(x.shadow.matrix),c.worldFromEye.value.copy(f.matrixWorld),c.viewAngle.value.set(1/f.projectionMatrix.elements[0],1/f.projectionMatrix.elements[5]),c.phase.value=b,c.haze.value.fromArray(y||l[p]),n.setRenderTarget(null),n.render(s,r)},present(){n.setRenderTarget(null),n.render(s,r)},dispose(){h.dispose(),u.geometry.dispose(),o.dispose()}}}var c_=Fe.smoothstep;function zh(n,t,e=.54){return n+e*t*c_(n,0,.15)}function is(n,t){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,e.width,e.height).data,r=Co(e,!0);return r.wrapS=r.wrapT=li,{map:r,data:s,slope:t}}function oi(n,t,e,i,s,r=null,{size:a=112,height:o=96,base:c=104}={}){let l=[],h=[],u=[],d=[],f=[],m=[],g=new Int32Array((a+1)*(a+1)).fill(-1),x=(v,w)=>v>=0&&v<a&&w>=0&&w<a&&e.data[((n*a+w)*e.map.image.width+t*a+v)*4+3]>120,p=new Float32Array(a*a);for(let v=1;v<a-1;v++)for(let w=1;w<a-1;w++){let C=v*a+w;x(w,v)&&(p[C]=Math.min(8,p[C-1]+1,p[C-a]+1,p[C-a-1]+1.41,p[C-a+1]+1.41))}for(let v=a-2;v>0;v--)for(let w=a-2;w>0;w--){let C=v*a+w;p[C]=Math.min(p[C],p[C+1]+1,p[C+a]+1,p[C+a+1]+1.41,p[C+a-1]+1.41)}function b(v,w){let C=v+w*(a+1);if(g[C]>=0)return g[C];let P=(v-a/2)/o,_=(c-w)/o,S=.023,D=w*a+v,B=Math.min(p[D],p[D-a],p[D-1],p[D-a-1]),A=.001+(.004+i(P,_))*Math.min(1,B/6),E=(i(P-S,_)-i(P+S,_))/(2*S),I=(i(P,_-S)-i(P,_+S))/(2*S),R=Math.hypot(E,I,1),[k,F]=s(P,_),z=l.length/3;g[C]=z;for(let q of[1,-1])r?r(l,P,_,A,q,v,w):l.push(P,zh(_,q*A,e.slope),q*A-_*.086),h.push(E/R,(I+.12)/R,q/R),u.push((t*a+v)/e.map.image.width,1-(n*a+w)/e.map.image.height),f.push(...k),m.push(...F);return z}function y(v,w){d.push(v,w+1,w,v,v+1,w+1)}for(let v=0;v<a;v++)for(let w=0;w<a;w++)if(x(w,v)){let C=b(w,v),P=b(w+1,v),_=b(w+1,v+1),S=b(w,v+1);d.push(C,S,_,C,_,P,C+1,P+1,_+1,C+1,_+1,S+1),x(w-1,v)||y(C,S),x(w,v+1)||y(S,_),x(w+1,v)||y(_,P),x(w,v-1)||y(P,C)}let M=new de;for(let[v,w,C]of[["position",l,3],["normal",h,3],["uv",u,2],["skinWeight",m,4]])M.setAttribute(v,new ne(w,C));return M.setAttribute("skinIndex",new _s(f,4)),M.setIndex(d),M.computeBoundingBox(),M.computeBoundingSphere(),M.boundingSphere.radius+=.23,M}var Ad=["captain","qi","kid","merchant","owl"],Vh=[-1,1,1,1,-1],Ed=112,Nr=Math.PI/4,Gh=Fe.clamp,Qe=Fe.smoothstep,No=n=>Math.atan2(Math.sin(n),Math.cos(n)),l_=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function h_(n,t,e){let i=n===4,s=t===2||t===3,r=n===0||n===3,a=(c,l)=>{let h=(g,x,p,b,y)=>y*Math.sqrt(Math.max(0,1-((c-g)/p)**2-((l-x)/b)**2));if(i)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let u=h(s?.015:0,n===0?.774:.805,n===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),f=h(0,.314,s?.19:r||n===2?.285:.19,.233,r?.112:.09),m=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(u,d,f,m)*Qe(l,0,.095)};function o(c,l){if(i){let x=t===2?.133:t===1?.074:0,p=Math.max(Qe(-c+x,.132,.257),Qe(c-x,.162,.245))*Qe(l,.239,.475),b=(1-p)*(1-Qe(l,.17,.41)),y=(1-p-b)*Qe(l,.44,.55);return[[0,c<0?3:4,5,2],[1-p-b-y,p,b,y]]}let h=Math.abs(c),u=Qe(l,.22,.54),d=Qe(l,.572,.677),f=u*(1-d)*Qe(h,s?.035:.112,s?.107:.205)*(1-Qe(l,.557,.636)),m=n===0||n===2?Qe(h,.126,.253)*Qe(l,.428,.676)*(1-Qe(l,.76,.87)):0,g=(1-u)*Qe(h,.113,.22)*Qe(l,.036,.178)*(r||n===2?1:.28);return m>.001?[[0,1,2,6],[1-u,u*(1-d)*(1-m),u*d*(1-m),u*m]]:[[0,1,2,f>g?c<0?3:4:5],[1-u-g,u*(1-d)-f,u*d,f+g]]}return oi(n,t,e,a,o)}function u_(n,t,e){let i=F=>{let z=t.get(e,F);return n.track.includes(z)||n.track.push(z),z},s={value:new Qt},r={value:new O},a={value:new Dt(t.map.image.width,t.map.image.height)},o={value:0},c=new Ye({map:t.map,side:Cn});c.onBeforeCompile=F=>{Object.assign(F.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),F.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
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
        #include <opaque_fragment>`)};let l=new ui(i(0),c);l.castShadow=l.receiveShadow=!0,l.name=Ad[e]+"-volume",l.renderOrder=2;let h=new an,u=new an,d=new an,f=new an,m=new an,g=new an,x=new an;h.add(u,g),u.add(d,f,m),d.add(x),u.position.y=.36,d.position.y=.255,f.position.set(-.13,.212,0),m.position.set(.13,.212,0),g.position.y=.42,x.position.y=.12;let p=new Ri([h,u,d,f,m,g,x]);l.add(h),l.bind(p),n.track.push(p),n.scene.add(l);let b=n.contact(0,0,0,1,1,.83),y=e===4?[]:[-1,1].map(()=>n.contact(0,0,0,1,1,.98)),M=Vh[e]*Nr,v=Vh[e],w=!1,C=0,P=0,_=0,S=!1,D=0,B=0,A=0,E=0;function I(F,z){let q=No(F-M);M+=Gh(q,-z*7.45,z*7.45);let J=No(M-v*Nr);D=Math.max(0,D-z),Math.abs(J)>.49&&D===0&&(v+=Math.sign(J),v>4&&(v-=8),v<-4&&(v+=8),E=1,D=.081),E=Math.max(0,E-z*6.2)}let R=F=>{l.visible=b.visible=F;for(let z of y)z.visible=F};function k(F,z,q,J,dt,wt){R(!0);let It=Le(F.x),Pt=Ue(F.y),$=xn(n.key,It,Pt),tt=Le(z.x)-It,pt=Ue(z.y)-Pt,ut=Math.hypot(tt,pt),ft=F.height/90,H=e===4,ot=z.speaker===F.id,it=z.partner===F.id||ut<(w?4.7:3.67)&&un(n.key,It,Pt,Le(z.x),Ue(z.y)),et=J*(1+e*.072)+e*1.73;o.value=et*1.46;let K=(et+e*2.5)%13.4,ct=wt&&!w&&!it&&K>6&&K<10;_=Math.max(0,_-dt),it?(C=0,!w&&_<=0&&(P=.98,_=6.4),w=!0):(C+=dt)>.84&&(w=!1),ot&&!S&&(P=.84),S=ot,P=Math.max(0,P-dt);let gt=ct?[0,-2,0,0,-1][e]*Nr:Vh[e]*Nr;w&&(gt=it&&ut>.12?No(Math.atan2(tt,pt)-q):M),wt?I(gt,dt):(M=gt,v=Math.round(gt/Nr),E=0);let lt=No(M-v*Nr),St=Math.abs(v),Xt=wt&&ct?Qe(K,6.64,7.16)*(1-Qe(K,8.1,8.56)):0,kt=wt?Math.max(Math.sin(Math.PI*P),Xt):0,U=wt?Math.sin(et*2.52):0,T=wt?Math.sin(et*2.17+Math.sin(et*.87)):0;A+=(Number(ot)-A)*(1-Math.exp(-10*dt)),B=H&&St===0&&wt&&et%4.6<.146?5:St,!H&&St===0&&kt>.15&&!E&&((e===0||e===2)&&(B=kt>.59?6:5),e===1&&(B=kt>.58?7:5),e===3&&(B=kt>.8?7:kt>.47?6:5)),Xt>.48&&St===0&&(e===0||e===2)?B=7:Xt&&e!==3&&(B=St),l.geometry=i(B);let G=H?v<0&&St!==4?-1:1:v>0&&St!==4?-1:1;l.scale.set(G*ft,ft,ft);let Y=H?.43+.056*U+.034*Math.sin(et*10.6):0;l.position.set(It,$+.004+Y,Pt),l.rotation.y=q+Gh(lt,-.47,.47)*.36;let nt=l_[e]?.[B],Z=wt&&nt?Math.max(0,Math.min(1,(.092-Math.abs((et+2.93)%4.11-2.01))/.028)):0;s.value.set(B*Ed,e*Ed,Z,A),nt&&r.value.set(...nt);let yt=wt?.032*Math.sin(et*3.12)+.143*kt+A*.078*Math.sin(et*7.84):0;if(u.position.y=.36+.008*U-.009*E+.006*A,u.rotation.set(.033*kt,G*lt*.074,.014*T),d.rotation.set(yt,G*Gh(No(gt-M)*.24+lt*.24,-.23,.23),.024*T-.043*kt),x.rotation.set(.039*T,.053*U,.061*T),g.rotation.set(.053*T,T*.075,.037*U),H){let st=wt?Math.sin(et*10.6):.15;f.rotation.set(0,st*.48,-st*.38),m.rotation.set(0,-st*.47,st*.38),d.rotation.z+=T*.108}else{let st=B===7&&e===2?.17*Math.sin(et*12):0,Tt=e===0?.16:e===1?.26:e===2?.31:.154;f.rotation.set(.061*U-Tt*kt,0,-.052*T-.131*kt+st),m.rotation.set(-.051*U+Tt*kt,0,.046*T+.11*kt)}b.position.set(It,$+.018,Pt+.026),b.scale.set(ft*(H?.96:1.29),ft*(H?.45:.59),1),b.material.opacity=H?.47:.92;for(let st=0;st<y.length;st++){let Tt=(st?1:-1)*(St===2?.033:e===3?.117:.09)*ft;y[st].position.set(It+Tt,$+.026,Pt+.032),y[st].scale.set(.36*ft,.205*ft,1)}}return{display:R,update:k,stats:()=>({pose:B,position:l.position.toArray(),facing:v,attention:A,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function Cd(n){let t=is(n.residents),e=new Map;t.get=(r,a)=>{let o=r*8+a;return e.has(o)||e.set(o,h_(r,a,t)),e.get(o)};let i=[];for(let r of[1,0,2,3,4,5,6,7])for(let a of[0,2,3,1,4])a===4&&r>5||a===1&&r===6||i.push([a,r]);let s=()=>{if(!i.length)return;let r=i.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let a=new Map;return{hide(){for(let o of a.values())o.display(!1)},draw(o,c,l,h,u,d){let f=Ad.indexOf(o.actor);return f===-1?!1:(a.has(o.id)||a.set(o.id,u_(r,t,f)),a.get(o.id).update(o,c,l,h,u,d),!0)},stats:()=>Object.fromEntries([...a].map(([o,c])=>[o,c.stats()]))}}}var f_=n=>Math.max(0,Math.min(1,n));function rt(n,t,e){let i=f_((n-t)/(e-t));return i*i*(3-2*i)}function Rd(n,t=1,e=!1){let i=n==="assist",s=n==="surge",r=i||n==="strike"||s,a=n==="duet",o=n==="spread",c=["guard","heal","rescue"].includes(n),l=a||n==="sync",h=i?.347:a?.666:o?.584:s?.695:l?.59:r?.48:c?.355:.515,u=Array.from({length:t},(f,m)=>h+m*(a?.213:l?.205:.165)),d=u.at(-1)+(i?.282:s||l?.485:c?.36:.41);return{kind:n,counter:r,heavy:s,support:c,sync:l,duet:a,spread:o,protectedHit:e,contact:h,hits:u,end:d}}function Id(n,t,e=!0){let{kind:i,counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:u,contact:d,end:f}=n||{},m=n?Math.min(t,f):0,g=u?.at(-1)||0;if(e&&!a&&n){let B=r||o?.057:.041,A=m-u.findLast(E=>E<=m);A<.155&&(m-=Math.min(A,B)*.88*(1-rt(A,B,.155)))}let x=u?.map(B=>m-B)||[],p=Math.max(0,...x.map(B=>B<0?0:1-rt(B,0,.175))),b=Math.max(0,...x.map(B=>rt(B,-.005,.055)*(1-rt(B,.078,.329)))),y=d-(a?.11:r?.315:.248),M=n?rt(m,0,y-.025)*(1-rt(m,y-.028,y+.09)):0,v=n?rt(m,y-.062,y+.028)*(1-rt(m,g+.025,f-.038)):0,w=n?rt(m,y-.052,y+.122)*(1-rt(m,g+.046,f)):0,C=n?rt(m,0,y+.013)*(1-rt(m,g-.08,f-.085)):0,P=i==="guard"?rt(m,0,.205):h?1-rt(m,g+.11,f):o?rt(m,g-.03,f-.02):0,_=x.map(B=>B+(r?.315:.248)),S=Math.max(0,..._.map(B=>rt(B,-.055,.032)*(1-rt(B,.04,.14)))),D=Math.max(0,..._.map(B=>rt(B,.016,.094)*(1-rt(B,.112,.214))));return{kind:i||"idle",counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:u,contact:d,end:f,age:x,u:m,last:g,rise:y,ready:M,act:v,drive:w,charge:C,cover:P,peak:p,kick:b,impulse:S,follow:D,motion:e}}function Pd(n,t,e){let i={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!n.motion)return i;let s=1-rt(n.intro??1,.04,.94);if(i.yaw+=.029*Math.sin(t*.465)-s*.085,i.distance+=.132*Math.cos(t*.639)+1.68*s,i.angle+=.43*Math.sin(t*.52)+s*2.8,n.kind==="idle")return i;let r=n.tech==="gate",a=n.support&&!r,o=n.counter?-1:1,c=n.heavy||n.sync,l=n.units?.length??1,h=P=>Math.max(0,n.units?.findIndex(_=>_.id===P)??0),u=n.targets.length>1,d=n.foes.find(P=>P.id===(n.counter?n.source:n.targets[0])),f=d?.slot>0,m=n.counter?f?-.42:-.82:n.duet?.73:.58+.28*h(n.actor),g=n.counter||a?n.targets?.length>1?.82:.57+.37*h(n.targets?.[0]):u?-.62:f?-.38:-.91,x=1-rt(n.u,n.last+.083,n.end),p=rt(n.u,0,n.rise+.028)*x,b=rt(n.u,n.rise-(n.support?.098:.033),n.contact-.012),y=rt(n.u,n.contact-.109,n.contact+.012)*(1-rt(n.u,n.last+.03,n.end-.055)),M=n.duet?Math.sin(Math.PI*rt(n.u,.082,n.last+.178))*x:0,v=a?0:n.age.reduce((P,_)=>_<0?P:P+Math.sin(_*83)*Math.exp(-_*18),0)*x,w={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[n.tech]??.68,C=m+(g-m)*b;return i.x+=.115*M+p*(C>0?C*.65:C*.93)+v*o*(c?.146:.083),i.y+=p*(n.pic==="jelly"?.056:.066)+v*.067,i.distance-=p*(u?.62:1.04)+y*(n.duet?.69:.39)+.14*+(l===1)*p,i.distance+=.77*M+p*(n.pic==="bug"?.71:n.pic==="ray"?.33:0),i.angle+=M*2.54+Number(n.spread)*p*2.35,n.pic==="jelly"&&n.counter&&(i.y+=p*.05,i.distance+=p*.91),i.yaw+=.051*M+o*p*(.087-.132*b)+v*.003,i.angle+=p*(w*(1-.61*b)+.56*b),i.focus+=p*(n.counter||a?(1-h(n.targets?.[0]))*.59:u?-.18:d?.slot===2?-1.52:f?.83:-.17),i.roll=o*(.012*v+(a?0:.012*p*(1-1.61*b))),i}var xe=2225919,Fr=16730408,Ee=16757039,he=16775372,bn=5111696,Hh=16728522,Ld=6455295,Ie=Math.PI*2,{sin:Te,cos:Nn}=Math,Dd={latch:8575231,limit:8126350,compensate:60587,handshake:12297215,assertion:16742828,centroid:16761447,route:6665471,zero:5504985,fsm:12948735,proof:16749519,spectrum:xe,clamp:bn,fanout:Ee,interleave:7001343,chop:7667665,buck:16763225,bridge:xe,sar:Ee,sync:11860735,pump:bn,switch:10944324,supply:bn,phase:6925567,edge:Ee,gate:Fr};function Ud({line:n,path:t,star:e,glow:i,ring:s}){return function(a,o,c,l,h,u,d){let f=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-f||c>.32)return;let m=rt(c,-f,-f+.122)*(1-rt(c,.018,.3))*d;if(m<.005)return;let g=rt(c,-.149,.009),x=rt(c,-f,-.147),p=rt(c,.017,.28),b=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),y=(A,E,I=0)=>new O(a.x+A*b,.13+E*b+(h.rear?1.13:0),a.z+I*b-.27),M=(A,E)=>y(A,0,E),v=(A,E)=>y(A,E,.58),w=(A,E=l,I=.035,R=1,k=!1)=>{for(let F=1;F<A.length;F++)n(A[F-1],A[F],E,I*b,m*R,k)},C=(A,E=l,I=.061)=>{s(A,I*b,E,.03,m*1.6,!0,0,Ie,8),i(A,E,.49,m*.84)},P=(A,E,I,R=.085)=>{n(A,E,I,R*b*2.4,m*.19),n(A,E,I,R*b,m*1.06),n(A,E,he,.016,m*1.15)},_=(A,E,I,R,k=.62,F=.112)=>{w([y(A-F,E,k),y(A+F,E,k)],R,.048,1.6),I&&w([y(A,E-F,k),y(A,E+F,k)],R,.048,1.6)},S=(A,E,I,R,k)=>{let F=M(I,R),z=M(A,R);w([M(A,E),z,F],k,.039,1.2,!0),C(F,k)},D=[-1,1],B=(A,E,I,R)=>{for(let k of D)for(let F=0;F<I;F++){let z=A*1.7*(F/(I-1)-.5);w([M(z,k*E),M(z,k*(E+.18))],F===u%I?he:R,.093,1.36,!0)}w([M(-A,-E),M(A,-E),M(A,E),M(-A,E),M(-A,-E)],R,.04,1.14,!0)};if(o==="latch"){B(1,.64,4,xe);for(let A of D){let E=A*(.93-.37*g),I=A===1?Ee:xe,R=v(E,1.85),k=v(-E,1.03);P(v(E,.36),R,I,.042),w([R,v(E*.59,1.85),v(-E*.57,1.03),k],I,.046,1.48);let F=1.84+A*(.1+.5*x);w([v(E,.45),v(E*1.39,.45),v(E*1.39,F),v(E,F)],I,.046,1.7),s(R,.12*b,he,.031,m*1.5),_(E,F+.16,A===1,I),i(R,I,.46+.8*g,m*1.13)}}else if(o==="limit"){for(let A of D){let E=A*(1.28-.62*g);S(E,-.52,E*.5,.72,bn),P(v(E,.28),v(E,2.27),l,.046),w([v(E,2.27),v(E-A*.34,1.96),v(E+A*.34,1.96),v(E,2.27)],he,.04,1.54)}for(let A=0;A<3;A++)t(44,E=>{let I=E*Ie,R=1.35-.14*A-.51*g;return y(Nn(I)*R,.52+A*.51+.21*Te(I*3+c*9)*(1-x),Te(I)*R)},A===1?Ee:l,.034,m*1.42)}else if(o==="compensate"){B(1.21,.71,5,l);for(let A of D){let E=A*(.41-.23*g);P(v(E,.68),v(E,2.03),A===1?l:Ee,.05),w([v(E,1.355),v(A*1.21,1.355),v(A*1.21,.15),M(0,.58)],l,.037,1.44)}t(80,A=>v(2.78*A-1.39,1.355+.78*Te(Ie*3*A-c*8)*Math.exp(-A*(.45+x*3.6+g*6))),he,.043,m*1.65),s(y(0,.14),1.33*b,l,.046,m*1.6,!0,c*7,Ie,16)}else if(o==="handshake"){for(let A of D){let E=A===1?l:Ee,I=A===1?1.81:.71,R=F=>v(A*(F*2.28-1.14),I);w([R(0),R(1)],E,.038,1.3),w([v(A*.91,I+.18),R(1),v(A*.91,I-.18)],he,.042,1.52);let k=R(rt(c,A===1?-.4:-.21,A===1?-.19:.005));e(k,.171,E,1.92*m),i(k,E,.86,m),P(v(A*1.15,.33),v(A*1.15,2.18),E,.037)}s(v(0,1.26),(.33+.28*g)*b,he,.029,m*1.61,!1,c*7,Ie,4)}else if(o==="assertion"){let A=-1.25+1.78*x-.53*g;for(let E of D){let I=1.32+E*.54;w([v(-1.35,I),v(-.74,I),v(-.74,I+.36),v(-.23,I+.36),v(-.23,I),v(.21,I),v(.21,I+(E>0?.39:0)),v(.68,I+(E>0?.39:0)),v(.68,I),v(1.34,I)],E>0?l:xe,.044,1.42);let R=A+E*(.67-.56*g);w([v(R-E*.27,.31),v(R,.31),v(R,2.6),v(R-E*.27,2.6)],he,.04,1.35)}P(v(A,.55),v(A,2.36),l,.059),e(v(A,1.36),.32,l,1.7*m)}else if(o==="centroid"){for(let A=0;A<4;A++)for(let E of D){let I=(A-1.5)*(.85-.43*g),R=E*(.64-.37*g),k=(A===0||A===3)==E>0?Ee:xe,F=(z,q)=>y(I+z,.16+(.27+.13*E)*(1-x),R+q);w([F(-.18,-.19),F(.18,-.19),F(.18,.19),F(-.18,.19),F(-.18,-.19)],k,.046,1.9,!0),P(F(-.11,0),F(.11,0),k,.073),C(F(0,.18*E),he,.047)}s(y(0,.23),b*(1.56-.61*g),Ee,.036,m*1.75,!0);for(let A of D)w([y(0,.23),y(0,1.59),y(.73*A,1.59+.71*(1-g))],A<0?xe:Ee,.048,1.36)}else if(o==="route")for(let A of[-1,0,1]){let E=A*(.91-.49*g),I=A?l:he,R=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]],k=R.map(([F,z])=>y(F,.19,z+E));w(k,I,.062,1.65,!0);for(let F of[0,2,3,5]){let[z,q]=R[F];C(k[F],I,.085),A&&P(k[F],y(z,.26+x*(1-g)*(1.32+.23*Te(F*2)),q+E),I,.037)}}else if(o==="zero"){for(let A of D){let E=A===1?l:Ee;for(let I=0;I<4;I++){let R=(I-2)*.63,k=A*(I%2?1:-1)*(.72-.69*g);w([v(R,1.29-k),v(R,1.29+k),v(R+.63,1.29+k)],E,.047,1.35)}P(v(-1.24,1.29+A*(1-g)),v(1.24,1.29-A*(1-g)),E,.041)}s(y(0,.17),b*(1.31-.81*g),l,.046,m*1.47,!0,c*6,Ie,8)}else if(o==="fsm"){let A=[];for(let E=0;E<4;E++){let I=E*Ie/4+c*.92,R=1.14-.85*g,k=v(R*Nn(I),1.32+R*Te(I));A.push(k),s(k,.23*b,E===u%4?he:l,.046,m*1.91,!1),e(k,.13,l,m*1.6)}for(let E=0;E<4;E++){let I=A[E],R=A[(E+1)%4];w([I,R],E===u%4?he:l,.034,1.55),i(I.clone().lerp(R,x),he,.48,m)}S(-1.12,.71,0,0,l),S(1.12,-.71,0,0,l)}else if(o==="proof"){for(let A of D){let E=A>0?l:xe,I=A*(1.22-.65*g);for(let R=0;R<4;R++){let k=.49+R*.56,F=R<2?.78:1.88;w([v(I,k),v(I*.81,k),v(I*.81,F),v(I*.48,F),v(0,1.33)],E,.037,1.45),i(v(I,k),E,.36,m*1.47)}w([v(-.45,1.33),v(0,1.33+A*.46),v(.45,1.33)],he,.048,1.7)}e(v(0,1.33),.16+.34*g,l,m*1.9)}else if(o==="spectrum"||o==="interleave"){let A=o==="interleave",E=A?10:15;B(1.04,.77,6,xe);for(let R=0;R<E;R++){let k=R/(E-1),F=(k-.5)*2.48,z=(R+u)%2,q=A?z?Ee:xe:R===7?he:R%3?xe:Ld,dt=.17+(A?z?1.17:2.25:.42+1.76*(.58+.42*Te(k*19+c*8))*(.32+.75*Te(Math.PI*k)))*rt(c,-.42+.119*k,-.19+.11*k)*(1-.68*g),wt=v(F,dt);n(v(F,.12),wt,q,b*(A?.067:.043),m*1.37),w([v(F-.052,dt+.09),v(F+.052,dt+.09)],he,.044,1.7),R%4===1&&i(wt,q,.78,m*.79)}let I=2.68*rt(c,-.356,.024)-1.34;P(v(I,.12),v(I,2.65),he,.041),t(52,R=>y(2.55*R-1.275,1.48+.47*Te(R*Ie*1.6-c*11),.58),xe,.024,m*1.2)}else if(o==="clamp"||o==="crab"){let A=1.21-.14*x-.88*g+.47*p;for(let E of D){let I=E===1?bn:xe,R=A*E;S(R,.54,1.42*E,.94,I);let k=v(R,.23),F=v(R,2.34);P(k,F,I,.057);for(let z=0;z<3;z++){let q=.57+z*.69,J=v(R-.26*E,q);w([v(R+.168*E,q-.19),J,v(R+.168*E,q+.19),v(R+.168*E,q-.19)],I,.053,1.58),P(v(R-.28*E,q-.205),v(R-.28*E,q+.205),Ee,.037)}i(v(R,1.23),I,1.9,m*.55)}s(y(0,.14),b*A,bn,.059,m*1.26,!0,0,Ie,8)}else if(o==="fanout"||o==="cicada"){let A=v(0,2.62);for(let E=0;E<4;E++){let I=(E-1.5)*.74,R=E%2?Ee:bn,k=1.84-.26*(E%2),F=.185+(.82+.23*Te(20*c+E))*(1-g);w([A,v(0,2.16),v(I,2.16),v(I,k)],R,.043,1.05);let z=v(I,F);P(v(I,k),z,R,.046),w([v(I-.22,F-.21),v(I-.22,F+.21),v(I+.22,F),v(I-.22,F-.21)],he,.029,1.6),e(z,.153,R,m*1.66),S(I,.58,I+.18,.91,R)}s(A,.14,he,.046,m*1.6,!1,Math.PI/4,Ie,4)}else if(o==="chop")for(let A of D){let E=A>0?bn:xe,I=1.31-.25*x-.72*g,R=z=>y(I*Nn(Ie*z+A*c*4),1.29+A*I*Te(Ie*z),.46);t(40,R,E,.04,m*1.7);let k=v(A*I,.4),F=v(-A*I,2.18);P(k,F,E,.072),e(F,.26,he,m),_(A*1.09,1.26,A===1,E);for(let z=0;z<6;z++)e(R(z/6),.121,E,m*1.35)}else if(o==="buck"||o==="fish"){for(let A=0;A<3;A++){let E=1.16-.36*g,I=(2.39-A*.74)*(1-.83*g),R=A*Ie/3+c*6,k=[Ee,bn,Hh][A];t(80,z=>y(E*Nn(R+z*Ie),I+Te(z*12*Math.PI)*.129,E*Te(R+z*Ie)),k,.063,m*1.42);let F=y(E*Nn(R),I,E*Te(R));e(F,.286,he,m*1.63),w([F,M(E*Nn(R),E*Te(R))],k,.039,1.13)}B(.94,.64,5,Ee)}else if(o==="shell"){for(let A=0;A<3;A++){let E=A*Ie/3+c*4;t(54,I=>{let R=(.19+1.12*I)*(1-.7*g);return v(R*Nn(E+I*6),1.35+R*Te(E+I*6))},A===1?xe:l,.058,m*1.72)}s(v(0,1.35),.29,he,.056,m*1.72,!1,c,Ie,4)}else if(o==="bridge"){let A=1.23+.24*x;w([M(-1.24,-.88),M(1.24,-.88),M(0,1.17),M(-1.24,-.88)],xe,.05,1.45,!0),C(M(0,1.17),he,.094);for(let E of D){let I=E*(1.44-.24*x-1.04*g+.71*p),R=E<0?xe:16756811;S(E*.9,-.88,E*1.52,.03,R),P(y(I,.21,-.17),y(I,2.18,.24),R),_(I,2.47,E<0,R,.21,.149);for(let k=0;k<3;k++){let F=k*.081;t(38,z=>y(I*(1-z*.93),A+E*(.23*Te(z*Ie*1.58+c*14)+F)*(1-g),.48),R,.022,m*(k?.47:1.67))}i(y(I,A,.19),R,1.72,m*.62)}}else if(o==="sar"){B(1.16,.82,8,Ee);for(let A=0;A<4;A++){let E=(A-1.5)*.672,I=A%2===0,R=I?Ee:xe,k=rt(c,-.35+A*.064,-.24+A*.064),F=2.63-.34*k-(I?1.96:.92)*g+.33*p,z=.12+.202*2**-A;for(let q of D)P(v(E-z,F+q*.101),v(E+z,F+q*.101),R,.064);w([v(E,F-.12),v(E,.087)],R,.021,.61),I?w([v(E,2.58),v(E,2.84)],he,.066,k*1.6):w([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([q,J])=>v(E+.083*q,2.71+.123*J)),R,.034,k*1.32),C(M(E,.58),R,.086),i(v(E,F),R,.9,m*.56)}}else if(o==="pump"||o==="supply"){let A=o==="supply";for(let E of D){let I=E*(A?.9:1.09),R=E<0||A?bn:Ee;S(I,-.64,0,.79,R);let k=A?.48+1.76*x:1.32+.67*E*Te(c*17+u*3)*(1-g);for(let F of D)P(y(I-.31,k+.124*F,.23),y(I+.31,k+.124*F,.23),R);w([y(I,.06,.23),y(I,k-.13,.23)],R),_(I,k+.412,E<0||A,R);for(let F=0;F<4;F++){let z=(c*3+3+F/4)%1,q=z*(k-.14);n(y(I-.091,q,.23),y(I+.091,q,.23),R,.078,m*1.5)}i(y(I,k,.22),R,1.2,m*.73)}for(let E=0;E<3;E++){let I=(.29+E*.29)*(A?1:.31+g);s(y(0,.08+(A?x:1-g)*E*.74),I*b,bn,.055,m*1.38,!0,c*4+E,5.36,32)}}else if(o==="switch"){B(1.06,.88,7,bn);for(let A of D){let E=A*1.17,I=A<0?1.88:1,R=v(E,I),k=v(A*.17,I),F=(1-rt(c,-.26+.08*A,-.035+.045*A))*1.07,z=v(E-A*Nn(F),I+Te(F));w([M(E,.58),R],bn,.043),w([k,v(A*.17,.34),v(A*.64,.34)],Ee),P(R,z,bn,.083);for(let q of[R,k])s(q,.118,Ee,.046,m*1.42);e(z,.216,he,m*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let A=o==="gate",E=o==="sync",I=y(0,1.35,.12),R=b*(1.06+.22*x-.46*g+.45*p);for(let k of D){let F=k<0?E?xe:Ld:A?Fr:Ee,z=Math.PI*.5+k*(1-g)*(2.7+c*5.3)+u*Math.PI,q=(J,dt)=>I.clone().add(new O(Nn(J)*R*dt,Te(J)*R*dt,.33));s(I,R*(k<0?1:.86),F,.033,m*1.22,!1,z,5.98);for(let J=0;J<16;J++){let dt=z+Ie*J/16;w([q(dt,1),q(dt,J%4?1.09:1.19)],F,J%4?.021:.06,1.64)}A?P(v(.29*k,.66),v(.29*k,2.09),Fr,.205):P(q(z,.08),q(z,1),F,.043),e(q(z,1),.219,F,1.55*m)}s(I,.24,he,.05,m*1.61,!1,Math.PI/2,Ie,4),i(I,l,2.62,m*.38)}else if(o==="edge"||o==="bug"){let A=o==="bug",E=A?Fr:Ee,I=A?.85-.78*g:-.82+.83*g;for(let R=-1;R<=1;R++){let k=(A?2.49:1.83)+.25*R,F=I+.185*R,z=[v(-1.56,.44+.16*R),v(F,.44+.16*R),v(F,k),v(1.55,k)];w(z,E,R?.043:.094,R?.67:1.24),R||w(z,he,.019,1.7)}for(let R of D){let k=R*(1.32-x*.26-.88*g);w([y(k,-.02,.19),y(k,2.71,.19),y(k-R*.22,2.71,.19)],A?Ee:xe,.046,1.53),S(k,.19,1.55*R,.82,E),A&&P(v(k-R*.24,2.21),v(k,1.38*(1-g)+.29),Fr,.13)}for(let R=-6;R<=6;R++)w([M(R*.23,1),M(R*.23,R%3?.85:.66)],E,.044,1.48,!0);A&&w([v(-1.24,.89),v(-.54,.89),v(-.54,2.77),v(-.35,2.77),v(-.35,.89),v(.87,.89)],Fr,.045,1.25),e(v(I,A?.41:1.89),.34,he,1.48*m)}else if(o==="jelly"){let A=1.43-.32*x-.84*g+.44*p;for(let E of D){let I=E*A;for(let R=0;R<3;R++)P(y(I,.16,.46*R-.39),y(I,2.64,.46*R-.39),xe,.05);_(I,2.94,E===1,xe,.13,.146),i(y(I,1.26,.42),xe,1.81,m*.59)}for(let E=0;E<(h.heavy?5:3);E++)t(22,I=>y((2*I-1)*A,.51+E*(h.heavy?.45:.76)+Te(I*42+E+c*37)*.133*Te(Math.PI*I),.38),E%2?he:xe,.027,m*1.23)}else if(o==="ray"){for(let E=0;E<6;E++){let I=.09+(1-g)*(.46+E*.48),R=b*(.33+E*.231+.13*p);s(y(0,I),R,Hh,.063,m*1.05,!0,c*6+E*2,4.9,26);let k=c*6+E*2;e(y(Nn(k)*R/b,I,Te(k)*R/b),.195,xe,1.5*m)}let A=[v(-1.5,2.63)];for(let E=1;E<=5;E++){let I=E*.53-1.52;A.push(v(I,A.at(-1).y/b-.13/b),v(I,(2.61-E*.47)*(1-g)+.05))}w(A,xe,.048,1.57),i(y(0,.32),Hh,2.98,m*.93)}else if(o==="dragon"){let A=h.heavy?5:3,E=1.36-.53*g+.32*p,I=(R,k)=>y(E*Nn(R),1.51+E*Te(R),k);for(let R=0;R<A;R++){let k=Ie*R/A+c*3.87,F=R===Math.floor((c+1)*16)%A?xe:11429119,z=(dt,wt)=>y((E+wt)*Nn(k)-dt*Te(k),1.51+(E+wt)*Te(k)+dt*Nn(k),.41),q=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];w(q,F,.143,.37),w(q,he,.034,1.5),s(z(.35,0),.093*b,F,.056,m*1.7),t(16,dt=>I(k+.36+dt*(Ie/A-.62),.41),F,.051,m*1.6),i(z(.35,0),F,1.1,m);let J=Ie*(c*1.68+R/A);e(I(J,.47),.178,xe,m*2)}}}}var d_={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},Nd=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]}];function Fd(){let e=new Uint8Array(12288);for(let[s,r]of Nd.entries())for(let[a,o,c,l=c]of r.parts)for(let[h,u]of[c,l].entries())for(let[d,f]of u.entries())for(let m=0;m<f.length;m++){if(f[m]===".")continue;let g=d_[f[m]],x=h*32+a-r.x+m,p=s*24+o-r.y+d;e.set([g>>16,g>>8&255,g&255,255],4*(p*64+x))}let i=new bs(e,64,48);return i.colorSpace=Je,i.minFilter=i.magFilter=dn,i.needsUpdate=!0,i}function Bd(n,t,e){let i=Nd[t];i?n.set(i.x,i.y,e):n.set(0,0,0)}var Kc=(...n)=>new O(...n),tn=Math.sin,Od=Math.cos,p_=["jelly","bug","dragon","ray"],m_={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},g_=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],x_={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},ss=(n,t,e,i,s)=>s*Math.exp(-1.5*((n/e)**2+(t/i)**2));function Xh(n,t,e,i,s){let r={value:new O},a={value:new Bt},o={value:0},c={value:0},l={value:0},h=new Ye({map:t.map});h.onBeforeCompile=v=>{Object.assign(v.uniforms,{glow:a,flash:o,fade:c,tint:l,expression:r,expressionKeys:{value:t.faces||t.map}}),v.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow,expression;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let u=new ui(i,h);u.name="duel-"+e,u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0;let d=Array.from({length:s},()=>new an),f=Kc();u.add(...d);let m=new Ri(d);u.bind(m),n.track.push(m),n.scene.add(u);let g=n.contact(0,.035,0,1,1,.97),x=Kc(),p=Kc(),b=(v,w,C,P=0,_=0,S=0,D=0,B=0,A=0)=>{let E=d[v];E.rotation.set(_,S,P,"YXZ"),E.position.set(w+D,C+B,A).sub(f.set(w,C,0).applyQuaternion(E.quaternion))};function y(v,w,C,P,_,S,D,B,A,E,I,R=0){u.geometry=v,u.scale.setScalar(S),u.position.set(C,P,_),u.rotation.set(0,D,B,"YXZ"),u.updateMatrixWorld(!0),u.getVertexPosition(v.userData.anchor,x).applyMatrix4(u.matrixWorld),p.set(C,P+.51*S,_+.14*S),g.position.set(C,.058,_),g.scale.set(S*1.51,S*.76,1),g.material.opacity=.91*(1-R),a.value.setHex(A),o.value=I,l.value=E,c.value=R,u.castShadow=R<.35,u.userData.pose=w}function M(){let v=u.geometry;return{id:e,form:u.userData.form,pose:u.userData.pose,triangles:v.index.count/3,depth:v.boundingBox.max.z-v.boundingBox.min.z,bones:d.length,angles:d.map(w=>w.rotation.z),socket:x.toArray(),position:u.position.toArray(),flash:o.value}}return{body:u,shadow:g,face:r,bend:b,place:y,socket:x,center:p,stats:M}}function Wh(n,[t,e]){let i=0,s=1/0,r=n.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-t)**2+(r.getY(a)-e)**2;o<s&&(s=o,i=a)}return i}var __={jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]};function qh(n,t,e,i,s){let r=__[i];return t.userData.crown=Wh(t,r?[(r[0]-120)/s,(232-r[1])/s]:[0,1.09]),t.userData.anchor=Wh(t,e),n.track.push(t),t}var v_=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function y_(n,t,e){let i=g_[e].map((o,c)=>{let l=c===5?.17:c===2?-.054:0,h=(m,g)=>.016+Math.max(ss(m-l,g-.795,.208,.23,.145),ss(m-l*.45,g-.463,.175,.258,.117),ss(Math.abs(m)-.19,g-.166,.085,.22,.066),ss(m-o[0],g-o[1],.118,.09,.068))*rt(g,0,.1),[u,d]=v_[e][c];return qh(n,oi(e,c,t,h,(m,g)=>{if(g<.233&&Math.abs(m)>.073){let _=(1-rt(g,.096,.233))*rt(Math.abs(m),.073,.121);return[[0,m<0?7:8,0,0],[1-_,_,0,0]]}let x=1-rt(Math.hypot((88+m*136-u)/17,(158-g*136-d)/(c===4?9:14)),.94,1.44),p=rt(g,.06,.43),b=Math.max(x,rt(g,.58,.71)),y=e?0:rt(m,.12,.285)*rt(g,.438,.571)*(1-rt(g,.647,.782)),M=rt(-m,.036,.165)*rt(g,.31,.49)*(1-rt(g,c===3?.714:.575,c===3?.82:.72)),v=rt(Math.abs(m),.103,.258)*rt(g,.06,.185)*(1-rt(g,.322,.45)),w=Math.max(M,y,v),C=w*(1-x);return[[0,1,2,w===M?3:w===y?4:m<0?5:6],[(1-p)*(1-C),p*(1-b)*(1-C),p*b*(1-C),C]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][e],r=Xh(n,t,s,i[0],9),a=[-1,1].map(o=>n.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let c of a)c.visible=o},r.draw=(o,c,l,h,u)=>{let d=tn(3.14*c+e*1.89),f=tn(4.8*c+e*2),m=h.hp<=0,g=o.counter&&o.targets.includes(s),x=o.sync&&s===(o.partner||"qi"),p=o.actor===s||x,b=!m&&p&&!o.counter&&o.kind!=="idle",y=h.guard||b&&o.kind==="guard"&&o.tech!=="gate",M=g?o.kick*(y?.29:1):0,v=g&&!y&&o.u>=o.contact&&o.u<o.contact+.232,w=o.rise+(x?o.duet?.174:.205:0),C=b?x?rt(o.u,.09,w-.066)*(1-rt(o.u,w-.06,w+.034)):o.ready:0,P=b?x?rt(o.u,w-.095,w+.026)*(1-rt(o.u,o.last+.025,o.end-.038)):o.act:0,_=b?x?rt(o.u,w-.101,w+.095)*(1-rt(o.u,o.last+.046,o.end)):o.drive:0,S=b&&!o.support?o.sync?rt(o.u,w-.062,w+.041)*(1-rt(o.u,w+.041,w+.139)):o.impulse:0,D=b&&!o.support?o.follow:0,B=g?M:0,A=g?rt(o.u,.045,o.contact-.072)*(1-rt(o.u,o.contact-.042,o.contact+.036)):0,E=g&&!y&&o.u>=o.contact+.232&&o.u<o.contact+.349,I=0;if(v)I=5;else if(y||m)I=4;else if(E)I=1;else if(b&&o.u>.036&&o.u<o.end-.054){let it=o.u<w-.036,et=o.u>o.last+.19;if(e!==2&&(!o.support||o.tech==="gate")){let K=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;I=et?6:it?o.u<w*.52?6:7:K?8:e===1?7:6}else e===2?I=et?1:it?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:I=et||it?1:3}let R=(c+e*1.37)%(e?3.71:4.07);Bd(r.face.value,I===0?e:-1,rt(R,1.38,1.414)*(1-rt(R,1.472,1.498)));let k=(o.spread||o.duet)&&b?tn(Math.PI*_)*.12:0,F=k+.011*d-.052*C+.058*P-.087*B+.052*S-.031*D+.028*A,z=.009*d-.026*C-.012*P+.011*B-.021*A+.01*S,q=(e?.84:1)*(S-.59*D),J=b&&!o.support?(e?.29:.67)+(o.duet?.18:0):0,dt=tn(Math.PI*_),wt=o.u>o.last,It=.039*B;r.bend(1,0,.27,F,.015*f,.05*P,0,z),r.bend(2,0,.57,F*.56+.016*f+.031*A,.034*C,-.061*C,-F*.35,z*1.21),r.bend(3,-.06,.55,I===8?0:F+.061*d+.196*C-.061*P-.097*q+.092*A,.044*q,.122*P,-.021*P-.043*q,z+.006*f),r.bend(4,.079,.619,.12*f+.21*C-.167*P+.154*D-.203*B+.117*dt,.055*d,.25*f,-F*.37,z,.023*f),r.bend(5,-.1,.423,.077*f-.108*P,.09*f,0,0,z*.5),r.bend(6,.104,.417,.113*tn(4.8*c-1.24)+.17*P,-.082*f,0,0,z*.5);let Pt=o.units.length,$=(Pt===1?3:Pt===2?2.23+2.67*u:1.38+2.39*u)-J*_+.04*C+.35*M,tt=k*2+(Pt===1?1.03:1.04-u*(Pt===2?1.58:1.07))+.21*_,pt=(e===2?2.15:2.08)*(m&&!v?.78:1),ut=J/pt*(_-rt(_,0,.71)),ft=J/pt*(_-rt(_,.29,1)),H=J*.066*tn(Math.PI*rt(_,0,.71)),ot=J*.061*tn(Math.PI*rt(_,.29,1));r.bend(7,-.219,.13,(wt?-.096:.126)*H*16,0,0,ut,H+It),r.bend(8,.219,.13,(wt?.112:-.11)*ot*16,0,0,ft,ot);let N=Math.atan2(l.position.x-$,l.position.z-tt);r.place(i[I],m&&!v?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][I],$,.015,tt,pt,N+.04*C-.045*P,m?-.23:0,[7012335,16758080,7798669][e],m?-.46:P+C*.51,g&&!y&&o.motion?.219*o.peak:0),r.body.userData.form=I;for(let[it,et]of a.entries())et.position.set($+(it?1:-1)*.435+pt*(it?ft:ut),.069,tt+.023),et.material.opacity=.91-8*(it?ot:H+It)},r}function M_(n,t,e){let[i,s,r,a]=m_[e],o=p_.indexOf(e),c=(f,m)=>.014+Math.max(ss(f,m-.52,.344,.345,.149),ss(f-r*.74,m-a,.201,.15,.104),ss(f+.25,m-.36,.237,.25,.085));function l(f,m){let g=(y,M,v=0,w=0)=>[[0,y,v,0],[(1-w)*(1-M),(1-w)*M,w,0]];if(e==="jelly"){let y=Fe.clamp((f+.442)*5.4,0,4.99),M=Math.floor(y),v=rt(y-M,.23,.85),w=1-rt(m,.238,.674);return[[1,2+M,3+M,0],[1-w,w*(1-v),w*v,0]]}if(e==="bug"){let y=rt(f,.027,.229)*rt(m,.215,.448),M=rt(-f,.027,.31)*rt(m,.34,.6),v=1-rt(m,.093,.416),w=rt(f,.29,.473)*rt(m,.457,.65),C=rt(m,.54,.82),P=rt(f,-.205,-.097),_=rt(f,.096,.215),S=(1-y-M)*v;return w>0?g(1,y,2,y*w):M>0?[[0,3,4,5],[(1-M)*(1-v),M*(1-C),M*C,S]]:[[0,1,f<0?5:7,6],[1-y-S,y,S*(f<0?1-P:_),S*(f<0?P:1-_)]]}if(e==="dragon"){let y=rt(m,.49,.762)*rt(f,-.25,.026),M=rt(m,.61,.85)*rt(-f,.03,.31),v=rt(f,-.085,.263)*(1-rt(m,.37,.49));if(v>0)return g(4,v,5,v*(1-rt(m,.08,.236)));let w=y*rt(f,.134,.33),C=M*(1-y);return[[0,1,2,3],[1-y-C,y-w,w,C]]}let x=rt(m,.437,.69)*rt(-f,-.084,.319),p=x*rt(m,.723,.93),b=rt(Math.abs(f),.112,.621)*(1-x);return[[0,1,2,f<0?3:4],[1-x-b,x-p,p,b]]}let h=qh(n,oi(0,o,t,c,l,null,{size:240,height:i,base:232}),[r,a],e,i),u=Xh(n,t,e,h,8),d=x_[e].map(f=>Wh(h,f));return u.pads=d.map(()=>Kc()),u.draw=(f,m,g,x)=>{let p=f.counter?f.ready:0,b=f.counter?f.act:0,y=f.counter?f.drive:0,M=!f.counter&&!f.support?f.kick:0,v=f.life<=0?rt(f.u,f.last+.046,f.end-.016):0,w=f.stun?.8:0,C=1+.96*p+.75*b-w*.65,P=tn(m*2.7)*C,_=tn(m*4.1+.82)*C,S=f.counter?rt(f.u,f.contact-.135,f.contact+.012)*(1-rt(f.u,f.contact+.084,f.end)):0,D=f.counter?f.impulse:0,B=f.counter?f.follow:0,A=.124*p-.119*b+.15*M-.101*w+.07*B-.048*D;if(e==="jelly"){u.bend(1,.1,.57,.038*P+A*.4,.073*_,.08*P,.016*_,.025*P+.046*p-.077*S+.064*D);for(let z=0;z<6;z++){let q=tn(3.82*m+z*1.23)*C,J=(z-2.5)*.146;u.bend(z+2,J,.58,.169*q+-.53*J*p+J*(.72*b+.36*S)-.21*M-.131*B,.23*Od(3.82*m+z),.147*q,.018*_,.035*Od(m*3.8+z),.045*q)}}else if(e==="bug"){let z=tn(m*13.7)*C;u.bend(1,.07,.49,A+.044*_,.12*P,.071*_),u.bend(2,.21,.52,A+.1*_+.32*p-.44*S,.125*_,0,0,.114*A-.071*S),u.bend(3,-.035,.535,.082*z+.48*p-.17*b,.48*z,.22*_),u.bend(4,.013,.488,.057*z+.13*_+.12*p,.32*z,.25*P);for(let q=5;q<=7;q++)u.bend(q,(q-6)*.24,.375,.1*tn(m*6+q*4)+.21*b-.32*p+.24*S,.14*P,.097*_)}else if(e==="dragon")u.bend(1,-.066,.498,.06*P+A+.14*p-.18*S,.067*_,.115*P),u.bend(2,.136,.715,.074*P+A*1.25,.12*_,.094*P,-.21*A,.2*A+.027*P),u.bend(3,-.08,.724,.111*_-.14*b,.15*_,.22*P,0,.036*P),u.bend(4,.065,.302,.16*_-.46*b+.36*p,.1*_,.23*P),u.bend(5,.303,.184,.21*tn(m*4.1+.1)-.3*b,.21*_,-.35*P,0,.027*_);else{u.bend(1,-.21,.58,.106*P-.157*p,.135*P,.15*_),u.bend(2,-.356,.735,.137*tn(m*3.66)+.325*p-.29*b-.19*S,.19*_,.19*P,.021*P,.031*_);for(let z=0;z<2;z++){let q=z?1:-1;u.bend(3+z,.07*q,.37,q*(.119*P+.33*p-.194*b-.22*S),.16*_,.197*_*q)}}let E=[.15*D-.069*B+.21*p,.279*p+.195*D-.12*S,.11*p-.033*y,.41*p-.24*S+.136*B][o],I=[.236,.268,.178,.476][o]+.041*P+.017*_+.028*p+.021*y-.063*w+E,R=[.25,.74,.48,.83][o]*(f.heavy?.93:1.29)*y+.098*D,k=[.025*_,.093*p-.068*b,-.033*p+.027*b,-.24*p+.15*b-.046*B][o],F=v?"fade":M>.05?"hurt":w?"stun":p>.06?"cast":b>.03?"attack":"idle";u.place(h,F,-4.66+.75*R-.234*p-.268*M,I,.55+.28*y,s*.86,g+.08+.056*_-.104*b,.021*P+A*.62+k,x,1.3*p+.52*b,f.motion&&!f.counter&&!f.support?f.peak*.271:0,v),f.counter&&d.forEach((z,q)=>{let J=u.pads[q];u.body.getVertexPosition(z,J).applyMatrix4(u.body.matrixWorld),J.z+=.153})},u}var b_=["crab","fish","cicada","shell"];function S_(n,t,e){let i=b_.indexOf(e),s=[143,141,143,134][i],r=[1.47,1.44,1.48,1.55][i],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i],o=(h,u)=>{let d=0,f=0;return i===0?h>.22&&u>.32?(d=1,f=rt(h,.237,.382)):(d=h<0?2:3,f=1-rt(u,.1,.37)):i===1?(d=h<-.12?1:u>.48?2:3,f=d===1?rt(-h,.145,.361):rt(Math.abs(u-.48),.24,.421)):i===2?(d=u>.41?1:2+(h>0?1:0),f=d===1?rt(u,.412,.73)*(1-rt(h,.018,.288)):1-rt(u,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((u+.13*h)*6))),f=Math.max(rt(h,.18,.426),1-rt(u,.069,.36))),[[0,d,0,0],[1-f,f,0,0]]},c=qh(n,oi(0,4+i,t,(h,u)=>.018+ss(h,u-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a,e,s),l=Xh(n,t,e,c,7);return l.pads=[l.socket],l.draw=(h,u,d,f,m)=>{let g=i!==0,x=tn(u*(3.1+i*.28)+m*1.85),p=h.counter?h.ready:0,b=h.counter?h.drive:0,y=h.counter?h.impulse:0,M=!h.counter&&!h.support?h.kick:0,v=h.life?0:rt(h.u,h.last+.013,h.end-.015),w=h.stun?.76:1,C=x*w;for(let B=1;B<=5;B++){let A=tn(u*5.67+B*1.25),E=.093*A,I=0;i===0&&(E=B===1?.125*x+.76*p-.47*b:(B===2?1:-1)*(.099*A+.24*b)),i===1&&(E=B===1?.18*A-.43*b:.063*C,I=.29*x),i===2&&(E=B===1?.139*A+.267*p-.148*y:.116*x,I=B===1?.69*tn(u*22):0),i===3&&(E=.14*A+.2*p-.35*b+.082*B*y,I=.22*C),l.bend(B,i===1?-.187:.101,i===0?.39:.47,E*w,.05*x,I)}let P=m===1?-1.88:-1.02,_=m===1?i===0?1.01:1.59:-2.35,S=g?(m===2?1.24:.32)+.087*C:.052+.027*C,D=v?"fade":M>.02?"hurt":h.stun?"stun":p>.04?"cast":b>.04?"attack":"idle";l.place(c,D,P+.596*b-.202*p-.256*M,S+.167*p+.105*y-(g?.17:0)*Number(h.stun),_+.115*b,r*.92,d+.13*p-.17*b,.048*C+.16*p-.189*b+.171*M-(1-w)*.69,f,p+.83*b,h.motion&&!h.counter&&!h.support?h.peak*.25:0,v)},l}function kd(n){let t=Math.tan(n.battlefield.angle*Math.PI/180),e=is(n.images.duellists,t),i=is(n.images.guardians,t);e.faces=Fd(),n.track.push(e.map,i.map,e.faces);let s={},r={};function a(o,c,l,h,u){let d={};for(let f of Object.values(s))f.show(!1);o.units.forEach((f,m)=>{let g=["lu","qi","captain"].indexOf(f.id),x=s[f.id]??=y_(n,e,g);d[f.id]=x,x.show(!0),x.draw(o,c,u,f,m)});for(let f of Object.values(r))f.body.visible=f.shadow.visible=!1;for(let f of o.foes){let{id:m,pic:g,life:x,stun:p,slot:b}=f,y=r[m]??=b?S_(n,i,g):M_(n,i,g),M=o.counter&&m===o.source,v=!o.counter&&o.targets.includes(m);if(y.body.visible=y.shadow.visible=x>0||!!o.fallen?.includes(m),!y.body.visible)continue;let w={...o,life:x,stun:p,counter:M,support:!v||o.support};y.draw(w,c,l,h[g],b),d[m]=y}return d}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var _e=(...n)=>new O(...n),ce=Math.sin,Xe=Math.cos,rs=2423551,gi=16757557,os=4521901,Yn=16773581,Qc={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357};function w_(n){let e=new de,i=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let y=0;y<10240*4;y+=4)r.push(y,y+1,y+2,y+2,y+1,y+3);e.setIndex(r);for(let[y,M]of[["position",i],["color",s]])e.setAttribute(y,new Se(M,3).setUsage(To));let a=new Oe({vertexColors:!0,blending:Hn,depthWrite:!1,transparent:!0,side:ke,fog:!1});a.forceSinglePass=!0;let o=n.mesh(e,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let c=new Bt,l=[],h=0,u=0;function d(y,M,v,w){if(w<=.003||v<=0)return;let C=l[u++];C||(C=new Ms(new ji({map:n.halo,transparent:!0,blending:Hn,depthWrite:!1,fog:!1})),n.scene.add(C),C.renderOrder=6,l.push(C)),C.position.copy(y),C.visible=!0,C.material.color.setHex(M),C.scale.set(v,v,1),C.material.opacity=w}function f(y,M,v,w,C,P=!1){if(C<=.001||h>=10240)return;let _=M.x-y.x,S=P?M.z-y.z:M.y-y.y+.252*(M.z-y.z),D=w*.5/Math.max(1e-5,Math.hypot(_,S));c.setHex(v).multiplyScalar(C);let B=-S*D,A=P?0:_*D,E=P?_*D:0;for(let I=0;I<4;I++){let R=h*12+I*3,k=I%2?1:-1,F=I<2?y:M;i[R]=F.x+B*k,i[R+1]=F.y+A*k,i[R+2]=F.z+E*k,s[R]=c.r,s[R+1]=c.g,s[R+2]=c.b}h++}function m(y,M,v,w,C,P=!1){let _=M(0);for(let S=1;S<=y;S++){let D=S/y,B=M(D);f(_,B,v,typeof w=="number"?w:w(D),C,P),_=B}}function g(y,M,v,w,C,P=!1,_=0,S=ae,D=56){C<=.001||m(D,B=>{let A=_+S*B;return _e(y.x+M*Xe(A),y.y+(P?0:M*ce(A)),y.z+(P?M*ce(A):0))},v,w,C,P)}function x(y,M,v,w){for(let C=0;C<4;C++){let P=C*Ft/4,_=(C%2?.37:C===2?.84:1)*M,S=_e(Xe(P)*_,ce(P)*_,0);f(y.clone().sub(S),y.clone().add(S),v,.024,w*(C%2?.7:1.25))}d(y,v,M*2.9,w)}function p(){h=u=0}function b(){for(let y=u;y<l.length;y++)l[y].visible=!1;e.setDrawRange(0,h*6);for(let y of Object.values(e.attributes))y.clearUpdateRanges(),h&&y.addUpdateRange(0,h*12),y.needsUpdate=!0;return h}return{glow:d,line:f,path:m,ring:g,star:x,begin:p,finish:b}}function zd(n){let t=kd(n),e=w_(n),i=Ud(e),{begin:s,finish:r,line:a,path:o,ring:c,star:l,glow:h}=e,u=new Bt,d=new Bt(n.battlefield.sun),f=n.sun,m=n.scene.children.find(_=>_.isHemisphereLight),g;function x(_,S,D,B,A,E=!1){if(A<.01)return;let I=(R,k)=>_e(_.x+Xe(k)*S*R,_.y+(E?0:ce(k)*S*R),_.z+(E?ce(k)*S*R:0));c(_,S,D,.016,A*1.22,E),c(_,S*.66,D,.011,A*.95,E),c(_,S*1.04,D,.08,A*.19,E);for(let R=0;R<4;R++){c(_,S*.87,Yn,.03,A*1.72,E,R*Ft/2-B,1.05,12);let k=R*Ft*.5+B*.53;a(I(.69,k),I(.69,k+Ft*.5),D,.016,A,E),a(I(.69,k+Ft*.25),I(.69,k+Ft*.75),D,.016,A,E),l(I(1,k),.074,D,A)}for(let R=0;R<32;R++){let k=ae*R/32+B;a(I(R%4?.92:.81,k),I(1.01,k),D,.024,A*1.61,E)}}function p(_,S,D,B,A,E){if(D<0||D>.48)return;let I=A?1.33:1,R=1-rt(D,.016,.398),k=1-(1-D/.48)**3,F=(.13+1.24*k)*I;E&&c(_,F,S,.043*(1-k)+.008,R*1.7),A&&c(_,F*.91,Yn,.016,R*.92,!1,D*8,2.13),c(_e(_.x,.15,_.z),F*1.21,S,.045,R*.89,!0),h(_,S,3.56*I,R*.41),l(_,I*.597,16774861,1-rt(D,0,.185));for(let z=0;z<(A?41:26);z++){let q=z*2.4+B,J=.51+.55*ce(53*z)**2,dt=F*J*(.8+z%7*.155),wt=_e(Xe(q)*dt,ce(q)*dt,Xe(z*2)*.67),It=_.clone().add(wt);It.y-=D*D*2;let Pt=z%3?S:Yn;a(It,It.clone().addScaledVector(wt,-.25*(1-k)-.09),Pt,(.019+.047*(z%4)/3)*(1-k*.62),2.25*R),z%5===0&&h(It,Pt,.52,R)}if(E)for(let z=0;z<15;z++){let q=ae*z/15+B,J=Xe(q),dt=ce(q),wt=q+D*(z%3-1)*9,It=_.clone().add(_e(J*F*1.21,dt*F*.92-D*D*1.7,.31)),Pt=$=>It.clone().add(_e(Xe(wt+$)*.134,ce(wt+$)*.19,0));a(Pt(0),Pt(2.3),gi,.045,R*3),a(Pt(2.3),Pt(3.5),Yn,.019,R*2),a(Pt(3.5),Pt(0),gi,.024,R*2)}}function b(_,S,D,B,A){let E=rt(D.u,.012,D.rise*.78)*(1-rt(D.u,D.rise,D.rise+.084));if(!(E<=0))for(let I=0;I<12;I++){let R=I*2.4+B*2.8,k=A*(.82+.45*Xe(I*7)),F=z=>{let q=(1-z)*.26+1-rt(D.u,0,D.rise+.045),J=k*q,dt=R+z*.62;return _e(_.x+Xe(dt)*J,_.y+ce(dt)*J*.91,_.z+ce(dt+I)*J*.612)};o(9,F,S,z=>.006+.019*z,E*1.16),I%3===0?l(F(1),.088,Yn,E):h(F(1),S,.36,E)}}function y(_,S,D){if(S.support||S.kind==="idle")return;let B=S.heavy?1.25:1,A=S.counter?-1:1,E={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[S.pic];for(let I of S.age){if(I<0||I>.413)continue;let R=1-rt(I,.044,.403),k=rt(I,0,.361),F=_e(_.x,.124,_.z-.48);for(let z=0;z<19;z++){let q=z*2.4+1.5,J=.84+ce(z*21)*.26,dt=B*(.19+(1.12+.53*J)*k),wt=(S.pic==="ray"?1.12:.76)*J*4*k*(1-k),It=F.clone().add(_e(Xe(q)*dt-.32*A*k,wt,ce(q)*dt*.72));if(S.pic==="bug"){let Pt=q+D*6,$=_e(Xe(Pt)*.082,ce(Pt)*.102,0);a(It.clone().sub($),It.clone().add($),z%2?E:15619105,.048,R*1.36)}else S.pic==="ray"?a(It,It.clone().add(_e(Xe(q)*.14,(1-2*k)*.24,0)),E,.021,R*2.14):S.pic==="dragon"?c(It,.083*(1-.3*k),z%2?7667711:E,.018,R*1.75,!1,q+3*k,ae,4):h(It,E,.254,R*1.28);z%4===2&&l(It,.091,Yn,R)}if(S.pic==="jelly")for(let z of[-1,1])c(F,.58+k*1.25,E,.034,R,!0,D+z*1.53,2.33,23)}}function M(_,S,D){if(D<.01)return;let B=_.clone().add(_e(-.794,0,.14)),A=(E,I)=>_e(B.x+E*.54+.14*(E*E+I*I),B.y+I,B.z+E*.79);for(let E=-2;E<=2;E++)for(let I=-2;I<=2;I++){let R=E*.45,k=.52*I+Math.abs(E)%2*.26;Math.hypot(R,k)>1.055||o(6,F=>A(R+.3*Xe(F*ae),k+.3*ce(F*ae)),rs,.018,D*(.79+.29*ce(S*6+E+2*I)))}o(60,E=>A(Xe(E*ae)*1.22,ce(E*ae)*1.22),Yn,.027,D*1.42),h(B,rs,3.62,D*.61)}function v(_,S,D){for(let B=0;B<3;B++)o(56,A=>{let E=A*4.28+B*2.094+S*5;return _e(_.x+.913*Xe(E),.17+A*2.07,_.z+.97*ce(E))},os,A=>.028*ce(A*Ft),D*1.33);for(let B=0;B<14;B++){let A=(B*.731+S*.95)%1,E=2.4*B,I=_e(_.x+Xe(E)*.91,.12+2.41*A,_.z+ce(E)*.93);l(I,.121,os,D*ce(Ft*A))}h(_,os,3.28,D*.41)}function w(_,S,D,B,A){if(A<.005)return;let E=rt(S.u,.01,S.contact-.082),I=_.pads;I.forEach((R,k)=>{let F=A*rt(E,k*.49/I.length,.31+k*.55/I.length),z=k*1.5+D*4,q=k%2?Yn:B,J=.084+F*.144+.019*ce(z);if(!(F<.01))if(h(R,B,J*5.17,F*.89),S.pic==="dragon")c(R,J*1.56,q,.026,F*1.71,!1,z,ae,6),c(R,J*.97,rs,.04,F*1.84,!1,-z,ae,3);else if(S.pic==="jelly")c(R,J,rs,.023,F*1.44,!1,z,4.6,14),l(R,J*.84,Yn,F*1.67);else if(S.pic==="ray"){let dt=.18+.1*ce(z);for(let wt of[-1,1]){let It=R.clone().add(_e(-.11,wt*dt*.31,0));a(It,It.clone().add(_e(.22,0,0)),q,.042,F*1.95)}}else{let dt=R.x-J,wt=R.y-J*.5,It=[_e(dt,wt,R.z),_e(R.x,wt,R.z),_e(R.x,wt+J,R.z),_e(R.x+J,wt+J,R.z)];for(let Pt=0;Pt<3;Pt++)a(It[Pt],It[Pt+1],q,.041,F*1.9)}})}let C={};function P(_,S,D,B){s();let A=Qc[_.pic],E=_.motion?1:0,I=t.update(_,S,D,Qc,B),{lu:R}=I,k=I[_.counter?_.source:_.actor]||R,F=_.counter?Qc[_.tech]:Dd[_.tech]??(_.kind==="digital"?gi:_.support&&_.kind!=="guard"?os:rs),z=_.targets,q={};for(let ut of Object.keys(C))delete C[ut];for(let[ut,ft]of Object.entries(I)){let H=ft.center.clone(),ot=_.units.find(it=>it.id===ut)?.guard;H.z+=.165,H.x+=ot&&_.counter?-.77:0,q[ut]=H;let N=H.clone().project(B);if(C[ut]={x:(N.x+1)*800,y:(1-N.y)*450},_.aimedIds?.includes(ut)){let it=ft.body;it.getVertexPosition(it.geometry.userData.crown,N).applyMatrix4(it.matrixWorld).project(B),C[ut].crown={x:(N.x+1)*800,y:(1-N.y)*450}}}let J=q[z[0]]??q[_.focusId]??k.center,dt=I[_.source]||I.enemy||I[_.focusId]||k,wt=_.charge*E,It=_.peak*E,Pt=_.heavy||_.sync,$=n.bossLamp,tt=n.battleLight;u.setHex(A),n.energy.value=wt,f.color.copy(d).lerp(u,.038+wt*.092),f.intensity=n.battlefield.key*(1-wt*.29),m.intensity=n.battlefield.fill*(1-.27*wt),$.color.copy(u),$.position.set(dt.center.x,2.47,2.51),$.intensity=_.foes.some(ut=>ut.life>0)?4.1+1.19*ce(S*2)+wt*(_.counter?4:0):0,tt.position.set(R.center.x+.51,2.71,2.76),tt.color.setHex(16759914),tt.intensity=5.74,n.tide&&(n.tide.tide.value.copy(u),n.tide.time.value=S,n.tide.charge.value=wt);for(let[ut,{core:ft,halo:H}]of n.crystals.entries()){let ot=.71+.36*ce(S*3.35-ut*.96)+wt*.54;ft.material.color.copy(u).multiplyScalar(1.4*ot),H.material.color.copy(u),H.material.opacity=ot*.52}n.hit.position.copy(_.u>=_.contact-.133?J:k.socket),n.hit.position.z+=.69,n.hit.color.setHex(F),n.hit.intensity=5.2*wt+(Pt?14:9)*It;let pt=E?S:_.u;for(let ut of _.foes){let ft=I[ut.id];if(!ut.life||!ft)continue;let H=ft.center,ot=Qc[ut.pic];if(h(ft.socket,ot,.44,.42+.13*ce(S*4.6)),ut.stun||ut.gated)for(let N=0;N<3;N++){let it=pt*4+ae*N/3;l(_e(H.x+.48*Xe(it),H.y+(ut.slot?.83:1.46)+.084*ce(it),H.z+.45*ce(it)),.122,gi,1.55)}if(_.kind==="idle"&&(_.aimedIds?_.aimedIds.includes(ut.id):ut.id===_.focusId)){let N=_e(H.x,.096,H.z-.18),it=ut.slot?1.02:1.56,et=_.aimedIds?.length>1?rs:gi;for(let K=0;K<4;K++){let ct=pt*.46+K*Ft/2;c(N,it,et,.057,1.18,!0,ct,1.22,18),c(N,it*.92,Yn,.024,.88,!0,ct+.17,.83,12)}h(N,et,2.9,.35)}}for(let ut of _.units){let ft=I[ut.id].center,H=ut.id===_.actor;if((ut.guard||_.wall)&&M(ft,pt,(ut.guard?.67:.27)*(E?1:.41)),_.kind!=="idle")continue;if(_.aimedIds?.includes(ut.id)){let it=_e(ft.x,.105,ft.z-.21);c(it,.97,os,.06,1.25,!0),h(it,os,2.35,.52)}if(!H||!ut.hp)continue;let ot=_e(ft.x,.1,ft.z-.21),N={lu:rs,qi:gi,captain:os}[ut.id];for(let it=0;it<3;it++)c(ot,.84,N,.048,.77,!0,it*ae/3+pt*.76,1.86,22);c(ot,.75,N,.026,.62,!0),h(ot,N,2.18,.33);for(let it=0;it<_.boost;it++){let et=ae*it/_.boost+pt*3;l(_e(ft.x+.85*Xe(et),.59+.27*ce(et),ft.z+.75*ce(et)),.136,gi,1.39)}}if(_.kind!=="idle"){let ut=_.charge*(E?1:.36),ft=(H,ot,N)=>{let it=H.socket.clone();it.z+=.12,E&&b(it,ot,_,S,N),(_.kind!=="guard"||_.tech==="gate")&&(x(it,N*(.112+.167*_.charge),ot,pt*2.67,ut*.78),h(it,ot,N*1.36,ut*.82),l(it,N*.139,Yn,ut))};if(_.counter?(w(dt,{..._,pic:_.tech},pt,F,ut),E&&b(dt.socket,F,_,S,_.heavy?1.26:.86)):ft(k,F,1),_.partner&&ft(I[_.partner],_.partner==="qi"?gi:_.partner==="captain"?os:rs,1),_.duet){let H=k.center,ot=I[_.partner].center,N=(et,K,ct)=>_e(et.x+K,.115,et.z+ct),it=1.13*ut;for(let[et,K]of[H,ot].entries()){let ct=et?gi:F;c(N(K,0,0),it,ct,.054,ut*1.6,!0,pt*.85+et*.32,ae,8);for(let gt=0;gt<8;gt++){let lt=gt*Ft/4+pt*.85+et*.32;l(N(K,it*Xe(lt),it*ce(lt)),.09,Yn,ut)}}}if(_.tech==="chop")for(let H of _.units)H.hp&&v(I[H.id].center,pt,rt(_.u,_.last-.09,_.last+.04)*(1-rt(_.u,_.last+.11,_.end)));for(let H of z){let ot=q[H];if(!ot)continue;_.support&&_.kind!=="guard"&&v(ot,pt,ut);let N=_.foes.find(et=>et.id===H),it=!!N?.slot;E&&y(ot,_,S),_.age.forEach((et,K)=>{let ct=_.sync&&K===1?gi:F;if(K===0||et>-.095){let gt=K===_.age.length-1?1:1-rt(et,.025,.114);i(ot,_.tech,et,ct,{..._,minor:it,rear:N?.slot===2},K,gt*(E?1:.44))}E&&!_.support&&p(ot,ct,et,K*1.17,!it&&(Pt||N?.stun),N?.stun)})}}g={kind:_.kind,tech:_.tech,actor:_.actor,targets:z,aimedIds:_.aimedIds,u:_.u,segments:r(),power:n.hit.intensity,impact:J.toArray(),protectedHit:!!_.protectedHit}}return{draw:P,label:_=>C[_||"enemy"],stats:()=>({...g,label:C[g.targets[0]],labels:C,actors:t.stats()})}}var Hd=2*Math.PI,zs=Hd/8,{clamp:Oi,smoothstep:ye,damp:tl,lerp:Wd}=Fe,ks=n=>Math.atan2(Math.sin(n),Math.cos(n)),Vd=n=>(n%8+8)%8,T_=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],E_=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var Zn=(n,t,e)=>[[n,t,0,0],[1-e,e,0,0]],ki={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},as={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function Xd(n,t,e){if(n===as.lu)return E_[t][e];let i=Math.min(t,8-t),s=t>0&&t<4,r=n.shoulders[i][i===0||i===4||s?e:1-e];return[s?112-r:r,48]}function A_(n,t){if(n===as.lu)return T_[t];let e=n.eyes[Math.min(t,8-t)];if(!e)return null;let[i,s,r]=e;return t>0&&t<4?[111-i,111-s,r]:e}function C_(n,t,e){let{row:i,halfWidth:s}=e,r=e!==as.lu,a=e===as.captain,o=t*zs,c=Math.abs(Math.sin(o)),l=t===2||t===6,h=[],u=(m,g)=>{let x=(p,b,y,M,v)=>v*Math.sqrt(Math.max(0,1-((m-p)/y)**2-((g-b)/M)**2));return r?.02+Math.max(x(0,.79,a?.253:.224,.23,.147),x(0,.51,.205-.05*c,.245,.13),x(0,.345,a?.24:.17,.22,.095)):.017+Math.max(x(0,.82,.192,.19,.141),x(0,.506,.174-.03*c,.245,.117),x(0,.321,.218-.04*c,.24,.107),x(-.142,.385,.078,.079,.104))},d=(m,g)=>{let x=Math.abs(m),p=t<5?-m:m;if(r){if(g>.64)return Zn(2,3,.55*ye(x,.12,.235)*(1-ye(g,.66,.85)));if(a&&g>.36&&x>.134&&g<.62){let b=.45*ye(x,.134,.245)*ye(g,.36,.48)*(1-ye(g,.53,.62));return[[1,2,4,0],[(1-b)*(1-ye(g,.54,.64)),(1-b)*ye(g,.54,.64),b,0]]}return g>.54?Zn(1,2,ye(g,.54,.64)):g>.38?Zn(0,1,ye(g,.38,.54)):Zn(0,6+(m>0?1:0),a?.74*(1-ye(g,.12,.38)):0)}if(g>.43&&g<.685&&p>.116){let b=ye(p,.122,.243)*(1-ye(g,.607,.68)),y=ye(p,.205,.302);if(b>.001)return[[1,4,5,0],[1-b,b*(1-y),b*y,0]]}return g>.68?Zn(2,3,ye(x,.116,.223)*(1-ye(g,.69,.86))):g>.544?Zn(1,2,ye(g,.591,.676)):g>.39?Zn(0,1,ye(g,.4,.54)):Zn(0,6+(m>0?1:0),(1-ye(g,.185,.395))*(.25+.75*ye(x,.041,.127)))};h.push(oi(i,t,n,u,d,r?(m,g,x,p,b)=>{let y=(a?.132:.085)*(1-ye(x,.25,.47));m.push(g,zh(x,b*p)+y*.32,b*p-x*.086+y)}:null)),e!==as.qi&&(t===0||t===1||t===7||a&&l)&&h.push(oi(i+4,t,n,()=>.008,(m,g)=>Zn(0,6+(m>0?1:0),1-ye(g,.18,.42)),(m,g,x,p,b)=>m.push(g,x-.092,-.198+p*b+.06*Math.abs(g))));for(let m=0;m<2;m++){let g=m?1:-1,x=t<4?m===0:m===1,p=r?i+1+m:x||l?1:2,b=l&&!x,y=r?t===0?.135:t===4?-.085:x?.166:-.126:b?-.142:x&&c>.6?.159:c>.6?.004:.085,M=Xd(e,t,m)[0];h.push(oi(p,t,n,(w,C)=>.022+.012*ye(C,.37,.56),(w,C)=>Zn(ki.arm+m,ki.hand+m,1-ye(C,.433,.555)),(w,C,P,_,S)=>{b&&!r&&(C=(2*M-112)/96-C),w.push(C,P+.016+y*.28,y+_*S-P*.086)}));let v=(w,C,P)=>r?Wd(Oi((w-C)/(P-C),0,1),ye(w,C,P),.24):ye(w,C,P);h.push(oi(i+(r&&m===1?5:3),t,n,(w,C)=>.034+.018*ye(C,.08,.237),(w,C)=>C>.203?Zn(ki.knee+m,0,v(C,.203,.395)):Zn(ki.boot+m,ki.knee+m,v(C,r?.071:.112,r?.203:.211)),(w,C,P,_,S)=>w.push(C+g*Math.cos(o)*s,P,-g*Math.sin(o)*.065-.014+_*S)))}let f=Rr(h);for(let m of h)m.dispose();return f.computeBoundingSphere(),f.boundingSphere.radius+=.34,f.computeBoundingBox(),f}function R_(n,t,e){let i=new Ye({map:n.map});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{eyeInfo:t,walkLight:e}),s.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;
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
      #include <opaque_fragment>`)},i}function I_(n){let t=new Oe({map:n.map,depthWrite:!1,depthFunc:Mr});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function Gd(n,t,e,i){let s=Ze[n].tiles.find(o=>t>=o.l&&t<=o.r&&e>=o.n&&e<=o.b);if(!s)return i;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=Oi(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return Wd(s.h,s.end,(a+.5)/r)+.02}function qd(n){let t=is(n.traveller),e=is(n.companions),i=new Map;function s(o,c){i.has(o)||i.set(o,[]);let l=i.get(o);return l[c]??=C_(o===as.lu?t:e,c,o)}let r=Object.values(as).flatMap(o=>[2,0,4,6,1,3,5,7].map(c=>[o,c])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(c,l){let h=as[l],u=h.height,d=l==="lu"?t:e,f={value:new Qt},m={value:0},g=new ui(s(h,2),R_(d,f,m)),x=new ui(g.geometry,I_(d));g.name=l+"-volume",g.renderOrder=2,x.renderOrder=1,g.castShadow=g.receiveShadow=!0;let p=Array.from({length:16},()=>new an);for(let J of p)g.add(J);let b=new Ri(p);g.bind(b),x.bind(b,g.bindMatrix),c.track.push(b),g.frustumCulled=x.frustumCulled=!1,c.scene.add(g,x);let y=[0,1].map(()=>c.contact(0,0,0,.53,.37,.95)),M=c.contact(0,0,0,1.76,.9,.93),v=0,w=0,C=0,P=0,_=0,S=0,D=0,B=1/0,A=0,E=-1,I=1.38,R=[{},{}],k=new O,F=(J,dt,wt,It,Pt,$,tt,pt=0,ut=0,ft=0)=>{let H=p[J];H.rotation.set(Pt,$,tt,"YXZ"),H.position.set(dt+pt,wt+ut,It+ft).sub(k.set(dt,wt,It).applyQuaternion(H.quaternion))};function z(J,dt,wt,It,Pt,$){let tt=Le(J.x),pt=Ue(J.y),ut=xn(c.key,tt,pt),ft=Number.isFinite(J.heading)?J.heading:J.dir===3?(J.flip?-2:2)*zs:J.dir===6?Math.PI:0,H=Math.hypot(tt-B,pt-A),ot=J.slot||0,N=$||It>.4||H>1.2||E!==ot;N&&(v=ft,w=Math.round(ks(v-dt)/zs),D=((J.gait||0)+h.offset)%1,I=zr(c.key,tt,pt,Math.cos(ft),J.runMix||0),_=S=C=P=0,E=ot);let it=ot?!N&&H>1e-5:J.walk;if(ot){if(it){let vt=Math.atan2(tt-B,pt-A);ft+=Oi(ks(vt-ft),-.56,.56),I=zr(c.key,B,A,(pt-A)/H,J.runMix||0),D=(D+H/I)%1}}else{I=J.cycleLength??1.38+.5*(J.runMix||0);let vt=J.gait??J.distance/1.38;Number.isFinite(vt)&&(D=vt%1)}B=tt,A=pt;let et=ks(ft-v),K=Oi(et,-It*16.9,It*16.9);v=ks(v+K);let ct=ks(v-dt-w*zs);Math.abs(ct)>.454&&(w+=Math.sign(ct));let gt=Vd(w);w=gt;let lt=ks(v-dt-gt*zs);g.geometry=x.geometry=s(h,gt),_=tl(_,Oi(K/Math.max(1e-4,It*13),-1,1),14,It),C=tl(C,it?1:0,it?22:19,It),P=tl(P,it&&J.runMix||0,16,It),C<.002&&(C=0);let St=D*Hd,Xt=Math.sin(St),kt=Math.cos(St),U=Pt?wt+h.offset*3:0,T=Math.sin(U*2.73+.49*Math.sin(U*1.3));m.value=U;let G=A_(h,gt),Y=Pt&&G?1-ye(Math.abs((U+1.4)%4.3-2.95),.043,.084):0;G?f.value.set(112*gt+G[0],112*gt+G[1],G[2]+112*h.row,Y):f.value.w=0;let nt=Oi(lt,-.43,.43)*.32,Z=dt+nt;g.position.set(tt,ut+.006,pt),g.rotation.y=Z,g.scale.setScalar(u),x.position.copy(g.position),x.rotation.copy(g.rotation),x.scale.copy(g.scale);let yt=Math.sin(v-Z),st=Math.cos(v-Z),Tt=Math.abs(_),Ct=.005*T*(1-.73*C),ht=(Xt*Xt*(.027+.026*P)-.01)*C-.009*Tt,Mt=.021*Xt*C+.025*_,zt=(.023+.088*P)*C,Lt=.012*C*Xt;F(0,0,.39,0,0,.098*kt*C,-Mt,Lt*st,ht,-Lt*yt),F(1,0,.4,0,zt*st,-.13*kt*C,-zt*yt+Mt,Lt*st,ht+Ct,-Lt*yt);let Et=Oi(ks(ft-v)+lt*.4,-.29,.29),qt=yt*zt*.32+Lt*st,V=ht+Ct,mt=st*zt*.32-Lt*yt,bt=(Pt?.021*Math.sin(3.03*U):0)+C*.032*Math.sin(2*St-.64)+(J.speaker===l?.056*Math.sin(U*7.5):0);F(2,0,.63,0,bt,Et,-.32*Mt,qt,V,mt),F(3,0,.65,0,bt,Et*.72,-.59*Mt+.017*T,qt,V+.01*Xt*C,mt);let Ut=gt<5?1:-1;S=tl(S,C*(.18+.148*P+.06*Math.sin(2*St-.88))+.067*T+.132*_*Ut,10,It);for(let vt=0;vt<2;vt++){let Vt=S*(vt?.97:.65);F(4+vt,-Ut*.088,.596,0,.03*T,-.27*_,-Ut*Vt,qt*.64,V+Vt*.03,mt*.74-.037*C)}for(let vt=0;vt<2;vt++){let Vt=vt?1:-1,ie=Vt*kt*C,Kt=Vt*Math.sin(St-.84)*C,en=gt>=3&&gt<=5?.165*C:gt===2||gt===6?.072*C:0;F(6+vt,0,.39,0,(.119*C+.081*Kt)*st,.1*_,-Vt*(.036+.023*T+.05*C)-yt*(.21*C+.095*Kt),Lt*st,ht+en*.55,-Lt*yt+en);let[pn,zi]=Xd(h,gt,vt),mn=(pn-56)/96,ai=(104-zi)/96,_i=(gt<4?vt===0:vt===1)?.119:0,ci=((l==="captain"?.42:.53)+.24*P)*ie+.027*P,Jn=ci+.073*C+.075*P,vi=qt*.51,Sn=ht+Ct+.011*Kt,Vi=mt*.52,Gi=st*(gt%2?.33:.52);F(ki.arm+vt,mn,ai,_i,-ci*Gi,0,ci*yt+.04*Vt*st,vi,Sn,Vi),F(ki.hand+vt,mn,ai,_i,-Jn*Gi,0,Jn*yt+.054*Vt*st,vi,Sn+.02*P,Vi)}let xt=I,at=.5-.12*(J.runMix||0);for(let vt=0;vt<2;vt++){let Vt=vt?1:-1,ie=(D+vt*.5)%1,Kt=Oi((ie-at)/(1-at),0,1),en=C*xt*(ie<at?at*.5-ie:-at*.5*Math.cos(Math.PI*Kt)),pn=(.112+.079*P)*C*Math.sin(Math.PI*Kt),zi=Vt*Math.cos(gt*zs)*h.halfWidth,mn=-Vt*Math.sin(gt*zs)*.065,ai=tt+Math.sin(v)*en+u*(zi*Math.cos(Z)+mn*Math.sin(Z)),_i=pt+Math.cos(v)*en+u*(-zi*Math.sin(Z)+mn*Math.cos(Z)),ci=Gd(c.key,ai,_i,ut),Jn=pn+.024*Tt*(Vt*_>0?1:0),vi=(ci-ut+Jn)/u,Sn=en/u,Vi=C*(.19*Math.sin(2*Math.PI*Kt)+.093*Math.sin(Math.PI*Kt));F(ki.boot+vt,zi,.056,mn,Vi*st,0,-Vi*yt,yt*Sn,vi,st*Sn);let Gi=.391+ht-vi,Br=Math.max(.12,Math.hypot(Gi,Sn)),el=Math.sqrt(Math.max(0,.21**2-(Br*.5)**2)),Fo=Math.min(l==="lu"?.128:.105,el)*(.09+.91*C),Bo=Sn*.5+Gi*Fo/Br;F(ki.knee+vt,0,.203,0,0,0,0,Bo*yt,(vi+ht)*.5+Sn*Fo/Br,Bo*st);let Or=y[vt];Or.position.set(ai,ci+.013,_i),Or.material.opacity=Oi(1.06-3.35*Jn,.21,.98),Or.scale.set(.52+.29*Math.abs(yt),.41+.13*Math.abs(st),1),Object.assign(R[vt],{x:ai,z:_i,floor:ci,lift:Jn,planted:ie<at})}M.position.set(tt,Gd(c.key,tt,pt,ut)+.008,pt+.034),M.material.opacity=.85-.13*C*Math.abs(Xt)}function q(J,dt){g.visible=M.visible=J,x.visible=J&&dt;for(let wt of y)wt.visible=J}return{update:z,display:q,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:Vd(w),yaw:v,phase:D,weight:C,sprint:P,turn:_,feet:R,blink:f.value.w,cycle:I,stride:p.slice(14).map(J=>J.position.toArray()),bones:p.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var P_={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var xi=(...n)=>new O(...n),Yd=Fe.clamp;function L_(n){let e=new de,i=new Float32Array(380*3);for(let r=0;r<380;r++)i[r*3]=n.r()*30-15,i[r*3+1]=n.r()*10-1,i[r*3+2]=n.r()*31-21;e.setAttribute("position",new Se(i,3));let s=new Ss(e,new Ki({color:n.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Hn,map:n.halo,depthWrite:!1}));n.scene.add(s),n.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function D_(n,t,e){let i=new Gc({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Wa;let s=e.quality!==!1,r=kh(i,s),a=new Ve(30,16/9,.3,120),o=new xo,c=qd(t),l=new Map,h=Cd(t),u=new Map,d=H=>(l.has(H)||l.set(H,Co(t[H],!0)),l.get(H)),f=xi(),m=xi(),g=null,x=new Map,p,b=18,y=!0,M=0,v=0,w=xi(),C=xi(),P=xi(),_=0,S=0,D=0;function B(){g&&g.dispose();for(let H of u.values())H.dispose();u.clear(),g=null}function A(H,ot){let N=ot?"arena/"+ot:H,it=u.get(N);if(u.delete(N),g&&u.set(g.id,g),u.size>2){let T=u.keys().next().value;u.get(T).dispose(),u.delete(T)}if(y=!0,v=D=0,it){g=it,x=g.actors,p=g.sun;return}x=new Map;let et=new ys;g=new qc(et,t,H),g.id=N,g.pic=ot,g.battlefield=vd[ot],g.reflect=s&&i.extensions.has("EXT_color_buffer_float");let[K,ct,gt,lt,St,Xt]=P_[H];et.background=new Bt(K),et.fog=new vs(K,H==="arena"?18.6:20.9,H==="arena"?34:H==="quay"?46:49),et.add(new mo(ct,gt,Xt)),p=new yr(lt,St),p.castShadow=!0;let kt=p.shadow;Object.assign(kt.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),kt.camera.updateProjectionMatrix(),kt.bias=-3e-4,kt.normalBias=.024,kt.mapSize.setScalar(s?2048:1024),et.add(p,p.target),g.sun=p,g.actors=x,g.residents=h(g);let U=new yr(H==="quay"?16774862:8964863,.49);U.position.set(1,2,6),et.add(U),pd(g,p,m),Td[H](g),gd(g),Sd(g),L_(g),g.finish(),H!=="arena"&&(g.reveal=new O,g.partner=new O,g.frame={value:0},g.flares=g.scene.children.filter(T=>T.isSprite),g.sunTime={value:0},g.baseLevel={value:0}),g.reveal&&g.scene.traverse(T=>{if(!T.isMesh||T.material.isShaderMaterial||T.material.transparent)return;let G=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(T.name);G&&(T.material.customProgramCacheKey=()=>T.name+"-patina"),T.material.onBeforeCompile=Y=>{Y.uniforms.partner={value:g.partner},Y.uniforms.frame=g.frame,Y.uniforms.traveller={value:g.reveal},Y.uniforms.sunTime=g.sunTime,Y.uniforms.baseLevel=g.baseLevel,Y.vertexShader=`varying vec3 sight, townPos;
`+Y.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;
          vec4 objectPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            objectPos=instanceMatrix*objectPos;
          #endif
          townPos=(modelMatrix*objectPos).xyz;`),Y.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel; varying vec3 sight,townPos;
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
          }`),G&&(Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs"].includes(H)&&(Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),g.battlefield&&(g.sunTime=g.clock,bd(g)),md(g),y=!0}function E(H,ot,N,it,et,K,ct=!1,gt=0){let lt=x.get(H);if(!lt){let kt=new Ye({map:ot,alphaTest:.4,side:ke,emissiveMap:ot,emissive:11645361}),U=g.mesh(new cn(1,1).translate(0,.5,0),kt,0,0,0,!0);U.name=H,U.receiveShadow=!0;let T=g.contact(N,it,et,K*1.37,K*.77,.97);T.name="foot"+H,lt={body:U,shadow:T},x.set(H,lt)}let{body:St,shadow:Xt}=lt;St.visible=Xt.visible=!0,St.material.map=St.material.emissiveMap=ot,St.scale.set((ct?-1:1)*K*ot.image.width/ot.image.height,K,1),St.position.set(N,it+.02+gt,et),St.rotation.y=M,Xt.position.set(N,it+.029,et)}function I(H,ot,N,it,et){(!g||g.key!==H||g.pic!==et?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(B(),s=e.quality!==!1,r.dispose(),r=kh(i,s)),A(H,et?.pic));let K=H==="arena",ct=e.motion?1:0,gt=Le(ot.x),lt=Ue(ot.y),St=xn(H,gt,lt),Xt=["clock","customs","lab"].includes(H),kt=H==="quay"&&lt>-7?Math.min(1,(lt+7)*.24):0,U=K?Pd(et,N,g.battlefield):null,T=K?xi(U.x,U.y,0):xi(gt*.91,St+.62,lt-1.27-kt*.93);if(!K){let st=ot.partnerPoint,Tt=!!st&&!!ct;if(Tt){let Ct=Le(st.x),ht=Ue(st.y);C.set(Ct,xn(H,Ct,ht)+.79,ht);let Mt=gt-Ct,zt=lt-ht;S=-.142+Yd((gt+Ct)*.5*.019,-.1,.18);let Lt=Math.atan2(Mt,zt)-S,Et=Math.atan2(Math.sin(Lt)*Math.sign(Math.cos(Lt)),Math.abs(Math.cos(Lt))),qt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(Mt,zt))));_=-Math.sign(Et||1)*Math.max(0,qt-Math.abs(Et));let V=S+_,mt=Math.cos(V),bt=Math.sin(V);w.set((Ct+gt)*.5-.96*mt+1.44*bt,(St+xn(H,Ct,ht))*.5+.67,(ht+lt)*.5+.96*bt+1.44*mt)}v+=(Number(Tt)-v)*(1-Math.exp(-(Tt?5.8:7.2)*it)),v<.001&&(v=0),D=ct?Fe.damp(D,v,7.5,it):0,!v&&D<.001&&(D=0),T.lerp(w,v)}m.lerp(T,K||y||!ct?1:1-Math.exp(-(v?13:7.8)*it));let G=K?U.distance:Xt?16.3:18.7+kt*2.36+Math.min(1.05,Math.max(0,St)*.31),Y=Fe.lerp(G,11.18,v),nt=Fe.lerp(K?U.angle:Xt?36.5:H==="pass"?36:34.4-kt*4.3,24.5,v)*rd,Z=-.142+Yd(m.x*.019,-.1,.18)*ct;M=K?U.yaw:Fe.lerp(Z,S+_,D),a.position.set(Math.sin(M)*Math.cos(nt)*Y,Math.sin(nt)*Y,Math.cos(M)*Math.cos(nt)*Y).add(m),a.lookAt(m),U&&a.rotateZ(U.roll),a.updateMatrixWorld(!0),y=!1,b=K?Y-U.focus:-xi(Le(ot.x),.74+xn(H,Le(ot.x),Ue(ot.y)),Ue(ot.y)).applyMatrix4(a.matrixWorldInverse).z,g.reveal&&(g.reveal.set(gt,St+.83,lt).applyMatrix4(a.matrixWorldInverse),g.partner.copy(v?C:xi(gt,St+.83,lt)).applyMatrix4(a.matrixWorldInverse),g.frame.value=v,g.baseLevel.value=St,g.sunTime.value=N)}function R(H,ot,N=0){let it=xi(Le(H),N+xn(g?.key,Le(H),Ue(ot)),Ue(ot)).project(a);return it.z>1?{x:800+(Le(H)-m.x)*55,y:1480}:{x:800+it.x*800,y:450-it.y*450}}function k(H,ot){o.setFromCamera({x:H/800-1,y:1-ot/450},a);let{origin:N,direction:it}=o.ray,et=1/0;for(let K of Ze[g.key]?.tiles||[]){let ct=(K.end-K.h)/(K.b-K.n),gt=(K.h-N.y+(N.z-K.n)*ct)/(it.y-it.z*ct);if(gt<=0||gt>=et)continue;let lt=N.x+it.x*gt,St=N.z+it.z*gt;lt>=K.l&&lt<=K.r&&St>=K.n&&St<=K.b&&(et=gt)}return Number.isFinite(et)||(et=(m.y-.62-N.y)/it.y),o.ray.at(et,f),{x:f.x*90+800,y:f.z*49+530}}function F(H,ot){g.duel??=zd(g),g.duel.draw(H,ot,M,a)}function z(H,ot,N,it,et){let K=g.team[H]??=c(g,H);K.display(!0,!ot.slot),K.update(ot,M,N,it,e.motion,et)}let q=[],J=[],dt=[],wt=(H,ot,N)=>!dt[H]||un(g.key,dt[H].x,dt[H].z,ot,N);function It(H,ot,N,it,et,K){let ct=Math.cos(it),lt=.86*(H?1:-1)*Fe.smoothstep(Math.abs(ct),.77,1)*Fe.clamp(K,0,1),St=T=>un(g.key,ot,N,ot+T,N)&&wt(H,ot+T,N)&&un(g.key,ot+T,N,ot+T,N+ct*Math.abs(T)*1.55);for(;Math.abs(lt)>.08&&!St(lt);)lt*=.65;Math.abs(lt)<=.08&&(lt=0);let Xt=J[H]??lt,kt=et*.68,U=Xt+Fe.clamp(lt-Xt,-kt,kt);return U&&!wt(H,ot+U,N)&&(U=wt(H,ot+Xt,N)?Xt:0),U&&!un(g.key,ot,N,ot+U,N)&&(U=0),J[H]=U,ot+U}function Pt(H,ot,N,it,et){let K=(U,T,G)=>Math.hypot(U-G.x,T-G.z),ct=et.reduce((U,T)=>K(ot,N,U)<K(ot,N,T)?U:T),gt=K(ot,N,ct),lt=1.22;if(gt>=lt)return q[H]=null,{x:ot,z:N};if(!q[H]){let U=ct.heading,T=Math.sin(it)-(U==null?0:Math.sin(U)),G=Math.cos(it)-(U==null?0:Math.cos(U)),Y=.8/Math.max(.01,Math.hypot(T,G)),nt=G*Y,Z=-T*Y,yt=Tt=>un(g.key,ot,N,ot+nt*Tt,N+Z*Tt)?K(ot+nt*Tt,N+Z*Tt,ct):-1,st=yt(-1)>yt(1)?-1:1;q[H]={dx:nt*st,dz:Z*st}}let{dx:St,dz:Xt}=q[H],kt=.5+.5*Math.cos(Ft*gt/lt);for(let U=0;U<5;U++,kt*=.6){let T=ot+kt*St,G=N+kt*Xt;if(un(g.key,ot,N,T,G)&&wt(H,T,G)&&K(T,G,ct)>gt)return{x:T,z:G}}return{x:ot,z:N}}let $=[],tt=0;function pt(H,ot,N,it,et){let K=H.followers||[];if(!K.length){$=[],tt=0;return}let ct=Le(H.x),gt=Ue(H.y),lt=$[0],St=lt?Math.hypot(ct-lt.x,gt-lt.z):1/0,Xt=1.34;if(et||St>.8||it>.4||tt!==K.length){q.length=J.length=dt.length=0,tt=K.length,et=!0,$=[{x:ct,z:gt,d:0}];let T=H.heading||0;for(let G of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let Y=T+G,nt=Xt*K.length+.01,Z=ct-Math.sin(Y)*nt,yt=gt-Math.cos(Y)*nt;if(un(g.key,ct,gt,Z,yt)){$.push({x:Z,z:yt,d:nt});break}}}else if(St>1e-4){$.unshift({x:ct,z:gt,d:0}),lt.d=St;let T=0;for(let G=1;G<$.length;G++)if(T+=$[G].d,T>3.5){$.length=G+1;break}}if(H.partnerPoint)return;let kt=[{x:ct,z:gt,heading:H.heading},...ot.filter(T=>T.actor).map(T=>({x:Le(T.x),z:Ue(T.y)}))],U=gt;K.forEach((T,G)=>{let Y=Xt*(G+1);for(let nt=1;nt<$.length;nt++){let Z=$[nt],yt=$[nt-1];if(Z.d<Y){Y-=Z.d;continue}let st=yt.x+(Z.x-yt.x)*Y/Z.d,Tt=yt.z+(Z.z-yt.z)*Y/Z.d,Ct=Math.atan2(yt.x-Z.x,yt.z-Z.z),ht=It(G,st,Tt,Ct,St,Math.abs(U-Tt)/Xt);U=Tt;let Mt=Pt(G,ht,Tt,Ct,kt);Mt.heading=Ct,dt[G]=Mt,kt.push(Mt),z(T,{...H,...Hi(Mt.x,Mt.z),slot:G+1,heading:Ct},N,it,et);return}})}function ut(H,ot,N,it,et){g.residents.hide();for(let K of ot){let ct=Le(K.x),gt=Ue(K.y),lt=xn(g.key,ct,gt);K.actor&&g.residents.draw(K,H,M,N,it,e.motion)||K.actor&&E(K.id,d(K.actor),ct,lt,gt,K.height/90,K.actor!=="jelly"&&K.actor!=="ray"&&K.x<H.x-30,K.flying?.27+.075*Math.sin(N*2.4+K.x):0)}g.team??={};for(let K of Object.values(g.team))K.display(!1);z(H.leader||"lu",H,N,it,et),pt(H,ot,N,it,et)}function ft(H,ot,N,it,et,K=null){let ct=g;I(H,ot,it,et,K);for(let gt of x.values())gt.body.visible=gt.shadow.visible=!1;for(let gt of g.effects)gt(it,ot,K,et);if(v>.001&&g.flares)for(let gt of g.flares)P.copy(gt.position).applyMatrix4(a.matrixWorldInverse),Math.min(P.distanceTo(g.reveal),P.distanceTo(g.partner))>.62&&P.z>Math.min(g.partner.z,g.reveal.z)+.59&&(gt.material.opacity*=1-v*.97);K?F(K,it):ut(ot,N,it,et,ct!==g),r.render(g.scene,a,b,e.dof===!1?0:1,g.sun,H,it,g.battlefield?.haze)}return{paint:ft,project:R,unproject:k,impactLabel:H=>g?.duel?.label(H),snapshot:H=>{g&&(r.present(),H.drawImage(n,0,0,H.canvas.width,H.canvas.height))},stats:()=>({combat:g?.duel?.stats(),field:g?.battlefield?.map,hero:g?.team?.lu?.stats(),people:{...g?.residents.stats(),...Object.fromEntries(Object.entries(g?.team||{}).filter(([H])=>H!=="lu").map(([H,ot])=>["party-"+H,ot.stats()]))},zoom:v,cache:[...u.keys()],map:g?.key,meshes:g?.scene.children.length,geometries:i.info.memory.geometries,reflection:g?.scene.children.some(H=>H.isReflector),shadow:p?.shadow.map?.width,focus:b,eye:a.position.toArray()})}}return tp(U_);})();
