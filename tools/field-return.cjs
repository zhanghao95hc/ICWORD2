// Open a separate Chrome profile and exercise the web entrypoint. Story progress is
// staged just before each encounter. Retreat, retry and attacks use the visible buttons.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1440,height:810}}),errors=[];
  const out='output/formations/';
  fs.mkdirSync(out,{recursive:true});
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-340))});
  const click=id=>p.locator('[data-id='+id+']').click();
  try{
    const response=await p.goto(process.argv[2]||'http://127.0.0.1:5187/');
    assert.equal(response.status(),200);
    await p.locator('[data-mode=title]').waitFor();
    const report=[];
    for(const [i,map,stage,x,z] of [[0,'quay',1,-.1,8.02],[3,'vault',2,.15,.5],[1,'pass',6,7.8,2.55],[2,'spire',7,0,-12.82]]){
      await p.evaluate(([map,stage,x,z])=>{
        s={...fresh(),...HD.screen(x,z),map,stage,pump:map==='vault'?2:4,side:3};
        toMap(true);
      },[map,stage,x,z]);
      await p.waitForFunction(()=>stage3D.stats().map===s.map);
      const start=await p.evaluate(()=>[s.x,s.y]);
      const arena=async()=>{
        await p.waitForFunction(()=>stage3D.stats().field===s.map&&stage3D.stats().combat.actors.some(a=>a.id===b.e.pic));
        await p.waitForTimeout(990);
      };
      const retreat=async()=>{
        await click('retreat');await click('yes');
        await p.waitForFunction(()=>mode==='map'&&stage3D.stats().map===s.map);
        const pos=await p.evaluate(()=>[s.x,s.y]);assert.deepEqual(pos,start)
      };
      await p.evaluate(i=>fight(i),i);await arena();
      const before=await p.evaluate(()=>stage3D.stats()),partySize=await p.locator('.member').count();
      await retreat();
      await p.evaluate(i=>{fight(i);b.members.forEach(m=>m.hp=1);b.turn=3;battleMenu()},i);await arena();
      for(let j=0;j<partySize;j++){
        await click('attack');await click('d');await click('confirm');await p.waitForFunction(()=>!locked);
      }
      await click('retry');await arena();
      const again=await p.evaluate(()=>stage3D.stats());
      assert.equal(again.field,map);assert.deepEqual(again.combat.actors.map(a=>a.id),before.combat.actors.map(a=>a.id));
      // The GPU first uploads the wind-up, strike and hurt shapes when they appear.
      // Compare two tries with the same moves after those uploads have completed.
      await p.evaluate(()=>{b.members.forEach(m=>m.hp=1);b.turn=3;battleMenu()});
      for(let j=0;j<partySize;j++){
        await click('attack');await click('d');await click('confirm');await p.waitForFunction(()=>!locked);
      }
      await click('retry');await arena();
      const repeat=await p.evaluate(()=>stage3D.stats());
      assert.equal(repeat.geometries,again.geometries);
      assert.equal(repeat.field,map);
      if(stage===7){
        await click('sync');await p.waitForFunction(()=>b.foes[0].life<423);
        await p.screenshot({path:out+'sync-live.jpg',quality:95});
        await p.waitForFunction(()=>!locked);
        assert.deepEqual(await p.evaluate(()=>[b.members[0].hp,b.foes[0].life,b.foes[0].shield]),[114,393,4])
      }
      await retreat();
      const data={room:map,position:start,actors:before.combat.actors.map(a=>a.id),cache:again.cache,geometries:again.geometries};
      console.log(data);report.push(data)
    }
    assert.deepEqual(errors,[]);fs.writeFileSync(out+'return.json',JSON.stringify(report,null,2));
    console.log('PASS | HTTP, 4 arenas, defeat, retry, retreat, cache, live sync')
  }finally{await browser.close();if(errors.length)console.log(errors)}
})().catch(e=>{console.error(e);process.exitCode=1})
