// Exercise the real journal and title screens in an isolated Chrome profile.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const url=process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href;
const dir='output/playwright/saves/'+(process.argv[2]?'web/':'');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 const p=await browser.newPage({viewport:{width:1440,height:810},offline:url.startsWith('file:')});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))});
 p.setDefaultTimeout(9500);
 const button=id=>p.locator('#ui button[data-id="'+id+'"]');
 const click=id=>button(id).click(),key=k=>p.keyboard.press(k);
 const wait=m=>p.locator('#game[data-mode="'+m+'"]').waitFor({state:'attached'});
 const read=id=>p.evaluate(k=>saved(k),id);
 const selected=async id=>assert.equal(await p.locator('button.sel').first().getAttribute('data-id'),id);
 const check=async label=>{
   await p.waitForTimeout(350);
   const bad=await p.evaluate(()=>{
     const box=$('game').getBoundingClientRect();
     return [...ui.querySelectorAll('.panel,.panel button,.saveTime,.savePlace,.slotLabel,.saveFoot,.saveCaption')].filter(el=>{
       const r=el.getBoundingClientRect();
       return r.left<box.left-1||r.top<box.top-1||r.right>box.right+1||r.bottom>box.bottom+1||
         el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2
     }).map(el=>el.className+' '+el.innerText.slice(0,16))
   });
   await p.screenshot({path:dir+label+'.jpg',quality:94});
   assert.deepEqual(bad,[],label)
 };
 const manual=n=>n===1?'manual':'manual'+n;
 try{
   await p.goto(url);await wait('title');
   assert(await button('load').isDisabled());
   const old=await p.evaluate(()=>{
     const rec={...fresh(),stage:2,pump:4,coins:19,elapsed:418,stamp:Date.now()-5400000};
     delete rec.district;delete rec.study;
     localStorage.setItem('Echoes.v1.manual',JSON.stringify(rec));return rec
   });
   await p.reload();await wait('title');await selected('load');await key('Enter');await wait('loadMenu');
   await selected('manual');assert(await button('auto').isDisabled());await key('Enter');await wait('map');
   assert.equal(await p.evaluate(()=>s.coins),19);
   await p.evaluate(()=>{opts.motion=false;s.coins=82;save()});
   const auto=await read('auto');
   await key('j');await click('save');await wait('saveMenu');
   assert.equal(await p.locator('.saveList button').count(),5);
   assert.equal(await button('nextPage').isDisabled(),true);await selected('manual2');
   await click('manual');await wait('question');await selected('no');await key('Escape');await selected('manual');
   assert.deepEqual(await read('manual'),old);await key('Escape');await wait('journal');
   for(let n=2;n<=11;n++){
     await p.evaluate(i=>{
       s.coins=i*10;s.elapsed=3600+i*70;
       if(i===3)s.stage=5;
       if(i>=4){
         s.stage=8;s.checked=true;s.map=i<7?'hall':'model';
         Object.assign(s,HD.screen(0,i<7?1:12));
         s.receiver={...islandState(i%2?'open':'sail'),intro:true,lit:true,chapter:i<7?1:2,beacon:i>=7,branch:i>=8?'shore':'',first:i===11?'digital':''}
       }
     },n);
     await click('save');await selected(manual(n));
     if(n===4||n===9)assert(await button('nextPage').isDisabled());
     if(n===5){
       assert.match(await p.locator('.saveCaption').innerText(),/4 \/ 10/);
       assert.match(await p.locator('.saveNow').innerText(),/01:05:50/);await check('expanded');await key('ArrowRight');await selected('manual6');await check('empty');await key('ArrowLeft');await selected('manual5')
     }
     if(n===10)assert.match(await p.locator('.saveCaption').innerText(),/9 \/ 15/);
     await key('Enter');await wait('journal');
     assert.equal((await read(manual(n))).coins,n*10);
     if(n===4||n===9)assert.match(await p.locator('#toast').innerText(),/新增 5/);
   }
   assert.deepEqual(await read('auto'),auto);assert.deepEqual(await read('manual'),old);
   await p.reload();await wait('title');await key('Enter');await wait('loadMenu');
   await selected('auto');assert.equal(await button('manual12').isDisabled(),true);
   await check('latest');await click('prevPage');await check('reading');await click('manual7');await wait('map');
   assert.deepEqual(await p.evaluate(()=>[s.coins,s.receiver.origin,s.map]),[70,'open','model']);
   await p.setViewportSize({width:1152,height:864});await key('j');await click('save');await key('a');
   await check('narrow');await click('manual8');await wait('question');await check('confirm');
   await click('yes');await wait('journal');assert.equal((await read('manual8')).coins,70);assert.equal((await read('manual9')).coins,90);
   // A tab writes to the selected slot between menu open and confirmation.
   await click('save');await click('manual11');
   const other=await p.evaluate(()=>{
     const other={...s,coins:567,stamp:Date.now()};localStorage.setItem('Echoes.v1.manual11',JSON.stringify(other));return other
   });
   await click('yes');await wait('saveMenu');assert.deepEqual(await read('manual11'),other);
   assert.match(await p.locator('#toast').innerText(),/内容已变化/);
   // Neither a failed new write nor a failed replacement may be advertised as saved.
   await p.evaluate(()=>{
     const original=Storage.prototype.setItem;
     Storage.prototype.setItem=function(k,v){
       if(k.startsWith('Echoes.v1.manual'))throw new DOMException('Full','QuotaExceededError');
       return original.call(this,k,v)
     }
   });
   await click('manual12');await wait('saveMenu');assert.equal(await read('manual12'),undefined);
   await click('manual11');await click('yes');await wait('saveMenu');
   assert.match(await p.locator('#toast').innerText(),/保存失败/);assert.deepEqual(await read('manual11'),other);
   await p.evaluate(()=>{localStorage.removeItem('Echoes.v1.auto');localStorage.removeItem('Echoes.v1.manual')});
   await p.reload();await wait('title');await selected('load');await key('Enter');await selected('manual11');await key('Enter');await wait('map');
   assert.equal(await p.evaluate(()=>s.coins),567);
   await key('j');await click('save');await selected('manual');await key('Escape');await click('quit');
   await click('new');await click('yes');await wait('talk');assert.deepEqual(await read('manual11'),other);
   await p.evaluate(()=>{
     Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new DOMException('Blocked','SecurityError')}});
     conversation=null;toMap(true);journal()
   });
   await click('save');await wait('question');assert.match(await p.locator('#ui').innerText(),/无法保存/);await key('Escape');await wait('journal');
   assert.deepEqual(errors,[]);
   console.log('PASS | legacy saves, 5 → 10 → 15, load and overwrite, stale tabs, storage full, auto isolation, restart')
 }catch(e){
   console.error(errors,await p.locator('#ui').innerText());await p.screenshot({path:dir+'failure.jpg'});throw e
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
