"use strict";
// Membership follows story milestones so an earlier save acquires the right party.
const specialists={
  lu:{name:'陆汐',face:'luFace',job:'混合信号设计',color:'#77f7ec',power:[15,12],
    moves:[['bridge','差分消噪','模拟 · 削盾 1'],['sar','逐次逼近','数字 · 标定目标'],['sync','时钟同步','必削 2 · 自护 · 耗 2']],
    note:'差分消噪擅长打击模拟弱点。逐次逼近标定目标，下一位队友的首击额外造成 8 点伤害。与祁砚同步能跨弱点削盾两次，并使自己本轮减伤 80%。'},
  captain:{name:'辛岚',face:'captainFace',job:'电源管理',color:'#8ef3ac',power:[11,11],
    moves:[['pump','电荷泵','模拟 · 救急 +8'],['switch','开关阵列','数字 · 馈能 1'],['supply','稳压母线','全队治疗与减伤 · 耗 2']],
    note:'电荷泵为耐久比例最低的在场队员恢复 8 点。开关阵列给增幅最少的另一位队员 1 点增幅。稳压母线让在场队友各恢复 18 点，本轮全队减伤 50%。'},
  qi:{name:'祁砚',face:'qiFace',job:'数字时序',color:'#ffd784',power:[12,16],
    moves:[['phase','锁相环','模拟 · 敌攻 −6'],['edge','边沿捕获','数字 · 强攻'],['gate','时钟门控','停钟单体 · 耗 2']],
    note:'锁相环使敌人本轮每次伤害降低 6 点。边沿捕获擅长打击数字弱点。时钟门控使选中的敌人本轮无法行动，不能在破盾期间使用。'}
};
const waves={
  lu:{name:'频谱扫描',tech:'spectrum',all:true,element:0,power:14,desc:'全体模拟 · 标定'},
  captain:{name:'浪涌钳位',tech:'clamp',all:true,element:0,power:12,desc:'全体模拟 · 敌攻 −6'},
  qi:{name:'时钟扇出',tech:'fanout',all:true,element:1,power:14,pierce:2,desc:'全体数字 · 削盾 2'}
};
const pairs=[
  {ids:['lu','captain'],name:'斩波稳零',tech:'chop',all:true,element:2,power:15,hits:2,desc:'全体两击 · 全队恢复 14'},
  {ids:['lu','qi'],name:'交织采样',tech:'interleave',element:2,power:18,hits:4,desc:'单体四击 · 必削盾'},
  {ids:['captain','qi'],name:'多相降压',tech:'buck',all:true,element:2,power:26,pierce:2,desc:'全体削盾 2 · 全队减伤 50%'}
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
  sound.play('nav');
  if(mode==='crew')toMap();
  toast(specialists[id].name+'领队　·　'+specialists[id].job)
}
function crewPanel(){
  const ids=membersAt(s.stage);
  const card=(id,i)=>{
    const spec=specialists[id];
    return `<article style="--tone:${spec.color}"><div class="memberPhoto" data-photo="${id}"></div>
      <h3>${spec.name}</h3><small>${spec.job}</small><p>${spec.note}</p>
      ${btn('lead'+i,(s.leader||'lu')===id?'正在领队':'由'+spec.name+'领队','lead',id===(s.leader||'lu'))}</article>`
  };
  show('crew',frame('同行队员　·　'+ids.length+' / 3',
    `<div class="roster">${ids.map(card).join('')}</div>
    <p class="orders">Q / E 选敌，1 至 3 选队员。群攻消耗 1 点增幅。两位待命队员可各花 1 点增幅与一次行动发动联携，无视弱点削盾。</p>`+
    btn('back','返回手记','wide'),'large crewPanel'),{back:()=>journal(1),lead0:()=>chooseLeader(0),lead1:()=>chooseLeader(1),lead2:()=>chooseLeader(2)},()=>journal(1));
  fillPhotos()
}
function fillPhotos(){
  for(const box of ui.querySelectorAll('[data-photo]')){
    const photo=img[specialists[box.dataset.photo].face].cloneNode();photo.alt='';box.append(photo)
  }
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
  const skill=spec.moves[2],requires=unit.id==='lu'&&!b.members.some(m=>m.id==='qi'&&m.hp),limit=unit.id==='qi'&&target.stun;
  const unavailable=!links.length?'缺少队友':!unit.bp?'增幅不足':links.some(canLink)?'双人 · 各耗 1':'需队友待命蓄能';
  let kit=move('a','wave',...spec.moves[0].slice(1))+move('d','pulse',...spec.moves[1].slice(1))+
    move('wave','array',wave.name,wave.desc+' · 耗 1',unit.bp<1||b.boost>0)+
    move(skill[0],'chip',skill[1],requires?'需要祁砚在场':limit?'目标已中断':skill[2],requires||limit||unit.bp<2||b.boost>0)+
    move('boost','burst','增幅 ×'+(1+b.boost),b.boost===unit.bp?'再次点击归零':'追加一次攻击',!unit.bp)+
    move('guard','shield','防护','减伤 80% · 蓄 2')+
    move('heal','bottle','修复液 ×'+b.tonic,'恢复 65 · 可复苏',!b.tonic||!b.members.some(m=>m.hp<m.max))+
    move('link','duo','联携技',unavailable,!links.some(canLink));
  const cancel=move('cancel','back','取消','返回指令');
  const linking=b.choosing==='link';
  if(linking)kit=links.map(l=>{
    const m=partnerFor(l),why=!m.hp?'倒下':m.used?'本轮已动':!m.bp?'增幅不足':'';
    return move(l.tech,'duo',l.name+' · '+specialists[m.id].name,why||l.desc,!canLink(l))
  }).join('')+cancel;
  else if(b.choosing)kit=b.members.map((m,i)=>move('care'+i,'bottle',specialists[m.id].name,(m.hp?'恢复 ':'复苏至 ')+Math.min(65,m.max-m.hp),m.hp>=m.max)).join('')+cancel;
  const controls={a:()=>strike(0),d:()=>strike(1),[skill[0]]:()=>strike(2),guard:()=>strike(3),
    wave:()=>strike(5),link:()=>{b.choosing='link';battleMenu()},
    boost:()=>{b.boost=(b.boost+1)%(unit.bp+1);battleMenu(4)},
    heal:()=>{if(b.members.length===1)return strike(4,0);b.choosing='heal';battleMenu()},
    cancel:()=>{b.choosing=false;battleMenu(linking?7:6)},retreat};
  b.members.forEach((m,i)=>{
    controls['unit'+i]=()=>selectUnit(i);
    controls['care'+i]=()=>{if(b.choosing&&m.hp<m.max){b.choosing=false;strike(4,i)}}
  });
  for(const link of links)controls[link.tech]=()=>strike(6,b.active,link);
  const row=b.foes.map((f,i)=>{
    controls['mark'+i]=controls['foe'+i]=()=>selectFoe(i);
    return `<button class="foeCard ${f===target?'aimed':''}" data-id="foe${i}" aria-pressed="${f===target}" ${!f.life||b.choosing==='heal'?'disabled':''}>${foeInfo(f)}</button>`
  }).join('');
  const markers=liveFoes().map(f=>`<button data-id="mark${f.slot}" class="pickFoe ${f===target?'aimed':''}" tabindex="-1" aria-label="锁定${f.name}" ${b.choosing==='heal'?'disabled':''}><i>${'ABC'[f.slot]}</i></button>`).join('');
  const hints=[target.mark?'已标定 +8':'',b.wall?'稳压 50%':'',b.rescue?'西堤稳压':''].filter(Boolean);
  show('battle',`<div class="battleShade"></div>
    <div class="turn">${b.drill?'演练':'回合'}　${String(b.turn).padStart(2,'0')}</div>
    <div class="enemyRow">${row}</div><div class="targets">${markers}</div>
    <div class="party">${roster}</div>
    <div class="commands ${b.choosing?'subMenu':''}">${kit}</div>
    <div class="combatLog"><div style="color:${spec.color}">${icon('star')}　${spec.name}<small>${spec.job}　·　增幅 ${unit.bp}</small></div>
    <p>${linking?'两人各用 1 点增幅与一次行动。联携无视弱点削盾。':b.choosing?'为谁使用修复液？倒下的同伴可被唤醒。':b.msg}</p>
    <small>${'Q / E　'+target.name+(hints.length?'　'+hints.join('　'):'')}</small>${btn('retreat','撤离　Esc','retreat')}</div>`,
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
    (surge(f)?'强攻':f.stat)+' → '+name;
  return `<div><i>${'ABC'[f.slot]}</i><b>${f.name}</b><em>${f.life}</em></div>${bar(f.life,f.max,'redBar')}
    <div class="weakness">${icon('shield')} ${f.shield}　${f.weak?'数字':'模拟'}${f.mark?' · 标定':''}</div>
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
