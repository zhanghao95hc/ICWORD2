import {storefront,bezel} from './joinery.js';
import * as T from 'three';
import {PI,TAU} from './materials.js';
import {maps,height} from './terrain.js';
const gold=0xdca454,bronze=0x97572d,oak=0x57362d,ink=0x25333e,sea=0x176779;
const no=[0,0,0];
function post(a,x,y,z,h=.76){
  a.cyl(x,y+h*.5,z,.086,h,'wood');a.cyl(x,y+h,z,.123,.104,gold);
}
export function fence(a,x,z,z2,y=0,h=.65){
  const n=Math.ceil(Math.abs(z2-z)/1.6);
  for(let j=0;j<=n;j++)post(a,x,y,z+j*(z2-z)/n,h);
  for(const k of [.28,.91])a.beam([x,y+h*k,z],[x,y+h*k,z2],.053,oak)
}
export function decks(a,start=0){
  for(const t of maps[a.key].tiles.slice(start)){
    if(t.moving)continue;
    const {l,n,r,b,h,end,mat}=t,w=r-l,d=b-n,x=(r+l)/2,z=(b+n)/2;
    const timber=mat==='wood'||mat==='walnut',stone=mat==='moss'?'moss':a.key==='quay'?'quaywall':'brick';
    if(h===end){
      const thick=timber?.28:a.key==='spire'?h+5.65:a.key==='quay'?h+1.65:2.72;
      a.box(x,h-thick/2-.019,z,w,thick,d,timber?'wood':stone,no,[Math.ceil(w/3),Math.ceil(thick/3)]);
      a.floor(x,z,w,d,mat,mat==='indigo'?Math.ceil(w/2.6):w/(timber?3:3.6),mat==='indigo'?Math.ceil(d/2.6):d/(timber?2.8:3.6),h);
      a.box(x,h-.12,b-.01,w,.21,.14,timber?'wood':stone,no,[w/2,1]);
      if(timber)for(const side of [l+.18,r-.18]){
        a.box(side,h-.19,z,.17,.33,d+.12,'wood',no,[1,d/2.5]);
        for(let i=n+.2;i<b;i+=2.73)a.cyl(side,h-2.1,i,.128,4.2,'wood');
      }
      continue
    }
    const count=Math.ceil(Math.abs(h-end)/.158),step=d/count;
    for(let i=0;i<count;i++){
      const v=n+(i+.5)*step,y=height(t,v)+.019;
      const riser=timber?.29:y-end+.31;
      a.box(x,y-riser/2,v,w,riser,step+.002,mat,no,[Math.round(w/1.55),1]);
      a.box(x,y-.017,v+step*.5,w,.039,.037,i%4===0?gold:timber?bronze:0xbfa275);
      if(i%4===0)for(const u of [l+.19,r-.19])a.box(u,y+.008,v,.14,.011,step*.68,'brass');
    }
    for(const u of [l+.02,r-.02]){
      const count=Math.ceil(d/1.77);
      for(let i=0;i<=count;i++){
        const v=n+i*d/count;
        post(a,u,height(t,v),v,.68);
      }
      for(const k of [.12,.62])a.beam([u,h+k,n],[u,end+k,b],k>.2?.064:.092,k>.2?gold:oak);
    }
  }
}
export function facade(a,x,y,z,w,d,style,levels=2){
  const clock=style==='watch',custom=style==='custom',blue=custom||style==='lab',shop=clock||style==='lab';
  const half=w/2,H=levels*2.62+.52,roof=blue?'greenroof':'clay',mid=z-d/2;
  const tint=custom?0xfecaa1:clock?0xffdfbc:blue?0xa8ccc2:0xffe3b8;
  a.box(x,(y-1.92)*.5,mid,w+.68,y+1.95,d+.46,'quaywall',no,[2,2]);
  a.box(x,y-.27,z+.55,w+.63,.51,1.01,'quaywall',no,[3,1]);
  a.box(x,y+H*.5-.07,mid,w,H+.14,d,'lime',no,[2,2],tint);
  a.box(x,y+.33,mid,w+.15,.66,d+.15,'quaywall',no,[3,1]);
  for(let j=0;j<=levels;j++){
    const Y=y+(j?j*2.62+.4:.61);
    a.box(x,Y,mid,w+.25,.145,d+.26,'wood',no,[3,1]);
    if(j>0&&j<levels){
      a.panel(x,Y+1.3,z+.097,w-.14,2.56,'bay',no,[2,1]);
      for(const k of [-1,1])a.panel(x+k*(half+.02),Y+1.31,mid,d-.1,2.6,'bay',[0,k*PI/2,0],[2,1]);
    }
  }
  for(const k of [-1,1]){
    const sx=x+k*(half-.09);
    for(const v of [z,mid,z-d])a.box(sx+k*.07,y+H*.5,v,.19,H,.19,'wood',no,[1,3]);
    for(let j=0;j<3;j++){
      const v=z-d*(j+.5)/3;
      a.panel(sx+k*.126,y+1.6,v,1.21,1.76,style==='pump'?'cell':'window',[0,k*PI/2,0])
    }
    const u=x+k*(half+1)*.49;
    a.box(u,y+1.56,z+.14,half-1.1,2.4,.16,'wood');
    a.panel(u,y+1.6,z+.231,half-1.27,2.2,clock?'horology':'window',no,[1,1],custom?0x98c5cf:style==='lab'?0x77d5cc:style==='pump'?0xffc57d:0xffeddb);
    a.box(u,y+.57,z+.34,half-1.06,.19,.56,'wood');
    for(let j=-1;j<=1;j++)a.plant(u+j*.52,y+.75,z+.61,.74,(j===0||!shop)?'pink':'ivy',false);
    a.box(u,y+2.82,z+.4,half-.69,.14,1.06,roof,[.45,0,0],[1.8,1]);
    a.lantern(x+k*1.08,y+1.72,z+.48,.79);
    for(const v of [z+.17,z-d-.13])a.beam([sx,y+2.19,v],[sx-k*.88,y+2.99,v],.082,oak);
    if(levels>1){
      for(let i=0;i<3;i++)a.plant(u+(i-1)*.55,y+3.28,z+.34,1.15+i*.15,i===1?'pink':'ivy',false);
    }
  }
  a.panel(x,y+1.33,z+.14,2.05,2.6,style==='pump'||custom?'lift':'portal');
  a.arch(x,y+1.68,z+.19,1.01);
  if(levels>1)storefront(a,x,y,z,w,d,style,H);
  for(let j=0;j<3;j++)a.box(x,y+.03+j*.073,z+.73-j*.22,2.34-.13*j,.092,.25,'brick',no,[2,1]);
  const rise=d*.37;
  for(const k of [-1,1]){
    a.box(x,y+H+rise/2-.06,mid+k*d*.25,w+.74,.19,d*.68+.64,roof,[k*.64,0,0],[w/2.23,1.64]);
    for(const v of [-1,1])a.beam([x+k*half,y+H+rise,mid],[x+k*half,y+H-.03,mid+v*d*.5],.11,oak);
    const gable=new T.BufferGeometry();
    gable.setAttribute('position',new T.Float32BufferAttribute([0,0,k*d/2,0,0,-k*d/2,0,rise,0],3));
    gable.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));gable.computeVertexNormals();
    a.put(gable,'lime',x+k*half,y+H,mid,1,1,1,no,[1,1],tint);
  }
  a.box(x,y+H+rise,mid,w+.68,.22,.26,bronze);
  a.box(x+half*.62,y+H+rise,mid-.57,.68,1.97,.71,'quaywall');
  a.box(x+half*.62,y+H+rise+1,mid-.57,.88,.24,.88,'brick');
  if((clock||style==='lab')&&!(a.key==='quay'&&y===0)){
    const r=clock?.92:1.35,cy=y+H-.63;
    a.cyl(x,cy,z+.34,r+.09,.26,bronze,r+.09,32,[PI/2,0,0]);
    a.put(new T.CircleGeometry(r,48),clock?'dial':'rose',x,cy,z+.48);
    a.hoop(x,cy,z+.51,r,.062,gold);
    if(!clock)a.cog(x,cy,z+.54,r*1.22,.08);
  }
  if(custom||style==='pump'){
    const cy=y+H-.98;
    a.box(x,cy,z+.236,2.07,2.18,.314,'walnut');
    a.panel(x,cy,z+.413,1.91,2.08,custom?'register':'cell');
    bezel(a,x,cy,z+.43,1.95,2.09,custom?sea:oak);
    a.box(x,cy+1.162,z+.33,2.42,.166,.71,roof,[.33,0,0])
  }
  a.glow(x,y+1.1,z+.68,custom?0x5dd3ed:0xffa139,2.4,.52);
  if(shop||custom)a.lamp(x,y+1.67,z+.86,custom?0x84dce9:0xff9c32,custom?5.4:5.9,4.3);
}
function fountain(a,x,y,z){
  for(const [r,h,q,m] of [[1.34,.16,.3,'quaywall'],[1.23,.36,.16,'brick'],[.49,.69,.85,'brass'],[.86,1.13,.16,'brick']]){
    a.cyl(x,y+h,z,r,q,m,r,14)
  }
  for(const r of [1.14,.77]){
    const Y=y+(r>1?.429:1.19);
    a.hoop(x,Y,z,r,.069,gold,PI/2);
    const water=new T.MeshPhongMaterial({color:0x22685e,shininess:49,specular:0x99c6a5});
    water.customProgramCacheKey=()=> 'basin-ripples';
    const pool=a.mesh(new T.CircleGeometry(r,32),water,x,Y+.031,z);
    pool.name='basin';pool.rotation.x=-PI/2;
    for(let i=0;i<12;i++){
      const phi=TAU*i/12;
      a.box(x+Math.cos(phi)*r,Y,z+Math.sin(phi)*r,.184,.186,.089,i%3?bronze:sea,[0,-phi,0])
    }
  }
  for(let j=0;j<9;j++){
    const u=TAU*j/9;
    const q=r=>new T.Vector3(x+Math.cos(u)*r,y,z+Math.sin(u)*r);
    const curve=new T.QuadraticBezierCurve3(q(.61).setY(y+1.19),q(1.05).setY(y+1.38),q(1.06).setY(y+.44));
    a.luminous(new T.TubeGeometry(curve,7,.024,5),0,0,0,0xa1fdff,.85)
  }
  a.gem(x,y+1.79,z,.254);a.lamp(x,y+1.22,z,0x4ee9f6,4.9,3.8);
}
export function garland(a,left,right,y,z){
  const p=t=>[left+t*(right-left),y-.88*Math.sin(t*PI),z+.45*t];
  const n=Math.floor((right-left)/.55);
  for(let i=0;i<n;i++){
    const v=p(i/n),u=p((i+1)/n);
    a.beam(v,u,.017,oak);
    const [X,Y,Z]=p((i+.5)/n);
    if(i%4===0)a.lantern(X,Y-.34,Z,.43);
    else a.cyl(X,Y-.29,Z,.007,.55,[0x9c3928,0xfdd999,0x12898f][i%3],.26,3,[.23,.34,.05]);
  }
}
export function boat(a,x,z,sail=true){
  // Successive ribs narrow at the bow. Each strake follows the waterline and the sheer.
  const rib=(j,k,h)=>{
    const u=j/10,rise=.29*Math.pow(Math.abs(2*u-1),3);
    return [x-1.97+3.91*u,h+rise,z+k*(.22+.62*Math.sin(.37+u*2.78)-.21*u)*(.98+.44*(h+.6))];
  };
  for(const k of [-1,1]){
    for(let j=0;j<10;j++){
      for(let i=0;i<6;i++){
        const y=-1.31+.133*i;
        a.beam(rib(j,k,y),rib(j+1,k,y),i===5?.074:.094,[oak,0x316464,sea,0x864124,oak,0xd89e53][i])
      }
      if(j%2===0)a.beam(rib(j,k,-1.21),rib(j,k,-.54),.047,bronze);
      a.beam(rib(j,k,-1.15),rib(j,0,-1.15),.19,oak)
    }
    for(const j of [0,10])a.beam(rib(j,k,-.61),rib(j,0,-.61),.079,bronze)
  }
  for(const j of [0,10])for(let i=0;i<5;i++)a.beam(rib(j,-1,-1.25+i*.136),rib(j,1,-1.25+i*.136),.095,oak);
  for(const j of [1,3,7,9])a.beam(rib(j,-1,-.76),rib(j,1,-.76),.119,'wood');
  a.barrel(x-.71,z,.51,-1.07);
  a.box(x-1.24,-.73,z,.49,.44,.41,'brass');
  a.lantern(x+1.51,-.53,z-.14,.51);
  a.cyl(x+1.87,-.56,z,.073,.79,bronze);
  a.beam([x-1.77,-.64,z+.19],[x-1.77,-.05,z+.19],.041,bronze);
  if(sail){
    a.cyl(x,.68,z,.061,3.47,'wood',.039);
    a.beam([x-1.43,.11,z],[x+1.47,.11,z],.039,gold);
    a.panel(x-.39,2.41,z,.69,.27,'banner',[0,0,.08]);
    for(const k of [-1,1]){
      a.beam([x,2.21,z],[x+1.82*k,-.38,z],.014,oak);
      // Convex strips and sewn seams across a bellied sail.
      const p=(u,v)=>[x+k*(.066+1.29*(1-v)*u),.13+2.1*v+.067*u,z+.28*Math.sin(u*PI)*(1-v)+.06*k*u];
      for(let i=0;i<7;i++){
        const v=i/7,w=(i+1)/7,pts=[],uv=[];
        for(let j=0;j<6;j++){
          const l=j/6,r=(j+1)/6;
          for(const [u,t] of [[l,v],[r,v],[r,w],[l,v],[r,w],[l,w]]){
            pts.push(...p(u,t));uv.push(u,t);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        if(k<0)g.setIndex(Array.from({length:pts.length/3},(_,j)=>pts.length/3-1-j));
        g.computeVertexNormals();
        a.put(g,i===1||i===5?(k>0?0x21596a:0xb44726):k>0?0xffebc0:0xf1ad68,0,0,0);
        a.beam(p(0,v),p(1,v),.009,bronze)
      }
    }
  }
}
function drift(a){
  const n=52,g=new T.OctahedronGeometry(1,0),m=new T.MeshBasicMaterial(),o=new T.Object3D();
  const group=new T.InstancedMesh(g,m,n);group.frustumCulled=false;a.scene.add(group);
  const leaves=Array.from({length:n},(_,i)=>{
    group.setColorAt(i,new T.Color([0xffc75d,0xe7662d,0xfcdf9b,0xd79837][i%4]));
    return [a.r()*26-13,a.r()*25-17,a.r()*6,.58+a.r()*.64]
  });
  a.effects.push(t=>{
    for(let i=0;i<n;i++){
      const [x,z,h,v]=leaves[i],f=(t*v+h)%6;
      o.position.set(x+.83*Math.sin(t*v+i)+f*.2,6.5-f,z+.44*Math.cos(t+i));
      o.rotation.set(t*v*1.5,i+t*1.74,i+Math.cos(t*v)*1.22);o.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-f)*2.1,f*3));
      o.updateMatrix();group.setMatrixAt(i,o.matrix)
    }
    group.instanceMatrix.needsUpdate=true
  });
  a.track.push(group)
}
export function quay(a){
  a.water(0,-1.29,-6,97,86);
  decks(a);
  for(const [x,z,w,d] of [[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])
    a.floor(x,z,w,d,'cobble',w/3,d/3,.009);
  for(const k of [-1,1]){
    for(const v of [-2.54,4.54])for(let i=0;i<6;i++)a.floor(k*(2.78+i*1.65),v,1.65,.47,'mosaic',4,1,.019);
    for(const [p,q] of [[2.03,3.85],[6.1,13]])a.rail(k<0?-q:p,k<0?-p:q,4.99,0,false,.61);
    a.lantern(k*2.37,0,4.84,1,1.65,true);
    a.pot(k*3.08,4.7,.92,k<0?'pink':'daisy');
    a.lantern(k*2.4,0,-2.64,1,2.16,true);
    // Keep the globes and their halos clear of the foreground roof cut.
    a.lantern(k*2.49,2.4,-8.81,.97,1.64);
    a.pot(k*2.79,-8.4,1.02,'daisy',2.4);
    a.pot(k*8.59,-1.99,1.13,'leaves');
    a.lantern(k*9.1,.09,-4.78,.87,1.76);
    a.tree(k*13.38,-6.26,5.6,k>0?'leaves':'autumn',-.25);
    a.tree(k*13.62,-12.69,6.89,'leaves',1.45);
    a.tree(k*11.73,4.21,4.42,k<0?'leaves':'autumn');
    a.tree(k*7.21,1.23+(k<0?1.32:0),3.34,k<0?'autumn':'leaves');
    a.cyl(k*7.21,.195,1.23+(k<0?1.32:0),1.02,.38,'quaywall',1.07,12);
    for(let i=0;i<11;i++){
      const u=i*2.39,dx=Math.cos(u),dz=Math.sin(u);
      a.plant(k*7.21+dx*.81,.52,1.23+(k<0?1.32:0)+dz*.81,.76,i%3?'pink':'leaves',false);
      if(i<2||i>3)a.plant(k*(2.49+.98*i),-.12,5.21,1.14+a.r()*.75,i%4?'ivy':'daisy',false)
    }
    fence(a,k*13,-3,4.69);fence(a,k*13,-13.9,-8.1,2.4);
    a.rail(k<0?-8.9:2.29,k<0?-2.29:8.94,-8.1,2.4,true,.56)
  }
  facade(a,-5.57,0,-3,6.22,4.93,'watch');
  facade(a,5.57,0,-3,6.22,4.93,'custom');
  facade(a,-10.84,2.4,-14,5.76,4.67,'pump');
  facade(a,5.92,2.4,-14,6.8,5.61,'lab',3);
  facade(a,12.33,2.4,-15.36,5.73,4.33,'watch');
  facade(a,-14.97,-.52,-.51,4,5.4,'side',3);
  facade(a,15.62,-.72,1.11,5.09,6.71,'side',2);
  drift(a);
  a.stalls(-10.5,-.29);
  a.barrel(-9.18,-.49);a.barrel(10.94,3.25);
  a.barrel(6.88,10.04);a.barrel(6.21,10,.91);
  for(const u of [-1.9,1.9])for(const z of [5.31,7.49,10.37])post(a,u,0,z,.81);
  a.lantern(-1.84,0,10.22,.94,1.18,true);
  for(const k of [-1,1])fence(a,k*7.54,7.45,10.56,0,.45);
  for(const [x,z,m] of [[-5.61,12.61,true],[4.62,12.42,false],[10.31,8.44,true],[-9.75,10.24,false]])boat(a,x,z,m);
  garland(a,-2.78,2.78,4.73,-5.95);
  garland(a,8.11,13.42,3.81,-2.81);
  garland(a,-13.27,-8.47,4.42,-2.21);
  fountain(a,0,2.4,-11.04);
  for(const k of [-1,1])a.floor(k*5.62,-10.95,5.8,.63,'mosaic',9,1,2.418);
  a.rail(-8.06,-5.72,-13.93,2.4);a.rail(-2.22,2.47,-13.93,2.4);
  // Continue the retaining wall behind the parapet between the stairs
  // and the instrument shop. The narrow strip used to open onto the sky.
  a.box(1.76,.65,-16.14,1.76,3.46,4.31,'quaywall',no,[1,2]);
  a.floor(1.76,-16.14,1.76,4.31,'moss',1,2,2.388);
  for(let i=0;i<4;i++)a.panel(1.78,2.605,-14.46-i*.73,1.62,1.18,i%2?'ivy':'daisy',[-.61,-.13,0]);
  a.rail(-8.96,.96,-20.86,3.9);
  a.rail(-8.98,-5.78,-17.12,3.9,true,.54);a.rail(-2.21,.93,-17.12,3.9,true,.54);fence(a,-8.91,-20.95,-17,3.9);fence(a,.93,-21,-17,3.9);
  a.tree(-7.9,-20.17,4.76,'autumn',3.9);
  a.lantern(-.06,3.9,-20.77,.89,1.34,true);a.pot(-1.07,-20.45,.88,'pink',3.9);
  a.floor(-3.86,-18.88,2.88,2.88,'mosaic',2,2,3.93);
  for(let i=-5;i<6;i++){
    const x=i*3.42;
    a.column(x,-25.33,6.72,.41,'quaywall',-1.6);a.arch(x+1.71,3.27,-25.33,1.69);
    if(i%3===0)a.water(x+1.71,1.34,-25.85,1.19,5.54,true);
  }
  a.rail(-18,18,-25.33,5.09);a.box(0,4.99,-25.33,37,.31,1.42,'brick',no,[11,1]);
  for(let i=-6;i<=6;i++){
    const x=i*3.46,z=-31-a.r()*6,H=5+a.r()*8;
    a.box(x,H/2-2,z,3.63,H,4,'bay',no,[1,4],0xffd2b5,false);
    a.cyl(x,H-.6,z,2.94,3.22,i%2?'greenroof':'clay',.26,4,[0,PI*.25,0],false)
  }
}
export function forest(a){
  a.water(0,-2.34,-6,83,72);
  decks(a);
  for(let i=-8;i<=8;i++){
    const x=i*2.12,z=-20.33-a.r()*3,H=7.3+a.r()*6;
    a.box(x,H/2-3,z,2.78,H,4.38,'moss',no,[1,3],0x85b886,false);
    a.tree(x,z,H*.62,'leaves',H-3);
    if(i%3===0)a.water(x,H/2-3,z+2.23,1.57,H,true);
    a.plant(x,H-3,z+2.25,2.67,'ivy')
  }
  for(const k of [-1,1]){
    a.rail(k<0?-11.98:5.14,k<0?-5.14:11.98,7.93,0,true,.6);
    a.rail(k<0?-12:4.1,k<0?-11.01:6.55,-6,2.1,true,.52);
    a.rail(k<0?-7.29:10.11,k<0?-4.1:12,-6,2.1,true,.52);
    if(k===1){fence(a,11.91,-1.95,2.55);fence(a,11.91,4.91,7.8)}
    else fence(a,k*11.91,-1.95,7.8);
    fence(a,k*5.12,-1.91,4.47);
    a.tree(k*11.21,k>0?7.65:6.57,k>0?2.41:4.86,k>0?'autumn':'pine');
    a.tree(k*11.62,-1.47,5.29,k<0?'autumn':'leaves');
    a.tree(k*11.84,-10.44,6.39,k<0?'leaves':'autumn',2.1);
    a.tree(k*3.29,-15.6,4.91,'leaves',3.55);
    a.rail(k<0?-4:1.64,k<0?-1.64:4,-9.5,2.1,true,.58);
    a.lantern(k*4.07,2.1,-6.42,.85,1.61,true);
    a.lantern(k*4.83,0,7.08,.9,1.7,true);
    a.wheel(k*4.79,.39,-3.31,1.84,.26*k);
    a.water(k*4.59,.08,-5.74,1.81,4.97,true);
    a.water(k*5.32,1.22,-12.65,1.68,7.82,true);
    a.box(k*5.42,1.24,-13.71,3.21,7.62,2.03,'moss',no,[1,3]);
    a.tree(k*5.42,-13.71,4.44,'autumn',5.03);
    for(let i=0;i<12;i++){
      const x=k*(5.28+i*.57);
      a.plant(x,.18,8.08,.82+a.r()*.87,i%3?'leaves':'fungi',false);
      a.plant(x,2.11,-5.88,.97+a.r()*.67,i%4?'ivy':'pink',false);
      if(k<0||i<6||i>8)a.plant(k*12.14,.48,-1.81+i*.77,1.39,i%3?'grass':'fungi')
    }
    for(let i=0;i<5;i++){
      const x=k*((k===1&&i>=3?22.85:13.36)+a.r()*2),z=-10+i*4.5;
      a.tree(x,z,5+a.r()*4,i%2?'leaves':'pine',-1);
      a.cyl(x,-2,z,1.94,3.24,'moss',1.25,9);
      a.cyl(x+.86,-2.06,z+.67,1.26,1.95,'moss',.72,7)
    }
    a.column(k*1.93,-15.19,3.13,.31,'moss',3.55)
  }
  for(const k of [-1,1]){
    a.box(k*8,-1.87,-8.51,7.94,3.37,4.89,'moss',no,[2,1]);
    a.box(k*9,-1.97,-3.99,3.24,3.76,4.01,'moss');
    a.column(k*3.79,-7.87,4.96,.42,'moss',-3);
    a.column(k*3.79,6.16,2.77,.36,'moss',-3);
    a.beam([k*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,oak);
    a.beam([k*3.79,-1.95,6.16],[0,-.19,6.16],.12,oak);
    a.beam([k*4.86,-.21,-3.31],[k*4.86,-.21,-6.09],.21,bronze);
    a.column(k*4.81,-3.32,2.91,.24,'moss',-3.1);
    for(let j=0;j<8;j++){
      a.plant(k*4.91,.06,1.76+j*.37,.68,j%2?'grass':'ivy',false);
      a.plant(k*(4.27+j*.38),2.21,-5.81,.89,j%3?'ivy':'daisy',false)
    }
  }
  a.box(0,-.95,-14.25,7.14,5.83,3.48,'moss',no,[2,2]);
  drift(a);
  for(const k of [-1,1]){
    for(let i=0;i<6;i++){
      const x=k*(4.84+i*.96),z=-10.91+.13*Math.sin(i);
      a.plant(x,2.46,z,1.13+a.r()*.32,i%2?'pine':'grass');
      a.plant(x,2.38,z+.36,.69,i%2?'daisy':'fungi',false);
      a.plant(k*(5.53+i*.75),.27,7.84,.93,i%3?'pink':'grass',false);
      a.plant(k*(1.64+i*.36),3.81,-15.72,1.08,i%3?'ivy':'pink',false)
    }
    for(let j=0;j<9;j++){
      const u=PI*j/8;
      a.cyl(k*(4.61+1.22*Math.cos(u)),-2.21,-5.72+1.51*Math.sin(u),.37+a.r()*.32,.48+a.r()*.51,'moss',.26+a.r()*.18,7);
    }
    for(let j=0;j<4;j++){
      const mist=a.glow(k*(4.63+.85*Math.cos(j*2.4)),-1.91,-5.49+.66*Math.sin(j*2.4),0xbbfffd,3.47,.31);
      a.effects.push(t=>{mist.position.y=-1.88+.29*Math.sin(1.8*t+j);mist.material.opacity=.21+.13*Math.cos(t*1.87+j)})
    }
  }
  a.arch(0,6.57,-15.19,1.92,'moss');
  for(let j=-4;j<5;j++)a.plant(j*.42,6.54+Math.sqrt(3.6-j*j*.175),-14.92,1.33+a.r(),'ivy',false);
  a.rail(-5,-1.85,4.58,0,true,.57);a.rail(1.85,5,4.58,0,true,.57);a.rail(-5,5,7.14,0,true,.52);a.rail(-4,4,-6.51,2.1,true,.53);
  for(const [i,[x,z,y]] of [[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){
    a.column(x,z,1.13,.29,'brick',y);const gem=a.gem(x,y+1.94,z,.344);
    const light=a.lamp(x,y+1.52,z+.17,0x3dfaff,5,3);
    a.effects.push((t,s)=>{
      const color=s.relay.includes(i)?0xffaf23:0x4cefff;
      gem.core.material.color.setHex(color).multiplyScalar(2.55);gem.halo.material.color.setHex(color);light.color.setHex(color)
    });
    a.hoop(x,y+.03,z,.63,.031,gold,PI/2)
  }
  for(const k of [-1,1]){
    a.column(11.07*k,2.32,3.73,.41,'moss');
    a.panel(11.07*k,2.74,2.79,.87,1.46,'banner');
    a.lantern(11.07*k,1.13,2.93,.7)
  }
}
export function interior(a){
  const clock=a.key==='clock';
  a.scene.background.setHex(0x16121b);decks(a);
  a.box(0,-1.52,-1.54,11.99,2.94,8.99,'wood',no,[5,1]);
  a.box(0,-1.95,6.51,8,1.99,3.01,'quaywall',no,[3,1]);
  for(const k of [-1,1]){
    a.box(k*3.91,-1.12,3.96,4.53,2.1,1.87,'walnut',no,[2,1]);
    a.panel(k*3.91,-.47,4.91,4.41,1.05,'shelf',no,[3,1]);
    a.box(k*3.91,-.05,3.99,4.49,.11,1.89,'wood',no,[2,1]);
    for(let j=0;j<4;j++)a.box(k*2.87,.065+.14*j,3.99,1.12,.135,.87,[oak,gold,ink,bronze][j],[0,.16*j,0]);
    a.pot(k*4.79,4.08,1.16,'leaves')
  }
  a.box(0,2.25,-6.1,13,6.92,.41,'lime',no,[3,2],clock?0x94573d:0x748d87);
  a.box(0,4.76,-5.73,12.68,.28,.57,'wood',no,[4,1]);
  for(let i=-2;i<=2;i++){
    const x=i*2.35;
    a.panel(x,2.42,-5.81,2.31,4.52,Math.abs(i)===1?'window':clock?'horology':'register',no,[1,2]);
    a.column(x-1.14,-5.68,5,.128,'wood');
    bezel(a,x,2.699,-5.718,2.15,3.48,clock?oak:sea);
    a.box(x,2.436,-5.692,2.14,.11,.139,'wood');
    a.box(x,.44,-5.29,2.33,.89,1.14,'walnut');
    if(i%2)a.lantern(x,1.18,-4.97,.91,0,true);
  }
  a.put(new T.CircleGeometry(1.65,40),clock?'chrono':'die',0,3.39,-5.44);
  a.hoop(0,3.39,-5.39,1.68,.11,gold);
  a.glow(0,3.39,-5.3,0xffb639,4,.42);
  if(!clock)a.floor(0,.89,3.16,4.19,'indigo',1,2,.021);
  a.floor(0,6.56,3.61,2.4,'rug',1,1,-.882);
  for(const k of [-1,1]){
    a.box(k*6.27,2.08,-1.57,.58,5.33,9.45,'wood',no,[3,2]);
    for(let i=0;i<4;i++)a.panel(k*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?(clock?'horology':'register'):'bay',[0,-k*PI/2,0]);
    a.column(k*5.83,2.64,4.77,.27,'wood');
    a.lantern(k*1.82,.06,2.94,1,1.37,true);
    a.rail(k<0?-6:1.71,k<0?-1.71:6,3,0,true,.61);
    a.pot(k*5.21,2.22,1.42,'leaves');a.pot(k*4.5,2.38,.91,'pink');
    a.box(k*4.08,.57,k<0?-1.61:-2.4,3.24,1.16,1.37,'wood');
    a.box(k*4.08,1.21,k<0?-1.61:-2.4,3.49,.17,1.5,'walnut');
    a.lantern(k*5.34,1.29,k<0?-1.84:-2.56,.77);
    a.rail(k<0?-4:1.31,k<0?-1.31:4,7.87,-.9,true,.77);
    fence(a,k*3.91,5,7.94,-.9);
    a.pot(k*3.05,5.58,.92,clock?'pink':'leaves',-.9);
    if(clock)a.cog(k*2.09,1.71,-4.84,.91,k*.37);
    else a.panel(k*3.74,3.55,-5.28,1.11,2.36,'banner')
  }
  a.box(-3.72,1.42,-1.61,1.56,.16,.94,bronze,[.21,0,0]);
  a.panel(-3.72,1.52,-1.61,1.47,.87,'chip',[-1.35,0,0]);
  a.glow(-3.76,1.56,-1.46,0x46ffee,1.76,.77);
  a.lamp(-3.77,2.05,-1.41,0x26dbff,4.9,3.7);
  for(let i=0;i<6;i++)a.box(4.42,1.327+i*.128,-2.38,.92,.119,.57,[bronze,ink,gold,sea][i%4],[0,a.r()*.6,0]);
  if(clock){
    a.cog(3.36,1.95,-2.39,.65,.54);
    a.cog(4.12,2.53,-2.44,.36,-.91);
  }else{
    a.cyl(3.31,1.83,-2.46,.47,.86,'brass',.38);
    a.gem(3.31,2.61,-2.46,.28);
  }
}
