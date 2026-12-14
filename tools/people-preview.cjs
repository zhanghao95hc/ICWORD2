// Fixed-step game capture. Draw the real WebGL layer directly, without the 2D HUD or audio.
const {chromium}=require('playwright'), {spawn}=require('node:child_process'),{once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1600,height:900},offline:true});
  const fps=30;
  const dest='output/people/encounters.mp4';
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-vf','scale=1440:810:flags=lanczos','-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-crf','16','-movflags','+faststart',dest],{stdio:['pipe','inherit','inherit']});
  const done=once(ff,'exit');
  try{
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);await p.locator('[data-mode=title]').waitFor();
    // The opening lap uses waypoints at walking speed. Other shots use the game's
    // normal meeting positions and conversation camera, with the HUD hidden.
    const shots=[
      ['captain','quay',0,218],['kid','quay',0,114],
      ['merchant','quay',1,69],['qi','lab',2,110],['owl','pass',5,115]
    ];
    let frame=0;
    for(const [id,key,stage,steps] of shots){
      await p.evaluate(([id,key,stage])=>{
        s={...fresh(),map:key,stage,pump:4};
        sites=siteList();keys.clear();walking=false;target=null;
        const actor=sites.find(u=>u.id===id);
        const side=id==='captain'||id==='qi'?-1:1;
        const [dx,dz]=id==='merchant'?[.83,2.84]:id==='kid'?[0,2.98]:[side*(id==='captain'?1.19:3.19),.47];
        Object.assign(s,HD.screen(HD.X(actor.x)+dx,HD.Z(actor.y)+dz));
        resetCamera();facePoint(actor);
      },[id,key,stage]);
      const dirs=new Set();
      for(let i=0;i<steps;i++){
        const [data,dir]=await p.evaluate(([frame,i,id,fps])=>{
          const actor=sites.find(u=>u.id===id);
          const paint=(dt,t,on=false,respond=false)=>stage3D.paint(s.map,{...s,distance:walkTime/90,walk:walking,
            speaker:on&&!respond?id:null,partner:on?id:null,partnerPoint:on?actor:null},sites,t,dt);
          const t=(frame+64)/fps,lap=id==='captain';
          if(i===0)for(let n=12;n>0;n--)paint(n===12?2:.075,t-n*.075);
          if(lap&&i>6&&i<=110){
            const angle=Math.atan2(-1.19,.47)+(i-6)/104*Math.PI*2,r=Math.hypot(1.19,.47);
            const dest=HD.screen(HD.X(actor.x)+r*Math.sin(angle),HD.Z(actor.y)+r*Math.cos(angle));
            if(!HD.clear(s.map,HD.X(s.x),HD.Z(s.y),HD.X(dest.x),HD.Z(dest.y)))throw Error('Obstructed path');
            const dx=dest.x-s.x,dz=(dest.y-s.y)*90/49;
            walkTime+=Math.hypot(dx,dz);orient(dx,dz);walking=true;
            Object.assign(s,dest);
          }else if(!lap&&i<20){
            const k=id==='kid'||id==='merchant'?'w':id==='qi'?'d':'a';
            keys.add(k);move(1/fps);keys.clear();
          }else{walking=false;facePoint(actor)}
          const elapsed=i-(lap?117:23);
          paint(1/fps,t,elapsed>=0&&id!=='merchant'&&elapsed<74,elapsed>=52);
          return [$('stage').toDataURL('image/jpeg',.955).split(',')[1],stage3D.stats().people[id].facing];
        },[frame++,i,id,fps]);
        dirs.add((dir+8)%8);
        if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain');
      }
      console.log(id,frame,[...dirs]);
    }
  }finally{ff.stdin.end();await b.close();const [code]=await done;if(code)throw Error('encoder '+code)}
})().catch(e=>{console.error(e);process.exitCode=1})
