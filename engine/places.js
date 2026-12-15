import {bay,lane} from './banks.js';
import {hall,model} from './islands.js';
import * as T from 'three';
import {portal,bezel} from './joinery.js';
import {arena} from './battlefields.js';
import {tower,orrery} from './props.js';
import {PI,TAU} from './materials.js';
import {quay,decks,fence,interior,forest} from './district.js';
const gold=0xe7ac52,stone=0xffebc8,iron=0x233341,bronze=0x995028,black=0x102834;
const floorRot=[-PI/2,0,0];
function plate(a,x,z,w,d,top,wall='brick',y=0,repeat=4){
  a.box(x,y-.95,z,w,1.88,d,wall,[0,0,0],[Math.ceil(w/2.8),1]);
  a.floor(x,z,w,d,top,Math.ceil(w/repeat),Math.ceil(d/repeat),y);
  for(const k of [-1,1])a.box(x,y-.09,z+d*k/2,w+.07,.17,.17,wall,[0,0,0],[w*.42,1]);
}
function lab(a){
  decks(a,1);
  // The gap between the two independent stair footprints is a service
  // chase. Its cover follows the pitch of both flights, not the upper floor.
  const mid=-1.84,angle=Math.atan2(1.4,2.75);
  a.box(mid,-1.62,5.375,1.08,1.03,2.75,'walnut');
  a.box(mid,-.797,5.375,1.08,.238,3.06,'wood',[angle,0,0]);
  a.box(mid,-.689,5.375,.762,.059,3.04,'brass',[angle,0,0]);
  a.box(mid,-.658,5.375,.599,.045,3.016,iron,[angle,0,0]);
  for(let j=0;j<12;j++){
    const t=(j+.5)/12;
    a.box(mid,.07-1.4*t,4+2.75*t,.596,.046,.097,j%3?bronze:gold,[angle,0,0])
  }
  a.box(0,-2.71,8.73,17.5,2.46,4.49,'walnut',[0,0,0],[5,1]);
  for(const k of [-1,1]){
    a.box(k<0?-6.94:k*5.29,-1.24,5.32,k<0?4.46:7.83,2.33,2.69,'walnut',[0,0,0],[4,1]);
    a.panel(k<0?-6.94:k*5.29,-.78,6.69,k<0?4.45:7.82,1.35,'shelf',[0,0,0],[5,1]);
    a.box(k<0?-6.94:k*5.29,-.04,5.32,k<0?4.44:7.81,.08,2.61,'wood',[0,0,0],[3,1]);
    a.rail(k<0?-9:1.42,k<0?-4.63:9,3.97,0,true,.56);
    a.box(k*6.81,-.39,6.98,4.03,2.1,.74,'wood');
    a.panel(k*6.81,-.39,7.371,3.98,2.07,k<0?'horology':'shelf',[0,0,0],[2,1]);
    a.lantern(k*4.67,-1.4,7.01,1,1.53,true);
    a.column(k*8.91,9,6.75,.29,'wood',-1.41);
    a.box(k*3.2,-.87,10.58,2.47,1.03,.9,'walnut');
    a.lantern(k*3.78,-.33,10.5,.83);
    a.box(k*9.32,1.23,8.58,.67,5.38,6.83,'shelf',[0,0,0],[3,2]);
    a.box(k*5.41,1.17,-5.1,9.47,10,1.94,'brick')
  }
  a.floor(0,9,14,1.43,'rug',5,1,-1.38);
  a.rail(-8.81,8.72,10.96,-1.4,true,.6);
  a.scene.background.setHex(0x130e1a);
  plate(a,0,-.19,20.6,8.36,'walnut','wood',0,3.82);
  a.box(0,2.95,-4.54,21,7,.48,'brick',[0,0,0],[5,2],0x995c46);
  a.floor(0,.48,17.94,1.82,'indigo',9,1,.016);
  for(let i=-4;i<=4;i++){
    const x=i*2.23;
    a.column(x-1.12,-4.03,6.8,.142,'wood');
    a.panel(x,2.46,-4.19,2.17,4.86,i===0||i===-2?'window':'shelf',[0,0,0],[1,2]);
    if(i%2)a.lantern(x-1.04,3.7,-3.7,.89,0,i===-1||i===3);
  }
  a.box(0,4.74,-3.94,21,.26,.43,'wood',[0,0,0],[6,1]);
  a.panel(1.2,3.57,-3.89,3,3,'rose');a.hoop(1.2,3.57,-3.81,1.51,.065,gold);
  a.glow(1.2,3.57,-3.38,0x40ffe4,3,.59);
  for(const x of [-7.6,7.5]){
    a.box(x,1.82,-2.69,2.76,3.64,2.71,'brass');
    a.panel(x,1.74,-1.3,2.34,3.42,x<0?'portal':'lift');
    a.arch(x,2.43,-1.28,1.21,'brass');
    portal(a,x,2.43,-1.18,1.21,x<0?0x985137:0x136376);
    a.pot(x-Math.sign(x)*1.72,-1.22,.73,'daisy')
  }
  a.box(-4.88,.62,-2.31,3.62,1.21,2.08,'wood',[0,0,0],[2,1]);
  a.box(-4.88,1.29,-2.31,3.87,.18,2.28,'walnut');
  a.box(-5.27,2.11,-2.46,2.22,1.59,.64,iron);
  a.panel(-5.27,2.11,-2.12,2.2,1.57,'scope');
  bezel(a,-5.27,2.11,-2.088,2.18,1.56);
  bezel(a,-4.88,.647,-1.215,3.39,.925,0x67372b);
  for(let j=-1;j<=1;j++){
    const x=-4.88+j*1.064;
    a.box(x,.66,-1.122,.994,.734,.127,'walnut');
    a.box(x,.66,-1.04,.283,.076,.082,gold)
  }
  a.glow(-5.24,2.09,-1.95,0x36ffb2,2.28,.45);
  a.lantern(-3.47,1.38,-1.64,.76,0,true);
  a.cog(-2.32,1.82,-3.56,1.29,.31);a.cog(-1.26,.43,-3.53,.56,-.69);
  for(const [r,h,mat] of [[1.31,.12,'brass'],[1.19,.65,'slate'],[1.21,.78,'brass'],[.95,.84,iron]]){
    a.cyl(1.2,h,-2.82,r,.25,mat,r,24)
  }
  const chip=a.mesh(new T.BoxGeometry(1.56,.21,1.56),new T.MeshPhongMaterial({map:a.tex('chip'),emissive:0x00d9ff,emissiveMap:a.tex('chip')}),1.2,1.93,-2.65,true);
  a.effects.push(t=>{chip.rotation.set(.61,t*.64,.39);chip.position.y=1.88+.13*Math.sin(2.2*t)});
  a.lamp(1.2,1.86,-1.69,0x18ecff,13,5.43,.18);a.glow(1.2,1.61,-2.34,0x20ceff,3,.64);
  for(let i=0;i<2;i++)a.hoop(1.2,1.14+i*.34,-2.82,1.07+i*.19,.023,gold,PI/2+.19*i);
  for(let i=0;i<2;i++){
    const x=i?4.42:-6.42;const w=i?6.41:3.36;
    a.box(x,.57,4.72,w,1.12,1.26,'wood',[0,0,0],[3,1]);
    a.box(x,1.17,4.72,w+.08,.17,1.4,'walnut');
    a.lantern(x-.67,1.24,4.78,.99,0,true);
    for(let j=0;j<10;j++)a.box(x+1.23,1.28+j*.081,4.6,.91,.077,.58,[bronze,iron,gold][j%3],[0,a.r()*.3,0]);
    a.pot(x+(i?2.24:-1.35),4.56,1.37,'leaves',1.21);
  }
  for(const x of [-9.34,9.34]){
    for(let i=-1;i<3;i++)a.column(x,i*1.8,6.6,.24,'wood');
    const k=Math.sign(x);
    a.box(x+k*.61,2.1,.21,.67,5.5,9.5,'wood',[0,0,0],[3,3]);
    for(let j=0;j<5;j++)a.panel(x+k*.26,1.55,-3.22+j*1.82,1.74,3.1,'shelf',[0,-PI/2*k,0]);
    a.plant(x,1.49,3.65,3.01,'pine');
  }
}
function vault(a){
  decks(a,1);
  a.water(0,-2.44,0,80,80,false,true);
  a.box(0,-2.03,0,19.68,1.72,6.54,'slate',[0,0,0],[6,1]);
  for(const [l,r] of [[-10,-2],[2,10],[-2,2]])a.rail(l,r,l===-2?11.44:9.33,-1.5,true,.56);
  for(const k of [-1,1]){
    a.rail(k<0?-7.87:1.65,k<0?-1.65:7.87,6.15,-1.5,true,.53);
    a.lantern(k*6,-1.5,9.13,.86,1.57,true);
    a.cyl(k*7,.02,3.82,.71,1.31,'brass',.75,18,[PI*.5,0,0]);
    a.cyl(k*11,1,8,.51,8,'brass');
    a.cog(k*11,1.5,8,1.27,.27*k);
    a.water(k*7,-.91,4.23,1.16,3.21,true,true);
  }
  a.box(0,-.99,8.88,1.88,1.05,.9,'brass');
  a.panel(0,-.38,8.87,1.73,.86,'scope',[-1.57,0,0]);plate(a,0,0,20,6.75,'slate');
  for(const k of [-1,1]){
    plate(a,k*12.16,.37,4.6,2.27,'wood','brass',-.025,2.3);
    for(const z of [-.79,1.52]){
      a.rail(k<0?-14.61:9.86,k<0?-9.86:14.61,z,0,true);
      a.column(k*8.96,z,3.45,.15,'brass');
    }
    a.lantern(k*8.96,2.18,1.49,.92);
    for(let i=0;i<3;i++){
      for(const z of [-3.13,2.86]){
        a.box(k*4.51,.02,z+i*.052,8.97,.03,.021,gold);
        a.cyl(k*(.6+i*.18),.035,z+i*.052,.092,.04,bronze);
      }
    }
  }
  a.box(0,3,-8.1,28,12,.5,'brick',[0,0,0],[7,4],0x556675);
  for(let i=-3;i<=3;i++){
    const x=i*3.78;
    a.column(x,-6.4,9,.52,'slate',-2);
    a.arch(x+1.89,2.53,-6.41,1.84);
    a.water(x+1.89,1.2,-7.21,1.39,5.78,true,true);
    a.cyl(x,2.4,-5.67,.21,9,'brass');
    a.lantern(x,1.36,-5.29,.9);
  }
  for(const x of [-4.87,4.87]){
    a.wheel(x,1.56,-4.97,2.28,s=>Math.sign(x)*(s.pump>=2?.55:.074));
    a.lamp(x,1.88,-3.1,x>0?0xff7133:0x29ffff,12,5.54);
    a.box(x,.66,-2.7,2.22,1.29,1.21,'brass');
    a.panel(x,1.15,-2,1.52,1.24,x>0?'cell':'scope',[-.28,0,0]);
    a.rail(x-2.91,x+2.91,3.37,0,true);
    a.lantern(x,.01,3.14,.93,1.64,true);
    a.barrel(x*1.29,3.21);
  }
  for(const x of [-1.74,1.74]){
    a.column(x,-4.19,6.15,.31,'brass',-1.36);
    a.cyl(x,1.51,-3.61,.153,6,'brass');
    a.cog(x,3.31,-3.51,.78,x*.22);
  }
  const gate=a.mesh(new T.BoxGeometry(2.96,4.49,.44),new T.MeshLambertMaterial({map:a.tex('lift')}),0,1.26,-4.48,true);
  const bulb=a.gem(0,1.94,-3.3,.37,0xfe44ab);
  a.lamp(0,2.4,-2.61,0xf93a9f,9,4.31);
  a.effects.push((t,s,c,dt)=>{
    const stop=s.pump>=3?5.04:1.26;
    gate.position.y=t?T.MathUtils.damp(gate.position.y,stop,5.8,dt):stop;
    const clr=s.pump>=2?0x5fffff:0xff469b;bulb.core.material.color.setHex(clr).multiplyScalar(3);bulb.halo.material.color.setHex(clr)});
  for(const k of [-1,1])for(let i=0;i<3;i++)a.cyl(k*(7.98+.3*i),.33,2.9,.15+i*.033,1.85,'brass',.18+i*.033,10,[0,0,PI/2]);
}
function spire(a){
  a.water(0,-4.7,-16,100,80,false,true);
  decks(a);
  for(let i=-7;i<=7;i++){
    const x=i*3.42,z=-25-a.r()*4,h=4+a.r()*6;
    tower(a,x,-3,z,1.41,h,0x334677,i%3?'greenroof':'redroof');
    a.glow(x,h-3,z+1.6,0xffb848,2.22,.82)
  }
  for(const k of [-1,1]){
    a.rail(k<0?-9.65:3.17,k<0?-3.17:9.65,.11);
    a.rail(k<0?-9.65:.26,k<0?-.26:9.65,7.89);
    a.rail(k<0?-8:3.1,k<0?-3.1:8,-4.07,1.8);
    a.rail(k<0?-7.18:2,k<0?-2:7.18,-15.49,3.4);
    fence(a,k*9.62,.5,7.95);fence(a,k*7.86,-8,-4,1.8);
    for(const [x,z,Y] of [[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]]){
      a.lantern(k*x,Y,z,.96,1.59,x<3.5)
    }
    for(const [x,z,Y] of [[6.7,-8.1,1.8],[4.16,-15.74,3.4]]){
      a.column(k*x,z,2.29,.5,'slate',Y);
      a.gem(k*x,Y+3.33,z,.65);
    }
    a.box(k*7.4,1.76,.06,2.83,4.65,1.3,'brick');
    a.panel(k*7.4,1.57,.73,2.1,3.14,'lift');
    a.arch(k*7.4,2.33,.78,1.07,'brass');
    portal(a,k*7.4,2.33,.871,1.07,0x303765);
    a.lantern(k*7.36,.12,7.78,1,1.94);
    a.tree(k*8.92,8.46,4.54,'autumn',-1);
    a.column(k*8.49,-7.62,9,.51,'brass',-1.51);
    a.panel(k*8.49,5.27,-6.99,1.03,2.91,'banner');
    a.column(k*7.45,-14,13,.61,'slate',-1.84);
    a.cog(k*7.42,4.13,-13.39,1.42,k*.26);
    a.water(k*6.27,-.19,-16,1.21,7.76,true,true);
    a.lamp(k*4.16,5.23,-15.53,0x32dfff,11,6);
  }
  a.box(5.52,2.32,-7.19,2.13,1,1.12,'brass');
  a.panel(5.52,3.13,-6.84,1.57,1.19,'chip',[-.66,0,0]);
  a.floor(0,-6,3.48,3.48,'mosaic',2,2,1.822);
  a.hoop(0,3.43,-13.45,2.04,.037,gold,PI/2);
  a.lamp(0,5.36,-14.68,0x31d9ff,21,7.8);
  orrery(a,0,6.78,-16.04,2.38);
}
export const places={bay,lane,hall,model,quay,lab,pass:forest,vault,spire,arena,clock:interior,customs:interior};
