// Isolated, offline battle fixtures complement the two input-only full playthroughs in check.cjs.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const dir='output/formations/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const page=await browser.newPage({viewport:{width:1600,height:900},offline:true});
  const errors=[],log={};
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-450))});
  const click=key=>page.locator('[data-id='+key+']').click();
  const shot=async name=>{await page.waitForTimeout(360);await page.screenshot({path:dir+name+'.jpg',quality:95})};
  async function setup(i,extra={},motion=false){
    await page.evaluate(([i,extra,motion])=>{
      opts.motion=motion;opts.quality=motion;
      s={...fresh(),stage:7,side:3,reserve:'signal'};
      fight(i);Object.assign(b,extra);battleMenu()
    },[i,extra,motion]);
    await page.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));
    await page.waitForTimeout(240)
  }
  const state=()=>page.evaluate(()=>({
    life:b.foes.map(f=>f.life),shield:b.foes.map(f=>f.shield),weak:b.foes.map(f=>faultOf(f).weak),stun:b.foes.map(f=>f.stun),
    hp:b.members.map(u=>u.hp),bp:b.members.map(m=>m.bp),used:b.members.map(m=>m.used),
    gated:b.foes.map(f=>f.gated),turn:b.turn,target:b.target,active:b.active,wall:b.wall,mode,tonic:b.tonic
  }));
  const play=async id=>{
    if(['wave','gate'].includes(id))await click('skills');
    if(['a','d'].includes(id)&&await page.locator('[data-id=attack]').count())await click('attack');
    if(!id.startsWith('care'))await click(id);
    else assert.equal(await page.locator('[data-id='+id+']').getAttribute('aria-pressed'),'true');
    if(id!=='guard')await click('confirm');
    await page.waitForFunction(()=>!locked);return state()};
  try{
    await page.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await page.locator('[data-mode=title]').waitFor();
    for(const i of [0,3,1,2]){
      await setup(i,{},true);
      const frames=await page.evaluate(()=>{
        const save=b.anim;
        function sample(kind,u,tech,actor,targets,source,partner){
          const clip=HD.choreography(kind,kind==='duet'?2:1);
          Object.assign(clip,{tech,targets,source,partner});
          b.active=b.members.findIndex(m=>m.id===actor);b.anim={clip,update:()=>u};
          drawBattle(2,.016);return stage3D.stats().combat
        }
        const all=b.foes.map(f=>f.id);
        const r=[sample('spread',.207,'spectrum','lu',all),sample('spread',.432,'spectrum','lu',all),
          sample('spread',.688,'spectrum','lu',all),sample('duet',.596,'chop','lu',all,null,'captain'),
          sample('analog',.605,'pump','captain',[all[1]])];
        for(const f of b.foes)r.push(sample(f.slot?'assist':'strike',f.slot?.218:.363,f.pic,'lu',['lu'],f.id));
        b.active=0;b.anim=save;return r
      });
      const ids=frames[0].actors.map(a=>a.id);
      assert.equal(ids.length,i===0?5:6);assert.equal(new Set(ids).size,ids.length);
      for(const frame of frames)for(const a of frame.actors){
        assert.ok(a.socket.every(Number.isFinite)&&a.depth>.12&&a.bones>=7&&a.triangles>1800);
        assert.ok(frame.segments>0)
      }
      const at=(n,j)=>frames[n].actors[j].pose;
      assert.equal(at(0,0),'set');assert.equal(at(1,0),'latch');
      assert.ok(frames[2].actors.slice(3).every(a=>a.pose==='hurt'));
      assert.equal(at(3,1),'attack');assert.equal(at(4,3),'idle');assert.equal(at(4,4),'hurt');
      for(let j=3;j<ids.length;j++)assert.equal(at(j+2,j),'attack');
      log[ids[3]]=frames;console.log('poses OK',ids)
    }
    await setup(2);
    await click('attack');await click('boost');await click('d');
    await click('mark2');assert.equal((await state()).target,2);
    await page.keyboard.press('e');assert.equal((await state()).target,0);
    await page.keyboard.press('q');assert.equal((await state()).target,2);
    await click('foe1');await page.keyboard.press('Tab');
    await click('confirm');await page.waitForFunction(()=>!locked);
    const single=await state();
    assert.deepEqual(single.life,[423,82,45]);assert.deepEqual(single.shield,[6,2,1]);
    await page.keyboard.press('3');const gate=await play('gate');
    assert.deepEqual(gate.gated,[false,false,true]);
    const reply=await play('guard');
    assert.deepEqual(reply.hp,[75,118,97]);
    await setup(2);
    const spectrum=await play('wave');
    assert.deepEqual(spectrum.shield,[5,2,3]);assert.equal(spectrum.bp[0],2);
    await page.keyboard.press('3');const fanout=await play('wave');
    assert.deepEqual(fanout.shield,[5,2,1]);
    assert.deepEqual(fanout.life,[393,58,39]);
    const clamp=await play('wave');
    assert.deepEqual(clamp.hp,[81,112,90]);assert.deepEqual(clamp.shield,[4,2,1]);assert.ok(!clamp.stun[1]);
    await setup(2);await click('unit2');await click('link');await shot('duos');
    await page.keyboard.press('Escape');assert.deepEqual((await state()).bp,[3,3,3]);
    await click('link');const combo=await play('interleave');
    assert.deepEqual(combo.bp,[2,3,2]);assert.deepEqual(combo.used,[true,false,true]);
    assert.deepEqual(combo.life,[351,82,69]);assert.equal(combo.shield[0],2);
    assert.ok(await page.locator('[data-id=link]').isDisabled());
    await setup(2);await click('unit1');await click('link');
    const buck=await play('buck');
    assert.ok(buck.wall);assert.deepEqual(buck.shield,[4,0,1]);assert.equal(buck.active,0);
    await setup(2);
    await page.evaluate(()=>{b.members[0].hp=52;b.members[1].hp=62;battleMenu()});
    await click('link');const chop=await play('chop');
    assert.deepEqual(chop.hp,[66,76,97]);assert.deepEqual(chop.life,[393,52,39]);
    await setup(1);
    await page.evaluate(()=>{b.foes[0].life=1;battleMenu()});
    const dead=await play('d');
    assert.equal(dead.mode,'battle');assert.equal(dead.target,1);assert.equal(dead.life[0],0);
    await click('attack');await click('a');await page.keyboard.press('q');assert.equal((await state()).target,2);
    assert.ok(await page.locator('[data-id=foe0]').isDisabled());
    await page.keyboard.press('Escape');await page.keyboard.press('Escape');
    await page.evaluate(()=>{b.foes[1].life=b.foes[2].life=1;battleMenu()});
    assert.equal((await play('wave')).mode,'won');
    await setup(2,{turn:3,rescue:true});
    await page.evaluate(()=>{b.members[0].hp=1;b.foes[1].life=b.foes[2].life=0;battleMenu()});
    await play('a');await play('a');const rescue=await play('a');assert.equal(rescue.hp[0],1);
    await setup(2);
    await page.evaluate(()=>{b.members[0].hp=0;b.active=1;battleMenu()});
    await click('items');await click('heal');const revived=await play('care0');assert.equal(revived.hp[0],65);assert.equal(revived.tonic,1);assert.equal(revived.active,2);
    assert.ok(await page.locator('[data-id=unit0]').isDisabled());
    assert.deepEqual(errors,[]);
    Object.assign(log,{single,gate,reply,spectrum,fanout,clamp,combo,buck,chop,dead,rescue,revived});
    fs.writeFileSync(dir+'report.json',JSON.stringify(log,null,2));
    console.log('PASS | formations, selection, marks, 3 waves, 3 pairs, counters, boss-first, revival')
  }finally{if(errors.length)console.error(errors);await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
