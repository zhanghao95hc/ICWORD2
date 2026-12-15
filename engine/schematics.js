import * as T from 'three';
import {ease} from './choreography.js';

const cyan=0x21f6ff,hot=0xff4928,gold=0xffb12f,white=0xfff8cc,green=0x4dff90,pink=0xff41ca,blue=0x627fff;
const tau=Math.PI*2,{sin,cos}=Math;
export const ink={edges:0x62ddff,reserve:0x63ffa7,dedup:0xc0a5ff,latch:0x82d8ff,limit:0x7bff8e,compensate:0x00ecab,handshake:0xbba3ff,assertion:0xff79ac,centroid:0xffc267,route:0x65b4ff,zero:0x53ffd9,fsm:0xc594ff,proof:0xff93cf,spectrum:cyan,clamp:green,fanout:gold,interleave:0x6ad4ff,chop:0x74ffd1,buck:0xffc959,bridge:cyan,sar:gold,sync:0xb4faff,pump:green,switch:0xa6ff44,supply:green,phase:0x69acff,edge:gold,gate:hot};
// Coordinates are local to the component that is switching. Near and far edges
// have real depth, so the silicon, contacts and characters can occlude each other.
export function schematics({line,path,star,glow,ring}){
  return function circuit(p,tech,age,col,f,beat,level){
    const delay=f.heavy?.51:f.counter?.37:f.support?.28:.41;
    if(age< -delay||age>.32)return;
    const k=ease(age,-delay,-delay+.122)*(1-ease(age,.018,.30))*level;
    if(k<.005)return;
    const shut=ease(age,-.149,.009),open=ease(age,-delay,-.147),release=ease(age,.017,.28);
    const size=(f.minor?.656:f.counter||tech==='supply'?.79:1.11)*(f.heavy?1.05:1);
    const pt=(x,y,z=0)=>new T.Vector3(p.x+x*size,.13+y*size+(f.rear?1.13:0),p.z+z*size-.27);
    const floor=(x,z)=>pt(x,0,z),front=(x,y)=>pt(x,y,.58);
    const draw=(pts,color=col,w=.035,b=1,flat=false)=>{
      for(let j=1;j<pts.length;j++)line(pts[j-1],pts[j],color,w*size,k*b,flat)
    };
    const via=(q,c=col,r=.061)=>{
      ring(q,r*size,c,.03,k*1.6,true,0,tau,8);
      glow(q,c,.49,k*.84)
    };
    const plate=(a,b,c,width=.085)=>{
      line(a,b,c,width*size*2.4,k*.19);
      line(a,b,c,width*size,k*1.06);
      line(a,b,white,.016,k*1.15);
    };
    const sign=(x,y,plus,color,z=.62,r=.112)=>{
      draw([pt(x-r,y,z),pt(x+r,y,z)],color,.048,1.6);
      if(plus)draw([pt(x,y-r,z),pt(x,y+r,z)],color,.048,1.6)
    };
    const trace=(x,z,u,w,c)=>{
      const end=floor(u,w),bend=floor(x,w);
      draw([floor(x,z),bend,end],c,.039,1.2,true);via(end,c)
    };
    const symmetric=[-1,1];
    const pins=(width,depth,n,c)=>{
      for(const j of symmetric){
        for(let i=0;i<n;i++){
          const x=width*1.7*(i/(n-1)-.5);
          draw([floor(x,j*depth),floor(x,j*(depth+.18))],i===beat%n?white:c,.093,1.36,true);
        }
      }
      draw([floor(-width,-depth),floor(width,-depth),floor(width,depth),floor(-width,depth),floor(-width,-depth)],c,.04,1.14,true)
    };
    if(tech==='edges'){
      // The aperture walks from the rising edge to the falling edge on hit two.
      const edge=beat%2?-1:1,right=-edge*.63,gate=.68*open;
      const y=x=>1.39+.54*sin(Math.PI*(x+gate));
      path(46,i=>front(i*3.4-1.7,y(i*3.4-1.7)),col,.031,k*1.38);
      draw([front(-1.68,.42),front(-.63,.42),front(-.63,.91),front(.63,.91),front(.63,.42),front(1.68,.42)],gold,.041,1.4);
      for(const j of symmetric){
        const x=right+j*(.54*(1-shut)+.058+release*.68);
        plate(pt(x,.23,.67),pt(x,2.5,.67),j===edge?cyan:gold,.04);
        via(floor(x,.67),col)
      }
      const sample=front(right,y(right));
      ring(sample,size*(.36-.23*shut+.42*release),white,.034,k*1.4);
      star(sample,size*(.08+.21*shut),col,k*1.6)
    }else if(tech==='reserve'){
      // The plates charge from the bottom, then close and discharge radially.
      for(const j of symmetric){
        const x=j*(.79-.51*shut),z=j*.09;
        trace(j*1.45,-.45,x,.59+z,col);
        plate(pt(x,.32,.59+z),pt(x,2.24,.59+z),j===1?gold:green);
        for(let i=0;i<5;i++){
          const h=.59+i*.343;
          if(open>i*.18)sign(x+j*.21,h,j===1,white,.65+z,.073)
        }
        path(32,u=>pt(j*(x*j+.26*sin(u*Math.PI)),.31+2.12*u,-.72+.74*cos(u*tau)),col,.03,k*.9)
      }
      for(let j=0;j<3;j++)ring(pt(0,.13+j*.27),size*(.44+j*.3+release*1.1),j===1?gold:col,.043,k,true,.26*j,tau,24);
      glow(front(0,1.25),green,1.18,k*shut)
    }else if(tech==='dedup'){
      // Duplicate 0111 tags align in parallel. Only the first row is released.
      pins(1.25,.67,4,col);
      for(const j of symmetric){
        const y=1.25+j*(.81-.56*shut);
        for(let i=0;i<4;i++){
          const x=(i-1.5)*.53+j*(1-open)*.48;
          const bit=(u,v)=>front(x+u,y+v);
          const color=j<0?gold:i?col:white;
          draw([bit(-.2,-.2),bit(-.2,.2),bit(.2,.2),bit(.2,-.2),bit(-.2,-.2)],color,.028,1.27);
          if(i)plate(bit(0,-.094),bit(0,.094),color,.037);
          else ring(bit(0,0),.086*size,color,.03,k,false,0,tau,10)
        }
      }
      const scan=-1.27+2.54*open,cursor=front(scan,1.25);
      draw([front(scan,.22),front(scan,2.28)],white,.025);
      star(cursor,.11,white,k);
      if(shut>.41)draw([front(-1.18,.76),front(1.18,1.24)],hot,.083,1.5);
    }else if(tech==='latch'){
      // A precharged differential pair resolves into two opposite latched states.
      pins(1,.64,4,cyan);
      for(const j of symmetric){
        const x=j*(.93-.37*shut),c=j===1?gold:cyan;
        const drain=front(x,1.85),gate=front(-x,1.03);
        plate(front(x,.36),drain,c,.042);
        draw([drain,front(x*.59,1.85),front(-x*.57,1.03),gate],c,.046,1.48);
        const h=1.84+j*(.1+.5*open);
        draw([front(x,.45),front(x*1.39,.45),front(x*1.39,h),front(x,h)],c,.046,1.7);
        ring(drain,.12*size,white,.031,k*1.5);
        sign(x,h+.16,j===1,c);
        glow(drain,c,.46+.8*shut,k*1.13)
      }
    }else if(tech==='limit'){
      // A current limit line folds back as the load closes in.
      for(const j of symmetric){
        const x=j*(1.28-.62*shut);
        trace(x,-.52,x*.5,.72,green);
        plate(front(x,.28),front(x,2.27),col,.046);
        draw([front(x,2.27),front(x-j*.34,1.96),front(x+j*.34,1.96),front(x,2.27)],white,.04,1.54);
      }
      for(let i=0;i<3;i++)path(44,u=>{
        const t=u*tau,r=1.35-.14*i-.51*shut;
        return pt(cos(t)*r,.52+i*.51+.21*sin(t*3+age*9)*(1-open),sin(t)*r)
      },i===1?gold:col,.034,k*1.42)
    }else if(tech==='compensate'){
      pins(1.21,.71,5,col);
      for(const j of symmetric){
        const x=j*(.41-.23*shut);
        plate(front(x,.68),front(x,2.03),j===1?col:gold,.05);
        draw([front(x,1.355),front(j*1.21,1.355),front(j*1.21,.15),floor(0,.58)],col,.037,1.44)
      }
      path(80,u=>front(2.78*u-1.39,1.355+.78*sin(tau*3*u-age*8)*Math.exp(-u*(.45+open*3.6+shut*6))),white,.043,k*1.65);
      ring(pt(0,.14),1.33*size,col,.046,k*1.6,true,age*7,tau,16)
    }else if(tech==='handshake'){
      // Request crosses first, then the acknowledgement travels back.
      for(const j of symmetric){
        const c=j===1?col:gold,y=j===1?1.81:.71;
        const at=u=>front(j*(u*2.28-1.14),y);
        draw([at(0),at(1)],c,.038,1.3);
        draw([front(j*.91,y+.18),at(1),front(j*.91,y-.18)],white,.042,1.52);
        const packet=at(ease(age,j===1?-.4:-.21,j===1?-.19:.005));
        star(packet,.171,c,1.92*k);glow(packet,c,.86,k);
        plate(front(j*1.15,.33),front(j*1.15,2.18),c,.037)
      }
      ring(front(0,1.26),(.33+.28*shut)*size,white,.029,k*1.61,false,age*7,tau,4)
    }else if(tech==='assertion'){
      // A travelling assertion window locks onto a forbidden pulse.
      const x=-1.25+1.78*open-.53*shut;
      for(const j of symmetric){
        const y=1.32+j*.54;
        draw([front(-1.35,y),front(-.74,y),front(-.74,y+.36),front(-.23,y+.36),front(-.23,y),front(.21,y),
          front(.21,y+(j>0?.39:0)),front(.68,y+(j>0?.39:0)),front(.68,y),front(1.34,y)],j>0?col:cyan,.044,1.42);
        const d=x+j*(.67-.56*shut);
        draw([front(d-j*.27,.31),front(d,.31),front(d,2.6),front(d-j*.27,2.6)],white,.04,1.35)
      }
      plate(front(x,.55),front(x,2.36),col,.059);
      star(front(x,1.36),.32,col,1.7*k)
    }else if(tech==='centroid'){
      // A-B-B-A / B-A-A-B unit cells assemble about their common centre.
      for(let i=0;i<4;i++)for(const j of symmetric){
        const x=(i-1.5)*(.85-.43*shut),z=j*(.64-.37*shut);
        const c=(i===0||i===3)===(j>0)?gold:cyan;
        const at=(dx,dz)=>pt(x+dx,.16+(.27+.13*j)*(1-open),z+dz);
        draw([at(-.18,-.19),at(.18,-.19),at(.18,.19),at(-.18,.19),at(-.18,-.19)],c,.046,1.9,true);
        plate(at(-.11,0),at(.11,0),c,.073);
        via(at(0,.18*j),white,.047)
      }
      ring(pt(0,.23),size*(1.56-.61*shut),gold,.036,k*1.75,true);
      for(const j of symmetric)draw([pt(0,.23),pt(0,1.59),pt(.73*j,1.59+.71*(1-shut))],j<0?cyan:gold,.048,1.36)
    }else if(tech==='route'){
      // Shield vias land on both sides of a routed trace.
      for(const j of [-1,0,1]){
        const z=j*(.91-.49*shut),c=j?col:white;
        const coords=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]];
        const pts=coords.map(([x,d])=>pt(x,.19,d+z));
        draw(pts,c,.062,1.65,true);
        for(const i of [0,2,3,5]){
          const [x,d]=coords[i];via(pts[i],c,.085);
          if(j)plate(pts[i],pt(x,.26+open*(1-shut)*(1.32+.23*sin(i*2)),d+z),c,.037)
        }
      }
    }else if(tech==='zero'){
      // Opposite chopper phases collapse into a single zero line.
      for(const j of symmetric){
        const c=j===1?col:gold;
        for(let i=0;i<4;i++){
          const x=(i-2)*.63,h=j*(i%2?1:-1)*(.72-.69*shut);
          draw([front(x,1.29-h),front(x,1.29+h),front(x+.63,1.29+h)],c,.047,1.35)
        }
        plate(front(-1.24,1.29+j*(1-shut)),front(1.24,1.29-j*(1-shut)),c,.041)
      }
      ring(pt(0,.17),size*(1.31-.81*shut),col,.046,k*1.47,true,age*6,tau,8)
    }else if(tech==='fsm'){
      const nodes=[];
      for(let i=0;i<4;i++){
        const angle=i*tau/4+age*.92,r=1.14-.85*shut;
        const q=front(r*cos(angle),1.32+r*sin(angle));nodes.push(q);
        ring(q,.23*size,i===beat%4?white:col,.046,k*1.91,false);
        star(q,.13,col,k*1.6)
      }
      for(let i=0;i<4;i++){
        const a=nodes[i],b=nodes[(i+1)%4];
        draw([a,b],i===beat%4?white:col,.034,1.55);
        glow(a.clone().lerp(b,open),white,.48,k)
      }
      trace(-1.12,.71,0,0,col);trace(1.12,-.71,0,0,col)
    }else if(tech==='proof'){
      // Two logic cones converge at a single comparison point.
      for(const j of symmetric){
        const c=j>0?col:cyan,x=j*(1.22-.65*shut);
        for(let i=0;i<4;i++){
          const y=.49+i*.56,h=i<2?.78:1.88;
          draw([front(x,y),front(x*.81,y),front(x*.81,h),front(x*.48,h),front(0,1.33)],c,.037,1.45);
          glow(front(x,y),c,.36,k*1.47)
        }
        draw([front(-.45,1.33),front(0,1.33+j*.46),front(.45,1.33)],white,.048,1.7)
      }
      star(front(0,1.33),.16+.34*shut,col,k*1.9)
    }else if(tech==='spectrum'||tech==='interleave'){
      // A spectral envelope resolves into sampled bars. Interleaved lanes
      // alternate sampling instant and polarity on successive contacts.
      const multi=tech==='interleave',n=multi?10:15;
      pins(1.04,.77,6,cyan);
      for(let i=0;i<n;i++){
        const u=i/(n-1),x=(u-.5)*2.48;
        const lane=(i+beat)%2,c=multi?(lane?gold:cyan):i===7?white:i%3?cyan:blue;
        const h=multi?(lane?1.17:2.25):.42+1.76*(.58+.42*sin(u*19+age*8))*(.32+.75*sin(Math.PI*u));
        const y=.17+h*ease(age,-.42+.119*u,-.19+.11*u)*(1-.68*shut);
        const q=front(x,y);
        line(front(x,.12),q,c,size*(multi?.067:.043),k*1.37);
        draw([front(x-.052,y+.09),front(x+.052,y+.09)],white,.044,1.7);
        if(i%4===1)glow(q,c,.78,k*.79)
      }
      const x=2.68*ease(age,-.356,.024)-1.34;
      plate(front(x,.12),front(x,2.65),white,.041);
      path(52,t=>pt(2.55*t-1.275,1.48+.47*sin(t*tau*1.6-age*11),.58),cyan,.024,k*1.2)
    }else if(tech==='clamp'||tech==='crab'){
      const r=1.21-.14*open-.88*shut+.47*release;
      for(const j of symmetric){
        const c=j===1?green:cyan,x=r*j;
        trace(x,.54,1.42*j,.94,c);
        const a=front(x,.23),b=front(x,2.34);
        plate(a,b,c,.057);
        for(let i=0;i<3;i++){
          const y=.57+i*.69,end=front(x-.26*j,y);
          draw([front(x+.168*j,y-.19),end,front(x+.168*j,y+.19),front(x+.168*j,y-.19)],c,.053,1.58);
          plate(front(x-.28*j,y-.205),front(x-.28*j,y+.205),gold,.037)
        }
        glow(front(x,1.23),c,1.9,k*.55)
      }
      ring(pt(0,.14),size*r,green,.059,k*1.26,true,0,tau,8)
    }else if(tech==='fanout'||tech==='cicada'){
      const root=front(0,2.62);
      for(let j=0;j<4;j++){
        const x=(j-1.5)*.74,c=j%2?gold:green,h=1.84-.26*(j%2);
        const y=.185+(.82+.23*sin(20*age+j))*(1-shut);
        draw([root,front(0,2.16),front(x,2.16),front(x,h)],c,.043,1.05);
        const q=front(x,y);
        plate(front(x,h),q,c,.046);
        draw([front(x-.22,y-.21),front(x-.22,y+.21),front(x+.22,y),front(x-.22,y-.21)],white,.029,1.6);
        star(q,.153,c,k*1.66);
        trace(x,.58,x+.18,.91,c);
      }
      ring(root,.14,white,.046,k*1.6,false,Math.PI/4,tau,4)
    }else if(tech==='chop'){
      for(const j of symmetric){
        const c=j>0?green:cyan,r=1.31-.25*open-.72*shut;
        const at=u=>pt(r*cos(tau*u+j*age*4),1.29+j*r*sin(tau*u),.46);
        path(40,at,c,.04,k*1.7);
        const a=front(j*r,.4),q=front(-j*r,2.18);
        plate(a,q,c,.072);star(q,.26,white,k);
        sign(j*1.09,1.26,j===1,c);
        for(let i=0;i<6;i++)star(at(i/6),.121,c,k*1.35)
      }
    }else if(tech==='buck'||tech==='fish'){
      for(let i=0;i<3;i++){
        const r=1.16-.36*shut,h=(2.39-i*.74)*(1-.83*shut);
        const phi=i*tau/3+age*6;
        const c=[gold,green,pink][i];
        path(80,u=>pt(r*cos(phi+u*tau),h+sin(u*12*Math.PI)*.129,r*sin(phi+u*tau)),c,.063,k*1.42);
        const q=pt(r*cos(phi),h,r*sin(phi));
        star(q,.286,white,k*1.63);
        draw([q,floor(r*cos(phi),r*sin(phi))],c,.039,1.13)
      }
      pins(.94,.64,5,gold)
    }else if(tech==='shell'){
      for(let i=0;i<3;i++){
        const phi=i*tau/3+age*4;
        path(54,u=>{const r=(.19+1.12*u)*(1-.7*shut);return front(r*cos(phi+u*6),1.35+r*sin(phi+u*6))},i===1?cyan:col,.058,k*1.72);
      }
      ring(front(0,1.35),.29,white,.056,k*1.72,false,age, tau,4);
    }else if(tech==='bridge'){
      // Differential inputs feed a triangle. Their common-mode excursions cancel.
      const h=1.23+.24*open;
      draw([floor(-1.24,-.88),floor(1.24,-.88),floor(0,1.17),floor(-1.24,-.88)],cyan,.05,1.45,true);
      via(floor(0,1.17),white,.094);
      for(const j of symmetric){
        const x=j*(1.44-.24*open-1.04*shut+.71*release),c=j<0?cyan:0xffb04b;
        trace(j*.9,-.88,j*1.52,.03,c);
        plate(pt(x,.21,-.17),pt(x,2.18,.24),c);
        sign(x,2.47,j<0,c,.21,.149);
        for(let i=0;i<3;i++){
          const r=i*.081;
          path(38,u=>pt(x*(1-u*.93),h+j*(.23*sin(u*tau*1.58+age*14)+r)*(1-shut),.48),c,.022,k*(i?.47:1.67));
        }
        glow(pt(x,h,.19),c,1.72,k*.62)
      }
    }else if(tech==='sar'){
      // Binary-weighted DAC. Trial bits 1010 latch in MSB-first order.
      pins(1.16,.82,8,gold);
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.672,bit=i%2===0,c=bit?gold:cyan;
        const latched=ease(age,-.35+i*.064,-.24+i*.064);
        const y=2.63-.34*latched-(bit?1.96:.92)*shut+.33*release;
        const w=.12+.202*2**-i;
        for(const j of symmetric)plate(front(x-w,y+j*.101),front(x+w,y+j*.101),c,.064);
        draw([front(x,y-.12),front(x,.087)],c,.021,.61);
        if(bit)draw([front(x,2.58),front(x,2.84)],white,.066,latched*1.6);
        else draw([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([u,v])=>front(x+.083*u,2.71+.123*v)),c,.034,latched*1.32);
        via(floor(x,.58),c,.086);glow(front(x,y),c,.9,k*.56)
      }
    }else if(tech==='pump'||tech==='supply'){
      const supply=tech==='supply';
      for(const j of symmetric){
        const x=j*(supply?.9:1.09),c=j<0||supply?green:gold;
        trace(x,-.64,0,.79,c);
        const y=supply?.48+1.76*open:1.32+.67*j*sin(age*17+beat*3)*(1-shut);
        for(const sign of symmetric)plate(pt(x-.31,y+.124*sign,.23),pt(x+.31,y+.124*sign,.23),c);
        draw([pt(x,.06,.23),pt(x,y-.13,.23)],c);
        sign(x,y+.412,j<0||supply,c);
        for(let i=0;i<4;i++){
          const u=(age*3+3+i/4)%1,Y=u*(y-.14);
          line(pt(x-.091,Y,.23),pt(x+.091,Y,.23),c,.078,k*1.5)
        }
        glow(pt(x,y,.22),c,1.2,k*.73)
      }
      for(let i=0;i<3;i++){
        const r=(.29+i*.29)*(supply?1:.31+shut);
        ring(pt(0,.08+(supply?open:1-shut)*i*.74),r*size,green,.055,k*1.38,true,age*4+i,5.36,32)
      }
    }else if(tech==='switch'){
      pins(1.06,.88,7,green);
      for(const j of symmetric){
        const x=j*1.17,y=j<0?1.88:1;
        const pivot=front(x,y),end=front(j*.17,y);
        const a=(1-ease(age,-.26+.08*j,-.035+.045*j))*1.07;
        const tip=front(x-j*cos(a),y+sin(a));
        draw([floor(x,.58),pivot],green,.043);
        draw([end,front(j*.17,.34),front(j*.64,.34)],gold);
        plate(pivot,tip,green,.083);
        for(const q of [pivot,end])ring(q,.118,gold,.046,k*1.42);
        star(tip,.216,white,k*1.2)
      }
    }else if(tech==='phase'||tech==='sync'||tech==='gate'){
      const stop=tech==='gate',two=tech==='sync';
      const z=pt(0,1.35,.12),r=size*(1.06+.22*open-.46*shut+.45*release);
      for(const j of symmetric){
        const c=j<0?two?cyan:blue:stop?hot:gold;
        const phi=Math.PI*.5+j*(1-shut)*(2.7+age*5.3)+beat*Math.PI;
        const clock=(a,s)=>z.clone().add(new T.Vector3(cos(a)*r*s,sin(a)*r*s,.33));
        ring(z,r*(j<0?1:.86),c,.033,k*1.22,false,phi,5.98);
        for(let i=0;i<16;i++){
          const angle=phi+tau*i/16;
          draw([clock(angle,1),clock(angle,i%4?1.09:1.19)],c,i%4?.021:.06,1.64)
        }
        if(!stop)plate(clock(phi,.08),clock(phi,1),c,.043);
        else plate(front(.29*j,.66),front(.29*j,2.09),hot,.205);
        star(clock(phi,1),.219,c,1.55*k);
      }
      ring(z,.24,white,.05,k*1.61,false,Math.PI/2,tau,4);
      glow(z,col,2.62,k*.38)
    }else if(tech==='edge'||tech==='bug'){
      const bug=tech==='bug',c=bug?hot:gold;
      // Sample aperture and clock edge. A narrow red glitch violates setup.
      const x=bug?.85-.78*shut:-.82+.83*shut;
      for(let i=-1;i<=1;i++){
        const h=(bug?2.49:1.83)+.25*i,xx=x+.185*i;
        const pts=[front(-1.56,.44+.16*i),front(xx,.44+.16*i),front(xx,h),front(1.55,h)];
        draw(pts,c,i?.043:.094,i?.67:1.24);
        if(!i)draw(pts,white,.019,1.7);
      }
      for(const j of symmetric){
        const dx=j*(1.32-open*.26-.88*shut);
        draw([pt(dx,-.02,.19),pt(dx,2.71,.19),pt(dx-j*.22,2.71,.19)],bug?gold:cyan,.046,1.53);
        trace(dx,.19,1.55*j,.82,c);
        if(bug)plate(front(dx-j*.24,2.21),front(dx,1.38*(1-shut)+.29),hot,.13);
      }
      for(let i=-6;i<=6;i++)draw([floor(i*.23,1),floor(i*.23,i%3?.85:.66)],c,.044,1.48,true);
      if(bug)draw([front(-1.24,.89),front(-.54,.89),front(-.54,2.77),front(-.35,2.77),front(-.35,.89),front(.87,.89)],hot,.045,1.25);
      star(front(x,bug?.41:1.89),.34,white,1.48*k)
    }else if(tech==='jelly'){
      // Parasitic coupling between charged vertical plates.
      const x=1.43-.32*open-.84*shut+.44*release;
      for(const j of symmetric){
        const a=j*x;
        for(let i=0;i<3;i++)plate(pt(a,.16,.46*i-.39),pt(a,2.64,.46*i-.39),cyan,.05);
        sign(a,2.94,j===1,cyan,.13,.146);
        glow(pt(a,1.26,.42),cyan,1.81,k*.59);
      }
      for(let i=0;i<(f.heavy?5:3);i++)path(22,u=>pt((2*u-1)*x,.51+i*(f.heavy?.45:.76)+sin(u*42+i+age*37)*.133*sin(Math.PI*u),.38),i%2?white:cyan,.027,k*1.23)
    }else if(tech==='ray'){
      // A collapsing voltage rail drains into a well under the target.
      for(let i=0;i<6;i++){
        const y=.09+(1-shut)*(.46+i*.48),r=size*(.33+i*.231+.13*release);
        ring(pt(0,y),r,pink,.063,k*1.05,true,age*6+i*2,4.9,26);
        const phi=age*6+i*2;
        star(pt(cos(phi)*r/size,y,sin(phi)*r/size),.195,cyan,1.5*k)
      }
      const pts=[front(-1.5,2.63)];
      for(let i=1;i<=5;i++){
        const x=i*.53-1.52;
        pts.push(front(x,pts.at(-1).y/size-.13/size),front(x,(2.61-i*.47)*(1-shut)+.05))
      }
      draw(pts,cyan,.048,1.57);glow(pt(0,.32),pink,2.98,k*.93)
    }else if(tech==='dragon'){
      // Odd number of inverting stages with a propagating state change.
      const n=f.heavy?5:3,r=1.36-.53*shut+.32*release;
      const locus=(phi,z)=>pt(r*cos(phi),1.51+r*sin(phi),z);
      for(let i=0;i<n;i++){
        const phi=tau*i/n+age*3.87,c=i===Math.floor((age+1)*16)%n?cyan:0xae64ff;
        const at=(x,y)=>pt((r+y)*cos(phi)-x*sin(phi),1.51+(r+y)*sin(phi)+x*cos(phi),.41);
        const tri=[at(-.34,-.33),at(-.34,.33),at(.22,0),at(-.34,-.33)];
        draw(tri,c,.143,.37);draw(tri,white,.034,1.5);
        ring(at(.35,0),.093*size,c,.056,k*1.7);
        path(16,u=>locus(phi+.36+u*(tau/n-.62),.41),c,.051,k*1.6);
        glow(at(.35,0),c,1.1,k);
        const spin=tau*(age*1.68+i/n);
        star(locus(spin,.47),.178,cyan,k*2)
      }
    }
  }
}
