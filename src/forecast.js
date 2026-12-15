"use strict";
// Forecast only the selected action. Enemy retaliation and the next turn's
// shield regeneration are deliberately outside the preview window.
function forecastAttack(skill,opponent=chosen()){
  const user=currentUnit(),cost=commandCost(skill),hits=attackCount(skill,cost);
  const chosenTargets=skill.all?liveFoes():[opponent];
  const rows=chosenTargets.map(foe=>{
    const after={...foe},contacts=[],clip={fallen:[]};
    for(let i=0;i<hits&&after.life>0;i++)contacts.push(attackContact(after,skill,user.id,clip));
    return {foe,after,contacts,damage:foe.life-after.life,shield:foe.shield-after.shield,
      broken:contacts.some(h=>h.shatter),matched:contacts.some(h=>h.effective)}
  });
  const damage=rows.reduce((sum,r)=>sum+r.damage,0);
  const shield=rows.reduce((sum,r)=>sum+r.shield,0);
  const refund=masteryRefund(skill,user,rows.some(r=>r.broken),user.bp-cost);
  return {rows,cost,hits,damage,shield,refund}
}
function skillCards(){
  const unit=currentUnit(),spec=specialists[unit.id],guest=elective(unit.id),learned=learnedMove(unit.id);
  const cards=new Map();
  const add=(id,skill,reason='')=>{
    const cost=commandCost(skill),tech=skill.tech;
    if(!reason&&skill.cost&&b.boost)reason='先取消增幅';
    if(!reason&&cost>unit.bp)reason='增幅不足';
    if(skill.ids&&!reason){
      const other=partnerFor(skill);
      reason=!other.hp?'队友倒下':other.used?'队友已行动':!other.bp?'队友增幅不足':''
    }
    if(tech==='sync'&&!present().some(m=>m.id==='qi'))reason='需要祁砚在场';
    if(tech==='gate'&&!liveFoes().some(f=>!f.stun))reason='敌方均已破盾';
    const mana=manaPlan(skill);
    reason||=mana.reason;
    cards.set(id,{id,skill,reason,cost,mana,attack:skill.power?forecastAttack(skill):null,
      role:skill.ids?'联携':skill===guest?'选修':skill===learned?'领悟':skill===spec.signature?'绝技':skill.field?'本职':'指令'})
  };
  spec.moves.forEach((m,i)=>add(['a','d'][i]||m.tech,m));
  add('wave',waves[unit.id]);add(spec.signature.tech,spec.signature);
  if(learned)add(learned.tech,learned);
  if(guest)add(guest.tech,guest);
  for(const pair of pairs)if(partnerFor(pair))add(pair.tech,pair);
  add('guard',{tech:'guard',name:'防护'});
  add('heal',{tech:'heal',name:'修复液'},!b.tonic?'修复液耗尽':!b.members.some(m=>m.hp<m.max)?'全员满耐久':'');
  return cards
}
function damageLine(card){
  if(!card?.attack)return '';
  const {damage}=card.attack;
  return `<small class="estimate">${card.skill.all?'合计':'伤害'} <b>${damage}</b></small>`
}
function techniqueEffect(skill){
  const tech=skill.tech,weak='克制时',low=lowestHealth();
  const rescued=tech==='pump'||tech==='zero';
  if(rescued){
    const gain=Math.min(low.max-low.hp,healing[tech]);
    return '为耐久比例最低的队员恢复 '+healing[tech]+' 点。当前 '+specialists[low.id].name+' 实际恢复 '+gain+' 点。'
  }
  if(tech==='switch'){
    const m=present().filter(n=>n!==currentUnit()).sort((a,b)=>a.bp-b.bp)[0];
    return '为增幅最少的另一名队员补充 1 点。'+(m&&m.bp<3?'当前由'+specialists[m.id].name+'获得。':'当前没有可补充的队员。')
  }
  if(['sar','spectrum','edges'].includes(tech)&&present().length===1)return '需要另一名队员在场才能标定。当前仅造成伤害。';
  const effect={
    edges:'上升沿和下降沿各取一次样。命中两次后留下标定，另一名队员下次命中追加 8 点，标定不叠加。',
    reserve:'攻击并将储能转给缺少法力点数最多的另一名在场队员，最多回复 5 MP。缺口相同按队伍顺序选择。',
    dedup:'比对队友留下的标定，消耗它追加 8 点。若同时克制，削盾从 1 层提高至 3 层。',
    bridge:'模拟单体攻击。用差分读出压制两路输入上共同的干扰。',
    edge:'数字后端单体攻击。通过缩短关键路径抑制建立违例与采样抖动。',
    fanout:'同时攻击全部存活敌人。每个目标独立计算克制和削盾。',
    sar:'标定存活的目标。另一名队员下次命中时追加 '+modifiers.mark+' 点，仅触发一次。',
    latch:weak+'使目标本轮攻击降低 '+modifiers.weaken+' 点。',
    assertion:weak+'使目标本轮攻击降低 '+modifiers.weaken+' 点。',
    compensate:'本轮自身获得防护，受到的伤害降低 80%。',
    route:weak+'保护耐久比例最低的队员，本轮减伤 80%。',
    handshake:'使目标本轮攻击降低 '+modifiers.slow+' 点。',
    fsm:weak+'每击额外增加 '+modifiers.recoding+' 点。破盾后的攻击改用普通基础值翻倍。',
    sync:'需要祁砚在场。本轮自身减伤 80%，不消耗祁砚的行动。',
    supply:'在场队员各恢复 '+healing.supply+' 点耐久，本轮全队减伤 50%。',
    gate:'中断目标本轮行动。已破盾时无法施放。',
    chop:'两人各消耗一次行动。在场队员各恢复 '+healing.chop+' 点耐久。',
    buck:'两人各消耗一次行动。本轮全队减伤 50%。',
    interleave:'两人各消耗一次行动。连续命中同一目标，破盾后的后续攻击伤害翻倍。',
    guard:'本轮自身减伤 80%，增幅增加 2 点，上限 3 点。',
    heal:'消耗 1 瓶修复液，单人恢复 '+healing.tonic+' 点耐久。可复苏，下一轮才能行动。'
  };
  if(tech==='spectrum')return '攻击全体，标定存活目标。队友对各目标的首次命中分别追加 '+modifiers.mark+' 点。';
  const alias={centroid:'compensate',limit:'route',clamp:'handshake'};
  return effect[alias[tech]||tech]||'单体攻击。命中弱点可削盾，攻击已破盾的目标时伤害翻倍。'
}
const forecastLetter=row=>'ABC'[row.foe.slot];
function hitSeries(row){return row.contacts.map(h=>h.dealt).join(' + ')}
function hitStatus(row){
  if(!row.after.life)return '击退';
  if(row.broken)return '破盾';
  if(row.foe.stun)return '双倍';
  return row.matched?'克制':row.shield?'必削盾':'未克制'
}
function sideNote(card){
  const {attack:a,skill:m}=card,tech=m.tech;
  if(!a)return '';
  const lines=[];
  const ok=a.rows.some(r=>r.matched&&r.after.life);
  if(a.rows.some(r=>r.contacts.some(h=>h.bonus)))lines.push('标定 +'+modifiers.mark);
  if(tech==='fsm'&&a.rows[0].matched)lines.push('克制 +'+modifiers.recoding);
  if(['sar','spectrum','edges'].includes(tech)&&present().length>1&&a.rows.some(r=>r.after.life))lines.push('留下标定 +'+modifiers.mark);
  if(tech==='reserve')lines.push(card.mana.rows.length===1?'无需回灌':'储能回灌');
  if(tech==='dedup'&&a.rows[0].matched)lines.push(a.rows[0].contacts[0].bonus?'比对命中':'标定后削盾 3');
  if(['latch','assertion'].includes(tech)&&ok)lines.push('敌攻 −'+modifiers.weaken);
  if(['clamp','handshake'].includes(tech)&&a.rows.some(r=>r.after.life))lines.push('敌攻 −'+modifiers.slow);
  if(['centroid','sync','compensate'].includes(tech))lines.push('自护 80%');
  if(['route','limit'].includes(tech)&&a.rows.some(r=>r.matched))lines.push('护援 80%');
  if(tech==='chop'){
    const total=present().reduce((sum,m)=>sum+Math.min(m.max-m.hp,healing.chop),0);
    lines.push('群疗共 '+total)
  }else if(healing[tech]){
    const low=lowestHealth(),gain=Math.min(low.max-low.hp,healing[tech]);
    lines.push(gain?specialists[low.id].name+' 恢复 '+gain:'全员满耐久')
  }
  if(tech==='switch'&&present().some(m=>m!==currentUnit()&&m.bp<3))lines.push('馈能 1');
  if(tech==='buck')lines.push('减伤 50%');
  if(a.refund)lines.push('返能 +1');
  return lines.join(' · ')
}
function manaBalance(card){
  if(!card||!(card.mana.cost||card.mana.gain))return '';
  const {rows,reason}=card.mana;
  if(reason){
    const amounts=rows.filter(r=>r.after<0).map(r=>(rows.length>1?specialists[r.id].name:'')+'还差 '+(-r.after)+' MP');
    return `<em class="mpBalance short">${amounts.join('　')}</em>`
  }
  const amount=rows.map(r=>(rows.length>1?specialists[r.id].name+' ':'')+
    (r.before===r.after?'已满':r.before+' → '+r.after)).join('　');
  return `<em class="mpBalance">MP ${amount}</em>`
}
function previewSkill(id,preview){
  const card=b.cards.get(id),unit=currentUnit();
  const line=ui.querySelector('.forecastLine');
  if(!line)return;
  const rows=card?.attack?.rows||[];
  ui.querySelectorAll('.foeCard').forEach((node,i)=>{
    const r=rows.find(row=>row.foe.slot===i);
    node.querySelector('.loss')?.remove();
    if(!r)return;
    node.querySelector('.bar').insertAdjacentHTML('beforeend',`<span class="loss" style="left:${100*r.after.life/r.foe.max}%;width:${100*r.damage/r.foe.max}%"></span>`)
  });
  if(!id)return;
  const skill=card?.skill,field=fields[skill?.field];
  const care=id.startsWith('care')&&b.members[Number(id.slice(4))];
  const names={boost:'增幅 ×'+(1+b.boost),cancel:'返回上级',retreat:'逃跑'};
  const name=care?'修复液 · '+specialists[care.id].name:skill?.name||names[id];
  const mana=card?.mana;
  const bp=card?.cost?(skill.ids?'各 ':'')+card.cost+' 增幅':'';
  const cost=care||id==='heal'?'消耗 1 瓶':[bp,mana?.cost?mana.cost+' MP':mana?.gain?'+'+mana.gain+' MP':''].filter(Boolean).join(' · ');
  const tag=field?field.name+(['选修','绝技','领悟'].includes(card.role)?' · '+card.role:' ★'):skill?.ids?'双人联携':'';
  const heading=`<div class="skillHeading">${preview?'<em>预览</em>':''}<strong>${name}</strong><span style="color:${field?.color||'var(--aqua)'}">${tag}</span><small>${cost}</small></div>`;
  const note=text=>`<div class="skillNote">${text}${manaBalance(card)}</div>`;
  if(card?.attack){
    const {damage,hits}=card.attack;
    const r=rows[0],multi=skill.all;
    const base='基础 '+(s.upgrade?'('+skill.power+' + '+modifiers.probe+')':skill.power)+'　× '+hits+' 击';
    const result=`<div class="skillTotal">${multi?'合计伤害':'预计伤害'} <b>${damage}</b><span>${base}</span></div>`;
    const effects=sideNote(card);
    const detail=multi?`<div class="areaTargets">${rows.map(t=>`<div><span>${forecastLetter(t)}　${t.foe.name}</span>
      <b>${t.damage}</b> <small>${hitStatus(t)}</small>${t.shield?' <i>盾−'+t.shield+'</i>':''}</div>`).join('')}</div>`:
      `<div class="oneTarget"><span>${r.foe.name}　<i>${hitStatus(r)}</i></span><span>护盾 ${r.foe.shield} → ${r.after.shield}</span></div>
       <div class="oneTarget"><span>耐久 ${r.foe.life} → ${r.after.life}</span>${hits>1?'<span>'+hitSeries(r)+'</span>':''}</div>`;
    const hint=preview?'进入子菜单选择招式':skill.universal?'无视弱点削盾':r.foe.stun&&!multi?'破盾期间伤害翻倍':'命中弱点可削盾';
    line.innerHTML=heading+result+detail+note(card.reason||effects||hint);
    return
  }
  if(care){
    const gain=Math.min(healing.tonic,care.max-care.hp);
    line.innerHTML=heading+`<div class="skillTotal">预计恢复 <b>+${gain}</b><span>上限 ${healing.tonic} 点</span></div>
      <div class="oneTarget"><span>耐久 ${care.hp} → ${care.hp+gain}</span><span>最大耐久 ${care.max}</span></div>
      <div class="oneTarget">${care.hp?'使用后剩余 '+Math.max(0,b.tonic-1)+' 瓶':'复苏后下一轮可行动'}</div>`+note('本次消耗一次行动');
    return
  }
  const help={
    boost:'本次攻击连续命中 '+(1+b.boost)+' 次。增幅加满后再次点击归零。返回主指令会取消本次增幅。',
    retreat:b.drill?'结束演练，回到对手选择。演练不会影响旅程进度。':'撤离信号域，归还本场消耗的修复液。可再次挑战。',
    cancel:b.choosing==='attack'&&b.boost?'取消本次增幅，返回主指令。不消耗行动。':'返回上一级菜单，不消耗行动。'
  };
  if(id==='cancel'&&b.choosing==='skills'&&!ui.querySelector('.skill[data-tech]:enabled')&&
    [...b.cards.values()].some(c=>commandGroup(c.skill)==='skills'&&c.mana.reason)){
    help.cancel='法力不足时，普通攻击回复 '+manaGain.attack+' MP，防护回复 '+manaGain.guard+' MP 并积攒 2 点增幅。按 Esc 返回主指令。'
  }
  const hint=card?techniqueEffect(skill):help[id];
  const extra=id==='heal'?'库存 '+b.tonic+' 瓶':
    id==='guard'?'增幅 '+unit.bp+' → '+Math.min(3,unit.bp+2):id==='supply'?
    present().map(m=>specialists[m.id].name+' +'+Math.min(healing.supply,m.max-m.hp)).join('　'):
    id==='gate'?(chosen().stun?'选取未破盾的敌人':'目标　'+chosen().name):id==='boost'?'本次消耗 '+b.boost+' 点增幅':'';
  line.innerHTML=heading+`<p class="skillHelp">${hint}</p>`+note(card?.reason||extra)
}

