// Repeatable in-game views for checking scale, focus, silhouettes and HUD legibility.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const out=path.join('output/playwright',process.argv[2]||'art-review');
const completed=new Set();
const views=[
  ['plaza','quay',0,-.6,3.35],['watch','quay',0,-5.33,1.39],
  ['customs','quay',1,5.48,1.16],['landing','quay',2,0,-7.42],['workshop','quay',5,5.97,-8.9],
  ['dock','quay',1,-1,8.17],['clock','clock',1,0,-1.02],['archives','customs',1,.21,.12],
  ['lab','lab',5,1.63,2.56],
  ['pass','pass',6,-1.53,5.13],['bridge','pass',6,11.81,3.76],['power','vault',2,-1.6,1.6],
  ['tower','spire',8,0,-11.96]
];
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'}),errors=[];
  try{
    const p=await browser.newPage({offline:true,viewport:{width:1440,height:810}});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,550))});
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await p.locator('[data-mode=title]').waitFor();
    const shot=async id=>{
      await p.waitForFunction(()=>stage3D.stats().map===land&&!covering);
      await p.evaluate(async()=>{await Promise.all($('transition').getAnimations({subtree:true}).map(anim=>anim.finished.catch(()=>{})))});
      await p.waitForTimeout(600);
      await p.screenshot({path:path.join(out,id+'.jpg'),quality:96});
      assert.deepEqual(errors,[],id);
      console.log(id);
    };
    for(const [id,map,stage,x,z] of views){
      await p.evaluate(([map,stage,x,z])=>{
        s={...fresh(),...HD.screen(x,z),map,stage,pump:stage>=3?4:0,relay:stage>=6?[2,0,1]:[],heading:Math.PI*.25};
        if(map==='vault')s.pump=2;
        toMap(true)
      },[map,stage,x,z]);
      await shot(id);
      if(id==='plaza'){
        const check=await p.evaluate(()=>{
          const site=sites.find(p=>p.main),o=stage3D.project(s.x,s.y),d=stage3D.project(site.x,site.y);
          const bearing=$('bearing');
          const angle=bearing.transform.baseVal.getItem(0).angle*Math.PI/180;
          const dot=(Math.sin(angle)*(d.x-o.x)-Math.cos(angle)*(d.y-o.y))/Math.hypot(d.x-o.x,d.y-o.y);
          const visible=bearing.getAttribute('opacity');
          opts.guides=false;placeTags();const hidden=bearing.getAttribute('opacity');
          opts.guides=true;placeTags();
          return {dot,visible,hidden}
        });
        assert(check.dot>.9999&&check.visible==='1'&&check.hidden==='0','Compass should indicate the projected objective')
      }
      const type={dock:'jelly',bridge:'bug',power:'ray'}[id];
      if(type){
        const read=()=>p.evaluate(()=>stage3D.stats().encounters[0]);
        const m=await read();
        assert.equal(m?.id,type);
        assert(m.bones===8&&m.depth>.1);
        await p.waitForTimeout(180);
        assert.notDeepEqual((await read()).angles,m.angles);
        await p.evaluate(()=>opts.motion=false);
        await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
        const still=await read();
        await p.waitForTimeout(140);
        assert.deepEqual((await read()).angles,still.angles);
        await p.evaluate(()=>opts.motion=true)
      }
    }
    for(let i=0;i<4;i++){
      await p.evaluate(i=>{s={...fresh(),stage:7,side:3,reserve:'signal'};fight(i,true)},i);
      await p.waitForFunction(()=>stage3D.stats().combat?.actors.length>=4);
      await shot('battle'+i);
      const stats=await p.evaluate(()=>stage3D.stats().combat.actors);
      for(const model of stats)completed.add(model.id);
    }
    assert.deepEqual([...completed].sort(),'bug captain cicada crab dragon fish jelly lu qi ray shell'.split(' '));
    assert.deepEqual(errors,[]);
    console.log('PASS | compass, animated and still encounters, 7 maps, 4 arenas, 3 allies, 8 enemies');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
