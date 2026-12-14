// Isolated render probes. Does not touch a player's profile or use the story-run test context.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:1440,height:810}});
const issues=[];
p.on('pageerror',e=>issues.push(e.message));
try{
await p.goto(process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href);
await p.locator('[data-mode=title]').waitFor();
const shot=async (file,delay=700)=>{
  await p.waitForTimeout(delay);await p.screenshot({path:'output/3d/'+file+'.png'});
};
await p.evaluate(()=>{s=fresh();s.stage=1;Object.assign(s,HD.screen(5.5,-9.11));toMap(true)});
await shot('occlusion',1920);
const before=await p.evaluate(()=>stage3D.stats());
await p.evaluate(()=>{Object.assign(s,HD.screen(11.46,-3.95))});await shot('east',1230);
const after=await p.evaluate(()=>stage3D.stats());
assert(after.eye[0]-before.eye[0]>4);
await p.evaluate(()=>{Object.assign(s,HD.screen(-10.37,1.83))});await shot('west',1300);
await p.evaluate(()=>{Object.assign(s,HD.screen(.55,-4.81))});await shot('focus-on',1310);
await p.evaluate(()=>{opts.dof=false});await shot('focus-off',250);
await p.evaluate(()=>{opts.dof=true;opts.quality=false;});await shot('low',1300);
const low=await p.evaluate(()=>stage3D.stats());
assert.equal(low.shadow,1024);assert.equal(after.shadow,2048);
await p.evaluate(()=>{s.stage=3;s.map='lab';s.x=1510;s.y=550;toMap(true)});await shot('labEast',1350);
await p.evaluate(()=>{s.map='spire';s.stage=7;Object.assign(s,HD.screen(0,-1.4));toMap(true)});await shot('stairs',1300);
const pathStats=await p.evaluate(()=>{
  const route=[[4.5,-5.8],[0,-13.67],[-6,-6.2],[7,2.8],[4,-12.5],[-7,3]];
  let step=0,escaped=false,maxRise=0;
  const level=()=>HD.ground(s.map,HD.X(s.x),HD.Z(s.y));
  for(const [u,v] of route){
    const {x,y}=HD.screen(u,v);
    journeyTo({x,y});
    for(let i=0;target&&i<660;i++){
      const px=s.x,py=s.y,h=level();
      move(1/60);step=Math.max(step,Math.hypot(s.x-px,(s.y-py)*90/49));maxRise=Math.max(maxRise,Math.abs(h-level()));
      if(!HD.walkable(s.map,HD.X(s.x),HD.Z(s.y)))escaped=true;
    }
    if(Math.hypot(x-s.x,y-s.y)>1)throw Error('Stuck near '+[s.x,s.y]+' aiming at '+[x,y]);
  }
  return {step,escaped,maxRise};
});
assert(pathStats.step<=5.62*90/60+.001&&pathStats.maxRise<.06);assert.equal(pathStats.escaped,false);
const result=await p.evaluate(()=>{
  const old=fresh();delete old.district;delete old.finds;delete old.pump;delete old.reserve;old.map='lab';old.stage=3;put('manual',old);resume('manual');
  return {pump:s.pump,x:s.x,where:s.map,stage:s.stage};
});
assert.equal(result.pump,4);assert.equal(result.stage,3);assert.equal(result.x,620);
assert.deepEqual(issues,[]);
fs.writeFileSync('output/3d/probes.json',JSON.stringify({before,after,low,pathStats,result},null,2));
console.log('DEPTH PASS',before,after,low,pathStats,result)
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
