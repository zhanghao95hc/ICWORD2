// Deterministic WebGL captures of the same trail in the game, including both followers.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const dir='output/playwright/gait/',src=process.argv[2]||'release/硅海回声.html',name=process.argv[3]||'current';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'}),errors=[];
  const p=await browser.newPage({viewport:{width:1600,height:900},offline:!src.startsWith('http')});
  p.on('pageerror',e=>errors.push(e.message));p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,350))});
  try{
    await p.goto(src.startsWith('http')?src:pathToFileURL(path.resolve(src)).href);
    await p.locator('[data-mode=title]').waitFor();
    const strips=await p.evaluate(()=>{
      const w=126,h=165,n=8,c=document.createElement('canvas'),g=c.getContext('2d');
      c.width=w*n;c.height=h*3;
      const result=[];
      for(const [index,heading] of [Math.PI/2,-Math.PI/2,0,Math.PI].entries()){
        for(let i=-14;i<n;i++){
          const u=i/n,L=1.38,dx=Math.sin(heading),dz=Math.cos(heading);
          const x=u*dx*L,z=1.25+u*dz*L;
          const state={...fresh(),...HD.screen(x,z),stage:6,heading,walk:true,gait:u+3,cycleLength:L,runMix:0,followers:['captain','qi']};
          stage3D.paint('quay',state,[],4+u*.44,i===-14?1:.055);
          if(i<0)continue;
          const st=stage3D.stats(),party=[st.hero,st.people['party-captain'],st.people['party-qi']];
          party.forEach((m,r)=>{
            if(!m?.visible)throw Error('Missing actor '+r+' at view '+index+' step '+i);
            const q=HD.screen(m.position[0],m.position[2]),pt=stage3D.project(q.x,q.y);
            g.drawImage($('stage'),Math.round(pt.x)-w/2,Math.round(pt.y)-136,w,h,i*w,r*h,w,h)
          })
        }
        result.push(c.toDataURL().split(',')[1]);
      }
      return result
    });
    for(const [i,strip] of strips.entries())fs.writeFileSync(dir+name+'-'+i+'.png',Buffer.from(strip,'base64'));
    for(const id of ['captain','qi','lu']){
      const sheet=await p.evaluate(id=>{
        const w=134,h=162,c=document.createElement('canvas'),g=c.getContext('2d');
        c.width=w*7;c.height=h*8;
        const pos=HD.screen(.55,2.5);
        for(let d=0;d<8;d++)for(let f=0;f<7;f++){
          const run=f>4,phase=[0,0,.25,.5,.75,.04,.78][f];
          const state={...fresh(),...pos,stage:6,leader:id,heading:Math.PI*d/4,walk:f>0,gait:phase,runMix:Number(run)};
          stage3D.paint('quay',state,[],2.1+phase*.45,f===0?1:.31);
          const stats=stage3D.stats(),m=id==='lu'?stats.hero:stats.people['party-'+id];
          if(!m.visible||m.bones!==16||m.facing!==d||m.phase!==phase)throw Error('Rig '+id+' '+d);
          if(f===2||f===4){
            const lifted=m.feet[f===2?1:0],planted=m.feet[f===2?0:1];
            if(lifted.lift<.09||!planted.planted||planted.lift>.001)throw Error('Bad contact '+id+' '+d)
          }
          const pt=stage3D.project(pos.x,pos.y);
          g.drawImage($('stage'),Math.round(pt.x)-w/2,Math.round(pt.y)-135,w,h,f*w,d*h,w,h)
        }
        return c.toDataURL().split(',')[1]
      },id);
      fs.writeFileSync(dir+name+'-'+id+'.png',Buffer.from(sheet,'base64'))
    }
    {
      const checks=await p.evaluate(()=>{
        const cast=['lu','captain','qi'],fps=30,dt=1/fps;
        let minGap=Infinity,maxSlip=0,maxDelta=0,t=0;
        const heights=cast.map(()=>new Set());
        function frame(leader,x,z,heading,walk,gait,runMix,first=false){
          const state={...fresh(),...HD.screen(x,z),leader,followers:cast.filter(id=>id!==leader),
            stage:6,heading,walk,gait,runMix,cycleLength:HD.strideLength('quay',x,z,Math.cos(heading),runMix)};
          stage3D.paint('quay',state,[],t+=dt,first?1:dt);
          const r=stage3D.stats();
          return [r.hero,r.people['party-captain'],r.people['party-qi']].map(m=>{
            if(!m?.visible||!isFinite(m.phase)||m.bones!==16)throw Error('Missing party rig at '+[x,z]);
            return {...m,feet:structuredClone(m.feet)}
          })
        }
        for(const leader of cast){
          // Walk out, turn across the formation and let both trailing walkers come to rest.
          // The reduced-effects setting should suppress camera motion, never locomotion.
          opts.motion=leader!=='qi';
          const run=Number(leader==='captain'),speed=run?5.62:3.13;
          let x=-.75,gait=0,step=speed*dt;
          let last=frame(leader,x,2.65,Math.PI/2,false,gait,run,true);
          const lifts=cast.map(()=>[0,0]),facings=cast.map(()=>new Set());
          for(let j=0;j<103;j++){
            const forward=j<31,moving=j<89;
            if(moving){
              x+=forward?step:-step;gait+=step/(1.38+.5*run)
            }
            const party=frame(leader,x,2.65,forward?Math.PI/2:-Math.PI/2,moving,gait,run);
            for(const [i,m] of party.entries()){
              const [u,,w]=m.position;
              if(!HD.walkable('quay',u,w))throw Error('Off path '+cast[i]+' '+[u,w]);
              if(j>30)facings[i].add(m.facing);
              const delta=Math.hypot(u-last[i].position[0],w-last[i].position[2]);
              maxDelta=Math.max(maxDelta,delta);
              for(const n of party.slice(0,i))minGap=Math.min(minGap,Math.hypot(u-n.position[0],w-n.position[2]));
              if(j>12&&j<31)for(const [k,b] of m.feet.entries()){
                const a=last[i].feet[k];
                lifts[i][k]=Math.max(lifts[i][k],b.lift);
                if(a.planted&&b.planted)maxSlip=Math.max(maxSlip,Math.hypot(b.x-a.x,b.z-a.z))
              }
              if(j===102&&(m.weight>.002||m.facing!==6||m.feet.some(f=>f.lift>.001)))throw Error('Stop '+cast[i])
            }
            last=party
          }
          if(lifts.flat().some(h=>h<(run?.16:.09)))throw Error('Incomplete strides '+JSON.stringify(lifts));
          if(facings.some(set=>set.size<3))throw Error('Missing turn frames');
        }
        opts.motion=true;
        // Climb from the quay. Each walker reaches the first stair at a different time.
        let z=-1,gait=0;
        const arrived=[];
        for(let i=0;i<111;i++){
          const length=HD.strideLength('quay',0,z,-1,0);
          if(i){z-=length*.1;gait+=.1}
          const party=frame('qi',0,z,Math.PI,i>0,gait,0,i===0);
          for(const [r,m] of party.entries()){
            if(m.cycle<.7&&!arrived.includes(cast[r]))arrived.push(cast[r]);
            for(const f of m.feet)if(f.planted&&f.floor>.02)heights[r].add(f.floor)
          }
        }
        const descent=[];
        z=-9;gait=0;
        for(let i=0;i<103;i++){
          const length=HD.strideLength('quay',0,z,1,0);
          if(i){z+=length*.1;gait+=.1}
          const party=frame('captain',0,z,0,i>0,gait,0,i===0);
          for(const [r,m] of party.entries()){
            if(m.cycle<.7&&!descent.includes(cast[r]))descent.push(cast[r]);
            if(!HD.walkable('quay',m.position[0],m.position[2]))throw Error('Stair boundary '+cast[r]);
            if(!i)continue;
            if(m.position[2]>-7.7&&m.position[2]<-3.2&&r!==1&&Math.abs(m.position[0])<.5)throw Error('Occluded follower')
          }
        }
        // Hug the east wall and turn onto the upper street. The outer walker
        // must have merged back before reaching the narrow stair.
        let last=null,maxCornerStep=0;
        for(let i=0;i<=98;i++){
          const x=12.25-Math.max(0,i-58)*.1,z=-3.2-Math.min(58,i)*.1;
          const party=frame('lu',x,z,i<58?Math.PI:-Math.PI/2,true,i*.1,0,i===0);
          for(const [r,m] of party.entries()){
            const [u,,w]=m.position;
            if(!HD.walkable('quay',u,w))throw Error('Wall overlap '+[cast[r],u,w]);
            if(last){
              const [a,,b]=last[r].position;
              maxCornerStep=Math.max(maxCornerStep,Math.hypot(a-u,b-w));
              if(!HD.clear('quay',a,b,u,w))throw Error('Corner cut '+[cast[r],a,b,u,w])
            }
          }
          last=party
        }
        return {minGap,maxSlip,maxDelta,maxCornerStep,arrived,descent,levels:heights.map(x=>x.size)}
      });
      console.log(checks);
      assert(checks.minGap>.54&&checks.maxSlip<.008&&checks.maxDelta<.51&&checks.maxCornerStep<.25);
      assert.deepEqual(checks.arrived,['qi','lu','captain']);
      assert.deepEqual(checks.descent,['captain','lu','qi']);
      assert(checks.levels.every(n=>n>=9))
    }
    assert.deepEqual(errors,[]);
    console.log('PASS | three walkers, 8 headings, sprint, stop, reversal, local stair cadence and wall clearance')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
