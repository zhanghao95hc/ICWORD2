// Verify the actual click paths and resolved journal independently of preview arithmetic.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const url=process.argv[2]||require('node:url').pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/history/'+(url.startsWith('http')?'web/':'');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({offline:url.startsWith('file:'),viewport:{width:1440,height:810}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
  const key=k=>p.keyboard.press(k),button=id=>p.locator('[data-id="'+id+'"]'),click=id=>button(id).click();
  const act=async id=>{await click(id);if(id!=='guard')await click('confirm');await p.waitForFunction(()=>!locked)};
  const state=()=>p.evaluate(()=>JSON.stringify([mode,b.active,b.target,b.turn,b.tonic,b.choosing,b.boost,b.lastCommand,b.members,b.foes,b.history,s.coins]));
  const shot=async name=>{
    await p.waitForTimeout(330);
    await p.screenshot({path:dir+name+'.jpg',quality:95});
    const bad=await p.evaluate(()=>{
      const g=document.querySelector('#game').getBoundingClientRect();
      const boxes='.commands,.skill,.battlePanel,.forecastLine,.skillHeading,.skillTotal,.skillNote,.battleHistory,.historyScroll,.event,.battleTabs,.panel';
      return [...document.querySelectorAll(boxes)].filter(n=>{
        const r=n.getBoundingClientRect();
        return n.scrollWidth>n.clientWidth+2||(!n.matches('.historyScroll')&&n.scrollHeight>n.clientHeight+2)||
          !n.matches('.event')&&(r.left<g.left-1||r.right>g.right+1||r.top<g.top-1||r.bottom>g.bottom+1)
      }).map(n=>n.className)
    });
    assert.deepEqual(bad,[],name);assert.deepEqual(errors,[]);console.log(name)
  };
  const closed=async()=>assert.equal(await p.locator('.historyOverlay,.event').count(),0);
  const main=async()=>assert.deepEqual(await p.locator('.commands button').evaluateAll(nodes=>nodes.map(n=>n.dataset.id)),
    ['attack','skills','items','link','guard','retreat']);
  try{
    await p.goto(url);await p.locator('[data-mode=title]').waitFor();
    await p.evaluate(()=>{opts.motion=false;s={...fresh(),stage:7,side:3,reserve:'signal'};fight(2,true)});
    await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id==='dragon'));
    await main();await shot('commands');
    await button('history').hover();await closed();
    const initial=await state();
    await click('history');await shot('empty');await key('q');await key('2');await key('v');await key('Escape');
    assert.equal(await state(),initial);await closed();
    await key('ArrowLeft');await key('Enter');
    assert.equal(await p.locator('.historyOverlay').count(),1);
    await key('Escape');await key('ArrowRight');
    await key('Enter');assert.equal(await p.evaluate(()=>b.choosing),'attack');
    await click('boost');await key('e');await button('d').hover();
    const selected=await state();await click('history');
    await p.locator('.battleHistory [role=tab]').first().click();
    assert.equal(await state(),selected);await closed();
    await key('Escape');await main();assert.equal(await p.evaluate(()=>b.boost),0);
    await key('q');await click('unit1');await click('link');
    assert.equal(await button('buck').count(),1);
    await click('cancel');await click('unit0');
    await click('skills');await button('wave').hover();await shot('skills');
    assert.equal(await p.locator('.areaTargets>div').count(),3);
    const hp=await p.evaluate(()=>b.foes.map(f=>f.life));
    await act('wave');await closed();
    const delta=await p.evaluate(old=>b.foes.map((f,i)=>old[i]-f.life),hp);
    assert.deepEqual(delta,[14,8,8]);await main();
    assert.equal(await p.evaluate(()=>b.history.length),1);
    await click('history');await shot('first');
    for(const [i,n] of delta.entries())assert.match(await p.locator('.event p').nth(i).innerText(),new RegExp('−'+n+' 耐久'));
    await p.locator('.battleHistory header>button').click();
    await act('guard');await act('guard');await closed();
    assert.deepEqual(await p.evaluate(()=>[b.turn,b.history.length]),[2,6]);
    await click('items');await shot('items');await click('heal');await button('care0').hover();await shot('recipient');
    await key('Escape');assert.equal(await p.evaluate(()=>b.choosing),'items');
    await click('heal');await act('care0');
    assert.equal(await p.evaluate(()=>b.tonic),1);
    await click('skills');await button('wave').hover();
    const before=await state();
    await click('history');await shot('history');
    assert.equal(await p.locator('.event.hostile').count(),3);
    assert.match(await p.locator('.event').first().innerText(),/修复液[\s\S]*陆汐.*\+39/);
    assert.deepEqual(await p.locator('.historyScroll h3').allInnerTexts(),['第 02 回合','第 01 回合']);
    await key('ArrowDown');assert.ok(await p.locator('.historyScroll').evaluate(n=>n.scrollTop>0));
    await key('Escape');assert.equal(await state(),before);
    await click('history');await p.mouse.click(1100,450);await closed();assert.equal(await state(),before);
    await key('Escape');await click('retreat');await click('no');await main();
    await p.setViewportSize({width:1152,height:864});
    await p.evaluate(()=>{s={...fresh(),stage:1};fight(0);b.foes[0].life=2;b.foes[1].life=0;battleMenu()});
    await click('attack');await act('a');assert.equal(await p.evaluate(()=>mode),'won');
    const won=await state();await click('history');await shot('victory');
    assert.match(await p.locator('.event').innerText(),/−2 耐久.*击退/);
    await key('Escape');assert.equal(await state(),won);
    await p.evaluate(()=>{s={...fresh(),stage:1};fight(0);b.members[0].hp=1;battleMenu()});
    await act('guard');assert.equal(await p.evaluate(()=>mode),'defeat');
    await click('history');await shot('loss');assert.match(await p.locator('.event').first().innerText(),/−1 耐久.*倒下/);
    await key('Escape');await click('retry');await main();
    assert.equal(await p.evaluate(()=>b.history.length),0);
    assert.deepEqual(errors,[]);console.log('PASS | hierarchy, real damage, party, counters, scroll, result review, retry and input isolation')
  }catch(e){console.log(errors);await p.screenshot({path:dir+'failure.jpg'});throw e}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
