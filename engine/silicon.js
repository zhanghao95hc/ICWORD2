import {bezel,pinnacle,portal} from './joinery.js';
import * as T from 'three';
import {PI,TAU} from './materials.js';

// Brass inlays, moving conductors and the physical instruments share the same
// three-dimensional coordinates as the districts. State is sampled on each
// frame because a district can be cached while the player solves another one.
const gold=0xeaba66, copper=0xb76239, brass='brass', ink=0x112534, porcelain=0xffedbc,
  mint=0x47ffdf, blue=0x71baff, amber=0xffbc48, red=0xff4f46;
const front=[PI/2,0,0],none=[0,0,0];
const {cos,sin}=Math;
const blink=(t,n=0)=>.23+.76*(.5+.5*cos(t-n))**6;
const call=t=>{const k=t%3.2;return k<.72?k%.24<.12:k>.88&&k<1.45};
function tools(a){
  const bulbs=[];
  const light=(x,y,z,w,h,d,value,rz=0)=>bulbs.push({x,y,z,w,h,d,value,rz});
  // One instanced draw for the indicators, including all fifteen DAC plates.
  function finish(){
    if(!bulbs.length)return;
    const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),bulbs.length);
    const obj=new T.Object3D(),c=new T.Color();
    bulbs.forEach(({x,y,z,w,h,d,rz},i)=>{
      obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.z=rz;
      obj.updateMatrix();m.setMatrixAt(i,obj.matrix)
    });
    a.scene.add(m);a.track.push(m);
    a.effects.push((t,s,duel)=>{
      bulbs.forEach(({value},i)=>{
        const v=value(t,s,duel);
        if(Array.isArray(v))c.setHex(v[0]).multiplyScalar(v[1]);
        else c.setHex(v);
        m.setColorAt(i,c)
      });
      m.instanceColor.needsUpdate=true
    })
  }
  function wire(p,q,raise,thick=.04,mat=gold){
    const u=new T.Vector3(...p),v=new T.Vector3(...q);
    const peak=u.clone().lerp(v,.54);peak.y+=raise;
    const arc=new T.QuadraticBezierCurve3(u,peak,v);
    a.put(new T.TubeGeometry(arc,16,thick,6,false),mat,0,0,0);
  }
  function trace(y,points,color=gold,w=.075){
    for(let j=1;j<points.length;j++){
      const [x,z]=points[j-1],[u,v]=points[j],angle=Math.atan2(v-z,u-x);
      a.box((x+u)/2,y,(z+v)/2,Math.hypot(u-x,v-z)+w*.33,.016,w,color,[0,-angle,0],[1,1],0xffffff,false)
    }
  }
  function via(x,y,z,size=.56){
    a.floor(x,z,size,size,'via',1,1,y+.02);
    a.cyl(x,y+.034,z,size*.114,.03,gold,size*.086,8,none,false);
  }
  function chrono(x,y,z,r,speed=1){
    a.cyl(x,y,z-.12,r*1.08,.22,brass,r*1.08,36,front);
    a.put(new T.CircleGeometry(r,48),'chrono',x,y,z+.015);
    a.hoop(x,y,z+.07,r,.038,porcelain);
    a.hoop(x,y,z+.08,r*1.055,.04,copper);
    const needle=a.luminous(new T.BoxGeometry(.04,.78*r,.037).translate(0,.34*r,0),x,y,z+.092,mint);
    a.effects.push((t,s)=>{needle.rotation.z=-t*(typeof speed==='function'?speed(s):speed)});
    a.cyl(x,y,z+.13,.085,.095,gold,.085,12,front)
  }
  function tank(x,y,z,r,h,mode){
    a.cyl(x,y+h*.5,z,r*.88,h*.89,ink,r*.88,20);
    for(const k of [-1,1]){
      a.cyl(x,y+h*(.5+k*.415),z,r,.16,brass,r,24);
      a.hoop(x,y+h*(.5+k*.35),z,r*.93,.032,porcelain,PI/2)
    }
    for(let j=0;j<8;j++){
      const b=j*TAU/8;
      a.cyl(x+r*.91*cos(b),y+h*.5,z+r*.91*sin(b),.041,h*.84,gold);
    }
    for(let j=0;j<9;j++){
      const H=y+h*(.2+j*.073);
      light(x,H,z+.904*r,r*.77,h*.045,.052,(t,s,c)=>{
        const level=mode(t,s,c);
        return level>j?[level<5?red:mint,1.1+.35*sin(t*2+j*.2)]:0x20333c
      })
    }
    a.cyl(x,y+h*.94,z,r*.95,h*.13,brass,r*.48,20);
    a.cyl(x,y+h*1.025,z,r*.36,h*.13,ink,r*.27,12);
    a.glow(x,y+h*.54,z+r,mint,r*2.6,.26)
  }
  return {a,light,wire,trace,via,chrono,tank,finish}
}

