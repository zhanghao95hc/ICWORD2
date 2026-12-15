import * as T from 'three';
import {decks,fence,facade,boat} from './district.js';
import {tower} from './props.js';
import {spray,confetti} from './air.js';
import {roundel} from './inlay.js';

const gold=0xe6ad57,bronze=0x99522d,ink=0x172b41,glaze=0x378e90,cream=0xffe6b5,
  aqua=0x65ffe2,amber=0xffae39,flat=[0,0,0],front=[Math.PI/2,0,0];
const sealed=(s,k)=>!!s.receiver?.twin?.done[k];

// Paired round ceramic pavilions. Horizontal ribs follow a turned porcelain
// profile, with a brass cap and a glazed rose facing the maintenance walk.
function kiln(a,x,y,z,r){
  const profile=[[.63,0],[1,.4],[1,1.98],[1.02,2.2],[.97,2.3],[.92,2.4],[.89,2.51],[.84,2.67],[.75,2.83],[.62,2.96],[.46,3.07],[.2,3.15],[0,3.2]];
  const lathe=new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*r,v)),28);
  a.put(lathe,'greenroof',x,y,z,1,1,1,flat,[4,1],0xbefadc);
  a.cyl(x,y+.94,z,r,2.1,'lime',r,28);
  for(const [h,scale] of [[.1,1.07],[.35,1.06],[1.95,1.07],[2.12,1.08],[2.32,.99],[3.04,.55]])
    a.cyl(x,y+h,z,r*scale,.103,'brass',r*scale,28);
  for(let i=0;i<12;i++){
    const v=i*Math.PI/6,u=Math.sin(v),w=Math.cos(v);
    a.cyl(x+u*r,y+1.12,z+w*r,.069,1.74,glaze);
    for(const [p,q,h,j] of [[1.02,.84,2.21,2.67],[.84,.46,2.67,3.07],[.46,.13,3.07,3.2]])
      a.beam([x+p*r*u,y+h,z+p*r*w],[x+q*r*u,y+j,z+q*r*w],.029,gold)
  }
  a.cyl(x,y+3.28,z,.24,.33,'brass',.13);
  a.gem(x,y+3.64,z,.182);
  a.cyl(x,y+1.18,z+r,.84,.28,glaze,.84,32,front);
  a.put(new T.CircleGeometry(.684,28),'rose',x,y+1.18,z+r+.15);
  a.hoop(x,y+1.18,z+r+.15,.726,.061,'brass');
  a.hoop(x,y+1.18,z+r+.165,.576,.019,cream);
  a.glow(x,y+1.18,z+r+.26,0x62f6e9,2.4,.47)
}
function station(a,x,y,z,width,mat='cell'){
  a.box(x,y+.48,z,width,.96,.93,'walnut');
  a.panel(x,y+.5,z+.48,width-.12,.74,mat);
  for(const h of [.06,.92,1.06])a.box(x,y+h,z,width+.13,.083,1.05,'brass');
  a.floor(x,z,width,.9,'slate',1,1,y+1.106);
  for(const k of [-1,1]){
    a.cyl(x+k*(width*.5-.04),y+.56,z+.47,.079,1.13,gold);
    a.cyl(x+k*(width*.5-.18),y+1.19,z-.14,.092,.19,cream);
    a.hoop(x+k*(width*.5-.18),y+1.28,z-.14,.082,.026,bronze,Math.PI/2)
  }
}
function signingDesk(a,h,z){
  const x=-6.69;
  station(a,x,h,z,2.14,'shelf');
  a.floor(x,z,1.11,.76,'ivory',1,1,h+1.127);
  for(let j=0;j<4;j++)a.box(x-.04,h+1.136,z-.26+j*.12,.74-.07*j,.01,.025,ink);
  a.cyl(x+.36,h+1.18,z+.19,.121,.075,0xc83829);
  a.lantern(x-.78,h+1.13,z,.72);
}
function quayEdge(a,x,h,z){
  a.box(x,h+.19,z,3,.36,.83,'quaywall');
  for(let i=-2;i<=2;i++)a.plant(x+i*.55,h+.68,z,.94,i%2?'leaves':'pink',false);
  a.lantern(x+1.26,h+.34,z,.89,1.33)
}
function gate(a,x,h,z){
  for(const k of [-1,1]){
    a.column(x+k*1.28,z,2.04,.19,'slate',h);
    a.lantern(x+k*1.28,h+1.89,z,.85);
    a.panel(x+k*1.75,h+1.56,z,.65,1.72,'banner')
  }
  a.hoop(x,h+1.98,z,1.29,.119,'brass',0,0,Math.PI);
  a.hoop(x,h+1.98,z,1.14,.035,cream,0,0,Math.PI);
  a.gem(x,h+3.32,z,.21);
  a.panel(x,h+1.26,z-.06,2.35,2.61,'portal')
}
export function bay(a){
  decks(a);a.water(0,-.72,0,88,88);
  for(const k of [-1,1]){
    const x=k*8.6;
    for(const [z,y] of [[6.55,0],[-2.42,1.6]]){
      kiln(a,x,y-.25,z-2.04,1.84);
      station(a,x,y,z,2.24,'scope');
      a.lantern(x+k*1.17,y,z+.25,.8,1.21,true);
      a.pot(x-k*1.03,z-.7,1.03,'daisy',y)
    }
    for(const [z,h] of [[5.6,0],[-3,1.6],[-12,3.35]]){
      a.tree(k*11.15,z,4.6,z===-3?'autumn':'leaves',h-.7);
      a.box(k*12,h-1.68,z,3.9,3.14,4.1,'moss');
      a.plant(k*10.8,h+.08,z+1.65,1.58,'ivy')
    }
    for(let j=0;j<4;j++){
      const u=k*(14.6+j*3.6);
      tower(a,u,-1,-9+j*4,1.49,6+j%3,0xe7cf95,'greenroof');
      a.box(u,-.55,-9+j*4,4.44,1.46,5.1,'quaywall')
    }
    facade(a,k*5.12,3.35,-12.29,7.44,4.57,'lab',2);
    a.rail(k<0?-9.45:6.46,k<0?-6.46:9.45,-7.05,3.35,true);
    a.rail(k<0?-3.56:.03,k<0?-.03:3.56,-7.05,3.35,true,.46);
    for(const [z,h] of [[2,1.6],[6,0]])a.rail(k<0?-4.45:.04,k<0?-.04:4.45,z,h,true,.5);
    a.rail(k<0?-10:2.05,k<0?-2.05:10,10.96,0,true);
    for(const x of [k*2.14,k*4.37,k*7.63]){
      a.lantern(x,1.6,1.98,.76,.92);
      if(Math.abs(x)!==7.63)a.pot(x,5.64,.91,'pink',0)
    }
    fence(a,k*9.94,7.26,10.88);fence(a,k*9.94,-1.58,1.91,1.6);
    fence(a,k*1.95,11.1,13.45);quayEdge(a,k*8.19,0,10.48);
    for(let n=0;n<3;n++)a.box(k*(3.34+n*.17),.74,-4.95,.11,3.5,.16,'brass',[.4,0,0]);
    for(let i=0;i<12;i++){
      const z=-15+i*2.25;
      a.cyl(k*12.61,-.76,z,.14,2.65,'wood');
      a.cyl(k*12.61,.56,z,.169,.142,gold)
    }
    a.hoop(k*1.38,2.77,-6.41,.36,.072,'brass');
    a.water(k*1.38,1.05,-6.44,1.03,3.42,true);
    spray(a,k*1.39,-.62,-6.28,1,49);
    confetti(a,k*7.9,1.1,-.1,49,[0xf1bd56,0xffdd90,0xff8a77]);
    for(const j of [0,1])tower(a,k*(2.9+7*j),3.26,-16,1.59,7.5-j,0x98cec7,'greenroof')
  }
  for(const z of [-.89,1.48])a.rail(-1.95,1.95,z,1.6,true,.5);
  a.box(0,1.16,-6.95,6.99,4.05,.55,'quaywall',flat,[3,2]);
  a.box(0,3.19,-6.83,6.99,.17,.56,'brass');
  for(const k of [-1,1]){
    a.box(k*1.38,2.8,-6.61,1.36,.82,.19,'slate');
    a.box(k*1.38,2.78,-6.44,1.16,.2,.4,'brass');
    a.cyl(k*.58,.68,-5.6,.13,3.22,'walnut');
    a.beam([k*.58,1.17,-5.63],[k*1.12,2.78,-6.66],.11,'brass')
  }
  a.cyl(0,1.16,-5.91,.32,2.19,'brass',.32,20,front);
  a.wheel(0,1.16,-5.27,1.48,-.32);
  signingDesk(a,3.35,-10.86);
  a.glow(0,1.06,-4.99,aqua,5,.43);
  kiln(a,0,3.25,-13.87,2.1);
  station(a,0,3.35,-10.67,3.04,'scope');gate(a,7.79,3.35,-11.43);
  a.lantern(-7.6,3.35,-11.38,1,1.45,true);
  for(let i=0;i<3;i++)facade(a,(i-1)*8.5,2.75,-20.6,7.86,5,'custom',2);
  boat(a,-5,15,false);boat(a,5,15);
  a.lamp(0,6.25,-9.53,0x7efff7,6,6)
}
function memento(a,x,y,z){
  const lamp=a.luminous(new T.SphereGeometry(.158,12,8),x,y+.53,z,amber,2);
  const bloom=a.glow(x,y+.53,z+.1,amber,1.35,.6);
  a.cyl(x,y+.26,z,.11,.47,'brass');
  a.cyl(x,y+.78,z,.29,.22,ink,.024);
  a.effects.push((t,s)=>{
    const mains=s.receiver?.first==='digital';
    const on=mains||!t||Math.sin(3*t)>.05;
    lamp.scale.y=mains?1:1.42;
    lamp.material.color.setHex(on?amber:0x644333).multiplyScalar(1.84);
    bloom.visible=on
  })
}
export function bayWorks({a,trace,via,chrono,tank,light,wire}){
  for(const k of [-1,1]){
    const x=k*8.6;
    tank(x,1.12,6.58,.41,1.23,(t,s)=>sealed(s,'power')?9:4+Math.sin(3*t));
    chrono(x,3.19,-2.48,.53,.78*k);
    for(let j=0;j<2;j++){
      const z=9.35+j*.25;
      trace(.033,[[k*.4,z],[x,z],[x,7.4]],gold,j?.085:.129);
      trace(1.634,[[0,.24+j*.3],[x,.24+j*.3],[x,-1.44]],gold,.068);
      trace(3.384,[[k*.44,-9.89],[k*.44,-8.34+j*.23],[k*6.84,-8.34+j*.23]],gold,.078)
    }
    via(k*6,.04,8.47);via(k*5,1.641,-1.04);
    for(const [h,z] of [[.03,5.93],[1.63,-3.06]])for(let i=0;i<2;i++){
      const x=k*((h>1?5:6)+1.16+i*.13);
      a.beam([x,h,z],[x,h+1.57,z-3.88],.044,i?'brass':ink)
    }
    for(let n=0;n<3;n++){
      const x=k*(.47+n*.36);
      wire([x,4.54,-10.84],[x,5.23,-11.83],.52,.033);
      light(x,4.52,-10.27,.22,.069,.07,(t,s)=>[sealed(s,'match')?aqua:amber,1+.33*Math.sin(3*t+n)])
    }
  }
  roundel(a,0,.07,8.28,1.43,'compass');
  const needle=chrono(0,5.27,-10.51,.85,0);
  a.effects.push((t,s)=>needle.rotation.z=sealed(s,'match')?0:.38+Math.sin(t*3.7)*.53);
  memento(a,1.22,4.46,-10.65)
}

