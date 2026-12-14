// All poses share one scale. Anchor the character to the boots, not the scarf or fingertips.
const sharp=require('sharp');
const positions={
  Lu:[[244,488],[735,488],[1265,489],[256,996],[742,997],[1235,997]],
  Qi:[[268,476],[752,474],[1273,476],[277,992],[763,989],[1254,990]],
  Captain:[[258,475],[752,475],[1271,475],[257,999],[755,1000],[1221,1000]],
  Special:[[245,491],[736,491],[1277,491],[258,1010],[751,1010],[1290,1011]]
};
async function build(){
  const layers=[],foes=[];
  for(const [row,person] of ['Lu','Qi','Captain','Special'].entries()){
    for(const [i,[pivot,sole]] of positions[person].entries()){
      const left=i%3*512,top=i<3?0:512;
      const input=await sharp('art/duel'+person+'.png').extract({left,top,width:512,height:512}).resize(152,152).png().toBuffer();
      layers.push({left:(row===3?6+i%3:i)*176+88-Math.round((pivot-left)*152/512),top:(row===3?Math.floor(i/3):row)*176+158-Math.round((sole-top)*152/512),input});
    }
  }
  const blank=(width,height)=>sharp({create:{width,height,channels:4,background:'#00000000'}});
  await blank(1584,528).composite(layers).webp({lossless:true}).toFile('assets/duellists.webp');
  for(const [i,pic] of ['jelly','bug','dragon','ray'].entries()){
    const {data,info}=await sharp('assets/'+pic+'.webp').resize({width:228,height:224,fit:'inside'}).png().toBuffer({resolveWithObject:true});
    foes.push({left:240*i+120-Math.floor(info.width/2),top:232-info.height,input:data});
    console.log(pic,info.width,info.height);
  }
  const cells=[[0,0,634,600],[639,0,615,600],[0,642,619,612],[620,642,634,612]];
  for(const [i,[left,top,width,height]] of cells.entries()){
    const src=await sharp('art/escorts.png').extract({left,top,width,height}).png().toBuffer();
    const {data,info}=await sharp(src).trim({threshold:30}).resize({width:162,height:143,fit:'inside'}).png().toBuffer({resolveWithObject:true});
    foes.push({left:240*(4+i)+120-Math.floor(info.width/2),top:232-info.height,input:data});
    console.log('escort',i,info.width,info.height)
  }
  await blank(1920,240).composite(foes).webp({lossless:true}).toFile('assets/guardians.webp');
}
build().catch(e=>{console.error(e);process.exitCode=1});
