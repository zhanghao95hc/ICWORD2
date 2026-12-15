"use strict";
const $=id=>document.getElementById(id), ui=$('ui'), canvas=$('world'), c=canvas.getContext('2d',{alpha:true}), img={};
const asset=name=>window.ART?.[name]||'assets/'+name+'.webp';
const W=1600,H=900, names={bay:'静湾',lane:'寄存器巷',hall:'海关议事厅',model:'风暴沙盘室',quay:'潮汐港',lab:'星轨工坊',pass:'鸣泉栈桥',spire:'天镜灯塔',vault:'潮音泵站',clock:'白昼钟表铺',customs:'旧海关'};
const roman=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'],clamp=(x,a,b)=>Math.max(a,Math.min(x,b)), dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.45);
const cache={},storagePrefix='Echoes.v1.';
function read(key){
  try{return JSON.parse(localStorage.getItem(storagePrefix+key))||cache[key]}catch{return cache[key]}
}
function put(key,obj){
  // Only transient settings and automatic progress can fall back to memory.
  // A failed manual write must never create a phantom slot or mask an old save.
  if(!/^manual\d*$/.test(key))cache[key]=structuredClone(obj);
  try{localStorage.setItem(storagePrefix+key,JSON.stringify(obj));return true}catch{return false}
}
const opts={music:56,fx:75,mute:false,motion:true,guides:true,dof:true,quality:true,...read('prefs')};
const fresh=()=>({v:1,map:'quay',district:3,finds:[],x:746,y:694,dir:3,flip:false,stage:0,checked:false,pump:0,reserve:'',side:0,coins:24,tonic:2,upgrade:false,seals:[],relay:[],study:{},turns:0,elapsed:0});
let s=fresh(), mode='load',land='overture', actions={}, back=null, selection=0, keys=new Set(), now=0, target=null;
let toastTime, walkTime=0, walking=false, entering=0, locked=false;
function saved(slot='auto'){return validRecord(read(slot))}
function validRecord(a){
  if(a?.v===1&&Object.hasOwn(names,a.map)&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&a.stage>=0&&a.stage<=8&&Array.isArray(a.relay)&&Array.isArray(a.seals))return a;
}
function save(slot='auto'){
  const ok=put(slot,{...s,stamp:Date.now()});
  if(!ok)toast(slot==='auto'?'自动存档未写入，请检查浏览器存储权限和可用空间':'保存失败，原档位未更改。请检查浏览器存储权限和可用空间。');
  return ok;
}
function resume(slot){
  const rec=saved(slot);if(!rec)return;
  s={...fresh(),pump:rec.stage>=3||rec.map!=='quay'?4:0,...structuredClone(rec)};
  // A pre-4.0 completed save already received the ship's answer.
  if(rec.stage===8&&rec.checked===undefined)s.checked=true;
  delete s.trialCourses;
  s.study=validStudy(s);
  restoreIsland(s);
  if(!rec.district)Object.assign(s,HD.screen(...({quay:[-.6,3.35],lab:[-2,1],pass:[-8.5,3.5],vault:[-7.2,.47],spire:[0,4]})[s.map]));
  toMap(true);toast('已读档 · '+names[s.map]);
}
function clock(sec){return [Math.floor(sec/60),Math.floor(sec)%60].map(n=>String(n).padStart(2,'0')).join(':')}
function toast(msg){const t=$('toast');clearTimeout(toastTime);t.textContent=msg;t.classList.add('on');toastTime=setTimeout(()=>t.classList.remove('on'),2600)}
// Keep the last rendered scene on screen until the destination has a complete frame.
// No timeout gates input or advances game state.
let presented='',covering=false;
const hold=document.createElement('canvas');hold.width=W;hold.height=H;
$('transition').append(hold);
function fade(){
  if(!opts.motion||!presented||presented===land)return;
  const cover=$('transition'),p=hold.getContext('2d',{alpha:false});
  for(const node of [cover,hold])for(const animation of node.getAnimations())animation.cancel();
  p.fillStyle='#0b1924';p.fillRect(0,0,W,H);
  if(maps[presented]||presented==='arena')stage3D.snapshot(p);
  p.drawImage(canvas,0,0);
  cover.style.opacity=1;covering=true;
}
function revealScene(){
  presented=land;if(!covering)return;
  covering=false;
  const cover=$('transition');
  cover.style.opacity=0;
  if(!opts.motion)return;
  hold.animate([{opacity:1,transform:'scale(1)'},{opacity:.23,offset:.42,transform:'scale(1.022)'},{opacity:0,transform:'scale(1.038)'}],{duration:472,easing:'ease-in-out'});
  cover.animate([{opacity:1},{opacity:.86,offset:.22},{opacity:0}],{duration:472,easing:'ease-in-out'});
}
const paths={
  tune:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  sail:'M2 17h20l-4 4H6zM12 2 4 14h8zM15 5v9h6z',load:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 8M12 8v5l3 1',
  music:'M9 17V5l11-2v12M9 9l11-2M9 17a3.5 3 0 1 0 0 .1M20 15a3.5 3 0 1 0 0 .1',
  clock:'M12 6v6l4 2M12 2a10 10 0 1 0 .1 0',
  focus:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M12 8a4 4 0 1 0 .1 0',
  pennant:'M5 22V3m0 1C10 0 14 8 21 3v10c-7 5-11-3-16 1',
  team:'M8 4a4 4 0 1 0 .1 0M2 20v-2a6 5 0 0 1 12 0v2M16 4a4 4 0 0 1 0 8m1 2q5 0 5 6',
  sparkle:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 18 13Q11 12 10 3ZM18 2v7m-3-3.5h6',
  chart:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17m6-14v17',
  sound:'M3 9h4l5-5v16l-5-5H3z M15.5 8q4 4 0 8 M18.5 5q7 7 0 14',
  quiet:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
  full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  book:'M12 6Q6 2 2 5v15q4-3 10 1q6-4 10-1V5q-4-3-10 1v15 M5 9l4 1m6 0 4-1',
  back:'M20 12H4l7-7m-7 7 7 7',exit:'M4 4l16 16M20 4 4 20',
  chip:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  coin:'M12 2l9 10-9 10-9-10z M12 7l4 5-4 5-4-5z',
  duo:'M3 12l5-7 5 7-5 7z M11 12l5-7 5 7-5 7z',
  array:'M2 16v-5m5 5V5m5 11V8m5 8V3m5 13V9M2 20h20',
  wave:'M1 12h4l3-8 5 16 3-11 3 3h4',
  pulse:'M2 18V6h7v12h6V6h7v12',shield:'M12 2l9 3v7q0 5-9 10-9-5-9-10V5z M7 12l4 4 6-7',
  star:'M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z',
  way:'M3 12h17l-7-7m7 7-7 7',shop:'M4 7h16l2 5q-3 4-5 0-3 4-5 0-3 4-5 0-2 4-5 0zM4 14v7h16v-7M6 3h12',
  chat:'M3 4h18v13h-9l-5 4v-4H3z M7 9h10m-10 4h6',
  bottle:'M9 2h6v6a7 7 0 1 1-6 0zM6 14h12M8 5h8',
  burst:'M13 2L4 14h7l-1 8 10-13h-8z', save:'M3 3h14l4 4v14H3z M7 3v6h9V3 M7 21v-8h10v8',
  loc:'M12 22Q2 12 5 6C8 0 16 0 19 6Q22 12 12 22z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  check:'M3 12l6 6L21 5'
};
const icon=(n)=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const btn=(id,name,cls='',disabled=false)=>`<button data-id="${id}" class="${cls}" ${disabled?'disabled':''}>${name}</button>`;
const keycap=k=>`<kbd>${k}</kbd>`;
function toolbar(){
  $('tools').innerHTML=`<button id="mute" title="声音开关  M" aria-label="声音开关">${icon(opts.mute?'quiet':'sound')}</button><button id="fs" title="全屏  F" aria-label="全屏">${icon('full')}</button>`;
  $('mute').onclick=()=>{sound.start();opts.mute=!opts.mute;pref();sound.play('ok')};
  $('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前窗口不支持全屏')}};
}
function pref(){put('prefs',opts);sound.volume();toolbar()}
function focusables(){return [...ui.querySelectorAll('button[data-id]:not([disabled]):not([tabindex="-1"])')]}
function select(i,silent=false){
  const set=focusables();if(!set.length)return;
  selection=(i+set.length)%set.length;
  set.forEach((b,j)=>b.classList.toggle('sel',j===selection));
  if(mode==='title'){
    const nav=set[selection].parentElement;
    nav.style.setProperty('--slot',[...nav.children].indexOf(set[selection]));
  }
  if(mode==='battle')previewCommand(set[selection]);
  if(mode==='techniques')viewTechnique(set[selection]);
  if(!silent)sound.play('nav');
}
function show(m,html,cmds={},cancel=null,idx=0){
  if(m!==mode)$('toast').classList.remove('on');
  const wasTalk=mode==='talk';
  $('game').classList.toggle('still',!opts.motion);
  ui.classList.toggle('adjusting',mode===m&&['settings','layout','experiment','receiver','retest','instrument','techniques','report','study','echoes','saveMenu','loadMenu','island','storm','planning'].includes(m));
  delete ui.dataset.scope;
  mode=m;actions=cmds;back=cancel;ui.innerHTML=html;
  if(opts.motion&&wasTalk&&m==='map')ui.animate([{opacity:0},{opacity:1}],{duration:310,easing:'ease-out'});
  $('game').dataset.mode=m;
  $('tools').hidden=!['title','map','settings','end'].includes(m);
  keys.clear();walking=false;target=null;select(idx,true);
}
function activate(id){
  if(locked||!Object.hasOwn(actions,id))return;
  sound.play('ok');actions[id]();
}
function frame(title,content,cls=''){
  return `<div class="veil"><section class="panel ${cls}"><header>${icon('star')} ${title} ${icon('star')}</header>${content}</section></div>`;
}
// The compass uses the same zero-centred coordinates on the chart, HUD and title.
const compass=`<g fill="none" stroke="currentColor" stroke-width="1.25">
  <circle r="35" fill="#092635" fill-opacity=".74"/><circle r="31.5" stroke-width="3" stroke-dasharray="1 3.12"/>
  <circle r="27"/><path d="M-22-22 0-13 22-22 13 0 22 22 0 13-22 22-13 0Z" fill="#9c7036"/>
  ${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0-45 8-8 0 0-8-8Z" fill="#ffe4a3"/><path d="M0-41V0L7-8Z" stroke="none" fill="#996e36"/><circle cy="-35" r="1.65" fill="#fffae2"/></g>`).join('')}
  <path d="M0-13 11 0 0 13-11 0Z" fill="#103541"/><path d="M0-8 6 0 0 8-6 0Z" stroke="#b4fff6" fill="#39cbbf"/><path d="M0-6 1 0-4 0Z" fill="white" stroke="none"/>
