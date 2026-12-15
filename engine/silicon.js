import {bayWorks,laneWorks} from './banks.js';
import {contracts,prototypes,beacon} from './islands.js';
import {drive} from './props.js';
import {inlays,socket,roundel} from './inlay.js';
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
    const previous=new T.Color();
    a.effects.push((t,s,duel,dt)=>{
      const response=t&&a.key!=='arena'&&m.instanceColor?Math.exp(-23*dt):0;
      bulbs.forEach(({value},i)=>{
        const v=value(t,s,duel);
        if(Array.isArray(v))c.setHex(v[0]).multiplyScalar(v[1]);
        else c.setHex(v);
        if(response){m.getColorAt(i,previous);c.lerp(previous,response)}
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
  function chrono(x,y,z,r,speed=1,reference){
    a.cyl(x,y,z-.12,r*1.08,.22,brass,r*1.08,36,front);
    a.put(new T.CircleGeometry(r,48),'chrono',x,y,z+.015);
    a.hoop(x,y,z+.07,r,.038,porcelain);
    a.hoop(x,y,z+.08,r*1.055,.04,copper);
    const needle=a.luminous(new T.BoxGeometry(.04,.78*r,.037).translate(0,.34*r,0),x,y,z+.092,mint);
    if(typeof speed==='function')drive(a,needle,s=>-speed(s),reference);
    else a.effects.push(t=>needle.rotation.z=-t*speed);
    a.cyl(x,y,z+.13,.085,.095,gold,.085,12,front);
    return needle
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
  if(a.key==='arena')return {a,light,wire,trace,via,chrono,tank,finish};
  return {a,light,wire,trace:inlays(a),via:(...p)=>socket(a,...p),chrono,tank,finish}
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
  beacon(a);
  // Inlaid sense pair from the harbour clock, down the centre jetty and
  // along its crossbeam. Only the bonded leads extend over the sea.
  roundel(a,0,.025,.95,2.07,'compass');
  for(const k of [-1,1]){
    const at=(x,z)=>[k*x,z];
    for(const i of [0,1]){
      const lane=.61+i*.34;
      trace(.035+i*.002,[at(lane,2.65),at(lane,7.79-i*.19),at(lane+.44,8.23-i*.19),at(6.48,8.23-i*.19)],i?copper:gold,.067);
      via(k*lane,.038,4.89,.37)
    }
    for(let i=0;i<4;i++){
      const x=k*(1.26+i*1.71);
      a.floor(x,9.1,1.58,1.58,'walnut',1,1,.009,0xc2ae94);
      for(const sign of [-1,1])a.box(x+sign*.74,.018,9.11,.054,.027,1.54,brass);
      a.cyl(x,.032,9.96,.523,.067,ink,.49,8);
      a.cyl(x,.079,9.96,.46,.046,brass,.407,8);
      a.floor(x,9.96,.56,.56,'bond',1,1,.108,0xdbb678);
      const q=[x*1.15,-.18,12.04];
      wire([x,.163,9.96],q,1.47+.16*i,.049,brass);
      a.box(q[0],-.51,q[2],1.02,.6,1,brass);
      a.floor(q[0],q[2],.94,.94,'bond',1,1,-.198);
      for(const p of [[x,0,9.96],[q[0],-.31,q[2]]]){
        a.cyl(p[0],p[1]+.132,p[2],.164,.14,copper,.133,10);
        a.hoop(p[0],p[1]+.193,p[2],.131,.025,gold,PI/2)
      }
      trace(.04,[[x,9.56],[x,8.68],[x-k*.32,8.36],[x-k*.32,8.23]],gold,.062);
      via(x-k*.32,.04,8.23,.335)
    }
    // Mooring eyes sit on the timber. The short return never crosses
    // either opening between the three piers.
    trace(.038,[at(4.93,8.04),at(4.93,5.79),at(4.52,5.38),at(4.52,5.03)],copper,.066);
    via(4.93*k,.042,5.89,.52);
    via(6.48*k,.041,8.12,.48);
    // The sill branches actually meet their risers and terminate under
    // the corner pilasters, outside the door steps.
    for(const i of [0,1]){
      const x=2.54+i*.254,end=5.57+2.94*(i?1:-1),z=.58+i*.69;
      trace(.032,[at(1.78,z),...(i?[at(x,z),at(x+.24,z-.24),at(end-.57,z-.24),at(end,z-.81)]:[at(end-.31,z),at(end,z-.31)]),at(end,-2.6)],i?copper:gold,.064);
      via(end*k,.033,-1.68,.42)
    }
    for(const side of [-1,1]){
      const x=5.57*k+side*2.94;
      a.box(x,1.48,-2.645,.135,2.89,.116,brass);
      a.box(x,1.48,-2.566,.064,2.81,.04,ink);
      for(const y of [.16,.64,1.89,2.61]){
        a.box(x,y,-2.612,.214,.118,.194,brass);
        a.box(x,y,-2.493,.083,.083,.048,porcelain,[0,0,PI*.25])
      }
      for(let i=0;i<5;i++)light(x,.82+i*.193,-2.539,.04,.136,.027,
        (t,s)=>[s.stage<2?amber:mint,.17+blink(t*2.5,i*.71)*.83])
    }
    // Carry the fountain overflow along the high street's mosaic border.
    const branch=k<0?10.84:5.92;
    for(let i=0;i<2;i++){
      const z=-10.52-i*.86,x=branch+(i?-.64:.64);
      trace(2.434,[at(1.28,z),at(x-.58,z),at(x,z-.58),at(x,-13.39)],i?copper:gold,.075);
      via(k*x,2.438,-12.67,.46);
      via(k*2.33,2.438,z,.38)
    }
    // Common-mode floats in the high-street fountain.
    const x=k*.79;
    a.cyl(x,3.85,-10.65,.061,2.27,gold);
    const float=a.mesh(new T.CylinderGeometry(.21,.19,.24,14),new T.MeshPhongMaterial({color:gold,emissive:0x8d4611}),x,4,-10.65,true);
    for(const h of [3.52,4.97]){
      a.cyl(x,h,-10.65,.123,.112,copper,.136,10);
      a.cyl(x,h+.074,-10.65,.088,.063,porcelain,.076,10)
    }
    const band=new T.Mesh(new T.CylinderGeometry(.218,.218,.082,14),new T.MeshPhongMaterial({color:ink}));
    float.add(band);
    linkage(a,s=>k>0&&s.stage>=1,offset=>{float.userData.offset=offset});
    a.effects.push(t=>{float.position.y=4.012+.225*sin(t*2)+float.userData.offset*.358});
    for(let i=0;i<8;i++)a.box(x+k*.16,3.28+i*.22,-10.61,i%2?.13:.27,.035,.05,porcelain)
  }
  // Street lights are fed by the optional reserve circuit. The east
  // transmitter keys the same rhythm as the audio carrier at the receiver.
  for(let i=0;i<7;i++){
    const x=-8.12+i*.85;
    for(const k of [-1,1]){
      a.box(x*k,3.19,-2.283,.617,.126,.082,copper);
      a.box(x*k,3.19,-2.23,.5,.093,.032,ink)
    }
    light(x,3.19,-2.2,.389,.061,.035,(t,s)=>[gold,s.reserve==='shore'?(t===0?1.7:1.15+blink(t*2.1,i*.75)):.08]);
    light(-x,3.19,-2.2,.389,.061,.035,(t,s)=>[mint,s.reserve==='signal'?(call(t)||!t?2.2:.32):.08])
  }
  a.box(-10.84,5.42,-13.44,1.37,.172,.11,ink);
  for(let j=0;j<5;j++){
    light(-10.84+(j-2)*.26,5.42,-13.38,.162,.088,.047,(t,s)=>[s.pump>=2?mint:red,s.pump>=2?1.3:blink(4*t,j*.52)+.33])
  }
  chrono(-5.57,4.65,-2.34,1.12,s=>s.stage>=4?2.3:1.15);
  a.hoop(0,2.447,-11.04,1.49,.042,brass,PI/2);
  for(let i=0;i<16;i++){
    const angle=i*TAU/16;
    a.box(1.49*cos(angle),2.457,-11.04+1.49*sin(angle),.17,.037,.079,gold,[0,-angle,0])
  }
  // The signal follows the same stepped route the player climbs.
  for(let i=0;i<16;i++){
    const z=-3-(i+.5)*5/16;
    for(const k of [-1,1]){
      const y=.029+2.4*(i+.5)/16;
      a.box(k*1.77,y,z,.173,.021,.258,brass,none,[1,1],0xffffff,false);
      a.box(k*1.77,y+.014,z,.128,.013,.215,ink,none,[1,1],0xffffff,false);
      light(k*1.77,y+.024,z,.063,.011,.149,(t,s)=>[s.pump>=2?mint:amber,blink(t*4,i*.5)+.21])
    }
  }
}

function divider({a,light,chrono,trace,via}){
  roundel(a,0,.026,.92,1.71,'chrono',0x885230);
  for(const k of [-1,1]){
    trace(.029,[[k*.66,-.46],[k*.66,-2.52],[k*.36,-2.82],[k*.36,-3.31]],copper,.055);
    via(k*.66,.032,-2.51,.36)
  }
  for(const k of [-1,1]){
    chrono(3.75*k,3.31,-5.06,1.02,k<0?1.65:.825);
    a.cog(k*1.85,3.36,-5, .64,k*.42);
    trace(.05,[[1.58*k,1],[2.15*k,1],[2.82*k,.33],[3.47*k,.33],[3.47*k,-.82]],gold,.084);
    via(k*2.82,.05,.33,.5);
    // The smaller clock's arbor is fixed into the cabinet.
    a.cyl(k*2.09,1.71,-5.24,.238,.799,brass,.157,12,front);
    a.cyl(k*1.85,3.36,-5.36,.162,.61,copper,.141,10,front)
  }
  const desk=a.mesh(new T.BoxGeometry(.075,2.21,.085).translate(0,-1.08,0),new T.MeshPhongMaterial({color:gold}),0,3.42,-4.19,true);
  const bob=a.mesh(new T.CylinderGeometry(.31,.31,.19,20),new T.MeshPhongMaterial({color:gold,emissive:0x603508}),0,0,0,true);
  bob.rotation.x=PI/2;bob.position.set(0,-2.19,0);desk.add(bob);
  a.effects.push(t=>desk.rotation.z=.24*sin(t*3.3));
  a.cyl(0,.33,-3.82,.73,.64,'walnut',.84,20);
  for(let j=0;j<3;j++){
    const x=[0,-3.75,3.75][j],rate=4/2**j;
    a.box(x,2.02,-4.57,1.81,.26,.289,'walnut');
    for(const k of [-1,1]){
      a.box(x,2.02+k*.104,-4.399,1.81,.035,.093,brass);
      a.beam([x+.84*k,2.02,-4.53],[x+.84*k,1.74,-5.67],.051,copper)
    }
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
    bezel(a,x,2.98,-4.737,3.22,3.55,0x254953);
    for(let n=-1;n<=1;n++)a.box(x+n*.805,2.98,-4.73,.036,3.47,.091,brass);
    a.box(x,1.047,-4.813,3.59,.17,.441,'walnut');
    for(let j=0;j<4;j++){
      light(x+(j-1.5)*.802,2.62,-4.74,.34,.065,.042,(t,s)=>s.finds.includes('tickets')&&i===1&&j>=2?[red,1.4]:[amber,(Math.floor(t*2)%4===j?1.5:.14)]);
    }
    a.box(x,4.88,-4.82,3.48,.15,.47,brass)
  }
  for(const k of [-1,1]){
    const x=k*.96;
    a.box(x,.46,1.14,.47,.93,1.44,brass);a.box(x,.97,1.14,.49,.14,1.47,'walnut');
    a.floor(x,1.14,.45,1.36,'bond',1,3,1.055);
    for(const sign of [-1,1]){
      a.box(x+.239*sign,.529,1.14,.039,.72,1.232,ink);
      a.box(x,.54+sign*.393,1.14,.521,.079,1.527,'brass');
      for(const offset of [-.48,0,.48])
        a.box(x+.264*sign,.524,1.14+offset,.032,.66,.052,gold)
    }
    a.box(x,.71,1.87,.433,.238,.068,ink);
    a.cyl(x,.371,1.938,.096,.091,copper,.134,8,front);
    a.cyl(x,.371,1.992,.079,.039,porcelain,.062,8,front);
    light(x,.72,1.923,.325,.12,.04,t=>[k<0?amber:mint,call(t+k*.18)?1.22:.11]);
    for(let i=0;i<6;i++){
      const z=-3.65+i*.58;
      trace(.047,[[.38*k,z],[.96*k,z],[1.79*k,z],[1.96*k,z-.17]],i%2?gold:copper,.054);
      via(.39*k,.051,z,.39);via(1.96*k,.051,z-.17,.31);via(.96*k,.058,z,.258)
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
    const cabinet=k*4.87;
    bezel(a,cabinet,.677,-2.062,2.03,1.12,0x254344);
    a.panel(cabinet,.69,-2.084,1.86,1.12,'cell');
    for(const v of [-1,1]){
      const x=cabinet+v*.915;
      a.cyl(x,.754,-1.94,.09,1.409,brass,.084,8);
      a.cyl(x,1.469,-1.94,.139,.088,copper,.093,8);
      trace(.043,[[x,-1.9],[x,-1.17],[x+v*.38,-.79],[x+v*.38,-.54]],copper,.064);
      via(x+v*.38,.057,-.54,.362)
    }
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
    // Ceramic insulators divide supply and return into service bays.
    for(let i=-8;i<=8;i+=2){
      for(const k of [-1,1]){
        a.box(i,.066,z+.217*k,.121,.046,.231,brass);
        a.cyl(i,.099,z+.217*k,.041,.029,porcelain,.034,6,none,false)
      }
    }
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
  // Mirrored sampling capacitors sit in one porcelain-and-wood bezel.
  a.box(1.2,.021,-.62,3.52,.038,1.67,'walnut');
  a.floor(1.2,-.62,3.29,1.43,'ivory',2,1,.042,0xc6b588);
  for(const k of [-1,1]){
    a.box(1.2,.052,-.62+k*.776,3.49,.023,.043,brass);
    a.box(1.2+k*1.704,.052,-.62,.045,.023,1.57,brass);
    const x=1.2+k*.816;
    a.cyl(x,.057,-.62,.646,.021,brass,.625,24,none,false);
    a.cyl(x,.071,-.62,.58,.015,ink,.56,24,none,false);
    a.hoop(x,.091,-.62,.483,.023,0x6faca4,PI/2);
    for(const j of [-1,1]){
      a.box(x+j*.095,.092,-.62,.076,.033,.653,gold);
      a.box(x+j*.294,.092,-.62,.348,.031,.049,gold);
      light(x+j*.094,.117,-.62,.031,.022,.538,(t,s)=>[s.stage>=4?mint:amber,.41+blink(2*t,s.stage>=4?0:k)])
    }
  }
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
      a.box(x-.24,y,-3.689,.034,.312,.072,ink);
      a.box(x+.24,y,-3.689,.034,.312,.072,ink);
      a.panel(x,y,-3.73,.51,.35,'bond');
      light(x,y,-3.71,.36,.184,.022,(t,s)=>[i%2?gold:mint,s.stage>=5?(i%2?.025:1.55):.11+blink(t*3,i*1.4)]);
    }
    const top=1.42+((8>>i)-1)*.437;
    a.box(x,(top+.2)*.5,-4.013,.661,top-.2,.143,'walnut');
    a.box(x,top,-3.898,.68,.093,.422,brass);
    a.box(x,.516,-3.886,.137,.856,.13,brass);
    trace(.048,[[x,-3.88],[x,.79-i*.186],[x-.49,1.28-i*.186],[1.48+i*.13,1.28-i*.186],[1.48+i*.13,1.51]],gold,.049);
    via(x,.035,-2.96,.38)
  }
  for(const k of [-1,1]){
    wire([1.2+k*1.04,.87,-2.82],[1.2+k*1.96,2.25,-3.85],.86,.044);
    trace(.052,[[-5.32+k*.21,-1.28],[-5.32+k*.21,.7],[-4.39+k*.21,1.63],[-1.24+k*.21,1.63],[-.6+k*.21,1.03],[-.6+k*.21,-.41],[.17+k*.21,-1.18]],gold,.062);
    for(let j=0;j<6;j++){
      const x=k*(1.21+j*1.24);
      if(!j)trace(-1.361,[[.81*k,7.34],[.81*k,7.71],[1.21*k,8.056],[7.41*k,8.056]],copper,.072);
      via(x,-1.361,8.056,j%2?.713:.466)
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
  const pads=a.mesh(plates,new T.MeshPhongMaterial({map:a.tex('walnut'),shininess:19}),1.8,.014,0);
  pads.rotation.x=-PI/2;span.add(pads);
  a.cyl(12,0,3.73,.117,2.54,brass,.117,12,front);
  for(const k of [-1,1]){
    a.cyl(12,0,3.73+k*1.28,.21,.2,gold,.21,10,front);
    a.hoop(12,0,3.73+k*1.386,.156,.031,ink);
    const shoe=a.mesh(new T.BoxGeometry(3.54,.027,.16),new T.MeshPhongMaterial({color:ink}),1.8,.018,k*.78);
    span.add(shoe);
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
  const master=chrono(0,1.77,1.94,.99,s=>s.relay.length===3?2.5:.72+s.relay.length*.52);
  a.cog(0,1.76,1.35,1.31,.28);
  for(const k of [-1,1]){
    // Equal-branch copper tubing: ferrules mark each split, ceramic collars
    // carry the line through the timber supports.
    for(const x of [1.34,2.32,2.84]){
      a.cyl(x*k,1.7,1.43,.154,.132,copper,.163,10,[0,0,PI/2]);
      a.cyl((x+.069)*k,1.7,1.43,.139,.044,porcelain,.122,10,[0,0,PI/2])
    }
    a.cyl(2.84*k,1.7,1.43,.204,.379,brass,.196,8);
    a.beam([0,1.7,1.43],[k*2.84,1.7,1.43],.105,brass);
    for(const z of [-3.44,3.72]){
      a.beam([k*2.84,1.7,1.43],[k*2.84,1.7,z],.092,brass);
      a.beam([k*2.84,1.7,z],[k*4.66,1.7,z],.074,gold);
      a.cyl(k*2.84,-.12,z,.22,3.74,'slate');
      const end=k*4.66;
      a.cyl(end,.729,z,.12,2.03,brass,.122,10);
      if(z>0)a.cyl(end,-1.16,z,.212,2.41,'moss',.18,8);
      for(const level of [.063,1.56,1.72])a.cyl(end,level,z,.182,.086,copper,.17,10);
      a.beam([end,.85,z],[end-k*.77,1.7,z],.064,copper);
      a.cyl(k*2.84,1.7,z,.36,.27,brass);
      for(const y of [.34,1.38,1.826])a.cyl(k*2.84,y,z,.281,.078,gold,.284,10);
      a.hoop(k*2.84,1.98,z,.214,.032,brass,PI/2);
      for(const u of [-1,1])a.cyl(k*2.84+.167*u,1.988,z,.03,.31,brass,.028,6);
      a.cyl(k*2.84,2.174,z,.213,.153,brass,.065,8);
      light(k*2.84,1.96,z,.213,.262,.215,(t,s)=>[s.relay.length===3?mint:amber,blink(t*4,z<0?0:1.9)+.3])
    }
    for(const [x,z,h,index] of (k===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]])){
      chrono(x,h+3.14,z-.27,.88,s=>s.relay.length===3?2.5:s.relay.includes(index)?1.87:.27,
        s=>s.relay.length===3?master.rotation.z:null);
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
    roundel(a,8*k,.015,3.04,1.763,'chrono',0x2f675f);
    for(const offset of [-.49,.49]){
      const z=5.91+offset;
      trace(.051,[[5*k,z],[6.83*k,z],[(7.66+offset*.51)*k,z-.58],[(7.66+offset*.51)*k,4.62]],gold,.056);
      via(k*5.11,.052,z,.366)
    }
    for(const z of [-8.49,-7.51]){
      trace(2.144,[[3.88*k,z],[5.93*k,z],[6.46*k,z-.53],[7.69*k,z-.53]],copper,.063);
      via(k*7.69,2.146,z-.53,.548)
    }
  }
  for(const k of [-1,1])trace(.034,[[k*.295,1.94],[k*.295,4.42],[k*.56,4.685],[k*.56,5.42]],gold,.063);
  for(let i=0;i<3;i++)via(0,.034,2.56+i*.77,.508)
}
function crown({a,light,wire,trace,via}){
  roundel(a,0,.021,4,2.057,'rose',0x324979);
  // A centre-tapped glass relay links the paired staircases.
  roundel(a,0,1.83,-6,1.592,'compass',0x254964);
  for(let j=0;j<8;j++){
    const phi=TAU*j/8,x=3.1*cos(phi),z=4+3.1*sin(phi);
    trace(.023,[[2.02*cos(phi),4+2.02*sin(phi)],[x,z]],gold,.056);
    a.cyl(x,.036,z,.365,.051,brass,.332,8);
    a.cyl(x,.074,z,.291,.054,ink,.254,8);
    light(x,.112,z,.273,.026,.273,(t,s)=>[s.checked?mint:gold,s.checked?1.5:.12+blink(t*3,j*.78)])
  }
  for(const k of [-1,1]){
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
      for(let u=0;u<4;u++){
        const y=h-1.28+u*.58;
        a.box(x,y,-16.142,.764,.474,.081,brass);
        a.box(x,y,-16.087,.684,.415,.044,ink);
        light(x,y,-16.044,.547,.298,.04,(t,s)=>s.checked?[mint,!t||call(t)?1.53:.57]:
          s.stage===8?[amber,.25+.58*blink(t*2,u*.67)]:[u===3?blue:red,u===3?.17:.47+blink(t*2,number*.59)]);
        for(const side of [-1,1])a.box(x+side*.272,y,-16,.125,.125,.045,gold,[0,0,PI/4]);
        a.box(x,y,-16.011,.029,.338,.034,copper)
      }
      // Each of the eight readouts has a foot and an inlet on the upper deck.
      a.cyl(x,3.846,-15.383,.188,.838,'slate',.145,8);
      a.cyl(x,3.522,-15.383,.278,.184,brass,.225,8);
      a.beam([x,4.192,-15.38],[x,h-1.77,-16.33],.081,brass);
      wire([x,h+1.98,-16.4],[.35*k,7.17,-16.33],2.11+.36*j,.047,gold);
      const z=-14.517+j*.72;
      trace(3.437+j*.002,[[x,-15.32],[x,z-.44],[x-.44*k,z],[1.1*k,z]],j%2?gold:copper,.053);
      via(x-.44*k,3.448,z,.319)
    }
    trace(1.842,[[1.24*k,-5.35],[1.9*k,-5],[5.89*k,-5]],gold,.071);
    for(let j=0;j<4;j++)via(k*(2.2+j*1.23),1.843,-5,.75);
    for(const i of [-1,0,1]){
      const z=4+i*.294,end=k*(7.4+i*.37);
      trace(.04,[[1.92*k,z],[4.27*k,z],[(4.91+i*.04)*k,z-.64],[end-.43*k,z-.64],[end,z-1.07],[end,.98]],gold,.066)
    }
  }
  for(let i=0;i<8;i++){
    const x=4.69+i%4*.54,z=-6.27+.52*Math.floor(i/4);
    a.floor(x,z,.51,.5,i%4===0||i%4===3?'via':'bond',1,1,1.842);
    light(x,1.86,z,.153,.018,.153,(t,s)=>[s.trim?mint:gold,s.trim?1.38:.21])
  }
  roundel(a,0,3.451,-13.45,1.925,'chrono',0x29426b);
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

const systems={bay:bayWorks,lane:laneWorks,hall:contracts,model:prototypes,quay:docks,clock:divider,customs,vault:power,lab:sampler,pass:clockTree,spire:crown,arena:arenas};
export function silicon(a){
  const g=tools(a);
  systems[a.key](g);
  g.finish()
}
