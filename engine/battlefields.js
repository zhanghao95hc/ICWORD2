import * as T from 'three';
import {PI,TAU} from './materials.js';
import {tower,orrery} from './props.js';
import {facade,garland,boat} from './district.js';
import {spray,confetti} from './air.js';
import {observatory} from './observatory.js';
const gold=0xe4ad59,bronze=0x9d562d,iron=0x25313f,hemp=0xd4aa6a,oak=0x643520;
const none=[0,0,0],side=[0,0,PI/2],front=[PI/2,0,0],{sin,cos}=Math;
// The encounter, not the most recently visited map, selects the world. This also
// keeps retry, offline movies and the victory screen on the exact same set.
export const fields={
  jelly:{map:'quay',build:harbour,mirror:true,fog:0xe6a570,far:56,sky:0xffe7cc,base:0x89b7cb,sun:0xffc17d,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},
  ray:{map:'vault',build:pump,mirror:true,fog:0x0c2532,far:39,sky:0x7cbeef,base:0x9188b6,sun:0x70cdf4,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},
  bug:{map:'pass',build:ravine,mirror:true,fog:0xa1ccc1,far:42,sky:0xc9edfe,base:0xa4b481,sun:0xffedb5,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},
  dragon:{map:'spire',build:summit,fog:0x131c4a,far:50,sky:0xa9c2ff,base:0x9c80ac,sun:0xaabbff,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}
};
export function arena(a){
  const f=a.battlefield;
  a.scene.fog=new T.Fog(f.fog,20.5,f.far);
  a.scene.background.setHex(f.fog);
  const fill=a.scene.children.find(obj=>obj.isHemisphereLight);
  fill.color.setHex(f.sky);fill.groundColor.setHex(f.base);
  a.clock={value:0};a.energy={value:0};a.crystals=[];
  a.effects.push(t=>a.clock.value=t);
  f.build(a);
  a.bossLamp=a.lamp(-3.81,2.98,1.89,0x3de5fa,5,6);
  a.battleLight=a.lamp(3.3,2.55,1,0xffad45,9,5);
  a.hit=a.lamp(0,1.56,1.5,0x87ffff,0,5.88);
}
// Warm haze low over the bay or a band of polar light behind the lighthouse.
function sky(a,night){
  const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:a.clock,power:a.energy},
    vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 ray;uniform float t,power;
      float hash(vec2 p){return fract(sin(dot(p,vec2(141.47,369.21)))*43214.73);}
      float grain(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);vec2 p=d.xy;
        ${night?`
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
      }`});
  const dome=a.mesh(new T.SphereGeometry(69,48,24),mat,0,4.7,16);
  dome.renderOrder=-10;dome.name=night?'aurora':'evening';
}
function cable(a,start,end,drop,r=.028,mat=hemp){
  let last=start;
  for(let i=1;i<=12;i++){
    const t=i/12,p=start.map((v,j)=>v+(end[j]-v)*t-(j===1?drop*4*t*(1-t):0));
    a.beam(last,p,r,mat);last=p
  }
}
function bollard(a,x,z,h){
  a.cyl(x,h*.5-.47,z,.17,h+.94,'wood',.158,10);
  a.cyl(x,h+.033,z,.184,.089,bronze,.18,10);
  for(const dy of [.12,.184,.248,.312])a.hoop(x,h-dy,z,.172,.036,hemp,PI/2);
}
function harbour(a){
  sky(a,false);
  a.water(0,-1.04,-24,114,92);
  // A band of low, overlapping silhouettes leaves a channel open toward the beacon.
  for(let i=0;i<21;i++){
    const x=(i-10)*2.61,z=-27-a.r()*4.88;
    if(Math.abs(x-2.3)<5)continue;
    const h=1.44+2.74*a.r();
    a.cyl(x,-1.82,z,4.06,h,0x69382e,.02,9,none,false)
  }
  // Planks of unequal length, tie beams and damp seams across the landing.
  a.box(0,-.37,1.48,23,.51,7.61,'wood',none,[6,2]);
  for(let j=0;j<16;j++){
    const z=-2.18+.481*j;
    let x=-11.5;
    while(x<11.49){
      const w=Math.min(3.34+a.r()*3.99,11.5-x);
      a.box(x+w*.5,-.091-a.r()*.007,z,w-.018,.18,.467,'wood',none,[w/2.94,.216],[0xf2cb9d,0xdcb480,0xffdcc3,0xc7a582][j%4],false);
      for(const end of [x+.129,x+w-.13])if(w>.45)for(const dz of [-.132,.132])a.cyl(end,.002,z+dz,.022,.008,iron,.025,6,none,false);
      x+=w
    }
  }
  a.box(0,.018,-2.41,22.94,.203,.156,'walnut',none,[7,1]);
  for(let i=-3;i<=3;i++){
    const x=i*3.15+.5;
    bollard(a,x,-2.25,.85);
    if(i<3)cable(a,[x,.641,-2.25],[x+3.15,.641,-2.25],.396,.039);
    if(i===-2||i===2)a.lantern(x,.909,-2.25,.76)
  }
  for(const k of [-1,1]){
    a.barrel(k*7.69,-1.38,1.28);a.barrel(k*8.57,-.93,.93);
    a.box(k*8.73,.526,-1.86,1.1,1.07,.89,'walnut');
    a.pot(k*7.095,-1.38,.6,'pink');
    a.cyl(k*8.21,2.96,-2.1,.128,6.12,'wood',.097,9);
    a.panel(k*8.19,3.55,-1.91,.72,2.41,'banner');
    cable(a,[k*8.21,5.77,-2.1],[k*6.86,.19,-2.31],.24);
    garland(a,k<0?-8.16:.1,k<0?.1:8.16,5.35,-3.1);
    bollard(a,k*6.11,4.3,1.09);
    a.barrel(k*6.55,4.28,1.33);a.lantern(k*6.11,1.14,4.3,1.08);
    for(let j=0;j<5;j++)a.hoop(7.31*k,.054+.061*j,1.26,.511-.029*j,.039,hemp,PI/2);
    a.box(k*12.1,-.68,-12.5,10.1,1.28,4.1,'quaywall',none,[4,2]);
    for(let i=0;i<2;i++)facade(a,k*(9.76+5.46*i),-.05,-11-i*1.48,5.31,3.45,i?'custom':k<0?'watch':'house',1);
    a.rail(k<0?-16:7.2,k<0?-7.2:16,-10.51,0,true,.56);
    a.lantern(k*7.17,-.03,-10.38,1,1.33);
    for(let j=0;j<4;j++){
      const x=k*(6+j*3.95),z=-21-j*1.68;
      tower(a,x,-1.58,z,1.73,2.7+a.r()*3.01,0xc78160,j%2?'greenroof':'clay')
    }
  }
  boat(a,-3.22,-8.36);boat(a,4.72,-9.41);boat(a,10.54,-19.2,false);
  const x=-2.12,z=-17.59;
  a.cyl(x,-1.23,z,3.56,1.42,'quaywall',2.44,10);
  tower(a,x,-.94,z,.72,4.67,0xf8dfb8,'clay');
  a.cyl(x,3.029,z,.751,.97,0x6f3327);
  for(let i=0;i<9;i++){
    const phi=TAU*i/9;
    a.panel(x+.76*sin(phi),3.035,z+.76*cos(phi),.423,.69,'window',[0,phi,0])
  }
  for(const h of [.59,1.85,3.45])a.cyl(x,h,z,.739,.27,0x932b25);
  a.cyl(x,2.43,z,1.112,.156,'wood');
  a.glow(x,2.97,z+.91,0xffbc4b,3.44,1.8);
  const bulb=a.luminous(new T.SphereGeometry(.128),x,3.105,z+.85,0xffd75d,3.8);
  a.effects.push(t=>bulb.material.color.setHex(0xffc145).multiplyScalar(1.46+5*Math.max(0,cos(t*1.7))**9));
  a.glow(4.37,3.93,-25,0xffb662,9.54,.96);
  a.glow(4.38,3.92,-25,0xffe1a7,3.38,1.86);
  a.lamp(1.7,3.7,-2.5,0xff8434,14,8);
  a.lamp(-6.24,2,-.33,0xffac5a,6,4.1);
}
// Pressure pipes with slip joints, flanges and a moving current gauge.
function pump(a){
  a.water(0,-1.09,-7.2,47,42,false,true);
  a.box(0,-.397,.91,22.5,.7,6.94,'brass',none,[6,2]);
  for(let i=-5;i<=5;i++){
    const x=i*2.04;
    a.box(x,-.074,.94,2.012,.148,6.86,'slate',none,[.76,2.47],0x859099);
    for(const z of [-2.35,4.16]){
      a.box(x,.014,z,2.03,.036,.23,'brass');
      for(const dx of [-.868,.868])a.cyl(x+dx,.046,z,.056,.034,bronze,.058,6);
    }
    for(let j=0;j<5;j++)a.box(x,.012,-1.79+j*.129,1.23,.028,.081,iron);
  }
  for(const z of [-.99,2.3]){
    for(const dz of [-.115,.115])a.box(0,.018,z+dz,22.45,.042,.054,bronze);
    for(let i=-8;i<=8;i++){
      const p=a.luminous(new T.BoxGeometry(1.21,.028,.055),1.32*i,.03,z,0x06cbde);
      a.effects.push(t=>p.material.color.setHex(0x22dfea).multiplyScalar(.23+1.62*Math.max(0,cos(t*3.46-i*.51*Math.sign(z)))**7+a.energy.value*.55))
    }
  }
  a.box(0,2.44,-10,30,13,1.06,'brick',none,[6,4],0x32414f);
  for(const k of [-1,1]){
    const x=k*5.54;
    a.arch(x,1.91,-8.13,3.14,'slate');
    a.water(x,1.16,-8.63,4.52,5.55,true,true);
    for(const dx of [-2.98,2.98])a.column(x+dx,-8.18,11,.46,'slate',-3);
    a.wheel(x,1.38,-6.81,2.674,.362*k);
    a.cog(x,1.38,-6.47,1.04,-.558*k,0x835541);
    a.hoop(x,1.38,-6.21,.42,.064,gold);
    a.glow(x,1.38,-6.03,0x16eeff,2.4,.79);
    spray(a,x,-1.012,-5.93,4.12,113);
    for(let i=0;i<3;i++){
      const X=k*(8.03+.74*i),z=-3.9+i*.8;
      a.cyl(X,2,z,.291,10,'brass');
      for(const h of [-.27,.47,2.98,3.36,5.37])a.cyl(X,h,z,.387,.165,iron);
      if(k===1)a.cyl(0,4.49+i*.436,-7.62,.158,23,'brass',.158,12,side);
    }
    const stem=k*1.89;
    a.cyl(stem,1.6,-6.53,.297,8.62,'brass');
    for(let i=-1;i<=4;i++)a.cyl(stem,i+.27,-6.53,.377,.121,iron);
    a.lantern(stem,2.67,-6.113,.82);
    cable(a,[k*10.21,5.79,-4.23],[k*.49,4.46,-6.13],1.32,.068,iron);
    cable(a,[k*10.3,6.55,-4.22],[k*.48,4.81,-6.12],1.11,.034,bronze);
    a.rail(k<0?-11:6.37,k<0?-6.37:11,-2.24,0,true,.89);
    a.lamp(k*5.2,2.05,-4.71,k<0?0x328bff:0xff6827,17,6.2);
    a.lantern(k*7.86,.02,-1.3,1.09,1.92,true);
    for(const h of [.62,1.05]){
      a.cyl(k*7.85,h,3.21,.165,4.24,'brass',.165,14,side);
      for(let j=0;j<3;j++)a.cyl(k*(6.11+j*1.21),h,3.21,.219,.102,iron,.224,12,side);
    }
  }
  a.box(0,1.18,-7.23,3.71,6.48,1.21,'walnut',none,[3,1]);
  a.panel(0,1.095,-6.59,3.47,4.51,'lift');
  a.cyl(0,2.21,-6.27,1.31,.39,iron,1.31,36,front);
  a.put(new T.CircleGeometry(1.145,56),'dial',0,2.21,-6.054);
  a.hoop(0,2.21,-6.017,1.134,.064,bronze);
  const arm=a.luminous(new T.BoxGeometry(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,0xff632b,2.42);
  a.effects.push(t=>arm.rotation.z=.69*sin(t*1.81)-a.energy.value*.64);
  a.lamp(0,2.89,-4.47,0xff762e,7.33,4.5);
  a.lamp(0,.39,-1.35,0x12aada,3.3,3.14)
}
function ravine(a){
  a.water(0,-1.25,-14,64,57);
  // Several tiers of rock behind the broken parapet, open below the centre falls.
  for(let i=-8;i<=8;i++){
    const x=i*2.38,z=-16-a.r()*3.4,h=5.43+3.27*a.r();
    a.box(x,h/2-2.71,z,2.89,h,3.82,'moss',none,[1.4,3],0x97c1a4,false);
    a.tree(x,z,h*.78,i%4?'pine':'autumn',h-2.71);
    if(Math.abs(i)<2||i===4||i===-4)a.water(x,h*.5-2.75,z+1.97,2.34,h,true,true);
    a.plant(x,h-2.79,z+1.92,2.26,'ivy',false);
  }
  for(let j=-2;j<=2;j++){
    const x=j*5.6;
    a.column(x-2.8,-11,5.43,.54,'moss',-2.16);
    a.arch(x,1.19,-11,2.79,'moss');
    a.box(x,3.99,-11,5.61,.66,1.21,'moss',none,[3,1]);
    a.rail(x-2.8,x+2.8,-10.58,4.32,true,.42);
    for(let i=0;i<7;i++)a.plant(x-2.62+i*.84,3.72+a.r()*.45,-10.29,1.05+a.r(),i%3?'ivy':'leaves',false);
  }
  a.box(0,-.74,1.16,21,1.38,6.42,'moss',none,[7.7,2.4]);
  a.floor(0,1.16,20.98,6.41,'moss',5.4,2,-.008,0xd5d6a2);
  for(let j=0;j<14;j++){
    const x=(j-6.5)*1.5;
    a.box(x,.056,-1.768,1.462,.207,.455,'cobble');
    if(j%3!==0)a.plant(x,.188,-1.74,.61+a.r()*.42,'grass',false);
    if(j%4===0)a.plant(x-.27,.187,-1.48,.62,'daisy',false)
  }
  for(const k of [-1,1]){
    for(let i=0;i<4;i++){
      const x=k*(3.82+i*2.01),z=-7.5+a.r()*1.7,h=a.r()*2.17+1.93;
      a.box(x,h*.5-1.75,z,2.48,h,3.4,'moss');
      a.tree(x,z,4.54+a.r()*1.93,i===1&&k<0||i===2?'autumn':'leaves',h-1.76);
      for(let j=0;j<4;j++)a.plant(x-.93+j*.57,h-1.68,z+1.71,.87+a.r()*.91,'ivy',false);
    }
    for(let j=0;j<2;j++){
      const x=k*(1.85+j*1.17),y=1.98-j*.54,z=-7.54-j*.71;
      a.box(x,y*.5-1.01,z-.51,1.44,y+2.12,1.11,'moss');
      a.water(x,y*.5-.67,z+.096,1.24,y+1.34,true,true);
      spray(a,x,-1.17,z+.24,1.46,102);
      a.glow(x,-.73,z+.29,0x8af9fb,3.58,.63)
    }
    a.tree(k*8.47,-1.23,5.85,k<0?'autumn':'leaves',0);
    a.rail(k<0?-8.3:5.42,k<0?-5.42:8.3,-1.67,.08,true,.69);
    a.column(k*7.17,-1.47,2.32,.264,'moss');
    a.lantern(k*7.17,2.33,-1.47,.87);
    for(let j=0;j<14;j++){
      const x=(4.25+a.r()*4.16)*k,z=2.96+a.r()*.82;
      a.plant(x,.28,z,.63+a.r()*.746,j%4===1?'daisy':j%3?'grass':'ivy',false)
    }
    a.tree(k*8.91,3.74,5.44,k>0?'autumn':'leaves',-.87);
    for(let n=0;n<6;n++)a.plant(k*(6.77+.3*sin(n)),.88+n*.27,4.02,.83+a.r(),n%3?'leaves':'pink',false);
    confetti(a,4.71*k,.81,83,[0xffed77,0xff8141,0xffc348,0xb34117]);
    a.lamp(k*4.2,1.2,-2.43,0x7cdb71,4.9,5.81)
  }
  for(const k of [-1,1]){
    for(let j=0;j<5;j++){
      const x=k*(1.47+.28*j),z=-7.27-j*.14;
      a.plant(x,1.88-.118*j,z,.55+a.r()*.71,'ivy',false);
      a.plant(k*(3.29+a.r()*1.47),.26+a.r()*1.6,-4.86,1.24+j*.23,'leaves');
    }
  }
  a.wheel(-6.83,.223,-5.68,1.412,.267);
  for(const k of [-1,1]){
    const mist=a.glow(1.27*k,-.54,-6.54,0x9deefa,4.27,.76);
    a.effects.push(t=>{mist.position.y=-.5+.116*sin(1.87*t+k);mist.scale.x=6.32+.49*sin(t+1.25*k)});
    for(let j=0;j<14;j++){
      const X=k*(1.71+j*.287),Y=.184+a.r()*.14;
      a.plant(X,Y,-1.9,.56+.51*a.r(),j%4?'grass':'daisy',false)
    }
  }
  a.lamp(.31,3.4,-5.13,0x91fdf2,17.1,7.4);
  const count=49,g=new T.OctahedronGeometry(1,0),mat=new T.MeshLambertMaterial();
  const leaves=new T.InstancedMesh(g,mat,count),temp=new T.Object3D();
  leaves.frustumCulled=false;a.scene.add(leaves);
  const seeds=Array.from({length:count},(_,i)=>{
    leaves.setColorAt(i,new T.Color([0xffb112,0xf2541d,0xfbe25f,0x9fba21][i%4]));
    return [a.r(),a.r(),a.r(),a.r()]
  });
  a.effects.push(t=>{
    for(const [i,[p,q,r,w]] of seeds.entries()){
      const u=(p+t*(.099+.062*q))%1;
      // Keep the falling leaves behind the combat line, including the
      // airborne escort. Foreground gusts stay beyond the outside rails.
      const x=q*24-12+u*3.4+.61*sin(t*1.5+i);
      const span=3.62+7.38*T.MathUtils.smoothstep(Math.abs(x),7.6,9.75);
      temp.position.set(x,6.45-7.17*u,r*span-7.02+sin(t+i)*.35);
      temp.rotation.set(t*3+i*.47,1.46*i+t*.96,sin(i+t*2.53));
      temp.scale.set(.087,.013,.048).multiplyScalar(.63+.7*w);temp.updateMatrix();
      leaves.setMatrixAt(i,temp.matrix)
    }
    leaves.instanceMatrix.needsUpdate=true;
  })
}
function summit(a){
  sky(a,true);
  a.cyl(0,-.83,0,9.76,1.6,'slate',9.76,56);
  const stage=a.mesh(new T.CircleGeometry(9.69,64),new T.MeshPhongMaterial({map:a.tex('slate'),color:0x899ac3,shininess:29,specular:0xc99562}),0,0,0);
  stage.material.map.repeat.set(4,4);stage.rotation.x=-PI/2;stage.receiveShadow=true;
  observatory(a,stage);
  for(let i=-9;i<=9;i++){
    const x=i*2.31,z=-21-a.r()*6,h=6+a.r()*4.14;
    tower(a,x,-8,z,.92+.63*a.r(),h,0x414e78,i%3?'greenroof':'redroof');
    a.glow(x,h-8.91,z+1.42,0xffbd59,2.07,.89)
  }
  for(const k of [-1,1]){
    a.column(k*8.77,-5.66,13,.538,'slate',-4.36);
    a.panel(k*8.75,3.71,-5.03,1.09,3.72,'banner');
    a.cog(k*8.76,2.13,-4.85,1.3,.19*k);
    for(let j=0;j<3;j++){
      const x=k*(3.74+j*1.59),z=-8.23+j*1.18,h=.91+.52*j;
      a.column(x,z,h,.171,'brass');
      a.crystals.push(a.gem(x,h+.66,z,.226+j*.027,0x8fffff))
    }
    a.column(k*6.34,4.31,1.65,.284,'slate');
    a.lantern(k*6.34,1.67,4.31,1.02);
    a.lamp(k*6.12,.86,-4.15,0x225fff,9,6.8)
  }
  orrery(a,0,2.74,-11.37,2.57);
  for(let i=0;i<3;i++){
    const ring=a.luminous(new T.TorusGeometry(3.81+i*.59,.018,6,112,5.45),0,2.74,-11.38,i===1?0x47ecfc:0xffb460,1.99);
    a.effects.push(t=>ring.rotation.set(.38+i*.81,1.09*i-.42,t*(i===1?.27:-.16),'ZYX'));
  }
  for(const k of [-1,1]){
    for(let j=0;j<6;j++){
      const pt=i=>[k*(3.24+i*1.33),3.77+.76*sin(i*2.58+k),-13.98-i*.32];
      const pin=pt(j);
      a.glow(...pin,0xffdf8a,.71,1.26);
      if(j)a.beam(pt(j-1),pin,.021,0xdeb97c)
    }
  }
  a.lamp(0,2.76,-7.86,0x33ceff,16,7.9)
}

// Surface response is evaluated in world space. The shadow map still controls the main key.
export function finishArena(a){
  for(const o of a.scene.children){
    if(!['wood','moss','slate','quaywall','cobble','walnut','brass'].includes(o.name))continue;
    const mat=o.material;
    mat.customProgramCacheKey=()=>a.pic+'-etched-'+o.name;
    mat.onBeforeCompile=shader=>{
      shader.uniforms.t=a.clock;
      shader.vertexShader='varying vec3 wp;\n'+shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\nwp=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='varying vec3 wp; uniform float t;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float grain=dot(diffuseColor.rgb,vec3(.25,.6,.15));
        float groove=clamp(2.5*dFdx(grain)-3.*dFdy(grain),-.26,.26);
        vec2 p=wp.xz-wp.y*vec2(.7645,-.413);
        outgoingLight*=1.+groove*.64;
        ${a.pic==='bug'?`
          float s=.39*sin(p.y*5.9+t*.72)+.24*sin(p.x*3.75-p.y*3.6);
          float grainShade=sin(p.y*7.8+2.1*s)*cos(p.x*6.4-3.4*s);
          float shade=smoothstep(-.35,.73,cos(p.x*1.39-.91*p.y)+s+.49*grainShade);
          outgoingLight*=mix(vec3(.53,.72,.78),vec3(1.27,1.17,.86),shade);
        `:a.pic==='jelly'?`
          float glitter=sin(p.y*23.+1.1*cos(p.x*4.6+t)+t)*.16;
          float ray=pow(max(0.,cos(p.x*.632+.15*p.y+glitter-.83)),7.);
          outgoingLight=outgoingLight*vec3(.81,.74,.84)+vec3(.123,.054,.012)*ray;
        `:`
          float wet=pow(max(.0,cos(3.82*p.x+1.83*sin(p.y*3.61+t*.86)+.53*t)),4.);
          outgoingLight=outgoingLight*.88+vec3(.006,.027,.053)*wet;
        `}
        #include <opaque_fragment>`)
    }
  }
}
