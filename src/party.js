"use strict";
// Each starting kit is extended by one field technique during the prologue.
const specialists={
  lu:{maxMp:24,name:'陆汐',face:'luFace',job:'混合信号设计',mastery:['analog','custom'],color:'#77f7ec',
    moves:[
      {tech:'bridge',name:'差分消噪',field:'analog',power:15,desc:'单体'},
      {tech:'sar',name:'逐次逼近',field:'custom',power:12,desc:'标定'},
      {tech:'latch',name:'动态锁存',field:'custom',power:13,desc:'克制减攻'},
      {tech:'zero',mp:5,name:'斩波校零',field:'analog',power:16,cost:1,pierce:2,desc:'救急'},
    ],
    signature:{cost:2,tech:'sync',mp:10,name:'双相采样',field:'custom',desc:'削盾并自护',universal:true,power:15,hits:2},
    note:'在模拟前端和晶体管级数字电路之间工作。用逐次逼近逻辑标定目标，队友首击追加 8 点。动态锁存克制时敌攻 −9，斩波校零救急 14 点。'},
  captain:{maxMp:28,name:'辛岚',face:'captainFace',job:'模拟电源设计',mastery:['power'],color:'#8ef3ac',
    moves:[
      {tech:'pump',name:'电荷泵',field:'power',power:11,desc:'救急 +8'},
      {tech:'switch',name:'开关稳压',field:'power',power:11,desc:'馈能 1'},
      {tech:'limit',name:'折返限流',field:'power',power:13,desc:'克制护援'},
      {tech:'compensate',mp:6,name:'环路补偿',field:'power',power:17,cost:1,pierce:2,desc:'自护'},
    ],
    signature:{cost:2,tech:'supply',mp:12,name:'稳压母线',field:'power',desc:'群疗减伤'},
    note:'专攻模拟电路中的电源分支。电荷泵救急 8 点，开关稳压为队友补充增幅。折返限流克制时保护耐久比例最低的队员，环路补偿为自己提供防护。'},
  qi:{maxMp:22,name:'祁砚',face:'qiFace',job:'数字电路设计',mastery:['rtl','backend'],color:'#ffd784',
    moves:[
      {tech:'handshake',name:'握手同步',field:'rtl',power:12,desc:'敌攻 −6'},
      {tech:'edge',name:'时序收敛',field:'backend',power:16,desc:'强攻'},
      {tech:'fsm',name:'状态重编码',field:'rtl',power:14,desc:'克制 +5'},
      {tech:'route',mp:5,name:'屏蔽布线',field:'backend',power:18,cost:1,pierce:2,desc:'护援'},
    ],
    signature:{cost:2,tech:'gate',mp:9,name:'时钟门控',field:'rtl',desc:'停钟单体'},
    note:'前端设计状态机和跨域握手，后端负责时序与布线。状态重编码克制时每击追加 5 点。屏蔽布线克制时保护耐久比例最低的队员。'}
};
// Derived from story checkpoints so resumed saves and drills need no migration.
const discoveries={
  captain:{tech:'reserve',name:'储能回灌',field:'power',power:14,mp:7,cost:1,desc:'回灌',
    milestone:'装入储能电容',ready:s=>s.pump>=2||s.stage>=3,transfer:5,brief:'为法力缺口最大的队友回 5 MP'},
  lu:{tech:'edges',name:'双沿采样',field:'custom',power:10,hits:2,mp:6,cost:1,desc:'两击',
    milestone:'校准四位阈值',ready:s=>s.stage>=5,brief:'命中两次，为队友留下标定'},
  qi:{tech:'dedup',name:'帧号比对',field:'rtl',power:17,mp:6,cost:1,desc:'削盾',
    milestone:'接通三座晶柱',ready:s=>s.stage>=6,brief:'克制且有队友标定时削盾 3 层'}
};
function learnedMove(id,state=s){
  const skill=discoveries[id];
  return skill.ready(state)?skill:null
}
const waves={
  lu:{name:'频谱扫描',tech:'spectrum',mp:8,all:true,field:'analog',power:14,cost:1,desc:'标定'},
  captain:{name:'浪涌钳位',tech:'clamp',mp:8,all:true,field:'power',power:12,cost:1,desc:'减攻'},
  qi:{name:'时钟扇出',tech:'fanout',mp:7,all:true,field:'backend',power:14,cost:1,pierce:2,desc:'削盾 2'}
};
// Zero fixed BP cost single-target moves share the boost control. Fixed-cost techniques
// and electives use the same grouping in the deck and the fault report.
const canSwitchUnit=()=>!b.aim&&(!b.choosing||['attack','skills'].includes(b.choosing));
const commandGroup=skill=>skill.ids?'link':skill.cost?'skills':'attack';
function preselectTechnique(tech){
  const card=[...skillCards().values()].find(c=>c.skill.tech===tech);
  b.choosing=commandGroup(card.skill);
  battleMenu(card.id)
}
const pairs=[
  {ids:['lu','captain'],name:'斩波稳零',tech:'chop',mp:7,all:true,universal:true,cost:1,power:15,hits:2,desc:'全体两击 · 全队恢复 14'},
  {ids:['lu','qi'],name:'交织采样',tech:'interleave',mp:6,universal:true,cost:1,power:18,hits:4,desc:'单体四击 · 必削盾'},
  {ids:['captain','qi'],name:'多相降压',tech:'buck',mp:7,all:true,universal:true,cost:1,power:26,pierce:2,desc:'全体削盾 2 · 全队减伤 50%'}
];
function partnerFor(link){
  const who=currentUnit().id;
  return link.ids.includes(who)&&b.members.find(m=>m.id!==who&&link.ids.includes(m.id))
}
// One transaction per confirmed action, even with multiple hits or targets.
const manaGain={attack:3,guard:8};
function manaPlan(skill,actor=currentUnit(),partner=skill.ids&&partnerFor(skill)){
  const cost=skill.mp||0;
  const gain=skill.tech==='guard'?manaGain.guard:skill.field&&!cost?manaGain.attack:0;
  const rows=(partner?[actor,partner]:[actor]).map(m=>({
    id:m.id,before:m.mp,after:Math.min(m.maxMp,m.mp+gain-cost)
  }));
  // Use missing MP rather than a percentage. Ties follow party order.
  if(skill.transfer){
    const allies=present().filter(m=>m!==actor&&m.mp<m.maxMp);
    const target=allies.sort((a,b)=>(b.maxMp-b.mp)-(a.maxMp-a.mp))[0];
    if(target)rows.push({id:target.id,before:target.mp,after:Math.min(target.maxMp,target.mp+skill.transfer)})
  }
  const short=rows.filter(r=>r.after<0);
  const who=short.length===2?'双方':partner&&short.length?specialists[short[0].id].name:'';
  return {cost,gain,rows,reason:short.length?who+'法力不足':''}
}
function canLink(link){
  const partner=link&&partnerFor(link),u=currentUnit();
  return !!partner&&partner.hp>0&&!partner.used&&partner.bp>=1&&u.hp>0&&!u.used&&u.bp>=1&&!b.boost&&!manaPlan(link,u,partner).reason
}
function membersAt(stage){
  return ['lu',...(stage>=2?['captain']:[]),...(stage>=3?['qi']:[])]
}
function chooseLeader(i){
  const id=membersAt(s.stage)[i];
  if(!id||locked)return;
  s.leader=id;
  ui.querySelectorAll('.leaders button').forEach((button,j)=>button.setAttribute('aria-pressed',j===i));
  sound.play('nav');
  if(mode==='crew')toMap();
  toast(specialists[id].name+'领队　·　'+specialists[id].job)
}
function crewPanel(focus){
  const ids=membersAt(s.stage),commands={back:()=>journal(1)};
  const unlocked=s.stage>=studyStage;
  const card=(id,i)=>{
    const spec=specialists[id],extra=elective(id),move=discoveries[id],known=learnedMove(id);
    commands['lead'+i]=()=>chooseLeader(i);
    if(unlocked)commands['learn-'+id]=()=>studyMenu(id);
    const badge=unlocked?(extra?'已研习 · '+extra.name:'跨专业研习　＋'):'栈桥战后开放研习';
    return `<article style="--tone:${spec.color}"><div class="memberPhoto" data-photo="${id}"></div>
      <h3>${spec.name} <small class="mpCapacity">MP ${spec.maxMp}</small></h3><small class="expertise" aria-label="本职专精">${spec.mastery.map(key=>fieldBadge(key,true)).join('')}</small><p>${spec.note}</p>
      <div class="fieldLesson ${known?'known':''}"><b>${icon(known?'check':'clock')} ${move.name}</b><small>${known?move.brief:move.milestone+'后领悟'}</small></div>
      ${btn('lead'+i,(s.leader||'lu')===id?'正在领队':'由'+spec.name+'领队','lead',id===(s.leader||'lu'))}
      ${btn('learn-'+id,icon('book')+' '+badge,'learn',!unlocked)}</article>`
  };
  show('crew',frame('同行队员　·　'+ids.length+' / 3',
    `<div class="roster">${ids.map(card).join('')}</div>
    <p class="orders">专精技能击破护盾返还 1 点增幅，每次行动最多返还一次。按 R 查看故障，选择队员可预选克制技能。</p>`+
    btn('back','返回手记','wide'),'large crewPanel'),commands,commands.back);
  fillPhotos();
  if(focus)select(Math.max(0,focusables().findIndex(node=>node.dataset.id==='learn-'+focus)),true)
}
function fillPhotos(){
  for(const box of ui.querySelectorAll('[data-photo]')){
    const photo=img[specialists[box.dataset.photo].face].cloneNode();photo.alt='';box.append(photo)
  }
}
// Share recovery amounts and targeting with the combat resolution code.
const healing={tonic:65,zero:14,supply:18,chop:14,pump:8};
const lowestHealth=()=>present().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
function previewCommand(button){
  if(button&&!button.classList.contains('skill'))return;
  if(button)b.lastCommand=button.dataset.id;
  const id=button?.dataset.preview||button?.dataset.id||'';
  updateBattlePreview(id,!!button?.dataset.preview)
}
function manaBar(m){
  return `<span class="manaDelta"></span><div class="unitMana" data-mp="${m.mp}">${m.mp} / ${m.maxMp}</div>
    <div class="manaTrack"><i style="width:${m.mp/m.maxMp*100}%"></i><span></span></div>`
}
function showManaChange(node,m,rows){
  const row=rows?.find(r=>r.id===m.id);
  if(!row||row.before===row.after){
    delete node.dataset.mana;
    return
  }
  const change=row.after-row.before;
  node.dataset.mana=(change>0?'+':'−')+Math.abs(change);
  node.querySelector('.manaDelta').textContent=node.dataset.mana;
  node.style.setProperty('--changeStart',100*Math.min(row.before,row.after)/m.maxMp+'%');
  node.style.setProperty('--changeWidth',100*Math.abs(change)/m.maxMp+'%')
}
function updateBattlePreview(id,preview=false){
  const card=b.cards.get(id);
  previewSkill(id,preview);
  const all=card?.skill.all;
  const care=id==='heal'&&b.members.length===1?'care0':id;
  const scope=all?'all':id==='supply'?'party':care.startsWith('care')?care:'';
  ui.dataset.scope=scope;
  const healTech=card?.skill.tech;
  const pump=healTech==='pump'||healTech==='zero'?lowestHealth():null;
  const signal=card?.skill.field;
  ui.querySelectorAll('.foeCard').forEach((node,j)=>{
    const f=b.foes[j];
    const matched=signal&&f.life&&!f.stun&&(all||chosen()===f)&&faultOf(f).weak.includes(signal);
    node.classList.toggle('matched',!!matched);
    node.querySelectorAll('.fieldTag').forEach((tag,i)=>tag.classList.toggle('highlight',!!matched&&faultOf(f).weak[i]===signal))
  });
  ui.querySelectorAll('.member').forEach((node,i)=>{
    const m=b.members[i];
    showManaChange(node,m,card?.reason?null:card?.mana.rows);
    const amount=scope==='care'+i?healing.tonic:m===pump?healing[healTech]:
      m.hp&&(id==='supply'||id==='chop')?healing[id]:0;
    const gain=Math.min(m.max-m.hp,amount);
    if(gain){
      node.dataset.gain='+'+gain;
      node.style.setProperty('--recovered',(m.hp+gain)/m.max*100+'%');
    }else{
      delete node.dataset.gain;
      node.style.removeProperty('--recovered');
    }
  })
}
function battleMenu(preferred=''){
  const unit=currentUnit(),spec=specialists[unit.id],target=chosen(),group=b.choosing;
  b.cards=skillCards();
  const cards=[...b.cards.values()];
  const moves=cards.filter(c=>c.skill.field||c.skill.ids);
  const options=type=>moves.filter(c=>commandGroup(c.skill)===type);
  const links=options('link');
  const switching=canSwitchUnit(),aim=b.aim;
  const selected=selectedSlots();
  const side=aim?.friendly?b.members:b.foes;
  b.aimedIds=selected.map(i=>side[i].id);
  const controls={scan:faultReport,details:openTechniques,history:openBattleHistory};
  const roster=b.members.map((m,j)=>{
    const eligible=aim?.friendly&&!aim.all&&aim.slots.includes(j);
    controls['unit'+j]=eligible?()=>aimAt(j):()=>selectUnit(j);
    const role=specialists[m.id],on=m===unit,flag=!m.hp?'倒下':m.used?m.guard?'防护':'已动':on?'行动':'待命';
    const expected=liveFoes().reduce((sum,f)=>sum+(threatened(f).includes(m)?intent(f,m):0),0);
    const bars=`<div class="unitLine"><i>${j+1}</i><b>${role.name}</b><em>${flag}</em></div>
      <div class="unitHealth" data-hp="${m.hp}">${m.hp} / ${m.max}</div>${bar(m.hp,m.max,'')}${manaBar(m)}
      <div class="points">${[0,1,2].map(i=>`<i class="gem ${on&&i<b.boost?'spending':i<m.bp?'lit':''}"></i>`).join('')}${expected?'<strong>受袭 −'+expected+'</strong>':''}</div>`;
    return `<button class="member ${aim?.friendly&&selected.includes(j)?'recipient':''} ${on?'active':''} ${m.used?'spent':''} ${!m.hp?'down':''}" style="--tone:${role.color}" data-id="unit${j}" aria-label="${role.name} ${flag} 耐久 ${m.hp} / ${m.max} 法力 ${m.mp} / ${m.maxMp} 增幅 ${m.bp}" ${aim?'tabindex="-1"':''} ${!eligible&&(m.used||!m.hp||on||!switching)?'disabled':''}><div data-photo="${m.id}"></div>${bars}</button>`
  }).join('');
  const tiles=[];
  const add=(id,ic,name,desc,action,{off=false,preview='',style='',cls='',damage='',attr=''}={})=>{
    controls[id]=action;
    tiles.push(`<button data-id="${id}" class="skill ${cls}" ${preview?'data-preview="'+preview+'"':''} ${attr} ${style?'style="--sigil:'+style+'"':''} ${off?'disabled':''}>
      ${icon(ic)}<span>${name}${damage}<small>${desc}</small></span></button>`)
  };
  const enter=type=>{b.choosing=type;battleMenu()};
  const cancel=()=>{
    if(aim)return cancelAim();
    if(group==='attack')b.boost=0;
    b.choosing=false;
    battleMenu(group)
  };
  if(aim){
    tiles.push(targetDeck(controls))
  }else if(!group){
    const category=(id,ic,title,desc,style)=>{
      const list=options(id),first=list.find(c=>!c.reason);
      const off=id==='link'&&!first;
      add(id,ic,title,desc,()=>enter(id),{preview:first?.id||list[0]?.id,style,off,cls:'branch'})
    };
    category('attack','wave','攻击','普攻回 '+manaGain.attack+' MP · 可增幅','#79eee0');
    category('skills','chip','技能','专业技 · 群攻 · 绝技','#ffd28a');
    add('items','bottle','物品','修复液 × '+b.tonic,()=>enter('items'),{style:'#a5e9ae',cls:'branch',preview:'heal'});
    const linkHint=links.some(c=>!c.reason)?'双人 · 各耗增幅与 MP':
      links.find(c=>c.reason===c.mana.reason)?.reason||links[0]?.reason||'缺少队友';
    category('link','duo','联携',linkHint,'#d7b6ff');
    add('guard','shield','防护','减伤 80% · 回 '+manaGain.guard+' MP',()=>strike({tech:'guard'}));
    add('retreat','pennant','逃跑',b.drill?'结束本场演练':'撤离信号域',retreat,{style:'#ffb59e',cls:'branch'})
  }else{
    if(group==='items'){
      const card=b.cards.get('heal');
      add('heal','bottle','修复液 × '+b.tonic,card.reason||'恢复 '+healing.tonic+' 点耐久 · 可复苏',()=>beginAim('heal'),{off:!!card.reason,cls:'branch'})
    }else{
      for(const card of options(group)){
        const {id,skill:m,reason,role}=card;
        const field=fields[m.field],partner=m.ids&&partnerFor(m);
        const effective=card.attack?.rows.some(r=>r.matched);
        const description=partner||role==='绝技'?m.desc:
          role==='选修'?'选修 · '+field.short:field.short+' · '+(m.all?'全体':m.desc);
        const price=card.mana.cost;
        const resource=price?`<em class="mpPrice">${partner?'各 ':''}${price} MP</em>`:'';
        const desc=(reason||description+(m.cost?' · '+(partner?'各':'')+m.cost+' 增幅':''))+resource;
        const name=m.name+(partner?' · '+specialists[partner.id].name:'');
        add(id,partner?'duo':m.all?'array':role==='绝技'?'chip':field.glyph,name,desc,()=>beginAim(id),{
          off:!!reason,style:field?.color,damage:damageLine(card),
          cls:(role==='选修'?'elective ':role==='领悟'?'learnedSkill ':'')+(effective?'effective':''),
          attr:`${card.mana.reason?'data-short="true" ':''}data-tech="${m.tech}"${field?' data-field="'+m.field+'"':''}`
        })
      }
      if(group==='attack')add('boost','burst','增幅 ×'+(1+b.boost),!unit.bp?'增幅不足':b.boost===unit.bp?'再次点击归零':'增加一次攻击 · 耗 1 点',()=>{
        b.boost=(b.boost+1)%(unit.bp+1);battleMenu('boost')
      },{off:!unit.bp})
    }
    add('cancel','back','返回','主指令　Esc',cancel)
  }
  const kit=tiles.join('');
  const enemyPick=aim&&!aim.friendly&&!aim.all;
  const row=b.foes.map((f,i)=>{
    const on=!aim?.friendly&&selected.includes(i),enabled=enemyPick&&aim.slots.includes(i);
    if(enabled)controls['foe'+i]=()=>aimAt(i);
    return `<button class="foeCard ${on?'aimed':''} ${f.life?'living':''} ${!aim&&f===target?'previewFoe':''}" data-id="foe${i}" tabindex="-1" aria-pressed="${on}" ${enabled?'':'disabled'}>${foeInfo(f)}</button>`
  }).join('');
  const markers=targetMarkers(controls);
  const hints=[b.wall?'稳压 50%':'',b.rescue?'西堤稳压':''].filter(Boolean);
  const path=({attack:'攻击',skills:'技能',items:'物品',link:'联携'}[group]||'行动指令');
  show('battle',`<div class="battleShade"></div>
    <div class="turn"><span>${b.drill?'演练':'回合'}</span><b>${String(b.turn).padStart(2,'0')}</b></div>
    ${!switching?'':btn('scan',icon('focus')+' 故障分析 '+keycap('R'),'scanButton')}
    <div class="enemyRow">${row}</div><div class="targets">${markers}</div>
    <div class="party">${roster}</div>
    <section class="battlePanel">${battleTabs()}<div class="forecastLine" role="tabpanel" aria-label="技能详情" aria-live="polite"></div></section>
    ${aim?'':`<div class="forecastBar" style="--tone:${spec.color}">
      <strong>${icon('star')} ${spec.name}</strong><span class="mpReadout"><i></i>法力 ${unit.mp} / ${unit.maxMp}</span><span>增幅 ${unit.bp} / 3</span><b>${path}</b>
      ${hints.length?'<small>'+hints.join('　')+'</small>':''}
      <button data-id="details" tabindex="-1">${icon('book')} 技能图鉴 ${keycap('V')}</button>
    </div>`}
    <div class="commands ${aim?'targetDeck':group?'subMenu':'mainCommands'} count${tiles.length}">${kit}</div>`,
    controls,group?cancel:retreat);
  // Put selectable commands first in keyboard order, independently of party size.
  ui.prepend(ui.querySelector('.commands'));fillPhotos();
  b.picks=[...ui.querySelectorAll('.pickFoe')];placeFoeButtons();
  const buttons=[...ui.querySelectorAll('.commands button:enabled')];
  if(aim){
    b.lastCommand=aim.id;
    select(focusables().indexOf(ui.querySelector('[data-id=confirm]')),true);
    updateBattlePreview(aim.id==='heal'?'care'+aim.care:aim.id);
    return
  }
  const cmd=buttons.find(el=>el.dataset.id===preferred)||buttons[0];
  select(Math.max(0,focusables().indexOf(cmd)),true)
}
function selectUnit(i){
  const m=b.members[i];if(i===b.active||!m?.hp||m.used||locked||!canSwitchUnit())return;
  b.active=i;b.boost=0;b.choosing=false;battleMenu()
}
function placeFoeButtons(){
  for(const btn of b.picks||[]){
    const p=stage3D.impactLabel(btn.dataset.actor);
    if(!p){btn.hidden=true;continue}
    btn.hidden=false;
    btn.style.left=p.x+'px';btn.style.top=p.y+'px';
    const arrow=btn.firstElementChild;
    if(arrow){
      arrow.style.visibility=p.crown?'visible':'hidden';
      if(!p.crown)continue;
      arrow.style.left='calc(50% + '+(p.crown.x-p.x)+'px)';
      arrow.style.top='calc(50% + '+(p.crown.y-p.y-9)+'px)'
    }
  }
}
function foeInfo(f){
  const targets=threatened(f);
  const name=targets.length>1?'全队':targets.length?specialists[targets[0].id].name:'';
  const info=f.life<=0?'已击退':f.stun?'破盾 · 承伤翻倍':f.gated?'停钟 · 行动中断':
    (surge(f)?'强攻':faultOf(f).name)+' → '+name;
  return `<div><i>${'ABC'[f.slot]}</i><b>${f.name}</b><em class="${f.mark&&f.life?'tagged':''}" data-mark="${f.mark===currentUnit().id?'待队友接力':'标定 +'+modifiers.mark}">${f.life}</em></div>${bar(f.life,f.max,'redBar')}
    <div class="weakness">${icon('shield')} ${f.shield}${faultOf(f).weak.map(key=>fieldBadge(key)).join('')}</div>
    <small class="${surge(f)&&targets.length?'red':''}">${info}</small>`
}
function updateMeters(){
  ui.querySelectorAll('.foeCard').forEach((node,i)=>{
    const f=b.foes[i];node.innerHTML=foeInfo(f);node.disabled=f.life<=0;
    node.classList.toggle('attacking',b.anim?.clip.source===f.id)
  });
  for(const [i,node] of ui.querySelectorAll('.member').entries()){
    const m=b.members[i];node.querySelector('.unitHealth').textContent=m.hp+' / '+m.max;node.querySelector('.unitHealth').dataset.hp=m.hp;
    node.querySelector('.bar i').style.width=m.hp/m.max*100+'%';
    showManaChange(node,m,b.anim?.clip.mana);
    const mp=node.querySelector('.unitMana');
    if(Number(mp.dataset.mp)!==m.mp){
      mp.dataset.mp=m.mp;
      mp.textContent=m.mp+' / '+m.maxMp;
      node.querySelector('.manaTrack i').style.width=m.mp/m.maxMp*100+'%';
    }
    node.classList.toggle('down',!m.hp);
    if(!liveFoes().some(f=>threatened(f).includes(m)))node.querySelector('.points strong')?.remove();
  }
}
