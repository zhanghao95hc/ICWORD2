import * as T from 'three';
import {ease} from './choreography.js';
import {schematics,ink} from './schematics.js';
import {company,tones} from './combatants.js';
import {PI,TAU} from './materials.js';

const v=(...args)=>new T.Vector3(...args),sin=Math.sin,cos=Math.cos;
const aqua=0x24faff,amber=0xffb335,mint=0x44ffad,pearl=0xfff1cd;

// All trails, dial markings, shard streaks and filaments share one vertex buffer.
// Depth test stays enabled, including for the back half of a ring around a character.
function lightPen(a){
  const count=10240,geo=new T.BufferGeometry(),pos=new Float32Array(count*12),rgb=new Float32Array(count*12);
  const index=[];
  for(let i=0;i<count*4;i+=4)index.push(i,i+1,i+2,i+2,i+1,i+3);
  geo.setIndex(index);
  for(const [name,data] of [['position',pos],['color',rgb]])geo.setAttribute(name,new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage));
  const mat=new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,transparent:true,side:T.DoubleSide,fog:false});
  mat.forceSinglePass=true;
  const ribbons=a.mesh(geo,mat,0,0,0);ribbons.frustumCulled=false;ribbons.renderOrder=7;
  const hue=new T.Color(),halos=[];
  let used=0,lights=0;
  function glow(p,color,size,alpha){
    if(alpha<=.003||size<=0)return;
    let halo=halos[lights++];
    if(!halo){
      halo=new T.Sprite(new T.SpriteMaterial({map:a.halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
      a.scene.add(halo);halo.renderOrder=6;halos.push(halo)
    }
    halo.position.copy(p);halo.visible=true;halo.material.color.setHex(color);
    halo.scale.set(size,size,1);halo.material.opacity=alpha
  }
  function line(p,q,color,w,power,ground=false){
    if(power<=.001||used>=count)return;
    const x=q.x-p.x,y=ground?q.z-p.z:q.y-p.y+.252*(q.z-p.z),scale=w*.5/Math.max(.00001,Math.hypot(x,y));
    hue.setHex(color).multiplyScalar(power);
    const ox=-y*scale,oy=ground?0:x*scale,oz=ground?x*scale:0;
    for(let i=0;i<4;i++){
      const j=used*12+i*3,s=i%2?1:-1,h=i<2?p:q;
      pos[j]=h.x+ox*s;pos[j+1]=h.y+oy*s;pos[j+2]=h.z+oz*s;
      rgb[j]=hue.r;rgb[j+1]=hue.g;rgb[j+2]=hue.b;
    }
    used++
  }
  function path(n,point,color,width,gain,plane=false){
    let p=point(0);
    for(let i=1;i<=n;i++){
      const t=i/n,q=point(t);
      line(p,q,color,typeof width==='number'?width:width(t),gain,plane);p=q;
    }
  }
  function ring(p,r,color,w,gain,flat=false,phase=0,arc=TAU,n=56){
    if(gain<=.001)return;
    path(n,u=>{
      const t=phase+arc*u;
      return v(p.x+r*cos(t),p.y+(flat?0:r*sin(t)),p.z+(flat?r*sin(t):0))
    },color,w,gain,flat)
  }
  function star(p,r,col,energy){
    for(let i=0;i<4;i++){
      const angle=i*PI/4,len=(i%2?.37:i===2?.84:1)*r;
      const d=v(cos(angle)*len,sin(angle)*len,0);
      line(p.clone().sub(d),p.clone().add(d),col,.024,energy*(i%2?.7:1.25));
    }
    glow(p,col,r*2.9,energy)
  }
  function begin(){used=lights=0}
  function finish(){
    for(let i=lights;i<halos.length;i++)halos[i].visible=false;
    geo.setDrawRange(0,used*6);
    for(const attr of Object.values(geo.attributes)){
      attr.clearUpdateRanges();if(used)attr.addUpdateRange(0,used*12);attr.needsUpdate=true
    }
    return used
  }
  return {glow,line,path,ring,star,begin,finish}
}
export function resonance(a){
  const actors=company(a);
  const pen=lightPen(a),circuit=schematics(pen);
  const {begin,finish,line,path,ring,star,glow}=pen;
  const phaseColor=new T.Color(),sky=new T.Color(a.battlefield.sun);
  const sun=a.sun,ambient=a.scene.children.find(o=>o.isHemisphereLight);
  let state;
  function dial(p,r,color,t,gain,flat=false){
    if(gain<.01)return;
    const pt=(k,angle)=>v(p.x+cos(angle)*r*k,p.y+(flat?0:sin(angle)*r*k),p.z+(flat?sin(angle)*r*k:0));
    ring(p,r,color,.016,gain*1.22,flat);
    ring(p,r*.66,color,.011,gain*.95,flat);
    ring(p,r*1.04,color,.08,gain*.19,flat);
    for(let i=0;i<4;i++){
      ring(p,r*.87,pearl,.03,gain*1.72,flat,i*PI/2-t,1.05,12);
      const phi=i*PI*.5+t*.53;
      line(pt(.69,phi),pt(.69,phi+PI*.5),color,.016,gain,flat);
      line(pt(.69,phi+PI*.25),pt(.69,phi+PI*.75),color,.016,gain,flat);
      star(pt(1,phi),.074,color,gain);
    }
    for(let i=0;i<32;i++){
      const phi=TAU*i/32+t;
      line(pt(i%4?.92:.81,phi),pt(1.01,phi),color,.024,gain*1.61,flat)
    }
  }
  function burst(p,color,age,seed,big,breaks){
    if(age<0||age>.48)return;
    const force=big?1.33:1,energy=1-ease(age,.016,.398),u=1-(1-age/.48)**3;
    const r=(.13+1.24*u)*force;
    if(breaks)ring(p,r,color,.043*(1-u)+.008,energy*1.7);
    if(big)ring(p,r*.91,pearl,.016,energy*.92,false,age*8,2.13);
    ring(v(p.x,.15,p.z),r*1.21,color,.045,energy*.89,true);
    glow(p,color,3.56*force,energy*.41);
    star(p,force*.597,0xfff6cd,1-ease(age,0,.185));
    for(let i=0;i<(big?41:26);i++){
      const angle=i*2.4+seed,k=.51+.55*sin(53*i)**2;
      const radius=r*k*(.8+(i%7)*.155);
      const d=v(cos(angle)*radius,sin(angle)*radius,cos(i*2)*.67);
      const q=p.clone().add(d);q.y-=age*age*2;
      const col=i%3?color:pearl;
      line(q,q.clone().addScaledVector(d,-.25*(1-u)-.09),col,(.019+.047*(i%4)/3)*(1-u*.62),2.25*energy);
      if(i%5===0)glow(q,col,.52,energy)
    }
    if(!breaks)return;
    for(let i=0;i<15;i++){
      const angle=TAU*i/15+seed,dx=cos(angle),dy=sin(angle),k=angle+age*(i%3-1)*9;
      const q=p.clone().add(v(dx*r*1.21,dy*r*.92-age*age*1.7,.31));
      const pt=phi=>q.clone().add(v(cos(k+phi)*.134,sin(k+phi)*.19,0));
      line(pt(0),pt(2.3),amber,.045,energy*3);line(pt(2.3),pt(3.5),pearl,.019,energy*2);line(pt(3.5),pt(0),amber,.024,energy*2)
    }
  }
  // Incoming energy circles the actor, then winds into its moving emission point.
  function gather(p,col,f,t,k){
    const power=ease(f.u,.012,f.rise*.78)*(1-ease(f.u,f.rise,f.rise+.084));
    if(power<=0)return;
    for(let j=0;j<12;j++){
      const spin=j*2.4+t*2.8,scale=k*(.82+.45*cos(j*7));
      const point=u=>{
        const d=(1-u)*.26+1-ease(f.u,0,f.rise+.045);
        const r=scale*d,phi=spin+u*.62;
        return v(p.x+cos(phi)*r,p.y+sin(phi)*r*.91,p.z+sin(phi+j)*r*.612);
      };
      path(9,point,col,u=>.006+.019*u,power*1.16);
      if(j%3===0)star(point(1),.088,pearl,power);
      else glow(point(1),col,.36,power)
    }
  }
  function wake(p,f,t){
    if(f.support||f.kind==='idle')return;
    const k=f.heavy?1.25:1,sign=f.counter?-1:1;
    // The four grounds return different secondary particles to a hit.
    const color=({jelly:0x8efaff,ray:0xff8f45,bug:0xffd348,dragon:0x95afff})[f.pic];
    for(const age of f.age){
      if(age<0||age>.413)continue;
      const fade=1-ease(age,.044,.403),u=ease(age,0,.361);
      const ground=v(p.x,.124,p.z-.48);
      for(let j=0;j<19;j++){
        const phi=j*2.4+1.5,velocity=.84+sin(j*21)*.26;
        const r=k*(.19+(1.12+.53*velocity)*u);
        const height=(f.pic==='ray'?1.12:.76)*velocity*4*u*(1-u);
        const q=ground.clone().add(v(cos(phi)*r-.32*sign*u,height,sin(phi)*r*.72));
        if(f.pic==='bug'){
          const a=phi+t*6,d=v(cos(a)*.082,sin(a)*.102,0);
          line(q.clone().sub(d),q.clone().add(d),j%2?color:0xee5421,.048,fade*1.36);
        }else if(f.pic==='ray'){
          line(q,q.clone().add(v(cos(phi)*.14,(1-2*u)*.24,0)),color,.021,fade*2.14);
        }else if(f.pic==='dragon'){
          ring(q,.083*(1-.3*u),j%2?0x74ffff:color,.018,fade*1.75,false,phi+3*u,TAU,4);
        }else glow(q,color,.254,fade*1.28);
        if(j%4===2)star(q,.091,pearl,fade)
      }
      if(f.pic==='jelly')for(const i of [-1,1]){
        ring(ground,.58+u*1.25,color,.034,fade,true,t+i*1.53,2.33,23)
      }
    }
  }
  function ward(p,t,gain){
    if(gain<.01)return;
    const center=p.clone().add(v(-.794,0,.14));
    const at=(x,y)=>v(center.x+x*.54+.14*(x*x+y*y),center.y+y,center.z+x*.79);
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      const x=i*.45,y=.52*j+(Math.abs(i)%2)*.26;
      if(Math.hypot(x,y)>1.055)continue;
      path(6,u=>at(x+.3*cos(u*TAU),y+.3*sin(u*TAU)),aqua,.018,gain*(.79+.29*sin(t*6+i+2*j)))
    }
    path(60,u=>at(cos(u*TAU)*1.22,sin(u*TAU)*1.22),pearl,.027,gain*1.42);
    glow(center,aqua,3.62,gain*.61)
  }
  function repair(p,t,power){
    for(let i=0;i<3;i++)path(56,u=>{
      const phi=u*4.28+i*2.094+t*5;
      return v(p.x+.913*cos(phi),.17+u*2.07,p.z+.97*sin(phi))
    },mint,u=>.028*sin(u*PI),power*1.33);
    for(let i=0;i<14;i++){
      const u=(i*.731+t*.95)%1,angle=2.4*i,q=v(p.x+cos(angle)*.91,.12+2.41*u,p.z+sin(angle)*.93);
      star(q,.121,mint,power*sin(PI*u));
    }
    glow(p,mint,3.28,power*.41)
  }
  function charging(foe,f,t,col,k){
    if(k<.005)return;
    const ramp=ease(f.u,.01,f.contact-.082),pads=foe.pads;
    pads.forEach((q,i)=>{
      const active=k*ease(ramp,i*.49/pads.length,.31+i*.55/pads.length);
      const phase=i*1.5+t*4;
      const c=i%2?pearl:col;
      const r=.084+active*.144+.019*sin(phase);
      if(active<.01)return;
      glow(q,col,r*5.17,active*.89);
      if(f.pic==='dragon'){
        ring(q,r*1.56,c,.026,active*1.71,false,phase,TAU,6);
        ring(q,r*.97,aqua,.04,active*1.84,false,-phase,TAU,3)
      }else if(f.pic==='jelly'){
        ring(q,r,aqua,.023,active*1.44,false,phase,4.6,14);
        star(q,r*.84,pearl,active*1.67)
      }else if(f.pic==='ray'){
        const dy=.18+.1*sin(phase);
        for(const j of [-1,1]){
          const a=q.clone().add(v(-.11,j*dy*.31,0));
          line(a,a.clone().add(v(.22,0,0)),c,.042,active*1.95)
        }
      }else{
        const x=q.x-r,y=q.y-r*.5;
        const pts=[v(x,y,q.z),v(q.x,y,q.z),v(q.x,y+r,q.z),v(q.x+r,y+r,q.z)];
        for(let j=0;j<3;j++)line(pts[j],pts[j+1],c,.041,active*1.9)
      }
    })
  }
  // Segmented charge rail on the floor. Both players in a duet emit their
  // own pulses. All positions follow the animated model in world space.
  const azure=0x4ea5ff,ice=0xa6eaff;
  function chargeRail(p,f,unit,change,c){
    const origin=v(p.x,.119,p.z-.2);
    const ratio=unit.mp/unit.maxMp;
    if(change){
      const inward=change.after>change.before;
      const u=ease(f.u,0,f.contact+.15),pulse=sin(PI*u);
      if(pulse<.01)return;
      const speed=inward?1-u:u;
      const radius=.61+.63*speed;
      const tint=inward?0x59f8ec:azure;
      glow(origin,tint,2.53,.48*pulse);
      for(let j=0;j<8;j++){
        const angle=TAU*j/8+.46*speed;
        const pin=(r,h=0,d=0)=>v(origin.x+r*cos(angle+d),origin.y+h,origin.z+r*sin(angle+d));
        const pathAt=t=>pin(radius-.31*t*(inward?-1:1),.025+(.08+.69*speed)*(1-.78*t),-.32*t);
        ring(origin,radius,tint,.046,1.05*pulse,true,angle+.07,.64,11);
        line(pin(.69),pin(1.18),ice,.029,.8*pulse,true);
        for(const r of [.86,.94])line(pin(r,0,-.094),pin(r,0,.094),amber,.057,pulse,true);
        path(8,pathAt,tint,t=>.04*(1-t)+.011,1.3*pulse);
        const spark=pathAt(0);
        star(spark,.081*(1+.49*pulse),j%2?ice:pearl,pulse);
        if(j%2===0)glow(spark,tint,.56,.53*pulse)
      }
      return
    }
    // Gold bond pads mark quarter turns. The blue front arc echoes the HUD.
    for(let i=0;i<4;i++){
      const phi=PI*(i*.5+.25);
      const at=r=>v(origin.x+r*cos(phi),origin.y,origin.z+r*sin(phi));
      line(at(.77),at(.98),c,.034,.79,true);
      ring(at(.97),.061,amber,.035,.96,true,phi,TAU,4)
    }
    const start=.21*PI,span=.58*PI;
    ring(origin,1.01,azure,.09,.21,true,start,span,28);
    if(ratio>0)ring(origin,1.01,azure,.065,1.04,true,start,ratio*span,28);
    for(let i=0;i<=8;i++){
      const phi=start+span*i/8;
      const pt=r=>v(origin.x+r*cos(phi),origin.y,origin.z+r*sin(phi));
      line(pt(.95),pt(i%4?1.04:1.11),i/8<=ratio?ice:azure,.024,.95,true)
    }
  }
  const labels={};
  function draw(f,t,yaw,eye){
    begin();
    const tint=tones[f.pic],m=f.motion?1:0;
    const byId=actors.update(f,t,yaw,tones,eye),{lu}=byId;
    const source=byId[f.counter?f.source:f.actor]||lu;
    const color=f.counter?tones[f.tech]:ink[f.tech]??(f.kind==='digital'?amber:f.support&&f.kind!=='guard'?mint:aqua);
    const targets=f.targets;
    const points={};
    for(const key of Object.keys(labels))delete labels[key];
    for(const [id,actor] of Object.entries(byId)){
      const p=actor.center.clone(),protect=f.units.find(u=>u.id===id)?.guard;
      p.z+=.165;p.x+=protect&&f.counter?-.77:0;
      points[id]=p;
      const screen=p.clone().project(eye);
      labels[id]={x:(screen.x+1)*800,y:(1-screen.y)*450};
      if(f.aimedIds?.includes(id)){
        const mesh=actor.body;
        mesh.getVertexPosition(mesh.geometry.userData.crown,screen).applyMatrix4(mesh.matrixWorld).project(eye);
        labels[id].crown={x:(screen.x+1)*800,y:(1-screen.y)*450}
      }
    }
    const impact=points[targets[0]]??points[f.focusId]??source.center;
    const enemy=byId[f.source]||byId.enemy||byId[f.focusId]||source;
    const sum=f.charge*m,peak=f.peak*m;
    const power=f.heavy||f.sync;
    const boss=a.bossLamp,stage=a.battleLight;
    phaseColor.setHex(tint);a.energy.value=sum;
    sun.color.copy(sky).lerp(phaseColor,.038+sum*.092);
    sun.intensity=a.battlefield.key*(1-sum*.29);ambient.intensity=a.battlefield.fill*(1-.27*sum);
    boss.color.copy(phaseColor);boss.position.set(enemy.center.x,2.47,2.51);
    boss.intensity=f.foes.some(u=>u.life>0)?4.1+1.19*sin(t*2)+sum*(f.counter?4:0):0;
    stage.position.set(lu.center.x+.51,2.71,2.76);
    stage.color.setHex(0xffbc6a);stage.intensity=5.74;
    if(a.tide){a.tide.tide.value.copy(phaseColor);a.tide.time.value=t;a.tide.charge.value=sum}
    for(const [i,{core,halo}] of a.crystals.entries()){
      const b=.71+.36*sin(t*3.35-i*.96)+sum*.54;
      core.material.color.copy(phaseColor).multiplyScalar(1.4*b);
      halo.material.color.copy(phaseColor);halo.material.opacity=b*.52;
    }
    a.hit.position.copy(f.u>=f.contact-.133?impact:source.socket);a.hit.position.z+=.69;
    a.hit.color.setHex(color);a.hit.intensity=5.2*sum+(power?14:9)*peak;
    const speed=m?t:f.u;
    for(const foe of f.foes){
      const unit=byId[foe.id];
      if(!foe.life||!unit)continue;
      const p=unit.center,c=tones[foe.pic];
      glow(unit.socket,c,.44,.42+.13*sin(t*4.6));
      if(foe.stun||foe.gated)for(let i=0;i<3;i++){
        const phi=speed*4+TAU*i/3;
        star(v(p.x+.48*cos(phi),p.y+(foe.slot?.83:1.46)+.084*sin(phi),p.z+.45*sin(phi)),.122,amber,1.55)
      }
      if(f.kind==='idle'&&(f.aimedIds?f.aimedIds.includes(foe.id):foe.id===f.focusId)){
        const q=v(p.x,.096,p.z-.18),r=foe.slot?1.02:1.56;
        const focus=f.aimedIds?.length>1?aqua:amber;
        for(let i=0;i<4;i++){
          const a=speed*.46+i*PI/2;
          ring(q,r,focus,.057,1.18,true,a,1.22,18);
          ring(q,r*.92,pearl,.024,.88,true,a+.17,.83,12);
        }
        glow(q,focus,2.9,.35)
      }
    }
    for(const unit of f.units){
      const p=byId[unit.id].center,active=unit.id===f.actor;
      if(unit.guard||f.wall)ward(p,speed,(unit.guard?.67:.27)*(m?1:.41));
      if(f.kind!=='idle'){
        const change=m&&f.mana?.find(r=>r.id===unit.id);
        if(change)chargeRail(p,f,unit,change);
        continue
      }
      if(f.aimedIds?.includes(unit.id)){
        const center=v(p.x,.105,p.z-.21);
        ring(center,.97,mint,.06,1.25,true);
        glow(center,mint,2.35,.52)
      }
      if(!active||!unit.hp)continue;
      const q=v(p.x,.1,p.z-.21),c=({lu:aqua,qi:amber,captain:mint})[unit.id];
      for(let i=0;i<3;i++)ring(q,.84,c,.048,.77,true,i*TAU/3+speed*.76,1.86,22);
      ring(q,.75,c,.026,.62,true);
      glow(q,c,1.96,.24);
      if(unit.maxMp)chargeRail(p,f,unit,null,c);
      for(let i=0;i<f.boost;i++){
        const phi=TAU*i/f.boost+speed*3;
        star(v(p.x+.85*cos(phi),.59+.27*sin(phi),p.z+.75*sin(phi)),.136,amber,1.39)
      }
    }
    if(f.kind!=='idle'){
      const gain=f.charge*(m?1:.36);
      const emit=(who,col,scale)=>{
        const origin=who.socket.clone();origin.z+=.12;
        if(m)gather(origin,col,f,t,scale);
        if(f.kind!=='guard'||f.tech==='gate'){
          dial(origin,scale*(.112+.167*f.charge),col,speed*2.67,gain*.78);
          glow(origin,col,scale*1.36,gain*.82);
          star(origin,scale*.139,pearl,gain);
        }
      };
      if(f.counter){
        charging(enemy,{...f,pic:f.tech},speed,color,gain);
        if(m)gather(enemy.socket,color,f,t,f.heavy?1.26:.86);
      }else emit(source,color,1);
      if(f.partner)emit(byId[f.partner],f.partner==='qi'?amber:f.partner==='captain'?mint:aqua,1);
      if(f.duet){
        const a=source.center,b=byId[f.partner].center;
        const pt=(p,x,z)=>v(p.x+x,.115,p.z+z);
        const extent=1.13*gain;
        for(const [i,p] of [a,b].entries()){
          const col=i?amber:color;
          ring(pt(p,0,0),extent,col,.054,gain*1.6,true,speed*.85+i*.32,TAU,8);
          for(let n=0;n<8;n++){
            const phi=n*PI/4+speed*.85+i*.32;
            star(pt(p,extent*cos(phi),extent*sin(phi)),.09,pearl,gain)
          }
        }
      }
      if(f.tech==='chop')for(const u of f.units)if(u.hp)repair(byId[u.id].center,speed,ease(f.u,f.last-.09,f.last+.04)*(1-ease(f.u,f.last+.11,f.end)));
      for(const id of targets){
        const target=points[id];
        if(!target)continue;
        if(f.support&&f.kind!=='guard')repair(target,speed,gain);
        const foe=f.foes.find(e=>e.id===id);
        const minor=!!foe?.slot;
        if(m)wake(target,f,t);
        f.age.forEach((age,i)=>{
          const col=f.sync&&i===1?amber:color;
          // Only one circuit per victim, with a fresh latch movement for each boosted hit.
          if(i===0||age>-.095){
            const fade=i===f.age.length-1?1:1-ease(age,.025,.114);
            circuit(target,f.tech,age,col,{...f,minor,rear:foe?.slot===2},i,fade*(m?1:.44));
          }
          if(m&&!f.support)burst(target,col,age,i*1.17,!minor&&(power||foe?.stun),foe?.stun);
        });
      }
    }
    state={kind:f.kind,tech:f.tech,actor:f.actor,targets,aimedIds:f.aimedIds,u:f.u,segments:finish(),power:a.hit.intensity,impact:impact.toArray(),protectedHit:!!f.protectedHit};
  }
  return {draw,label:id=>labels[id||'enemy'],stats:()=>({...state,label:labels[state.targets[0]],labels,actors:actors.stats()})}
}
