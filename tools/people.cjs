const {chromium}=require('playwright'),fs=require('fs'),sharp=require('sharp'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const root='output/people/';
fs.mkdirSync(root,{recursive:true});
(async()=>{
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:!process.argv[2]}),issues=[];
p.on('pageerror',e=>{issues.push(String(e));console.error(e)});
p.on('console',m=>{if(m.type()==='error'){issues.push(m.text());console.error(m.text().slice(0,520))}});
p.setDefaultTimeout(12000);
try{
  const key=k=>p.keyboard.press(k);
  const frame=async (id,delay=610)=>{await p.waitForTimeout(delay);await p.screenshot({path:root+id+'.jpg',quality:97})};
  await p.goto(process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
  const mode=m=>p.locator('[data-mode='+m+']').waitFor();
  await key('Enter');await mode('talk');
  for(let j=0;j<4;j++)await key('e');await mode('map');
  await frame('plaza',920);
  const cases=[['captain','quay',0,1.35,2.67],['kid','quay',0,-1.41,2.6],['merchant','quay',1,-8.81,1.3],['qi','lab',2,-5.32,.62],['owl','pass',5,-7.1,-7.4]];
  const report=[];
  for(const [id,area,stage,x,z] of cases){
    await p.evaluate(([map,stage,x,z])=>{
      Object.assign(s,fresh(),HD.screen(x,z),{map,stage,side:0,pump:4});toMap(true);
      return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))
    },[area,stage,x,z]);
    await frame(id+'-near',600);
    await p.locator('[data-point='+id+']').click();await mode(id==='merchant'?'shop':'talk');
    await frame(id,950);
    const record=await p.evaluate(id=>{
      const actor=sites.find(u=>u.id===id),st=stage3D.stats();
      const a=stage3D.project(actor.x,actor.y),v=stage3D.project(s.x,s.y);
      window.oldFace=document.querySelector('.portrait');
      return {id,mesh:st.people[id],distance:rangeTo(actor)/90,separation:Math.round(Math.abs(a.x-v.x)),zoom:st.zoom,cache:st.cache}
    },id);
    console.log(record);report.push(record);
    if(id==='merchant')await key('Escape');
    else{
      await key('e');
      if(id==='kid'){
        assert(await p.evaluate(()=>window.oldFace===document.querySelector('.portrait')));
      }
      if(id==='captain'){
        await frame('reply',415);
        await key('e');await mode('receiver');await p.locator('[data-id=subtract]').click();await p.locator('[data-id=record]').click()
      }
      for(let i=0;i<6&&await p.locator('[data-mode=talk]').count();i++)await key('e')
    }
    await mode('map');await p.waitForTimeout(80);
    if(issues.length)throw Error('page failure');
  }
  await p.evaluate(()=>{s=fresh();toMap(true)});
  await p.waitForTimeout(690);
  await p.locator('[data-point=clock]').click();
  await p.locator('.place').filter({hasText:'白昼钟表铺'}).waitFor();
  await frame('entrance',38);await frame('room',710);
  await p.locator('[data-point=street]').click();
  await p.locator('.place').filter({hasText:'潮汐港'}).waitFor();
  await frame('return');
  const entry=await p.evaluate(()=>stage3D.stats());
  assert(entry.cache.includes('clock'));
  const summary=await p.evaluate(()=>{
    // Fixed world positions around the captain, in 45 degree camera-relative increments.
    const list=siteList(),o=list.find(u=>u.id==='captain');
    const states=[],c=document.createElement('canvas');c.width=4*201;c.height=2*208;
    const g=c.getContext('2d');
    for(let i=0;i<8;i++){
      const s0={...s,...HD.screen(HD.X(o.x)+Math.sin(i*Math.PI/4-.08)*1.94,HD.Z(o.y)+Math.cos(i*Math.PI/4-.08)*1.94),distance:0,walk:false};
      for(let j=0;j<9;j++){
        stage3D.paint('quay',s0,list,1.1+i*.85+j*.085,.085);
      }
      const stats=stage3D.stats().people.captain,pt=stage3D.project(o.x,o.y);
      states.push(stats);
      g.drawImage($('stage'),Math.round(pt.x)-100,Math.round(pt.y)-165,201,208,i%4*201,Math.floor(i/4)*208,201,208)
    }
    return {states,data:c.toDataURL('image/png').split(',')[1]};
  });
  fs.writeFileSync(root+'orbit.png',Buffer.from(summary.data,'base64'));
  fs.writeFileSync(root+'check.json',JSON.stringify({report,states:summary.states},null,2));
  const dirs=summary.states.map(v=>(v.facing+8)%8);
  console.log(dirs);
  assert.equal(new Set(dirs).size,8);
  for(const r of report){assert(r.distance>=.88&&r.distance<1.68);assert(r.mesh.faces>1000);if(r.id!=='merchant')assert(r.zoom>.8&&r.separation>85)}
  assert.deepEqual(issues,[]);
  console.log('PASS | facings, response, spacing, portraits, adjacent scene return');
}catch(err){await p.screenshot({path:root+'failed.png'});console.error(await p.locator('#ui').innerText());throw err}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
