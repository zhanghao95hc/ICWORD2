// Geometry checks use the same three-dimensional builders as the game. This
// runs in its own document with no changes to the shipped renderer or saves.
const {chromium}=require('playwright'),esbuild=require('esbuild');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const dir='output/playwright/inlays/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const bundle=esbuild.buildSync({stdin:{resolveDir:process.cwd(),contents:`
    export {Scene} from 'three';
    export {Builder,drive} from './engine/props.js';
    export {silicon} from './engine/silicon.js';
    export {maps,height} from './engine/terrain.js';
  `},globalName:'Probe',format:'iife',bundle:true,write:false});
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:810},offline:!process.argv[2]});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,420))});
    await page.addScriptTag({content:bundle.outputFiles[0].text});
    const report=await page.evaluate(()=>{
      const {maps,Builder,drive,silicon,Scene,height}=Probe;
      const counts={},gaps=[];
      for(const [name,map] of Object.entries(maps)){
        const a=new Builder(new Scene(),{},name);
        silicon(a);
        const pieces=a.groups.get('inlay0').geos;
        let samples=0;
        for(const [index,g] of pieces.entries()){
          const pos=g.attributes.position,normal=g.attributes.normal;
          for(let i=0;i<pos.count;i+=3){
            // Sample all three edges of every strip triangle, including the
            // outer corners. The landing lip may meet either adjacent deck.
            for(const [j,k] of [[i,i+1],[i+1,i+2],[i+2,i]]){
              const x0=pos.getX(j),z0=pos.getZ(j),dx=pos.getX(k)-x0,dz=pos.getZ(k)-z0;
              const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.055));
              if(normal.getY(j)<.99)throw Error('Folded channel '+name+' '+index+' '+i);
              for(let n=0;n<=steps;n++){
                const x=x0+dx*n/steps,z=z0+dz*n/steps,y=pos.getY(j);
                samples++;
                if(!map.tiles.some(d=>x>=d.l-.001&&x<=d.r+.001&&z>=d.n-.001&&z<=d.b+.001&&Math.abs(y-height(d,z))<.086)){
                  if(!gaps.some(p=>p.name===name&&p.index===index))gaps.push({name,index,x,z,y})
                }
              }
            }
          }
        }
        counts[name]={channels:pieces.length,samples};
        a.finish();a.dispose()
      }
      const a={effects:[]},shaft={rotation:{z:0}};
      drive(a,shaft,s=>s.running?.55:.074);
      const tick=(t,running)=>a.effects[0](t,{running});
      tick(400,false);tick(401,false);
      const before=shaft.rotation.z;
      tick(401.016,true);
      const delta=shaft.rotation.z-before;
      tick(0,true);
      const train={effects:[]},main={rotation:{}},branch={rotation:{}};
      drive(train,main,()=>2.5);
      drive(train,branch,s=>s.on?2.5:.3,s=>s.on?main.rotation.z:null);
      const phaseError=i=>{
        for(const tick of train.effects)tick(10+i/60,{on:i>=120});
        return Math.abs(Math.sin((main.rotation.z-branch.rotation.z)/2))
      };
      for(let i=0;i<119;i++)phaseError(i);
      const beforeSync=phaseError(119);
      for(let i=120;i<300;i++)phaseError(i);
      return {counts,gaps,delta,stopped:shaft.rotation.z,beforeSync,afterSync:phaseError(300)}
    });
    console.log(report);
    assert.deepEqual(report.gaps,[]);
    assert.ok(report.delta>0&&report.delta<.55*.016);
    assert.equal(report.stopped,0);
    assert.ok(report.beforeSync>.5&&report.afterSync<.001);
    await page.goto(process.argv[2]||pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await page.locator('[data-mode=title]').waitFor();
    await page.evaluate(()=>{s={...fresh(),...HD.screen(0,3.34),stage:5,pump:4};toMap(true)});
    await page.waitForFunction(()=>stage3D.stats().map==='quay'&&!covering);
    const shot=async name=>{
      await page.waitForTimeout(535);
      await page.screenshot({path:dir+name+'.jpg',quality:95});
      assert.deepEqual(errors,[],name)
    };
    const walk=async(name,x,z)=>{
      await page.evaluate(([x,z])=>journeyTo(HD.screen(x,z)),[x,z]);
      await page.waitForFunction(()=>!target);
      const r=await page.evaluate(()=>[HD.X(s.x),HD.Z(s.y)]);
      assert.ok(Math.hypot(r[0]-x,r[1]-z)<.09,'Walk to '+name+' stopped at '+r);
      await shot(name)
    };
    await shot('start');
    await walk('lower',0,-3.21);await walk('stairs',0,-6.73);
    const roof=async expected=>page.waitForFunction(value=>stage3D.stats().gallery===value,expected,{timeout:4000});
    await roof(0);
    await walk('midway',0,-7.45);await roof(1);
    await walk('reverse',0,-7.18);await roof(1);
    await walk('return',0,-6.93);await roof(0);
    await walk('landing',0,-8.85);await walk('pump',-10.57,-11.21);
    await walk('workshop',5.91,-11.51);
    await walk('dock',0,8.83);await roof(0);
    await page.evaluate(()=>{s={...fresh(),...HD.screen(-.88,9.08),stage:5,map:'lab',pump:4};toMap(true)});
    await page.waitForFunction(()=>stage3D.stats().map==='lab'&&!covering);
    await shot('archive');
    console.log('PASS | nine deck supports, powered drive, port ascent, high street, pier and archive')
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
