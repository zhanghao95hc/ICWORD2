// Exhaustive field/fault matching and playable command checks in a clean profile.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const url=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/discipline/'+(url.startsWith('file:')?'':'web/');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1280,height:720},offline:url.startsWith('file:')});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,260))});
  const byId=id=>p.locator('[data-id="'+id+'"]'),click=id=>byId(id).click();
  const key=k=>p.keyboard.press(k);
  const shot=async label=>{
    await p.waitForTimeout(325);
    await p.screenshot({path:dir+label+'.jpg',quality:95});
    const bad=await p.evaluate(()=>{
      const tags='.skill, .panel, .faultDetail, .fieldTag, .counterRow, .foeCard, .weakness';
      const bad=[...document.querySelectorAll(tags)].filter(e=>e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2).map(el=>el.innerText);
      const panel=document.querySelector('.panel');
      if(panel&&panel.offsetHeight>900)bad.push('panel '+panel.offsetHeight);
      if(mode==='report'){
        const pic=document.querySelector('[data-monster] :is(img,canvas)');
        if(!pic||pic.tagName==='CANVAS'&&!pic.getContext('2d').getImageData(0,0,176,176).data.some(n=>n))bad.push('portrait missing')
      }
      const info=document.querySelector('.skillDetail'),msg=document.querySelector('.combatLog p');
      if(info?.textContent&&msg.getBoundingClientRect().bottom>info.getBoundingClientRect().top)bad.push(msg.innerText);
      return bad
    });
    assert.deepEqual(bad,[],label);
  };
  const setup=async(i,stage=7,active=0,target=0)=>{
    await p.evaluate(([i,stage,active,target])=>{
      opts.motion=false;s={...fresh(),stage,side:3};fight(i);b.active=active;b.target=target;battleMenu()
    },[i,stage,active,target]);
    await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));
  };
  const play=async id=>{
    await click(id);await p.waitForFunction(()=>!locked);
    return p.evaluate(()=>({life:b.foes.map(f=>f.life),armor:b.foes.map(f=>f.shield),bp:b.members.map(m=>m.bp),hp:b.members.map(m=>m.hp),guard:b.members.map(m=>m.guard),slow:chosen().slow,phase:chosen().phase}))
  };
  try{
    await p.goto(url);await p.locator('[data-mode=title]').waitFor();
    const checks=await p.evaluate(()=>{
      let checks=0;
      const all=new Set(),covered=new Set();
      for(const [i,stage] of [[0,1],[3,2],[1,6],[2,7]]){
        s={...fresh(),stage};fight(i);
        for(const foe of b.foes){
          for(const key of faultCycles[foe.pic]){
            const fault=faultOf(foe);all.add(key);
            if(fault!==faults[key]||new Set(fault.weak).size!==2)throw Error(key);
            const playable=membersAt(stage).flatMap(id=>specialists[id].moves);
            if(!playable.some(m=>matchesFault(foe,m)&&!m.cost))throw Error('No free counter for '+key);
            for(const field of fault.weak){
              if(!fields[field]||!playable.some(m=>m.field===field))throw Error('No access '+key+' / '+field);
              covered.add(field)
            }
            for(const field of Object.keys(fields)){
              const enemy={...foe,life:80,shield:2};
              const hit=impact(enemy,20,{field},'lu',{fallen:[]}),right=fault.weak.includes(field);
              if(enemy.shield!==(right?1:2)||hit.dealt!==(right?20:11))throw Error(key+' / '+field);
              checks++;
            }
            shiftFault(foe)
          }
          if(foe.phase!==0)throw Error('Incomplete cycle');
        }
      }
      return [checks,all.size,covered.size]
    });
    assert.deepEqual(checks,[112,11,8]);
    await setup(0,1);
    await shot('port');await key('r');await click('scan1');await shot('mismatch');
    await click('use0');assert.ok(await byId('d').evaluate(el=>el.classList.contains('sel')));
    assert.equal(await p.evaluate(()=>b.members[0].used),false);
    await setup(3,2);await click('scan');await shot('pump');await click('scan2');await shot('coupling');await click('scan0');await key('Escape');
    await play('guard');assert.equal((await play('guard')).phase,1);
    await key('r');await shot('alias');await key('r');
    await setup(2);await key('r');await shot('dragon');await click('scan2');await shot('jitter');
    await click('scan1');await shot('shell');await click('use2');
    assert.equal(await p.evaluate(()=>b.active),2);
    assert.ok(await byId('fsm').evaluate(el=>el.classList.contains('sel')));
    await shot('counter');
    assert.equal((await play('fsm')).life[1],63);
    await setup(2,7,0,1);assert.equal((await play('assertion')).slow,9);
    await setup(2,7,2,1);const proof=await play('proof');
    assert.equal(proof.armor[1],0);assert.equal(proof.bp[2],2);
    await setup(3,7,0,2);const centroid=await play('centroid');
    assert.ok(centroid.guard[0]);assert.equal(centroid.bp[0],1);
    await setup(1,7,1);await p.evaluate(()=>{b.members[2].hp=56;battleMenu()});
    assert.equal((await play('route')).guard[2],true);
    await setup(0,7,1);await p.evaluate(()=>{b.members[0].hp=77;battleMenu()});
    const zero=await play('zero');assert.equal(zero.hp[0],91);assert.equal(zero.armor[0],0);
    await setup(2);await p.evaluate(()=>{b.foes[0].shield=1;b.members[0].bp=0;battleMenu()});
    const mastery=await play('a');assert.equal(mastery.bp[0],2);
    await play('guard');await play('guard');
    await play('guard');await play('guard');assert.equal((await play('guard')).phase,1);
    await key('r');await shot('cdc');await key('r');
    await p.evaluate(()=>{shiftFault(chosen());battleMenu()});await key('r');await shot('decode');await key('Escape');
    // Capture the new circuit motifs in the 3D stage before the impact flare.
    await setup(1);
    for(const tech of ['assertion','centroid','route','zero','fsm','proof']){
      await p.evaluate(tech=>{
        opts.motion=true;
        b.active=b.members.findIndex(m=>specialists[m.id].moves.some(skill=>skill.tech===tech));
        const spec=specialists[currentUnit().id],move=spec.moves.find(skill=>skill.tech===tech);
        const kind=['backend','verify','rtl'].includes(move.field)?'digital':'analog';
        const clip=HD.choreography(kind,1);
        clip.tech=tech;clip.targets=['enemy'];b.arrival=now-5;
        b.anim={clip,update:()=>clip.contact-.145};
        battleMenu(commandOrder(currentUnit().id).indexOf(tech))
      },tech);
      await shot(tech);
      assert.equal(await p.evaluate(()=>stage3D.stats().combat.tech),tech);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS |',checks,'field interactions, report controls, six techniques, specialty refund and fault cycles')
  }finally{if(errors.length)console.error(errors);await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
