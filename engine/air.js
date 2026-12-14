import * as T from 'three';
import {TAU,PI} from './materials.js';

// Keep shadow texels in the same place on the ground as the view pans.
export function daylight(a,light,look){
  const v=new T.Vector3(12.4,16.22,-6.7),dir=v.clone().normalize();
  const right=dir.clone().cross(new T.Vector3(0,1,0)).normalize(),up=right.clone().cross(dir);
  const w=28/light.shadow.mapSize.x,h=26/light.shadow.mapSize.y;
  a.effects.push(()=>{
    const r=look.dot(right),u=look.dot(up);
    const at=light.target.position.copy(look);
    at.addScaledVector(right,Math.round(r/w)*w-r).addScaledVector(up,Math.round(u/h)*h-u);
    light.position.copy(at).add(v)
  })
}

// Bend the tips in the same world-space wind field in both the colour pass and the sun's depth pass.
export function wind(a){
  const bent=new Set();
  const leaves=new Set(['leaves','pine','autumn','grass','pink','ivy','daisy','banner','limeLeaves']);
  for(const o of a.scene.children){
    if(!leaves.has(o.name))continue;
    const amp=['grass','pink','ivy','daisy'].includes(o.name)?.029:.063;
    const bend=shader=>{
      shader.uniforms.gustTime=a.sunTime;
      shader.vertexShader='uniform float gustTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${amp.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`);
    };
    // Shadow-casting flower boxes and the inset garden share paint.
    // Install the colour pass once per material, the depth pass per caster.
    if(!bent.has(o.material)){
      bent.add(o.material);
      const old=o.material.onBeforeCompile;
      o.material.onBeforeCompile=sh=>{old(sh);bend(sh)};
      o.material.customProgramCacheKey=()=>o.name+'-leaves'
    }
    if(o.castShadow){
      const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:o.material.map,alphaTest:o.material.alphaTest,side:T.DoubleSide});
      depth.onBeforeCompile=bend;depth.customProgramCacheKey=()=>o.name+'-wind-depth';
      o.customDepthMaterial=depth;a.track.push(depth)
    }
  }
}

