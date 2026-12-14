// Sample the same camera clip and deformed skin as the game, at several idle
// phases. No rendering or game-state changes are needed for the silhouette pass.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const sources=require('esbuild').buildSync({
  stdin:{contents:`
    export {Builder} from './engine/props.js';
    export {fields} from './engine/battlefields.js';
    export {company} from './engine/combatants.js';
    export {choreography,sampleDuel,duelCamera} from './engine/choreography.js';
    export {Scene,PerspectiveCamera,Vector3} from 'three';
  `,resolveDir:process.cwd()},bundle:true,write:false,format:'iife',globalName:'QA',minify:true
}).outputFiles[0].text;
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({offline:true,viewport:{width:1600,height:900}});
  try{
    const url=require('node:url').pathToFileURL(require('node:path').resolve('release/硅海回声.html'));
    await p.goto(url.href);await p.locator('[data-mode=title]').waitFor();
    await p.addScriptTag({content:sources});
    const summary=[];
    for(const pic of ['jelly','ray','bug','dragon']){
      const r=await p.evaluate(pic=>{
        const a=new QA.Builder(new QA.Scene(),img,'arena');
        a.battlefield=QA.fields[pic];
        const actors=QA.company(a);
        const cam=new QA.PerspectiveCamera(30,16/9,.3,120),tmp=new QA.Vector3();
        const report={pic,top:900,bottom:0,left:1600,right:0,frames:0,below:0,above:0,steps:0};
        const members=membersAt(7);
        const skills=members.flatMap(id=>[...specialists[id].moves,specialists[id].signature].map(({tech:t,field,cost})=>[
          t==='sync'?'sync':t==='gate'?'guard':t==='supply'?'heal':(['rtl','backend','verify','custom'].includes(field)?'digital':'analog'),
          field&&!cost?4:t==='sync'?2:1,false,id,t]));
        const foes=formation(enemies.findIndex(e=>e.pic===pic));
        for(const [kind,count,guard,actor='lu',tech=pic,partner] of [...skills,
          ...members.map(id=>['spread',1,false,id,waves[id].tech]),
          ...pairs.map(p=>['duet',p.hits||1,false,p.ids[0],p.tech,p.ids[1]]),
          ...foes.slice(1).map(f=>['assist',1,false,'lu',f.pic]),
          ['guard',1,true,'lu','guard'],['heal',1,false,'lu','heal'],['strike'],['surge'],['surge',1,true]]){
          if(tech==='sync'&&!members.includes('qi'))continue;
          const units=members.map(id=>({id,hp:70,guard}));
          const clip=QA.choreography(kind,count,guard),field=QA.fields[pic];
          for(const start of [.62,2.46,5.14,8.91,11.28]){
            let prev=null;
            for(let j=0;j<=Math.ceil(clip.end*30);j++){
              const u=Math.min(j/30,clip.end),t=start+u;
              const source=foes.find(f=>f.pic===tech)?.id;
              const all=kind==='spread'||kind==='duet'&&tech!=='interleave';
              const targets=clip.counter?kind==='surge'?members:[members.at(-1)]:clip.support&&tech!=='gate'?[actor]:
                all?foes.map(f=>f.id):[foes[Math.floor(start)%foes.length].id];
              const f={...QA.sampleDuel(clip,u,true),pic,tech,actor,units,targets,foes,source,partner};
              const shot=QA.duelCamera(f,t,field),pitch=shot.angle*Math.PI/180;
              const {distance:d,yaw,x,y,roll}=shot;
              cam.position.set(x+Math.sin(yaw)*Math.cos(pitch)*d,y+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);
              cam.lookAt(x,y,0);cam.rotateZ(roll);cam.updateMatrixWorld(true);
              const roots=actors.update(f,t,yaw,{},cam);
              for(const who of Object.values(roots).filter(Boolean)){
                const m=who.body;
                for(let k=0;k<m.geometry.attributes.position.count;k+=98){
                  m.getVertexPosition(k,tmp).applyMatrix4(m.matrixWorld).project(cam);
                  const sy=450-450*tmp.y,sx=800+800*tmp.x;
                  if(sy<report.top){report.top=sy;report.highest=[who.body.name,kind,start,u,sx]}
                  if(sy>report.bottom){report.bottom=sy;report.lowest=[who.body.name,kind,start,u,sx]}
                  report.left=Math.min(sx,report.left);report.right=Math.max(sx,report.right);
                  if(sy>650)report.below++;
                  if(sy<164&&(sx<632||sx>966))report.above++;
                }
              }
              if(prev)report.steps=Math.max(report.steps,Math.abs(prev.yaw-shot.yaw));
              prev=shot;report.frames++
            }
          }
        }
        a.dispose();return report
      },pic);
      console.log(r);summary.push(r)
    }
    fs.mkdirSync('output/formations',{recursive:true});
    fs.writeFileSync('output/formations/framing.json',JSON.stringify(summary,null,2));
    for(const r of summary){
      assert.ok(r.left>0&&r.right<1600);assert.equal(r.below,0);assert.equal(r.above,0);assert.ok(r.steps<.05)
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
