import * as T from 'three';
import {texture} from './materials.js';
const smooth=T.MathUtils.smoothstep;
export function readSheet(image){
  const el=document.createElement('canvas');el.width=image.width;el.height=image.height;
  const p=el.getContext('2d',{willReadFrequently:true});p.drawImage(image,0,0);
  const data=p.getImageData(0,0,el.width,el.height).data;
  const map=texture(el,true);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
  return {map,data}
}
// Close both sides of each pixel contour, including internal cutouts. Taper at the edge.
export function relief(row,face,art,depth,joint,form=null,{size:S=112,height:H=96,base=104}={}){
  const pos=[],norm=[],uv=[],tris=[],bones=[],weights=[];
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
    const d=.005+depth(x,y)*Math.sqrt(Math.min(1,radius/7));
    const nx=(depth(x-e,y)-depth(x+e,y))/(2*e),ny=(depth(x,y-e)-depth(x,y+e))/(2*e);
    const len=Math.hypot(nx,ny,1);
    const [bone,weight]=joint(x,y);
    const off=pos.length/3;cells[idx]=off;
    for(const k of [1,-1]){
      // A shallow forward pitch compensates for the elevated camera without lifting the boots.
      if(form)form(pos,x,y,d,k,i,j);else pos.push(x,y+.49*d*smooth(y,0,.15),k*d-y*.086);
      norm.push(nx/len,(ny+.12)/len,k/len);
      uv.push((face*S+i)/art.map.image.width,1-(row*S+j)/art.map.image.height);
      bones.push(...bone);weights.push(...weight);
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
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4));g.setIndex(tris);
  g.computeBoundingBox();g.computeBoundingSphere();g.boundingSphere.radius+=.23;
  return g;
}
