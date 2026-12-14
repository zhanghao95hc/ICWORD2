// The reference grid has a still and two stride extremes. Register the still by torso,
// leaving the gait and the foot placement to the runtime skeleton.
const sharp=require('sharp'),fs=require('node:fs');
const S=112,H=96;
const views=[['walk',0],['lu-east',0],['walk',1],['lu-east',1],['walk',2],['lu-west',1],['lu-west',2],['lu-west',0]];
const raw={width:S,height:S,channels:4};
const bounds=(p,y0,y1,threshold=120)=>{
  let l=S,r=0;
  for(let y=y0;y<y1;y++)for(let x=0;x<S;x++)if(p[4*(y*S+x)+3]>threshold){l=Math.min(l,x);r=Math.max(r,x)}
  return [l,r]
};
async function cut([src,row],i){
  const pic=sharp('art/'+src+'.png'),{height}=await pic.metadata();
  const bottom=Math.round(height*(row+1)/3),top=Math.round(height*row/3);
  const layer=await pic.extract({left:0,top,width:384,height:bottom-top}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let l=384,r=0,t=height,b=0;
  for(let k=0;k<layer.data.length;k+=4)if(layer.data[k+3]>124){
    const x=(k/4)%384,y=Math.floor(k/4/384);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  const {data,info}=await sharp(layer.data,{raw:layer.info}).extract({left:l,top:t,width:r-l+1,height:b-t+1}).resize({height:H}).raw().toBuffer({resolveWithObject:true});
  const centered=Buffer.alloc(S*S*4),w=info.width;
  for(let y=0;y<H;y++)for(let x=0;x<w;x++){
    const offset=(y*w+x)*4,k=((y+8)*S+x+Math.floor((S-w)/2))*4;
    if(data[offset+3]<123)continue;
    data.copy(centered,k,offset,offset+3);centered[k+3]=255;
  }
  const [a,c]=bounds(centered,89,97),[e,f]=bounds(centered,12,36);
  const shift=Math.round(55.5-(a+c)*.32-(e+f)*.18);
  const result=Buffer.alloc(S*S*4);
  centered.copy(result,Math.max(0,shift*4),Math.max(0,-shift*4));
  console.log(i,bounds(result,12,36),bounds(result,89,97),bounds(result,98,104));
  return result
}

// Arm contours are measured on the registered 96-pixel figure in each direction.
// They get their own relief and shoulder sockets, so the hand can swing past the coat.
const sleeves=[
 [[45,43,49,46,46,60,42,63,41,68,35,69,35,57,40,52],[62,43,68,43,77,54,77,69,69,69,66,58]],
 [[46,46,51,46,51,55,46,65,44,72,35,73,37,59,42,52],[64,48,67,47,74,57,74,68,69,68,67,58]],
 [[51,43,55,41,59,43,61,58,61,68,53,69,51,65,49,57]],
 [[61,46,65,44,68,46,71,55,75,67,73,72,68,72,62,61,59,48],[39,55,44,53,48,54,41,66,37,65]],
 [[41,53,47,52,47,57,40,65,36,64],[62,43,66,42,74,54,75,65,70,65,62,54]],
 [[46,43,51,44,51,52,47,67,42,69,38,65,38,54],[64,53,69,52,71,59,68,61,65,57]],
 [[52,44,56,43,60,44,62,57,61,67,55,67,52,60,50,50]],
 [[59,45,62,43,65,45,72,57,74,67,69,70,64,64,59,51],[47,46,48,53,43,66,39,67,39,56]]
];
function inside(a,x,y){
  let on=false;
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    if((a[i+1]>y)!==(a[j+1]>y)&&x<(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])+a[i])on=!on
  }
  return on;
}
const idx=(x,y)=>(y*S+x)*4;
function separate(p,d){
  const parts=[Buffer.from(p),...Array.from({length:4},()=>Buffer.alloc(p.length))];
  const opening=[[47,64],[49,65],null,null,null,null,null,[45,60]][d];
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const k=idx(x,y);if(!p[k+3])continue;
    if(y>87||opening&&y>68&&x>=opening[0]&&x<=opening[1]&&y>71-Math.abs(x-56)*.28){
      parts[0][k+3]=0;continue
    }
    const arm=sleeves[d].findIndex(a=>inside(a,x+.5,y+.5));
    if(arm<0)continue;
    p.copy(parts[arm+1],k,k,k+4);
    // Extend the layer of fabric just beneath each sleeve, using rows from the same coat.
    const side=[2,6].includes(d),edge=d===3?67:d===5?45:56;
    const limit=side?12:12+(y-45)*.11;
    if(side){
      const strap=d===2?66-(y-41)*.9:48+(y-41)*.78;
      const white=[0x9c858aff,0xba9d96ff,0xc6b0aaff,0xe1d0c1ff,0xf8e9d6ff];
      const rgb=Math.abs(x-strap)<2.2?(Math.abs(x-strap)>1.19?0x352130ff:0x82503bff):white[Math.min(4,Math.max(0,Math.floor((x-49)/3)))];
      parts[0].writeUInt32BE(rgb,k);
    }else if(Math.abs(x-56)>limit||d===3&&x>edge||d===5&&x<edge){
      parts[0][k+3]=0;
    }else{
      const get=Math.round(x+(x>=56?-1:1)*(2+Math.abs(x-56)*.45));
      const f=idx(get,y);
      if(p[f+3])p.copy(parts[0],k,f,f+4);
    }
  }
  // Borrow the actual embroidered boot for this view. Ankles are individually registered.
  const [ankle,left,right,high]=[[51,46,55,88],[51,46,57,88],[54,49,66,89],[58,54,68,89],[51,47,55,88],[51,42,57,89],[56,43,60,88],[58,52,63,87]][d];
  const leg=parts[3];
  for(let y=0;y<104-high;y++)for(let x=left;x<=right;x++){
    const j=idx(x,high+y),k=idx(56+x-ankle,high+y);
    p.copy(leg,k,j,j+4)
  }
  const cloth=[0x191624ff,0x1a222fff,0x21303aff,0x2b3d46ff,0x384b50ff,0x41535aff];
  // The forward views reveal the inside of the split coat as the legs pass.
  // It has its own depth behind both hip sockets and a teal facing along the bottom.
  if(opening)for(let y=63;y<86;y++)for(let x=40;x<72;x++){
    const u=x-(d===1?54:d===7?57:56),hem=84-Math.floor(Math.abs(u)*.13);
    if(Math.abs(u)>11+Math.floor((y-63)*.18)||y>hem)continue;
    const shade=Math.abs(u)<2?0x191925ff:Math.abs(u)>9?0x252233ff:0x393145ff;
    parts[4].writeUInt32BE(y===hem?0x171625ff:y===hem-1?0x20434bff:shade,idx(x,y));
  }
  for(let y=64;y<high;y++){
    const w=y<76?5.5:y>85?4.5:5;
    for(let u=-6;u<=5;u++){
      const radius=Math.abs(u+.5);
      if(radius>w)continue;
      const crease=y>79&&y<85&&Math.abs(y-82+u*.5)<1?-1.3:y===78&&u>0?.65:0;
      const n=radius>w-1||y===high-1?0:Math.max(1,Math.min(5,Math.round(4-radius*.62+(u<0?.0:.6)+(y+u*.4>83?-.78:0)+crease)));
      leg.writeUInt32BE(cloth[n],idx(56+u,y))
    }
  }
  return parts
}
async function bake(){
  fs.mkdirSync('output/hero',{recursive:true});
  const layers=[],stills=[];
  for(let i=0;i<8;i++){
    const pixels=await cut(views[i],i);
    stills.push({input:pixels,raw,left:(i%4)*S,top:Math.floor(i/4)*S});
    separate(pixels,i).forEach((input,k)=>layers.push({input,raw,left:i*S,top:k*S}));
  }
  for(const [id,w,h,list] of [['sources',4,2,stills],['layers',8,5,layers]]){
    const art=await sharp({create:{width:S*w,height:S*h,channels:4,background:'#00000000'}}).composite(list).png().toBuffer();
    if(id==='layers')await sharp(art).webp({lossless:true}).toFile('assets/traveller.webp');
    await sharp(art).flatten({background:'#77766c'}).resize(S*12,S*12*h/w,{kernel:'nearest'}).png().toFile('output/hero/'+id+'.png');
  }
}
bake().catch(e=>{console.error(e);process.exitCode=1})
