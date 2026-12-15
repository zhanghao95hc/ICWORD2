// Branch coverage beginning at the old save boundary, in an isolated profile.
// Only travel time is accelerated. Walk the real navigation meshes, trigger
// every interaction through field movement and use the rendered DOM controls.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),fs=require('node:fs'),path=require('node:path');
const root='output/playwright/receiver/';
fs.mkdirSync(root,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 const p=await browser.newPage({viewport:{width:1440,height:810},offline:!process.argv[2]});
 const issues=[];
 if(process.argv[2])await p.setViewportSize({width:1152,height:864});
 p.setDefaultTimeout(10000);
 p.on('pageerror',e=>{issues.push(e.message);console.error(e.stack)});
 p.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,300));issues.push(m.text().slice(0,300))}});
 const key=k=>p.keyboard.press(k);
 const wait=m=>p.locator('#game[data-mode="'+m+'"]').waitFor({state:'attached'});
 const act=async id=>{
   await p.locator('button[data-id="'+id+'"]:enabled').first().dispatchEvent('click');
 };
 const state=()=>p.evaluate(()=>s.receiver);
 let open=true;
 const shot=async id=>{
   if(process.argv[2])return;
   if(!open&&!['letter-ship','low','sail'].includes(id))return;
   await p.waitForFunction(()=>!covering&&presented===land);
   await p.waitForTimeout(770);
   await p.screenshot({path:root+id+'.jpg',quality:94});
   const overflow=await p.evaluate(()=>{
     const frame=$('game').getBoundingClientRect();
     return Array.from(ui.querySelectorAll('.isle, .logPanel, .isle button, .diePlan span, .epilogue button, .lampCard, .panel.atlas, .textbox .line')).filter(o=>{
       const r=o.getBoundingClientRect();
       return r.bottom>frame.bottom+1||r.right>frame.right+1||r.top<frame.top-1||o.clientWidth+2<o.scrollWidth
     }).map(o=>o.className+': '+o.innerText.slice(0,20))
   });
   assert.equal(await p.evaluate(()=>Array.from(document.querySelectorAll('.diePlan span')).every(node=>{
     const die=node.parentElement.getBoundingClientRect(),box=node.getBoundingClientRect();
     return box.top>die.top&&box.bottom<die.bottom&&box.left>die.left&&box.right<die.right
   })),true);
   assert.deepEqual(overflow,[],id+' overflow '+overflow)
 };
 const talk=async special=>{
   await wait('talk');
   for(let i=0;i<12&&await p.evaluate(()=>mode==='talk');i++){
     if(special&&await p.evaluate(()=>conversation?.speaker==='navigator')){await shot(special);special=''}
     await key('e')
   }
 };
 const go=async(id,expect='map')=>{
   const result=await p.evaluate(id=>{
     const p=sites.find(q=>q.id===id);
     if(!p||mode!=='map')return [id,mode,s.map,sites.map(j=>j.id)];
     if(!HD.walkable(s.map,HD.X(p.x),HD.Z(p.y)))return ['blocked',id];
     journeyTo(p);
     for(let i=0;i<1800&&target&&mode==='map';i++)move(1/60);
     return [mode,s.map,target?.id,goal().obj]
   },id);
   console.log(id,...result);assert.equal(result[0],expect,id+' '+JSON.stringify(result));assert(!result[2]);
   assert.deepEqual(issues,[])
 };
 const resume=async slot=>{await key('j');await act('quit');await act('load');await act(slot);await wait('map')};
 try{
   await p.goto(process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href);await wait('title');
   const audit=await p.evaluate(()=>{
     const prior=s,failures=[];let checked=0;
     try{
       for(let bits=0;bits<8;bits++){
         const result=testInterface(bits).filter(v=>v[2]!==v[3]).map(v=>v[0]);
         const expected=['R2','R3','R5'].filter((_,i)=>!(bits&(1<<i)));
         if(String(result)!==String(expected))failures.push(['interface',bits,result])
       }
       const a=stormRun(0),b=stormRun(1),c=stormRun(2);
       if(a[1].margin!==-4||b[1].command!=='退潮'||c[1].light!=='待确认'||c[1].drop!==80||
         c.filter(f=>f.command!=='无').map(f=>f.n).join()!=='5')failures.push('storm');
       for(let mask=0;mask<32;mask++){
         const r={...islandState('open'),intro:true,lit:true,evidence:charter.filter((_,i)=>mask&(1<<i)).map(v=>v[0])};
         for(const map of Object.keys(HD.maps)){
           s={...fresh(),map,receiver:r,stage:8,checked:true,pump:4,relay:[2,0,1]};
           const list=points(),id=goal().obj;
           if(!list.some(t=>t.id===id))failures.push(['missing',mask,map,id]);
           for(const t of list)if(!HD.walkable(map,HD.X(t.x),HD.Z(t.y)))failures.push(['blocked',mask,map,t.id]);
           checked++
         }
       }
       return {checked,failures}
     }finally{s=prior;HD.setBridge(s.stage>=6)}
   });
   assert.deepEqual(audit.failures,[]);console.log('Map and evidence states checked',audit.checked);
   for(open of [true,false]){
     await p.evaluate(flag=>{
       Object.assign(opts,{mute:true,quality:flag,dof:flag,motion:flag});
       s={...fresh(),...HD.screen(0,-12),map:'spire',stage:8,side:3,pump:4,checked:true,trim:true,reserve:flag?'shore':'signal',relay:[2,0,1],seals:['lab'],turns:8};
       save();resume('auto')
     },open);
     await go('core','choice');await act(open?'open':'sail');await shot(open?'open':'sail');
     await act('continueIsland');await key('Escape');await wait('end');assert(!await state());
     await act('continueIsland');await act('yes');await talk('pilot');await shot(open?'hall':'low');
     await key('Tab');await shot('chart');await key('g');await shot('book');await key('g');await key('Escape');
     await go('sign','island');await act('back');
     if(open){
       await key('Tab');await p.locator('.atlas button').filter({hasText:'侧窗'}).click();await wait('island');
     }else await go('paper','island');
     await shot('shade');await key('Enter');await shot('paper');await act('a');assert.equal((await state()).lit,false);await act('b');await talk();
     await go('navigator','island');await act('hz3000');await act('hz1000');await shot('bells');await act('take');
     await go('customs');
     if(open){await go('ticket','talk');await talk();await act('phase');await act('delay');await shot('ticket');await act('stamp');await act('ack')}
     await go('street');await key('Tab');await shot('quayChart');await key('Escape');
     const visit=async(id,n)=>{await go(id,'talk');await talk();await act('pick'+(1-n));await act('pick'+n)};
     if(open)await visit('silence',1);await visit('cabinet',1);
     await key('j');await act('save');await act('manual');if(!open)await act('yes');await key('Escape');
     const checkpoint=await state();
     await go('vault');await visit('curve',0);await go('quay');
     if(open){
       await resume('manual');assert.deepEqual(checkpoint,await state());
       await go('vault');await visit('curve',0);await go('quay')
     }else await visit('silence',1);
     await go('customs');if(!open){await go('ticket','talk');await talk();await act('delay');await act('ack')}
     await go('hall');await go('sign','island');await shot('contract');
     assert.equal((await state()).evidence.length,5);
     await act('normal');
     if(open)await p.locator('[data-id=counter]').dragTo(p.locator('#clause'));else await key('Enter');
     await act('never');await act('valid');await talk();await shot('signed');
     await go('customs');await go('street');await go('status','island');await shot('lampOff');await act('next');await shot('lamp');await act('next');await act('next');await talk();
     await go('lab');await go('model');await shot('model');await go('design','island');await act('leave');
     for(const i of [0,1,2]){
       await go('rig'+i,'storm');
       await act('next');await shot('storm'+i);await act('previous');
       for(let n=0;n<6;n++)await act('next');
       await act('report'+(i+1)%3);assert.equal((await state()).runs.length,i);await act('report'+i);await talk()
     }
     await resume('auto');assert.equal((await state()).runs.length,3);await go('design','island');await shot('ledger');
     await act('use0');await act('use1');await act('use2');await act('run');await shot('bad');
     await act('bit1');assert.deepEqual(Object.keys((await state()).draft.rows),['R1','R2','R4','R5']);await shot('partial');await key('Escape');await key('Escape');await resume('auto');await go('design','island');await act('use2');assert.equal((await state()).draft.bits,2);for(const j of [0,2])await act('bit'+j);await act('run');await shot('protocol');await act('seal');
     await act('place2');assert.equal((await state()).plan.length,0);
     for(const j of [0,1,2])await act('place'+j);await shot('plan');await key('Escape');
     await resume('auto');await go('design','planning');await act('place3');await act('place4');await shot('branch');
     await act(open?'shore':'ship');await act('yes');await talk();await shot('lines');
     await go('handoff','island');await act(open?'analog':'digital');await act('yes');await talk();await shot(open?'letter':'letter-ship');
     await act('title');await act('load');await act('auto');await wait('map');
     const r=await state();
     assert.equal(r.ticket.offers.length,2);assert.equal(r.stale.length,3);
     assert.equal(r.first,open?'analog':'digital');assert.equal(r.branch,open?'shore':'ship');assert.equal(r.origin,open?'open':'sail');assert.equal(r.reports.interface.tests.length,5);
     assert.deepEqual(await p.evaluate(()=>[s.stage,s.checked,s.pump,s.side,s.reserve,s.trim]),[8,true,4,3,open?'shore':'signal',true]);
     await key('j');await act('echoes');await shot('echoes');await key('Escape');await act('acceptance');await act('sheet1');await shot('testplan');await key('Escape');await key('Escape');
     await go('rig0','storm');await act('next');await key('Escape');assert.deepEqual(r,await state());
     await go('lab');await go('quay');await go('lab');await go('pass');await go('spire');await go('core','inspection');await key('Escape');await go('return');
     await key('j');await act('quit');
   }
   assert.deepEqual(issues,[]);console.log('PASS | both legacies, collection order, manual & auto resume, 3 models, interface, planning, both routes, archive and returns');
 }catch(e){
   console.error(await p.evaluate(()=>[mode,s.map,ui.innerText.slice(0,380)]));await p.screenshot({path:root+'failure.jpg'});throw e;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