// The three rows fold back at opposite ends. Every bay has the same pitch,
// with a service slot between the raised clock rail and the stamped shutters.
function rowHouse(a,x,h,z,j){
  a.box(x,h+.67,z-1.56,2.84,3.82,3.24,'indigo',flat,[1,2],0x96a6e2);
  a.box(x,h+.2,z,2.83,.59,.37,'quaywall');
  a.panel(x,h+1.46,z+.073,2.58,1.98,j%3?'bay':'lift',flat,[1,1],0xffd0a3);
  a.panel(x,h+2.45,z+.099,2.38,.38,'register');
  for(const k of [-1,1]){
    const u=x+1.327*k;
    a.box(u,h+1.2,z+.113,.147,2.68,.254,'walnut');
    a.box(u,h+1.09,z+.26,.073,1.89,.07,gold);
    for(const y of [.48,1.95,2.34])a.box(u,h+y,z+.17,.28,.092,.32,'brass');
    a.box(x,h+2.97,z-1.52+k*.85,2.92,.174,2.09,'greenroof',[k*.44,0,0],[1.67,1],0x6478bd);
  }
  a.box(x,h+3.45,z-1.52,2.93,.098,.19,'brass');
  a.box(x,h+2.58,z+.236,2.95,.138,.37,gold);
  a.box(x,h+2.77,z-.26,2.61,.14,.36,'brass');
  if(j%2===0)a.lantern(x-1.14,h+1.47,z+.43,.72);
  else a.panel(x-1.01,h+1.56,z+.25,.51,1.82,'banner');
  if(j%3)a.plant(x+.87,h+.58,z+.42,.93,j%2?'ivy':'pink',false)
}
export function lane(a){
  decks(a);a.water(0,-.82,0,90,90,false,true);
  for(const k of [-1,1]){
    for(let i=0;i<7;i++){
      const z=-17+i*5;
      const u=k*(13.1+(i%2)*1.65);
      tower(a,u,-2,z,1.74,6+(i%3)*1.56,'indigo','slate');
      for(const h of [-.49,.06,1.31])a.cyl(u,h,z,1.82,.137,'brass',1.82,12);
      for(let j=0;j<8;j++){
        const phi=j*Math.PI/4;
        a.cyl(u+Math.sin(phi)*1.72,1.21,z+1.72*Math.cos(phi),.087,3.95,'walnut')
      }
      facade(a,k*19,-.6,z,5.42,4.31,'watch',2)
    }
    for(const z of [-10.1,-1.32,7.6]){
      const h=z< -5?3.5:z<4?1.75:0;
      fence(a,k*9.87,z+.34,z+4.08,h);
      a.lantern(k*9.87,h,z+4.08,.9,1.3,true)
    }
    a.barrel(9.24*k,11.46,1.03);a.barrel(8.53*k,11.58,.72);
    a.rail(k<0?-10:2,k<0?-2:10,11.93,0,true,.61);
    tower(a,k*5.41,3.38,-15.82,1.62,6.65,0x78677f,'slate')
  }
  for(let j=0;j<5;j++){
    rowHouse(a,-8.59+j*2.86,0,7.11,j);
    rowHouse(a,8.59-j*2.86,1.75,-1.86,j+1)
  }
  for(let j=-3;j<=3;j++)rowHouse(a,j*2.86,3.5,-10.84,j+3);
  for(let j=-3;j<=3;j++)rowHouse(a,j*2.86,6.98,-13.53,j);
  for(let j=-2;j<=2;j++)facade(a,j*6.16,4.23,-18,5.84,4.71,'watch',2);
  for(const [x,h,z] of [[-5.72,0,7.44],[2.86,0,7.44],[5.72,1.75,-1.47],[-2.86,1.75,-1.47],[0,3.5,-9.87]]){
    station(a,x,h,z,2.12,'register');
    a.box(x,h+1.3,z,.78,.39,.38,'brass');a.panel(x,h+1.31,z+.197,.63,.29,'ivory');
    a.lantern(x+.82,h+1.1,z,.68)
  }
  gate(a,7.84,3.5,-10.15);signingDesk(a,3.5,-9.99);
  for(const k of [-1,1]){
    a.box(k*2.22,4.24,-10.43,.39,7.49,.48,'walnut');
    a.box(k*2.25,7.65,-10.41,.57,.41,.6,'brass');
    a.panel(k*2.26,6.35,-10.13,.76,2.17,'banner');
    a.cog(k*1.45,6.58,-10.04,.63,.22*k);
  }
  a.box(0,7.34,-10.51,5.1,.33,.57,'brass');
  a.lamp(0,6.76,-9.21,0x7fcaff,8,6);
  a.lamp(-2.54,3.94,-.42,0xff9d3f,6,6)
}
export function laneWorks({a,trace,via,light,chrono,wire}){
  const rows=[[0,9.53,-7,6.82],[1.75,.58,6.82,-6.82],[3.5,-8.08,-6.82,7.45]];
  for(const [h,z,x,u] of rows){
    for(const j of [-1,1]){
      trace(h+.037,[[x,z+j*.32],[u,z+j*.32]],j<0?gold:bronze,.117);
      for(let i=0;i<16;i++)a.box((i+.5)*(u-x)/16+x,h+.024,z+j*.57,.059,.024,.28,'brass')
    }
    for(const q of [x,u])via(q,h+.036,z,.58);
    for(let j=0;j<=9;j++)light(x+(u-x)*j/9,h+.023,z,.26,.038,.105,(t,s)=>[sealed(s,'hold')?aqua:amber,t?.36+1.68*Math.pow(Math.max(0,Math.cos(t*3-j*.52)),6):.87]);
    for(let j=0;j<2;j++)wire([-10,h+4.17+j*.22,z-2.19],[10,h+4.17+j*.22,z-2.19],-1.91,.018,bronze);
    for(const k of [-1,1])a.cyl(k*10,h+1.53,z-2.19,.083,5.82,'brass');
    for(let i=-4;i<=4;i++){
      const x=i*1.89;
      a.lantern(x,h+2.64+.012*x*x,z-2.19,.8);
      a.cyl(x,h+3.12+.012*x*x,z-2.19,.025,.44,ink)
    }
  }
  for(const [n,[x,h,z]] of [[-5.72,0,7.44],[2.86,0,7.44],[5.72,1.75,-1.47],[-2.86,1.75,-1.47]].entries()){
    const key=['idle','collect','hold','release'][n];
    for(let i=0;i<4;i++)light(x-.21+i*.14,h+1.32,z+.205,.063,.19,.027,(t,s)=>i<=n?(sealed(s,key)?aqua:amber):ink);
    trace(h+.035,[[x,z+.59],[x,z+1.62]],gold,.08)
  }
  chrono(0,6.41,-10.02,1.28,.36);
  memento(a,.91,4.61,-9.86);
  // There is only one physical tag. A second read of the same request cannot
  // make it move again. Re-entering the map restores its last signed station.
  const tag=a.mesh(new T.BoxGeometry(.72,.13,.47),new T.MeshPhongMaterial({color:gold,emissive:0x794511}),0,0,0,true);
  // Enamel digits in the top face of the copper ticket, readable at rest.
  const stamp=a.mesh(new T.PlaneGeometry(.59,.375),new T.MeshBasicMaterial({color:0xffd789}),0,.069,0);
  stamp.rotation.x=-Math.PI/2;tag.add(stamp);
  const mask=new T.Shape();
  mask.moveTo(-.207,-.132);mask.lineTo(-.207,.132);mask.lineTo(-.045,.132);mask.lineTo(-.045,-.132);mask.closePath();
  const hole=new T.Path();hole.moveTo(-.16,-.085);hole.lineTo(-.091,-.085);hole.lineTo(-.091,.085);hole.lineTo(-.16,.085);hole.closePath();mask.holes.push(hole);
  const seven=new T.Shape();seven.moveTo(.026,.132);seven.lineTo(.207,.132);seven.lineTo(.112,-.132);seven.lineTo(.058,-.132);seven.lineTo(.139,.084);seven.lineTo(.026,.084);seven.closePath();
  const numbers=a.mesh(new T.ShapeGeometry([mask,seven]),new T.MeshBasicMaterial({color:0x462d1a,side:T.DoubleSide}),0,0,.004);
  stamp.add(numbers);
  const slots=[[-5.72,.17,9.53],[2.86,.17,9.53],[6.82,.17,9.53],[6.82,.17,7],[6.82,1.92,3],[6.82,1.92,.58],[5.72,1.92,.58],[-2.86,1.92,.58],[-6.82,1.92,.58]];
  let step;
  a.effects.push((t,s,c,dt)=>{
    const target=sealed(s,'release')?8:sealed(s,'hold')?7:sealed(s,'collect')?6:sealed(s,'idle')?1:0;
    step=t&&step!=null&&step<=target?Math.min(target,step+dt*2.65):target;
    const n=Math.floor(step),u=step-n,p=slots[n],q=slots[n+1]||p;
    tag.position.set(...p.map((v,i)=>v+(q[i]-v)*u));
    tag.rotation.x=n===3?-.41:0
  })
}
