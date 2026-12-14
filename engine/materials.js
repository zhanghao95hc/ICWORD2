import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const PI=Math.PI,TAU=PI*2,rad=PI/180;
export {ground,X,Z} from './terrain.js';
function rng(seed=351){
  return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
}
export const rand=rng();
export function texture(image,pixel=false){
  const t=new T.Texture(image);t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.magFilter=pixel?T.NearestFilter:T.LinearFilter;t.anisotropy=pixel?1:4;t.needsUpdate=true;return t;
}
export function haloMap(){
  const el=document.createElement('canvas');el.width=el.height=128;
  const p=el.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,64);
  for(const [t,a] of [[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+a+')');
  p.fillStyle=g;p.fillRect(0,0,128,128);return new T.CanvasTexture(el);
}
const palettes=['stone','brick','wood','redroof','brass','slate','greenroof','walnut','moss','portal','window','rose','shelf','scope','lift','rug','chip','compass','leaves','autumn','pine','pink','daisy','ivy','grass','fungi','fruit','lime','bay','cobble','banner','horology','dial','clay','quaywall','mosaic','indigo','bond','ivory','via','die','chrono','cell','register'];
export const textures=palettes;
export class Workshop{
  constructor(scene,images,key){
    this.scene=scene;this.images=images;this.key=key;this.groups=new Map();this.effects=[];this.track=[];this.mats={};this.maps={};this.halo=haloMap();this.r=rng(key.charCodeAt(0)*17+key.length);
    this.cube=new T.BoxGeometry();this.bill=new T.PlaneGeometry();
  }
  tex(k){
    if(!this.maps[k])this.maps[k]=texture(this.images[k]);
    return this.maps[k]
  }
  surface(name){
    const key=String(name);
    if(this.mats[key])return this.mats[key];
    const index=palettes.indexOf(key);
    let m;
    if(index<0)m=new T.MeshLambertMaterial({vertexColors:true});
    else{
      const cutout=index>=18&&index<27;
      const matte={vertexColors:true,map:this.tex(name),side:cutout?T.DoubleSide:T.FrontSide,alphaTest:cutout?.45:0};
      if(['brass','slate','greenroof','walnut','indigo','bond','ivory','via','die','chrono'].includes(name)){
        m=new T.MeshPhongMaterial({...matte,specular:name==='brass'?0x956e3c:0x463c3b,shininess:26});
      }else m=new T.MeshLambertMaterial(matte);
      if(['portal','window','rose','scope','lift','chip','fungi','bay','horology','dial','cell','die','chrono'].includes(name)){m.emissiveMap=m.map;m.emissive.setScalar(['rose','scope','chip'].includes(name)?.65:.33)}
    }
    return this.mats[key]=m;
  }
  // Bake each rigid piece's transform and UV scale into a material batch. Geometry remains fully three-dimensional.
  put(geo,name,x,y,z,w=1,h=1,d=1,rot=[0,0,0],tile=[1,1],tint=0xffffff,casts=true){
    let type=typeof name==='number'?'flat':name;
    if(type==='flat')tint=name;
    const k=type+Number(casts);
    if(!this.groups.has(k))this.groups.set(k,{type,casts,geos:[]});
    const g=geo.index?geo.toNonIndexed():geo.clone();
    const {uv,position}=g.attributes,col=new Float32Array(position.count*3),color=new T.Color(tint);
    for(let i=0;i<position.count;i++){
      col[i*3]=color.r;col[i*3+1]=color.g;col[i*3+2]=color.b;
      uv.setXY(i,uv.getX(i)*tile[0],uv.getY(i)*tile[1]);
    }
    g.setAttribute('color',new T.BufferAttribute(col,3));
    g.scale(w,h,d);g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot,'YXZ')));g.translate(x,y,z);
    this.groups.get(k).geos.push(g);
  }
  box(x,y,z,w,h,d,mat,rot=[0,0,0],tile=[1,1],tint=0xffffff,casts=true){this.put(this.cube,mat,x,y,z,w,h,d,rot,tile,tint,casts)}
  panel(x,y,z,w,h,mat,rot=[0,0,0],tile=[1,1],tint=0xffffff,casts=false){this.put(this.bill,mat,x,y,z,w,h,1,rot,tile,tint,casts)}
  floor(x,z,w,d,mat,u=1,v=1,y=0,tint=0xffffff){this.panel(x,y,z,w,d,mat,[-PI/2,0,0],[u,v],tint)}
  cyl(x,y,z,r,h,mat,top=r,n=12,rot=[0,0,0],casts=true){this.put(new T.CylinderGeometry(top,r,h,n),mat,x,y,z,1,1,1,rot,[1,1],0xffffff,casts)}
  hoop(x,y,z,r,tube,mat,rx=0,ry=0,arc=TAU){
    this.put(new T.TorusGeometry(r,tube,6,Math.max(16,Math.ceil(arc*6)),arc),mat,x,y,z,1,1,1,[rx,ry,0]);
  }
  beam(a,b,r,mat){
    const p=new T.Vector3(...a),q=new T.Vector3(...b),delta=q.clone().sub(p);
    const g=new T.CylinderGeometry(r,r*1.1,delta.length(),7);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()));
    const m=p.lerp(q,.5);this.put(g,mat,m.x,m.y,m.z);
  }
  mesh(geo,mat,x,y,z,shadow=false){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=shadow;this.scene.add(m);return m;
  }
  glow(x,y,z,color,size,opacity=.6){
    const sp=new T.Sprite(new T.SpriteMaterial({map:this.halo,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity,fog:false}));
    sp.position.set(x,y,z);sp.scale.set(size,size,1);this.scene.add(sp);this.effects.push(t=>sp.material.opacity=opacity*(.94+.06*Math.sin(4*t+x*9)));return sp;
  }
  contact(x,y,z,w,d,alpha=.64){
    const shadow=this.mesh(this.bill,new T.MeshBasicMaterial({map:this.halo,transparent:true,color:0x160b14,depthWrite:false,opacity:alpha}),x,y+.018,z);
    shadow.scale.set(w,d,1);shadow.rotation.x=-PI/2;return shadow;
  }
  lamp(x,y,z,color,power,dist,flicker=.07){
    const l=new T.PointLight(color,power,dist,1.65);l.position.set(x,y,z);this.scene.add(l);
    this.effects.push(t=>l.intensity=power*(1+flicker*Math.sin(2*t+x*8)+flicker*.38*Math.cos(6*t)));return l;
  }
  luminous(geo,x,y,z,color,bright=1.4){
    return this.mesh(geo,new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(bright)}),x,y,z);
  }
  finish(){
    for(const {type,geos,casts} of this.groups.values()){
      const mesh=this.mesh(mergeGeometries(geos,false),this.surface(type),0,0,0,casts);
      mesh.receiveShadow=true;mesh.name=type;
      for(const g of geos)g.dispose();
    }
    this.groups.clear();return this;
  }
  dispose(){
    const all=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);
    this.scene.traverse(o=>{if(o.geometry)all.add(o.geometry);if(o.material)all.add(o.material);if(o.shadow)o.shadow.dispose()});
    all.forEach(o=>o.dispose());
  }
}
