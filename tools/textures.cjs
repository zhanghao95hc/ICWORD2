const sharp=require('sharp');
async function pack(){
  for(const [sheet,keys,rows] of [
    ['town','lime bay cobble banner horology dial clay quaywall mosaic',[0,418,836,1254]],
    ['tiles','stone brick wood redroof brass slate greenroof walnut moss',[0,418,836,1254]],
    ['insets','portal window rose shelf scope lift rug chip compass',[0,387,784,1254]],
    ['grove','leaves autumn pine pink daisy ivy grass fungi fruit',[0,382,787,1254]]
  ]){
    for(const [i,k] of keys.split(' ').entries()){
      const r=Math.floor(i/3),g=sheet==='grove'?1:4,xs=sheet==='grove'?[0,422,810,1254]:[0,418,836,1254];
      await sharp('art/'+sheet+'.png').extract({left:xs[i%3]+g,top:rows[r]+g,width:xs[i%3+1]-xs[i%3]-2*g,height:rows[r+1]-rows[r]-2*g})
        .resize(384,384,{fit:'fill'}).webp({quality:94}).toFile('assets/'+k+'.webp')
    }
  }
  await sharp('art/ray.png').resize({width:680}).webp({quality:96}).toFile('assets/ray.webp');
}
pack().catch(e=>{console.error(e);process.exitCode=1});
