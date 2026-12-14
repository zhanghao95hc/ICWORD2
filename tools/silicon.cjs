// Focused visual and migration checks. check.cjs separately exercises a clean
// playthrough without injecting any state.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const out='output/playwright/silicon/';
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:1440,height:810}});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))});
    await p.addInitScript(()=>{
      const proto=OscillatorNode.prototype,start=proto.start;
      window.calls=[];
      proto.start=function(t){
        if(this.frequency.value===1000||this.frequency.value===3000)window.calls.push([this.frequency.value,t]);
        return start.call(this,t)
      }
    });
    const key=k=>p.keyboard.press(k),click=id=>p.locator('[data-id="'+id+'"]').click();
    const shot=async id=>{
      await p.waitForFunction(()=>stage3D.stats().map===land&&!covering);
      await p.evaluate(async()=>{await Promise.all($('transition').getAnimations({subtree:true}).map(anim=>anim.finished.catch(()=>{})))});
      await p.waitForTimeout(370);
      const bad=await p.evaluate(()=>{
        const g=document.querySelector('#game').getBoundingClientRect();
        return [...document.querySelectorAll('.panel,.panel button,.panel .feedback')].filter(el=>{
          const r=el.getBoundingClientRect();
          return r.y<g.top-1||r.x<g.left-1||r.right>g.right+1||r.bottom>g.bottom+1||el.scrollWidth>el.clientWidth+3
        }).map(el=>el.className+' '+el.textContent.slice(0,22))
      });
      await p.screenshot({path:out+id+'.jpg',quality:94});
      assert.deepEqual(bad,[],id);assert.deepEqual(errors,[],id);console.log(id);
    };
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await p.locator('[data-mode=title]').waitFor();
    await key('m');await key('m');
    await p.evaluate(()=>{s=fresh();toMap(true);receiver()});
    for(const [id,hz] of [['ship',3000],['tower',1000]]){
      await p.evaluate(()=>window.calls=[]);await click(id);
      const notes=await p.evaluate(()=>window.calls);
      assert.deepEqual(notes.filter(n=>n[0]===hz).map(n=>Math.round((n[1]-notes[0][1])*1000)),[0,240,480,880])
    }
    await click('subtract');await shot('difference');await key('Escape');
    assert.equal(await p.evaluate(()=>s.stage),0);
    const view=async(id,map,stage,x,z,pump=4,more={})=>{
      await p.evaluate(([map,stage,x,z,pump,more])=>{
        s={...fresh(),...HD.screen(x,z),map,stage,pump,relay:stage>=6?[2,0,1]:[],...more};
        toMap(true)
      },[map,stage,x,z,pump,more]);await shot(id)
    };
    await view('quay','quay',0,-.6,3.35,0);
    await key('Tab');await click('netlist');await shot('circuit');await click('chart');await key('Tab');
    await key('j');await click('acceptance');await click('req1');await shot('inspection');await key('Escape');await key('Escape');
    await key('j');await click('acceptance');await click('locate');
    assert.equal(await p.evaluate(()=>target?.id),'captain');
    await view('pads','quay',1,.27,9.02,0);
    await view('clock','clock',1,0,-1.02,0);
    await view('customs','customs',1,.21,.12,0);
    await view('low','vault',2,-.6,1.6,1);
    await p.evaluate(()=>bank(2,'',100));await shot('supply');await key('Escape');
    await view('stable','vault',2,-.6,1.6,3);
    await view('lift','vault',2,7.8,7.49,4,{reserve:'shore'});
    await view('lab','lab',3,1.1,2.69);
    await view('dac','lab',5,3.85,.95);
    await view('pass','pass',5,-1.53,5.13);
    await view('raised','pass',5,11.14,4.1);
    assert.equal(await p.evaluate(()=>HD.walkable('pass',13.8,3.73)),false);
    await p.evaluate(()=>save('manual'));
    await view('bridge','pass',6,12.8,3.73);
    await p.evaluate(()=>save());
    assert.ok(await p.evaluate(()=>HD.clear('pass',10.7,3.73,17.2,3.73)));
    await view('landing','pass',7,16.01,4.07);
    await key('j');await click('acceptance');await click('req1');await click('locate');
    assert.equal(await p.evaluate(()=>target?.id),'lab');
    await p.evaluate(()=>resume('manual'));await shot('closed-again');
    assert.equal(await p.evaluate(()=>HD.walkable('pass',13.8,3.73)),false);
    await p.evaluate(()=>resume('auto'));
    assert.ok(await p.evaluate(()=>Math.abs(HD.X(s.x)-12.8)<.01&&HD.walkable('pass',13.8,3.73)));
    await p.locator('#toast.on').waitFor({state:'detached'});
    await view('tower','spire',7,1.23,-5.27);
    await view('summit','spire',8,0,-11.96);
    await p.evaluate(()=>{save();resume('auto');interact('core')});
    assert.equal(await p.evaluate(()=>mode),'retest');
    await click('case1');await click('run');await shot('only-cap');
    assert.ok(await p.locator('[data-id=answer]').isDisabled());
    await click('case2');await click('run');await shot('live');await click('answer');
    assert.ok(await p.evaluate(()=>saved().checked));
    await p.evaluate(()=>{conversation=null;resume('auto');interact('core')});
    assert.equal(await p.evaluate(()=>mode),'choice');
    await key('Escape');await shot('accepted');
    await p.evaluate(()=>{const old=saved();delete old.checked;put('auto',old);resume('auto');interact('core')});
    assert.equal(await p.evaluate(()=>mode),'choice');
    await p.evaluate(()=>{const old={...fresh(),map:'lab',stage:3,...HD.screen(1.2,1.94)};delete old.checked;put('auto',old);resume('auto')});
    assert.ok(await p.evaluate(()=>!s.checked&&HD.walkable('lab',HD.X(s.x),HD.Z(s.y))));
    for(const i of [0,3,1,2]){
      await p.evaluate(i=>{s={...fresh(),stage:[1,6,7,2][i]};fight(i)},i);
      await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));
      await shot('battle-'+i)
    }
    assert.deepEqual(errors,[]);console.log('PASS | instruments, bell pitch and cadence, old and pending saves, 7 maps and 4 arenas')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
