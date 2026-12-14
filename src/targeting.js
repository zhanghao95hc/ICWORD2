"use strict";
// Keep the category open underneath the selection. Until confirmation, the
// only mutable combat value is the opponent used by the live forecast.
function beginAim(id){
  const card=b.cards.get(id);
  if(mode!=='battle'||locked||b.aim||!card||card.reason)return;
  const {tech,all}=card.skill;
  const friendly=tech==='heal'||tech==='supply';
  const side=friendly?b.members:b.foes;
  const slots=side.flatMap((m,i)=>{
    const valid=friendly?(tech==='heal'?m.hp<m.max:m.hp>0):m.life>0&&(tech!=='gate'||!m.stun);
    return valid?[i]:[]
  });
  if(!slots.length)return;
  b.aim={id,origin:b.target,slots,friendly,all:!!all||tech==='supply',care:slots[0]};
  if(!friendly&&!slots.includes(b.target))b.target=slots[0];
  battleMenu()
}
function cancelAim(){
  const {id,origin}=b.aim;
  b.target=origin;b.aim=null;
  battleMenu(id)
}
function confirmAim(){
  if(mode!=='battle'||locked||!b.aim)return;
  const {id,care}=b.aim,card=b.cards.get(id);
  if(card&&!card.reason)strike(card.skill,care)
}
function selectedSlots(){
  const a=b.aim;
  if(!a)return [];
  return a.all?a.slots:[a.friendly?a.care:b.target]
}
function aimAt(slot){
  const a=b.aim;
  if(mode!=='battle'||locked||!a||a.all||!a.slots.includes(slot)||selectedSlots()[0]===slot)return;
  if(a.friendly)a.care=slot;else b.target=slot;
  battleMenu()
}
function cycleTarget(step){
  const a=b.aim;
  if(!a||a.all||a.slots.length<2)return;
  sound.play('nav');
  const {slots}=a;
  aimAt(slots[(slots.indexOf(selectedSlots()[0])+step+slots.length)%slots.length])
}
// The pointer is independent of the hit box, so the floating tip never
// changes the clickable area or interrupts a click on a moving creature.
const targetArrow=`<svg class="targetArrow" viewBox="0 0 60 54" aria-hidden="true">
  <path fill="#091725" stroke="#061522" stroke-width="5" stroke-linejoin="round" d="M5 12 30 21 55 12 30 50Z"/>
  <path fill="var(--edge)" stroke="var(--shine)" stroke-width="2" stroke-linejoin="round" d="M5 12 30 21 55 12 30 50Z"/>
  <path fill="var(--fill)" d="M8 15 30 24 30 46Z"/>
  <path fill="var(--shine)" d="M5 12 30 21 55 12 45 21 30 28 15 21Z"/>
  <path fill="#0c2431" stroke="var(--shine)" stroke-width="1.5" d="M20 12 30 2 40 12 30 22Z"/>
  <path fill="var(--fill)" d="M25 12 30 7 35 12 30 17Z"/>
</svg>`;
function targetMarkers(controls){
  const aim=b.aim;
  if(!aim)return '';
  const selected=selectedSlots();
  return aim.slots.map(i=>{
    const m=aim.friendly?b.members[i]:b.foes[i];
    const name=aim.friendly?specialists[m.id].name:m.name;
    const id=(aim.friendly?'care':'mark')+i,on=selected.includes(i);
    if(!aim.all)controls[id]=()=>aimAt(i);
    return `<button class="pickFoe ${on?'aimed':''} ${aim.friendly?'allyPick':i?'wingPick':'bossPick'}" data-id="${id}" data-actor="${m.id}"
      aria-label="选择${name}" aria-pressed="${on}" tabindex="-1" ${aim.all?'disabled':''}>${on?targetArrow:''}</button>`
  }).join('')
}
function targetDeck(controls){
  const {id,slots,all,friendly}=b.aim;
  controls.cancel=cancelAim;controls.confirm=confirmAim;
  const hint=all?icon(friendly?'team':'array')+' 全体已选':slots.length===1?'已选中唯一目标':
    `${keycap('←')} ${keycap('→')} 切换目标`;
  return `<div class="targetActions"><span>${hint}</span>
    <button data-id="details" tabindex="-1" aria-label="技能图鉴 V">${icon('book')} ${keycap('V')}</button>
    <button data-id="cancel" tabindex="-1">返回 ${keycap('Esc')}</button>
    <button data-id="confirm">${icon('check')} ${id==='heal'?'确认使用':'确认出手'} ${keycap('Enter')}</button>
  </div>`
}
