// Real WebGL reference views and measurements on the same skinned models.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const dir='output/playwright/crown/',file=process.argv[2]||'release/硅海回声.html';
const bundle=require('esbuild').buildSync({stdin:{contents:`
  export {Builder} from './engine/props.js';
  export {performers} from './engine/stride.js';
  export {company} from './engine/combatants.js';
  export {fields} from './engine/battlefields.js';
  export {Scene,PerspectiveCamera,Vector3} from 'three';
`,resolveDir:process.cwd()},bundle:true,write:false,format:'iife',globalName:'Faces'}).outputFiles[0].text;
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:'chrome'}),errors=[];
  try{
    const web=file.startsWith('http');
    const page=await browser.newPage({viewport:{width:1600,height:900},offline:!web});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,320))});
    await page.goto(web?file:pathToFileURL(path.resolve(file)).href);
    await page.locator('[data-mode=title]').waitFor();
    await page.addScriptTag({content:bundle});
    const {images,maxOverhang,checks}=await page.evaluate(()=>{
      const images={},cam=new Faces.PerspectiveCamera(30,16/9,.3,120),tmp=new Faces.Vector3();
      const capture=(name,x,y,w,h)=>{
        const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
        canvas.width=w*2;canvas.height=h*2;g.imageSmoothingEnabled=false;
        g.drawImage($('stage'),Math.round(x),Math.round(y),w,h,0,0,w*2,h*2);
        images[name]=canvas.toDataURL().split(',')[1]
      };
      const ids=['lu','captain','qi'],group={...fresh(),map:'lab',...HD.screen(3.87,1.14),
        stage:6,heading:Math.PI/2,leader:'qi',followers:['lu','captain'],walk:false,gait:0,runMix:0};
      stage3D.paint('lab',group,[],3.9,1);
      const pt=stage3D.project(group.x,group.y);
      capture('workshop',pt.x-388,pt.y-204,550,247);
      const area=new Faces.Builder(new Faces.Scene(),img,'lab'),install=Faces.performers(img);
      let maxOverhang=0;
      for(const id of ids){
        const actor=install(area,id),body=area.scene.getObjectByName(id+'-volume');
        for(let i=0;i<8;i++){
          // Compare the projected silhouette of each front/back vertex pair.
          // Only count the crown, excluding arms and loose fabric.
          actor.update({...group,...HD.screen(0,0),heading:i*Math.PI/4},0,3.9,1,true,true);
          body.updateMatrixWorld(true);
          const pos=body.geometry.attributes.position;
          for(const pitch of [24.5,30,36.5]){
            const angle=pitch*Math.PI/180;
            cam.position.set(0,.65+16*Math.sin(angle),16*Math.cos(angle));cam.lookAt(0,.65,0);cam.updateMatrixWorld(true);
            const top=[-Infinity,-Infinity];
            for(let k=0;k<pos.count;k+=2){
              if((pos.getY(k)+pos.getY(k+1))*.5<.82)continue;
              for(let side=0;side<2;side++){
                body.getVertexPosition(k+side,tmp).applyMatrix4(body.matrixWorld).project(cam);
                top[side]=Math.max(top[side],tmp.y*450)
              }
            }
            maxOverhang=Math.max(maxOverhang,top[1]-top[0])
          }
        }
      }
      area.dispose();
      const arena=new Faces.Builder(new Faces.Scene(),img,'arena');arena.battlefield=Faces.fields.jelly;
      const crew=Faces.company(arena),units=ids.map(id=>({id,hp:88,guard:false})),foes=formation(0);
      const f={...HD.sampleDuel(null,0,true),pic:'jelly',units,foes,tech:'idle',actor:'lu',targets:['enemy'],focusId:'enemy',intro:1,life:55,hp:79};
      for(const [name,t] of [['battle',2],['lu-blink',1.44],['qi-blink',.06],['captain-blink',2.41]]){
        stage3D.paint('arena',s,[],t,1/30,f);
        const pt=stage3D.impactLabel('lu');
        capture(name,pt.x-152,pt.y-202,735,345)
      }
      // Exercise the same uniforms and camera as live play. Sample every
      // party member at rest, working, bracing and taking a hit.
      const poses=document.createElement('canvas'),ctx=poses.getContext('2d');
      poses.width=7*188;poses.height=3*205;
      for(const [row,id] of ids.entries()){
        for(const [col,[kind,seconds]] of [['idle',0],['spread',.12],['spread',.23],['spread',.38],['guard',.32],['strike',.56],['heal',.28]].entries()){
          const clip=kind==='idle'?null:HD.choreography(kind);
          const hit=kind==='strike',tech=hit?'jelly':kind==='spread'?['spectrum','buck','fanout'][row]:kind;
          const frame={...f,...HD.sampleDuel(clip,seconds,true),actor:id,tech,source:'enemy',targets:hit?[id]:['enemy']};
          stage3D.paint('arena',s,[],2,1/60,frame);
          const c=stage3D.impactLabel(id);
          ctx.drawImage($('stage'),Math.round(c.x)-94,Math.round(c.y)-157,188,205,188*col,row*205,188,205)
        }
      }
      images['action-faces']=poses.toDataURL().split(',')[1];
      cam.position.set(0,4.6,17);cam.lookAt(0,1.165,0);cam.updateMatrixWorld(true);
      const actors=crew.update(f,2,0,{},cam),checks=[];
      for(const [id,eyeX,eyeY,jawX,jawY] of [['lu',85,52,83,64],['qi',90,60,87,71],['captain',90,55,86,63]]){
        const m=actors[id].body,{skinWeight,position}=m.geometry.attributes;
        let minimum=1,count=0;
        for(let k=0;k<position.count;k+=2){
          const x=88+136*position.getX(k),y=158-68*(position.getY(k)+position.getY(k+1));
          if(Math.min(Math.hypot(x-eyeX,y-eyeY),Math.hypot(x-jawX,y-jawY))<1.5){
            minimum=Math.min(minimum,skinWeight.getZ(k));count++
          }
        }
        checks.push({id,count,minimum,yawError:Math.abs(m.rotation.y-Math.atan2(-m.position.x,17-m.position.z))})
      }
      arena.dispose();
      return {images,maxOverhang,checks}
    });
    for(const [id,data] of Object.entries(images))fs.writeFileSync(dir+id+'.png',Buffer.from(data,'base64'));
    console.log({maxOverhang,checks});
    assert(maxOverhang<1,'Rear surface visible above crown');
    assert(checks.every(m=>m.count>=8&&m.minimum>.99&&m.yawError<.01),'Facial landmarks pulled out of the head pose');
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