// A mechanism eases to its switch position, including on a cached return.
// Reduced motion and the first rendered frame go straight to the correct stop.
function linkage(a,engaged,apply){
  let u;
  a.effects.push((t,s,c,dt)=>{
    const v=Number(engaged(s));
    u=t&&u!=null?T.MathUtils.damp(u,v,5.6,dt):v;
    apply(u)
  })
}
function docks({a,trace,light,wire,via,chrono}){
  // Twin sense rails cross the die in the square. The two gold cables over the
  // water are high-loop bond wires, anchored to pads rather than the walkway.
  a.floor(0,.95,4.39,4.39,'die',1,1,.07);
  a.floor(0,6.2,3.52,2.4,'indigo',2,1,.021);
  for(const k of [-1,1]){
    for(let i=0;i<4;i++){
      const x=k*(1.26+i*1.71);
      a.floor(x,9.06,1.61,2.79,'indigo',1,1,.018);
      a.floor(x,10,1.01,1.01,'bond',1,1,.032);
      const p=[x,.07,10.16],q=[x*1.15,-.18,12.04];
      wire(p,q,1.47+.16*i,.047,gold);
      a.box(q[0],-.51,q[2],1.02,.6,1,brass);
      a.floor(q[0],q[2],.94,.94,'bond',1,1,-.198);
      trace(.04,[[x,9.48],[x,8.74],[x-k*.26,8.48],[.55*k,8.48]],gold,.045)
    }
    for(const [i,x] of [.36,.68,1,1.32].entries()){
      trace(.054,[[x*k,3.15],[x*k,6.73-i*.23],[(x+.61)*k,7.34-i*.23],[k*(3.08+.32*i),7.34-i*.23],[k*(4.3+.32*i),6.12-i*.23],[k*(4.3+.32*i),5.05]],i%2?copper:gold,.078)
    }
    for(let i=0;i<13;i++)light(k*.365,.072,3.42+i*.31,.066,.025,.15,(t,s)=>[s.stage>1?mint:amber,blink(-t*4,i*.72)*1.6]);
    via(k*4.98,.05,6.13,.86);
    for(const z of [-1.31,3.21]){
      trace(.045,[[2.21*k,z],[4.9*k,z],[5.5*k,z+.5],[9.04*k,z+.5]],gold,.063);
      via(k*9.04,.044,z+.5,.45)
    }
    for(let i=0;i<4;i++){
      const x=k*(2.48+i*.68);
      trace(.042,[[x,-1.27],[x,-1.89],[x+k*.32,-2.21]],copper,.054);
      a.floor(x+k*.32,-2.22,.31,.31,'bond',1,1,.058)
    }
    // Rebuild the two street façades as analogue input stations.
    const X=5.57*k;
    for(const u of [-1,1]){
      const x=X+u*2.72;
      a.box(x,2.74,-2.71,.31,5.31,.27,brass);
      for(let i=0;i<8;i++)light(x,1.01+i*.45,-2.552,.11,.28,.038,
        (t,s)=>[s.stage<2?amber:mint,blink(t*3,i*.65)+.12]);
      wire([x,4.74,-2.58],[X+u*.97,4.16,-2.54],.5,.052)
    }
    for(let i=0;i<6;i++)a.floor(k*(2.17+i*1.23),-10.94,1.17,1.17,i%2?'via':'indigo',1,1,2.44);
    for(let i=0;i<3;i++)trace(2.435,[[1.5*k,-10.21+i*.18],[7.32*k,-10.21+i*.18],[(8.15+i*.2)*k,-11.04],[(8.15+i*.2)*k,-12.67]],gold,.07);
    // Common-mode floats in the high-street fountain.
    const x=k*.79;
    a.cyl(x,3.85,-10.65,.061,2.27,gold);
    const float=a.mesh(new T.CylinderGeometry(.21,.19,.24,14),new T.MeshPhongMaterial({color:gold,emissive:0x8d4611}),x,4,-10.65,true);
    a.effects.push((t,s)=>{float.position.y=3.96+.42*sin(t*2)+(k>0&&s.stage>=1?.39:0)});
    for(let i=0;i<8;i++)a.box(x+k*.16,3.28+i*.22,-10.61,i%2?.13:.27,.035,.05,porcelain)
  }
  // Street lights are fed by the optional reserve circuit. The east
  // transmitter keys the same rhythm as the audio carrier at the receiver.
  for(let i=0;i<7;i++){
    const x=-8.18+i*.86;
    light(x,3.82,-2.075,.46,.135,.04,(t,s)=>[gold,s.reserve==='shore'?(t===0?1.7:1.15+blink(t*2.1,i*.75)):.08]);
    light(-x,3.82,-2.075,.46,.135,.04,(t,s)=>[mint,s.reserve==='signal'?(call(t)||!t?2.2:.32):.08])
  }
  for(let j=0;j<5;j++){
    light(-10.84+(j-2)*.36,5.04,-13.018,.24,.26,.03,(t,s)=>[s.pump>=2?mint:red,s.pump>=2?1.3:blink(4*t,j*.52)+.33])
  }
  chrono(-5.57,4.65,-2.34,1.12,s=>s.stage>=4?2.3:1.15);
  bezel(a,5.57,4.62,-2.204,2.34,2.27,0x144354);
  bezel(a,-10.84,6.43,-13.214,3.51,2.48,0x27534a);
  bezel(a,5.92,7.03,-13.214,3.49,3.5,0x203555);
  a.panel(5.57,4.62,-2.25,2.32,2.27,'register');
  a.panel(-10.84,6.43,-13.26,3.49,2.46,'cell');
  a.panel(5.92,7.03,-13.26,3.48,3.48,'die');
  a.floor(0,-11.04,3.11,3.11,'via',1,1,2.463);
  // The signal follows the same stepped route the player climbs.
  for(let i=0;i<16;i++){
    const z=-3-(i+.5)*5/16;
    for(const k of [-1,1])light(k*1.77,.078+2.4*(i+.5)/16,z,.083,.028,.204,
      (t,s)=>[s.pump>=2?mint:amber,blink(t*4,i*.5)+.26])
  }
}

