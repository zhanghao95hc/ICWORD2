const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const web=process.argv[2],url=web||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const out='output/playwright/banks/';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 const p=await browser.newPage({viewport:web?{width:1152,height:864}:{width:1440,height:810},offline:!web});
 const issues=[],asked=new Set();
 p.on('pageerror',e=>{console.error(e.stack.slice(0,560));issues.push(e.message)});
 p.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,180))});
 p.setDefaultTimeout(10500);
 let left;
 const key=k=>p.keyboard.press(k),wait=m=>p.locator('[data-mode="'+m+'"]').waitFor({state:'attached'});
 const act=async id=>p.locator('button[data-id="'+id+'"]:enabled').first().dispatchEvent('click');
 const play=async list=>{for(const id of list.split(' '))await act(id)};
 const state=()=>p.evaluate(()=>s.receiver.twin);
 const shot=async (id,all=false)=>{
   if(!left&&!all)return;
   await p.waitForFunction(()=>!covering&&land===presented);
   await p.waitForTimeout(400);
   if(!web)await p.screenshot({path:out+id+'.jpg',quality:93});
   const invalid=await p.evaluate(()=>{
     const frame=$('game').getBoundingClientRect();
     return [...ui.querySelectorAll('.saveRow,.savePlace,.receiptArt,.sealLetter,.isle,.isle button,.isle p,.shoreHud,.textbox,.answerNote,.logBook,.logBook nav button,.instrumentPlate,.ledgerRibbon,.atlas')].filter(o=>{
       if(!o.getClientRects().length)return false;
       const r=o.getBoundingClientRect();
       return r.top<frame.top-1||r.bottom>frame.bottom+1||r.left<frame.left-1||r.right>frame.right+1||o.scrollWidth>o.clientWidth+2
     }).map(o=>o.className+':'+o.innerText.slice(0,25))
   });
   assert.deepEqual(invalid,[],id+' overflow '+invalid);assert.deepEqual(issues,[])
 };
 const talk=async()=>{
   await wait('talk');
   for(let k=0;k<15;k++){
     const [m,id]=await p.evaluate(()=>[mode,conversation?.topic]);
     if(m!=='talk')return;
     if(id&&left&&!asked.has(id)){
       const before=await state();await key('q');assert.equal(await p.locator('.answerNote').count(),1);
       if(['corner','busy','ports','offset'].includes(id))await shot('ask-'+id);
       await key('Escape');assert.deepEqual(await state(),before);asked.add(id)
     }
     await key('e')
   }
   throw Error('Dialogue did not finish')
 };
 // Advance only the walk. Each destination is the actual site on the current map.
 const go=async(id,expected='talk')=>{
   const r=await p.evaluate(id=>{
     const point=sites.find(q=>q.id===id);
     if(!point||mode!=='map')return [mode,s.map,goal().obj,'missing '+id];
     journeyTo(point);
     for(let i=0;i<2400&&target&&mode==='map';i++)move(1/60);
     return [mode,s.map,goal().obj,target?.id]
   },id);
   console.log(id,...r);assert.equal(r[0],expected);assert(!r[3]);assert.deepEqual(issues,[])
 };
 const resume=async slot=>{await key('j');await play('quit load '+slot);await wait('map')};
 async function bay(){
   await go('probe');await talk();await act('pin2');await shot('probe');
   await play('pin0 undo pin0 pin1 pin2 pin3 pin4');await shot('wired');await act('wire');
   await go('power');await talk();await play('power0 power1 power1 power0 power0');await shot('power');
   await act('power1');await talk();
   await key('r');await play('lens1 compare');await shot('lens');await key('Escape');
   await go('band');await talk();await play('keepBand filter2 keepBand filter1');await shot('filter');
   await act('keepBand');await talk();
   await key('j');const slot=left?'manual':'manual2';await act('save');await shot('saving');await act(slot);await key('Escape');await wait('map');
   const before=await state();await go('settle');await talk();await play('measure measure measure');await shot('slow');await key('Escape');
   await resume(slot);assert.deepEqual(await state(),before);
   await go('settle');await talk();await play('window2 measure window1 measure measure');await shot('window');await act('measure');await talk();
   await go('match');await talk();await play('bias delay climate climate tick tick tick delay bias swapMeter');
   await shot('match');await act('bias');await talk();await key('g');await shot('book');await act('details');await shot('analog');await key('Escape');await key('Escape');
   await wait('map');
 }
 async function lane(){
   for(const [i,id] of ['idle','collect','hold','release'].entries()){
     await go(id);await talk();
     const answer=[1,0,2,1][i];await act('move'+(answer?0:1));if(i===2)await shot('hold');
     await act('move'+answer);if(i===2||i===3)await talk()
   }
   await go('bench');await talk();
   if(left)await play('replace replace');
   await play('takeBoth take07 advance take07 take08');await shot('lost');await key('Escape');
   const middle=await state();await resume('auto');assert.deepEqual(await state(),middle);
   await go('bench');await talk();await play('take08 advance');await shot('busy');
   await play('take07 advance');await talk();await key('g');await act('details');await shot('digital');
   const done=await state();await play('recheck case2');await key('Escape');await key('Escape');await key('Escape');await wait('map');
   assert.deepEqual(await state(),done)
 }
 try{
   await p.goto(url);await wait('title');
   for(left of [true,false]){
     await p.evaluate(left=>{
       Object.assign(opts,{mute:true,quality:left,dof:left,motion:left});
       s={...fresh(),map:'model',...HD.screen(0,12.2),stage:8,relay:[2,0,1],reserve:left?'shore':'signal',side:3,checked:true,pump:4,trim:true};
       s.receiver={...islandState(left?'open':'sail'),chapter:2,intro:true,lit:true,signed:true,beacon:true,runs:[0,1,2],scheme:2,plan:[0,1,2,3,4],
         evidence:charter.map(v=>v[0]),first:left?'analog':'digital',note:left?'06:42　祁砚　／　我给「等待确认」接了一盏灯。刚才只递了一块铜牌，那盏灯却闪了两回。先别扔昨晚的票。':'06:42　辛岚　／　小灯已经单独接上电了。钟走了三格，量钟声的指针还在晃。先别让祁砚开门。',branch:left?'shore':'ship'};
       save();resume('auto')
     },left);
     await go('handoff','island');await shot('entry');await act('depart');await talk();await wait('map');
     await shot(left?'arrive':'arrive-right',true);
     if(left){
       await key('Tab');await shot('map');await key('g');await key('g');await key('Escape');
       await go('joint','island');await act('leave');await go('match','map');
       await go('ferry','map');await go('handoff','island');await act('bay');await wait('map')
     }
     await (left?bay:lane)();await go('cross');await talk();await (left?lane:bay)();
     await go('joint');await talk();await play('line1 line2 line2 line1');await shot('sign');await key('Escape');
     await resume('auto');await go('joint','island');await play('line2 line1 verify');await shot('joint');
     await act('sealBoth');await talk();await shot(left?'end':'end-right',true);
     const final=await state();
     assert.equal(Object.keys(final.done).length,10);assert.equal(final.done.bench.model,left?'measured':'mock');
     assert.equal(final.signed,true);assert.deepEqual(final.delivery.runs.map(r=>r.got),['07','08','08','07']);
     assert.equal(final.done.match.offsets.length,5);assert.equal(final.done.settle.runs.length,3);
     await play('title load auto');await wait('map');assert.deepEqual(await state(),final);
     await key('j');await act('echoes');await shot('memories');await key('Escape');await key('Escape');await key('r');await play('lens0 compare');await shot('overlay');await play('lens1 compare lens2');await shot('frozen');await play('freeze freeze freeze freeze');await key('Escape');assert.deepEqual(await state(),final);
     await go('cross','map');await go('joint','island');await act('stay');await go('ferry','map');
     await key('j');await act('quit')
   }
   const missing=await p.evaluate(ids=>Object.keys(bankAsides).filter(k=>!ids.includes(k)),[...asked]);
   assert.deepEqual(missing,[]);assert.deepEqual(issues,[]);
   console.log('PASS | both orders, instrument errors, save/load, signed records, questions and map return')
 }catch(e){
   console.error(await p.evaluate(()=>[mode,s.map,ui.innerText.slice(0,300)]));await p.screenshot({path:out+'failure.jpg'});throw e
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
