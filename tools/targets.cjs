// Exercise the entire target phase with real keyboard and pointer events.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const url=process.argv[2]||require('node:url').pathToFileURL(path.resolve('release/硅海回声.html')).href;
const out='output/playwright/targets/'+(url.startsWith('http')?'web/':'');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1440,height:810},offline:url.startsWith('file:')});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
  const btn=id=>p.locator('[data-id="'+id+'"]'),click=id=>btn(id).click(),key=k=>p.keyboard.press(k);
  const ledger=()=>p.evaluate(()=>JSON.stringify([b.turn,b.members,b.foes,b.tonic,b.history,b.active]));
  const next=async id=>{await click(id);await p.waitForFunction(()=>!locked&&!b.aim)};
  const target=async(slot,tech)=>{
    assert.deepEqual(await p.evaluate(()=>[b.target,b.aim?.id]),[slot,tech]);
    assert.equal(await btn('mark'+slot).getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('.foeCard.aimed').count(),1);
    assert.equal(await btn('foe'+slot).getAttribute('aria-pressed'),'true')
  };
  const shot=async(name,expected)=>{
    await p.waitForTimeout(420);
    const bad=await p.evaluate(()=>{
      const boxes='.forecastBar,.battlePanel,.targetDeck,.targetActions,.targetActions button,.skillHeading,.oneTarget,.skillNote,.areaTargets>div';
      return [...document.querySelectorAll(boxes)].filter(n=>{
        const box=n.closest('.targetDeck,.battlePanel')?.getBoundingClientRect(),r=n.getBoundingClientRect();
        return n.scrollWidth>n.clientWidth+2||n.scrollHeight>n.clientHeight+2||box&&(r.right>box.right+1||r.bottom>box.bottom+1)
      }).map(n=>[n.className,n.textContent,n.scrollWidth-n.clientWidth,n.scrollHeight-n.clientHeight])
    });
    const arrows=await p.evaluate(()=>{
      const stage=document.querySelector('#game').getBoundingClientRect();
      const ratio=stage.width/1600;
      return [...document.querySelectorAll('.targetArrow')].map(node=>{
        const id=node.parentNode.dataset.actor,pt=stage3D.impactLabel(id).crown;
        const box=node.getBoundingClientRect();
        return {id,x:((box.left+box.right)*.5-stage.left)/ratio-pt.x,y:pt.y-(box.bottom-stage.top)/ratio,
          top:(box.top-stage.top)/ratio,visible:getComputedStyle(node).visibility==='visible'}
      })
    });
    await p.screenshot({path:out+name+'.jpg',quality:96});
    assert.deepEqual(arrows.map(a=>a.id),expected);
    for(const a of arrows)assert.ok(a.visible&&a.top>132&&Math.abs(a.x)<3&&a.y>5&&a.y<24,JSON.stringify(a));
    assert.equal(await p.locator('.targetOption,.targetChoices,.forecastBar,.targetDeck .estimate').count(),0);
    assert.deepEqual(errors,[]);assert.deepEqual(bad,[],name);
    assert.deepEqual(await p.evaluate(()=>stage3D.stats().combat.aimedIds),expected);
    console.log(name)
  };
  try{
    await p.goto(url);await p.locator('[data-mode=title]').waitFor();
    await p.evaluate(()=>{s={...fresh(),stage:7,side:3,reserve:'signal',study:{lu:'assertion'}};fight(2,true)});
    await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id==='dragon'));
    await p.waitForTimeout(650);
    const initial=await ledger();
    await key('e');assert.equal(await p.evaluate(()=>b.target),0);
    assert.equal(await p.locator('.foeCard:enabled,.foeCard.aimed').count(),0);
    await key('Enter');await click('boost');await click('a');await target(0,'a');
    await key('ArrowRight');await target(1,'a');
    // The projected marker moves each frame with the flying enemy.
    const rect=await btn('mark2').boundingBox();
    await p.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2);await target(2,'a');
    await click('foe1');await target(1,'a');
    await click('foe0');await target(0,'a');
    await key('q');await target(2,'a');
    await key('Tab');await key('2');await key('r');await target(0,'a');
    await shot('single',['enemy']);
    await key('e');await key('v');await key('e');await key('Escape');await target(1,'a');
    await click('history');await key('Escape');await target(1,'a');
    await key('Escape');
    assert.deepEqual(await p.evaluate(()=>[b.aim,b.choosing,b.lastCommand,b.boost,b.target]),[null,'attack','a',1,0]);
    assert.equal(await ledger(),initial);
    await click('assertion');await key('ArrowRight');await shot('elective',['wing1']);
    assert.equal(await ledger(),initial);
    const dmg=await p.locator('.skillTotal b').innerText();
    await key('Enter');await p.waitForFunction(()=>!locked);
    assert.deepEqual(await p.evaluate(()=>[b.foes.map(f=>f.life),b.history.length,b.members[0].bp]),[[423,82-Number(dmg),69],1,2]);
    const saved=await ledger();
    await click('skills');await click('wave');await shot('all',['enemy','wing1','wing2']);
    for(const sel of ['.pickFoe.aimed','.foeCard.aimed','.targetArrow','.foeCard .loss'])
      assert.equal(await p.locator(sel).count(),3,sel);
    await key('ArrowRight');await key('e');assert.equal(await p.evaluate(()=>b.target),1);
    await click('cancel');assert.equal(await btn('wave').evaluate(el=>el.classList.contains('sel')),true);
    await click('supply');await shot('party',['lu','captain','qi']);
    assert.equal(await p.locator('.member.recipient').count(),3);
    await key('Escape');await key('Escape');
    await click('link');await click('buck');await key('Escape');await key('Escape');
    assert.equal(await ledger(),saved);
    await p.evaluate(()=>{opts.motion=false;fight(2,true);b.foes[0].stun=true;b.foes[0].shield=0;b.foes[1].life=0;battleMenu()});
    await key('3');await click('skills');await click('gate');await target(2,'gate');
    await shot('gate',['wing2']);await next('confirm');
    assert.deepEqual(await p.evaluate(()=>b.foes.map(f=>f.gated)),[false,false,true]);
    await click('skills');await click('wave');
    await shot('survivors',['enemy','wing2']);await next('confirm');
    assert.deepEqual(await p.evaluate(()=>b.foes.map(f=>f.life)),[395,0,61]);
    await p.setViewportSize({width:1152,height:864});
    await p.evaluate(()=>{fight(2,true);b.members[0].hp=62;b.members[1].hp=0;battleMenu()});
    const hurt=await ledger();
    await click('items');await click('heal');await click('unit1');await shot('revival',['captain']);
    await key('Escape');assert.equal(await ledger(),hurt);
    await click('heal');await key('ArrowRight');await next('confirm');
    assert.deepEqual(await p.evaluate(()=>[b.members[1].hp,b.tonic,b.history.length]),[65,1,1]);
    await p.setViewportSize({width:1440,height:810});
    const measured=await p.evaluate(()=>{
      const area=selector=>[...ui.querySelectorAll(selector)].reduce((sum,el)=>sum+el.offsetWidth*el.offsetHeight,0);
      return {bottom:area('.battlePanel,.forecastBar,.commands'),status:area('.enemyRow,.party')}
    });
    assert.ok(measured.bottom<.72*1503*265&&measured.status<.8*1182*136);
    for(const i of [0,1,2,3]){
      await p.evaluate(i=>{opts.motion=true;fight(i,true)},i);
      await p.waitForFunction(()=>stage3D.stats().combat.actors.some(a=>a.id===b.e.pic));
      await click('skills');await click('wave');
      const ids=await p.evaluate(()=>liveFoes().map(f=>f.id));
      await shot('arena-'+i,ids);
      const motion=await p.evaluate(async()=>{
        const set=[...ui.querySelectorAll('.targetArrow')],result=set.map(()=>({min:Infinity,max:-Infinity,err:0}));
        const ratio=document.querySelector('#game').getBoundingClientRect().width/1600;
        const start=performance.now();
        do{
          await new Promise(requestAnimationFrame);
          const stage=document.querySelector('#game').getBoundingClientRect();
          set.forEach((node,j)=>{
            const r=node.getBoundingClientRect(),pt=stage3D.impactLabel(node.parentNode.dataset.actor).crown;
            const gap=pt.y-(r.bottom-stage.top)/ratio;
            const m=result[j];m.min=Math.min(m.min,gap);m.max=Math.max(m.max,gap);
            m.err=Math.max(m.err,Math.abs(pt.x-((r.left+r.right)/2-stage.left)/ratio))
          })
        }while(performance.now()-start<1200);
        return {result,still:matchMedia('(prefers-reduced-motion: reduce)').matches}
      });
      for(const m of motion.result)assert.ok(m.err<3&&m.min>=5&&m.max<=24&&(motion.still||m.max-m.min>5),JSON.stringify(m));
      await key('Escape');assert.equal(await p.locator('.targetArrow').count(),0)
    }
    console.log('HUD areas',measured);
    assert.deepEqual(errors,[]);
    console.log('PASS | arrow projection and motion in 4 arenas, preview, keyboard, mouse, cancel, all targets, ally selection, eligible targets, confirmation')
  }catch(e){console.log(errors);await p.screenshot({path:out+'failure.jpg'});throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
