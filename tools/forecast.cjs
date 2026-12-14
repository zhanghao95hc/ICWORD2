// Damage previews must predict contacts without advancing the fight.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const dir='output/playwright/forecast/'+(process.argv[2]?.startsWith('http')?'web/':'');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const url=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({offline:url.startsWith('file:'),viewport:{width:1440,height:810}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))});
  const key=k=>p.keyboard.press(k),btn=id=>p.locator('[data-id="'+id+'"]');
  const state=()=>p.evaluate(()=>JSON.stringify([{...s,elapsed:0},b.foes,b.members,b.turn,b.tonic,b.boost,b.target,b.active,b.choosing]));
  const shot=async id=>{
    await p.waitForTimeout(360);
    const bad=await p.evaluate(()=>{
      const inspect='.forecastLine,.forecastBar,.skill,.skillNote,.techniques,.detailReadout,.damageGrid>div>span,.detailBody button';
      const g=document.querySelector('#game').getBoundingClientRect();
      const bad=[...document.querySelectorAll(inspect)].filter(n=>{
        const r=n.getBoundingClientRect();
        return n.scrollWidth>n.clientWidth+2||n.scrollHeight>n.clientHeight+2||r.left<g.left-1||r.top<g.top-1||r.right>g.right+1||r.bottom>g.bottom+1
      }).map(n=>[n.className,n.textContent.slice(0,48),n.scrollWidth-n.clientWidth,n.scrollHeight-n.clientHeight]);
      const info=document.querySelector('.skillNote');
      if(info&&info.getBoundingClientRect().right>document.querySelector('.battlePanel').getBoundingClientRect().right)bad.push('long effect');
      return bad
    });
    await p.screenshot({path:dir+id+'.jpg',quality:95});
    assert.deepEqual(errors,[],id);assert.deepEqual(bad,[],id);console.log(id)
  };
  try{
    await p.goto(url);await p.locator('[data-mode=title]').waitFor();
    await p.evaluate(()=>{
      opts.motion=false;s={...fresh(),stage:7,pump:4,study:{lu:'assertion'},reserve:'signal',side:3};
      fight(2);b.foes[0].shield=2;b.foes[0].mark='qi';battleMenu()
    });
    await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id==='dragon'));
    await p.waitForTimeout(420);
    await shot('main');
    await btn('attack').click();
    assert.equal(await btn('a').locator('.estimate b').innerText(),'23');
    for(let i=0;i<3;i++)await btn('boost').click();
    await btn('a').hover();await shot('boost');
    assert.equal(await btn('a').locator('.estimate b').innerText(),'98');
    assert.match(await p.locator('.forecastLine').innerText(),/23 \+ 15 \+ 30 \+ 30/);
    const prior=await state();
    await key('v');await p.locator('.techniques').waitFor();await shot('details');
    await key('e');
    assert.equal(await p.evaluate(()=>b.target),1);
    assert.equal(await p.locator('.damageStats>div:last-child').innerText().then(v=>v.replace(/\D/g,'')),'32');
    await btn('swap').click();await btn('swap').click();
    assert.equal(await p.evaluate(()=>b.target),0);
    await key('ArrowDown');assert.equal(await p.locator('[data-card=d]').getAttribute('aria-pressed'),'true');
    await p.locator('[data-card=wave]').click();await shot('unavailable');
    await key('Escape');assert.equal(await state(),prior);
    await btn('a').click();
    await key('e');assert.equal(await p.locator('.skillTotal b').innerText(),'32');
    await key('q');assert.equal(await p.evaluate(()=>b.target),0);
    await btn('confirm').click();
    await p.waitForFunction(()=>!locked&&b.active===1);
    assert.deepEqual(await p.evaluate(()=>[chosen().life,chosen().shield,chosen().stun,chosen().mark,b.members[0].bp]),[325,0,true,false,1]);
    await btn('skills').click();await btn('wave').hover();await shot('area');
    const before=await state();await btn('details').click();
    await shot('area-details');await key('v');assert.equal(await state(),before);
    await key('Escape');await btn('link').click();await btn('buck').hover();await shot('link');await key('v');await shot('link-details');
    await p.locator('[data-card=chop]').click();await shot('chop');
    await p.locator('[data-card=supply]').click();await shot('supply');
    await key('v');await key('Escape');
    await p.setViewportSize({width:1152,height:864});
    await p.evaluate(()=>{s={...fresh(),stage:1};fight(0)});
    await shot('port');await btn('attack').click();
    await key('v');await p.locator('[data-card=sync]').click();await shot('locked');
    await key('Escape');
    const result=await p.evaluate(()=>{
      let checks=0;
      const verify=(skill,expected)=>{
        const copy=JSON.stringify([b.turn,b.members,b.foes]);
        const a=forecastAttack(skill);
        if(JSON.stringify([b.turn,b.members,b.foes])!==copy)throw Error('Preview mutated the fight');
        const data=a.rows.map(r=>r.contacts.map(h=>h.dealt));
        if(JSON.stringify(data)!==JSON.stringify(expected))throw Error(skill.name+JSON.stringify(data));
        checks++
      };
      s={...fresh(),stage:7,trim:true,side:3,upgrade:true,reserve:'signal',study:{lu:'centroid'}};
      fight(2);b.active=2;b.target=1;b.boost=3;
      verify(specialists.qi.moves[2],[[24,24,34]]);
      b.active=0;b.target=0;b.boost=0;
      verify(pairs[0],[[20,20],[20,20],[20,20]]);
      verify(pairs[1],[[23,23,23,23]]);
      b.foes[0].mark='lu';b.foes[0].shield=1;
      verify(specialists.lu.signature,[[20,40]]);
      b.foes[1].life=3;b.foes[2].stun=true;b.foes[2].shield=0;
      verify(waves.lu,[[19],[3],[38]]);
      b.foes[0].phase=2;
      const electiveHit=forecastAttack(elective('lu'));
      if(electiveHit.damage!==23||electiveHit.refund)throw Error('Elective gained mastery');
      return checks
    });
    assert.equal(result,5);
    const summary=await p.evaluate(()=>{
      let actions=0,panels=0;
      const inspect=(selector,label)=>{
        for(const n of document.querySelectorAll(selector)){
          const r=n.getBoundingClientRect(),box=n.closest('.battlePanel,.forecastBar,.commands,.panel')?.getBoundingClientRect();
          if(r.width&&(n.scrollWidth>n.clientWidth+2||n.scrollHeight>n.clientHeight+2||box&&(r.bottom>box.bottom+1||r.right>box.right+1)))throw Error(label+' '+n.className+' '+n.innerText)
        }
      };
      const seen=new Set();
      for(const [i,member] of b.members.entries()){
        const id=member.id;
        for(const course of coursesFor(id)){
          s.study={[id]:course.skill.tech};
          b.active=i;b.target=0;b.boost=3;
          b.foes[0].phase=0;b.foes[0].shield=1;b.foes[0].mark='test';
          for(const group of [false,'attack','skills','link','items']){
            b.choosing=group;battleMenu();
            for(const label of ui.querySelectorAll('.skill .estimate')){
              const name=document.createRange();name.selectNodeContents(label.parentNode.firstChild);
              if(name.getBoundingClientRect().right>label.getBoundingClientRect().left-2)throw Error('Label collision '+label.parentNode.innerText)
            }
            for(const el of ui.querySelectorAll('.commands button')){
              previewCommand(el);
              inspect('.forecastLine,.skillNote,.areaTargets,.areaTargets>div,.skillHeading,.oneTarget,.estimate,.commands .skill',id+' '+el.dataset.id);
              actions++
            }
          }
          const health=b.members.map(m=>m.hp);
          b.members.forEach(m=>m.hp--);battleMenu();beginAim('heal');
          for(const [i,m] of b.members.entries()){
            aimAt(i);inspect('.forecastLine,.skillNote,.targetDeck,.targetActions',id+' '+m.id);actions++
          }
          cancelAim();b.members.forEach((m,i)=>m.hp=health[i]);
          b.choosing=false;battleMenu();openTechniques();
          for(const el of ui.querySelectorAll('[data-card]')){
            const card=b.cards.get(el.dataset.card),code=id+'-'+card.skill.tech;
            if(seen.has(code))continue;
            seen.add(code);viewTechnique(el);
            inspect('.techniques,.detailReadout,.detailBody button,.contactSteps>div,.damageGrid>div>span',code);panels++
          }
          back()
        }
      }
      return {actions,panels}
    });
    console.log(summary);
    assert.deepEqual(errors,[]);console.log('PASS | damage, break, mark, cap, phase, cost, preview isolation, target change and live contacts')
  }catch(e){console.log(errors);await p.screenshot({path:dir+'failure.jpg'});throw e}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
