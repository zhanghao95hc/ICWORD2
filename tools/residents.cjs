// Register all costume frames at the soles. Keep the head height and root stable as a hand moves.
const sharp=require('sharp'),fs=require('node:fs');
const rows=[0,311,624,929,1263],cols=[0,350,626,896,1246],size=112,H=96;
const cast=['captain','qi','kid','merchant'];
async function bake(){
  fs.mkdirSync('output/people',{recursive:true});
  for(const [file,left,right] of [['kidFace',4,716],['merchantFace',716,1462],['owlFace',1462,2172]]){
    await sharp('art/neighbors.png').extract({left,top:0,width:right-left,height:714}).resize({height:660}).webp({quality:96,alphaQuality:100}).toFile('assets/'+file+'.webp')
  }
  const layers=[];
  for(let r=0;r<4;r++)for(let col=0;col<8;col++){
    const pose=[0,0,1,2,3,1,2,3][col];
    const rect={left:cols[pose],top:rows[r],width:cols[pose+1]-cols[pose],height:rows[r+1]-rows[r]};
    const source=col===1?sharp('assets/'+cast[r]+'.webp'):sharp('art/'+(col>=5?'greet':'turn')+'.png').extract(rect);
    const {data,info:{width:w,height:h}}=await source.ensureAlpha().raw().toBuffer({resolveWithObject:true});
    let x0=w,x1=0,y0=h,y1=0;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(data[(j*w+i)*4+3]>143){
      x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j)
    }
    const sprite=await sharp(data,{raw:{width:w,height:h,channels:4}}).extract({left:x0,top:y0,width:x1-x0+1,height:y1-y0+1})
      .resize({height:H,fit:'inside',kernel:'lanczos3'}).raw().toBuffer({resolveWithObject:true});
    const sw=sprite.info.width;
    let l=sw,m=0;
    for(let i=0;i<sprite.data.length;i+=4){
      const px=i/4%sw;
      sprite.data[i+3]=sprite.data[i+3]>=120?255:0;
      if(i/4>=sw*(H-6)&&sprite.data[i+3]){l=Math.min(px,l);m=Math.max(px,m)}
    }
    const offset=Math.round((size-1-l-m)/2);
    if(offset<0||offset+sw>size||l>m)throw Error('Invalid registration '+[r,col]);
    const input=await sharp(sprite.data,{raw:{width:sw,height:H,channels:4}}).png().toBuffer();
    layers.push({input,left:col*size+offset,top:r*size+8})
  }
  // The clockwork owl registers to its shoulder axle rather than to the tip of a wing.
  for(let col=0;col<6;col++){
    const x=[0,588,1190,1774],y=[0,431,887],i=col%3,j=Math.floor(col/3);
    const w=[108,105,88,106,108,108][col];
    const input=await sharp('art/owl-turn.png').extract({left:x[i],top:y[j],width:x[i+1]-x[i],height:y[j+1]-y[j]})
      .resize(w,89,{fit:'fill'}).png().toBuffer();
    layers.push({input,left:col*size+[2,1,8,2,2,2][col],top:4*size+11});
  }
  const atlas=await sharp({create:{width:size*8,height:size*5,channels:4,background:'#00000000'}}).composite(layers).png().toBuffer();
  await sharp(atlas).webp({lossless:true}).toFile('assets/residents.webp');
  await sharp(atlas).flatten({background:'#80786a'}).resize(size*8*2,size*5*2,{kernel:'nearest'}).png().toFile('output/people/registration.png')
}
bake().catch(e=>{console.error(e);process.exitCode=1})
