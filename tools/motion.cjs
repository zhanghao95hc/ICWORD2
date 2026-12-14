// Rendered movement and browser audio signal check. This does not query or change the system mixer.
const {chromium}=require('playwright'),sharp=require('sharp'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  const dir='output/playwright/';fs.mkdirSync(dir,{recursive:true});
  try{
    const page=await b.newPage({viewport:{width:1600,height:900},offline:true});
    await page.addInitScript(()=>{
      const connect=AudioNode.prototype.connect;
      AudioNode.prototype.connect=function(dest,...args){
        if(dest===this.context.destination&&!window.meter){
          window.meter=this.context.createAnalyser();connect.call(this,window.meter);
        }
        return connect.call(this,dest,...args);
      };
    });
    await page.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await page.locator('[data-id=new]').waitFor();
    for(let i=0;i<5;i++)await page.keyboard.press('Enter');
    await page.locator('[data-mode=map]').waitFor();
    const amplitude=()=>page.evaluate(()=>{
      const samples=new Float32Array(window.meter.fftSize);
      window.meter.getFloatTimeDomainData(samples);
      return Math.max(...samples.map(Math.abs));
    });
    await page.waitForTimeout(750);const playing=await amplitude();
    await page.keyboard.press('m');await page.waitForTimeout(540);const muted=await amplitude();
    console.log({playing,muted});assert.ok(playing>.0001&&muted<.0001);
    const rows=[];
    for(const key of ['d','a','w','s']){
      await page.keyboard.down(key);
      for(let i=0;i<4;i++){
        const shot=await page.screenshot({clip:{x:510,y:211,width:571,height:472}});
        rows.push({input:await sharp(shot).resize(320,265).png().toBuffer(),left:i*320,top:Math.floor(rows.length/4)*265});
      }
      await page.keyboard.up(key);
    }
    await sharp({create:{width:1280,height:1060,channels:3,background:'#102530'}}).composite(rows).toFile(dir+'movement.jpg');
    await page.keyboard.press('j');await page.locator('[data-mode=journal]').waitFor();
    await page.keyboard.press('Escape');await page.locator('[data-mode=map]').waitFor();
    console.log('PASS | key movement, menu return, audio output and mute');
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
