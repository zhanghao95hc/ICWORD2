const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const web=process.argv.includes('--web');
const dir='output/formations/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1600,height:900},offline:!web}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-240))});
  const shot=async name=>{await p.waitForTimeout(590);await p.screenshot({path:dir+name+'.jpg',quality:95})};
  const click=id=>p.locator('[data-id='+id+']').click();
  const wait=m=>p.locator('#game[data-mode='+m+']').waitFor({state:'attached'});
  const action=async id=>{
    if(['supply','gate'].includes(id))await click('skills');
    if(id==='d')await click('attack');
    await click(id);await click('confirm');await p.waitForFunction(()=>!locked)};
  const slots=()=>p.evaluate(()=>[read('auto'),read('manual')]);
  try{
    await p.goto(web?'http://127.0.0.1:5187/':require('node:url').pathToFileURL(require('node:path').resolve('release/硅海回声.html')).href);
    await wait('title');await shot('title');
    await p.evaluate(()=>{s={...fresh(),coins:158,stage:2};save();s.coins=79;save('manual')});
    const before=await slots();
    await click('drills');await wait('drills');await shot('drills');
    for(const i of [0,3,1,2]){
      await click('drill'+i);await wait('battle');
      await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));
      assert.equal(await p.locator('.member').count(),3);
      assert.equal(await p.locator('.member .lit').count(),9);
      if(i===0){
        await click('link');await action('chop');
        await click('attack');for(let j=0;j<3;j++)await click('boost');
        await action('a');await wait('drillEnd');
        await click('again');await wait('battle');
        assert.equal(await p.evaluate(()=>chosen().life),90);
        await click('unit1');await action('supply');
      }else if(i===1){
        await p.keyboard.press('3');await action('gate');assert.ok(await p.evaluate(()=>chosen().gated));
      }else if(i===2){
        await p.evaluate(()=>{b.members.forEach(u=>u.hp=1);b.turn=3;battleMenu()});
        await action('d');await action('d');await action('d');await wait('drillEnd');
        await click('other');await wait('drills');continue;
      }else{
        await p.keyboard.press('2');await shot('training');
      }
      await p.keyboard.press('Escape');await wait('question');await click('yes');await wait('drills');
      assert.deepEqual(await slots(),before)
    }
    await click('quit');await wait('title');assert.deepEqual(await slots(),before);
    await click('load');await click('manual');await wait('map');
    assert.equal(await p.evaluate(()=>s.coins),79);
    assert.deepEqual(errors,[]);console.log('PASS | 4 practice encounters, rematch, retreat, defeat, win, both slots, reload')
  }finally{if(errors.length)console.error(errors);await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
