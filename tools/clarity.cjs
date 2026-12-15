/* Dialogue fixtures use real scenes and decisions in a disposable browser.
   The complete playthrough without fixtures lives in check.cjs and receiver.cjs. */
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
const url=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const out='output/playwright/clarity/';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const p=await browser.newPage({viewport:process.argv[2]?{width:1152,height:864}:{width:1440,height:810},offline:url.startsWith('file:')});
  p.setDefaultTimeout(15000);
  const issues=[],seen=new Set();
  p.on('pageerror',err=>issues.push(err.message));
  p.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,120))});
  const key=k=>p.keyboard.press(k),click=id=>p.locator('button[data-id="'+id+'"]').click();
  const shot=async name=>{
    await p.waitForFunction(()=>!covering&&presented===land);
    await p.waitForTimeout(360);
    if(!process.argv[2])await p.screenshot({path:out+name+'.jpg',quality:94});
    const bad=await p.evaluate(()=>{
      const frame=$('game').getBoundingClientRect();
      return [...ui.querySelectorAll('.panel,.answerNote,.line,button,.answerNote footer span,.feedback,.objective,.isle p')].filter(x=>{
        // The previous button is hidden while reading an aside. Its zero rect
        // sits in the letterbox on 4:3 displays, outside the game surface.
        if(!x.getClientRects().length)return false;
        const r=x.getBoundingClientRect();
        return r.top<frame.top-1||r.left<frame.left-1||r.right>frame.right+1||r.bottom>frame.bottom+1||x.scrollWidth>x.clientWidth+2
      }).map(o=>o.className+' '+o.innerText.slice(0,18))
    });
    assert.deepEqual(bad,[],name+' overflow '+bad)
  };
  const state=()=>p.evaluate(()=>[mode,conversation.speaker,conversation.topic,ui.querySelector('.line').innerText,ui.querySelector('.lineBeads').ariaLabel,JSON.stringify({...s,elapsed:0}),localStorage.getItem(storagePrefix+'auto')]);
  const ask=async (topic,close='q',capture=true)=>{
    const before=await state();
    assert.equal(before[2],topic);
    assert.equal(await p.locator('.askLine').getAttribute('aria-expanded'),'false');
    assert.equal(await p.locator('.continueLine').isVisible(),true);
    assert.equal(await p.evaluate(()=>{
      const rect=selector=>ui.querySelector(selector).getBoundingClientRect();
      return rect('.askLine').right<rect('.next').left&&rect('.askLine').top>=rect('.line').bottom
    }),true,topic+' closed layout');
    if(close==='click')await click('ask');else await key('q');
    assert.equal(await p.locator('.askLine').getAttribute('aria-expanded'),'true');
    assert.equal(await p.locator('.returnLine').isVisible(),true);
    assert.equal(await p.locator('.continueLine').isVisible(),false);
    assert.equal(await p.locator('.answerNote p').innerText(),await p.evaluate(()=>followUps[conversation.topic][2]));
    assert.equal(await p.locator('.answerNote footer span').count(),2);
    if(capture)await shot(topic);
    await p.locator('.answerNote').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
    assert.deepEqual(await p.evaluate(()=>{
      const box=sel=>ui.querySelector(sel).getBoundingClientRect();
      const a=box('.askLine'),next=box('.next'),t=box('.textbox');
      return [next.left-a.right,a.top-box('.line').bottom,t.top-box('.answerNote').bottom,box('.answerNote').top-box('.dialogPlace').bottom].filter(space=>space<0)
    }),[],topic+' layout');
    if(close==='click')await click('ask');
    else if(close==='panel')await p.locator('.answerNote p').click();
    else await key(close);
    assert.equal(await p.locator('.answerNote').count(),0);
    assert.deepEqual(await state(),before,'Opening and closing changed story state');
    seen.add(topic);console.log('OK',topic,close)
  };
  await p.goto(url);await click('new');
  await key('q');assert.equal(await p.locator('.askLine').count(),0);
  await key('e');await shot('opening');await ask('tones','Escape');await ask('tones','click',false);await ask('tones','panel',false);
  await key('e');await ask('rhythm','e');await key('ArrowLeft');await ask('tones','ArrowRight',false);
  await key('ArrowRight');await key('e');await key('e');assert.equal(await p.locator('.askLine').count(),0);
  await key('e');await key('e');assert.equal(await p.evaluate(()=>mode),'map');
  await p.evaluate(()=>interact('captain'));await key('e');await key('e');await ask('subtract','Enter');
  await key('e');await click('subtract');await click('record');await key('e');await key('e');await key('e');await ask('shield','ArrowLeft');
  await p.evaluate(()=>{s.stage=2;travel('vault',-5,1);inspectLog()});
  await key('e');await key('e');await ask('cable');await key('e');await key('e');await ask('cap');
  await key('e');await p.evaluate(()=>bank());await shot('bank');
  await p.evaluate(()=>{s.pump=4;travel('lab',-6,1);interact('qi')});
  await ask('sample');for(let i=0;i<4;i++)await key('e');
  await ask('scope');await key('e');await p.evaluate(()=>sample());await shot('waves');
  await click('rate2');await click('write');await key('e');await key('e');await ask('threshold');
  await key('e');await p.evaluate(()=>sar());await shot('meter');
  await p.evaluate(()=>{s.stage=6;s.relay=[2,0,1];travel('pass',10,3);fight(1);victory();actions.continue()});
  await ask('ticket');
  await p.evaluate(()=>{travel('spire',0,-9);fight(2);victory();actions.continue()});
  await key('e');await key('e');await ask('retest');await key('e');
  assert.equal(await p.evaluate(()=>mode),'retest');
  await p.evaluate(()=>{s.checked=true;s.receiver=islandState('sail');travel('hall',0,1);commission()});
  for(let i=0;i<6;i++)await key('e');
  await ask('strip');await key('e');await p.evaluate(()=>lightTable(true));await shot('paper');await click('b');
  for(let i=0;i<4;i++)await key('e');
  await p.evaluate(()=>{travel('customs',0,3);interact('ticket')});await key('e');await ask('receipt');
  await p.evaluate(()=>{travel('quay',0,1);islandVisit('silence')});
  await key('e');await key('e');await ask('stable');
  await p.evaluate(()=>islandVisit('cabinet'));await key('e');await key('e');await ask('budget');
  await p.evaluate(()=>{s.receiver.evidence=charter.map(c=>c[0]);travel('hall',0,2);acceptanceDesk(true)});
  await click('valid');await ask('valid');for(let i=0;i<5;i++)await key('e');
  await p.evaluate(()=>{travel('quay',-2,0);lampTest(2)});await click('next');await ask('amber');
  for(let i=0;i<3;i++)await key('e');
  await p.evaluate(()=>{travel('model',4,11);handshake()});await click('run');await shot('retest-rules');
  for(let i=0;i<3;i++){
    assert.match(await p.locator('.objective').innerText(),new RegExp('^'+['R2','R3','R5'][i]));
    await click('bit'+i);await click('run')
  }
  await click('seal');for(let i=0;i<5;i++)await click('place'+i);
  await click('shore');await click('yes');await key('e');await ask('banks');
  assert.deepEqual([...seen].sort(),await p.evaluate(()=>Object.keys(followUps).sort()));
  assert.deepEqual(issues,[]);
  console.log('PASS | '+seen.size+' linked follow-ups, navigation, layout, save isolation, retest guidance')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
