// Fixed-step game capture. Draw the real WebGL layer directly, without the 2D HUD or audio.
const {chromium}=require('playwright'), {spawn}=require('node:child_process'),{once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:true});
  const fps=30;
  const dest='output/town/tour.mp4';
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-vf','scale=1440:810:flags=lanczos','-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-crf','16','-movflags','+faststart',dest],{stdio:['pipe','inherit','inherit']});
  const done=once(ff,'exit');
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    const shots=[
      ['quay',.08,5.31,'w',6.15],['quay',10.83,-.09,'w',4.36],
      ['quay',-.95,8.72,'d',1.97],['clock',0,6.78,'w',3.42],
      ['pass',-6.57,-7.87,'d',4.13],['spire',-4.52,-5.17,'w',3.41]
    ];
    let frame=0;
    for(const [key,x,z,dir,len] of shots){
      await p.evaluate(([key,x,z,dir])=>{
        s={...fresh(),...HD.screen(x,z),map:key,stage:key==='spire'?7:key==='pass'?5:0,dir:dir==='w'?6:3};
        resetCamera();keys.clear();keys.add(dir);walking=false;sites=siteList();target=null;
      },[key,x,z,dir]);
      const steps=Math.round(len*fps);
      for(let i=0;i<steps+26;i++){
        const data=await p.evaluate(([frame,i,steps,fps])=>{
          const renderNow=dt=>stage3D.paint(s.map,{...s,distance:walkTime/90,walk:walking,gait,runMix,cycleLength},sites,frame/fps,dt);
          if(i===0)renderNow(2);
          if(i>=9){
            if(i>=steps+9)keys.clear();
            move(1/fps)
          }
          renderNow(1/fps);
          return document.getElementById('stage').toDataURL('image/jpeg',.955).split(',')[1]
        },[frame++,i,steps,fps]);
        if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain');
      }
      console.log(key,frame,await p.evaluate(()=>[HD.X(s.x),HD.Z(s.y),HD.ground(s.map,HD.X(s.x),HD.Z(s.y))]));
    }
  }finally{ff.stdin.end();await b.close();const [code]=await done;if(code)throw Error('encoder '+code)}
})().catch(e=>{console.error(e);process.exitCode=1})
