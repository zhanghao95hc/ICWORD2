const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const root='output/town/';
fs.mkdirSync(root,{recursive:true});
(async()=>{
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1344,height:756}}),issues=[];
p.on('pageerror',e=>{console.error(e);issues.push(e.message)});
p.on('console',m=>{if(m.type()==='error'){issues.push(m.text());console.error(m.text().slice(0,520))}});
try{
  await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
  const geometry=await p.evaluate(()=>{
    const results={};
    for(const k of Object.keys(HD.maps)){
      s=fresh();s.map=k;s.stage=({quay:1,pass:6,spire:7,vault:2,lab:4})[k]??2;
      s.pump=4;
      const list=points();
      if(k==='vault'){s.pump=2;list.push(points().find(p=>p.id==='ray'))}
      let routes=0,fail=[],length=0;
      for(const dest of list){
        const u=HD.X(dest.x),v=HD.Z(dest.y);
        if(!HD.walkable(k,u,v))fail.push('blocked '+dest.id);
        for(const start of list){
          if(start===dest)continue;
          const path=HD.route(k,start,dest);let here=start,L=0;
          if(!path.length)fail.push('no route '+start.id+' > '+dest.id);
          for(const stop of path){
            const d=Math.hypot(HD.X(stop.x)-HD.X(here.x),HD.Z(stop.y)-HD.Z(here.y));
            for(let i=0;i<d*24;i++){
              const t=i/(d*24);
              if(!HD.walkable(k,HD.X(stop.x*t+here.x*(1-t)),HD.Z(stop.y*t+here.y*(1-t)))){
                fail.push('cross '+start.id+' > '+dest.id);break
              }
            }
            L+=d;here=stop;
          }
          length=Math.max(length,L);routes++;
        }
      }
      results[k]={routes,length,fail:[...new Set(fail)]};
    }
    return results
  });
  console.log(geometry);fs.writeFileSync(root+'routes.json',JSON.stringify(geometry,null,2));
  const list={square:['quay',-.6,3.35],stairs:['quay',0,-4.6],high:['quay',.52,-8.93],street:['quay',-10.5,2.92],east:['quay',10.5,-3.14],pier:['quay',.53,9.45],roofs:['quay',5.56,-10.68],view:['quay',-3.87,-18.47],clock:['clock',0,.69],customs:['customs',0,4.48],pump:['vault',-6,7.38],hall:['vault',-.8,1.77],workshop:['lab',-3,1.26],library:['lab',-1.22,9.08],stream:['pass',-.62,6.13],falls:['pass',0,-7.39],hill:['pass',7.84,-5.72],tower:['spire',-1,3.48],terrace:['spire',-.5,-5.29],summit:['spire',0,-12.18]};
  for(const [id,values] of Object.entries(list)){
    if(process.argv.length>2&&!process.argv.includes(id))continue;
    await p.evaluate(([k,x,z])=>{
      Object.assign(s,fresh(),HD.screen(x,z),{map:k,stage:({quay:0,lab:3,vault:2,pass:5,spire:7})[k]??1});toMap(true);
      return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))));
    },values);
    await p.waitForTimeout(690);await p.screenshot({path:root+id+'.jpg',quality:94});
    console.log(id);
    if(id==='square'){
      await p.keyboard.press('Tab');await p.waitForTimeout(430);await p.screenshot({path:root+'chart.jpg',quality:92});await p.keyboard.press('Escape')
    }
    if(issues.length)break;
  }
  assert.deepEqual(issues,[]);
  assert.deepEqual(Object.values(geometry).flatMap(k=>k.fail),[]);
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
