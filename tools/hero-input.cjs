// Run under an isolated browser profile with the same keyboard events as a player.
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  try{
    const p=await b.newPage({offline:true,viewport:{width:1600,height:900}}),errors=[],log=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,310))});
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await p.locator('[data-mode=title]').waitFor();
    for(let i=0;i<5;i++)await p.keyboard.press('Enter');
    await p.locator('[data-mode=map]').waitFor();
    await p.waitForTimeout(1100);
    for(const [i,chord] of ['s','sd','d','wd','w','wa','a','sa'].entries()){
      await p.evaluate(i=>{
        s={...fresh(),...HD.screen(0,1.1)};opts.quality=i<4;
        toMap(true);
      },i);
      await p.waitForFunction(i=>stage3D.stats().shadow===(i<4?2048:1024),i);
      if(i%2)await p.keyboard.down('Shift');
      for(const key of chord)await p.keyboard.down(key);
      await p.waitForFunction(i=>{const hero=stage3D.stats().hero;return hero.facing===i&&hero.weight>.94&&(i%2===0||hero.sprint>.72)},i,{timeout:5400});
      for(const key of chord)await p.keyboard.up(key);
      if(i%2)await p.keyboard.up('Shift');
      await p.waitForFunction(()=>stage3D.stats().hero.weight===0);
      const entry=await p.evaluate(()=>({dir:stage3D.stats().hero.facing,x:HD.X(s.x),z:HD.Z(s.y),quality:opts.quality}));
      assert.equal(entry.dir,i);
      log.push({...entry,chord});
    }
    await p.evaluate(()=>{save('manual');s=fresh();resume('manual')});
    await p.waitForFunction(()=>stage3D.stats().hero.facing===7);
    const heading=await p.evaluate(()=>s.heading);
    assert.ok(Math.abs(heading+Math.PI*.25)<.001);
    assert.deepEqual(errors,[]);
    fs.mkdirSync('output/hero',{recursive:true});
    fs.writeFileSync('output/hero/input.json',JSON.stringify({log,heading},null,2));
    console.log('PASS | 8 keyboard directions, diagonal sprint, stop, quality change and heading after load')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
