import * as T from 'three';
import {decks,fence} from './district.js';
import {bezel} from './joinery.js';

const brass='brass',gold=0xdea359,ink=0x112937,red=0xb6372a,mint=0x63ffde,amber=0xffad3c;
const flat=[0,0,0];

// A separate circuit, bolted to the clockmaker's east pier after signing.
// The waxed brass housing stays in place while the status light is dark.
export function beacon(a){
  const g=new T.Group();
  g.position.set(-3.22,2.24,-1.98);a.scene.add(g);
  const part=(geo,color,z,y=0)=>{
    const m=new T.Mesh(geo,new T.MeshPhongMaterial({color,shininess:38}));
    m.position.set(0,y,z);g.add(m);return m
  };
  part(new T.BoxGeometry(1.05,1.47,.18),ink,0);
  for(const y of [-.7,.7])part(new T.BoxGeometry(1.21,.104,.43),gold,.11,y);
  for(const r of [.53,.44])part(new T.TorusGeometry(r,.044,8,24),gold,.19);
  const lens=part(new T.SphereGeometry(.4,24,12),amber,.19);
  const halo=a.glow(-3.22,2.24,-1.35,amber,3,.72);
  a.effects.push((t,s)=>{
    g.visible=!!s.receiver?.signed;
    const on=g.visible&&s.receiver.signal==='wait';
    halo.visible=on;
    lens.material.color.setHex(on?amber:0x14323a);
    lens.material.emissive.setHex(on?amber:0).multiplyScalar(1.5+.5*Math.cos(4*t))
  })
}
function table(a,x,h,z,w,stone=false){
  a.box(x,h+.52,z,w-.2,1.04,1.38,stone?'slate':'walnut');
  a.panel(x,h+.51,z+.696,w-.26,.86,stone?'cell':'shelf',flat,[2,1]);
  for(const y of [.09,.98,1.13])a.box(x,h+y,z,w,.08,1.52,brass);
  a.box(x,h+1.07,z,w+.12,.12,1.67,'wood');
  for(const sign of [-1,1])a.box(x+sign*(w/2-.17),h+.52,z+.73,.132,1,.11,brass)
}
export function hall(a){
  decks(a);
  a.box(0,-1.62,-1.98,14,2.97,6.78,'wood',flat,[5,1]);
  a.box(0,2.69,-5.58,15,6.21,.4,'wood',flat,[4,2]);
  a.floor(0,-1.38,3.69,5.37,'rug',1,1,.019);
  a.floor(0,5.32,3.63,3.39,'rug',1,1,-1.061);
  for(let j=-3;j<=3;j++){
    const x=j*1.96;
    a.panel(x,3.55,-5.36,1.94,4.34,'window');
    a.column(x-.97,-5.04,5.82,.145,'walnut');
    a.hoop(x,4.67,-5.04,.85,.061,brass,0,0,Math.PI);
    a.box(x,4.36,-5.14,.059,2.27,.11,gold);
    a.box(x,.51,-4.59,1.96,1.04,1.15,'walnut');
    a.panel(x,.5,-4,1.83,.89,'shelf');
    if(Math.abs(j)===3){a.panel(x,2.98,-4.77,1.53,3.35,'banner');a.lantern(x,1.04,-4.18,1,1.2,true)}
  }
  for(const k of [-1,1]){
    a.box(k*7.18,1.91,-2,.4,4.34,7,'walnut',flat,[3,2]);
    for(let j=0;j<3;j++)a.panel(k*6.96,2.11,-4.21+2.23*j,2.18,3.88,j===2?'bay':'shelf',[0,-k*Math.PI/2,0],[1,2]);
    a.column(k*6.83,1.19,4.3,.17,'walnut');
    a.rail(k<0?-7:2,k<0?-2:7,1.37,0,true,.62);
    fence(a,k*5.91,3.66,7.15,-1.08);
    a.rail(k<0?-6:1.64,k<0?-1.64:6,7.1,-1.08,true,.7);
    a.pot(k*5.22,4.23,1.55,'leaves',-1.08);a.pot(k*4.72,4.41,.94,'pink',-1.08);
    a.lantern(k*2.14,.04,1.35,.86,1.04,true);
    table(a,k*4.94,0,-1.47,3.38);
    a.lantern(k*6.1,1.16,-1.6,.83,0,true);
    for(let i=0;i<4;i++)a.box(k*5.52,1.21+i*.108,-1.73,.68,.105,.8,[ink,red,gold,ink][i],[0,k*i*.07,0]);
  }
  // Recessed wall of drawers below the contract gallery.
  for(const k of [-1,1]){
    for(let i=0;i<2;i++){
      const x=k*(3.26+i*2.46);
      a.panel(x,-.57,1.433,2.38,.83,'shelf');
      a.box(x-1.21,-.57,1.47,.11,.96,.15,brass);
      a.box(x,-.98,1.49,2.45,.08,.18,gold)
    }
    a.box(k*6.98,-2.07,-1.96,.38,4.07,6.81,'walnut');
    for(let i=0;i<6;i++){
      const x=k*(7.44+i*.93);
      a.box(x,-1.81,1.82,.93,.35,12.33,'walnut',flat,[1,4]);
      for(const z of [-2.55,3.46]){
        a.box(x,-.88,z,.92,1.55,.73,'wood');
        a.panel(x,-.85,z+.38,.92,1.42,'shelf');
        a.box(x,-.06,z,.92,.13,.88,brass);
        if(i%2)a.pot(x,z,.97,i===3?'pink':'leaves',0)
      }
    }
    a.box(k*5.14,-2.11,7.07,7.1,1.72,.12,'wood');
    for(const x of [2.18,3.87,5.56])a.cyl(k*x,-2.55,6.93,.15,2.92,brass)
  }
  a.scene.background.setHex(0x100e16);
  a.box(-4.28,1.32,-1.44,1.76,.24,1.25,brass,[.22,0,0]);
  for(const z of [-1.68,-1.18])a.panel(-4.28,1.477-(z+1.44)*.22,z,1.66,.39,'ivory',[-1.35,0,0]);
  for(let i=0;i<2;i++)a.cyl(-5.15+i*1.74,1.53,-1.44,.106,1.12,'wood',.106,12,[1.79,0,0]);
  a.glow(-4.32,1.58,-1.3,0xffdd97,2.4,.45);
  a.floor(4.25,-1.37,1.81,1.13,'ivory',1,1,1.18);
  a.cyl(4.71,1.33,-1.34,.13,.32,red,.092);
  a.cyl(4.71,1.56,-1.34,.14,.16,brass);
}
export function contracts({a,light,trace,via}){
  for(let j=0;j<5;j++){
    const x=(j-2)*1.96;
    a.box(x,2.33,-4.77,1.86,2.72,.38,'walnut');
    a.box(x,2.33,-4.55,1.61,2.44,.11,ink);
    bezel(a,x,2.33,-4.45,1.58,2.48,0x975932);
    for(let n=0;n<=j;n++)a.box(x+(n-j/2)*.144,3.39,-4.334,.062,.19,.05,gold);
    const page=a.mesh(new T.PlaneGeometry(1.24,1.67),new T.MeshLambertMaterial({map:a.tex('ivory')}),x,2.36,-4.374);
    const seal=a.mesh(new T.CylinderGeometry(.163,.168,.085,14),new T.MeshPhongMaterial({color:red}),x+.34,1.74,-4.27);
    seal.rotation.x=Math.PI/2;
    // Each plate carries an engraved stave and the mark of its witness.
    const writing=new T.Group();
    const lines=new T.MeshBasicMaterial({color:0x795035});
    for(let n=0;n<6;n++){
      const bar=new T.Mesh(new T.BoxGeometry(n===0?.53:n===5?.57:.88-.08*((j+n)%3),n===0?.066:.024,.013),lines);
      bar.position.set(x+(n===0?0:-.056),2.96-.168*n,-4.349);writing.add(bar)
    }
    a.scene.add(writing);
    const filed=s=>!!s.receiver?.evidence?.includes(['bells','pump','ticket','case','quiet'][j]);
    a.effects.push((t,s)=>{writing.visible=page.visible=filed(s);seal.visible=page.visible&&!!s.receiver.signed});
    light(x,1.277,-4.27,.86,.078,.054,(t,s)=>filed(s)?[s.receiver.signed?mint:amber,1.5]:0x343734);
    const u=(j-2)*1.24;
    trace(.042,[[x,-3.93],[x,-3.14],[u,-2.52],[u,-1.76]],gold,.059);
    via(u,.04,-1.76,.39)
  }
  for(const k of [-1,1])trace(-1.039,[[k*1.91,3.8],[k*1.91,5.43],[k*2.7,6.26],[k*5.5,6.26]],gold,.07)
}

