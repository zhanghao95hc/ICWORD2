import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {readSheet,relief,surfaceY,registerFace} from './relief.js';
import {ground,X,Z,maps,strideLength} from './terrain.js';

const TAU=2*Math.PI,Q=TAU/8;
const {clamp,smoothstep:smooth,damp,lerp}=T.MathUtils;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const mod=a=>((a%8)+8)%8;
const eyelids=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]];
// Local atlas centres of Lu's paired brass clips. They disappear behind
// the head when she turns her far temple to the camera.
const pins=[[66,21],null,null,null,null,[45,21],[57,20],[62,22]];
const sockets=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],
  [[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];
const single=id=>[[id,0,0,0],[1,0,0,0]];
const blend=(a,b,f)=>[[a,b,0,0],[1-f,f,0,0]];
const B={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14};
// All walkers share one skeleton. Registration follows the costume, never the party slot.
const uniforms={
  lu:{height:1.58,row:0,halfWidth:.053,offset:0},
  captain:{height:136/90,row:0,halfWidth:.078,offset:.33,
    shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],
    eyes:[[52,62,35],[50,58,33],[54,54,34]]},
  qi:{height:130/90,row:6,halfWidth:.088,offset:.76,
    shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],
    eyes:[[50,61,35],[49,57,34],[51,51,35]]}
};
function shoulder(suit,d,i){
  if(suit===uniforms.lu)return sockets[d][i];
  const view=Math.min(d,8-d),mirror=d>0&&d<4;
  const sx=suit.shoulders[view][view===0||view===4?i:mirror?i:1-i];
  return [mirror?112-sx:sx,48]
}
function eyePosition(suit,d){
  if(suit===uniforms.lu)return eyelids[d];
  const eye=suit.eyes[Math.min(d,8-d)];
  if(!eye)return null;
  const [l,r,y]=eye;
  return d>0&&d<4?[111-l,111-r,y]:eye
}
function buildFigure(sheet,d,suit){
  const {row,halfWidth}=suit,companion=suit!==uniforms.lu,captain=suit===uniforms.captain;
  const angle=d*Q,side=Math.abs(Math.sin(angle)),profile=d===2||d===6;
  const pieces=[];
  const radius=(x,y)=>{
    const oval=(cx,cy,w,h,r)=>r*Math.sqrt(Math.max(0,1-((x-cx)/w)**2-((y-cy)/h)**2));
    if(companion)return .02+Math.max(oval(0,.79,captain?.253:.224,.23,.147),oval(0,.51,.205-.05*side,.245,.13),oval(0,.345,captain?.24:.17,.22,.095));
    return .017+Math.max(oval(0,.82,.192,.19,.141),oval(0,.506,.174-.03*side,.245,.117),
      oval(0,.321,.218-.04*side,.24,.107),oval(-.142,.385,.078,.079,.104));
  };
  // A separate collar, articulated scarf and two tails let the fabric lag behind a pivot.
  const weight=(x,y)=>{
    const ax=Math.abs(x),trailing=d<5?-x:x;
    if(companion){
      if(y>.64)return blend(2,3,.55*smooth(ax,.12,.235)*(1-smooth(y,.66,.85)));
      if(captain&&y>.36&&ax>.134&&y<.62){
        const lock=.45*smooth(ax,.134,.245)*smooth(y,.36,.48)*(1-smooth(y,.53,.62));
        return [[1,2,4,0],[(1-lock)*(1-smooth(y,.54,.64)),(1-lock)*smooth(y,.54,.64),lock,0]]
      }
      if(y>.54)return blend(1,2,smooth(y,.54,.64));
      if(y>.38)return blend(0,1,smooth(y,.38,.54));
      return blend(0,6+(x>0?1:0),captain?.74*(1-smooth(y,.12,.38)):0)
    }
    if(y>.43&&y<.685&&trailing>.116){
      const breeze=smooth(trailing,.122,.243)*(1-smooth(y,.607,.68));
      const tail=smooth(trailing,.205,.302);
      if(breeze>.001)return [[1,4,5,0],[1-breeze,breeze*(1-tail),breeze*tail,0]];
    }
    if(y>.68)return blend(2,3,smooth(ax,.116,.223)*(1-smooth(y,.69,.86)));
    if(y>.544)return blend(1,2,smooth(y,.591,.676));
    if(y>.39)return blend(0,1,smooth(y,.4,.54));
    return blend(0,6+(x>0?1:0),(1-smooth(y,.185,.395))*(.25+.75*smooth(ax,.041,.127)))
  };
  pieces.push(relief(row,d,sheet,radius,weight,companion?(pos,x,y,h,k)=>{
    // Give the coat clearance over the thighs in profile and rear views.
    const hem=(captain?.132:.085)*(1-smooth(y,.25,.47));
    pos.push(x,surfaceY(y,k*h)+hem*.32,k*h-y*.086+hem)
  }:null));
  if(suit!==uniforms.qi&&(d===0||d===1||d===7||captain&&profile)){
    pieces.push(relief(row+4,d,sheet,()=>.008,(x,y)=>blend(0,6+(x>0?1:0),1-smooth(y,.18,.42)),
      (pos,x,y,h,sgn)=>pos.push(x,y-.092,-.198+h*sgn+.06*Math.abs(x))))
  }
  for(let i=0;i<2;i++){
    const k=i?1:-1;
    const front=(d<4?i===0:i===1);
    const layer=companion?row+1+i:front||profile?1:2;
    const far=profile&&!front;
    const armZ=companion
      ?(d===0?.135:d===4?-.085:front?.166:-.126)
      :far?-.142:front&&side>.6?.159:side>.6?.004:.085;
    const pivot=shoulder(suit,d,i)[0];
    pieces.push(relief(layer,d,sheet,
      (x,y)=>.022+.012*smooth(y,.37,.56),
      (x,y)=>blend(B.arm+i,B.hand+i,1-smooth(y,.433,.555)),
      (pos,x,y,h,sign)=>{
        if(far&&!companion)x=(2*pivot-112)/96-x;
        pos.push(x,y+.016+armZ*.28,armZ+h*sign-y*.086)
      }
    ));
    // Duplicated contours keep both boots individually movable even in a true profile.
    // Spread the flexion along the calf rather than shearing the top of the boot.
    const flex=(v,lo,hi)=>companion?lerp(clamp((v-lo)/(hi-lo),0,1),smooth(v,lo,hi),.24):smooth(v,lo,hi);
    pieces.push(relief(row+(companion&&i===1?5:3),d,sheet,(x,y)=>.034+.018*smooth(y,.08,.237),
      (x,y)=>y>.203?blend(B.knee+i,0,flex(y,.203,.395)):
        blend(B.boot+i,B.knee+i,flex(y,companion?.071:.112,companion?.203:.211)),
      (pos,x,y,h,sign)=>pos.push(x+k*Math.cos(angle)*halfWidth,y,-k*Math.sin(angle)*.065-.014+h*sign)
    ))
  }
  const result=mergeGeometries(pieces);
  for(const g of pieces)g.dispose();
  result.computeBoundingSphere();result.boundingSphere.radius+=.34;result.computeBoundingBox();
  return result;
}
function costume(sheet,blink,clock,clip){
  const mat=new T.MeshLambertMaterial({map:sheet.map});
  mat.onBeforeCompile=shader=>{
    registerFace(shader);
    Object.assign(shader.uniforms,{eyeInfo:blink,walkLight:clock,hairpin:clip});
    shader.fragmentShader='uniform vec4 eyeInfo;uniform float walkLight;uniform vec2 hairpin;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`#include <map_fragment>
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
      }`)
    .replace('#include <opaque_fragment>',`
      float edge=pow(clamp(1.-dot(normal,normalize(vViewPosition)),0.,1.),2.);
      float key=smoothstep(-.2,.81,normal.y+.49*normal.x);
      vec3 ink=diffuseColor.rgb;
      float pins=smoothstep(.3,.65,ink.r)*smoothstep(.06,.19,ink.g-ink.b);
      float glint=smoothstep(.97,1.,cos(dot(cell,vec2(.054,.081))+walkLight*1.56));
      outgoingLight=outgoingLight*.62+ink*vec3(.78,.79,.86)
        +edge*key*vec3(.18,.115,.05)+glint*pins*vec3(.37,.24,.075);
      #include <opaque_fragment>`)
  };
  return mat
}
// A depth-only comparison against architecture runs before either character. It shares
// the hero's skeleton and never leaves a rectangular ghost or a stale silhouette.
function outline(sheet){
  const mat=new T.MeshBasicMaterial({map:sheet.map,depthWrite:false,depthFunc:T.GreaterDepth});
  mat.onBeforeCompile=sh=>{
    registerFace(sh);
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `);
  };
  return mat;
}

// Match the height of the actual stair tread for a planted foot. The body and camera stay on the slope.
function soleHeight(name,x,z,base){
  const tile=maps[name].tiles.find(t=>x>=t.l&&x<=t.r&&z>=t.n&&z<=t.b);
  if(!tile)return base;
  if(tile.h===tile.end)return tile.h+.019;
  const count=Math.ceil(Math.abs(tile.end-tile.h)/.158);
  const i=clamp(Math.floor((z-tile.n)/(tile.b-tile.n)*count),0,count-1);
  return lerp(tile.h,tile.end,(i+.5)/count)+.02
}
export function performers(img){
  const traveller=readSheet(img.traveller),companions=readSheet(img.companions);
  const fits=new Map();
  function fit(suit,d){
    if(!fits.has(suit))fits.set(suit,[]);
    const poses=fits.get(suit);
    return poses[d]??=buildFigure(suit===uniforms.lu?traveller:companions,d,suit)
  }
  const order=Object.values(uniforms).flatMap(suit=>[2,0,4,6,1,3,5,7].map(d=>[suit,d]));
  const prepare=()=>{
    fit(...order.shift());
    if(order.length){
      if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:190});
      else setTimeout(prepare,50)
    }
  };
  setTimeout(prepare,30);
  return function install(a,id){
    const suit=uniforms[id],H=suit.height,sheet=id==='lu'?traveller:companions;
    const blink={value:new T.Vector4()},clock={value:0},clip={value:new T.Vector2()};
    const body=new T.SkinnedMesh(fit(suit,2),costume(sheet,blink,clock,clip));
    const guide=new T.SkinnedMesh(body.geometry,outline(sheet));
    body.name=id+'-volume';body.renderOrder=2;guide.renderOrder=1;
    body.castShadow=body.receiveShadow=true;
    const bones=Array.from({length:16},()=>new T.Bone());
    for(const b of bones)body.add(b);
    const rig=new T.Skeleton(bones);body.bind(rig);guide.bind(rig,body.bindMatrix);a.track.push(rig);
    body.frustumCulled=guide.frustumCulled=false;
    a.scene.add(body,guide);
    const shadows=[0,1].map(()=>a.contact(0,0,0,.53,.37,.95));
    const ambient=a.contact(0,0,0,1.76,.9,.93);
    let yaw=0,facing=0,weight=0,sprint=0,turn=0,sway=0,phase=0,lastX=Infinity,lastZ=0,slot=-1,cycle=1.38;
    const feet=[{},{}],tmp=new T.Vector3();
    const pose=(id,x,y,z,rx,ry,rz,u=0,v=0,w=0)=>{
      // Bind-space pivot moves with the view, so a frame switch cannot change the root transform.
      const b=bones[id];b.rotation.set(rx,ry,rz,'YXZ');
      b.position.set(x+u,y+v,z+w).sub(tmp.set(x,y,z).applyQuaternion(b.quaternion))
    };
    function update(s,camera,t,dt,motion,reset){
      const x=X(s.x),z=Z(s.y),floor=ground(a.key,x,z);
      let desired=Number.isFinite(s.heading)?s.heading:s.dir===3?(s.flip?-2:2)*Q:s.dir===6?Math.PI:0;
      const distance=Math.hypot(x-lastX,z-lastZ),index=s.slot||0;
      const snap=reset||dt>.4||distance>1.2||slot!==index;
      if(snap){
        yaw=desired;facing=Math.round(wrap(yaw-camera)/Q);
        phase=((s.gait||0)+suit.offset)%1;
        cycle=strideLength(a.key,x,z,Math.cos(desired),s.runMix||0);
        turn=sway=weight=sprint=0;slot=index
      }
      // A follower can still be on the quay while the leader is already climbing.
      // Integrate its own arc length so a planted foot stays on the same paving stone.
      const moving=index?!snap&&distance>.00001:s.walk;
      if(index){
        if(moving){
          // Turn toward the actual step when easing into or out of the column.
          const tangent=Math.atan2(x-lastX,z-lastZ);
          desired+=clamp(wrap(tangent-desired),-.56,.56);
          cycle=strideLength(a.key,lastX,lastZ,(z-lastZ)/distance,s.runMix||0);
          phase=(phase+distance/cycle)%1
        }
      }else{
        cycle=s.cycleLength??(1.38+.5*(s.runMix||0));
        const gait=s.gait??s.distance/1.38;
        if(Number.isFinite(gait))phase=gait%1
      }
      lastX=x;lastZ=z;
      const delta=wrap(desired-yaw),step=clamp(delta,-dt*16.9,dt*16.9);
      yaw=wrap(yaw+step);
      const spin=wrap(yaw-camera-facing*Q);
      if(Math.abs(spin)>.454)facing+=Math.sign(spin);
      const d=mod(facing);facing=d;
      const residue=wrap(yaw-camera-d*Q);
      body.geometry=guide.geometry=fit(suit,d);
      turn=damp(turn,clamp(step/Math.max(.0001,dt*13),-1,1),14,dt);
      weight=damp(weight,moving?1:0,moving?22:19,dt);
      sprint=damp(sprint,moving?(s.runMix||0):0,16,dt);
      if(weight<.002)weight=0;
      const phi=phase*TAU,beat=Math.sin(phi),stride=Math.cos(phi);
      const time=motion?t+suit.offset*3:0,air=Math.sin(time*2.73+.49*Math.sin(time*1.3));
      clock.value=time;
      const eye=eyePosition(suit,d),shut=motion&&eye?1-smooth(Math.abs((time+1.4)%4.3-2.95),.043,.084):0;
      const pin=id==='lu'&&pins[d];
      if(pin)clip.value.set(112*d+pin[0],pin[1]);else clip.value.x=0;
      if(eye)blink.value.set(112*d+eye[0],112*d+eye[1],eye[2]+112*suit.row,shut);else blink.value.set(0,0,0,0);
      const pitch=clamp(residue,-.43,.43)*.32;
      const angle=camera+pitch;
      body.position.set(x,floor+.006,z);body.rotation.y=angle;body.scale.setScalar(H);
      guide.position.copy(body.position);guide.rotation.copy(body.rotation);guide.scale.copy(body.scale);
      const dx=Math.sin(yaw-angle),dz=Math.cos(yaw-angle);
      const reach=Math.abs(turn),breath=.005*air*(1-.73*weight);
      const bounce=(beat*beat*(.027+.026*sprint)-.01)*weight-.009*reach;
      const tilt=.021*beat*weight+.025*turn,lean=(.023+.088*sprint)*weight;
      const sideShift=.012*weight*beat;
      pose(0,0,.39,0,0,.098*stride*weight,-tilt,sideShift*dz,bounce,-sideShift*dx);
      pose(1,0,.4,0,lean*dz,-.13*stride*weight,-lean*dx+tilt,sideShift*dz,bounce+breath,-sideShift*dx);
      const look=clamp(wrap(desired-yaw)+residue*.4,-.29,.29);
      const headX=dx*lean*.32+sideShift*dz,headY=bounce+breath,headZ=dz*lean*.32-sideShift*dx;
      const nod=(motion?.021*Math.sin(3.03*time):0)+weight*.032*Math.sin(2*phi-.64)+(s.speaker===id?.056*Math.sin(time*7.5):0);
      pose(2,0,.63,0,nod,look,-.32*tilt,headX,headY,headZ);
      pose(3,0,.65,0,nod,look*.72,-.59*tilt+.017*air,headX,headY+.01*beat*weight,headZ);
      const tail=d<5?1:-1;
      sway=damp(sway,weight*(.18+.148*sprint+.06*Math.sin(2*phi-.88))+.067*air+.132*turn*tail,10,dt);
      for(let k=0;k<2;k++){
        const wing=sway*(k?.97:.65);
        pose(4+k,-tail*.088,.596,0,.03*air,-.27*turn,-tail*wing,
          headX*.64,headY+wing*.03,headZ*.74-.037*weight);
      }
      for(let i=0;i<2;i++){
        const sign=i?1:-1;
        const swing=sign*stride*weight,lag=sign*Math.sin(phi-.84)*weight;
        const flare=d>=3&&d<=5?.165*weight:d===2||d===6?.072*weight:0;
        pose(6+i,0,.39,0,(.119*weight+.081*lag)*dz,.1*turn,
          -sign*(.036+.023*air+.05*weight)-dx*(.21*weight+.095*lag),sideShift*dz,bounce+flare*.55,-sideShift*dx+flare);
        const [ax,ay]=shoulder(suit,d,i),sx=(ax-56)/96,sy=(104-ay)/96;
        const sz=(d<4?i===0:i===1)?.119:0;
        const reachArm=((id==='captain'?.42:.53)+.24*sprint)*swing+.027*sprint;
        const hand=reachArm+.073*weight+.075*sprint;
        const ax0=headX*.51,ay0=bounce+breath+.011*lag,az0=headZ*.52;
        const layer=dz*(d%2?.33:.52);
        pose(B.arm+i,sx,sy,sz,-reachArm*layer,0,reachArm*dx+.04*sign*dz,ax0,ay0,az0);
        pose(B.hand+i,sx,sy,sz,-hand*layer,0,hand*dx+.054*sign*dz,ax0,ay0+.02*sprint,az0);
      }

      const length=cycle,stance=.5-.12*(s.runMix||0);
      for(let i=0;i<2;i++){
        const k=i?1:-1,p=(phase+i*.5)%1,v=clamp((p-stance)/(1-stance),0,1);
        // The stance limb moves one metre back per metre travelled. The recovery limb
        // lifts, passes the planted boot, and rolls over the heel at contact.
        const travel=weight*length*(p<stance?stance*.5-p:-stance*.5*Math.cos(Math.PI*v));
        const up=(.112+.079*sprint)*weight*Math.sin(Math.PI*v);
        const footX=k*Math.cos(d*Q)*suit.halfWidth,footZ=-k*Math.sin(d*Q)*.065;
        const worldX=x+Math.sin(yaw)*travel+H*(footX*Math.cos(angle)+footZ*Math.sin(angle));
        const worldZ=z+Math.cos(yaw)*travel+H*(-footX*Math.sin(angle)+footZ*Math.cos(angle));
        const groundY=soleHeight(a.key,worldX,worldZ,floor);
        const lift=up+.024*reach*(k*turn>0?1:0);
        const y=(groundY-floor+lift)/H;
        const tr=travel/H;
        const roll=weight*(.19*Math.sin(2*Math.PI*v)+.093*Math.sin(Math.PI*v));
        pose(B.boot+i,footX,.056,footZ,roll*dz,0,-roll*dx,dx*tr,y,dz*tr);
        // Solve in the stride plane. Limit flexion on the trailing leg at the apex.
        const height=.391+bounce-y,span=Math.max(.12,Math.hypot(height,tr));
        const flex=Math.sqrt(Math.max(0,.21**2-(span*.5)**2));
        const bend=Math.min(id==='lu'?.128:.105,flex)*(.09+.91*weight);
        const knee=tr*.5+height*bend/span;
        pose(B.knee+i,0,.203,0,0,0,0,knee*dx,(y+bounce)*.5+tr*bend/span,knee*dz);
        const shadow=shadows[i];
        shadow.position.set(worldX,groundY+.013,worldZ);
        shadow.material.opacity=clamp(1.06-3.35*lift,.21,.98);
        shadow.scale.set(.52+.29*Math.abs(dx),.41+.13*Math.abs(dz),1);
        Object.assign(feet[i],{x:worldX,z:worldZ,floor:groundY,lift,planted:p<stance})
      }
      ambient.position.set(x,soleHeight(a.key,x,z,floor)+.008,z+.034);
      ambient.material.opacity=.85-.13*weight*Math.abs(beat);
    }
    function display(on,lead){
      body.visible=ambient.visible=on;
      guide.visible=on&&lead;
      for(const sole of shadows)sole.visible=on
    }
    return {update,display,stats:()=>({visible:body.visible,position:body.position.toArray(),facing:mod(facing),yaw,phase,weight,sprint,turn,feet,blink:blink.value.w,
      cycle,stride:bones.slice(14).map(b=>b.position.toArray()),bones:bones.length,faces:body.geometry.index.count/3,depth:body.geometry.boundingBox.max.z-body.geometry.boundingBox.min.z})}
  }
}
