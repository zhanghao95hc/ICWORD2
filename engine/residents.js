import * as T from 'three';
import {readSheet,relief} from './relief.js';
import {X,Z,ground,clear} from './terrain.js';

// Each view is a closed, rigged relief. Profile, rear quarter and back views have their own silhouette.
// The pivot in the source atlas is halfway between the boot soles at (56,104).
const ids=['captain','qi','kid','merchant','owl'];
const rests=[-1,1,1,1,-1],S=112,quarter=Math.PI/4;
const clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));
const eyelids=[
 [[52,62,35],[50,58,33],[54,54,34]],
 [[50,61,35],[49,57,34],[51,51,35]],
 [[50,62,31],[47,57,28],[49,49,31]],
 [[53,62,29],[53,59,28],[49,49,29]]
];
function hull(row,face,art){
  const bird=row===4,side=face===2||face===3,coat=row===0||row===3;
  // Rounded head, shoulders, coat, and separate legs. Keep the contact patch flat at both soles.
  const depth=(x,y)=>{
    const bulge=(cx,cy,w,h,r)=>r*Math.sqrt(Math.max(0,1-((x-cx)/w)**2-((y-cy)/h)**2));
    if(bird)return .01+Math.max(bulge(.031,.51,.26,.34,.109),bulge(face===1?.144:face===2?.207:0,.553,.2,.196,.106));
    const head=bulge(side?.015:0,row===0?.774:.805,row===0?.25:.213,.227,.148);
    const chest=bulge(0,.504,side?.176:.233,.294,.132);
    const skirt=bulge(0,.314,side?.19:coat||row===2?.285:.19,.233,coat?.112:.09);
    const leg=bulge(Math.sign(x)*(side?.021:.095),.15,.097,.235,.067);
    return .022+Math.max(head,chest,skirt,leg)*smooth(y,0,.095)
  };
  function joint(x,y){
    // Relative weights at the collar, wrists, loose hair and hem.
    if(bird){
      const bias=face===2?.133:face===1?.074:0;
      const wing=Math.max(smooth(-x+bias,.132,.257),smooth(x-bias,.162,.245))*smooth(y,.239,.475);
      const tail=(1-wing)*(1-smooth(y,.17,.41)),head=(1-wing-tail)*smooth(y,.44,.55);
      return [[0,x<0?3:4,5,2],[1-wing-tail-head,wing,tail,head]]
    }
    const ax=Math.abs(x),torso=smooth(y,.22,.54),head=smooth(y,.572,.677);
    if(row<2&&y<.215){
      const heel=(1-smooth(y,.065,.215))*smooth(ax,.009,.069);
      return [[0,x<0?7:8,0,0],[1-heel,heel,0,0]]
    }
    const arm=torso*(1-head)*smooth(ax,side?.035:.112,side?.107:.205)*(1-smooth(y,.557,.636));
    const lock=(row===0||row===2)?smooth(ax,.126,.253)*smooth(y,.428,.676)*(1-smooth(y,.76,.87)):0;
    const hem=(1-torso)*smooth(ax,.113,.22)*smooth(y,.036,.178)*(coat||row===2?1:.28);
    if(lock>.001)return [[0,1,2,6],[1-torso,torso*(1-head)*(1-lock),torso*head*(1-lock),torso*lock]];
    return [[0,1,2,arm>hem?(x<0?3:4):5],[1-torso-hem,torso*(1-head)-arm,torso*head,arm+hem]]
  }
  return relief(row,face,art,depth,joint);
}
function wardrobe(a,art,row){
  const model=face=>{
    const g=art.get(row,face);if(!a.track.includes(g))a.track.push(g);
    return g
  };
  const blink={value:new T.Vector4()},eyes={value:new T.Vector3()},atlas={value:new T.Vector2(art.map.image.width,art.map.image.height)};
  const gleam={value:0};
  const mat=new T.MeshLambertMaterial({map:art.map,side:T.FrontSide});
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{gleam,atlasPixels:atlas,poseInfo:blink,lid:eyes});
    shader.fragmentShader='uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        if(poseInfo.z>.0){
          vec2 px=floor(vec2(vMapUv.x,1.-vMapUv.y)*atlasPixels)-poseInfo.xy;
          float dx=min(abs(px.x-lid.x),abs(px.x-lid.y)),dy=px.y-lid.z;
          if(dx<2.88&&abs(dy)<2.85){
            float edge=step(abs(dy-.7+.18*dx),.61);
            vec3 closed=mix(vec3(.98,.62,.43),vec3(.079,.035,.036),edge);
            diffuseColor.rgb=mix(diffuseColor.rgb,closed,poseInfo.z);
          }
        }`)
      .replace('#include <opaque_fragment>',`
        float wrapLight=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        outgoingLight=outgoingLight*.64+diffuseColor.rgb*(.68+poseInfo.w*.13)
          +vec3(.17,.116,.055)*wrapLight*smoothstep(.05,.8,normal.y+.26*normal.x);
        vec3 ink=diffuseColor.rgb;
        float gem=smoothstep(.10,.52,ink.b-ink.r)*smoothstep(.12,.46,ink.g);
        float brass=smoothstep(.23,.74,ink.r)*smoothstep(.04,.19,ink.g-ink.b);
        vec2 detail=vec2(vMapUv.x,1.-vMapUv.y)*atlasPixels-poseInfo.xy;
        float sheen=smoothstep(.925,.9999,cos(.051*detail.x+.033*detail.y+gleam));
        outgoingLight+=sheen*(brass*vec3(.43,.28,.08)+gem*vec3(.12,.33,.56));
        #include <opaque_fragment>`);
  };
  const body=new T.SkinnedMesh(model(0),mat);body.castShadow=body.receiveShadow=true;body.name=ids[row]+'-volume';body.renderOrder=2;
  const root=new T.Bone(),chest=new T.Bone(),head=new T.Bone(),left=new T.Bone(),right=new T.Bone(),tail=new T.Bone(),hair=new T.Bone();
  root.add(chest,tail);chest.add(head,left,right);head.add(hair);
  chest.position.y=.36;head.position.y=.255;
  left.position.set(-.13,.212,0);right.position.set(.13,.212,0);tail.position.y=.42;hair.position.y=.12;
  const feet=row<2?[new T.Bone(),new T.Bone()]:[];
  if(feet.length)root.add(...feet);
  const skel=new T.Skeleton([root,chest,head,left,right,tail,hair,...feet]);body.add(root);body.bind(skel);a.track.push(skel);
  a.scene.add(body);
  const shadow=a.contact(0,0,0,1,1,.83);
  const soles=row===4?[]:[-1,1].map(()=>a.contact(0,0,0,1,1,.98));
  let yaw=rests[row]*quarter,facing=rests[row],seen=false,far=0,timer=0,cooldown=0,prev=false,stepTime=0,pose=0;
  let attention=0,turned=0,pace=0;
  function turn(angle,dt){
    const d=wrap(angle-yaw);
    yaw+=clamp(d,-dt*7.45,dt*7.45);
    const gap=wrap(yaw-facing*quarter);
    stepTime=Math.max(0,stepTime-dt);
    if(Math.abs(gap)>.49&&stepTime===0){
      facing+=Math.sign(gap);
      if(facing>4)facing-=8;if(facing< -4)facing+=8;
      turned=1;stepTime=.081
    }
    turned=Math.max(0,turned-dt*6.2)
  }
  const display=(visible)=>{body.visible=shadow.visible=visible;for(const o of soles)o.visible=visible};
  function update(p,s,cameraYaw,t,dt,motion){
    display(true);
    const x=X(p.x),z=Z(p.y),y=ground(a.key,x,z),dx=X(s.x)-x,dz=Z(s.y)-z;
    const dist=Math.hypot(dx,dz),h=p.height/90,bird=row===4;
    const speaking=s.speaker===p.id,partner=s.partner===p.id;
    const attentive=partner||dist<(seen?4.7:3.67)&&clear(a.key,x,z,X(s.x),Z(s.y));
    const clock=t*(1+row*.072)+row*1.73;
    gleam.value=clock*1.46;
    const idle=(clock+row*2.5)%13.4;
    const watch=motion&&!seen&&!attentive&&idle>6&&idle<10;
    cooldown=Math.max(0,cooldown-dt);
    if(attentive){far=0;if(!seen&&cooldown<=0){timer=.98;cooldown=6.4}seen=true}
    else if((far+=dt)>.84)seen=false;
    if(speaking&&!prev)timer=.84;prev=speaking;
    timer=Math.max(0,timer-dt);
    let desired=watch?[0,-2,0,0,-1][row]*quarter:rests[row]*quarter;
    if(seen)desired=attentive&&dist>.12?wrap(Math.atan2(dx,dz)-cameraYaw):yaw;
    if(p.following)desired=wrap(p.heading-cameraYaw);
    if(!motion){yaw=desired;facing=Math.round(desired/quarter);turned=0}
    else turn(desired,dt);
    const offset=wrap(yaw-facing*quarter),dir=Math.abs(facing);
    const greeting=!p.following&&motion&&watch?smooth(idle,6.64,7.16)*(1-smooth(idle,8.1,8.56)):0;
    const pulse=!p.following&&motion?Math.max(Math.sin(Math.PI*timer),greeting):0;
    const beat=motion?Math.sin(clock*2.52):0;
    const wind=motion?Math.sin(clock*2.17+Math.sin(clock*.87)):.0;
    attention+=(Number(speaking)-attention)*(1-Math.exp(-10*dt));
    // Beat gestures use only keys on the same side of the body. A hatted captain greets at her heart.
    pose=bird&&dir===0&&motion&&clock%4.6<.146?5:dir;
    if(!bird&&dir===0&&pulse>.15&&!turned){
      if(row===0||row===2)pose=pulse>.59?6:5;
      if(row===1)pose=pulse>.58?7:5;
      if(row===3)pose=pulse>.8?7:pulse>.47?6:5;
    }
    if(greeting>.48&&dir===0&&(row===0||row===2))pose=7;
    else if(greeting&&row!==3)pose=dir;
    body.geometry=model(pose);
    const sign=bird?(facing<0&&dir!==4?-1:1):facing>0&&dir!==4?-1:1;
    body.scale.set(sign*h,h,h);
    const hover=bird?.43+.056*beat+.034*Math.sin(clock*10.6):0;
    body.position.set(x,y+.004+hover,z);
    body.rotation.y=cameraYaw+clamp(offset,-.47,.47)*.36;
    const poseEyes=eyelids[row]?.[pose];
    const close=motion&&poseEyes?Math.max(0,Math.min(1,(.092-Math.abs((clock+2.93)%4.11-2.01))/.028)):0;
    blink.value.set(pose*S,row*S,close,attention);
    if(poseEyes)eyes.value.set(...poseEyes);
    const nod=motion?.032*Math.sin(clock*3.12)+.143*pulse+attention*.078*Math.sin(clock*7.84):0;
    chest.position.y=.36+.008*beat-.009*turned+.006*attention;
    chest.rotation.set(.033*pulse,sign*offset*.074,.014*wind);
    head.rotation.set(nod,sign*clamp(wrap(desired-yaw)*.24+offset*.24,-.23,.23),.024*wind-.043*pulse);
    hair.rotation.set(.039*wind,.053*beat,.061*wind);
    tail.rotation.set(.053*wind,wind*.075,.037*beat);
    if(bird){
      const flap=motion?Math.sin(clock*10.6):.15;
      left.rotation.set(0,flap*.48,-flap*.38);right.rotation.set(0,-flap*.47,flap*.38);
      head.rotation.z+=wind*.108;
    }else{
      const wave=pose===7&&row===2?.17*Math.sin(clock*12):0;
      const lift=row===0?.16:row===1?.26:row===2?.31:.154;
      left.rotation.set(.061*beat-lift*pulse,0,-.052*wind-.131*pulse+wave);
      right.rotation.set(-.051*beat+lift*pulse,0,.046*wind+.11*pulse)
    }
    if(p.following){
      pace+=(Number(s.walk&&motion)-pace)*(1-Math.exp(-dt*17));
      const angle=2*Math.PI*((s.gait||0)+.33+row*.43);
      const step=Math.sin(angle)*pace,side=Math.abs(Math.sin(desired));
      chest.position.y+=.025*pace*Math.abs(Math.cos(angle));
      chest.rotation.x+=pace*.084;
      tail.rotation.z+=step*.137;
      left.rotation.z-=step*.19;right.rotation.z+=step*.19;
      feet.forEach((foot,i)=>{
        const j=i?1:-1,up=Math.max(0,Math.cos(angle)*j)*pace;
        foot.position.set(j*step*side*.062,up*.059,j*step*(1-side)*.097);
        foot.rotation.z=j*step*.08
      })
    }
    shadow.position.set(x,y+.018,z+.026);
    shadow.scale.set(h*(bird?.96:1.29),h*(bird?.45:.59),1);
    shadow.material.opacity=bird?.47:.92;
    for(let i=0;i<soles.length;i++){
      const u=(i?1:-1)*(dir===2?.033:row===3?.117:.09)*h;
      const shift=feet[i]?.position;
      soles[i].position.set(x+u+sign*h*(shift?.x||0),y+.026,z+.032+h*(shift?.z||0));
      soles[i].material.opacity=.98-9*(shift?.y||0);
      soles[i].scale.set(.36*h,.205*h,1)
    }
  }
  return {display,update,stats:()=>({pose,position:body.position.toArray(),stride:feet.map(b=>b.position.toArray()),facing,attention,blink:blink.value.z,faces:body.geometry.index.count/3,depth:body.geometry.boundingBox.max.z-body.geometry.boundingBox.min.z,visible:body.visible})}
}
export function residents(img){
  const art=readSheet(img.residents),shapes=new Map();
  art.get=(row,face)=>{
    const key=row*8+face;
    if(!shapes.has(key))shapes.set(key,hull(row,face,art));
    return shapes.get(key)
  };
  // Prepare upcoming poses between frames, never scheduling the whole wardrobe in one turn.
  const queue=[];
  for(const pose of [1,0,2,3,4,5,6,7])for(const role of [0,2,3,1,4]){
    if((role===4&&pose>5)||(role===1&&pose===6))continue;
    queue.push([role,pose])
  }
  const warm=()=>{
    if(!queue.length)return;
    const pair=queue.shift();
    if(!shapes.has(pair[0]*8+pair[1]))art.get(...pair);
    if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:340});
    else setTimeout(warm,60);
  };
  setTimeout(warm,80);
  return a=>{
    const people=new Map();
    return {
      hide(){for(const p of people.values())p.display(false)},
      draw(p,s,yaw,t,dt,motion){
        const row=ids.indexOf(p.actor);if(row===-1)return false;
        if(!people.has(p.id))people.set(p.id,wardrobe(a,art,row));
        people.get(p.id).update(p,s,yaw,t,dt,motion);
        return true
      },
      stats:()=>Object.fromEntries([...people].map(([k,v])=>[k,v.stats()]))
    }
  }
}
