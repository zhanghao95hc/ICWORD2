// A full playthrough using only visible controls, in a clean Chrome profile. No save injection or test-only game APIs.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
const direct=process.argv.includes('--direct');
const out=direct?'output/playwright/direct/':'output/playwright/';fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-timer-throttling']});
  const page=await browser.newPage({viewport:{width:1440,height:810}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  page.setDefaultTimeout(25000);
  const mode=()=>page.locator('#game').getAttribute('data-mode');
  const wait=m=>page.locator('#game[data-mode="'+m+'"]').waitFor({state:'attached'});
  const key=k=>page.keyboard.press(k);
  const click=id=>page.locator('[data-id="'+id+'"]').click();
  const poi=async(id,to,txt)=>{
    await wait('map');
    const point=page.locator('[data-point="'+id+'"]');
    await point.waitFor({state:'attached'});
    if(await point.isVisible())await point.click();
    else {
      const name=await point.getAttribute('aria-label');
      await key('Tab');await wait('chart');
      await page.locator('.atlas button').filter({hasText:name}).first().click()
    }
    if(to)await wait(to);
    if(txt)await page.getByText(txt,{exact:false}).first().waitFor();
  };
  const shot=async name=>{
    await page.waitForTimeout(680);
    await page.screenshot({path:out+name+'.png'});
    console.log(name,await mode());
  };
  const dialog=async()=>{
    await wait('talk');
    for(let i=0;i<8&&await mode()==='talk';i++)await key('e');
    if(await mode()==='receiver'){
      await click('tower');await click('ship');await click('subtract');await click('tower');
      assert.match(await page.locator('.cadence').innerText(),/1 kHz/);
      await shot('difference');await click('record');await dialog()
    }
    if(await mode()==='retest'){
      if(!direct){
        await click('run');await shot('retest-old');
        assert.ok(await page.locator('[data-id=answer]').isDisabled());
        await click('case1');await click('run');await shot('retest-slow');
        assert.ok(await page.locator('[data-id=answer]').isDisabled());
        await key('Escape');await poi('core','retest')
      }
      await click('case2');await click('run');await shot('retest-live');await click('answer');await dialog()
    }
  };
  const seal=async()=>{
    await poi('seal');await page.locator('[data-point=seal]').waitFor({state:'detached'});
  };
  async function turn(id){
    if((id==='a'||id==='d')&&await page.locator('[data-id=attack]').count())await click('attack');
    if(id==='sync')await click('skills');
    if(id!=='guard')await click(id);
    const old=await page.locator('.turn').elementHandle();
    await click(id==='guard'?'guard':'confirm');
    await page.waitForFunction(el=>!el.isConnected,old,{timeout:13100});await old.dispose();
  }
  async function battle(lose=false){
    await wait('battle');
    if(lose){
      for(let j=0;j<12&&await mode()==='battle';j++)await turn('d');
      await wait('defeat');await shot('defeat');await click('retry');
    }
    for(let j=0;j<48&&await mode()==='battle';j++){
      const msg=await page.locator('.foeCard.previewFoe').innerText();
      if(await page.locator('.foeCard.living').count()>1&&await page.locator('.member.active .lit').count()){
        if(await page.locator('[data-id=link]').isEnabled()){
          await click('link');const combo=page.locator('.subMenu .skill:enabled').first();await turn(await combo.getAttribute('data-id'))
        }else{await click('skills');await turn('wave')}
        continue
      }
      await click('attack');
      if(msg.includes('破盾')){
        const points=await page.locator('.member.active .lit').count();for(let n=0;n<points;n++)await click('boost');
      }
      const counter=page.locator('.commands .effective:enabled').first();
      await turn(await counter.count()?await counter.getAttribute('data-id'):'a');
    }
    await wait('won');await click('continue');await dialog();
  }
  async function station(){
    await poi('vault',null,'潮音泵站Ⅰ');
    if(!direct){
      await shot('pump');
      await poi('bank',null,'请先检查左侧事故记录仪');
    }
    await poi('logbook','talk');await dialog();await poi('bank','experiment');
    if(!direct){
      await click('install');await page.locator('.feedback.red').waitFor();await shot('capacitor');
      await click('cap3');await click('install');await page.getByText('容量超出空间限制',{exact:false}).waitFor();
    }
    await click('cap2');await click('install');await dialog();await poi('ray','battle');await shot('ray');
    await battle();await poi('bus','choice');await click(direct?'signal':'shore');await dialog();
    await page.getByText('乘东边的检修梯',{exact:false}).waitFor();
  }
  try{
    const game=process.argv.slice(2).find(v=>!v.startsWith('--'))||'index.html';
    if(!game.startsWith('http'))await page.context().setOffline(true);
    await page.goto(game.startsWith('http')?game:pathToFileURL(path.resolve(game)).href);
    await wait('title');await shot('home');
    assert.ok(await page.locator('[data-id=load]').isDisabled());
    await key('f');await page.waitForFunction(()=>!!document.fullscreenElement);
    const bounds=await page.locator('#world').boundingBox();
    assert.ok(Math.abs(bounds.width/bounds.height-16/9)<0.002);
    await key('f');await page.waitForFunction(()=>!document.fullscreenElement);
    if(direct){
      await page.setViewportSize({width:1280,height:720});
      await key('ArrowDown');await key('Enter');await wait('settings');
      await key('ArrowDown');await key('ArrowDown');await key('ArrowRight');await key('Escape');
      await key('Enter');await dialog();await poi('captain','talk');await dialog();await poi('jelly','battle');await battle();await station();
      await poi('lab',null,'星轨工坊Ⅱ');await poi('qi','talk');await dialog();
      await poi('scope','experiment');await click('rate2');await click('write');await dialog();
      await poi('sar','experiment');for(const id of ['keep','drop','keep','drop'])await click(id);await dialog();
      await poi('pass',null,'鸣泉栈桥Ⅲ');
      for(const [i,id] of ['r2','r0','r1'].entries())await poi(id,null,i===2?'驱散栈桥':(i+1)+' / 3');
      await poi('bug','battle');await battle();
      await poi('spire',null,'天镜灯塔Ⅳ');await poi('core','talk');await dialog();await shot('base-boss');
      await battle();await wait('choice');await click('sail');await shot('base-finish');
      assert.deepEqual(errors,[]);console.log('PASS | base gear, no side content, motion off');return;
    }
    await key('m');await key('m');await click('settings');await wait('settings');
    await key('ArrowLeft');await key('Escape');await key('Enter');await shot('intro');await dialog();
    await wait('map');await page.waitForTimeout(2300);await shot('port');
    await page.keyboard.down('d');await page.waitForTimeout(250);await page.screenshot({path:out+'walk.png'});await page.keyboard.up('d');
    await poi('lab',null,'先帮辛岚');await poi('kid','talk');await dialog();
    await poi('captain','talk');await dialog();await shot('contact');
    await poi('jelly','battle');await shot('battle-1');await key('Escape');await wait('question');await click('yes');
    await poi('jelly','battle');await battle(true);
    await seal();await poi('merchant','shop');await click('probe');await click('tonic');await shot('shop');await key('Escape');await station();
    await poi('lab',null,'星轨工坊Ⅱ');await shot('lab');
    await poi('qi','talk');await dialog();
    await key('j');await wait('journal');await click('save');await click('manual');await shot('journal');await key('Escape');
    await page.reload();await wait('title');await key('Enter');await wait('loadMenu');await click('manual');await wait('map');
    await poi('scope','experiment');await click('write');await shot('sampling');
    for(let j of [1,3]){await click('rate'+j);await click('write');assert.ok(await page.locator('.feedback.red').count())}
    await click('rate2');await click('write');await dialog();
    await poi('sar','experiment');await click('drop');await click('keep');await shot('sar');
    for(const id of ['drop','keep','drop'])await click(id);
    await dialog();await seal();await poi('pass',null,'鸣泉栈桥Ⅲ');await shot('bridge');
    await poi('r0',null,'相位未对齐');await poi('owl','talk');await dialog();await seal();
    for(const [i,id] of ['r2','r0','r1'].entries())await poi(id,null,i===2?'驱散栈桥':(i+1)+' / 3');
    await poi('bug','battle');await shot('battle-2');await turn('d');await turn('d');await turn('d');await turn('sync');await battle();
    await poi('lab',null,'星轨工坊Ⅱ');await poi('quay',null,'潮汐港Ⅰ');await poi('kid','talk');await dialog();
    await key('j');await page.getByText('已完成 · 初始增幅 +1').waitFor();await key('Escape');
    await poi('lab',null,'星轨工坊Ⅱ');await poi('pass',null,'鸣泉栈桥Ⅲ');await poi('spire',null,'天镜灯塔Ⅳ');
    await shot('tower');await seal();await poi('layout','layout');await click('apply');
    await page.locator('.feedback.red').waitFor();await click('cell1');await click('cell4');await shot('layout');
    await click('cell2');await click('cell7');await click('apply');await dialog();
    await poi('core','talk');await dialog();await shot('dragon');
    await turn('a');await turn('a');await turn('guard');await battle();await wait('choice');await click('open');await shot('final-open');
    await click('replay');await poi('core','choice');await click('sail');await shot('final-sail');
    await click('title');await key('Enter');await click('auto');await wait('map');await poi('core','choice');await key('Escape');
    await page.setViewportSize({width:1152,height:864});await shot('narrow');await key('j');await click('load');await click('manual');await wait('map');
    await page.getByText('在工坊左边的示波器',{exact:false}).waitFor();
    assert.deepEqual(errors,[]);console.log('PASS | all routes, puzzle errors, side quest, defeat, retreat, retry, store, both save slots, both endings.');
  }catch(err){
    console.log(errors,await mode(),await page.locator('#ui').innerText());await page.screenshot({path:out+'failure.png'});throw err;
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
