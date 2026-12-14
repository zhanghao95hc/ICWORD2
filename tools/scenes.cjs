const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
const browser=await chromium.launch({channel:'chrome'});
try{
const page=await browser.newPage({viewport:{width:1280,height:720}});
page.setDefaultTimeout(9500);
const errors=[];
page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
page.on('console',m=>{if(['warning','error'].includes(m.type())){console.log(m.text().slice(0,820));if(m.type()==='error')errors.push(m.text())}});
await page.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
await page.locator('[data-mode=title]').waitFor();
const sample=async (name,wait=1650)=>{
  await page.waitForTimeout(wait);
  await page.screenshot({path:'output/3d/'+name+'.jpg',quality:94});
  console.log(name,await page.evaluate(()=>stage3D.stats()));
};
for(const key of (process.argv.slice(2).length?process.argv.slice(2):['quay','lab','pass','spire','vault','arena'])){
  await page.evaluate(key=>{
    s=fresh();s.map=key;s.stage=({quay:0,lab:3,pass:5,spire:7,vault:2,arena:7})[key];Object.assign(s,HD.screen(...({quay:[.32,-4.24],pass:[0,-7.8],spire:[-.2,-5.25],vault:[-.4,.94],lab:[-1.17,2.56]})[key]||[0,0]));s.pump=0;opts.motion=true;
    if(key==='arena')fight(2);else toMap(true);
  },key);
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));await sample(key);
  if(errors.length)throw Error('Frame errors');
}
// The gait is now a skinned figure. Render through the scene camera to include the actual pose.
require('node:child_process').execFileSync(process.execPath,['tools/steps.cjs','--poses'],{stdio:'inherit'});
fs.copyFileSync('output/hero/walk.png','output/3d/cycle.png');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
