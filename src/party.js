"use strict";
// A squad member has three boostable moves, a specialist attack, a wave and a signature.
const specialists={
  lu:{name:'陆汐',face:'luFace',job:'混合信号设计',mastery:['analog','adc','verify'],color:'#77f7ec',
    moves:[
      {tech:'bridge',name:'差分消噪',field:'analog',power:15,desc:'单体'},
      {tech:'sar',name:'逐次逼近',field:'adc',power:12,desc:'标定'},
      {tech:'assertion',name:'断言追踪',field:'verify',power:13,desc:'克制减攻'},
      {tech:'centroid',name:'共心校正',field:'layout',power:18,cost:1,pierce:2,desc:'自护'},
    ],
    signature:{cost:2,tech:'sync',name:'时钟同步',desc:'必削 2 · 自护 · 耗 2',universal:true,power:15,hits:2},
    note:'主修模拟与数据转换。逐次逼近标定敌人，队友首击多造成 8 点伤害。断言追踪克制时敌攻 −9。共心校正削盾两层并防护自身。祁砚在场时可用时钟同步。'},
  captain:{name:'辛岚',face:'captainFace',job:'电源与版图',mastery:['power','layout'],color:'#8ef3ac',
    moves:[
      {tech:'pump',name:'电荷泵',field:'power',power:11,desc:'救急 +8'},
      {tech:'switch',name:'开关阵列',field:'layout',power:11,desc:'馈能 1'},
      {tech:'route',name:'屏蔽布线',field:'backend',power:13,desc:'克制护援'},
      {tech:'zero',name:'斩波校零',field:'analog',power:16,cost:1,pierce:2,desc:'救急'},
    ],
    signature:{cost:2,tech:'supply',name:'稳压母线',desc:'群疗减伤 · 耗 2'},
    note:'主修电源与版图。电荷泵和斩波校零救急 8 / 14 点。开关阵列给队友补 1 点增幅。屏蔽布线克制时保护耐久比例最低的队员。稳压母线群疗并减伤。'},
  qi:{name:'祁砚',face:'qiFace',job:'逻辑与时序',mastery:['rtl','backend','clock'],color:'#ffd784',
    moves:[
      {tech:'phase',name:'锁相环',field:'clock',power:12,desc:'敌攻 −6'},
      {tech:'edge',name:'边沿捕获',field:'backend',power:16,desc:'强攻'},
      {tech:'fsm',name:'状态重编码',field:'rtl',power:14,desc:'克制 +5'},
      {tech:'proof',name:'形式验证',field:'verify',power:18,cost:1,pierce:2,desc:'返能'},
    ],
    signature:{cost:2,tech:'gate',name:'时钟门控',desc:'停钟单体 · 耗 2'},
    note:'主修时钟和数字前后端。锁相环降低敌攻，状态重编码克制时每击追加 5 点伤害。形式验证破盾返还 1 点增幅。时钟门控可中断单体敌人的本轮行动。'}
};
const waves={
  lu:{name:'频谱扫描',tech:'spectrum',all:true,field:'analog',power:14,cost:1,desc:'标定'},
  captain:{name:'浪涌钳位',tech:'clamp',all:true,field:'power',power:12,cost:1,desc:'减攻'},
  qi:{name:'时钟扇出',tech:'fanout',all:true,field:'clock',power:14,cost:1,pierce:2,desc:'削盾 2'}
};
function commandOrder(id){
  return [...specialists[id].moves.map(move=>move.tech),waves[id].tech,'boost','guard','heal','link',specialists[id].signature.tech]
}
const pairs=[
  {ids:['lu','captain'],name:'斩波稳零',tech:'chop',all:true,universal:true,cost:1,power:15,hits:2,desc:'全体两击 · 全队恢复 14'},
  {ids:['lu','qi'],name:'交织采样',tech:'interleave',universal:true,cost:1,power:18,hits:4,desc:'单体四击 · 必削盾'},
  {ids:['captain','qi'],name:'多相降压',tech:'buck',all:true,universal:true,cost:1,power:26,pierce:2,desc:'全体削盾 2 · 全队减伤 50%'}
];
function partnerFor(link){
  const who=currentUnit().id;
  return link.ids.includes(who)&&b.members.find(m=>m.id!==who&&link.ids.includes(m.id))
}
function canLink(link){
  const partner=link&&partnerFor(link),u=currentUnit();
  return !!partner&&partner.hp>0&&!partner.used&&partner.bp>=1&&u.hp>0&&!u.used&&u.bp>=1&&!b.boost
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
function crewPanel(){
  const ids=membersAt(s.stage);
  const card=(id,i)=>{
    const spec=specialists[id];
    return `<article style="--tone:${spec.color}"><div class="memberPhoto" data-photo="${id}"></div>
      <h3>${spec.name}</h3><small>专精　${spec.mastery.map(key=>fields[key].short).join(' · ')}</small><p>${spec.note}</p>
      ${btn('lead'+i,(s.leader||'lu')===id?'正在领队':'由'+spec.name+'领队','lead',id===(s.leader||'lu'))}</article>`
  };
  show('crew',frame('同行队员　·　'+ids.length+' / 3',
    `<div class="roster">${ids.map(card).join('')}</div>
    <p class="orders">专精技能击破护盾返还 1 点增幅，每次行动最多返还一次。按 R 查看故障，选择队员可预选克制技能。</p>`+
    btn('back','返回手记','wide'),'large crewPanel'),{back:()=>journal(1),lead0:()=>chooseLeader(0),lead1:()=>chooseLeader(1),lead2:()=>chooseLeader(2)},()=>journal(1));
  fillPhotos()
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
  const id=button?.dataset.id||'';
  const all=id==='wave'||pairs.some(p=>p.tech===id&&p.all);
  const care=id==='heal'&&b.members.length===1?'care0':id;
  const scope=all?'all':id==='supply'?'party':care.startsWith('care')?care:'';
  ui.dataset.scope=scope;
  const pump=(id==='a'||id==='zero')&&currentUnit().id==='captain'?lowestHealth():null;
  const signal=button?.dataset.field;
  ui.querySelector('.skillDetail').textContent=button?.dataset.detail||'';
  ui.querySelectorAll('.foeCard').forEach((node,j)=>{
    const f=b.foes[j];
    const matched=signal&&f.life&&!f.stun&&(all||chosen()===f)&&faultOf(f).weak.includes(signal);
    node.classList.toggle('matched',!!matched);
    node.querySelectorAll('.fieldTag').forEach((tag,i)=>tag.classList.toggle('highlight',!!matched&&faultOf(f).weak[i]===signal))
  });
  ui.querySelectorAll('.member').forEach((node,i)=>{
    const m=b.members[i];
    const amount=scope==='care'+i?healing.tonic:m===pump?(id==='zero'?healing.zero:healing.pump):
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
function battleMenu(idx=0){
  const unit=currentUnit(),spec=specialists[unit.id],target=chosen(),wave=waves[unit.id];
  const links=pairs.filter(pair=>partnerFor(pair));
  const move=(id,ic,name,desc,off=false)=>btn(id,icon(ic)+`<span>${name}<small>${desc}</small></span>`,'skill',off);
  const roster=b.members.map((m,j)=>{
    const role=specialists[m.id],on=m===unit,flag=!m.hp?'倒下':m.used?m.guard?'防护':'已动':on?'行动':'待命';
    const expected=liveFoes().reduce((sum,f)=>sum+(threatened(f).includes(m)?intent(f,m):0),0);
    const bars=`<div class="unitLine"><i>${j+1}</i><b>${role.name}</b><em>${flag}</em></div>
      <div class="unitHealth" data-hp="${m.hp}">${m.hp} / ${m.max}</div>${bar(m.hp,m.max,'')}
      <div class="points">${[0,1,2].map(i=>`<i class="gem ${on&&i<b.boost?'spending':i<m.bp?'lit':''}"></i>`).join('')}${expected?'<strong>受袭 −'+expected+'</strong>':''}</div>`;
    return `<button class="member ${on?'active':''} ${m.used?'spent':''} ${!m.hp?'down':''}" style="--tone:${role.color}" data-id="unit${j}" aria-label="${role.name} ${flag}" ${m.used||!m.hp||on||b.choosing?'disabled':''}><div data-photo="${m.id}"></div>${bars}</button>`
  }).join('');
  const skill=spec.signature,requires=unit.id==='lu'&&!b.members.some(m=>m.id==='qi'&&m.hp),limit=unit.id==='qi'&&target.stun;
  const unavailable=!links.length?'缺少队友':!unit.bp?'增幅不足':links.some(canLink)?'双人 · 各耗 1':'需队友待命蓄能';
  const attack=(action,m)=>{
    const field=fields[m.field],cost=m.cost||0;
    const hits=liveFoes().filter(f=>(m.all||f===target)&&!f.stun&&matchesFault(f,m));
    const disabled=cost&&(unit.bp<cost||b.boost>0);
    const desc=disabled&&b.boost?'先取消增幅':field.short+' · '+(m.all?'全体':m.desc)+(cost?' · 1点':'');
    const mastery=spec.mastery.includes(m.field);
    const effect=m.all?'全体 · '+m.desc:m.desc;
    const detail=field.name+(mastery?' ★':'')+'　'+(hits.length?
      (m.all?'克制 '+hits.length+' 体':'克制')+' · 削盾 '+(m.pierce||1)*(cost?1:1+b.boost)+(mastery||m.tech==='proof'?' · 击破返能':''):
      !m.all&&target.stun?'破盾中 · 伤害翻倍':'未克制 · 无法削盾');
    return `<button data-id="${action}" data-field="${m.field}" data-detail="${detail}" class="skill ${hits.length?'effective':''}" style="--sigil:${field.color}"
      title="${field.name} · ${effect} · 每击克制削盾 ${m.pierce||1}${hits.length?' · 克制 '+hits.map(f=>f.name).join('、'):''}" ${disabled?'disabled':''}>
      ${icon(m.all?'array':field.glyph)}<span>${m.name}<small>${desc}</small></span></button>`
  };
  const [a,d,third,finisher]=spec.moves;
  let kit=attack('a',a)+attack('d',d)+attack(third.tech,third)+attack(finisher.tech,finisher)+attack('wave',wave)+
    move('boost','burst','增幅 ×'+(1+b.boost),b.boost===unit.bp?'再次点击归零':'前三招追加攻击',!unit.bp)+
    move('guard','shield','防护','减伤 80% · 蓄 2')+
    move('heal','bottle','修复液 ×'+b.tonic,'恢复 '+healing.tonic+' · 可复苏',!b.tonic||!b.members.some(m=>m.hp<m.max))+
    move('link','duo','联携技',unavailable,!links.some(canLink))+
    move(skill.tech,'chip',skill.name,requires?'需要祁砚在场':limit?'目标已中断':skill.desc,requires||limit||unit.bp<2||b.boost>0);
  const cancel=move('cancel','back','取消','返回指令');
  const linking=b.choosing==='link';
  if(linking)kit=links.map(l=>{
    const m=partnerFor(l),why=!m.hp?'倒下':m.used?'本轮已动':!m.bp?'增幅不足':'';
    return move(l.tech,'duo',l.name+' · '+specialists[m.id].name,why||l.desc,!canLink(l))
  }).join('')+cancel;
  else if(b.choosing)kit=b.members.map((m,i)=>move('care'+i,'bottle',specialists[m.id].name,(m.hp?'恢复 ':'复苏至 ')+Math.min(healing.tonic,m.max-m.hp),m.hp>=m.max)).join('')+cancel;
  const controls={a:()=>strike(a),d:()=>strike(d),[third.tech]:()=>strike(third),[finisher.tech]:()=>strike(finisher),
    [skill.tech]:()=>strike(skill),guard:()=>strike({tech:'guard'}),scan:faultReport,
    wave:()=>strike(wave),link:()=>{b.choosing='link';battleMenu()},
    boost:()=>{b.boost=(b.boost+1)%(unit.bp+1);battleMenu(commandOrder(unit.id).indexOf('boost'))},
    heal:()=>{if(b.members.length===1)return strike({tech:'heal'},0);b.choosing='heal';battleMenu()},
    cancel:()=>{b.choosing=false;battleMenu(commandOrder(unit.id).indexOf(linking?'link':'heal'))},retreat};
  b.members.forEach((m,i)=>{
    controls['unit'+i]=()=>selectUnit(i);
    controls['care'+i]=()=>{if(b.choosing&&m.hp<m.max){b.choosing=false;strike({tech:'heal'},i)}}
  });
  for(const link of links)controls[link.tech]=()=>strike(link);
  const row=b.foes.map((f,i)=>{
    controls['mark'+i]=controls['foe'+i]=()=>selectFoe(i);
    return `<button class="foeCard ${f===target?'aimed':''}" data-id="foe${i}" aria-pressed="${f===target}" ${!f.life||b.choosing==='heal'?'disabled':''}>${foeInfo(f)}</button>`
  }).join('');
  const markers=liveFoes().map(f=>`<button data-id="mark${f.slot}" class="pickFoe ${f===target?'aimed':''}" tabindex="-1" aria-label="锁定${f.name}" ${b.choosing==='heal'?'disabled':''}><i>${'ABC'[f.slot]}</i></button>`).join('');
  const hints=[target.mark?'已标定 +8':'',b.wall?'稳压 50%':'',b.rescue?'西堤稳压':''].filter(Boolean);
  show('battle',`<div class="battleShade"></div>
    <div class="turn"><span>${b.drill?'演练':'回合'}</span><b>${String(b.turn).padStart(2,'0')}</b></div>
    ${b.choosing?'':btn('scan',icon('focus')+' 故障分析 '+keycap('R'),'scanButton')}
    <div class="enemyRow">${row}</div><div class="targets">${markers}</div>
    <div class="party">${roster}</div>
    <div class="commands ${b.choosing?'subMenu':''}">${kit}</div>
    <div class="combatLog" style="--tone:${spec.color}"><div style="color:var(--tone)">${icon('star')}　${spec.name}<small>${spec.job}　·　增幅 ${unit.bp}</small></div>
    <p>${linking?'两人各用 1 点增幅与一次行动。联携无视弱点削盾。':b.choosing?'为谁使用修复液？倒下的同伴可被唤醒。':b.msg}</p>
    <div class="skillDetail"></div><small><span class="lockedTarget">${b.choosing==='heal'?'选择治疗对象':keycap('Q')+' '+keycap('E')+'　'+target.name}</span><span class="allTargets">${icon('array')} 敌方全体</span><span class="allAllies">${icon('team')} 我方全体</span>${hints.length?'　'+hints.join('　'):''}</small>${btn('retreat','撤离　Esc','retreat')}</div>`,
    controls,b.choosing?controls.cancel:retreat,0);
  // Put selectable commands first in keyboard order, independently of party size.
  ui.prepend(ui.querySelector('.commands'));fillPhotos();
  b.picks=[...ui.querySelectorAll('.pickFoe')];placeFoeButtons();
  const cmd=ui.querySelectorAll('.commands button')[idx];
  select(Math.max(0,focusables().indexOf(cmd)),true)
}
function selectUnit(i){
  const m=b.members[i];if(i===b.active||!m?.hp||m.used||locked||b.choosing)return;
  b.active=i;b.boost=0;battleMenu()
}
function selectFoe(i){
  if(locked||mode!=='battle'||b.choosing==='heal'||!b.foes[i]?.life||i===b.target)return;
  const idx=[...ui.querySelectorAll('.commands button')].findIndex(el=>el.classList.contains('sel'));
  b.target=i;battleMenu(Math.max(0,idx))
}
function cycleFoe(step){
  const live=liveFoes();
  if(live.length<2||b.choosing==='heal')return;
  const i=(live.indexOf(chosen())+step+live.length)%live.length;
  sound.play('nav');selectFoe(live[i].slot)
}
function placeFoeButtons(){
  for(const btn of b.picks||[]){
    const f=b.foes[Number(btn.dataset.id.slice(4))],p=stage3D.impactLabel(f.id);
    if(!p){btn.hidden=true;continue}
    btn.hidden=false;
    btn.style.left=p.x+'px';btn.style.top=p.y+'px';
    btn.style.width=(f.slot?147:268)+'px';
    btn.style.height=(f.slot?134:299)+'px'
  }
}
function foeInfo(f){
  const targets=threatened(f);
  const name=targets.length>1?'全队':targets.length?specialists[targets[0].id].name:'';
  const info=f.life<=0?'已击退':f.stun?'破盾 · 承伤翻倍':f.gated?'停钟 · 行动中断':
    (surge(f)?'强攻':faultOf(f).name)+' → '+name;
  return `<div><i>${'ABC'[f.slot]}</i><b>${f.name}</b><em class="${f.mark?'tagged':''}">${f.life}</em></div>${bar(f.life,f.max,'redBar')}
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
    node.classList.toggle('down',!m.hp);
    if(!liveFoes().some(f=>threatened(f).includes(m)))node.querySelector('.points strong')?.remove();
  }
}
