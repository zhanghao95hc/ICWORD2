import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {Workshop,PI,TAU} from './materials.js';
const gold=0xe1a654,iron=0x283944,bronze=0x93602f;
// Integrate only state-dependent drives. A speed change must never rotate
// the whole elapsed time at the new rate. Ignore time spent in a cached room.
export function drive(a,node,rate,reference){
  let last,speed,angle=0;
  a.effects.push((t,s)=>{
    const target=rate(s);
    if(!t||!last){speed=target;angle=t?angle:0}
    else{
      const dt=Math.min(.12,Math.max(0,t-last));
      const next=T.MathUtils.damp(speed,target,4.7,dt);
      angle+=dt*(next+speed)*.5;
      speed=next
      // Once the branch is live, take the short way around the dial to
      // meet the master hand. Keep the angle unwrapped across twelve.
      if(reference){
        const phase=reference(s);
        if(phase!=null){
          const error=phase-angle;
          angle+=Math.atan2(Math.sin(error),Math.cos(error))*(1-Math.exp(-4.8*dt))
        }
      }
    }
    last=t;node.rotation.z=angle
  })
}
export class Builder extends Workshop{
  plant(x,y,z,size,name='leaves',deep=true){
    const n=deep?3:1;
    for(let i=0;i<n;i++)this.panel(x,y+i*size*.045,z+i*.035,size,size*.94,name,[-.18-i*.22,(i===1?-1:i===2?1:0)+this.r()*.2-.1,0],[1,1],0xffffff,true)
  }
  tree(x,z,size,leaf='leaves',y=0){
    this.cyl(x,y+size*.29,z,size*.067,size*.6,'wood',size*.035,9);
    for(let j=0;j<8;j++){
      const a=j*2.4,v=j/8,dx=Math.cos(a)*size*v*.42,dz=Math.sin(a)*size*v*.39;
      const ty=y+size*(.93-v*.38);
      this.beam([x,y+size*.31,z],[x+dx,ty,z+dz],size*.03,0x53372b);
      this.plant(x+dx,ty,z+dz,size*(.54+this.r()*.25),leaf);
    }
    if(y>=0)this.contact(x,y,z,size*.88,size*.74);
  }
  pot(x,z,size=.8,kind='pink',y=0){
    this.cyl(x,y+size*.26,z,size*.22,size*.52,0xa85231,size*.35);
    this.cyl(x,y+size*.49,z,size*.37,size*.1,0xffb971);
    this.plant(x,y+size*.78,z,size*1.22,kind);if(y<.1)this.contact(x,y,z,size*1.7,size);
  }
  lantern(x,y,z,q=1,post=0,light=false){
    if(post){
      this.cyl(x,y+post*.5,z,.056*q,post,iron);
      for(const [h,r] of [[.09,.21],[.27,.13],[post-.19,.095]])this.cyl(x,y+h,z,r*q,.13,bronze);
      y+=post;
    }
    this.cyl(x,y,z,.23*q,.11*q,iron,.17*q,6);
    this.cyl(x,y+.51*q,z,.33*q,.25*q,iron,.07*q,6);
    this.cyl(x,y+.66*q,z,.065*q,.18*q,gold,.025*q);
    this.luminous(new T.CylinderGeometry(.18*q,.125*q,.38*q,6),x,y+.22*q,z,0xffbc48,3.6);
    for(let k=0;k<6;k++){
      const a=k*PI/3;
      this.cyl(x+Math.cos(a)*.17*q,y+.22*q,z+Math.sin(a)*.17*q,.017*q,.39*q,bronze,.017*q,5)
    }
    this.glow(x,y+.2*q,z+.21*q,0xffab32,2.25*q,.88);
    if(light)this.lamp(x,y+.18*q,z+.4*q,0xff9840,5.9*q,4.3*q);
  }
  column(x,z,h=5,r=.42,mat='brick',bottom=0){
    this.cyl(x,bottom+h/2,z,r,h,mat,r*.89,12);
    for(const [dy,sz,t,m] of [[.17,1.55,.34,mat],[.38,1.37,.1,gold],[.51,1.17,.13,mat],[h-.41,1.23,.13,gold],[h-.18,1.57,.31,mat]]){
      this.cyl(x,bottom+dy,z,r*sz,t,m,r*sz,12)
    }
  }
  rail(x1,x2,z,y=0,wood=false,h=.78){
    const n=Math.max(1,Math.round((x2-x1)/1.8)),span=(x2-x1)/n,mat=wood?'wood':'brick';
    for(let j=0;j<=n;j++){
      const x=x1+j*span;
      this.box(x,y+h*.55,z,.27,1.1*h,.26,mat);
      this.box(x,y+h*1.16,z,.35,.087,.34,gold);
      if(j===n)break;
      if(wood){
        this.beam([x,y+.08,z],[x+span,y+h*.77,z],.044,bronze);
        this.beam([x,y+h*.77,z],[x+span,y+.08,z],.044,bronze);
      }else for(let k=1;k<5;k++){
        this.cyl(x+span*k/5,y+h*.5,z,.068,h*.86,mat,.052,7)
      }
    }
    this.box((x1+x2)*.5,y+h*.88,z,x2-x1,.13,.18,mat,[0,0,0],[n,1]);
    this.box((x1+x2)*.5,y+.07,z,x2-x1,.15,.24,mat,[0,0,0],[n,1]);
  }
  barrel(x,z,q=1,y=0){
    this.cyl(x,y+.43*q,z,.38*q,.86*q,'wood',.38*q);
    for(const h of [.1,.67,.84])this.cyl(x,y+h*q,z,.393*q,.054*q,iron);
    this.cyl(x,y+.878*q,z,.334*q,.025,'wood');
    this.contact(x,y,z,1.6*q,1.1*q);
  }
  stalls(x,z,teal=true){
    const mat=teal?0x147d81:0xbf4828;
    this.box(x,.45,z,2.65,.9,1,'wood');
    this.box(x,.937,z,2.82,.11,1.14,bronze);
    for(const k of [-1,1])this.cyl(x+k*1.21,1.57,z-.25,.071,3.14,'wood');
    for(let i=0;i<9;i++){
      const sx=x+(i-4)*.348,m=i%2?0xffe9a8:mat;
      this.box(sx,2.68,z,.35,.072,1.92,m,[.43,0,0]);
      this.box(sx,2.17,z+.87,.35,.31,.062,m);
      this.cyl(sx,2.024,z+.87,.177,.064,m,.177,12,[PI*.5,0,0])
    }
    for(let i=-1;i<=1;i++)this.plant(x+i*.72,1.24,z+.13,.81,i===0?'daisy':'fruit',false);
    this.lantern(x-1.22,1.31,z+.36,.72);
  }
  arch(x,y,z,r,mat='brick'){
    for(let i=0;i<19;i++){
      const a=(i+.5)*PI/19;
      this.box(x+Math.cos(a)*r,y+Math.sin(a)*r,z,i===9?.4:.28,r*.163,.36,mat,[0,0,a])
    }
    this.hoop(x,y,z+.19,r-.13,.037,gold,0,0,PI);
  }
  cog(x,y,z,r,rate=.26,front=0xc1873a){
    const group=new T.Group();group.position.set(x,y,z);this.scene.add(group);
    const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0xe7b368,shininess:33});
    const pieces=[];
    // The enamel hub, ribs and rivets spin with the rim in a single draw.
    function add(g,a=0,offset=0,z=0,tone=front){
      g.rotateZ(a);g.translate(Math.cos(a)*offset,Math.sin(a)*offset,z);
      const {count}=g.attributes.position;
      const paint=new Float32Array(count*3),ink=new T.Color(tone);
      for(let i=0;i<count;i++)ink.toArray(paint,i*3);
      g.setAttribute('color',new T.BufferAttribute(paint,3));
      pieces.push(g.index?g.toNonIndexed():g)
    }
    const boss=(radius,depth,z,color)=>add(new T.CylinderGeometry(radius*r,radius*r,depth*r,12).rotateX(PI/2),0,0,z*r,color);
    add(new T.TorusGeometry(r*.86,r*.116,6,40));
    add(new T.TorusGeometry(r*.78,r*.026,5,40),0,0,r*.087,0xffcf7b);
    boss(.234,.26,0,front);
    boss(.183,.044,.141,0xffcf83);
    boss(.147,.038,.169,0x153444);
    boss(.066,.044,.194,0x559f99);
    for(let i=0;i<20;i++)add(new T.BoxGeometry(.18*r,.125*r,.16*r),TAU*i/20,.982*r);
    for(let i=0;i<8;i++){
      const angle=PI*i/4;
      add(new T.BoxGeometry(r*.67,.09*r,.132*r),angle,r*.49);
      add(new T.BoxGeometry(r*.493,.03*r,.024*r),angle,r*.504,r*.072,0xffcd77);
      add(new T.BoxGeometry(.117*r,.125*r,.039*r),angle,r*.875,r*.119,0x694135);
      add(new T.CylinderGeometry(.037*r,.04*r,.035*r,6).rotateX(PI/2),angle,r*.875,r*.146,0xffda8a)
    }
    const gear=new T.Mesh(mergeParts(pieces),mat);gear.castShadow=gear.receiveShadow=true;group.add(gear);
    if(typeof rate==='function')drive(this,group,rate);
    else this.effects.push(t=>group.rotation.z=t*rate);
    return group;
  }
  gem(x,y,z,r,color=0x52f1ff){
    let core,wire;
    if(this.key==='arena'){
      core=this.luminous(new T.OctahedronGeometry(r),x,y,z,color,1.65);core.scale.y=1.76;
      wire=this.mesh(new T.OctahedronGeometry(r*1.04),new T.MeshBasicMaterial({color:0xffedbc,wireframe:true}),x,y,z);
      wire.scale.y=core.scale.y
    }else{
      // Faceted electro-optic glass with an octagonal brass retaining band.
      const cut=[[0,-1.63],[.76,-.53],[.93,0],[.87,.42],[.44,1.25],[.22,1.48],[0,1.48]];
      const geo=new T.LatheGeometry(cut.map(([u,v])=>new T.Vector2(r*u,r*v)),8);
      const vertex=geo.attributes.position,tones=[];
      for(let i=0;i<vertex.count;i++){
        const row=i%cut.length;
        const level=[.068,.132,.47,.215,.62,.8,.85][row]*(Math.floor(i/cut.length)%2?.64:1);
        tones.push(level*.69,level,level*.96)
      }
      geo.setAttribute('color',new T.Float32BufferAttribute(tones,3));
      const glass=new T.MeshPhongMaterial({color,vertexColors:true,flatShading:true,shininess:47,specular:0xd1fff5,emissive:0x0c2330});
      core=this.mesh(geo,glass,x,y,z);
      wire=this.mesh(new T.TorusGeometry(r*.947,r*.047,5,8).rotateX(PI/2),new T.MeshPhongMaterial({color:gold}),x,y,z)
    }
    const halo=this.glow(x,y,z+.08,color,6*r,this.key==='arena'?.6:.43);
    this.effects.push(t=>{
      core.position.y=wire.position.y=y+.08*Math.sin(t*2.35+x);
      core.rotation.y=wire.rotation.y=t*1.6;
    });
    this.hoop(x,y-.19,z,r*1.42,.028,gold,1.34);
    return {core,halo}
  }
  wheel(x,y,z,r,speed){
    const g=this.cog(x,y,z,r,speed,0x986332);
    for(let i=0;i<14;i++){
      const a=TAU*i/14,m=this.mesh(new T.BoxGeometry(.16*r,.25*r,.52*r),this.surface('wood').clone(),0,0,0,true);
      m.material.vertexColors=false;m.rotation.z=a;m.position.set(r*Math.cos(a),r*Math.sin(a),0);g.add(m)
    }
    this.hoop(x,y,z+r*.2,r*.88,.074,bronze);
    return g;
  }
  water(x,y,z,width,depth,fall=false,dark=false){
    if(!fall&&this.reflect&&(['quay','pass','vault','bay'].includes(this.key)||this.battlefield?.mirror)){
      const surface=new Reflector(new T.PlaneGeometry(width,depth),{
        textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,
        shader:{
          uniforms:{clock:{value:0},sunset:{value:this.pic==='jelly'?1:0},dim:{value:dark?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},
          vertexShader:`uniform mat4 textureMatrix;
            varying vec4 mirror; varying vec3 pos;
            void main(){mirror=textureMatrix*vec4(position,1.);pos=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
          fragmentShader:`uniform sampler2D tDiffuse;
            varying vec4 mirror;varying vec3 pos;uniform float clock,dim,sunset;
            float noise(vec2 uv){
              vec2 p=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
              vec4 n=fract(sin(dot(p,vec2(21.15,73.23))+vec4(0.,21.15,73.23,94.38))*444.19);
              return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
            }
            void main(){
              vec2 q=pos.xz;float t=clock;
              float a=noise(q*vec2(1.52,9.9)+vec2(t*.63,-t*.83));
              float b=noise(q*vec2(4.1,21.)+vec2(-t,.31*t+a));
              float c=noise(q*.62+vec2(.13*t,.32*t));
              vec2 uv=mirror.xy/mirror.w+(vec2(a,b)-.5)*vec2(.017,.055)+vec2(0.,.01*sin(3.*q.x+q.y+t));
              vec3 image=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb;
              vec3 sea=mix(vec3(.005,.077,.143),vec3(.026,.39,.38),c*.87+a*.17);
              vec3 col=sea*.62+min(image,vec3(2.6))*vec3(.32,.46,.51);
              col+=vec3(1.4,1.3,.92)*smoothstep(1.44,1.69,a+.68*b+.14*c);
              col+=vec3(2.,1.44,.69)*pow(max(0.,1.-abs(q.x-2.+.68*q.y)*.14),3.)*smoothstep(1.,1.67,a+.7*b);
              if(sunset>.5){
                float gleam=pow(max(0.,1.-abs(q.x-1.57+.064*q.y+.66*a-.17*b)*.24),2.);
                col=mix(col,vec3(1.12,.479,.264),smoothstep(14.,62.,-q.y));
                col+=vec3(1.7,.807,.331)*gleam*smoothstep(.57,1.62,a+.58*b+.21*c);
              }
              gl_FragColor=vec4(dim*col,1.);
            }`
        }
      });
      surface.position.set(x,y,z);surface.rotation.x=-PI/2;
      this.scene.add(surface);this.track.push(surface.getRenderTarget());
      this.effects.push(t=>surface.material.uniforms.clock.value=t);
      return;
    }
    const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:{value:0},dim:{value:dark?.36:1},vertical:{value:fall?1:0}},
      vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
      float hash(vec2 q){return fract(sin(dot(q,vec2(17.3,67.3)))*2983.51);}
      void main(){
        float t=clock;vec2 q=vertical>.5?vec2(p.x*23.,(p.y+t*4.)*1.5):vec2(p.x*4.+t,p.z*19.+sin(4.*p.x+t)*.51);
        float a=sin(.9*q.x+.4*sin(q.y+t)+t)+sin(q.y+q.x*.43-t)+sin(q.x*.27-q.y*2.1+t*.6);
        float w=hash(floor(q*.53+a*.24));float s=smoothstep(1.65,2.83,a+w);
        vec3 col=mix(vec3(.007,.095,.14),vec3(.016,.55,.57),.49+.22*sin(p.z*.4+sin(p.x)+t*.52)+a*.06);
        if(vertical>.5)col+=vec3(.23,.46,.55)*(.25+.75*w);
        col+=vec3(.48,.92,1.)*s*(.15+w*.5);
        col+=vec3(2.5,1.4,.52)*s*pow(max(0.,1.-abs(p.x-1.65)*.18),4.);
        gl_FragColor=vec4(col*dim,1.);
      }`});
    const surface=this.mesh(new T.PlaneGeometry(width,depth),mat,x,y,z);surface.rotation.x=fall?0:-PI/2;
    this.effects.push(t=>mat.uniforms.clock.value=t);
  }
}
import {mergeGeometries as mergeParts} from 'three/addons/utils/BufferGeometryUtils.js';
export function tower(a,x,y,z,r,h,col,roof){
  a.cyl(x,y+h*.5,z,r,h,col,r,12,[0,0,0],false);
  a.cyl(x,y+h-.172,z,r*1.08,.22,0x303346,r*1.14);
  a.cyl(x,y+h,z,r*1.13,.2,0xe7ac52,r*1.13);
  a.cyl(x,y+h-1.53,z,r*1.054,.127,0x955e39,r*1.066);
  a.cyl(x,y+h-1.62,z,r*1.017,.061,0xe4b470,r*1.018);
  a.cyl(x,y+h+r*.8,z,r*1.24,r*1.65,roof,r*.05,10,[0,0,0],false);
  a.cyl(x,y+h+r*1.8,z,.08,.65,0xe7ac52,.022);
  for(let i=-1;i<=1;i++){
    const t=i*.82;
    const u=x+Math.sin(t)*r,v=z+Math.cos(t)*r;
    a.box(u,y+h-.921,v,.551*r,1.123,.087,iron,[0,t,0]);
    a.panel(u+Math.sin(t)*.052,y+h-.941,v+Math.cos(t)*.052,.47*r,.99,'window',[0,t,0]);
    a.box(u,y+h-1.435,v,.67*r,.11,.268,bronze,[0,t,0]);
  }
}
export function orrery(a,x,y,z,r){
  const disc=a.mesh(new T.CircleGeometry(r,48),new T.MeshBasicMaterial({map:a.tex('rose')}),x,y,z);
  a.hoop(x,y,z,r,.094,0xe7ac52);
  for(let i=0;i<3;i++){
    const ring=a.mesh(new T.TorusGeometry(r*(1.24+i*.13),.04,7,76),new T.MeshPhongMaterial({color:0xe7ac52,emissive:0x9f4f15}),x,y,z,true);
    a.effects.push(t=>ring.rotation.set(.84+i*.81,t*.27+i*1.39,t*.45,'ZXY'))
  }
  a.effects.push((t,s)=>disc.rotation.z=t*(s.stage>=8?.36:.083));
  a.glow(x,y,z+.2,0x3efaff,r*2.69,.58)
}
