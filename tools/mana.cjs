// Test the packaged build in a fresh browser profile. Use the visible controls
// for targeting and confirmation, and set up edge cases between encounters.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const game=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/mana/'+(game.startsWith('http')?'web/':'');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const page=await browser.newPage({viewport:{width:1440,height:810},offline:game.startsWith('file:')});
  const errors=[];
  page.setDefaultTimeout(14000);
  page.on('pageerror',err=>errors.push(err.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,200))});
  const btn=id=>page.locator('[data-id="'+id+'"]'),click=id=>btn(id).click(),key=k=>page.keyboard.press(k);
  const mp=()=>page.evaluate(()=>b.members.map(m=>m.mp));
  const reserve=()=>page.evaluate(()=>JSON.stringify([b.turn,b.active,b.history,b.members,b.foes,b.tonic]));
  const idle=()=>page.waitForFunction(()=>!locked&&!b.aim);
  const shot=async name=>{
    await page.waitForTimeout(370);
    await page.screenshot({path:dir+name+'.jpg',quality:95});
    const clips=await page.evaluate(()=>Array.from(ui.querySelectorAll('.skill,.skill small,.member,.forecastBar,.skillNote,.forecastLine,.detailCondition,.detailName,.detailReadout'))
      .filter(el=>el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2)
      .map(el=>el.className+' '+el.textContent));
    assert.deepEqual(clips,[],name);
    assert.deepEqual(errors,[],name);
    console.log(name)
  };
  try{
    await page.goto(game);
    await page.locator('[data-mode=title]').waitFor();
    await page.evaluate(()=>{
      s={...fresh(),stage:7,side:3,reserve:'signal',study:{lu:'assertion'}};
      fight(2,true)
    });
    await page.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id==='dragon'));
    assert.deepEqual(await mp(),[24,28,22]);
    const catalogue=await page.evaluate(()=>{
      const costs={};
      for(const [i,m] of b.members.entries()){
        b.active=i;
        const spec=specialists[m.id];
        for(const basic of spec.moves.slice(0,3)){
          if(manaPlan(basic).cost||manaPlan(basic).gain!==3)throw Error('Basic '+basic.tech)
        }
        for(const skill of [spec.moves[3],waves[m.id],spec.signature,...pairs.filter(p=>p.ids.includes(m.id))]){
          costs[skill.tech]=manaPlan(skill).cost;
          m.mp=skill.mp;
          if(manaPlan(skill).reason)throw Error('Exact balance '+skill.tech);
          m.mp--;
          if(!manaPlan(skill).reason)throw Error('Missing cost '+skill.tech);
          m.mp=m.maxMp
        }
        for(const {skill} of coursesFor(m.id)){
          if(!skill.mp||manaPlan(skill).gain)throw Error('Elective '+skill.tech)
        }
      }
      b.active=0;battleMenu();
      return costs
    });
    assert.deepEqual(catalogue,{zero:5,compensate:6,route:5,spectrum:8,clamp:8,fanout:7,
      sync:10,supply:12,gate:9,chop:7,buck:7,interleave:6});
    const before=await reserve();
    await click('skills');await btn('wave').hover();
    assert.match(await btn('wave').innerText(),/8 MP/);
    assert.equal(await page.locator('.member.active').getAttribute('data-mana'),'−8');
    await shot('skills');
    await click('wave');
    assert.equal(await page.locator('.targetArrow').count(),3);
    assert.match(await page.locator('.mpBalance').innerText(),/24 → 16/);
    await key('v');await shot('details');await key('Escape');await key('Escape');
    assert.equal(await reserve(),before);
    await click('wave');await click('confirm');await idle();
    assert.deepEqual(await mp(),[16,28,22]);
    assert.match(await page.evaluate(()=>b.history[0].lines.join(' ')),/MP 24 → 16/);
    await click('link');await btn('buck').hover();await shot('duet');
    await click('buck');await shot('targets');await key('Escape');
    assert.deepEqual(await mp(),[16,28,22]);
    await click('buck');await click('confirm');await idle();
    assert.deepEqual(await mp(),[16,21,15]);
    assert.equal(await page.evaluate(()=>b.history[1].lines.filter(v=>v.includes('MP')).length),2);
    await click('history');await shot('history');await key('Escape');

    await page.evaluate(()=>{
      opts.motion=false;fight(2,true);
      b.members[0].mp=7;b.members[1].mp=6;b.members[2].mp=6;battleMenu()
    });
    await click('link');
    assert.equal(await btn('chop').isDisabled(),true);
    assert.match(await btn('chop').innerText(),/辛岚法力不足/);
    const low=await reserve();
    await page.evaluate(()=>strike(pairs[0]));
    assert.equal(await reserve(),low);
    await page.evaluate(()=>{b.members[0].mp=6;battleMenu('interleave')});
    await click('interleave');await click('confirm');await idle();
    assert.deepEqual(await mp(),[0,6,0]);
    await click('guard');await idle();
    assert.deepEqual(await mp(),[0,14,0]);
    await click('skills');await shot('empty');
    assert.match(await page.locator('.skillHelp').innerText(),/防护回复 8 MP/);
    assert.ok(await btn('wave').isDisabled());
    assert.match(await btn('wave').innerText(),/法力不足/);
    await key('v');await page.locator('[data-card=wave]').click();await shot('shortfall');
    assert.match(await page.locator('.detailCondition').innerText(),/还差 8 MP/);
    await key('Escape');await key('Escape');
    const dry=await reserve();
    await page.evaluate(()=>strike(waves.lu));
    assert.equal(await reserve(),dry);
    await click('attack');
    assert.ok(await btn('assertion').isDisabled());
    await click('boost');await click('boost');await click('a');await click('confirm');await idle();
    assert.deepEqual(await mp(),[3,14,0]);

    await page.evaluate(()=>{fight(2,true);b.members[0].mp=4;battleMenu()});
    await click('attack');await click('boost');await click('assertion');await click('confirm');await idle();
    assert.deepEqual(await mp(),[0,28,22]);
    await click('skills');await click('supply');await click('confirm');await idle();
    assert.deepEqual(await mp(),[0,16,22]);
    await click('skills');await click('gate');await click('confirm');await idle();
    assert.deepEqual(await mp(),[0,16,13]);
    await page.evaluate(()=>{fight(2,true);b.members[1].hp=0;b.members[1].mp=5;battleMenu()});
    await click('items');await click('heal');await click('confirm');await idle();
    assert.deepEqual(await mp(),[24,5,22]);
    assert.equal(await page.evaluate(()=>b.members[1].hp),65);
    await page.evaluate(()=>{fight(2,true);b.members[0].mp=10;battleMenu()});
    await click('skills');await click('sync');await click('confirm');await idle();
    assert.deepEqual(await mp(),[0,28,22]);
    await page.evaluate(()=>{fight(2,true);b.members[0].mp--;battleMenu()});
    await click('guard');await idle();
    assert.deepEqual(await mp(),[24,28,22]);
    await page.evaluate(()=>{fight(2,true);b.members[0].mp=6;b.foes.forEach((f,i)=>{f.life=i?0:1});battleMenu()});
    await click('link');await click('interleave');await click('confirm');
    await page.waitForFunction(()=>!locked&&mode!=='battle');
    assert.deepEqual(await mp(),[0,28,16]);
    assert.match(await page.evaluate(()=>b.history[0].lines.join(' ')),/MP 6 → 0/);
    await click('again');await idle();
    assert.deepEqual(await mp(),[24,28,22]);

    await page.evaluate(()=>{b.members[0].mp=3;b.foes[0].phase=1;battleMenu()});
    await key('r');
    assert.equal(await btn('use0').isDisabled(),true);
    assert.match(await btn('use0').innerText(),/法力不足/);
    await key('Escape');
    await page.evaluate(()=>{b.members[0].mp=4;battleMenu()});
    await key('r');await click('use0');
    assert.equal(await btn('assertion').isEnabled(),true);
    assert.equal(await page.evaluate(()=>b.lastCommand),'assertion');
    await page.evaluate(()=>helpMenu());
    await shot('help');
    assert.equal(await page.locator('.panel').evaluate(el=>el.scrollHeight<=900),true);
    await page.evaluate(()=>fight(2,true));

    // Hold a real command between confirmation and first contact to inspect
    // its resource debit, action clip, and the rendered state together.
    await page.clock.install();
    await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now()+500)));
    for(const [tech,ms,after,delta] of [['spectrum',320,6,'−8'],['guard',210,22,'+8']]){
      await page.evaluate(tech=>{
        opts.motion=true;fight(2,true);b.members[0].mp=14;battleMenu();
        if(tech==='guard')strike({tech});
        else {b.choosing='skills';battleMenu('wave');beginAim('wave');confirmAim()}
      },tech);
      await page.clock.runFor(ms);
      assert.deepEqual(await page.evaluate(()=>[b.anim.clip.tech,b.anim.clip.mana,stage3D.stats().combat.tech]),
        [tech,[{id:'lu',before:14,after}],tech]);
      assert.equal(await page.locator('.member.active .manaDelta').innerText(),delta);
      await shot(tech);
      await page.clock.runFor(850);
      assert.equal(await page.evaluate(()=>locked),false)
    }
    assert.deepEqual(errors,[]);
    console.log('PASS | cancel, exact MP, area, links, low MP, recovery, item, electives, signatures, victory, retry and WebGL')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
