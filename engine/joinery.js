import {PI} from './materials.js';

// Inlaid timber, cast brackets, hammered brass and glazed ceramic. All pieces
// enter the existing static material batches and the same shadow / cutaway passes.
const wood=0x482832,ink=0x152938,bronze=0xa25d31,gold=0xe7ae60,ivory=0xffdf9b;
const enamel={watch:0x833e2c,custom:0x125369,pump:0x26655c,lab:0x24527a,side:0x69414a};
const roll=a=>[0,0,a],front=[PI/2,0,0];

// Twin jambs and a stepped fanlight. The centre stays clear for the door icon.
export function portal(a,x,y,z,r,glaze,base=0){
  const h=y-base;
  for(const k of [-1,1]){
    const u=x+k*r;
    a.box(u,base+h*.5,z,.211,h,.24,ink);
    a.box(u,base+h*.5,z+.111,.128,h,.082,glaze);
    a.box(u-k*.051,base+h*.5,z+.16,.026,h,.035,gold);
    for(const [level,w,height,m] of [[base+.17,.34,.34,'quaywall'],[base+.38,.29,.075,bronze],[y-.16,.25,.09,gold],[y-.05,.34,.11,'brass']]){
      a.box(u,level,z+.052,w,height,.32,m)
    }
  }
  // Cut stone voussoirs terminate at a three-piece enamel keystone.
  const n=11;
  for(let i=0;i<n;i++){
    const t=(i+.5)*PI/n,R=r+.029,c=Math.cos(t),s=Math.sin(t);
    const major=i%5===0;
    a.box(x+R*c,y+R*s,z+.122,major?.248:.166,r*.264,.173,major?'brass':glaze,roll(t));
    if(i%2===1)a.box(x+R*c,y+R*s,z+.218,.071,.071,.046,ivory,roll(t+PI*.25))
  }
  a.hoop(x,y,z+.217,r-.061,.026,gold,0,0,PI);
  a.box(x,y+r,z+.218,.194,.194,.109,ink,roll(PI*.25));
  a.box(x,y+r,z+.281,.112,.112,.051,0x6fdccc,roll(PI*.25))
}

export function storefront(a,x,y,z,w,d,style,H){
  const accent=enamel[style]||enamel.watch;
  const left=x-w*.5,right=x+w*.5,edge=w*.5;
  const street=y===0&&a.key==='quay';
  // Each sill projects past the glazing and has a pair of supporting knees.
  for(const k of [-1,1]){
    const u=x+k*(edge+1)*.49,width=edge-1.21;
    for(const j of [-1,1]){
      const v=u+j*width*.5;
      a.box(v,y+1.62,z+.247,.106,2.19,.102,accent);
      a.box(v,y+1.63,z+.309,.03,2.15,.033,gold);
      a.beam([v,y+2,z+.25],[v,y+2.54,z+.783],.054,wood);
      a.box(v,y+2.01,z+.335,.166,.155,.102,'brass');
      if(width>1)a.box(v-j*.16,y+.467,z+.436,.11,.31,.21,wood,[.5,0,0])
    }
    a.box(u,y+.613,z+.626,width+.272,.213,.14,accent);
    a.box(u,y+.725,z+.682,width+.32,.052,.072,bronze);
    a.box(u,y+2.53,z+.889,width+.55,.156,.105,accent);
    a.box(u,y+2.625,z+.915,width+.61,.062,.083,gold);
    for(let j=-2;j<=2;j++)a.box(u+j*(width+.32)*.208,y+2.478,z+.949,.089,.089,.038,j?gold:ivory,roll(PI/4));
    const post=x+k*(edge-.08);
    a.box(post,y+1.53,z+.153,.22,2.88,.216,'wood');
    for(const h of [.44,2.39,2.91])a.box(post,y+h,z+.178,.28,.109,.26,'brass');
    if(H>4){
      a.box(u,y+3.154,z+.361,width+.27,.17,.612,'wood');
      a.box(u,y+3.206,z+.682,width+.32,.079,.08,gold);
      for(const j of [-1,1])a.box(u+j*width*.417,y+3.4,z+.638,.057,.426,.061,ink);
      a.box(u,y+3.58,z+.65,width+.16,.063,.068,accent)
    }
  }
  // The upper street looks down onto the covered gallery when the upper
  // storeys are cut away. Give the exposed storey a real top and raised coping.
  if(street){
    const mid=z-d*.5;
    a.floor(x,mid,w,d,style==='custom'?'greenroof':'clay',2.7,2,3.095,0xb7b2ad);
    for(const u of [left,right])a.box(u,3.08,mid,.18,.116,d,'wood');
    for(const v of [z,z-d]){
      a.box(x,3.08,v,w,.116,.164,'wood');
      a.box(x,3.144,v,w,.02,.055,bronze)
    }
    for(let i=-2;i<=2;i++){
      const u=x+i*w*.186;
      a.box(u,3.097,mid,.07,.046,d-.16,ink);
      a.box(u,3.124,mid,.038,.021,d-.18,bronze)
    }
    a.box(x,3.104,mid,w,.035,.14,'wood');
    a.floor(x,mid,1.27,1.27,'bond',1,1,3.126);
    a.hoop(x,3.126,mid,.647,.022,gold,PI*.5)
  }
  portal(a,x,y+1.68,z+.31,1.01,accent,y);
  if(style==='side')return;
  // Distinguish the copper ridge and overhanging roof from the wall below.
  a.box(x,y+H-.21,z+.26,w+.52,.209,.353,'wood');
  a.box(x,y+H-.316,z+.371,w+.61,.062,.147,bronze);
  for(const u of [left+.26,right-.26]){
    a.box(u,y+H-.48,z+.236,.202,.42,.24,accent);
    a.box(u,y+H-.636,z+.294,.24,.081,.28,gold)
  }
}

// Brass inlay follows the instruments, leaving their animated readouts free.
export function bezel(a,x,y,z,w,h,mat=ink){
  for(const k of [-1,1]){
    a.box(x+k*w*.5,y,z,.109,h+.122,.143,mat);
    a.box(x+k*(w*.5-.055),y,z+.075,.033,h,.047,gold);
    a.box(x,y+k*h*.5,z,w+.174,.107,.135,mat);
    a.box(x,y+k*(h*.5-.055),z+.074,w,.033,.055,gold);
    for(const j of [-1,1]){
      const u=x+j*w*.5,v=y+k*h*.5;
      a.box(u,v,z+.084,.152,.152,.108,'brass',roll(PI*.25));
      a.cyl(u,v,z+.147,.045,.039,ivory,.045,8,front,false)
    }
  }
}

// Stepped finials and fluted rails for the two banks of beacon indicators.
export function pinnacle(a,x,y,z,w,h){
  const top=y+h*.5;
  for(const k of [-1,1]){
    a.box(x+k*w*.45,y,z,.093,h,.113,ink);
    a.box(x+k*w*.45,y,z+.063,.031,h,.027,gold);
    a.box(x+k*w*.4,top+.108,z-.078,.094,.381,.153,bronze);
    a.box(x+k*w*.4,top+.301,z-.078,.103,.103,.105,ivory,roll(PI/4))
  }
  for(const j of [-1,1]){
    const v=y+j*(h*.5-.078);
    a.box(x,v,z-.218,w+.122,.143,.554,'brass');
    a.box(x,v-j*.112,z,w+.018,.045,.116,gold)
  }
  a.cyl(x,top+.26,z-.24,.41,.48,'indigo',.07,8);
  a.cyl(x,top+.51,z-.24,.103,.135,gold,.062,8)
}
