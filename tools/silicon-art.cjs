// Atlas boundaries are measured in the two 1254 px master paintings.
const sharp=require('sharp');
async function unpack(sheet,split,materials){
  const src='art/'+sheet+'-sheet.png';
  const {width,height}=await sharp(src).metadata();
  if(width!==1254||height!==1254)throw Error('Check atlas boundaries for '+src);
  for(const [i,key] of materials.entries()){
    const left=i%2?631:4,top=i<2?4:split+4;
    const rect={left,top,width:619,height:i<2?split-8:height-top-4};
    await sharp(src).extract(rect).resize(512,512,{fit:'fill',kernel:'lanczos3'})
      .webp({quality:92,effort:5}).toFile('assets/'+key+'.webp');
  }
}
Promise.all([unpack('die',627,['indigo','bond','ivory','via']),
  unpack('instrument',592,['die','chrono','cell','register'])])
  .catch(e=>{console.error(e);process.exitCode=1});