function divider({a,light,chrono,trace,via}){
  const x=0;
  a.floor(x,1,3.56,3.61,'chrono',1,1,.04);
  for(const k of [-1,1]){
    chrono(3.75*k,3.31,-5.06,1.02,k<0?1.65:.825);
    a.cog(k*1.85,3.36,-5, .64,k*.42);
    trace(.05,[[1.79*k,1],[2.15*k,1],[2.82*k,.33],[3.47*k,.33],[3.47*k,-.82]],gold,.084);
    via(k*2.82,.05,.33,.5)
  }
  const desk=a.mesh(new T.BoxGeometry(.075,2.21,.085).translate(0,-1.08,0),new T.MeshPhongMaterial({color:gold}),0,3.42,-4.19,true);
  const bob=a.mesh(new T.CylinderGeometry(.31,.31,.19,20),new T.MeshPhongMaterial({color:gold,emissive:0x603508}),0,0,0,true);
  bob.rotation.x=PI/2;bob.position.set(0,-2.19,0);desk.add(bob);
  a.effects.push(t=>desk.rotation.z=.24*sin(t*3.3));
  a.cyl(0,.33,-3.82,.73,.64,'walnut',.84,20);
  for(let j=0;j<3;j++){
    const x=[0,-3.75,3.75][j],rate=4/2**j;
    for(let i=0;i<8;i++){
      light(x+(i-3.5)*.2,2.02,-4.38,.147,.12,.05,(t,s)=>[j===0?amber:mint,Math.floor(t*rate)%8===i?2:s.finds.includes('divider')&&i%(1<<j)===0?.68:.07])
    }
  }
}
function customs({a,light,trace,via}){
  for(let i=-1;i<=1;i++){
    const x=i*3.56;
    a.box(x,2.99,-4.94,3.37,3.72,.28,'walnut');
    a.panel(x,2.98,-4.784,3.22,3.55,'register');
    for(let j=0;j<4;j++){
      light(x+(j-1.5)*.802,2.62,-4.74,.34,.065,.042,(t,s)=>s.finds.includes('tickets')&&i===1&&j>=2?[red,1.4]:[amber,(Math.floor(t*2)%4===j?1.5:.14)]);
    }
    a.box(x,4.88,-4.82,3.48,.15,.47,brass)
  }
  for(const k of [-1,1]){
    const x=k*.96;
    a.box(x,.46,1.14,.47,.93,1.44,brass);a.box(x,.97,1.14,.49,.14,1.47,'walnut');
    a.floor(x,1.14,.45,1.36,'bond',1,3,1.055);
    light(x,.72,1.884,.325,.12,.04,t=>[k<0?amber:mint,call(t+k*.18)?1.22:.11]);
    for(let i=0;i<6;i++){
      const z=-3.65+i*.58;
      trace(.056,[[.38*k,z],[1.93*k,z]],i%2?gold:copper,.058);via(.39*k,.056,z,.39)
    }
    trace(.062,[[.96*k,-4.38],[.96*k,.4]],gold,.06)
  }
  a.floor(0,6.46,3.62,2.55,'indigo',2,1,-.86)
}

