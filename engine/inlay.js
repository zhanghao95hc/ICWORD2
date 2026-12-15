import * as T from 'three';
import {PI,TAU} from './materials.js';

// Engraved channels use one opaque draw on each map. The distance coordinate
// follows the bends, so the glint neither jumps at corners nor speeds up on a
// short segment. Shading happens in the regular shadow and sightline pass.
const brass=0xc38a49,bronze=0x844830,ink=0x193138,leaf=0x38766c,gold=0xe8b96c;
const flat=[-PI/2,0,0],none=[0,0,0];
export function inlays(a){
  const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0x60412c,shininess:28});
  mat.customProgramCacheKey=()=> 'chased-metal';
  a.mats.inlay=mat;
  const signal={value:new T.Vector3()};
  a.signal=signal;
  const state={
    bay:s=>!!s.receiver?.twin?.done.power,lane:s=>!!s.receiver?.twin?.done.hold,
    hall:s=>!!s.receiver?.lit,model:s=>!!s.receiver?.runs?.length,
    quay:s=>s.stage>=2,clock:s=>s.finds.includes('divider'),customs:s=>s.finds.includes('tickets'),
    vault:s=>s.pump>=2,lab:s=>s.stage>=5,pass:s=>s.relay.length===3,spire:s=>s.checked
  }[a.key];
  let mix;
  a.effects.push((t,s,c,dt)=>{
    const powered=state(s)?1:0;
    mix=mix==null||!t?powered:T.MathUtils.damp(mix,powered,4.5,dt);
    signal.value.set(t,mix,t?1:0)
  });
  // A continuous ribbon with a rounded centreline, even at diagonal elbows.
  return (y,points,tint=brass,w=.075)=>{
    const spine=[],pos=[],uv=[],idx=[];
    const raw=points.map(([x,z])=>new T.Vector2(x,z));
    spine.push(raw[0]);
    for(let i=1;i<raw.length-1;i++){
      const p=raw[i],prev=raw[i-1],next=raw[i+1];
      const radius=Math.min(.235,prev.distanceTo(p)*.38,next.distanceTo(p)*.38);
      if(radius<.001)continue;
      const offset=q=>q.clone().sub(p).setLength(radius).add(p);
      const bend=new T.QuadraticBezierCurve(offset(prev),p,offset(next));
      spine.push(...bend.getPoints(5))
    }
    spine.push(raw.at(-1));
    let distance=0;
    const width=Math.max(.07,w*1.44);
    for(let i=0;i<spine.length;i++){
      const p=spine[i],before=spine[i-1],after=spine[i+1];
      const dir=q=>q.clone().sub(p).normalize();
      const tangent=(after?dir(after):new T.Vector2()).sub(before?dir(before):new T.Vector2()).normalize();
      if(before)distance+=before.distanceTo(p);
      for(const side of [-1,1]){
        pos.push(p.x-tangent.y*width*side,y,p.y+tangent.x*width*side);
        uv.push(distance,side)
      }
      const j=2*i;
      if(i)idx.push(j-2,j-1,j,j,j-1,j+1)
    }
    const strip=new T.BufferGeometry();
    strip.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    strip.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    strip.setIndex(idx);strip.computeVertexNormals();
    a.put(strip,'inlay',0,0,0,1,1,1,none,[1,1],tint,false);
    strip.dispose()
  }
}
export function shadeInlay(shader,a){
  shader.uniforms.signal=a.signal;
  shader.vertexShader='varying vec2 channel;\n'+shader.vertexShader.replace('#include <uv_vertex>',
    '#include <uv_vertex>\n channel=uv;');
  shader.fragmentShader='varying vec2 channel; uniform vec3 signal;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float across=abs(channel.y);
    float aa=clamp(fwidth(channel.y)*.58,.027,.43);
    float metal=1.-smoothstep(.37-aa,.37+aa,across);
    float rim=1.-smoothstep(.03,.1+aa,abs(across-.75));
    float nick=sin(19.*townPos.x+32.*townPos.z)*sin(61.*townPos.x-14.*townPos.z);
    float flint=1.-smoothstep(.05,.14+aa,abs(channel.y+.23));
    vec3 copper=outgoingLight*(.44+.18*nick+.5*flint);
    vec3 enamel=vec3(.015,.037,.038)+.047*outgoingLight;
    outgoingLight=mix(enamel,copper,metal+.53*rim)+vec3(.032,.016,.004)*rim;
    float front=cos(1.49*channel.x-signal.x*2.34);
    float wave=pow(max(0.,front),12.)*signal.z;
    vec3 pulse=mix(vec3(.81,.35,.08),vec3(.08,.78,.64),signal.y);
    outgoingLight+=pulse*(.042+.49*wave)*metal;
    #include <opaque_fragment>`)
}

