import * as T from 'three';

// Pixel keys for the idle pose only. Each row has a separate open/closed pair.
// Dots let the underlying hair, eyebrows and cheek shading show through.
const colors={
  k:0x221723,d:0x452632,n:0x192342,b:0x245292,c:0x4a93de,t:0x87bded,
  a:0x673023,r:0xae5427,g:0xe59a4b,w:0xfff5e8,h:0xfffffe,
  p:0xffdcb9,s:0xf3bc96,v:0xd18a6e,m:0x8c413a,l:0xb56051
};
const keys=[
  {x:72,y:44,parts:[
    [82,48,[
      '...dkkkkd','dkkkkkwwd','.wnnhbww.','.wnnbbww.','.wnnbcww.','.wwbccw..','..wtct...'
    ],[
      '...vsssss','vssssssss','.sspppps.','.pppppps.','.dpppdkd.','.pkkkdv..','..spps...'
    ]],
    [74,52,['kkd','nnw','nbw','.ct','.tw'],['dvs','ssp','spd','.kk','.sp']],
    [79,59,['ppppppp','psvsvlp','plmmvsp','ppssppp','.pppp..']]
  ]},
  {x:76,y:226,parts:[
    [87,233,[
      '.dkkkkkd','.kkkdww.','.wdahww.','.wdarww.','.wargww.','..sgs...'
    ],[
      '.vsssssv','.ssssss.','.spppps.','.dppdkd.','.pkkds..','..sss...'
    ]],
    [79,234,['kkd','daw','arw','.gs'],['dvs','spp','sdk','.ks']],
    [84,242,['....vl','sllml.','..ss..']]
  ]},
  {x:73,y:398,parts:[
    [87,404,[
      '..dkkkkd.','dkkknnwkd','.wnnhbw..','.wnnbbw..','.wbcccw..','..tct....','..st.....'
    ],[
      '..vsssss.','vsssssssv','.spppps..','.dppdkd..','.pkkds...','..sss....','..pp.....'
    ]],
    [79,406,['kkd','nnw','nbw','.ct','.tw'],['vss','ssp','dkd','.ks','.sp']],
    [83,413,['....sv.','svlmv..','.sspp..']]
  ]}
];
export function expressions(){
  const width=64,height=24*keys.length,data=new Uint8Array(width*height*4);
  for(const [row,key] of keys.entries())for(const [x,y,open,closed=open] of key.parts){
    for(const [frame,lines] of [open,closed].entries())for(const [j,line] of lines.entries()){
      for(let i=0;i<line.length;i++){
        if(line[i]==='.')continue;
        const color=colors[line[i]],u=frame*32+x-key.x+i,v=row*24+y-key.y+j;
        data.set([color>>16,(color>>8)&255,color&255,255],4*(v*width+u))
      }
    }
  }
  const map=new T.DataTexture(data,width,height);
  map.colorSpace=T.SRGBColorSpace;
  // Filter these tiny keys in premultiplied form so a fraction of a pixel of
  // camera motion cannot erase a pupil or the entire mouth.
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return map
}
export function expressionKey(out,row,blink){
  const key=keys[row];
  if(key)out.set(key.x,key.y,blink,row*24);
  else out.set(0,0,0,0)
}
