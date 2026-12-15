"use strict";
let stage3D, conversation=null;
const maps=HD.maps;
const motes=Array.from({length:88},(_,i)=>({x:Math.random()*1600,y:Math.random()*900,r:Math.random()*2.1+.35,phase:i*7.57}));
let sites=[], closest=null, nearId='', preview='', foot=0,pace=0,runMix=0,gait=0,cycleLength=1.38;
function resetCamera(){
  Object.assign(s,HD.snap(s.map,HD.X(s.x),HD.Z(s.y)));walkTime=foot=pace=runMix=gait=0;cycleLength=1.38;
}
function siteList(){
  return points().map(p=>{
    p.height=({navigator:142,kid:108,owl:92,merchant:138,qi:143,captain:147,jelly:119,bug:119,ray:109})[p.actor]||0;
    p.flying=['jelly','bug','owl','ray'].includes(p.actor);
    p.lift=p.actor?p.height/90+(p.flying?.86:.51):p.dy?p.dy/96:.43;
    return p;
  });
}
function populate(){
  sites=siteList();let g=goal();closest=null;nearId='';preview='';
  $('markers').innerHTML=sites.map(p=>{
    p.main=g.obj===p.id;
    return `<button class="point ${p.main?'main':''} ${p.type==='check'?'done':''} ${p.id==='seal'?'loot':''}" data-point="${p.id}" data-kind="${p.type}" aria-label="${p.label}" title="${p.label}"><span>${icon(p.type)}</span><b>${p.label}</b></button>`
  }).join('');
  for(const p of sites)p.node=document.querySelector('[data-point="'+p.id+'"]');
  placeTags();
}
function placeTags(){
  if(mode!=='map')return;
  const area=$('area');if(area)area.textContent=zone();
  let d=136;closest=null;
  const head=stage3D.project(s.x,s.y,1.13);
  const placed=[],needle=$('bearing');
  if(needle)needle.setAttribute('opacity','0');
  for(const p of [...sites].sort((a,b)=>Number(b.main)-Number(a.main))){
    let a=stage3D.project(p.x,p.y,p.lift),dd=rangeTo(p);
    if(needle&&p.main&&opts.guides&&dd>136){
      // Project the destination at foot level, before marker clamping and
      // label separation. The needle remains true as the camera pans.
      const dest=stage3D.project(p.x,p.y),origin=stage3D.project(s.x,s.y);
      const deg=Math.atan2(dest.x-origin.x,origin.y-dest.y)*180/Math.PI;
      needle.setAttribute('transform','rotate('+deg.toFixed(1)+')');
      needle.setAttribute('opacity','1')
    }
    const distant=a.x<45||a.x>1555||a.y<112||a.y>799||dd>1000;
    p.node.hidden=!!(distant&&!p.main);
    if(p.node.hidden)continue;
    if(distant){
      const dx=a.x-head.x,dy=a.y-head.y,f=Math.min(1,690/Math.max(1,Math.abs(dx)),289/Math.max(1,Math.abs(dy)));
      a={x:800+dx*f,y:461+dy*f};
    }
    p.node.classList.toggle('off',distant);
    a.x=clamp(a.x,57,1543);a.y=clamp(a.y,146,808);
    if(Math.abs(a.x-head.x)<81&&Math.abs(a.y-head.y)<101)a.x+=a.x>800?-96:96;
    // Keep the destination pin clickable above the party portraits.
    const aboveParty=s.stage>=2&&a.x>(s.stage===2?1350:1260);
    if(aboveParty)a.y=Math.min(728,a.y);
    const step=aboveParty&&a.y>461?-74:74;
    while(placed.some(q=>Math.abs(a.x-q.x)<68&&Math.abs(a.y-q.y)<71))a.y+=step;
    placed.push(a);
    if(dd<d&&reachable(p)){closest=p;d=dd}
    p.node.style.transform='translate('+clamp(a.x,50,1550).toFixed(1)+'px,'+clamp(a.y,129,818).toFixed(1)+'px)';
    p.node.classList.toggle('hint',p.main&&opts.guides&&a.y>185);
    p.node.classList.toggle('edge',a.x>1415||a.x<185);
  }
  const id=closest?.id||'';
  if(id!==nearId){
    nearId=id;$('near').innerHTML=id?`${keycap('E')}　${closest.label}`:'';
    $('near').classList.toggle('on',!!id);
  }
}
function rangeTo(p){return Math.hypot(s.x-p.x,(s.y-p.y)*90/49)}
function reachable(p){return HD.clear(s.map,HD.X(s.x),HD.Z(s.y),HD.X(p.x),HD.Z(p.y))}
const person=p=>['navigator','captain','qi','merchant','kid','owl'].includes(p.actor);
function orient(dx,dz){
  if(Math.hypot(dx,dz)<1.e-6)return;
  s.heading=Math.atan2(dx,dz);
  // Preserve a readable fallback for saves opened in the previous four-way client.
  s.dir=Math.abs(dx)>Math.abs(dz)*.67?3:dz>0?0:6;s.flip=s.dir===3&&dx<0;
}
function facePoint(p){orient(p.x-s.x,(p.y-s.y)*90/49)}
// Meet beside the other actor. Prefer the near shoulder and avoid walking through either person.
function meeting(p){
  const x=HD.X(p.x),z=HD.Z(p.y),side=Math.sign(s.x-p.x)||1;
  const options=[];
  for(const k of [side,-side])for(const [u,v] of [[1.19,.47],[1.28,-.36],[.91,.95],[.98,-.81]]){
    if(!HD.clear(s.map,x,z,x+u*k,z+v))continue;
    const loc=HD.screen(x+u*k,z+v);
    options.push({loc,d:rangeTo(loc)+(k===side?0:42)+Math.abs(v-.47)*123});
  }
  return options.sort((a,b)=>a.d-b.d)[0]?.loc||p
}
function avoidPeople(via){
  let start=s;
  const stops=[];
  for(const end of via){
    const ux=HD.X(start.x),uz=HD.Z(start.y),vx=HD.X(end.x),vz=HD.Z(end.y);
    const len=Math.hypot(vx-ux,vz-uz)||1,dx=(vx-ux)/len,dz=(vz-uz)/len;
    const near=[];
    for(const p of sites.filter(person)){
      const x=HD.X(p.x),z=HD.Z(p.y),along=(x-ux)*dx+(z-uz)*dz,normal=(x-ux)*dz-(z-uz)*dx;
      if(along<=0||along>=len||Math.abs(normal)>.79)continue;
      near.push({along,x,z,normal});
    }
    for(const {x,z,normal} of near.sort((a,b)=>a.along-b.along)){
      const k=Math.sign(normal)||1;
      for(const side of [k,-k]){
        const mx=x-dz*side*.99,mz=z+dx*side*.99;
        if(HD.clear(s.map,HD.X(start.x),HD.Z(start.y),mx,mz)&&HD.clear(s.map,mx,mz,vx,vz)){
          start=HD.screen(mx,mz);stops.push(start);break
        }
      }
    }
    stops.push(end);start=end;
  }
  return stops;
}
function journeyTo(p){
  if(!p)return;
  const meet=person(p);
  if(p.id&&rangeTo(p)<(meet?132:117)&&reachable(p)){interact(p.id);return}
  const point=meet?meeting(p):p;
  const end=HD.snap(s.map,HD.X(point.x),HD.Z(point.y));
  if(!p.id)for(const other of sites.filter(person)){
    const dx=(end.x-other.x)/90,dz=(end.y-other.y)/49,r=Math.hypot(dx,dz);
    if(r<.73)Object.assign(end,r<.01?meeting(other):HD.snap(s.map,HD.X(other.x)+.76*dx/r,HD.Z(other.y)+.76*dz/r));
  }
  const via=avoidPeople(HD.route(s.map,s,end));
  if(!via.length){toast('此处无法抵达');return}
  target={...end,id:p.id,meet,via};
}
function move(dt){
  let dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
  let dz=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
  if(dx||dz)target=null;
  if(target){
    const obj=sites.find(p=>p.id===target.id);
    if(obj&&(target.meet?rangeTo(target)<2.5:rangeTo(obj)<85)&&reachable(obj)){interact(target.id);return}
    while(target.via.length&&rangeTo(target.via[0])<.01)target.via.shift();
    if(!target.via.length){target=null;walking=false;return}
    dx=target.via[0].x-s.x;dz=(target.via[0].y-s.y)*90/49
  }
  const len=Math.hypot(dx,dz);
  walking=false;if(!len){pace=0;return}
  const run=!!(keys.has('shift')||target);
  const angle=Math.atan2(dx,dz);
  if(Number.isFinite(s.heading)&&Math.cos(angle-s.heading)<-.52)pace*=.25;
  pace+=(1-pace)*(1-Math.exp(-dt*21));
  runMix+=(Number(run)-runMix)*(1-Math.exp(-dt*12));
  const x=HD.X(s.x),z=HD.Z(s.y);
  // Shorten the stride on the approach, while crossing the stairs, and on the last landing.
  // Walking takes one tread at a time. A sprint covers two at the same footfall cadence.
  const flat=1.38+.5*runMix;
  cycleLength=HD.strideLength(s.map,x,z,dz/len,runMix);
  const step=Math.min((3.13+2.49*runMix)*(.28+.72*pace)*dt*cycleLength/flat,target?len/90:Infinity);
  const nx=x+dx*step/len,nz=z+dz*step/len;
  let u=x,v=z;
  if(target||HD.clear(s.map,x,z,nx,nz)){u=nx;v=nz}
  else if(HD.clear(s.map,x,z,nx,z)&&dx)u=nx;
  else if(HD.clear(s.map,x,z,x,nz)&&dz)v=nz;
  if(!target)for(const p of sites){
    if(!person(p))continue;
    const px=HD.X(p.x),pz=HD.Z(p.y),r=Math.hypot(u-px,v-pz);
    if(r>=.73||r>=Math.hypot(x-px,z-pz))continue;
    if(r<.001)return;
    const a=px+(u-px)*.73/r,b=pz+(v-pz)*.73/r;
    if(!HD.clear(s.map,x,z,a,b))return;
    u=a;v=b
  }
  const stride=Math.hypot(u-x,v-z);if(stride<.000001)return;
  walking=true;walkTime+=stride*90;
  orient(u-x,v-z);
  // The length of a full left/right cycle changes continuously between walk and run.
  gait+=stride/cycleLength;
  const heel=Math.floor(gait*2);
  if(heel!==foot){sound.play('step');foot=heel}
  Object.assign(s,HD.screen(u,v));
}
function glow(x,y,r,col,alpha){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
function ellipse(x,y,w,h,color,line=0){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
  if(line){c.lineWidth=line;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function ripples(rect,t){
  if(!rect)return;
  c.save();c.globalCompositeOperation='lighter';
  for(const [x,y,w,h] of rect)for(let i=0;i<60;i++){
    const a=Math.sin(i*84+t*(1.6+i%3))*.5+.5;
    c.fillStyle='rgba(255,229,150,'+(.61*a**5)+')';
    c.fillRect(x+(i*1477)%w+Math.sin(t+i)*4,y+(i*3211)%h,2+11*a,1.7);
  }
  c.restore();
}
function particles(t,color,count=58){
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=color;
  for(let i=0;i<count;i++){
    const m=motes[i],x=(m.x+t*(m.r*6+4))%1650-25,y=(m.y+900-(t*(m.r*4+3))%900)%900+Math.sin(t+m.phase)*9;
    c.globalAlpha=.12+.53*(.5+.5*Math.sin(t*1.42+m.phase))**2;
    if(i%7)ellipse(x,y,m.r,m.r,color);
    else {c.fillRect(x-m.r*2,y,4*m.r,1.6);c.fillRect(x,y-m.r*2,1.6,4*m.r)}
  }c.restore();
}
function scenery(t,dt){
  if(land==='arena'||maps[land]){
    c.clearRect(0,0,W,H);
    if(land==='arena')return drawBattle(t,dt);
    const list=mode==='map'?sites:siteList();
    const pair=mode==='talk'?conversation:null;
    const team=membersAt(s.stage),leader=team.includes(s.leader)?s.leader:'lu';
    stage3D.paint(land,{...s,leader,followers:team.filter(id=>id!==leader),distance:walkTime/90,walk:walking,gait,runMix,cycleLength,speaker:pair?.speaker,partner:pair?.partner?.id,partnerPoint:pair?.partner},list,t,dt);
    if(mode==='map'){
      placeTags();
      if(target)drawTrail();
      if(target&&!target.id){const end=stage3D.project(target.x,target.y);ellipse(end.x,end.y,17+Math.sin(t*7)*3,8,'#ffe4ad',2)}
    }
    return;
  }
  c.drawImage(img[land],0,0,W,H);
  if(land==='overture'){
    glow(786,415,158,'#ffb353',.27+.045*Math.sin(t*1.4));
    glow(1281,381,48,'#27ffe1',.4+.25*Math.sin(t*2.4));
    ripples([[710,491,165,287]],t);
  }else{
    ripples([[540,585,300,264]],t);
    if(mode==='end')homecoming(t)
  }
  particles(t,'#ffe59b',78);
}
let lastFrame=0;
function render(ts){
  now=ts/1000;
  const dt=Math.min(.05,now-lastFrame);lastFrame=now;
  if(!document.hidden){
    if(mode==='map')move(dt);
    if(!['load','title','drills','crew','report','techniques','study','loadMenu','saveMenu','settings','end','journal','echoes','chart','netlist','inspection','help','question'].includes(mode))s.elapsed+=dt;
    scenery(opts.motion?now:0,dt);revealScene();
  }
  requestAnimationFrame(render);
}
async function boot(){
  $('load').insertAdjacentHTML('afterbegin',crest);
  const all=[...HD.textures,'ray','overture','dawn','duellists','guardians','residents','pilotFace','pilotField','kidFace','merchantFace','owlFace','luFace','qiFace','captainFace','kid','qi','merchant','captain','owl','jelly','bug','dragon','traveller','companions'];
  let loaded=0;
  await Promise.all(all.map(async name=>{
    let a=img[name]=new Image();a.src=asset(name);await a.decode();document.querySelector('progress').value=++loaded/all.length;
  }));
  stage3D=HD.create($('stage'),img,opts);
  $('load').remove();toolbar();title();requestAnimationFrame(render);
}
