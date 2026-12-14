import * as T from 'three';
import {readSheet,relief} from './relief.js';
import {expressions,expressionKey} from './expressions.js';
import {ease as e} from './choreography.js';

const v=(...p)=>new T.Vector3(...p),sin=Math.sin,cos=Math.cos;
export const tones={crab:0x59ecdd,fish:0xff5585,cicada:0xa6fa5d,shell:0xb370ff,jelly:0x19eaff,bug:0xff4025,dragon:0x8871ff,ray:0xf244ed};
const parts=['jelly','bug','dragon','ray'];
const shape={
  jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]
};
const sockets=[
  [[-.20,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],
  [[-.179,.50],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],
  [[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]
];
// Pick moving points on the artwork itself. Coils, crystals and antennae all
// deform during a wind-up, so the glints need to follow the sampled skin.
const contacts={
  jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],
  bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],
  ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],
  dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]
};
const mound=(x,y,w,h,d)=>d*Math.exp(-1.5*((x/w)**2+(y/h)**2));
function skin(a,art,id,geo,boneCount){
  const face={value:new T.Vector4()},portrait={value:new T.Vector2()},clock={value:0},
    enamel={value:art.faces?0:boneCount===7?.78:.39},glow={value:new T.Color()},flash={value:0},fade={value:0},tint={value:0};
  const mat=new T.MeshLambertMaterial({map:art.map});
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{glow,flash,fade,tint,portrait,enamel,phase:clock,expression:face,expressionKeys:{value:art.faces||art.map}});
    shader.fragmentShader='uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow; uniform vec4 expression; uniform vec2 portrait; uniform float enamel,phase;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        vec2 pixel=vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0));
        float cheek=0.;
        if(enamel>0.){
          // Give the smaller, highly saturated escorts the same blue-black
          // shadow, copper mounts and jewel highlights as the large machines.
          vec3 paint=diffuseColor.rgb;
          float value=dot(paint,vec3(.24,.63,.13));
          float brass=smoothstep(.12,.48,paint.r-paint.b)*smoothstep(.05,.29,paint.g);
          vec3 patina=mix(paint,vec3(.84,.95,1.11)*value,.31*enamel);
          patina=mix(patina,vec3(1.18,.704,.272)*value,brass*.56);
          diffuseColor.rgb=mix(vec3(.007,.011,.026),patina*(1.-.09*enamel),.87+.13*smoothstep(.01,.12,value));
        }else{
          // Only soften subpixel transitions inside the moving facial oval.
          // Keep the nearest-neighbour hair, scarf and costume silhouette.
          cheek=1.-smoothstep(.74,1.16,length((pixel-portrait)/vec2(15.,13.)));
          if(cheek>0.){
            vec2 p=vMapUv*vec2(textureSize(map,0))-.5;
            ivec2 q=ivec2(floor(p));
            vec2 u=smoothstep(.11,.89,fract(p));
            vec3 top=mix(texelFetch(map,q,0).rgb,texelFetch(map,q+ivec2(1,0),0).rgb,u.x);
            vec3 low=mix(texelFetch(map,q+ivec2(0,1),0).rgb,texelFetch(map,q+ivec2(1,1),0).rgb,u.x);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(top,low,u.y),cheek*.68);
          }
        }
        if(expression.x>.5){
          vec2 q=pixel-expression.xy;
          if(q.x>0.&&q.x<32.&&q.y>0.&&q.y<24.){
            q.y+=expression.w;
            vec2 uv=q/vec2(textureSize(expressionKeys,0));
            vec4 face=mix(texture(expressionKeys,uv),texture(expressionKeys,uv+vec2(.5,0.)),expression.z);
            diffuseColor.rgb=face.rgb+(1.-face.a)*diffuseColor.rgb;
          }
        }`)
      .replace('#include <opaque_fragment>',`
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);
        float edge=rim*(.27+.73*smoothstep(-.6,.75,normal.y));
        outgoingLight=outgoingLight*.57+diffuseColor.rgb*.77;
        if(tint<0.)outgoingLight*=vec3(.35,.41,.51);
        vec3 ink=diffuseColor.rgb;
        float gold=smoothstep(.12,.47,ink.r-ink.b)*smoothstep(.055,.285,ink.g);
        float sheen=pow(max(0.,cos(dot(pixel,vec2(.066,.059))+phase*1.63)),19.);
        float key=smoothstep(-.27,.64,normal.y-.46*normal.x);
        // Local reflections travel over gold and enamel, never over the face.
        outgoingLight+=gold*(1.-cheek)*key*(.077+sheen*.39)*vec3(1.,.68,.28);
        outgoingLight+=glow*(edge*(.31+tint)+ink*tint*.38)*(1.-.73*cheek)
          +flash*vec3(.8,.64,.44)*(1.-.62*cheek);
        if(enamel>0.){
          float rimLight=key*(.16+edge)*smoothstep(.032,.26,ink.g+ink.b);
          outgoingLight+=rimLight*vec3(.057,.18,.239);
        }
        if(fade>.0){
          vec2 cell=floor(vMapUv*vec2(textureSize(map,0))*.33);
          float grain=fract(sin(dot(cell,vec2(31.18,71.17)))*43758.54);
          if(grain<fade)discard;
          outgoingLight+=glow*(1.-smoothstep(0.,.19,grain-fade))*2.;
        }
        #include <opaque_fragment>`)
  };
  const body=new T.SkinnedMesh(geo,mat);
  body.name='duel-'+id;body.frustumCulled=false;body.castShadow=body.receiveShadow=true;
  const bones=Array.from({length:boneCount},()=>new T.Bone()),temp=v();
  body.add(...bones);
  const rig=new T.Skeleton(bones);body.bind(rig);a.track.push(rig);
  a.scene.add(body);
  const shadow=a.contact(0,.035,0,1,1,.97),socket=v(),center=v();
  const bend=(n,x,y,roll=0,pitch=0,yaw=0,dx=0,dy=0,dz=0)=>{
    const b=bones[n];b.rotation.set(pitch,yaw,roll,'YXZ');
    b.position.set(x+dx,y+dy,dz).sub(temp.set(x,y,0).applyQuaternion(b.quaternion))
  };
  function place(geo,pose,x,y,z,h,yaw,roll,light,shine,hurt,dissolve=0){
    body.geometry=geo;body.scale.setScalar(h);
    body.position.set(x,y,z);body.rotation.set(0,yaw,roll,'YXZ');
    body.updateMatrixWorld(true);
    body.getVertexPosition(geo.userData.anchor,socket).applyMatrix4(body.matrixWorld);
    center.set(x,y+.51*h,z+.14*h);shadow.position.set(x,.058,z);
    shadow.scale.set(h*1.51,h*.76,1);shadow.material.opacity=.91*(1-dissolve);
    glow.value.setHex(light);flash.value=hurt;tint.value=shine;fade.value=dissolve;
    body.castShadow=dissolve<.35;
    body.userData.pose=pose;
  }
  function stats(){
    const g=body.geometry;
    return {id,form:body.userData.form,pose:body.userData.pose,triangles:g.index.count/3,depth:g.boundingBox.max.z-g.boundingBox.min.z,
      bones:bones.length,angles:bones.map(b=>b.rotation.z),socket:socket.toArray(),position:body.position.toArray(),flash:flash.value}
  }
  return {body,shadow,face,portrait,clock,bend,place,socket,center,stats}
}
// Use a vertex on the actual skinned palm, eye, or muzzle to light the instrument or the charging creature.
function closestVertex(g,[x,y]){
  let index=0;
  let best=Infinity;
  const p=g.attributes.position;
  for(let i=0;i<p.count;i+=2){
    const d=(p.getX(i)-x)**2+(p.getY(i)-y)**2;
    if(d<best){best=d;index=i}
  }
  return index
}
// A sprite's highest pixel may be a wing or tail. These points in the 240 px
// enemy cells follow the forehead instead, including when a shield breaks.
const crowns={
  jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],
  crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]
};
function anchor(a,g,point,kind,height){
  const crest=crowns[kind];
  g.userData.crown=closestVertex(g,crest?[(crest[0]-120)/height,(232-crest[1])/height]:[0,1.09]);
  g.userData.anchor=closestVertex(g,point);
  a.track.push(g);return g
}
// Face centres in the original 176 px pose cells. Crouching and latching place
// the jaw at arm height, where the generic sleeve weights would pull it forward.
const features=[
  [[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],
  [[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],
  [[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]
];
function ally(a,art,row){
  const forms=sockets[row].map((point,i)=>{
    const shift=i===5?.17:i===2?-.054:0;
    const depth=(x,y)=>.016+Math.max(mound(x-shift,y-.795,.208,.23,.145),
      mound(x-shift*.45,y-.463,.175,.258,.117),mound(Math.abs(x)-.19,y-.166,.085,.22,.066),mound(x-point[0],y-point[1],.118,.09,.068))*e(y,0,.1);
    const [cx,cy]=features[row][i];
    const weights=(x,y)=>{
      // Keep each boot attached to a separately planted foot. The lower calf shares
      // the displacement, tapering to the original silhouette at the knee.
      if(y<.233&&Math.abs(x)>.073){
        const heel=(1-e(y,.096,.233))*e(Math.abs(x),.073,.121);
        return [[0,x<0?7:8,0,0],[1-heel,heel,0,0]]
      }
      const face=1-e(Math.hypot((88+x*136-cx)/17,(158-y*136-cy)/(i===4?9:14)),.94,1.44);
      const lift=e(y,.06,.43),head=Math.max(face,e(y,.58,.71));
      const scarf=!row?e(x,.12,.285)*e(y,.438,.571)*(1-e(y,.647,.782)):0;
      const arm=e(-x,.036,.165)*e(y,.31,.49)*(1-e(y,i===3?.714:.575,i===3?.82:.72));
      const cloth=e(Math.abs(x),.103,.258)*e(y,.06,.185)*(1-e(y,.322,.45));
      const dominant=Math.max(arm,scarf,cloth),amount=dominant*(1-face);
      const part=dominant===arm?3:dominant===scarf?4:x<0?5:6;
      return [[0,1,2,part],[(1-lift)*(1-amount),lift*(1-head)*(1-amount),lift*head*(1-amount),amount]]
    };
    return anchor(a,relief(row,i,art,depth,weights,null,{size:176,height:136,base:158}),point)
  });
  const id=['lu','qi','captain'][row],p=skin(a,art,id,forms[0],9);
  const soles=[-1,1].map(i=>a.contact(0,.044,0,.74,.43,.91));
  p.show=on=>{p.body.visible=p.shadow.visible=on;for(const s of soles)s.visible=on};
  p.draw=(f,t,eye,unit,index)=>{
    const breath=sin(3.14*t+row*1.89),wind=sin(4.8*t+row*2);
    const down=unit.hp<=0,hit=f.counter&&f.targets.includes(id);
    const second=f.sync&&id===(f.partner||'qi'),active=f.actor===id||second;
    const cast=!down&&active&&!f.counter&&f.kind!=='idle';
    const protect=unit.guard||cast&&f.kind==='guard'&&f.tech!=='gate';
    const damage=hit?f.kick*(protect?.29:1):0;
    const reacting=hit&&!protect&&f.u>=f.contact&&f.u<f.contact+.232;
    const release=f.rise+(second?(f.duet?.174:.205):0);
    const a=cast?(second?e(f.u,.09,release-.066)*(1-e(f.u,release-.06,release+.034)):f.ready):0;
    const b=cast?(second?e(f.u,release-.095,release+.026)*(1-e(f.u,f.last+.025,f.end-.038)):f.act):0;
    const d=cast?(second?e(f.u,release-.101,release+.095)*(1-e(f.u,f.last+.046,f.end)):f.drive):0;
    const thrust=cast&&!f.support?(f.sync?e(f.u,release-.062,release+.041)*(1-e(f.u,release+.041,release+.139)):f.impulse):0;
    const tail=cast&&!f.support?f.follow:0;
    const recoil=hit?damage:0;
    const brace=hit?e(f.u,.045,f.contact-.072)*(1-e(f.u,f.contact-.042,f.contact+.036)):0;
    const kneel=hit&&!protect&&f.u>=f.contact+.232&&f.u<f.contact+.349;
    let pose=0;
    if(reacting)pose=5;
    else if(protect||down)pose=4;
    else if(kneel)pose=1;
    else if(cast&&f.u>.036&&f.u<f.end-.054){
      const early=f.u<release-.036,settle=f.u>f.last+.19;
      if(row!==2&&(!f.support||f.tech==='gate')){
        // Read the instrument, set the reference, then latch it on the downbeat.
        const latch=f.tech==='bridge'||f.tech==='edge'||f.sync||f.spread;
        pose=settle?6:early?(f.u<release*.52?6:7):latch?8:row===1?7:6;
      }else if(row===2){
        pose=settle?1:early?(f.u<.14?1:3):f.support?3:f.tech==='pump'||f.duet||f.spread?2:4;
      }else pose=settle?1:early?1:3;
    }
    p.clock.value=t;
    const [fx,fy]=features[row][pose];
    p.portrait.value.set(176*pose+fx,176*row+fy);
    const lid=(t+row*1.37)%(row?3.71:4.07);
    expressionKey(p.face.value,pose===0?row:-1,e(lid,1.38,1.414)*(1-e(lid,1.472,1.498)));
    const accent=(f.spread||f.duet)&&cast?sin(Math.PI*d)*.12:0;
    const lean=accent+.011*breath-.052*a+.058*b-.087*recoil+.052*thrust-.031*tail+.028*brace;
    const lift=.009*breath-.026*a-.012*b+.011*recoil-.021*brace+.01*thrust;
    const spring=(row?.84:1)*(thrust-.59*tail);
    const step=cast&&!f.support?(row?.29:.67)+(f.duet?.18:0):0;
    const swing=sin(Math.PI*d),back=f.u>f.last;
    const heel=.039*recoil;
    p.bend(1,0,.27,lean,.015*wind,.05*b,0,lift);
    p.bend(2,0,.57,lean*.56+.016*wind+.031*brace,.034*a,-.061*a,-lean*.35,lift*1.21);
    p.bend(3,-.06,.55,pose===8?0:lean+.061*breath+.196*a-.061*b-.097*spring+.092*brace,.044*spring,.122*b,-.021*b-.043*spring,lift+.006*wind);
    p.bend(4,.079,.619,.12*wind+.21*a-.167*b+.154*tail-.203*recoil+.117*swing,.055*breath,.25*wind,-lean*.37,lift,.023*wind);
    p.bend(5,-.1,.423,.077*wind-.108*b,.09*wind,0,0,lift*.5);
    p.bend(6,.104,.417,.113*sin(4.8*t-1.24)+.17*b,-.082*wind,0,0,lift*.5);
    const n=f.units.length;
    const x=(n===1?3:n===2?2.23+2.67*index:1.38+2.39*index)-step*d+.04*a+.35*damage;
    const z=accent*2+(n===1?1.03:1.04-index*(n===2?1.58:1.07))+.21*d;
    const h=(row===2?2.15:2.08)*(down&&!reacting?.78:1);
    // During a step one foot travels ahead of the hips while the other trails.
    const lead=step/h*(d-e(d,0,.71)),trail=step/h*(d-e(d,.29,1));
    const liftL=step*.066*sin(Math.PI*e(d,0,.71)),liftR=step*.061*sin(Math.PI*e(d,.29,1));
    p.bend(7,-.219,.13,(back?-.096:.126)*liftL*16,0,0,lead,liftL+heel);
    p.bend(8,.219,.13,(back?.112:-.11)*liftR*16,0,0,trail,liftR);
    // Each painted three-quarter pose faces its own sightline. A shared yaw
    // reveals the side of the cheek on the outer slot as the camera pans.
    const yaw=Math.atan2(eye.position.x-x,eye.position.z-z);
    p.place(forms[pose],down&&!reacting?'down':['idle','windup','attack','cast','guard','hurt','read','set','latch'][pose],x,.015,z,h,
      yaw+.04*a-.045*b,down?-.23:0,[0x6affef,0xffb540,0x76ff8d][row],down?-.46:b+a*.51,hit&&!protect&&f.motion?.219*f.peak:0);
    p.body.userData.form=pose;
    for(const [i,s] of soles.entries()){
      s.position.set(x+(i?1:-1)*.435+h*(i?trail:lead),.069,z+.023);
      s.material.opacity=.91-8*(i?liftR:liftL+heel)
    }
  };
  return p
}
function guardian(a,art,id){
  const [height,size,x0,y0]=shape[id],index=parts.indexOf(id);
  const depth=(x,y)=>.014+Math.max(mound(x,y-.52,.344,.345,.149),
    mound(x-x0*.74,y-y0,.201,.15,.104),mound(x+.25,y-.36,.237,.25,.085));
  function weights(x,y){
    const mix=(i,w,j=0,q=0)=>[[0,i,j,0],[(1-q)*(1-w),(1-q)*w,q,0]];
    if(id==='jelly'){
      const l=T.MathUtils.clamp((x+.442)*5.4,0,4.99),i=Math.floor(l),k=e(l-i,.23,.85);
      const tendril=1-e(y,.238,.674);
      return [[1,2+i,3+i,0],[1-tendril,tendril*(1-k),tendril*k,0]];
    }
    if(id==='bug'){
      const head=e(x,.027,.229)*e(y,.215,.448);
      const wing=e(-x,.027,.31)*e(y,.34,.6);
      const legs=1-e(y,.093,.416);
      const horn=e(x,.29,.473)*e(y,.457,.65),shell=e(y,.54,.82);
      const j=e(x,-.205,-.097),k=e(x,.096,.215);
      const leg=(1-head-wing)*legs;
      if(horn>0)return mix(1,head,2,head*horn);
      if(wing>0)return [[0,3,4,5],[(1-wing)*(1-legs),wing*(1-shell),wing*shell,leg]];
      return [[0,1,x<0?5:7,6],[1-head-leg,head,leg*(x<0?1-j:k),leg*(x<0?j:1-k)]];
    }
    if(id==='dragon'){
      const neck=e(y,.49,.762)*e(x,-.25,.026);
      const mane=e(y,.61,.85)*e(-x,.03,.31);
      const tail=e(x,-.085,.263)*(1-e(y,.37,.49));
      if(tail>0)return mix(4,tail,5,tail*(1-e(y,.08,.236)));
      const head=neck*e(x,.134,.33),hair=mane*(1-neck);
      return [[0,1,2,3],[1-neck-hair,neck-head,head,hair]];
    }
    const barb=e(y,.437,.69)*e(-x,-.084,.319),tip=barb*e(y,.723,.93);
    const wing=e(Math.abs(x),.112,.621)*(1-barb);
    return [[0,1,2,x<0?3:4],[1-barb-wing,barb-tip,tip,wing]];
  }
  const geo=anchor(a,relief(0,index,art,depth,weights,null,{size:240,height,base:232}),[x0,y0],id,height);
  const p=skin(a,art,id,geo,8);
  const leads=contacts[id].map(point=>closestVertex(geo,point));
  p.pads=leads.map(()=>v());
  p.draw=(f,t,yaw,color,field)=>{
    p.clock.value=t;
    const a=f.counter?f.ready:0,b=f.counter?f.act:0,d=f.counter?f.drive:0;
    const hurt=!f.counter&&!f.support?f.kick:0;
    const die=f.life<=0?e(f.u,f.last+.046,f.end-.016):0;
    const slump=f.stun?.8:0,amp=1+.96*a+.75*b-slump*.65;
    const r=sin(t*2.7)*amp,w=sin(t*4.1+.82)*amp;
    const crush=f.counter?e(f.u,f.contact-.135,f.contact+.012)*(1-e(f.u,f.contact+.084,f.end)):0;
    const snap=f.counter?f.impulse:0,lag=f.counter?f.follow:0;
    const arch=.124*a-.119*b+.15*hurt-.101*slump+.07*lag-.048*snap;
    if(id==='jelly'){
      p.bend(1,.1,.57,.038*r+arch*.4,.073*w,.08*r,.016*w,.025*r+.046*a-.077*crush+.064*snap);
      for(let i=0;i<6;i++){
        const s=sin(3.82*t+i*1.23)*amp,dx=(i-2.5)*.146;
        p.bend(i+2,dx,.58,.169*s+-.53*dx*a+dx*(.72*b+.36*crush)-.21*hurt-.131*lag,.23*cos(3.82*t+i),.147*s,.018*w,.035*cos(t*3.8+i),.045*s);
      }
    }else if(id==='bug'){
      const flap=sin(t*13.7)*amp;
      p.bend(1,.07,.49,arch+.044*w,.12*r,.071*w);
      p.bend(2,.21,.52,arch+.1*w+.32*a-.44*crush,.125*w,0,0,.114*arch-.071*crush);
      p.bend(3,-.035,.535,.082*flap+.48*a-.17*b,.48*flap,.22*w);
      p.bend(4,.013,.488,.057*flap+.13*w+.12*a,.32*flap,.25*r);
      for(let i=5;i<=7;i++)p.bend(i,(i-6)*.24,.375,.1*sin(t*6+i*4)+.21*b-.32*a+.24*crush,.14*r,.097*w);
    }else if(id==='dragon'){
      p.bend(1,-.066,.498,.06*r+arch+.14*a-.18*crush,.067*w,.115*r);
      p.bend(2,.136,.715,.074*r+arch*1.25,.12*w,.094*r,-.21*arch,.2*arch+.027*r);
      p.bend(3,-.08,.724,.111*w-.14*b,.15*w,.22*r,0,.036*r);
      p.bend(4,.065,.302,.16*w-.46*b+.36*a,.1*w,.23*r);
      p.bend(5,.303,.184,.21*sin(t*4.1+.1)-.3*b,.21*w,-.35*r,0,.027*w);
    }else{
      p.bend(1,-.21,.58,.106*r-.157*a,.135*r,.15*w);
      p.bend(2,-.356,.735,.137*sin(t*3.66)+.325*a-.29*b-.19*crush,.19*w,.19*r,.021*r,.031*w);
      for(let i=0;i<2;i++){
        const side=i?1:-1;
        p.bend(3+i,.07*side,.37,side*(.119*r+.33*a-.194*b-.22*crush),.16*w,.197*w*side);
      }
    }
    if(field){
      const {x,y,z,h,flip}=field;
      p.place(geo,'idle',x,y+.256+h*(.034*r+.014*w),z,h,yaw,.021*r,color,0,0);
      if(flip)p.body.scale.x=-h;
      p.shadow.position.y=y+.046;
      return
    }
    // Separate arcs for the bell's rebound, the dive, the serpent's coil, and the ray's bank.
    const bounce=[.15*snap-.069*lag+.21*a,.279*a+.195*snap-.12*crush,.11*a-.033*d,.41*a-.24*crush+.136*lag][index];
    const y=[.236,.268,.178,.476][index]+.041*r+.017*w+.028*a+.021*d-.063*slump+bounce;
    const lunge=[.25,.74,.48,.83][index]*(f.heavy?.93:1.29)*d+.098*snap;
    const bank=[.025*w,.093*a-.068*b,-.033*a+.027*b,-.24*a+.15*b-.046*lag][index];
    const pose=die?'fade':hurt>.05?'hurt':slump?'stun':a>.06?'cast':b>.03?'attack':'idle';
    p.place(geo,pose,-4.66+.75*lunge-.234*a-.268*hurt,y,.55+.28*d,size*.86,
      yaw+.08+.056*w-.104*b,.021*r+arch*.62+bank,color,1.3*a+.52*b,
      f.motion&&!f.counter&&!f.support?f.peak*.271:0,die);
    if(f.counter)leads.forEach((index,i)=>{
      const node=p.pads[i];
      p.body.getVertexPosition(index,node).applyMatrix4(p.body.matrixWorld);
      node.z+=.153
    });
  };
  return p
}
// The small creatures have shorter torsos. Anchor their limbs to the shell,
// isolate the fin or wing root, and curl the nautilus arms independently.
const kinds=['crab','fish','cicada','shell'];
function escort(a,sheet,kind){
  const i=kinds.indexOf(kind),height=[143,141,143,134][i],size=[1.47,1.44,1.48,1.55][i];
  const point=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i];
  const weights=(x,y)=>{
    let joint=0,w=0;
    if(i===0){
      if(x>.22&&y>.32){joint=1;w=e(x,.237,.382)}
      else{joint=x<0?2:3;w=1-e(y,.1,.37)}
    }else if(i===1){
      joint=x<-.12?1:y>.48?2:3;
      w=joint===1?e(-x,.145,.361):e(Math.abs(y-.48),.24,.421)
    }else if(i===2){
      joint=y>.41?1:2+(x>0?1:0);w=joint===1?e(y,.412,.73)*(1-e(x,.018,.288)):1-e(y,.13,.36)
    }else{
      joint=1+Math.min(4,Math.max(0,Math.floor((y+.13*x)*6)));
      w=Math.max(e(x,.18,.426),1-e(y,.069,.36))
    }
    return [[0,joint,0,0],[1-w,w,0,0]]
  };
  const geo=anchor(a,relief(0,4+i,sheet,(x,y)=>.018+mound(x,y-.52,.43,.4,.17),weights,null,{size:240,height,base:232}),point,kind,height);
  const p=skin(a,sheet,kind,geo,7);
  p.pads=[p.socket];
  p.draw=(f,t,yaw,col,slot)=>{
    p.clock.value=t;
    const hover=i!==0,wind=sin(t*(3.1+i*.28)+slot*1.85),tuck=f.counter?f.ready:0;
    const strike=f.counter?f.drive:0,snap=f.counter?f.impulse:0;
    const recoil=!f.counter&&!f.support?f.kick:0;
    const fade=f.life?0:e(f.u,f.last+.013,f.end-.015);
    const limp=f.stun?.76:1,breath=wind*limp;
    for(let j=1;j<=5;j++){
      const swing=sin(t*5.67+j*1.25);
      let roll=.093*swing,spin=0;
      if(i===0)roll=j===1?.125*wind+.76*tuck-.47*strike:(j===2?1:-1)*(.099*swing+.24*strike);
      if(i===1){roll=j===1?.18*swing-.43*strike:.063*breath;spin=.29*wind}
      if(i===2){roll=j===1?.139*swing+.267*tuck-.148*snap:.116*wind;spin=j===1?.69*sin(t*22):0}
      if(i===3){roll=.14*swing+.2*tuck-.35*strike+.082*j*snap;spin=.22*breath}
      p.bend(j,i===1?-.187:.101,i===0?.39:.47,roll*limp,.05*wind,spin)
    }
    const x=slot===1?-1.88:-1.02,z=slot===1?(i===0?1.01:1.59):-2.35;
    const y=hover?(slot===2?1.24:.32)+.087*breath:.052+.027*breath;
    const pose=fade?'fade':recoil>.02?'hurt':f.stun?'stun':tuck>.04?'cast':strike>.04?'attack':'idle';
    p.place(geo,pose,x+.596*strike-.202*tuck-.256*recoil,y+.167*tuck+.105*snap-(hover?.17:0)*Number(f.stun),
      z+.115*strike,size*.92,yaw+.13*tuck-.17*strike,.048*breath+.16*tuck-.189*strike+.171*recoil-(1-limp)*.69,
      col,tuck+.83*strike,f.motion&&!f.counter&&!f.support?f.peak*.25:0,fade)
  };
  return p
}
// Use the same tentacles, wing roots, fins, relief and paint at the encounter
// site as in combat. The map camera is higher and the models are at party scale.
export function encounter(a,id){
  if(!a.fieldSheet){
    a.fieldSheet=readSheet(a.images.guardians,.57);
    a.track.push(a.fieldSheet.map)
  }
  const p=guardian(a,a.fieldSheet,id);
  const idle={counter:false,support:true,life:1,stun:false};
  p.show=(t,yaw,field)=>{
    p.body.visible=p.shadow.visible=true;
    p.draw(idle,t,yaw,tones[id],field)
  };
  return p
}
export function company(a){
  // Battle cameras look across the stage at a much shallower angle than exploration.
  const slope=Math.tan(a.battlefield.angle*Math.PI/180);
  const crew=readSheet(a.images.duellists,slope),foes=readSheet(a.images.guardians,slope);
  crew.faces=expressions();
  a.track.push(crew.map,foes.map,crew.faces);
  const crewCache={},cache={};
  function update(f,t,yaw,tones,eye){
    const byId={};
    for(const p of Object.values(crewCache))p.show(false);
    f.units.forEach((unit,i)=>{
      const row=['lu','qi','captain'].indexOf(unit.id);
      const p=crewCache[unit.id]??=ally(a,crew,row);
      byId[unit.id]=p;p.show(true);p.draw(f,t,eye,unit,i);
    });
    for(const p of Object.values(cache))p.body.visible=p.shadow.visible=false;
    for(const foe of f.foes){
      const {id,pic,life,stun,slot}=foe;
      const p=cache[id]??=(slot?escort(a,foes,pic):guardian(a,foes,pic));
      const acting=f.counter&&id===f.source,hit=!f.counter&&f.targets.includes(id);
      p.body.visible=p.shadow.visible=life>0||!!f.fallen?.includes(id);
      if(!p.body.visible)continue;
      const local={...f,life,stun,counter:acting,support:!hit||f.support};
      p.draw(local,t,yaw,tones[pic],slot);
      byId[id]=p
    }
    return byId
  }
  return {update,stats:()=>[...Object.values(crewCache),...Object.values(cache)].filter(p=>p.body.visible).map(p=>p.stats())}
}