// Thin raised copper traces. Follow the engraved bends with a moving source of light.
function trace(a,path,y,delay,tint){
  const points=path.map(([x,z])=>new T.Vector3(x,y,z)),dist=[0];
  for(let i=1;i<points.length;i++){
    const u=points[i-1],v=points[i];
    a.beam(u.toArray(),v.toArray(),.018,'brass');
    dist.push(dist.at(-1)+u.distanceTo(v));
  }
  for(const pt of [points[0],points.at(-1)]){
    a.cyl(pt.x,pt.y,pt.z,.092,.026,0xd49b42,.092,10,[0,0,0],false);
    a.cyl(pt.x,pt.y+.015,pt.z,.053,.02,0x154452,.053,10,[0,0,0],false)
  }
  const light=a.glow(0,0,0,tint,.38,.88);
  a.effects.push(t=>{
    const n=(.22*t+delay)%1,f=n*dist.at(-1);
    let i=1;while(i<dist.length-1&&f>dist[i])i++;
    light.position.lerpVectors(points[i-1],points[i],(f-dist[i-1])/(dist[i]-dist[i-1]));
    light.position.y+=.041;light.material.opacity*=Math.min(n*10,1,(1-n)*10)
  });
}
function circuitry(a){
  for(const s of [-1,1])for(let j=0;j<3;j++){
    const q=j*.149;
    if(a.key==='lab'){
      const x=1.2+s*(.95+q);
      trace(a,[[x,-1.64],[x,-1.33+q],[x+s*.62,-.71+q],[x+s*(1.4+j*.71),-.71+q]],.024,.061*j,0x4dfbee)
    }
    if(a.key==='spire'){
      const x=s*(2.32+q);
      trace(a,[[x,-13.86],[x,-12.37+q],[x+s*.84,-11.53+q],[s*(4.6+j*.69),-11.53+q]],3.426,.1*j,0x87faff)
    }
    if(a.key==='vault'){
      const x=s*(1.02+q);
      trace(a,[[x,-2.06],[x,-1.52+q],[x+s*.91,-.61+q],[s*(3.7+j*.31),-.61+q]],.027,.062*j,0xfecb7f)
    }
  }
}
function dial(a,x,y,z,r){
  for(let j=0;j<48;j++){
    const u=TAU*j/48,c=Math.cos(u),s=Math.sin(u),big=j%4===0;
    a.box(x+r*c,y,z+r*s,big?.19:.089,.019,big?.039:.022,big?'brass':0xf5cd86,[0,-u,0],[1,1],0xffffff,false);
    if(big)a.cyl(x+(r-.165)*c,y,z+(r-.165)*s,.04,.023,0x51c0be,.04,6,[0,0,0],false);
  }
}
export function confetti(a,x,z,count,colors){
  const leaf=new T.OctahedronGeometry(1,0);
  for(let i=0;i<count;i++){
    const ang=i*2.399,r=.77+2.27*a.r()**2,X=x+Math.cos(ang)*r,Z=z+Math.sin(ang)*r*.68;
    if(Z>4.9||Math.abs(X)>12.84||Z<-2.43)continue;
    const size=.034+.058*a.r(),h=.029+.009*a.r();
    a.put(leaf,colors[i%colors.length],X,h,Z,size,.012,size*.45,[.12,a.r()*PI,.19],[1,1],0xffffff,false)
  }
  leaf.dispose()
}
export function spray(a,x,y,z,w,n){
  const g=new T.BufferGeometry(),pos=new Float32Array(n*3),seed=new Float32Array(n*4);
  for(let i=0;i<n*4;i++)seed[i]=a.r();
  const buf=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position',buf);
  const p=new T.Points(g,new T.PointsMaterial({map:a.halo,color:0x8efaff,opacity:.79,size:.178,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));
  p.frustumCulled=false;a.scene.add(p);
  a.effects.push(t=>{
    for(let i=0;i<n;i++){
      const k=i*4,u=(seed[k]+t*(.73+.34*seed[k+1]))%1;
      const dx=seed[k+2]-.5;
      buf.setXYZ(i,x+dx*w*(1+.5*u),y+(.34+seed[k+1]*.84)*4*u*(1-u),z+u*seed[k+3]*1.04)
    }
    buf.needsUpdate=true
  });
}
export function details(a){
  if(a.key==='quay'){
    dial(a,0,.046,.95,1.933);
    for(const k of [-1,1]){
      confetti(a,k*7.21,k<0?2.55:1.23,77,k<0?[0xfabe54,0xc94e18,0xe8792f]:[0xc3912c,0xfa9070,0xb5b237]);
      confetti(a,k*2.8,-2.45,36,[0xfdc780,0xf8888b,0xffbad1]);
      for(let j=0;j<3;j++){
        const x=k*1.91,z=5.31+[0,2.18,5.06][j];
        for(const h of [.58,.638,.696])a.hoop(x,h,z,.107,.022,0xc8a46b,PI/2);
      }
    }
    spray(a,0,2.836,-10.88,1.68,68);
  }
  if(a.key==='pass'){
    for(const k of [-1,1]){
      spray(a,k*4.55,-2.25,-5.67,1.91,123);
      spray(a,k*5.32,2.13,-12.52,1.64,65);
      const m=a.glow(k*5.32,2.22,-12.37,0x86ffff,3.03,.42);
      a.effects.push(t=>m.scale.x=3.03+.31*Math.sin(t*1.17));
      for(let j=0;j<6;j++){
        const z=-6.56,x=k*(1.53+j*.41);
        a.plant(x,2.12,z,.62+a.r()*.4,j%2?'ivy':'leaves',false)
      }
    }
  }
  if(a.key==='spire'){
    dial(a,0,3.442,-13.45,1.97);
    dial(a,0,.042,4,2.084);
  }
  if(['lab','spire','vault'].includes(a.key))circuitry(a);
}
