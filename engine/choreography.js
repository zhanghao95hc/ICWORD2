// Clip times are in seconds. The game clock, impact events and shader paths use the same marks.
const sat=x=>Math.max(0,Math.min(1,x));
export function ease(x,a,b){const t=sat((x-a)/(b-a));return t*t*(3-2*t)}
export function choreography(kind,count=1,protectedHit=false){
  const assist=kind==='assist',heavy=kind==='surge',counter=assist||kind==='strike'||heavy;
  const duet=kind==='duet',spread=kind==='spread';
  const support=['guard','heal','rescue'].includes(kind),sync=duet||kind==='sync';
  const contact=assist?.347:duet?.666:spread?.584:heavy?.695:sync?.59:counter?.48:support?.355:.515;
  const hits=Array.from({length:count},(_,j)=>contact+j*(duet?.213:sync?.205:.165));
  const end=hits.at(-1)+(assist?.282:heavy||sync?.485:support?.36:.41);
  return {kind,counter,heavy,support,sync,duet,spread,protectedHit,contact,hits,end};
}
export function sampleDuel(clip,seconds,motion=true){
  const {kind,counter,heavy,support,sync,duet,spread,protectedHit,hits,contact,end}=clip||{};
  let u=clip?Math.min(seconds,end):0;
  const last=hits?.at(-1)||0;
  // A short compression of pose time, paid back before the next contact.
  // Hit registration and the UI always run on wall time.
  if(motion&&!support&&clip){
    const pause=heavy||sync?.057:.041;
    const d=u-hits.findLast(mark=>mark<=u);
    if(d<.155)u-=Math.min(d,pause)*.88*(1-ease(d,pause,.155));
  }
  const age=hits?.map(mark=>u-mark)||[];
  const peak=Math.max(0,...age.map(d=>d<0?0:1-ease(d,0,.175)));
  const kick=Math.max(0,...age.map(d=>ease(d,-.005,.055)*(1-ease(d,.078,.329))));
  const rise=contact-(support?.11:heavy?.315:.248);
  const ready=clip?ease(u,0,rise-.025)*(1-ease(u,rise-.028,rise+.09)):0;
  const act=clip?ease(u,rise-.062,rise+.028)*(1-ease(u,last+.025,end-.038)):0;
  const drive=clip?ease(u,rise-.052,rise+.122)*(1-ease(u,last+.046,end)):0;
  const charge=clip?ease(u,0,rise+.013)*(1-ease(u,last-.08,end-.085)):0;
  const cover=kind==='guard'?ease(u,0,.205):protectedHit?1-ease(u,last+.11,end):sync?ease(u,last-.03,end-.02):0;
  // Repeat the accent at each switching instant.
  const throwAt=age.map(age=>age+(heavy?.315:.248));
  const impulse=Math.max(0,...throwAt.map(t=>ease(t,-.055,.032)*(1-ease(t,.04,.14))));
  const follow=Math.max(0,...throwAt.map(t=>ease(t,.016,.094)*(1-ease(t,.112,.214))));
  return {kind:kind||'idle',counter,heavy,support,sync,duet,spread,protectedHit,hits,contact,end,age,u,last,rise,ready,act,drive,
    charge,cover,peak,kick,impulse,follow,motion}
}

// Use absolute clip times so a slow frame cannot accumulate camera drift. Ease from
// the casting side into the target, then return to the same continuous idle orbit.
export function duelCamera(f,t,room){
  const shot={x:0,y:1.165,distance:room.distance,yaw:room.yaw,angle:room.angle,focus:.42,roll:0};
  if(!f.motion)return shot;
  const intro=1-ease(f.intro??1,.04,.94);
  shot.yaw+=.029*Math.sin(t*.465)-intro*.085;
  shot.distance+=.132*Math.cos(t*.639)+1.68*intro;
  shot.angle+=.43*Math.sin(t*.52)+intro*2.8;
  if(f.kind==='idle')return shot;
  const stop=f.tech==='gate',aid=f.support&&!stop;
  const dir=f.counter?-1:1,big=f.heavy||f.sync;
  const n=f.units?.length??1,slot=id=>Math.max(0,f.units?.findIndex(m=>m.id===id)??0);
  const group=f.targets.length>1;
  const focus=f.foes.find(e=>e.id===(f.counter?f.source:f.targets[0]));
  const fromWing=focus?.slot>0;
  const source=f.counter?(fromWing?-.42:-.82):f.duet?.73:.58+.28*slot(f.actor);
  const aim=f.counter||aid?f.targets?.length>1?.82:.57+.37*slot(f.targets?.[0]):group?-.62:fromWing?-.38:-.91;
  const fade=1-ease(f.u,f.last+.083,f.end);
  const ramp=ease(f.u,0,f.rise+.028)*fade;
  const shift=ease(f.u,f.rise-(f.support?.098:.033),f.contact-.012);
  const punch=ease(f.u,f.contact-.109,f.contact+.012)*(1-ease(f.u,f.last+.03,f.end-.055));
  const sweep=f.duet?Math.sin(Math.PI*ease(f.u,.082,f.last+.178))*fade:0;
  const kick=aid?0:f.age.reduce((sum,d)=>d<0?sum:sum+Math.sin(d*83)*Math.exp(-d*18),0)*fade;
  const crane=({edges:2.27,reserve:-1.35,dedup:2.88,bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83})[f.tech]??.68;
  const pan=source+(aim-source)*shift;
  shot.x+=.115*sweep+ramp*(pan>0?pan*.65:pan*.93)+kick*dir*(big?.146:.083);
  shot.y+=ramp*(f.pic==='jelly'?.056:.066)+kick*.067;
  shot.distance-=ramp*(group?.62:1.04)+punch*(f.duet?.69:.39)+.14*Number(n===1)*ramp;
  shot.distance+=.77*sweep+ramp*(f.pic==='bug'?.71:f.pic==='ray'?.33:0);
  shot.angle+=sweep*2.54+Number(f.spread)*ramp*2.35;
  if(f.pic==='jelly'&&f.counter){shot.y+=ramp*.05;shot.distance+=ramp*.91}
  shot.yaw+=.051*sweep+dir*ramp*(.087-.132*shift)+kick*.003;
  shot.angle+=ramp*(crane*(1-.61*shift)+.56*shift);
  shot.focus+=ramp*(f.counter||aid?(1-slot(f.targets?.[0]))*.59:group?-.18:focus?.slot===2?-1.52:fromWing?.83:-.17);
  shot.roll=dir*(.012*kick+(aid?0:.012*ramp*(1-1.61*shift)));
  return shot;
}
