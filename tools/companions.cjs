// Register the original five painted views on the same rig as the traveller.
// In profile, a single visible boot and sleeve supply two complete limbs.
const sharp=require('sharp'),inside=require('./polygon.cjs');
const S=112,W=S*8;
const sleeves=[
  [ // Xin Lan, measured from the hat cell origin, including epaulettes and gloves.
    [[44,47,50,46,49,54,45,65,44,73,37,74,37,66,40,55],[62,46,69,46,72,53,76,66,76,73,69,73,66,60]],
    [[43,50,48,48,46,58,44,68,37,69,39,59],[61,45,68,45,72,51,77,66,76,73,69,73,67,63,60,53]],
    [[57,45,63,45,66,49,67,70,63,74,58,74,56,69,56,55]],
    [[45,46,50,46,52,52,46,71,44,74,37,74,36,68,42,53]],
    [[39,63,43,64,44,72,39,73],[69,65,74,62,73,73,68,73]]
  ],
  [ // Qi Yan, rolled cuffs.
    [[43,49,48,48,47,58,43,67,43,75,35,76,33,71,37,59],[64,49,69,48,77,60,78,73,74,76,70,75,67,63]],
    [[45,51,49,52,46,61,43,72,38,73,38,65],[66,46,71,46,78,55,77,71,71,74,68,72,68,60,64,52]],
    [[58,48,64,48,68,58,66,73,63,76,56,76,55,71,57,62,55,54]],
    [[46,48,51,48,55,52,53,64,50,76,41,76,40,70,44,57],[70,54,75,57,76,74,72,75,70,64]],
    [[43,49,49,50,47,59,42,75,35,76,34,70,37,59],[64,50,69,49,77,60,78,73,72,76,69,74,65,60]]
  ]
];
// Ankle centre, toe limits, first unobstructed row and sole row.
const boots=[
  [[49,42,54,84,103],[50,42,54,84,102],[57,48,63,96,103],[52,44,57,94,103],[48,42,53,95,103]],
  [[47,39,52,91,103],[48,38,52,90,102],[60,48,66,91,103],[53,43,59,91,103],[47,39,52,91,103]]
];
function bake(pixels,role,d,atlas){
  const mirror=d>0&&d<4,view=Math.min(d,8-d);
  const qi=role===1,profile=view===2,arms=sleeves[role][view];
  const get=(x,y,v=view)=>pixels.readUInt32BE(((role*S+y)*W+v*S+x)*4);
  const put=(layer,x,y,color)=>{
    const col=mirror?S-1-x:x;
    atlas.writeUInt32BE(color,(((role*6+layer)*S+y)*W+d*S+col)*4)
  };
  const navy=[0x21192bff,0x342538ff,0x40324aff,0x514262ff,0x342538ff];
  const teal=[0x21192bff,0x28333cff,0x30535cff,0x467077ff,0x28333cff];
  const near=mirror?0:1;
  for(let y=8;y<96;y++)for(let x=25;x<88;x++){
    let color=get(x,y);
    if(!(color&255))continue;
    if(qi&&y>=53&&(x<[34,38,40,40,35][view]||x>[76,76,70,75,76][view]))continue;
    const arm=arms.findIndex(a=>inside(a,x+.5,y+.5));
    if(qi&&arm<0&&y>54&&y<74&&Math.abs(x-56)>13)continue;
    if(arm>=0){
      // The back view reverses anatomical left and right. Hide the far sleeve behind the torso.
      const side=view===0?arm:view===4?1-arm:view===1?arm^Number(mirror):near^arm;
      // A sliver of the far wrist is insufficient when that arm swings into view.
      if(view===0||view===4)put(1+side,x,y,color);
      else if(side===near){
        put(1+side,x,y,color);
        put(2-side,profile?x:112-x,y,color)
      }
      if(profile){
        // Continue the fabric and belt under the sleeve so the wrist can clear the torso.
        if(y>=63&&y<67)color=y===64?0x875132ff:0x402335ff;
        else color=(qi?teal:navy)[Math.max(0,Math.min(4,Math.floor((x-53)/3)))];
      }else{
        const edge=view===3?48:56;
        if(Math.abs(x-56)>12+(y-48)*.14||view===3&&x<edge)continue;
        color=get(x+(x<56?5:-5),y)
      }
    }
    if(qi){
      if(y>=74||y>=70&&Math.abs(x-56)>15)continue
    }else{
      // Keep lapels and the flared gold hem. Remove the old trousers inside the opening.
      if(y>=95)continue;
      if(view<=1&&y>=66&&Math.abs(x-(view?53:56))<Math.min(14,3+(y-66)*.62))continue;
      if(view===2&&y>74&&x<55+(y-75)*.22){
        if(x<51)put(4,x,y,color);
        continue
      }
      if(view===3&&y>=88&&x>=47&&x<=60&&y>87+Math.abs(x-52)*.43)continue;
      if(view===4&&y>=90&&Math.abs(x-56)>5&&Math.abs(x-56)<13)continue;
    }
    put(0,x,y,color)
  }
  const [ankle,lo,hi,start,end]=boots[role][view];
  const cuff=start+103-end;
  for(let y=start;y<=end;y++)for(let x=lo;x<=hi;x++)put(3,56+x-ankle,y+103-end,get(x,y));
  // Knees blend up into a common hip socket. Preserve the clockmaker's trouser seams
  // and the captain's brass boot tops even in views where the coat covers them at rest.
  for(let y=64;y<cuff;y++){
    const width=qi?8:5;
    for(let u=-width;u<width;u++){
      const srcY=qi?Math.max(76,y):Math.max(78,y),srcX=(qi?47:50)+u;
      const edge=Math.abs(u+.5)>width-1;
      let shade=edge?0x211525ff:get(srcX,srcY,0);
      if(!edge&&y<(qi?76:82)){
        const fill=qi?[0x38202aff,0x56362aff,0x694034ff,0x804936ff]:[0x683b3bff,0xa9776bff,0xd6ad99ff,0xffe9caff];
        shade=fill[Math.max(0,3-Math.floor(Math.abs(u+.5+(y-75)*.13)/(width*.29)))]
      }
      put(3,56+u,y,shade)
    }
  }
  // Reverse the near boot's toe and the pocket piping in a straight front or rear view.
  for(let y=64;y<104;y++)for(let x=38;x<=74;x++){
    const toe=view===0||view===4?111-x:x;
    const index=((role*6+3)*S+y)*W+d*S+(mirror?S-1-toe:toe);
    put(5,x,y,atlas.readUInt32BE(4*index))
  }
  if(!qi&&view<=1)for(let y=63;y<=91;y++)for(let x=38;x<=72;x++){
    const width=Math.abs(x-(view?53:56)),bottom=91-Math.floor(width*.2);
    if(y>bottom||width>13+Math.floor((y-63)*.18))continue;
    put(4,x,y,y===bottom?0x251324ff:width<3?0x391729ff:width<10?0x522038ff:0x702434ff)
  }
}
async function main(){
  const pixels=await sharp('assets/residents.webp').ensureAlpha().raw().toBuffer();
  const atlas=Buffer.alloc(W*S*12*4);
  for(let row=0;row<2;row++)for(let d=0;d<8;d++)bake(pixels,row,d,atlas);
  await sharp(atlas,{raw:{width:W,height:S*12,channels:4}}).webp({lossless:true}).toFile('assets/companions.webp')
}
main().catch(e=>{console.error(e);process.exitCode=1})
