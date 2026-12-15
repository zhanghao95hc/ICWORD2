const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const dir='output/squad/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1600,height:900},offline:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-240))});
  const shot=async name=>{await p.waitForTimeout(470);await p.screenshot({path:dir+name+'.jpg',quality:95})};
  const click=id=>p.locator('[data-id='+id+']').click();
  try{
    await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('release/硅海回声.html')).href);
    await p.locator('[data-mode=title]').waitFor();
    await p.evaluate(()=>{s={...fresh(),stage:6,pump:4,heading:Math.PI/2,...HD.screen(1,2.5)};toMap(true)});
    await p.waitForFunction(()=>stage3D.stats().people?.['party-qi']?.visible);
    await p.waitForTimeout(900);await shot('party');
    await p.keyboard.press('j');await click('crew');await shot('roster');
    assert.equal(await p.locator('.roster article').count(),3);
    const panel=await p.locator('.crewPanel').boundingBox();assert.ok(panel.y>0&&panel.y+panel.height<=900);
    await click('lead1');
    const checkLead=async id=>{
      await p.waitForFunction(id=>{
        const r=stage3D.stats(),m=id==='lu'?r.hero:r.people['party-'+id];
        return m?.visible&&Math.hypot(m.position[0]-HD.X(s.x),m.position[2]-HD.Z(s.y))<.01
      },id)
    };
    await checkLead('captain');
    await p.keyboard.down('d');await p.waitForFunction(()=>HD.X(s.x)>3.7);
    const step=await p.evaluate(()=>stage3D.stats().people['party-captain'].stride);
    await p.keyboard.up('d');assert.ok(step.flat().some(x=>Math.abs(x)>.002));await shot('captain');
    await p.keyboard.press('3');await checkLead('qi');
    await p.evaluate(()=>{Object.assign(s,{heading:Math.PI},HD.screen(0,-1));toMap(true)});
    await p.keyboard.down('w');await p.waitForFunction(()=>HD.Z(s.y)<-6.6);await p.keyboard.up('w');
    await shot('stairs');
    const heights=await p.evaluate(()=>{const r=stage3D.stats();return [r.people['party-qi'],r.hero,r.people['party-captain']].map(m=>m.visible?m.position[1]:null)});
    assert.ok(heights.every(Number.isFinite)&&heights[0]>heights[1]&&heights[1]>heights[2]);
    await p.keyboard.press('j');await click('save');await click('manual');await p.keyboard.press('Escape');await p.keyboard.press('1');await checkLead('lu');
    await p.evaluate(()=>resume('manual'));await checkLead('qi');
    await p.evaluate(()=>{s={...fresh(),stage:2,heading:Math.PI/2,...HD.screen(1,2.5)};toMap(true)});
    await p.keyboard.press('3');await checkLead('lu');
    await p.waitForFunction(()=>stage3D.stats().people['party-captain'].visible);
    assert.equal(await p.evaluate(()=>stage3D.stats().people['party-qi'].visible),false);
    assert.deepEqual(errors,[]);console.log('PASS | party size, roster, leader, steps, hand save and load, stairs',heights)
  }finally{if(errors.length)console.error(errors);await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
