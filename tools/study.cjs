// In a disposable profile, exercise the training UI, save migration and live command deck.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const game=process.argv[2]||require('node:url').pathToFileURL(require('node:path').resolve('release/硅海回声.html')).href;
const dir='output/playwright/study/'+(game.startsWith('file:')?'':'web/');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1280,height:720},offline:game.startsWith('file:')});
  const errors=[];
  p.setDefaultTimeout(10000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,260))});
  const byId=id=>p.locator('[data-id="'+id+'"]'),click=id=>byId(id).click(),key=k=>p.keyboard.press(k);
  const wait=m=>p.locator('[data-mode='+m+']').waitFor();
  const shot=async name=>{
    await p.waitForTimeout(340);
    await p.screenshot({path:dir+name+'.jpg',quality:95});
    const issues=await p.evaluate(()=>{
      const bad=[];
      for(const el of document.querySelectorAll('.panel,.course,.counterRow,.skill,.roster article,.crewPanel button,.studyWho')){
        if(el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2||el.offsetHeight>900)bad.push([el.className,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,el.offsetHeight])
      }
      return bad
    });
    assert.deepEqual(issues,[],name)
  };
  const slots=()=>p.evaluate(()=>[read('auto'),read('manual')]);
  try{
    await p.goto(game);await wait('title');
    await p.evaluate(()=>{opts.motion=false;s={...fresh(),stage:6,pump:4};delete s.study;save();resume('auto')});
    assert.deepEqual(await p.evaluate(()=>s.study),{});
    await key('j');await click('crew');await shot('early');
    for(const id of ['lu','captain','qi'])assert.equal(await byId('learn-'+id).isDisabled(),true);
    await p.evaluate(()=>{s.stage=7;s.study={lu:'centroid'};s.trialCourses=true;save();resume('auto');crewPanel()});
    assert.deepEqual(await p.evaluate(()=>s.study),{});
    await click('learn-lu');await shot('catalogue');
    assert.equal(await byId('study-centroid').isDisabled(),true);
    assert.equal(await byId('study-zero').count(),0);
    assert.equal(await byId('study-sar').count(),0);
    await click('study-pump');await shot('confirm');await click('no');
    assert.deepEqual(await p.evaluate(()=>s.study),{});
    await click('study-pump');await click('yes');
    await click('learn-lu');assert.equal(await p.locator('.course:enabled').count(),0);await key('Escape');
    await p.evaluate(()=>layoutGame());
    for(const key of ['cell1','cell4','cell2','cell7','apply'])await click(key);
    await wait('talk');await key('e');await key('e');await wait('map');
    assert.equal((await slots())[0].trim,true);
    await key('j');await click('crew');
    await click('learn-captain');await shot('choices');
    assert.equal(await byId('study-pump').count(),0);
    await click('study-centroid');await click('yes');
    await click('learn-qi');await click('study-sar');await click('yes');await shot('studied');
    const enrolled={lu:'pump',captain:'centroid',qi:'sar'};
    assert.deepEqual((await slots())[0].study,enrolled);
    await key('Escape');await click('save');await click('manual');await key('Escape');
    await p.reload();await wait('title');await click('load');await click('manual');await wait('map');
    assert.deepEqual(await p.evaluate(()=>s.study),enrolled);
    await p.evaluate(()=>{opts.motion=false;fight(2);b.members[1].hp=70;b.foes[0].shield=1;b.members[0].bp=0;battleMenu()});
    await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));
    await click('attack');assert.equal(await p.locator('.skill.elective').count(),1);
    await byId('pump').hover();await shot('elective');
    assert.equal(await byId('unit1').getAttribute('data-gain'),'+8');
    await click('pump');await click('confirm');await p.waitForFunction(()=>!locked);
    // One normal recharge, no specialist bonus for the borrowed technique.
    assert.deepEqual(await p.evaluate(()=>[b.members[0].bp,b.members[1].hp,b.foes[0].shield]),[1,78,0]);
    await key('3');await key('q');await click('attack');await click('sar');await click('confirm');await p.waitForFunction(()=>!locked);
    assert.equal(await p.evaluate(()=>chosen().mark),'qi');
    await p.evaluate(()=>{shiftFault(b.foes[0]);shiftFault(b.foes[0]);b.target=0;b.foes[0].stun=false;b.foes[0].shield=3;battleMenu()});
    await key('r');await shot('report');await click('use1');
    assert.ok(await byId('centroid').evaluate(node=>node.classList.contains('sel')));
    await shot('layout');await click('centroid');await click('confirm');await p.waitForFunction(()=>!locked);
    await p.evaluate(()=>title());await wait('title');
    const before=await slots();
    await click('drills');await click('trial');await shot('trial');
    await key('ArrowDown');await key('ArrowRight');await key('Enter');
    assert.ok(await byId('study-fsm').evaluate(node=>node.classList.contains('sel')&&node.classList.contains('learned')));
    await key('Enter');assert.deepEqual(await p.evaluate(()=>drillStudy),{});
    await click('study-fsm');await click('study-assertion');
    await click('trial-captain');await click('study-route');
    await click('back');await click('drill2');
    assert.deepEqual(await p.evaluate(()=>s.study),{lu:'assertion',captain:'route'});
    await key('Escape');await click('yes');await click('quit');await click('drills');
    assert.deepEqual(await p.evaluate(()=>drillStudy),{});
    assert.deepEqual(await slots(),before);
    await p.evaluate(()=>{s={...fresh(),stage:7,study:{captain:'zero'}};fight(2);faultReport()});
    await shot('mixed');assert.equal(await byId('use1').locator('.counterList span').count(),7);
    assert.match(await byId('use1').innerText(),/储能回灌/);
    await key('Escape');
    const count=await p.evaluate(async()=>{
      const ids=['lu','captain','qi'];
      s={...fresh(),stage:1,study:{lu:'pump'}};
      fight(0);
      await strike(specialists.captain.moves[0]);
      if(locked||b.turn!==1||elective('lu'))throw Error('Early cross-class action');
      if(Object.keys(validStudy({...fresh(),stage:7,study:{lu:'bridge',captain:['sar','fsm'],qi:'madeup'}})).length)throw Error('Invalid course loaded');
      s={...fresh(),stage:7,trim:true};fight(2);
      let count=0;
      for(const [j,id] of ids.entries())for(const course of coursesFor(id)){
        s.study={[id]:course.skill.tech};b.active=j;preselectTechnique(course.skill.tech);
        if(document.querySelectorAll('.elective').length!==1||!canUseSkill(id,course.skill))throw Error('Missing elective');
        for(const el of document.querySelectorAll('.skill,.skill small,.skill b')){
          if(el.clientWidth && (el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2))throw Error('Overflow '+el.textContent);
        }
        for(const alt of coursesFor(id))if(alt!==course&&canUseSkill(id,alt.skill))throw Error('Second elective available');
        count++
      }
      return count
    });
    assert.equal(count,16);assert.deepEqual(errors,[]);
    console.log('PASS | old save, stage gate, 16 eligible course choices, confirm, lock, reload, cast, no mastery, mark ownership, report, rehearsal isolation');
  }catch(err){console.error(errors);await p.screenshot({path:dir+'failure.jpg'});throw err}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
