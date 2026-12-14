const {chromium}=require("playwright"),fs=require("node:fs"),path=require("node:path"),{pathToFileURL}=require("node:url");
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  try{
    const p=await b.newPage({viewport:{width:1600,height:900},offline:true});
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await p.locator('[data-mode=title]').waitFor();
    for(const [key,map,stage] of [['captain','quay',0],['kid','quay',0],['qi','lab',2],['owl','pass',5]]){
      const {src,separations}=await p.evaluate(([key,map,stage])=>{
        s={...fresh(),map,stage,pump:4};const a=siteList(),o=a.find(u=>u.id===key);
        const dst=document.createElement("canvas");dst.width=4*295;dst.height=2*272;
        const g=dst.getContext("2d"),separations=[];
        for(let i=0;i<8;i++){
          const angle=i*Math.PI/4,d=.731;
          Object.assign(s,HD.screen(HD.X(o.x)+Math.sin(angle)*d,HD.Z(o.y)+Math.cos(angle)*d));facePoint(o);
          if(!reachable(o))continue;
          for(let j=0;j<9;j++)stage3D.paint(map,{...s,distance:0,walk:false,partnerPoint:o,partner:key,speaker:key},a,i+j*.11,.11);
          const u=stage3D.project(s.x,s.y),v=stage3D.project(o.x,o.y);
          separations.push(Math.round(Math.abs(u.x-v.x)));
          g.drawImage($('stage'),(u.x+v.x)/2-177,(u.y+v.y)/2-270,354,326,295*(i%4),272*Math.floor(i/4),295,272);
        }
        return {src:dst.toDataURL('image/jpeg',.93).split(',')[1],separations}
      },[key,map,stage]);
      console.log(key,separations);fs.mkdirSync('output/people',{recursive:true});
      fs.writeFileSync('output/people/'+key+'-angles.jpg',Buffer.from(src,'base64'));
      if(separations.length!==8||Math.min(...separations)<85)throw Error('Faces too close for '+key);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
