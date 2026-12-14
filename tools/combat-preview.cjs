// Fixed-step shots of the game's WebGL layer. No editing, UI, frame interpolation or audio.
const {chromium}=require('playwright'),{spawn}=require('node:child_process'),{once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:true});
  const fps=30,dir='output/formations/';
  fs.mkdirSync(dir,{recursive:true});
  const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-vf','scale=1440:810:flags=lanczos','-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-crf','16','-movflags','+faststart',dir+'duel.mp4'],{stdio:['pipe','inherit','inherit']});
  const done=once(ff,'exit');
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    const plan=[
      ['jelly',[['idle',1.1],['spectrum'],['crab'],['bridge'],['jelly'],['idle',.48]]],
      ['ray',[['idle',1.05],['clamp'],['fish'],['chop'],['ray'],['idle',.52]]],
      ['bug',[['idle',1.05],['fanout'],['cicada'],['interleave'],['bug'],['idle',.49]]],
      ['dragon',[['idle',1.14],['buck'],['shell'],['dragon'],['sync',2],['idle',.43]]]
    ];
    let frame=0;
    for(const [pic,sequence] of plan){
      const first=frame;
      for(const [tech,n=1,cover,broken,death] of sequence){
        const duration=await p.evaluate(([pic,tech,n,cover])=>{
          s={...fresh(),stage:pic==='dragon'?7:pic==='bug'?6:pic==='ray'?2:1};
          const units=membersAt(s.stage).map(id=>({id,hp:88,guard:cover}));
          const foes=formation(enemies.findIndex(e=>e.pic===pic)),foe=foes.find(f=>f.pic===tech);
          const link=pairs.find(l=>l.tech===tech),wave=units.find(m=>waves[m.id].tech===tech);
          const actor=link?.ids[0]||wave?.id||units.find(m=>[...specialists[m.id].moves,specialists[m.id].signature].some(skill=>skill.tech===tech))?.id||'lu';
          const kind=foe?(foe.slot?'assist':'surge'):link?'duet':wave?'spread':tech==='sync'?'sync':'analog';
          window.clip=tech==='idle'?null:HD.choreography(kind,link?.hits||n,cover);
          const targets=foe?(foe.slot?['lu']:units.map(m=>m.id)):link?.all||wave?foes.map(f=>f.id):['enemy'];
          window.teamShot={units,actor,tech,targets,foes,source:foe?.id,partner:link?.ids[1]||(tech==='sync'?'qi':null),focusId:'enemy'};
          return clip?.end||n
        },[pic,tech,n,cover]);
        for(let i=0;i<Math.round(duration*fps);i++){
          const data=await p.evaluate(([i,pic,broken,death,frame,fps,first])=>{
            const f=HD.sampleDuel(clip,i/fps,true);
            stage3D.paint('arena',s,[],frame/fps,1/fps,{...f,...teamShot,pic,intro:(frame-first)/fps,team:s.stage>=3,stun:broken&&(!f.sync||f.u>=f.last),life:death&&(!clip||f.u>=f.last)?0:55,hp:79});
            return $('stage').toDataURL('image/jpeg',.975).split(',')[1]
          },[i,pic,broken,death,frame++,fps,first]);
          if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain')
        }
      }
      console.log(pic,frame);
    }
  }finally{ff.stdin.end();await b.close();const [code]=await done;if(code)throw Error('encoder '+code)}
})().catch(e=>{console.error(e);process.exitCode=1})