function power({a,light,tank,trace,wire,via}){
  // The service lift rises out of the lower channel after routing power.
  const lift=a.mesh(new T.BoxGeometry(1.85,2.83,.36),new T.MeshPhongMaterial({map:a.tex('lift')}),9.02,-3.06,6.3,true);
  linkage(a,s=>s.pump>=4,u=>{lift.position.y=-3.03+2.96*u});
  for(const k of [-1,1]){
    a.cyl(9.02+k*.96,-.38,6.31,.087,3.16,brass);
    light(9.02+k*.96,1.24,6.31,.2,.15,.2,(t,s)=>s.pump>=4?mint:amber)
  }
  // Board-mounted reservoir banks on either side of the two water wheels.
  for(const k of [-1,1]){
    for(let i=0;i<3;i++){
      const x=k*(7.59+i*1.09);
      tank(x,-.27,-3.81,.49,3.66+i*.83,(t,s)=>s.pump>=2?8+sin(t*2):5+3.6*cos(t*2-i*.6));
      wire([x,3.43+i*.86,-3.81],[k*5.37,2.6,-4.44],2.1+i*.11,.068)
    }
    a.panel(k*4.87,.69,-2.084,1.86,1.12,'cell');
    for(let i=0;i<4;i++){
      const x=k*(2.37+i*1.34);
      via(x,.027,1.82,.88);
      trace(.043,[[x,1.41],[x,.62],[x+.29*k,.33],[x+.29*k,-.4]],gold,.078)
    }
    for(let i=0;i<10;i++){
      const z=3.38+2.72*(i+.5)/10,y=.069-1.5*(i+.5)/10;
      light(k*.91,y,z,.16,.026,.21,(t,s)=>[s.pump>=2?mint:red,blink(t*(s.pump>=2?4:2),i*.78)+.17])
    }
  }
  for(const [j,z] of [-.52,.53].entries()){
    a.floor(0,z,19.68,.74,'indigo',18,1,.022);
    trace(.047,[[-9.82,z],[9.82,z]],j?0x42646a:copper,.26);
    for(const k of [-1,1])trace(.043,[[-9.6,z+.241*k],[9.6,z+.241*k]],gold,.042);
    for(let i=0;i<36;i++)light(-9.29+.53*i,.067,z,.44,.022,.084,(t,s)=>{
      const ok=s.pump>=2;
      const dim=!ok&&i>18?Math.max(.14,.8+.65*sin(2*t)):.94;
      return [ok?(j?blue:mint):j?0x907380:red,dim*(.25+blink(t*(ok?5:2),(j?-i:i)*.47)*1.3)]
    })
  }
  for(let i=0;i<9;i++){
    const x=(i-4)*2.06;
    a.floor(x,7.65,2,2.09,'indigo',1,1,-1.458);
    light(x,-1.429,7.65,1.80,.015,.11,(t,s)=>[s.reserve==='shore'?gold:mint,s.pump>=4?blink(t*4*(s.reserve==='shore'?-1:1),i)+.3:.12])
  }
  a.floor(0,10.34,1.61,1.61,'via',1,1,-1.465);
  for(let j=0;j<5;j++)a.box(.21*j-1.96,-1.29+j*.055,11.34,.09,.36+j*.11,.19,gold)
}
function sampler({a,light,trace,via,wire}){
  a.floor(1.2,-.62,3.58,1.77,'ivory',2,1,.023);
  a.floor(1.2,-.62,3.28,1.47,'die',1,1,.038);
  // The two halves open away from the threshold when the DAC code latches.
  for(const k of [-1,1]){
    const paddle=a.mesh(new T.BoxGeometry(1.07,.14,.17).translate(-k*.535,0,0),new T.MeshPhongMaterial({color:gold}),7.49+k*1.08,1.52,-1.16,true);
    a.cyl(7.49+k*1.08,1.52,-1.06,.18,.19,brass,.18,10,front);
    linkage(a,s=>s.stage>=5,u=>{paddle.rotation.z=-k*u*1.45});
    light(7.49+k*.27,3.17,-1.18,.42,.144,.065,(t,s)=>s.stage>=5?mint:amber)
  }
  // A differential DAC with bottom-plate switching, laid out in 8:4:2:1 groups.
  a.box(1.19,.216,1.93,2.09,.433,.87,'walnut');
  a.box(1.19,.46,1.93,2.16,.06,.92,brass);
  const starts=[.25,1.25,1.77,2.08];
  for(let i=0;i<4;i++){
    const n=8>>i;
    for(let j=0;j<n;j++){
      const x=starts[i]+.113*j;
      a.floor(x,1.93,.106,.7,'bond',1,1,.494);
      light(x,.51,1.93,.069,.022,.43,(t,s)=>[i%2===0?mint:gold,s.stage>=5?(i%2?.035:1.46):blink(t*3,i*1.45)+.08])
    }
  }
  for(let i=0;i<4;i++){
    const x=3.09+i*.678;
    for(let j=0;j<(8>>i);j++){
      const y=1.12+j*.437;
      a.box(x,y,-3.86,.56,.405,.23,brass);
      a.panel(x,y,-3.73,.51,.35,'bond');
      light(x,y,-3.71,.36,.184,.022,(t,s)=>[i%2?gold:mint,s.stage>=5?(i%2?.025:1.55):.11+blink(t*3,i*1.4)]);
    }
    trace(.048,[[x,-3.08],[x,.79-i*.186],[x-.49,1.28-i*.186],[1.48+i*.13,1.28-i*.186],[1.48+i*.13,1.51]],gold,.049);
    via(x,.035,-2.96,.38)
  }
  for(const k of [-1,1]){
    wire([1.2+k*1.04,.87,-2.82],[1.2+k*1.96,2.25,-3.85],.86,.044);
    trace(.052,[[-5.32+k*.21,-1.28],[-5.32+k*.21,.7],[-4.39+k*.21,1.63],[-1.24+k*.21,1.63],[-.6+k*.21,1.03],[-.6+k*.21,-.41],[.17+k*.21,-1.18]],gold,.062);
    for(let j=0;j<6;j++){
      a.floor(k*(1.21+j*1.24),8.19,1.16,1.31,j%2?'via':'indigo',1,1,-1.35)
    }
  }
  // Below the scope: one period of the folded waveform, then three periods.
  for(let i=0;i<48;i++){
    const x=-7.58+i*.145;
    for(let j=0;j<2;j++){
      const y=2.74+j*.57+sin(i*TAU*(j?3:1)/47)*.19;
      light(x,.057,y,.107,.022,.06,(t,s)=>[j?mint:amber,(s.stage>=4?j:!j)?1.15:.13])
    }
  }
}
function clockTree({a,light,trace,via,chrono,wire}){
  // Pivot about the west hinge. Only the bridge moves. The lift landing
  // remains visible across the channel even when not on the route map.
  const span=a.mesh(new T.BoxGeometry(3.6,.18,2.2).translate(1.8,-.09,0),new T.MeshPhongMaterial({map:a.tex('indigo')}),12,.02,3.73,true);
  linkage(a,s=>s.stage>=6,u=>{span.rotation.z=(1-u)*1.38});
  const plates=new T.PlaneGeometry(3.53,1.89);
  for(const [i,u] of plates.attributes.uv.array.entries())plates.attributes.uv.array[i]=u*(i%2?2:4);
  const pads=a.mesh(plates,new T.MeshPhongMaterial({map:a.tex('via'),shininess:24}),1.8,.014,0);
  pads.rotation.x=-PI/2;span.add(pads);
  a.cyl(12,0,3.73,.117,2.54,brass,.117,12,front);
  for(const k of [-1,1]){
    a.cyl(12,0,3.73+k*1.28,.21,.2,gold,.21,10,front);
    a.hoop(12,0,3.73+k*1.386,.156,.031,ink);
    const rail=a.mesh(new T.BoxGeometry(3.49,.024,.058),new T.MeshBasicMaterial({color:gold}),1.8,.028,k*.78);
    span.add(rail);
    a.effects.push((t,s)=>rail.material.color.setHex(s.stage>=7?mint:gold).multiplyScalar(.44+blink(t*3,0)))
  }
  for(const k of [-1,1]){
    const edge=a.mesh(new T.BoxGeometry(3.6,.12,.091),new T.MeshPhongMaterial({color:gold}),1.8,.03,k*1.012,true);
    span.add(edge);
    for(const x of [11.94,15.62]){
      a.cyl(x,-.73,3.73+k*1.15,.14,4.3,brass);
      a.cyl(x,1.51,3.73+k*1.15,.22,.17,gold);
      light(x,1.71,3.73+k*1.15,.19,.22,.19,(t,s)=>s.stage>=6?mint:amber)
    }
    wire([11.94,1.49,3.73+k*1.15],[15.62,1.49,3.73+k*1.15],-1.67,.047,brass)
  }
  a.box(16.95,-1.6,3.655,2.7,3.18,3.41,'moss');
  a.floor(16.95,3.655,2.7,3.41,'via',1,1,.012);
  a.box(16.95,2.6,1.52,2.91,6.54,.85,'indigo');
  a.panel(16.95,1.82,1.97,2.44,3.6,'lift');
  a.arch(16.95,2.39,2.03,1.21,'brass');
  portal(a,16.95,2.39,2.14,1.21,0x235754);
  for(const k of [-1,1]){
    a.box(16.95+k*1.35,2.94,1.95,.157,5.85,.232,'wood');
    for(const h of [.38,2.41,3.82,5.68])a.box(16.95+k*1.35,h,1.98,.29,.145,.33,brass)
  }
  a.box(16.95,5.96,1.51,3.28,.19,1.41,'greenroof', [.22,0,0],[2,1]);
  chrono(16.95,4.66,2.14,.91,s=>s.stage>=7?2.5:0);
  for(const k of [-1,1]){
    a.plant(16.86+k*.98,-.46,5.43,1.7,'ivy',false);
    a.plant(17.07+k*.57,.22,5.22,.91,k<0?'pink':'grass',false)
  }
  a.lantern(18.09,.03,5.16,1,1.53,true);
  a.rail(15.7,18.2,5.32,0,true,.48);
  // The common clock source feeds both banks.
  a.cyl(0,-.06,1.48,.73,1.78,brass,.6,16);
  a.cyl(0,1.14,1.48,.35,1.27,'slate');
  chrono(0,1.77,1.94,.99,s=>.72+s.relay.length*.52);
  a.cog(0,1.76,1.35,1.31,.28);
  for(const k of [-1,1]){
    a.beam([0,1.7,1.43],[k*2.84,1.7,1.43],.105,brass);
    for(const z of [-3.44,3.72]){
      a.beam([k*2.84,1.7,1.43],[k*2.84,1.7,z],.092,brass);
      a.beam([k*2.84,1.7,z],[k*4.66,1.7,z],.074,gold);
      a.cyl(k*2.84,-.12,z,.22,3.74,'slate');
      a.cyl(k*2.84,1.7,z,.36,.27,brass);
      light(k*2.84,1.96,z,.27,.28,.27,(t,s)=>[s.relay.length===3?mint:amber,blink(t*4,z<0?0:1.9)+.3])
    }
    for(const [x,z,h,index] of (k===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]])){
      chrono(x,h+3.14,z-.27,.88,s=>s.relay.length===3?2.5:s.relay.includes(index)?1.87:.27);
      for(const sign of [-1,1]){
        a.beam([x+sign*.61,h,z-.23],[x+sign*.61,h+2.74,z-.23],.057,gold);
        light(x+sign*.61,h+1.58,z-.14,.067,1.75,.066,(t,s)=>[s.relay.length===3?blue:s.relay.includes(index)?gold:mint,.4+blink(t*4,s.relay.length===3?0:index)*1.36])
      }
    }
    wire([0,2.31,1.39],[k*4.11,3.28,-6.38],2.48,.044);
    for(const [z,h,w] of [[5.91,0,5],[-8,2.1,4]]){
      if(k===1)a.floor(0,z,w*2,1.52,'indigo',w*2,1,h+.027);
      trace(h+.05,[[-w,z+k*.49],[w,z+k*.49]],gold,.085);
      for(let i=0;i<w*2;i++){
        const x=i-w+.5;
        if(k===1)via(x,h+.046,z,.68);
        light(x,h+.064,z+k*.49,.48,.015,.047,(t,s)=>[s.stage>=6?mint:amber,.13+blink(t*4,k*(i-w)*.95+(h?1.2:0))])
      }
    }
    a.floor(8*k,3.04,3.67,3.67,'chrono',1,1,.042);
  }
  for(let i=0;i<3;i++)a.floor(0,2.4+i*.77,.75,.75,'via',1,1,.04)
}
function crown({a,light,wire,trace,via}){
  a.floor(0,4,3.54,3.54,'die',1,1,.071);
  for(let j=0;j<8;j++){
    const phi=TAU*j/8,x=3.1*cos(phi),z=4+3.1*sin(phi);
    a.floor(x,z,.9,.9,'bond',1,1,.04);
    light(x,.07,z,.42,.023,.42,(t,s)=>[s.checked?mint:gold,s.checked?1.5:.12+blink(t*3,j*.78)])
  }
  for(const k of [-1,1]){
    const x=4.32*k;
    for(let j=0;j<4;j++){
      const x=k*(2.45+j*1.28);
      const h=6.73-.49*j;
      a.box(x,h,-16.41,1.16,3.94,.38,'brass');
      a.panel(x,h,-16.193,.99,3.52,'indigo');
      pinnacle(a,x,h,-16.164,1.14,3.93);
      const number=k<0?4-j:5+j;
      // Enamel seven-segment indices are geometry, legible at any scale.
      const bars=['','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg'][number];
      for(const [i,[u,v]] of [[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries()){
        if(!bars.includes('abcdefg'[i]))continue;
        a.box(x+u*.15,h+1.27+v*.263,-16.107,u?.054:.3,u?.233:.05,.05,porcelain)
      }
      for(let u=0;u<4;u++)light(x,h-1.28+u*.58,-16.14,.56,.416,.04,(t,s)=>[s.checked?mint:k>0?amber:blue,s.checked?(call(t-number*.12+3.2)?2:.59):.19+blink(t*2,j*.43+u*.64)]);
      wire([x,h+1.98,-16.4],[.35*k,7.17,-16.33],2.11+.36*j,.047,gold);
      trace(3.446,[[x,-15.2],[x,-13.64],[x*.8,-12.46],[1.07*k,-12.46]],gold,.057)
    }
    for(let j=0;j<4;j++)via(k*(2.2+j*1.23),1.843,-5,.75);
    for(let i=0;i<3;i++)trace(.046,[[1.77*k,4+i*.21],[x,4+i*.21],[x+k*.64,3.36+i*.21],[7.42*k,3.36+i*.21],[7.42*k,1.25]],gold,.083)
  }
  for(let i=0;i<8;i++){
    const x=4.69+i%4*.54,z=-6.27+.52*Math.floor(i/4);
    a.floor(x,z,.51,.5,i%4===0||i%4===3?'via':'bond',1,1,1.842);
    light(x,1.86,z,.153,.018,.153,(t,s)=>[s.trim?mint:gold,s.trim?1.38:.21])
  }
  a.floor(0,-13.29,3.67,3.67,'chrono',1,1,3.46);
  for(let i=0;i<11;i++)light(0,1.88+1.6*(i+.5)/11,-8-3*(i+.5)/11,.87,.03,.09,(t,s)=>[s.checked?mint:gold,.23+blink(t*3,i*.56)])
}

// The combat camera faces north. Leave clear space in the middle for actors,
// telegraphs and hit flashes; animate the environment behind the combat line.
function arenas({a,light,wire,tank,chrono,via,trace}){
  const foe=c=>c?.foes?.find(f=>f.pic===a.pic);
  for(const k of [-1,1]){
    if(a.pic==='jelly'){
      for(let i=0;i<4;i++){
        const x=k*(2.24+i*1.34),X=x*1.3;
        a.floor(x,-1.49,1.15,1.34,'bond',1,1,.012);
        a.cyl(X,.18,-5.7,.53,3.31,'indigo',.41,8);
        a.cyl(X,1.87,-5.7,.52,.32,brass,.53,8);
        // Stepped ceramic feedthroughs, a crimp and the gold bond wire.
        for(const j of [-1,1]){
          a.hoop(X,1.86+j*.18,-5.7,.511,.034,porcelain,PI/2);
          a.cyl(X,1.08+j*.19,-5.7,.504,.077,copper,.5,12)
        }
        a.cyl(X,2.065,-5.7,.34,.113,ink,.39,12);
        a.cyl(X,2.12,-5.7,.26,.067,gold,.31,12);
        wire([x,.05,-1.73],[X,2.09,-5.7],1.76+i*.5,.066);
        light(X,2.09,-5.7,.43,.17,.43,(t,s,c)=>[foe(c)?.stun?mint:amber,.29+blink(t*4,i)*1.3])
      }
      trace(.018,[[k*1.41,-1.81],[k*1.41,1.44],[k*2.5,2.53],[k*7,2.53]],gold,.048)
    }else if(a.pic==='ray'){
      for(let i=0;i<3;i++){
        const x=k*(2.26+i*.94);
        tank(x,-.56,-4.58,.44,2.64+i*.89,(t,s,c)=>foe(c)?.stun?9:foe(c)?.phase?6.7+1.8*cos(1.42*t+i*.8):4+4*cos(3*t+i*.73));
        for(const j of [-1,1]){
          a.cyl(x+j*.245,.77+i*.445,-4.19,.037,1.31+i*.5,copper,.036,6);
          for(let n=0;n<5;n++)a.box(x+j*.219,(2.64+i*.89)*(.18+n*.157)-.56,-4.141,.108,.033,.077,gold)
        }
        a.cyl(x,2.11+i*.89,-4.58,.232,.083,porcelain,.193,10);
        wire([x,2.12+i*.89,-4.58],[k*1.16,3.5,-6],1.42+i*.51,.052)
      }
      for(let j=0;j<5;j++)via(k*(1.47+j*.97),0,-1.67,.68)
    }else if(a.pic==='bug'){
      const x=4.88*k;
      a.cyl(x,1.88,-5.24,.19,6,'indigo');
      chrono(x,3.8,-5,1.26,k>0?1.65:3.3);
      for(let j=0;j<12;j++){
        const angle=j*PI/6;
        a.box(x+1.34*cos(angle),3.8+1.34*sin(angle),-4.94,.184,.087,.103,j%3?gold:porcelain,[0,0,angle])
      }
      a.cyl(x,3.8,-4.85,.16,.12,brass,.139,10,front);
      light(x,3.8,-4.767,.147,.147,.058,()=>[mint,1.42],PI/4);
      wire([x,4.83,-5.22],[1.38*k,1.32,-5.28],2.88,.055);
      for(let i=0;i<9;i++){
        const X=k*(1.38+i*.39),y=1.33+i*.32;
        a.box(X,y,-5.26,.39,.16,.6,brass);
        light(X,y+.11,-4.96,.23,.08,.1,(t,s,c)=>[mint,blink(t*5,i*.74+(k<0&&!foe(c)?.stun?2:0))*1.8])
      }
    }else if(a.pic==='dragon'){
      for(let i=0;i<4;i++){
        const x=k*(2.26+i*1.28),h=4.97-i*.72,z=-7.03+i*.48;
        a.box(x,h*.5,z,1.11,h,.52,brass);
        a.panel(x,h*.5,z+.283,.96,h-.23,'indigo');
        pinnacle(a,x,h*.5,z+.295,1.09,h);
        wire([x,h+.48,z],[k*.34,6.4,-9.66],3+i*.46,.047);
        // Paired gold rails and crystal inserts form each comparator ladder.
        for(const side of [-1,1]){
          a.box(x+side*.345,h*.5,z+.324,.034,h*.72,.062,gold);
          for(const edge of [.14,.86])a.box(x+side*.345,h*edge,z+.363,.092,.092,.062,porcelain,[0,0,PI/4])
        }
        for(let j=0;j<5;j++){
          const y=h*(.2+j*.15);
          a.box(x,y,z+.324,.68,.255,.089,copper);
          a.box(x,y,z+.376,.632,.214,.061,ink);
          for(const side of [-1,1]){
            a.box(x+side*.31,y,z+.416,.09,.09,.052,gold,[0,0,PI/4]);
            a.box(x+side*.133,y,z+.427,.224,.154,.046,brass)
          }
          light(x,y,z+.467,.46,.113,.052,(t,s,c)=>{
            const b=foe(c);
            return [b?.stun?mint:b?.phase===2?red:b?.phase===1?gold:blue,.17+(b?.phase===1&&j===2?.015:blink(t*3,b?.phase===2?i*1.51+k*1.18:i*.79+j*.4))*1.8]
          });
          a.box(x,y,z+.51,.153,.153,.046,gold,[0,0,PI/4]);
          light(x,y,z+.55,.103,.103,.046,(t,s,c)=>[foe(c)?.stun?mint:porcelain,.48+blink(t*3,i*.79+j*.4)],PI/4)
        }
      }
      for(let i=0;i<6;i++){
        const r=i*.41+.6;
        via(k*6.17*sin(r),-.004,6.17*cos(r),.98)
      }
    }
  }
}

const systems={quay:docks,clock:divider,customs,vault:power,lab:sampler,pass:clockTree,spire:crown,arena:arenas};
export function silicon(a){
  const g=tools(a);
  systems[a.key](g);
  g.finish()
}
