"use strict";
function fit(){
  const scale=Math.min(innerWidth/W,innerHeight/H);
  $('game').style.transform='translate(-50%,-50%) scale('+scale+')';
}
fit();window.addEventListener('resize',fit);
const yesKeys=['e','enter',' '],moves=['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','shift'];
document.addEventListener('keydown',ev=>{
  if(ev.ctrlKey||ev.altKey||ev.metaKey||mode==='load')return;
  const k=ev.key.toLowerCase();
  if(['map','battle'].includes(mode)&&['1','2','3'].includes(k)){
    ev.preventDefault();if(!locked&&!ev.repeat)(mode==='map'?chooseLeader:selectUnit)(+k-1);return
  }
  if(mode==='talk'&&(k==='q'||conversation?.asking&&[...yesKeys,'arrowleft','arrowright','escape'].includes(k))){
    ev.preventDefault();if(!ev.repeat&&conversation?.topic)activate('ask');return
  }
  if(mode==='talk'&&['arrowleft','arrowright'].includes(k)){
    ev.preventDefault();if(!ev.repeat)activate(k==='arrowleft'?'previous':'next');return
  }
  if(mode==='map'&&k==='r'&&onBank()){
    ev.preventDefault();if(!ev.repeat&&!locked)activate('observe');return
  }
  if(k==='v'&&(mode==='battle'||mode==='techniques')){
    ev.preventDefault();if(!locked&&!ev.repeat)(mode==='techniques'?back:openTechniques)();return
  }
  if(k==='r'&&(mode==='battle'||mode==='report')){
    ev.preventDefault();if(!locked&&!ev.repeat)(mode==='report'?back:faultReport)();return
  }
  if(mode==='techniques'&&['q','e'].includes(k)){
    ev.preventDefault();if(!locked&&!ev.repeat)compareFoe(k==='q'?-1:1);return
  }
  if(mode==='battle'&&(['q','e','tab'].includes(k)||b.aim&&moves.includes(k)&&k!=='shift')){
    ev.preventDefault();
    if(b.aim&&!locked&&!ev.repeat)cycleTarget(['q','arrowleft','arrowup','a','w'].includes(k)||k==='tab'&&ev.shiftKey?-1:1);
    return
  }
  if(![...yesKeys,...moves,'escape','j','m','f','tab','g'].includes(k))return;
  ev.preventDefault();if(locked)return;
  sound.start();
  if(mode==='map'&&moves.includes(k)){keys.add(k);return}
  if(ev.repeat)return;
  if(k==='g'&&['map','chart','netlist'].includes(mode)){mode==='netlist'?back():netlist(mode==='chart'?chart:()=>toMap());return}
  if(k==='tab'&&mode==='netlist'){toMap();return}
  if(k==='tab'&&(mode==='map'||mode==='chart')){mode==='map'?chart():toMap();return}
  if(k==='m'||k==='f'){ $(k==='m'?'mute':'fs').click();return }
  if(k==='escape'||k==='j'&&['journal','map'].includes(mode)){if(back){sound.play('ok');back()}return}
  if(yesKeys.includes(k)){
    if(mode==='map'){if(closest)interact(closest.id);else toast('走近标记后互动，或直接点击标记')}
    else if(mode==='talk')activate('next');
    else focusables()[selection]?.click();
    return;
  }
  if(mode==='map'||k==='shift')return;
  if(!moves.includes(k)&&k!=='tab')return;
  const left=['a','arrowleft'].includes(k),right=['d','arrowright'].includes(k),up=['w','arrowup'].includes(k),down=['s','arrowdown'].includes(k);
  if((mode==='saveMenu'||mode==='loadMenu')&&(left||right)){activate(left?'prevPage':'nextPage');return}
  if(mode==='settings'&&(left||right)&&selection<6){activate(left?'less':String(selection));return}
  if(mode==='layout'&&['arrowup','arrowdown','w','s'].includes(k)){select(clamp(selection+(up?-4:4),0,10));return}
  if(mode==='study'&&(up||down)){
    const list=focusables(),current=list[selection].getBoundingClientRect(),step=up?-1:1;
    const distance=box=>Math.abs(box.top-current.top)*3+Math.abs((box.left+box.right-current.left-current.right)/2);
    const next=list.map((el,i)=>({i,box:el.getBoundingClientRect()}))
      .filter(({box})=>(box.top-current.top)*step>10)
      .sort((a,b)=>distance(a.box)-distance(b.box))[0];
    if(next){select(next.i);return}
  }
  if(mode==='battle'&&(down||up)){
    const list=focusables(),el=list[selection],bounds=el.getBoundingClientRect();
    const row=list.filter(n=>n.classList.contains('skill')&&Math.abs(n.getBoundingClientRect().top-bounds.top)>10);
    if(row.length){row.sort((x,y)=>Math.abs(x.getBoundingClientRect().left-bounds.left)-Math.abs(y.getBoundingClientRect().left-bounds.left));select(list.indexOf(row[0]));return}
  }
  select(selection+(left||up||ev.shiftKey?-1:1));
});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>{keys.clear();target=null});
document.addEventListener('visibilitychange',()=>{sound.volume();if(document.hidden&&mode==='map')save()});
window.addEventListener('pagehide',()=>{if(mode==='map')save()});
document.addEventListener('pointerdown',()=>{if(mode!=='load')sound.start()});
ui.addEventListener('pointermove',ev=>{
  if(locked||ev.pointerType==='touch'||ev.target.closest('.battleTabs'))return;
  const i=focusables().indexOf(ev.target.closest('button'));
  if(i>=0&&i!==selection)select(i);
});
function pointEvent(ev){
  const box=canvas.getBoundingClientRect();
  const px=(ev.clientX-box.left)*W/box.width,py=(ev.clientY-box.top)*H/box.height;
  const {x,y}=stage3D.unproject(px,py);
  const pick=sites.filter(p=>{
    if(p.node.hidden||p.node.classList.contains('off'))return false;
    const base=stage3D.project(p.x,p.y),top=stage3D.project(p.x,p.y,p.lift);
    return Math.abs(base.x-px)<(p.actor?53:74)&&py>=top.y-30&&py<=base.y+19;
  }).sort((a,b)=>Math.abs(x-a.x)-Math.abs(x-b.x))[0];
  return {x,y,pick};
}
canvas.onpointermove=ev=>{canvas.style.cursor=mode==='map'&&pointEvent(ev).pick?'pointer':'default'};
$('game').addEventListener('click',ev=>{
  if(locked||mode==='load'||$('tools').contains(ev.target))return;
  if(mode==='talk'){
    if(conversation?.asking||ev.target.closest('[data-id=ask]'))return activate('ask');
    return activate(ev.target.closest('[data-id=previous]')?'previous':'next')
  }
  const button=ev.target.closest('button');
  if(button){
    if(button.disabled)return;
    if(['log','chart'].includes(button.id))return;
    if(button.dataset.point&&mode==='map'){journeyTo(sites.find(p=>p.id===button.dataset.point));return}
    if(mode==='settings'&&button.classList.contains('setting')&&ev.detail>0){
      const rect=button.getBoundingClientRect();select(+button.dataset.id,true);
      if(ev.clientX<rect.x+rect.width*.75)return activate('less');
    }
    return activate(button.dataset.id);
  }
  if(mode==='map'){
    const {x,y,pick}=pointEvent(ev);if(pick)return journeyTo(pick);
    journeyTo({x,y});
  }
});
boot().catch(e=>{$('load').textContent='无法载入场景。请用启用硬件加速和 WebGL 2 的浏览器打开完整游戏。';console.error(e)});
