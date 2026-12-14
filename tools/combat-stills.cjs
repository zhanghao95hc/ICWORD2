const {chromium}=require('playwright'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const dir='output/formations/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:true});
  const errors=[];
  p.on('pageerror',e=>{console.log(e);errors.push(e)});p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(-1000));errors.push(m.text())}});
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    const plan=[
      ['idle','spectrum','crab','jelly','impact'],
      ['idle','fanout','interleave','gate','bug','impact'],
      ['idle','dragon','buck','shell','sync','impact'],
      ['idle','clamp','chop','fish','ray','impact']
    ];
    for(const [i,fights] of plan.entries()){
      await p.evaluate(i=>{s={...fresh(),stage:[1,6,7,2][i],tonic:3,side:3};fight(i)},i);
      await p.waitForFunction(()=>stage3D.stats().combat?.actors.some(a=>a.id===b.e.pic));await p.waitForTimeout(1140);
      for(const name of fights){
        await p.evaluate(name=>{
          const tech=name==='impact'?b.e.pic:name;
          const enemy=b.foes.find(e=>e.pic===tech),link=pairs.find(pair=>pair.tech===tech);
          const wave=b.members.find(m=>waves[m.id].tech===tech);
          const kind=enemy?(enemy.slot?'assist':'surge'):link?'duet':wave?'spread':tech==='gate'?'guard':tech==='sync'?'sync':'analog';
          b.active=Math.max(0,b.members.findIndex(m=>m.id===link?.ids[0]||m===wave||[...specialists[m.id].moves,specialists[m.id].signature].some(skill=>skill.tech===tech)));
          const clip=HD.choreography(kind,link?.hits||(tech==='sync'?2:1));
          clip.tech=tech;clip.partner=link?.ids[1]||(tech==='sync'?'qi':null);clip.source=enemy?.id;
          clip.targets=enemy?(enemy.slot?[b.members[0].id]:b.members.map(m=>m.id)):link?.all||wave?b.foes.map(f=>f.id):['enemy'];
          const u=clip.contact+(name==='impact'?.09:kind==='surge'?-.149:tech==='gate'?-.014:-.125);
          b.anim=name==='idle'?null:{clip,update:()=>u};battleMenu();ui.classList.toggle("resolving",!!b.anim)
        },name);
        await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        await p.screenshot({path:dir+i+'-'+name+'.jpg',quality:96});
        if(errors.length)throw errors[0]
      }
    }
    await gallery();
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
async function gallery(){
  const sharp=require('sharp'),names=['0-spectrum','3-chop','1-fanout','2-buck'];
  const shots=await Promise.all(names.map(async(name,i)=>({
    input:await sharp(dir+name+'.jpg').extract({left:50,top:163,width:1500,height:495}).resize(860).png().toBuffer(),
    top:Math.floor(i/2)*291,left:(i%2)*866
  })));
  await sharp({create:{width:1726,height:576,channels:3,background:'#05111a'}}).composite(shots).jpeg({quality:96,chromaSubsampling:'4:4:4'}).toFile(dir+'views.jpg');
}
