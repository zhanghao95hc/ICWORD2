// Narrative and specialist actions in an isolated Chrome profile.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const source=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/voyage/'+(source.startsWith('http')?'web/':'');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const page=await browser.newPage({viewport:{width:1440,height:810},offline:source.startsWith('file:')});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,204))});
  page.setDefaultTimeout(13000);
  const key=k=>page.keyboard.press(k),btn=id=>page.locator('[data-id="'+id+'"]'),click=id=>btn(id).click();
  const shot=async name=>{
    await page.waitForFunction(()=>!covering);
    await page.waitForTimeout(660);
    await page.screenshot({path:dir+name+'.jpg',quality:95});
    const bad=await page.evaluate(()=>{
      const bounds=$('game').getBoundingClientRect();
      return [...ui.querySelectorAll('.panel,.line,.textbox,.branchTile,.next,.skill,.skillNote,.fieldLesson,.epilogue .row,.trialLamps>div,.roster article,.detailBody button,.logBook nav button,.logBook article')].filter(el=>{
        const r=el.getBoundingClientRect();
        return r.top<bounds.top-1||r.bottom>bounds.bottom+1||el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2
      }).map(el=>[el.className,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight])
    });
    assert.deepEqual(bad,[],name);assert.deepEqual(errors,[],name);console.log(name)
  };
  try{
    await page.goto(source);await page.locator('[data-mode=title]').waitFor();
    await click('new');await shot('warning');
    const first=await page.locator('.line').innerText();
    await key('e');await key('ArrowLeft');assert.equal(await page.locator('.line').innerText(),first);
    await key('ArrowRight');await click('previous');assert.equal(await page.locator('.line').innerText(),first);
    await key('e');await key('e');await shot('captain');
    await page.evaluate(()=>{conversation=null;s=fresh();toMap(true)});
    await key('j');await click('echoes');
    assert.equal(await page.locator('.logBook nav button').count(),1);await key('Escape');await key('Escape');
    await page.evaluate(()=>{s={...fresh(),map:'vault',stage:2,pump:3,...HD.screen(0,.17)};toMap(true);distribute()});
    await shot('battery');await click('wait');assert.equal(await page.evaluate(()=>s.reserve),'');
    for(const reserve of ['shore','signal']){
      await page.evaluate(choice=>{
        s={...fresh(),map:'spire',stage:8,pump:4,reserve:choice,relay:[2,0,1],...HD.screen(0,-12.05),finds:choice==='shore'?['divider','tickets','archive']:[]};
        toMap(true);retest()
      },reserve);
      for(let i=0;i<3;i++){
        await click('case'+i);await click('run');
        assert.equal(await page.locator('.trialLamps .met').count(),[0,1,3][i]);
        if(i!==1&&reserve==='shore')await shot('trial'+i)
      }
      await click('answer');assert.equal(await page.evaluate(()=>s.checked),true);
      assert.match(await page.locator('.line').innerText(),reserve==='shore'?/西堤/:/拖得/);
      if(reserve==='shore')await shot('reply');
      await key('e');await key('e');
      assert.equal((await page.locator('.line').innerText()).includes('围巾'),reserve==='shore');
      for(let i=0;i<7&&await page.evaluate(()=>mode==='talk');i++)await key('e');
      if(reserve==='shore')await shot('routes');
      await click(reserve==='shore'?'open':'sail');await page.waitForTimeout(1700);await shot('ending-'+reserve)
    }
    await click('replay');await key('j');await click('echoes');
    const state=()=>page.evaluate(()=>JSON.stringify([s,saved()]));
    const old=await state();
    assert.equal(await page.locator('.logBook nav button').count(),6);
    for(const i of [1,2,3,4,5]){
      await click('echo'+i);
      if(i===2)assert.match(await page.locator('.logBook article').innerText(),/信标/);
      if([1,3,4].includes(i))await shot('log'+i)
    }
    const lineHeight=await page.locator('.chime .cadence span').evaluate(n=>n.clientHeight);
    assert.ok(lineHeight<36,'Bell label wrapped');
    await click('play1000');await click('play3000');
    assert.match(await page.locator('.chime').innerText(),/3 kHz/);
    assert.equal(await state(),old);await key('Escape');
    assert.equal(await page.evaluate(()=>mode),'journal');
    const gates=await page.evaluate(()=>{
      const order=['captain','lu','qi'];
      return [[2,1],[2,2],[4,4],[5,4],[6,4],[7,0]].map(([stage,pump])=>order.filter(id=>learnedMove(id,{stage,pump})).join('/'))
    });
    assert.deepEqual(gates,['','captain','captain','captain/lu','captain/lu/qi','captain/lu/qi']);
    await page.evaluate(()=>{s={...fresh(),map:'spire',stage:7,pump:4};toMap(true);crewPanel()});await shot('crew');
    const idle=()=>page.waitForFunction(()=>!locked&&!b.aim);
    await page.evaluate(()=>{fight(2);b.foes[0].phase=1;b.members[1].mp=7;b.members[2].mp=20;battleMenu()});
    await click('skills');await click('edges');await key('Escape');
    assert.deepEqual(await page.evaluate(()=>[b.history.length,currentUnit().bp,currentUnit().mp]),[0,1,24]);
    await click('edges');await click('confirm');await idle();
    assert.deepEqual(await page.evaluate(()=>[chosen().life,chosen().mark,b.members[0].mp]),[411,'lu',18]);
    await key('3');await click('skills');await btn('dedup').hover();await shot('combo');
    await click('dedup');await key('v');await shot('details');await key('Escape');
    assert.deepEqual(await page.evaluate(()=>[b.cards.get('dedup').attack.damage,b.cards.get('dedup').attack.shield]),[25,3]);
    await click('confirm');await idle();
    assert.deepEqual(await page.evaluate(()=>[chosen().life,chosen().mark,chosen().shield,b.members[2].mp]),[386,false,3,14]);
    assert.match(await page.evaluate(()=>b.history[1].lines.join(' ')),/消耗标定/);
    await click('skills');await click('reserve');await shot('transfer');
    await key('Escape');assert.deepEqual(await page.evaluate(()=>b.members.map(m=>m.mp)),[18,7,14]);
    await click('reserve');await click('confirm');await idle();
    assert.deepEqual(await page.evaluate(()=>b.members.map(m=>m.mp)),[18,0,19]);
    assert.match(await page.evaluate(()=>b.history[2].lines.join(' ')),/祁砚.*MP 14 → 19/);
    const capped=await page.evaluate(()=>{
      b.members[0].hp=0;b.members[2].mp=21;
      return manaPlan(discoveries.captain,b.members[1]).rows
    });
    assert.deepEqual(capped[1],{id:'qi',before:21,after:22});
    for(const tech of ['edges','reserve','dedup']){
      await page.evaluate(tech=>{
        fight(1);opts.motion=true;
        b.active=b.members.findIndex(m=>discoveries[m.id].tech===tech);
        const actor=currentUnit(),mv=discoveries[actor.id];
        const clip=HD.choreography(tech==='reserve'?'analog':'digital',mv.hits||1);
        clip.tech=tech;clip.targets=['enemy'];b.arrival=now-10;
        b.anim={clip,update:()=>clip.contact-.09};preselectTechnique(tech)
      },tech);
      await shot(tech);assert.equal(await page.evaluate(()=>stage3D.stats().combat.tech),tech)
    }
    console.log('PASS | rewind, pump choice, acknowledgement, epilogues, skill gates, MP transfer, mark and shield forecasts, skill effects')
  }catch(e){await page.screenshot({path:dir+'failure.jpg'});console.error(errors,await page.evaluate(()=>mode));throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
