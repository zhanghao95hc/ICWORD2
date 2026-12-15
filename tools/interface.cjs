// Focused UI regression. Story progression and combat mechanics are covered by check.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const url=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/interface/'+(url.startsWith('file:')?'':'web/');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({viewport:{width:1600,height:900},offline:url.startsWith('file:')});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,300))});
    const key=k=>p.keyboard.press(k),control=id=>p.locator('[data-id="'+id+'"]');
    const selected=async id=>assert.ok(await control(id).evaluate(el=>el.classList.contains('sel')),id);
    const check=async(name,save=true)=>{
      await p.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())));
      });
      if(save)await p.waitForTimeout(320);
      const issues=await p.evaluate(()=>{
        const bounds=document.querySelector('#game').getBoundingClientRect(),bad=[];
        for(const node of document.querySelectorAll('.panel,.panel button,.title nav,.mapHeader,.mapControls,.leaders,.textbox,.member,.foeCard,.skill,.skill span,.battlePanel,.forecastLine,.forecastBar,.battleTabs,.commands,.journal article,.pouch,.gear,.epilogue .row')){
          const r=node.getBoundingClientRect();
          if(r.width&&((r.left<bounds.left-1||r.right>bounds.right+1||r.bottom>bounds.bottom+1||r.top<bounds.top-1)
            ||node.scrollWidth>node.clientWidth+2||node.scrollHeight>node.clientHeight+2))bad.push([node.className,node.innerText.slice(0,24),node.scrollWidth-node.clientWidth,node.scrollHeight-node.clientHeight]);
        }
        const hits=(a,b)=>{
          const one=document.querySelector(a)?.getBoundingClientRect(),two=document.querySelector(b)?.getBoundingClientRect();
          if(one&&two&&one.left<two.right&&one.right>two.left&&one.top<two.bottom&&one.bottom>two.top)bad.push([a,b]);
        };
        hits('.mapHeader','.mapControls');hits('.battlePanel','.commands');hits('.battlePanel','.forecastBar');hits('.battleTabs','.forecastLine');hits('.line','.next');
        return bad
      });
      if(save||issues.length)await p.screenshot({path:dir+name+'.jpg',quality:95});
      assert.deepEqual(issues,[],name);
    };
    await p.goto(url);
    await p.locator('[data-mode=title]').waitFor();
    await p.waitForTimeout(850);
    await check('title');
    await key('ArrowDown');await selected('settings');await key('Enter');
    const start=await p.evaluate(()=>opts.music);
    await key('ArrowLeft');assert.equal(await p.evaluate(()=>opts.music),start-10);
    await key('ArrowRight');assert.equal(await p.evaluate(()=>opts.music),start);
    await check('settings');await key('Escape');
    await control('new').click();
    await p.locator('.line').waitFor();
    await check('talk');
    const first=await p.locator('.textbox').evaluate(el=>el.style.getPropertyValue('--progress'));
    await key('Enter');
    const next=await p.locator('.textbox').evaluate(el=>el.style.getPropertyValue('--progress'));
    assert.ok(parseFloat(next)>parseFloat(first));
    await p.evaluate(()=>{conversation=null;opts.motion=false;s={...fresh(),stage:6,pump:4,...HD.screen(1,2.5)};toMap(true)});
    await p.waitForFunction(()=>stage3D.stats().people?.['party-qi']?.visible);
    await check('team');
    await control('lead1').click();assert.equal(await p.evaluate(()=>s.leader),'captain');
    await key('3');assert.equal(await control('lead2').getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('.leaders [aria-pressed=true]').count(),1);
    await key('Tab');assert.match(await p.locator('.atlas footer').innerText(),/祁砚/);
    const route=await p.locator('#walkline').getAttribute('points');
    await key('ArrowDown');
    assert.equal(await p.locator('.destination').getAttribute('data-pin'),'1');
    assert.notEqual(await p.locator('#walkline').getAttribute('points'),route);
    await check('chart');await key('Escape');await key('j');
    assert.equal(await p.locator('.traveler img').count(),3);
    await check('journal');
    await control('crew').click();await check('crew');
    await key('Escape');await control('save').click();await check('slot-picker');await control('manual').click();await control('load').click();await check('save');
    await p.setViewportSize({width:1280,height:720});
    for(let stage=0;stage<=8;stage++){
      await p.evaluate(n=>{s={...fresh(),stage:n,upgrade:true,seals:['a','b','c','d'],side:3,coins:166};toMap();journal()},stage);
      await check('journal-'+stage,stage===0);
    }
    await p.evaluate(()=>{s={...fresh(),stage:7,side:3,reserve:'shore'};fight(2)});
    await p.locator('.foeCard').first().waitFor();
    await p.waitForTimeout(600);
    await check('battle');
    await control('attack').click();await control('a').click();await key('e');await check('aim');
    await key('Escape');await key('Escape');const lock=await p.evaluate(()=>b.target);
    const scope=async(id,value)=>{
      await control(id).hover();
      assert.equal(await p.locator('#ui').getAttribute('data-scope'),value,id);
      assert.equal(await p.evaluate(()=>b.target),lock);
    };
    await control('skills').click();await scope('wave','all');await key('Escape');
    await control('attack').click();await scope('a','');await key('Escape');
    await control('link').click();await scope('chop','all');await check('link');
    await scope('interleave','');await key('Escape');
    await key('2');await control('skills').click();await scope('supply','party');await check('supply');
    await p.evaluate(()=>{b.members[2].hp-=31;battleMenu()});
    await key('Escape');await control('items').click();await control('heal').click();await scope('care2','care2');
    assert.equal(await control('unit2').getAttribute('data-gain'),'+31');
    await check('heal');
    await key('Escape');await key('Escape');await key('3');
    assert.equal(await p.locator('.member[data-gain]').count(),0);
    await check('timing');
    await p.setViewportSize({width:1152,height:864});
    await p.evaluate(()=>{s={...fresh(),stage:2};fight(3)});
    await check('duo');
    await p.evaluate(()=>{s={...fresh(),stage:8,side:3,reserve:'shore'};ending(true)});
    await check('ending');
    assert.deepEqual(errors,[]);
    console.log('PASS | UI bounds, controls, leader and route sync, stages 0–8, target previews and retained lock');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
