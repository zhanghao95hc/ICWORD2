// Pack the separate field relief at the residents' 96 px scale and sole pivot.
const sharp=require('sharp');
(async()=>{
  await sharp('art/pilot.png').resize({width:800}).webp({quality:94}).toFile('assets/pilotFace.webp');
  const cell=await sharp('art/pilot-field.png').extract({left:160,top:70,width:720,height:1382}).resize(50,96).png().toBuffer();
  await sharp({create:{width:112,height:112,channels:4,background:'#00000000'}})
    .composite([{input:cell,left:31,top:8}]).webp({lossless:true}).toFile('assets/pilotField.webp');
})();