// Low, chamfered fittings replace square decals. The contact and its rim
// sit at different heights so the cap catches the light from a moving camera.
export function socket(a,x,y,z,size=.56){
  const r=size*.425;
  a.cyl(x,y+.001,z,r,.012,bronze,r*.91,8,none,false);
  a.cyl(x,y+.012,z,r*.9,.011,ink,r*.83,8,none,false);
  a.cyl(x,y+.021,z,r*.63,.011,brass,r*.55,8,none,false);
  a.cyl(x,y+.03,z,r*.34,.009,leaf,r*.27,6,none,false);
  for(const k of [-1,1])a.box(x+k*r*.71,y+.021,z,r*.17,.012,r*.2,gold,none,[1,1],0xffffff,false)
}

// A flush civic timepiece. The clockmaker's dial, the harbour rose and
// the tower's receiving plate share the same hour marks and cast lugs.
export function roundel(a,x,y,z,r,face='chrono',accent=leaf){
  const scale=r/2;
  const zone=(s,h,mat,n=48)=>a.cyl(x,y+h,z,r*s,.008,mat,r*s-.008,n,none,false);
  zone(1,.001,bronze,24);
  zone(.969,.009,'brass',24);
  zone(.942,.017,ink,48);
  zone(.843,.025,accent,48);
  zone(.809,.033,bronze,48);
  zone(.776,.041,ink,48);
  a.put(new T.CircleGeometry(.743*r,64),face,x,y+.047,z,1,1,1,flat,[1,1],0xe2ded2,false);
  a.hoop(x,y+.05,z,.744*r,.026*scale,gold,PI/2);
  for(let j=0;j<64;j++){
    const angle=TAU*j/64,c=Math.cos(angle),s=Math.sin(angle),major=j%8===0;
    const set=(at,h,w,d,mat,turn=0)=>a.box(x+r*c*at,y+h,z+r*s*at,w*scale,.012,d*scale,mat,[0,-angle+turn,0],[1,1],0xffffff,false);
    set(.894,.03,major?.22:j%2?.056:.105,major?.061:.026,j%2?brass:gold);
    if(!major)continue;
    set(.804,.053,.186,.186,brass,PI/4);
    set(.804,.062,.128,.128,ink,PI/4);
    set(.804,.072,.076,.076,j%16===0?0x80d7ba:gold,PI/4);
    for(const k of [-1,1]){
      const b=angle+k*.118;
      a.cyl(x+r*.911*Math.cos(b),y+.037,z+r*.911*Math.sin(b),.031*scale,.014,brass,.018*scale,6,none,false)
    }
  }
  if(face==='chrono')return;
  // Seven gold fingers on each edge sit inside a compact ceramic package.
  for(let side=0;side<4;side++){
    const phi=side*PI/2,s=Math.sin(phi),c=Math.cos(phi);
    for(let i=-3;i<=3;i++){
      const l=i*.093*scale;
      a.box(x+c*r*.24-s*l,y+.059,z+s*r*.24+c*l,.194*scale,.015,.041*scale,gold,[0,-phi,0],[1,1],0xffffff,false)
    }
  }
  a.box(x,y+.067,z,r*.433,.023,r*.433,brass,none,[1,1],0xffffff,false);
  a.box(x,y+.083,z,r*.39,.014,r*.39,ink,none,[1,1],0xffffff,false);
  a.floor(x,z,r*.35,r*.35,'chip',1,1,y+.093,0xc1dfda)
}
