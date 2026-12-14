// Exercise movement with the release code. Fixed-step renders allow identical poses and foot measurements.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),assert=require('assert/strict'),{pathToFileURL}=require('url');
const output='output/hero/';
fs.mkdirSync(output,{recursive:true});
(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  const p=await b.newPage({viewport:{width:1600,height:900},offline:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,640))});
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    for(const run of [false,true]){
      const res=await p.evaluate(run=>{
        const c=document.createElement('canvas'),w=142,h=177;c.width=9*w;c.height=h*8;
        const g=c.getContext('2d'),facings=[];
        s={...fresh(),...HD.screen(.2,2.27),map:'quay'};
        const list=siteList();
        for(let j=0;j<8;j++){
          const state={...s,heading:j*Math.PI/4,distance:0,walk:false,gait:0,runMix:run?1:0};
          for(let i=0;i<9;i++){
            state.gait=Math.max(0,(i-1)/8);state.walk=i>0;
            stage3D.paint('quay',state,list,1.1+i*.052,i===0?1:i===1?.28:.052);
            if(!i)facings.push(stage3D.stats().hero.facing);
            const pos=stage3D.project(s.x,s.y);g.drawImage($('stage'),Math.round(pos.x)-w/2,Math.round(pos.y)-142,w,h,w*i,h*j,w,h)
          }
        }
        return {facings,data:c.toDataURL().split(',')[1]}
      },run);
      fs.writeFileSync(output+(run?'run':'walk')+'.png',Buffer.from(res.data,'base64'));
      assert.deepEqual(res.facings,[0,1,2,3,4,5,6,7]);
      if(errors.length)throw Error(errors.join(' '));
      console.log(run?'run':'walk',res.facings)
    }
    if(process.argv.includes('--poses'))return;
    const results=await p.evaluate(()=>{
      const frame=(dt,t)=>{stage3D.paint(s.map,{...s,distance:walkTime/90,gait,walk:walking,runMix,cycleLength},sites,t,dt);return stage3D.stats().hero};
      const dirs=[],turns=[],steps=[];let maxSlip=0;
      const start=(x,z,heading=0)=>{s={...fresh(),...HD.screen(x,z),heading};sites=siteList();keys.clear();walking=false;target=null;resetCamera();frame(1,0)};
      for(const [i,k] of ['s','sd','d','wd','w','wa','a','sa'].entries()){
        start(.6,1.55);for(const u of k)keys.add(u);
        let st;
        for(let f=0;f<15;f++){move(1/30);st=frame(1/30,f/30)}
        dirs.push(st.facing);
        keys.clear();for(let f=0;f<9;f++){move(.05);st=frame(.05,.5+f*.05)}
        if(st.weight>.01||st.facing!==i)throw Error('stop drift '+i);
      }
      start(-1.45,2.89,Math.PI/2);keys.add('d');
      let prev;
      for(let i=0;i<36;i++){
        move(1/60);const st=frame(1/60,i/60);
        if(prev&&i>16)for(let k=0;k<2;k++){
          const a=prev[k],b=st.feet[k];
          if(a.planted&&b.planted)maxSlip=Math.max(maxSlip,Math.hypot(b.x-a.x,b.z-a.z))
        }
        prev=structuredClone(st.feet)
      }
      keys.clear();keys.add('a');
      for(let i=0;i<17;i++){move(1/60);const f=frame(1/60,.6+i/60).facing;if(f!==turns.at(-1))turns.push(f)}
      start(0,-2.45,Math.PI);keys.add('w');
      for(let i=0;i<130;i++){
        move(1/30);const h=frame(1/30,i/30);
        for(const foot of h.feet)if(foot.planted)steps.push(foot.floor)
      }
      return {dirs,turns,maxSlip,levels:[...new Set(steps)]};
    });
    console.log(results);
    fs.writeFileSync(output+'measurements.json',JSON.stringify(results,null,2));
    assert.deepEqual(results.dirs,[0,1,2,3,4,5,6,7]);assert.equal(results.turns.at(-1),6);
    assert(results.turns.length>=4&&results.maxSlip<.008&&results.levels.length>11);
    assert.deepEqual(errors,[]);console.log('PASS | walk, sprint, eight directions, reversal, planted soles, stairs')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
