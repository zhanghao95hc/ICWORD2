const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const out='output/playwright/banks/';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage({viewport:{width:1440,height:810}});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack?.slice(0,520))});
  p.setDefaultTimeout(11000);
  await p.goto('http://127.0.0.1:5187/');
  await p.waitForSelector('[data-mode=title]');
  await p.evaluate(()=>{
    s={...fresh(),stage:8,pump:4,checked:true,relay:[2,0,1],receiver:{...islandState('open'),first:'analog',branch:'shore',note:'',beacon:true,signed:true,intro:true,lit:true}};
    startBanks();while(mode==='talk')actions.next()
  });
  for(const [map,x,z,name] of [
   ['bay',0,10.25,'harbor'],['bay',6.8,8.31,'kiln'],['bay',0,.5,'mirror'],['bay',-3.32,-7.78,'gallery'],['bay',0,-8.64,'dial'],
   ['lane',0,10.8,'lane'],['lane',6.65,4.72,'stairs'],['lane',-2.5,1.5,'street'],['lane',0,-7.7,'clock'],['lane',7,-8.4,'dusk'],['bay',0,.6,'low']
  ]){
   const n=await p.evaluate(([m,x,z,low])=>{
     if(low){opts.quality=false;opts.dof=false;opts.motion=false}
     s.receiver.twin.last=m;travel(m,x,z);
     return sites.flatMap(i=>sites.filter(j=>i!==j&&(!HD.walkable(m,HD.X(i.x),HD.Z(i.y))||!HD.route(m,i,j).length)).map(j=>i.id+'->'+j.id))
   },[map,x,z,name==='low']);
   assert.deepEqual(n,[]);
   await p.waitForFunction(()=>!covering&&land===presented);await p.waitForTimeout(780);
   await p.screenshot({path:out+name+'.jpg',quality:94});console.log(name)
  }
  assert.deepEqual(errors,[]);console.log('PASS | both maps, all pairs and low quality')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
