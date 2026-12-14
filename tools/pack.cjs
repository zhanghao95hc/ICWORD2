// Export production web assets from the original RGBA atlases. Keep transparent gutters out of foot registration.
const sharp = require("sharp"), fs = require("fs");
async function split(name, cells, size) {
  const {data,info:{width,height}}=await sharp('art/'+name+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
  for(const [file,x0,y0,x1,y1] of cells) {
    let left=x1,top=y1,right=x0,bottom=y0;
    // The two overlapping bounding boxes on the creature sheet have a clear irregular gutter.
    function belongs(x,y) {
      if(name!=='foes')return true;
      const border=x<220?552:x<405?529:x<538?538:553;
      if(file==='jelly')return y<border;
      if(file==='dragon')return y>=border && !(x>737&&y<923);
      if(file==='owl')return x>737&&y<1135&&!(x<800&&y>914);
      return true;
    }
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      if(data[(y*width+x)*4+3]<70||!belongs(x,y))continue;
      left=Math.min(left,x); right=Math.max(right,x); top=Math.min(top,y); bottom=Math.max(bottom,y);
    }
    const w=right-left+1,h=bottom-top+1, slice=Buffer.alloc(w*h*4);
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      if(!belongs(x,y))continue;
      const i=(y*width+x)*4;
      data.copy(slice,((y-top)*w+x-left)*4,i,i+4);
    }
    await sharp(slice,{raw:{width:w,height:h,channels:4}}).resize({height:size,withoutEnlargement:true}).webp({quality:96,alphaQuality:100}).toFile('assets/'+file+'.webp');
    console.log(file,left,top,w,h);
  }
}
async function pack(){
  for(const file of ['overture','quay','lab','pass','spire','arena','dawn']) {
    if(fs.existsSync('art/'+file+'.png'))await sharp('art/'+file+'.png').webp({quality:94,smartSubsample:true}).toFile('assets/'+file+'.webp');
  }
  await split('walk',Array.from({length:9},(_,i)=>{
    const x=i%3*418,y=Math.floor(i/3)*418;
    return ['step'+i,x,y,x+418,y+418]
  }),110);
  await split('crew',[
    ['qi',0,0,512,510],['captain',512,0,1024,510],['kid',1024,0,1536,510],
    ['merchant',0,510,420,1024],['castQi',420,510,949,1024],['castLu',949,510,1536,1024]
  ],192);
  await split('cast',[['luFace',0,0,700,724],['qiFace',700,0,1440,724],['captainFace',1440,0,2172,724]],660);
  await split('foes',[['jelly',0,0,572,558],['bug',572,0,1254,553],['dragon',0,515,765,1254],['owl',731,614,1254,1144]],590);
}
pack().catch(e=>{console.error(e);process.exitCode=1});
