import * as T from 'three';
import {texture} from './materials.js';
const smooth=T.MathUtils.smoothstep;
// Align the two surfaces along the viewing direction. The rear must move down
// as the front moves up, or it projects above the silhouette in an elevated view.
// Fade the correction at the soles to preserve contact with the ground.
export function surfaceY(y,signedDepth,slope=.54){
  return y+slope*signedDepth*smooth(y,0,.15)
}
export function readSheet(image,slope){
  const el=document.createElement('canvas');el.width=image.width;el.height=image.height;
  const p=el.getContext('2d',{willReadFrequently:true});p.drawImage(image,0,0);
  const data=p.getImageData(0,0,el.width,el.height).data;
  const map=texture(el,true);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
  return {map,data,slope}
}
// A nod or a three-quarter turn can project several pixels of an extruded
// cheek across the mouth. Use the animated centre surface as the registration
// reference, preserving real view depth, lighting, silhouettes and self-occlusion.
export function registerFace(shader){
  shader.vertexShader='attribute float cheekDepth;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    if(cheekDepth!=0.){
      mat4 joint=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
      vec4 axis=bindMatrix*vec4(0.,.54,1.,0.);
      vec3 relief=(modelViewMatrix*(bindMatrixInverse*(joint*axis))).xyz*cheekDepth;
      vec3 mid=mvPosition.xyz-relief;
      mvPosition.xy=mix(mvPosition.xy,mid.xy*(mvPosition.z/mid.z),.87);
      gl_Position=projectionMatrix*mvPosition;
    }`)
}
// Close both sides of each pixel contour, including internal cutouts. Taper at the edge.
export function relief(row,face,art,depth,joint,form=null,{size:S=112,height:H=96,base=104}={}){
  const pos=[],norm=[],uv=[],tris=[],bones=[],weights=[],cheeks=[];
  const cells=new Int32Array((S+1)*(S+1)).fill(-1);
  const solid=(i,j)=>i>=0&&i<S&&j>=0&&j<S&&art.data[((row*S+j)*art.map.image.width+face*S+i)*4+3]>120;
  // Feather the relief to a sub-pixel bevel around the outline and holes. This avoids a thick
  // dark vertical band on the hat brim at the three-quarter camera angle.
  const bevel=new Float32Array(S*S);
  for(let j=1;j<S-1;j++)for(let i=1;i<S-1;i++){
    const k=j*S+i;
    if(solid(i,j))bevel[k]=Math.min(8,bevel[k-1]+1,bevel[k-S]+1,bevel[k-S-1]+1.41,bevel[k-S+1]+1.41)
  }
  for(let j=S-2;j>0;j--)for(let i=S-2;i>0;i--){
    const k=j*S+i;
    bevel[k]=Math.min(bevel[k],bevel[k+1]+1,bevel[k+S]+1,bevel[k+S+1]+1.41,bevel[k+S-1]+1.41)
  }
  function point(i,j){
    const idx=i+j*(S+1);if(cells[idx]>=0)return cells[idx];
    const x=(i-S/2)/H,y=(base-j)/H,e=.023;
    const k0=j*S+i;
    const radius=Math.min(bevel[k0],bevel[k0-S],bevel[k0-1],bevel[k0-S-1]);
    // A linear bevel limits the first pixel's depth jump at hair and brim edges.
    const d=.001+(.004+depth(x,y))*Math.min(1,radius/6);
    const nx=(depth(x-e,y)-depth(x+e,y))/(2*e),ny=(depth(x,y-e)-depth(x,y+e))/(2*e);
    const len=Math.hypot(nx,ny,1);
    const [bone,weight]=joint(x,y);
    const off=pos.length/3;cells[idx]=off;
    for(const k of [1,-1]){
      if(form)form(pos,x,y,d,k,i,j);else pos.push(x,surfaceY(y,k*d,art.slope),k*d-y*.086);
      norm.push(nx/len,(ny+.12)/len,k/len);
      uv.push((face*S+i)/art.map.image.width,1-(row*S+j)/art.map.image.height);
      bones.push(...bone);weights.push(...weight);
    }
    if(S===112){
      const dz=(pos[3*off+2]-pos[3*off+5])*.5*smooth(y,.49,.677);
      cheeks.push(dz,-dz)
    }
    return off
  }
  function seam(a,b){tris.push(a,b+1,b,a,a+1,b+1)}
  for(let j=0;j<S;j++)for(let i=0;i<S;i++)if(solid(i,j)){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
    tris.push(a,d,c,a,c,b,a+1,b+1,c+1,a+1,c+1,d+1);
    if(!solid(i-1,j))seam(a,d);
    if(!solid(i,j+1))seam(d,c);
    if(!solid(i+1,j))seam(c,b);
    if(!solid(i,j-1))seam(b,a);
  }
  const g=new T.BufferGeometry();
  for(const [key,array,n] of [['position',pos,3],['normal',norm,3],['uv',uv,2],['skinWeight',weights,4]])g.setAttribute(key,new T.Float32BufferAttribute(array,n));
  if(S===112)g.setAttribute('cheekDepth',new T.Float32BufferAttribute(cheeks,1));
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4));g.setIndex(tris);
  g.computeBoundingBox();g.computeBoundingSphere();g.boundingSphere.radius+=.23;
  return g;
}