// The tanks face the same southern aisle on each landing. The glass covers
// the moving relay in the tank, leaving both stairways and all actors clear.
const bays=[[0,1.65,-3.57],[0,0,3.38],[-5,-1.65,10.76]];
export function model(a){
  decks(a);
  a.box(0,2.55,-5.36,16.1,8,.64,'slate',flat,[6,3]);
  for(let i=-3;i<=3;i++){
    const x=i*2.19;
    a.panel(x,3.71,-5.02,2.16,4.23,i%2?'bay':'cell',flat,[1,i%2?1:2]);
    a.box(x-1.09,4.02,-4.88,.13,5,.18,brass);
    a.box(x,5.87,-4.88,2.2,.14,.24,brass);
    if(!i)a.cog(0,4.27,-4.62,1.36,.21)
  }
  for(const k of [-1,1]){
    for(const [z,y] of [[-.7,1.65],[6.68,0]]){
      const edge=z>0?1.82:5.68;
      a.rail(k<0?-7.74:edge,k<0?-edge:7.74,z,y,true,.64);
      a.lantern(k*(edge+.27),y,z,.75,.95,true)
    }
    a.rail(k<0?-3:0,k<0?0:3,-.69,1.65,true,.65);
    for(const [x,z,b,h] of [[7.67,-4.54,-.74,1.65],[7.88,2.63,6.76,0],[6.9,10.04,14.35,-1.65]])fence(a,k*x,z,b,h);
    a.rail(k<0?-6.87:0,k<0?0:6.87,14.4,-1.65,true,.5);
    for(let i=0;i<6;i++){
      const z=-4+i*3.16,x=k*(9.4+.71*Math.cos(i));
      a.cyl(x,-1.22,z,1.16,10,'slate',1.08,16);
      for(let n=0;n<4;n++)a.cyl(x,3.65-2*n,z,1.21,.19,brass);
      a.cyl(x,3.91,z,1,.44,'die',.83);a.glow(x,4.14,z,mint,2.43,.47)
    }
    for(const z of [1,8.4]){
      a.box(k*5.1,-3.52,z,6.6,2.1,3.2,'indigo',flat,[3,1]);
      for(let i=0;i<5;i++)a.beam([k*(6.18+i*.32),z<3?.96:-.81,z-1.69],[k*(6.18+i*.32),z<3?-.57:-2.43,z+1.69],.124,i===1?'brass':'wood')
    }
  }
  for(const [x,y,z] of bays)table(a,x,y,z,x?3.4:4.5,true);
  table(a,5,-1.65,10.76,3.4,true);
  a.floor(5,10.76,2.76,1.36,'die',1,1,-.479);
  a.hoop(5,-.46,10.76,.69,.039,gold,Math.PI/2);
  a.panel(-6.44,3,-4.66,1.9,2.7,'portal');
  bezel(a,-6.44,3,-4.59,1.92,2.71,0xa97436);
  // Two wax-sealed mail slots mounted outside the lower rail.
  for(const k of [-1,1]){
    const x=.46*k;
    a.box(x,-.78,14.58,.83,1.99,.47,'walnut');
    a.box(x,-.27,14.58,.917,.11,.58,brass);
    a.box(x,-.39,14.831,.74,.42,.032,k===1?0x77332a:0x18565a);
    a.box(x,-.39,14.856,.55,.094,.03,ink);
    a.box(x,.07,14.58,.93,.12,.58,brass);
    a.cyl(x,.175,14.58,.087,.17,gold,.062)
  }
  for(const [z,y] of [[-.59,1.65],[6.81,0]]){
    const spans=y?[0]:[-4.78,4.78];
    for(const x of spans){
      a.box(x,y-.89,z,5.96,1.55,.1,'slate',flat,[3,1]);
      for(const h of [.24,1.48])a.box(x,y-h,z+.05,5.95,.1,.13,brass);
      for(const side of [-1,1]){
        a.panel(x+side*1.79,y-.861,z+.07,2.24,1.06,'cell');
        a.box(x+side*.805,y-.861,z+.13,.1,1.27,.18,gold)
      }
      a.put(new T.CircleGeometry(.58,24),'dial',x,y-.854,z+.09);
      a.hoop(x,y-.854,z+.123,.58,.066,gold);
      a.glow(x,y-.854,z+.21,mint,1.6,.27)
    }
  }
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const x=side*(2.18+.27*i);
    a.beam([x,-.37,6.82],[x,-1.99,10.24],.092,i%2?brass:0x774530)
  }
  a.box(0,-2.994,12.26,13.96,2.24,4.47,'slate',flat,[6,1]);
  a.panel(0,-2.712,14.517,13.93,1.44,'cell',flat,[6,1]);
  a.floor(0,12.26,3.37,3.37,'compass',1,1,-1.619)
}
export function prototypes({a,light,trace,via,chrono}){
  for(const k of [-1,1])light(k*.46,-.399,14.877,.42,.033,.02,(t,s)=>s.receiver?.branch?[s.receiver.first?mint:amber,1.38]:ink);
  chrono(0,4.27,-4.36,.94,.52);
  bays.forEach(([x,y,z],i)=>{
    const color=[amber,0xff6456,mint][i],w=x?2.83:3.89;
    a.floor(x,z,w,1.28,'chip',2,1,y+1.19);
    a.mesh(new T.BoxGeometry(w,1.1,1.23),new T.MeshPhongMaterial({transparent:true,opacity:.14,color:0x88dee5,depthWrite:false,shininess:100,specular:0xc7ffff}),x,y+1.78,z);
    for(const k of [-1,1]){
      for(const l of [-1,1])a.cyl(x+k*w*.5,y+1.78,z+l*.61,.051,1.22,brass);
      a.box(x,y+2.345,z+k*.61,w,.042,.046,gold);
      a.box(x+k*w*.5,y+2.345,z,.05,.052,1.23,gold);
      a.cyl(x+k*(w*.5-.31),y+1.54,z,.19,.71,'die');
      a.hoop(x+k*(w*.5-.31),y+1.88,z,.2,.045,gold,Math.PI/2)
    }
    // A miniature lighthouse, a buoy and a separate rocking boat in each case.
    const tower=x+w*.31;
    a.cyl(tower,y+1.64,z+.22,.19,.74,'ivory',.113);
    for(const h of [1.46,1.77])a.cyl(tower,y+h,z+.22,h===1.46?.188:.16,.087,red);
    a.cyl(tower,y+2,z+.22,.206,.07,gold);
    a.cyl(tower,y+2.25,z+.22,.19,.165,0xa2432e,.012);
    const core=a.luminous(new T.CylinderGeometry(.119,.125,.166,8),tower,y+2.116,z+.22,color);
    const boat=new T.Group();
    function plate(points,tint,depth){
      const shape=new T.Shape(points.map(([u,v])=>new T.Vector2(u,v)));
      const piece=new T.Mesh(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),new T.MeshPhongMaterial({color:tint}));
      piece.position.z=-depth/2;boat.add(piece)
    }
    plate([[-.51,.15],[-.35,0],[.34,0],[.54,.19],[.14,.14]],0xb34026,.28);
    plate([[-.09,.12],[-.09,.94],[-.054,.94],[-.054,.12]],0x653b21,.05);
    plate([[-.04,.82],[.35,.33],[.28,.25],[-.04,.19]],0xffebad,.047);
    plate([[-.14,.71],[-.41,.218],[-.14,.246]],0xfff7d9,.04);
    plate([[-.08,.91],[.18,.845],[-.08,.78]],0xe13729,.037);
    a.scene.add(boat);
    const glow=a.glow(tower,y+2.11,z+.4,color,1.64,.68);
    a.effects.push((t,s)=>{
      const active=s.receiver?.runs?.includes(i);
      boat.position.set(x-.38+(active?(i===1?-.3:.27):0),y+1.255+.039*Math.sin(t*2.4+i),z+.26);
      boat.rotation.set(Math.sin(t*1.57)*.047,i===1&&active?Math.PI-.18:-.19,.051*Math.sin(t*1.82+i));
      core.material.color.setHex(active?color:0x719496);glow.visible=!!active
    });
    for(let n=0;n<9;n++)light(x+w*.092*(n-4),y+1.21,z+.714,.174,.068,.051,(t,s)=>s.receiver?.runs?.includes(i)?[color,1.2]:[mint,.11+.62*Math.max(0,Math.cos(t*2-n*.57))**4]);
    trace(y+.042,[[x,z+.65],[x,z+1.48],[x+.66,z+2.14],[x+1.38,z+2.14]],gold,.062);
    via(x+1.38,y+.042,z+2.14,.48)
  });
  for(const k of [-1,1]){
    trace(1.69,[[k*1.81,-3.08],[k*2.86,-2.03],[k*4.3,-2.03],[k*4.3,-.82]]);
    trace(.043,[[k*4.3,2.77],[k*4.3,4.27],[k*2.66,5.91],[k*1.11,5.91],[k*1.11,6.55]]);
    trace(-1.597,[[k*.93,10.24],[k*.93,11.05],[k*2.74,12.86],[k*3.89,12.86],[k*5.37,11.38]],gold,.12);
    for(let n=0;n<=11;n++)light(k*(1.14+.129*n),-1.576,11.26+.129*n,.092,.027,.092,(t,s)=>s.receiver?.plan?.length===5?[k<0?mint:amber,1.05+.81*Math.cos(t*4-n*.6)]:ink,0)
  }
}
