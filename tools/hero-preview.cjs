// Fixed-step game capture. Draw the real WebGL layer directly, without the 2D HUD or audio.
const {chromium}=require('playwright'), {spawn}=require('node:child_process'),{once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:true});
  const fps=30;
  const dest='output/hero/lu-xi.mp4';
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-vf','scale=1440:810:flags=lanczos','-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-crf','16','-movflags','+faststart',dest],{stdio:['pipe','inherit','inherit']});
  const done=once(ff,'exit');
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    const shots=[
      ['quay',-.65,2.77,0,[['',12],...['d','wd','w','wa','a','sa','s','sd'].map(k=>[k,16]),['',12],['a',18],['d',21],['',11]]],
      ['quay',0,3.22,Math.PI,[['w',41],['w+',71],['',15]]],
      ['pass',-7.3,-7.63,Math.PI/2,[['d',25],['d+',57],['d',13],['',14]]],
      ['lab',-5.89,2.63,Math.PI/2,[['d',65],['wd',22],['',18]]],
      ['spire',-5.67,-11.51,Math.PI/2,[['d+',23],['d',15],['wd',11],['w',7],['',23]]]
    ];
    let frame=0;
    for(const [key,x,z,heading,plan] of shots){
      await p.evaluate(([key,x,z,heading])=>{
        s={...fresh(),...HD.screen(x,z),map:key,stage:key==='spire'?7:key==='pass'?5:key==='lab'?3:0,heading};
        resetCamera();keys.clear();walking=false;sites=siteList();target=null;
        const paint=()=>stage3D.paint(s.map,{...s,distance:0,gait,cycleLength,runMix,walk:false},sites,0,1);
        paint();paint()
      },[key,x,z,heading]);
      const directions=new Set();
      for(const [chord,n] of plan)for(let i=0;i<n;i++){
        const [data,dir]=await p.evaluate(([chord,frame,fps])=>{
          keys.clear();for(const ch of chord)keys.add(ch==='+'?'shift':ch);
          move(1/fps);
          stage3D.paint(s.map,{...s,distance:walkTime/90,gait,cycleLength,runMix,walk:walking},sites,frame/fps,1/fps);
          return [$('stage').toDataURL('image/jpeg',.966).split(',')[1],stage3D.stats().hero.facing];
        },[chord,frame++,fps]);
        directions.add(dir);
        if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain')
      }
      console.log(key,frame,[...directions],await p.evaluate(()=>[HD.X(s.x),HD.Z(s.y),HD.ground(s.map,HD.X(s.x),HD.Z(s.y))]));
    }
  }finally{ff.stdin.end();await b.close();const [code]=await done;if(code)throw Error('encoder '+code)}
})().catch(e=>{console.error(e);process.exitCode=1})
