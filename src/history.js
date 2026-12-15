"use strict";
// Only committed actions reach this journal. The temporary snapshots and the
// mutable combatants never escape the action that created them.
function recordEvent(actor,move,lines,hostile=false){
  b.history.push({turn:b.turn,actor,move,lines,hostile})
}
function beginAction(skill,partner){
  const actor=specialists[currentUnit().id].name+(partner?' × '+specialists[partner.id].name:'');
  return {actor,actorIndex:b.active,move:skill.name||({guard:'防护',heal:'修复液'})[skill.tech],
    hits:b.foes.map(()=>[]),foes:b.foes.map(f=>({...f})),members:b.members.map(m=>({...m})),
    tonic:b.tonic,wall:b.wall}
}
function finishAction(entry){
  const lines=[];
  b.foes.forEach((f,i)=>{
    const old=entry.foes[i],hits=entry.hits[i],effects=[];
    if(hits.length){
      effects.push('−'+(old.life-f.life)+' 耐久'+(hits.length>1?'（'+hits.join(' + ')+'）':''));
      if(old.mark&&old.mark!==entry.members[entry.actorIndex].id)effects.push('消耗标定');
      if(old.shield!==f.shield)effects.push('盾 '+old.shield+' → '+f.shield);
      if(!old.stun&&f.stun)effects.push('破盾');
      if(!f.life)effects.push('击退');
      else{
        if(f.mark&&f.mark!==old.mark)effects.push('标定');
        if(f.slow>old.slow)effects.push('攻击 −'+f.slow)
      }
    }
    if(f.gated&&!old.gated)effects.push('本轮停钟');
    if(effects.length)lines.push(f.name+'　'+effects.join(' · '))
  });
  b.members.forEach((m,i)=>{
    const old=entry.members[i],changes=[];
    if(m.hp>old.hp)changes.push((old.hp?'':'复苏 ')+'+'+(m.hp-old.hp)+' 耐久');
    if(m.guard&&!old.guard)changes.push('本轮减伤 80%');
    if(m.mp!==old.mp)changes.push('MP '+old.mp+' → '+m.mp);
    if(m.bp!==old.bp)changes.push('增幅 '+old.bp+' → '+m.bp);
    if(changes.length)lines.push((m.hp===old.hp&&specialists[m.id].name===entry.actor?'':specialists[m.id].name+'　')+changes.join(' · '))
  });
  if(b.tonic<entry.tonic)lines.push('修复液 −1 · 剩余 '+b.tonic+' 瓶');
  if(b.wall&&!entry.wall)lines.push('本轮全队减伤 50%');
  if(entry.refund)lines.push('专精破盾 · 返还 1 点增幅');
  recordEvent(entry.actor,entry.move,lines)
}
function historyButton(){
  return btn('history',icon('clock')+' 战斗记录　'+b.history.length,'historyButton')
}
function battleTabs(open=false){
  return `<div class="battleTabs" role="tablist" aria-label="战斗信息">
    <button role="tab" aria-selected="${!open}" tabindex="-1" ${open?'data-dismiss':''}>${icon('book')} 技能详情</button>
    <button role="tab" aria-selected="${open}" ${open?'data-dismiss tabindex="-1"':'data-id="history"'}>${icon('clock')} 战斗记录 <b>${b.history.length}</b><i></i></button>
  </div>`
}
function historyList(){
  let lastTurn=0,html='';
  for(let i=b.history.length-1;i>=0;i--){
    const {turn,actor,move,lines,hostile}=b.history[i];
    if(turn!==lastTurn){
      lastTurn=turn;
      html+=`<h3>第 ${String(turn).padStart(2,'0')} 回合</h3>`
    }
    html+=`<article class="event ${hostile?'hostile':''}"><strong>${actor}</strong><b>${move}</b>${lines.map(text=>'<p>'+text+'</p>').join('')}</article>`
  }
  return html||`<div class="emptyHistory">${icon('clock')}<h3>本场还没有行动记录</h3><p>${b.hint}</p></div>`
}
// Leave the current deck or victory screen mounted. Closing never replays
// rewards, changes targets, or resets the selected skill and boost.
function openBattleHistory(){
  if(locked||ui.inert)return;
  const overlay=document.createElement('div'),origin=document.activeElement;
  const inBattle=mode==='battle';
  overlay.className='historyOverlay';
  overlay.innerHTML=`<section role="dialog" aria-modal="true" aria-label="战斗记录" class="battleHistory">
    <header>${inBattle?battleTabs(true):'<strong>'+icon('clock')+' 战斗记录</strong>'}
      <button data-dismiss>收起 ${keycap('Esc')}</button></header>
    <div class="historyScroll" tabindex="0">${historyList()}</div>
    <footer>${b.e.name}　·　共 ${b.history.length} 条<span>最新在前　↑ ↓ 滚动</span></footer>
  </section>`;
  ui.inert=true;
  $('game').append(overlay);
  const list=overlay.querySelector('.historyScroll'),closeButton=overlay.querySelector('header>button');
  list.focus({preventScroll:true});
  function close(){
    document.removeEventListener('keydown',onKey,true);
    overlay.remove();ui.inert=false;
    origin?.focus({preventScroll:true});sound.play('ok')
  }
  function onKey(e){
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    e.stopPropagation();
    if(e.key==='Escape'){
      e.preventDefault();if(!e.repeat)close()
    }else if(e.key==='Tab'){
      e.preventDefault();(document.activeElement===list?closeButton:list).focus()
    }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();list.scrollTop+=e.key==='ArrowDown'?75:-75
    }
  }
  document.addEventListener('keydown',onKey,true);
  overlay.onclick=e=>{
    e.stopPropagation();
    if(e.target===overlay||e.target.closest('[data-dismiss]'))close()
  }
}