</g>`;
const crest=`<svg class="crest" viewBox="0 0 468 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3">
  <defs><g id="wire"><path d="M0 50H90L103 37H168L184 50H196M52 56H98L109 44H150L168 62H189M118 29H168L183 19H206M85 50H134L153 70H187M154 30L174 50M128 50L147 70"/>
  <circle cx="49" cy="56" r="2.5"/><circle cx="115" cy="29" r="3"/><circle cx="190" cy="70" r="2.8"/><path fill="currentColor" d="M10 50l19-3 11 3-11 3zm70 0 7-5 7 5-7 5zM142 29l5-3 5 3-5 3z"/></g></defs>
  <use href="#wire"/><use href="#wire" transform="translate(468) scale(-1 1)"/>
  <g transform="translate(234 50)">${compass}</g></svg>`;
function title(){
  drillStudy={};
  land='overture';fade();sound.set('tide');const rec=saved(),canLoad=!!rec||hasManualSave();
  show('title',`<div class="titleShade"></div><section class="title">
    ${crest}<h1>硅海回声</h1><div class="english">ECHOES OF SILICON</div>
    <div class="chapter"><i></i>${rec?.receiver?'归 潮 二 号　·　'+islandTitle(rec.receiver):'序 章　·　雾 中 归 航'}<i></i></div>
    <nav>${btn('new','<span>开始旅程</span>')}${btn('load','<span>继续旅程</span>','',!canLoad)}${btn('settings','<span>游戏设置</span>')}${btn('drills','<span>战斗演练</span>')}</nav>
    </section><aside class="tips">${keycap('↑')} ${keycap('↓')} 选择　 ${keycap('Enter')} 确认</aside><small class="version">HD-2D　/　5.3.0</small>`,
    {new:()=>rec?confirmBox('开始新的旅程','新旅程将覆盖自动存档，手动存档会保留。',startGame,title):startGame(),load:()=>loadMenu(title),settings:()=>settings(title),drills:openDrills},null,canLoad?1:0);
}
function confirmBox(label,text,yes,no){
  show('question',frame(label,`<p>${text}</p><div class="row">${btn('no','取消')}${btn('yes','确认')}</div>`,'compact'),{yes,no},no);
}
function settings(done,idx=0){
  const items=[['music','音乐音量'],['fx','音效音量'],['motion','镜头运动与闪光'],['guides','场景指引'],['dof','镜头景深'],['quality','高精度光影']];
  const change=(i,d)=>{
    const n=items[i][0],v=opts[n]; opts[n]=typeof v==='number'?clamp(v+d*10,0,100):!v;
    if(i<2)opts.mute=false;pref();settings(done,i);
  };
  const glyphs=['music','sound','wave','pennant','focus','sparkle'];
  const html=items.map(([k,t],i)=>{
    const meter=i<2?`<i class="volume"><i style="width:${opts[k]}%"></i></i>${opts[k]}%`:
      `<i class="toggle ${opts[k]?'on':''}"></i>${opts[k]?'开启':'关闭'}`;
    return btn(i,`<span>${icon(glyphs[i])}${t}</span><strong>${meter}</strong>`,'setting')
  }).join('');
  show('settings',frame('游戏设置',html+`<p class="note">左右键或点击选项两侧调整　·　设置会自动保存</p>`+btn('back','返回','wide'),'compact'),
    {0:()=>change(0,1),1:()=>change(1,1),2:()=>change(2,1),3:()=>change(3,1),4:()=>change(4,1),5:()=>change(5,1),less:()=>change(selection,-1),back:done},done,idx);
}