// Read-only reference. Dim entries stay inspectable even when their action
// button is unavailable. Choosing a row never issues a battle command.
function contactSteps(row,skill){
  const base=skill.power+(s.upgrade?modifiers.probe:0);
  return `<div class="contactSteps">${row.contacts.map((hit,j)=>{
    const mode=hit.doubled?'破盾中':skill.universal?'无视弱点':hit.effective?'克制':'未克制';
    const factor=hit.doubled?' × 2':skill.universal||hit.effective?'':' × '+Math.round(100*modifiers.offField)+'%';
    const terms=base+(hit.extra?' + '+hit.extra:'')+factor+(hit.bonus?' + '+hit.bonus:'');
    return `<div><small>第 ${j+1} 击　${mode}</small><div>${terms} → <b>${hit.dealt}</b></div>
      <small>${[hit.shatter?'击破护盾':'',hit.bonus?'标定 +'+hit.bonus:'',hit.amount>hit.dealt?'上限 '+hit.dealt:''].filter(Boolean).join(' · ')}</small></div>`
  }).join('')}</div>`
}
function detailContent(card){
  const {skill,attack,cost,reason,role}=card;
  const member=currentUnit(),spec=specialists[member.id];
  const field=skill.field?fields[skill.field].name:skill.ids?skill.ids.map(id=>specialists[id].name).join(' × '):spec.name;
  const budget=skill.ids?'双方各耗 1 增幅':skill.tech==='heal'?'消耗 1 瓶 · 剩 '+b.tonic+' 瓶':cost?'消耗 '+cost+' 增幅':'零增幅消耗';
  const price=card.mana.cost?' · '+card.mana.cost+' MP':card.mana.gain?' · 恢复 '+card.mana.gain+' MP':'';
  let body='',summary='',rule='';
  if(attack){
    const {rows,hits,damage,shield,refund}=attack;
    const split=skill.universal?'无视弱点':'命中弱点';
    summary=`<div><small>每击基础</small>${skill.power}${s.upgrade?' <i>+ '+modifiers.probe+' 探针</i>':''}</div>
      <div><small>攻击次数</small>${hits} <i>击</i></div><div><small>实际削盾</small>${shield} <i>层</i></div>
      <div><small>${skill.all?'全体合计':'预计伤害'}</small>${damage}</div>`;
    body=`<div class="damageGrid"><div class="damageHead"><span>目标</span><span>逐击伤害</span><span>护盾</span><span>耐久</span><span>合计</span></div>${rows.map(r=>{
      const f=r.foe;
      const status=f.stun?'破盾中':skill.universal?'必削盾':r.matched?'克制':'未克制';
      return `<div><span>${forecastLetter(r)}　${f.name}<small>${status}${r.broken?' · 破盾':''}${!r.after.life?' · 击退':''}</small></span>
        <span>${r.contacts.map(h=>`<b class="${h.doubled?'double':h.shatter?'crack':''}">${h.dealt}</b>`).join(' + ')}
        <small>${[r.contacts.some(h=>h.bonus)?'含标定 +'+modifiers.mark:'',r.contacts.some(h=>h.extra)?'含克制加成':'',r.contacts.some(h=>h.amount>h.dealt)?'剩余耐久封顶':''].filter(Boolean).join(' · ')}</small></span>
        <span>${f.shield} → ${r.after.shield}</span><span>${f.life} → ${r.after.life}</span><strong>${r.damage}</strong></div>`
    }).join('')}</div>`;
    if(rows.length===1)body+=contactSteps(rows[0],skill);
    const left=member.bp-cost;
    const after=Math.min(3,left+Number(refund)+Number(!cost));
    const finished=rows.every(r=>!r.after.life)&&rows.length===liveFoes().length;
    const balance=reason||finished?'':'增幅 '+member.bp+' → '+after+(refund?'（含击破返能）':'')+'。';
    rule=split+'每击削盾 '+shieldPierce(skill,rows[0].foe,member.id)+' 层。'+(skill.universal?'':'未克制按 '+Math.round(100*modifiers.offField)+'% 四舍五入。')+'破盾后续击翻倍。'+balance
  }else{
    const targets=skill.tech==='heal'?b.members:skill.tech==='supply'?present():skill.tech==='gate'?[chosen().stun?liveFoes().find(f=>!f.stun)||chosen():chosen()]:[member];
    const health=skill.tech==='supply'?healing.supply:skill.tech==='heal'?healing.tonic:0;
    const gain=targets.reduce((sum,m)=>sum+(health?Math.min(m.max-m.hp,health):0),0);
    const defense=skill.tech==='guard'?'80%':skill.tech==='supply'?'50%':'—';
    summary=`<div><small>作用目标</small>${targets.length}</div><div><small>单人恢复上限</small>${health||'—'}</div>
      <div><small>本轮减伤</small>${defense}</div><div><small>预计总恢复</small>${gain}</div>`;
    body=`<div class="damageGrid assist">${targets.map(m=>health?
      `<div><span>${specialists[m.id].name}</span><span>耐久 ${m.hp} → ${Math.min(m.max,m.hp+health)}</span><strong>+${Math.min(health,m.max-m.hp)}</strong></div>`:
      `<div><span>${m.name||spec.name}</span><span>${m===member?'增幅 '+m.bp+' → '+Math.min(3,m.bp+2):'本轮无法行动'}</span><strong>${m===member?'减伤 80%':'停钟'}</strong></div>`).join('')}</div>`
  }
  return `<div class="detailName"><h3>${skill.name}</h3><span>${role}　·　${field}</span><strong>${budget}${price}</strong></div>
    <div class="detailCondition ${reason?'red':''}">${manaBalance(card)}${reason?'暂不可用　·　'+reason+'　／　以下为条件满足时的数值':attack?'按当前目标和装备计算，击退后停止计伤。':'按队伍当前状态计算。'}</div>
    ${summary?'<div class="damageStats">'+summary+'</div>':''}${body}
    <div class="damageNotes"><div>${techniqueEffect(skill)}</div><div>${rule}</div></div>`
}
function viewTechnique(button){
  const card=b.cards.get(button?.dataset.card);
  if(!card)return;
  ui.querySelector('.detailReadout').innerHTML=detailContent(card);
  ui.querySelectorAll('[data-card]').forEach(el=>el.setAttribute('aria-pressed',el===button))
}
function openTechniques(selected){
  if(locked||!['battle','techniques'].includes(mode))return;
  const index=b.lastCommand;
  const entry=ui.querySelector(`.commands [data-id="${index}"]`)?.dataset.preview||index;
  const active=selected||(entry.startsWith('care')?'heal':entry);
  const entries=[...b.cards.values()],start=Math.max(0,entries.findIndex(c=>c.id===active));
  const close=()=>battleMenu(index),actions={close,swap:()=>compareFoe(1)};
  const list=entries.map((card,i)=>{
    const id='detail-'+i;
    actions[id]=()=>select(i,true);
    return `<button data-id="${id}" data-card="${card.id}" class="${card.reason?'unavailable':''}">
      <span>${card.skill.name}</span><small>${card.role}</small>${card.attack?'<b>'+card.attack.damage+'</b>':'<b>—</b>'}</button>`
  }).join('');
  show('techniques',frame('技能详情　·　'+specialists[currentUnit().id].name,
    `<div class="detailBody"><nav>${list}</nav><article class="detailReadout"></article></div>
    <footer>${keycap('↑')} ${keycap('↓')} 查看技能　　灰色技能可查阅　　${liveFoes().length>1&&!b.aim?`<button class="compareFoe" data-id="swap" tabindex="-1">${keycap('Q')} ${keycap('E')}　切换目标　·　${chosen().name}</button>`:''}${btn('close','返回战斗　V / Esc')}</footer>`,'techniques'),actions,close,start)
}
function compareFoe(step){
  if(mode!=='techniques'||b.aim||liveFoes().length<=1)return;
  const id=ui.querySelector('[data-card][aria-pressed=true]')?.dataset.card;
  const live=liveFoes();
  b.target=live[(live.indexOf(chosen())+step+live.length)%live.length].slot;
  b.cards=skillCards();sound.play('nav');openTechniques(id)
}
