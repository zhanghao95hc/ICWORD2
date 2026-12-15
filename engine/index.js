import {shadeInlay} from './inlay.js';
import {clear,screen} from './terrain.js';
import * as T from 'three';
import {Builder} from './props.js';
import {fields,finishArena} from './battlefields.js';
import {silicon} from './silicon.js';
import {places} from './places.js';
import {textures,ground,X,Z,PI,TAU,rad} from './materials.js';
import {daylight,details,wind} from './air.js';
import {lens} from './lens.js';
import {residents} from './residents.js';
import {duelCamera} from './choreography.js';
import {encounter} from './combatants.js';
import {resonance} from './resonance.js';
export {choreography,sampleDuel} from './choreography.js';
import {performers} from './stride.js';
const themes={
  bay:[0x94cacc,0xcefbff,0x8bada4,0xffe3ae,4.18,1.54],
  lane:[0x3a466a,0xb7caff,0xb99392,0xffcc93,3.34,1.75],
  hall:[0x47313a,0xffebca,0xbc8e6d,0xffdda3,3.2,1.58],
  model:[0x102637,0xadf2ff,0x65769c,0xc7f1ff,2.37,1.76],
  quay:[0xffdeb3,0x98ceff,0xffba96,0xffdb95,4.42,1.6],
  clock:[0x432035,0xe7d8ff,0xc88876,0xffcd88,3.45,1.2],
  customs:[0x355468,0xb3dfff,0xcdbd92,0xffe8b1,3.3,1.32],
  lab:[0x592e29,0x98accd,0xaa7976,0xffc06c,3.03,1.17],
  pass:[0x74beba,0x91c9eb,0x88b9a4,0xffeca1,5.23,1.34],
  vault:[0x163c54,0x92d7ef,0x6981a5,0x6bcaed,1.64,1.81],
  spire:[0x28365c,0x74a7ff,0x5977ca,0xa9dfff,2.4,2.02],
  arena:[0x173f4e,0x92dffd,0x709bbe,0xffdfaf,3.18,1.92]
};
export {textures};
export {maps,setBridge,screen,X,Z,ground,strideLength,walkable,snap,clear,route} from './terrain.js';
import {maps} from './terrain.js';
const vec=(...v)=>new T.Vector3(...v),clamp=T.MathUtils.clamp;
function particles(a){
  const n=380,g=new T.BufferGeometry(),pts=new Float32Array(n*3);
  for(let i=0;i<n;i++){
    pts[i*3]=a.r()*30-15;pts[i*3+1]=a.r()*10-1;pts[i*3+2]=a.r()*31-21
  }
  g.setAttribute('position',new T.BufferAttribute(pts,3));
  const dust=new T.Points(g,new T.PointsMaterial({color:a.key==='spire'?0x97f6ff:0xffdd79,size:.136,transparent:true,opacity:.77,blending:T.AdditiveBlending,map:a.halo,depthWrite:false}));
  a.scene.add(dust);a.effects.push(t=>{dust.position.set(Math.sin(t*.2)*.8,Math.cos(t*.37)*.51,Math.sin(t*.31))});
}
export function create(canvas,img,opts){
  const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  let high=opts.quality!==false,post=lens(renderer,high);
  const eye=new T.PerspectiveCamera(30,16/9,.3,120),ray=new T.Raycaster();
  const install=performers(img),populate=residents(img),recent=new Map();
  const origin=vec(),look=vec();
  let a=null,actors=new Map(),sun,focus=18,fresh=true,cameraYaw=0,close=0;
  const anchor=vec(),otherWorld=vec(),flarePt=vec();let swing=0,dialogYaw=0,orbit=0;
  function release(){
    if(a)a.dispose();
    for(const area of recent.values())area.dispose();
    recent.clear();a=null
  }
  function change(name,pic){
    // Keep the last two rooms warm, so doorways and combat returns reuse their meshes and shaders.
    const id=pic?'arena/'+pic:name;
    const prior=recent.get(id);recent.delete(id);
    if(a)recent.set(a.id,a);
    if(recent.size>2){
      const oldest=recent.keys().next().value;recent.get(oldest).dispose();recent.delete(oldest)
    }
    fresh=true;close=orbit=0;
    if(prior){a=prior;actors=a.actors;sun=a.sun;return}
    actors=new Map();
    const scene=new T.Scene();
    a=new Builder(scene,img,name);a.id=id;a.pic=pic;a.battlefield=fields[pic];a.reflect=high&&renderer.extensions.has('EXT_color_buffer_float');
    const [fog,sky,base,color,intensity,ambient]=themes[name];
    scene.background=new T.Color(fog);
    scene.fog=new T.Fog(fog,name==='arena'?18.6:20.9,name==='arena'?34:name==='quay'?46:49);
    scene.add(new T.HemisphereLight(sky,base,ambient));
    sun=new T.DirectionalLight(color,intensity);
    sun.castShadow=true;
    const shadow=sun.shadow;
    Object.assign(shadow.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58});
    shadow.camera.updateProjectionMatrix();shadow.bias=-.0003;shadow.normalBias=.024;
    shadow.mapSize.setScalar(high?2048:1024);
    scene.add(sun,sun.target);
    a.sun=sun;a.actors=actors;a.residents=populate(a);
    const rim=new T.DirectionalLight(name==='quay'?0xfff6ce:0x88caff,.49);
    rim.position.set(1,2,6);scene.add(rim);
    daylight(a,sun,look);
    places[name](a);details(a);silicon(a);particles(a);a.finish();
    if(name!=='arena'){a.reveal=new T.Vector3();a.partner=new T.Vector3();a.frame={value:0};a.flares=a.scene.children.filter(o=>o.isSprite);a.sunTime={value:0};a.baseLevel={value:0};a.gallery={value:0}}
    if(a.reveal)a.scene.traverse(o=>{
      if(!o.isMesh||o.material.isShaderMaterial||o.material.transparent)return;
      const polished=['quaywall','wood','walnut','brick','slate','stone','cobble','moss','mosaic','brass','compass'].includes(o.name);
      if(polished)o.material.customProgramCacheKey=()=>o.name+'-patina';
      // Gently stipple architecture inside the actual sightline to the traveller. Shadow casting stays intact.
      o.material.onBeforeCompile=shader=>{
        shader.uniforms.partner={value:a.partner};shader.uniforms.frame=a.frame;shader.uniforms.traveller={value:a.reveal};shader.uniforms.sunTime=a.sunTime;shader.uniforms.baseLevel=a.baseLevel;shader.uniforms.gallery=a.gallery;
        shader.vertexShader='varying vec3 sight, townPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
          sight=mvPosition.xyz;
          vec4 objectPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            objectPos=instanceMatrix*objectPos;
          #endif
          townPos=(modelMatrix*objectPos).xyz;`);
        shader.fragmentShader='uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel,gallery; varying vec3 sight,townPos;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
          // Give every layer of a storey the same screen-space coverage.
          // The viewer sees either the intact roof or the finished porch.
          float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
          if(gallery>0. && townPos.y>3.158 && townPos.z>-8.43 && townPos.z<-1.88
            && abs(abs(townPos.x)-5.57)<3.54 && stipple<gallery)discard;
          vec2 p=sight.xy/sight.z;
          vec2 A=traveller.xy/traveller.z;
          vec2 AB=partner.xy/partner.z-A;
          float u=clamp(dot(p-A,AB)/max(1.e-6,dot(AB,AB)),0.,frame);
          vec3 focusPoint=mix(traveller,partner,u);
          float ahead=sight.z-focusPoint.z;
          if(ahead>.42&&townPos.y>baseLevel+.17 && !(gallery>.01 && townPos.z>-8.43 && townPos.y<3.16)){
            vec2 q=(p-A-u*AB)*focusPoint.z;
            float cut=(1.-smoothstep(.83+.37*frame,1.94+.57*frame,length(q*vec2(1.,.74))))*smoothstep(.42,1.12,ahead);
            if(cut>.001&&stipple<cut*.996)discard;
          }`)
        if(o.name==='inlay')shadeInlay(shader,a);
        if(o.name==='basin'){
          shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
            vec2 pool=townPos.xz-vec2(0.,-11.04);
            float depth=length(pool);
            float crest=sin(35.*depth-3.12*sunTime+.73*sin(17.*pool.x+sunTime));
            float ripples=.5+.5*sin(pool.x*29.+sin(pool.y*25.+sunTime)*2.+sunTime*.76);
            float glints=pow(ripples,4.)*smoothstep(-.1,1.,crest);
            outgoingLight=outgoingLight*(.74+.16*crest)+vec3(.09,.41,.35)*glints+vec3(.01,.043,.045);
            #include <opaque_fragment>`)
        }
        if(polished){
          // Directional highlights from the actual grain and the stone joints.
          shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)
        }
        if(['quay','pass','lab','clock','customs','hall','bay'].includes(name)){
          shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`)
        }
      }
    });
    if(a.battlefield){a.sunTime=a.clock;finishArena(a)}
    wind(a);
    fresh=true;
  }
  function aim(name,s,t,dt,combat){
    if(!a||a.key!==name||a.pic!==combat?.pic||high!==(opts.quality!==false)){
      if(high!==(opts.quality!==false)){release();high=opts.quality!==false;post.dispose();post=lens(renderer,high)}
      change(name,combat?.pic);
    }
    const battle=name==='arena',l=opts.motion?1:0;
    const x=X(s.x),z=Z(s.y),y=ground(name,x,z),indoor=['hall','model','clock','customs','lab'].includes(name);
    const townView=name==='quay'&&z>-7?Math.min(1,(z+7)*.24):0;
    const shot=battle?duelCamera(combat,t,a.battlefield):null;
    const desired=battle?vec(shot.x,shot.y,0):vec(x*.91,y+.62,z-1.27-townView*.93);
    if(name==='hall')desired.x=clamp(desired.x,-2.87,2.87);
    if(name==='model')desired.x=clamp(desired.x,-3.35,3.35);
    if(!battle){
      const other=s.partnerPoint,on=!!other&&!!l;
      if(on){
        const px=X(other.x),pz=Z(other.y);
        otherWorld.set(px,ground(name,px,pz)+.79,pz);
        const dx=x-px,dz=z-pz;
        // Measure the line between the pair in the normal camera frame. Step around it
        // only as far as needed to separate the two silhouettes, even head-on at arm's reach.
        dialogYaw=-.142+clamp((x+px)*.5*.019,-.10,.18);
        const phi=Math.atan2(dx,dz)-dialogYaw;
        const side=Math.atan2(Math.sin(phi)*Math.sign(Math.cos(phi)),Math.abs(Math.cos(phi)));
        const need=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(dx,dz))));
        swing=-Math.sign(side||1)*Math.max(0,need-Math.abs(side));
        const yaw=dialogYaw+swing,cs=Math.cos(yaw),sn=Math.sin(yaw);
        anchor.set((px+x)*.5-.96*cs+1.44*sn,(y+ground(name,px,pz))*.5+.67,(pz+z)*.5+.96*sn+1.44*cs);
      }
      close+=(Number(on)-close)*(1-Math.exp(-(on?5.8:7.2)*dt));
      if(close<.001)close=0;
      // A second damped channel eases the rotation into both the push-in and the return.
      orbit=l?T.MathUtils.damp(orbit,close,7.5,dt):0;
      if(!close&&orbit<.001)orbit=0;
      desired.lerp(anchor,close);
    }
    look.lerp(desired,battle||fresh||!l?1:1-Math.exp(-(close?13:7.8)*dt));
    const baseDist=battle?shot.distance:indoor?16.3:18.7+townView*2.36+Math.min(1.05,Math.max(0,y)*.31);
    const dist=T.MathUtils.lerp(baseDist,11.18,close);
    const angle=T.MathUtils.lerp((battle?shot.angle:indoor?36.5:name==='pass'?36:34.4-townView*4.3),24.5,close)*rad;
    const followYaw=-.142+clamp(look.x*.019,-.10,.18)*l;
    cameraYaw=battle?shot.yaw:T.MathUtils.lerp(followYaw,dialogYaw+swing,orbit);
    eye.position.set(Math.sin(cameraYaw)*Math.cos(angle)*dist,Math.sin(angle)*dist,Math.cos(cameraYaw)*Math.cos(angle)*dist).add(look);
    eye.lookAt(look);if(shot)eye.rotateZ(shot.roll);eye.updateMatrixWorld(true);
    const near=battle?dist-shot.focus:-vec(X(s.x),.74+ground(name,X(s.x),Z(s.y)),Z(s.y)).applyMatrix4(eye.matrixWorldInverse).z;
    focus=near;
    if(a.reveal){
      a.reveal.set(x,y+.83,z).applyMatrix4(eye.matrixWorldInverse);
      a.partner.copy(close?otherWorld:vec(x,y+.83,z)).applyMatrix4(eye.matrixWorldInverse);
      a.frame.value=close;a.baseLevel.value=y;a.sunTime.value=t;
      if(name==='quay'){
        // Finish the dissolve even if the party stops on a tread. Different
        // thresholds on the way back prevent flutter when changing direction.
        const roof=a.gallery;
        if(fresh||z<-7.35||z>-7.02)roof.target=z<-7.2?1:0;
        roof.phase=fresh||!l?roof.target:clamp(roof.phase+(roof.target?1:-1)*dt/.29,0,1);
        roof.value=T.MathUtils.smoothstep(roof.phase,0,1)
      }
    }
    fresh=false;
  }
  function project(x,y,h=0){
    const pos=vec(X(x),h+ground(a?.key,X(x),Z(y)),Z(y)).project(eye);
    if(pos.z>1)return {x:800+(X(x)-look.x)*55,y:1480};
    return {x:800+pos.x*800,y:450-pos.y*450}
  }
  function unproject(x,y){
    ray.setFromCamera({x:x/800-1,y:1-y/450},eye);
    // Intersect every floor and sloped tread, keeping the first hit under the cursor.
    const {origin:eye0,direction:d}=ray.ray;
    let best=Infinity;
    for(const tile of maps[a.key]?.tiles||[]){
      const slope=(tile.end-tile.h)/(tile.b-tile.n);
      const k=(tile.h-eye0.y+(eye0.z-tile.n)*slope)/(d.y-d.z*slope);
      if(k<=0||k>=best)continue;
      const u=eye0.x+d.x*k,v=eye0.z+d.z*k;
      if(u>=tile.l&&u<=tile.r&&v>=tile.n&&v<=tile.b)best=k
    }
    if(!Number.isFinite(best))best=(look.y-.62-eye0.y)/d.y;
    ray.ray.at(best,origin);
    return {x:origin.x*90+800,y:origin.z*49+530}
  }
  function battle(c,t){
    a.duel??=resonance(a);
    a.duel.draw(c,t,cameraYaw,eye);
  }
  function walker(id,s,t,dt,reset){
    const member=a.team[id]??=install(a,id);
    member.display(true,!s.slot);
    member.update(s,cameraYaw,t,dt,opts.motion,reset)
  }
  const passing=[],lanes=[],previous=[];
  // Check the swept segment as well as the endpoint at an inside corner.
  const reachable=(i,x,z)=>!previous[i]||clear(a.key,previous[i].x,previous[i].z,x,z);
  // Offset the line just enough to see each pair of feet when facing the camera.
  // Reserve room to merge back onto the path before a narrow doorway or landing.
  function stagger(i,x,z,heading,distance,straight){
    const v=Math.cos(heading),side=i?1:-1;
    // Start closing the gap as soon as the preceding walker rounds a corner.
    let target=.86*side*T.MathUtils.smoothstep(Math.abs(v),.77,1)*T.MathUtils.clamp(straight,0,1);
    const open=offset=>clear(a.key,x,z,x+offset,z)&&reachable(i,x+offset,z)
      &&clear(a.key,x+offset,z,x+offset,z+v*Math.abs(offset)*1.55);
    while(Math.abs(target)>.08&&!open(target))target*=.65;
    if(Math.abs(target)<=.08)target=0;
    const last=lanes[i]??target,limit=distance*.68;
    let shift=last+T.MathUtils.clamp(target-last,-limit,limit);
    if(shift&&!reachable(i,x+shift,z))shift=reachable(i,x+last,z)?last:0;
    if(shift&&!clear(a.key,x,z,x+shift,z))shift=0;
    lanes[i]=shift;
    return x+shift
  }
  // Keep a consistent passing side on a U-turn and reduce the sidestep near walls.
  function sidestep(i,x,z,heading,avoid){
    const gap=(u,w,o)=>Math.hypot(u-o.x,w-o.z);
    const nearest=avoid.reduce((a,b)=>gap(x,z,a)<gap(x,z,b)?a:b);
    const distance=gap(x,z,nearest),radius=1.22;
    if(distance>=radius){passing[i]=null;return {x,z}}
    if(!passing[i]){
      // Step across the relative direction of travel, including at right angles.
      const other=nearest.heading;
      const vx=Math.sin(heading)-(other==null?0:Math.sin(other));
      const vz=Math.cos(heading)-(other==null?0:Math.cos(other));
      const scale=.8/Math.max(.01,Math.hypot(vx,vz));
      const dx=vz*scale,dz=-vx*scale;
      const score=sign=>clear(a.key,x,z,x+dx*sign,z+dz*sign)?gap(x+dx*sign,z+dz*sign,nearest):-1;
      const sign=score(-1)>score(1)?-1:1;
      passing[i]={dx:dx*sign,dz:dz*sign}
    }
    const {dx,dz}=passing[i];
    let width=.5+.5*Math.cos(PI*distance/radius);
    for(let k=0;k<5;k++,width*=.6){
      const u=x+width*dx,w=z+width*dz;
      if(clear(a.key,x,z,u,w)&&reachable(i,u,w)&&gap(u,w,nearest)>distance)return {x:u,z:w}
    }
    return {x,z}
  }
  // Seed a short line on map entry only where the full segment is walkable.
  let trail=[],partySize=0;
  function follow(s,list,t,dt,reset){
    const ids=s.followers||[];
    if(!ids.length){trail=[];partySize=0;return}
    const x=X(s.x),z=Z(s.y),lead=trail[0],dist=lead?Math.hypot(x-lead.x,z-lead.z):Infinity;
    const spacing=1.34;
    if(reset||dist>.8||dt>.4||partySize!==ids.length){
      passing.length=lanes.length=previous.length=0;partySize=ids.length;reset=true;
      trail=[{x,z,d:0}];
      const face=s.heading||0;
      for(const bias of [0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){
        const h=face+bias,span=spacing*ids.length+.01;
        const u=x-Math.sin(h)*span,w=z-Math.cos(h)*span;
        if(clear(a.key,x,z,u,w)){trail.push({x:u,z:w,d:span});break}
      }
    }else if(dist>.0001){
      trail.unshift({x,z,d:0});lead.d=dist;
      let length=0;
      for(let i=1;i<trail.length;i++){
        length+=trail[i].d;
        if(length>3.5){trail.length=i+1;break}
      }
    }
    if(s.partnerPoint)return;
    const avoid=[{x,z,heading:s.heading},...list.filter(q=>q.actor).map(q=>({x:X(q.x),z:Z(q.y)}))];
    let ahead=z;
    ids.forEach((actor,index)=>{
      let left=spacing*(index+1);
      for(let j=1;j<trail.length;j++){
        const p=trail[j],q=trail[j-1];
        if(p.d<left){left-=p.d;continue}
        const u=q.x+(p.x-q.x)*left/p.d,w=q.z+(p.z-q.z)*left/p.d;
        const heading=Math.atan2(q.x-p.x,q.z-p.z);
        const column=stagger(index,u,w,heading,dist,Math.abs(ahead-w)/spacing);
        ahead=w;
        const place=sidestep(index,column,w,heading,avoid);
        place.heading=heading;
        previous[index]=place;avoid.push(place);
        walker(actor,{...s,...screen(place.x,place.z),slot:index+1,heading},t,dt,reset);
        return
      }
    })
  }
  function field(s,list,t,dt,reset){
    a.residents.hide();
    for(const p of list){
      const x=X(p.x),z=Z(p.y),y=ground(a.key,x,z);
      if(p.actor&&a.residents.draw(p,s,cameraYaw,t,dt,opts.motion))continue;
      if(!p.actor)continue;
      if(!actors.has(p.id))actors.set(p.id,encounter(a,p.actor));
      actors.get(p.id).show(opts.motion?t:0,cameraYaw,{x,y,z,h:p.height/90,flip:p.actor==='bug'&&p.x>s.x+30});
    }
    a.team??={};
    for(const member of Object.values(a.team))member.display(false);
    walker(s.leader||'lu',s,t,dt,reset);
    follow(s,list,t,dt,reset);
  }
  function paint(name,s,list,t,dt,combat=null){
    const prior=a;
    aim(name,s,t,dt,combat);
    for(const k of actors.values())k.body.visible=k.shadow.visible=false;
    for(const f of a.effects)f(t,s,combat,dt);
    if(close>.001&&a.flares)for(const lamp of a.flares){
      flarePt.copy(lamp.position).applyMatrix4(eye.matrixWorldInverse);
      const d=Math.min(flarePt.distanceTo(a.reveal),flarePt.distanceTo(a.partner));
      if(d>.62&&flarePt.z>Math.min(a.partner.z,a.reveal.z)+.59)lamp.material.opacity*=1-close*.97;
    }
    if(combat)battle(combat,t);else field(s,list,t,dt,prior!==a);
    post.render(a.scene,eye,focus,opts.dof===false?0:1,a.sun,name,t,a.battlefield?.haze)
  }
  return {paint,project,unproject,
    impactLabel:id=>a?.duel?.label(id),snapshot:ctx=>{
    if(!a)return;
    post.present();ctx.drawImage(canvas,0,0,ctx.canvas.width,ctx.canvas.height);
  },stats:()=>({gallery:a?.gallery?.value,combat:a?.duel?.stats(),field:a?.battlefield?.map,hero:a?.team?.lu?.stats(),people:{...a?.residents.stats(),...Object.fromEntries(
    Object.entries(a?.team||{}).filter(([id])=>id!=='lu').map(([id,member])=>['party-'+id,member.stats()]))},zoom:close,cache:[...recent.keys()],map:a?.key,encounters:[...actors.values()].filter(p=>p.body.visible).map(p=>p.stats()),meshes:a?.scene.children.length,geometries:renderer.info.memory.geometries,reflection:a?.scene.children.some(v=>v.isReflector),shadow:sun?.shadow.map?.width,focus,eye:eye.position.toArray()})}
}
