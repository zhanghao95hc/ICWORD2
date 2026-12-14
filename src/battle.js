"use strict";
const enemies=[
  {name:'电光水母',pic:'jelly',life:90,shield:2,hit:13,heavy:29,prize:28,stat:'共模注入',power:'寄生耦合'},
  {name:'鸣泉赤甲',pic:'bug',life:231,shield:5,hit:31,heavy:39,prize:42,stat:'时钟毛刺',power:'建立时间违例'},
  {name:'覆潮之龙',pic:'dragon',life:423,shield:6,hit:39,heavy:52,prize:80,stat:'回授失稳',power:'环振雪崩'},
  {name:'逆流鳐',pic:'ray',life:149,shield:4,hit:23,heavy:33,prize:32,stat:'电荷倒灌',power:'电源塌陷'}
];
// Encounter identity remains stable after the original guardian falls.
const escorts={
  crab:{name:'容甲蟹',pic:'crab',stat:'电荷钳击'},
  fish:{name:'线圈鲀',pic:'fish',stat:'反冲尖峰'},
  cicada:{name:'晶振蝉',pic:'cicada',stat:'频偏振翅'},
  shell:{name:'回声螺',pic:'shell',stat:'镜像回授'}
};
const wings=[
  [['crab',24,1,5]],
  [['cicada',58,2,12],['fish',51,2,10]],
  [['shell',82,2,16],['cicada',69,3,13]],
  [['crab',32,1,7],['fish',39,1,8]]
];
function formation(i){
  const group=[enemies[i],...wings[i].map(([key,life,shield,hit])=>({...escorts[key],life,shield,hit}))];
  return group.map((spec,slot)=>({...spec,slot,id:slot?'wing'+slot:'enemy',max:spec.life,armor:spec.shield,
    phase:0,stun:false,slow:0,mark:false,gated:false}))
}
let b;
const currentUnit=()=>b.members[b.active];
const present=()=>b.members.filter(m=>m.hp>0);
const liveFoes=()=>b.foes.filter(f=>f.life>0);
const chosen=()=>b.foes[b.target];
const surge=f=>!f.slot&&b.turn%3===0;
function threatened(f){
  if(f.stun||f.gated||f.life<=0)return [];
  if(surge(f))return present();
  for(let j=0;j<b.members.length;j++){
    const m=b.members[(b.turn-1+f.slot+j)%b.members.length];
    if(m.hp)return [m]
  }
  return []
}
function intent(f,m){
  const raw=surge(f)?f.heavy-(b.i===2&&s.trim?18:0):f.hit;
  const loss=Math.ceil(Math.max(1,raw-f.slow)*(b.wall?.5:1));
  return m?.guard?Math.ceil(loss*.2):loss
}
function fight(i,drill=false){
  const e=enemies[i];
  const members=membersAt(s.stage).map(id=>{
    const max=({lu:i?114:106,captain:122,qi:97})[id]+(s.seals.length===4?25:0);
    return {id,max,hp:max,bp:1+Number(s.side===3)+Number(s.reserve==='signal'),guard:false,used:false}
  });
  b={i,e,drill,members,active:0,foes:formation(i),target:0,rescue:s.reserve==='shore',boost:0,turn:1,tonic:s.tonic,
    wall:false,choosing:false,anim:null,
    msg:['Q / E 切换目标。先用逐次逼近打容甲蟹，再用差分消噪打水母。金角标表示克制。','赤甲的关键路径太慢。用祁砚的状态重编码或边沿捕获破盾。按 R 查看对策。',s.trim?'已接入共心阵列，强攻减伤 18。护盾重组后按 R 复查故障。':'龙的故障会随护盾重组改变。每三轮强攻全队，优先清理护卫。','压降怕电源与版图，混叠怕模拟与转换。逆流鳐反击后切换故障。'][i]};
  if(drill)b.msg='Q / E 选敌，R 分析故障。金角标表示克制，命中任一弱点即可削盾。';
  land='arena';sound.set('duel');fade();battleMenu()
}
const bar=(n,max,cls)=>`<div class="bar ${cls}"><i style="width:${Math.max(0,100*n/max)}%"></i></div>`;
// Practice is entered only from the title. Use a fresh in-memory party and
// never enter the map, story reward code or either save path during the drill.
function drillsMenu(){
  land='overture';fade();sound.set('tide');
  const ids=[0,3,1,2],actions={quit:title};
  const tiles=ids.map(i=>{
    const e=enemies[i],id='drill'+i;
    actions[id]=()=>{
      s={...fresh(),stage:7,tonic:3,side:3,reserve:'signal'};
      fight(i,true)
    };
    return btn(id,`<div data-monster="${e.pic}"></div><div><small>${['潮汐港','鸣泉栈桥','天镜灯塔','潮音泵站'][i]}</small><strong>${e.name}</strong><small>${1+wings[i].length} 体　·　${e.power}</small></div>`)
  });
  show('drills',frame('战斗演练',`<p class="drillIntro">三人全员出战，初始增幅全满。演练不消耗旅程道具，也不写入存档。</p>
    <div class="drillGrid">${tiles.join('')}</div>`+btn('quit','返回标题','wide'),'large'),actions,title);
  for(const slot of ui.querySelectorAll('[data-monster]')){
    const photo=img[slot.dataset.monster].cloneNode();photo.alt='';slot.append(photo)
  }
}
function retreat(){
  if(b.drill)return confirmBox('离开演练','结束本场演练，返回对手选择。',drillsMenu,()=>battleMenu());
  confirmBox('撤离信号域','退出后可重新挑战，战斗消耗的修复液会归还。',()=>toMap(true),()=>battleMenu());
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
// Each contact commits exactly once, even if the browser throttles frames in the background.
function showContact(result,j,total){
  updateMeters();
  const results=Array.isArray(result)?result:[result];
  results.forEach((hit,i)=>{
    const wrap=document.createElement('div');wrap.className='damage '+(hit.color||'')+(opts.motion?'':' quiet');
    wrap.textContent=hit.text;
    const point=stage3D.impactLabel(hit.id);
    const offset=results.length>1?0:(j-(total-1)/2)*75;
    const wing=hit.id?.startsWith('wing');
    wrap.style.left=clamp((point?.x??(hit.id?1060:443))+offset,133,1455)+'px';
    wrap.style.top=(clamp((point?.y??430)-(wing?84:133),236,474)+(j%2)*49)+'px';
    ui.append(wrap);setTimeout(()=>wrap.remove(),635)
  });
  sound.play(results.find(r=>r.fx==='break')?.fx||results[0].fx)
}
async function perform(clip,title,onHit){
  clip.actor=currentUnit().id;
  clip.tech??=clip.kind;
  clip.targets??=[clip.actor];
  clip.fallen=[];
  ui.classList.add('resolving');
  const speed=opts.motion?1:2.3,start=performance.now();
  const badge=document.createElement('div');badge.className='techName'+(clip.counter?' hostile':'');
  badge.textContent=title;ui.append(badge);
  sound.play(clip.tech,clip.heavy);
  let next=0;
  const update=()=>{
    const t=(performance.now()-start)*.001*speed;
    while(next<clip.hits.length&&t>=clip.hits[next]){
      const result=onHit(next);
      if(!Array.isArray(result)||result.length)showContact(result,next,clip.hits.length);
      next++;
    }
    return t;
  };
  b.anim={clip,update};
  updateMeters();
  for(const mark of [...clip.hits,clip.end]){
    let left;
    while((left=mark-update())>0)await delay(Math.ceil(left*1000/speed));
  }
  b.anim=null;badge.remove();ui.classList.remove('resolving');
}
// Record each target separately. Marks, break windows and weakness changes
// belong to the damaged monster, never to the encounter as a whole.
function impact(f,base,skill,who,clip){
  const correct=matchesFault(f,skill),pierce=skill.pierce||1;
  const effective=correct&&!skill.universal&&!f.stun;
  if(effective&&skill.tech==='fsm')base+=5;
  const bonus=f.mark&&who!=='lu'?8:0;
  if(bonus)f.mark=false;
  const amount=(f.stun?2*base:correct?base:Math.round(base*.55))+bonus;
  const shatter=correct&&f.shield>0&&f.shield<=pierce;
  if(correct)f.shield=Math.max(0,f.shield-pierce);
  if(shatter){f.stun=true;f.brokenAt=b.turn}
  const dealt=Math.min(f.life,amount);
  f.life-=dealt;
  if(!f.life)clip.fallen.push(f.id);
  return {id:f.id,dealt,shatter,effective,text:(shatter&&f.life?'破盾 ':effective?'克制 ':'')+'−'+dealt,color:shatter||bonus?'gold':effective?'cyan':'',fx:shatter?'break':'hit'}
}
function restore(m,value){
  const amt=Math.min(value,m.max-m.hp);
  if(!m.hp)m.used=true;
  m.hp+=amt;
  return amt
}
async function offense(skill,partner,cost){
  const unit=currentUnit(),who=unit.id,spec=specialists[who],tech=skill.tech;
  const sync=tech==='sync',link=!!partner;
  const targets=skill.all?liveFoes():[chosen()];
  const hits=skill.hits??(skill.cost?1:1+cost);
  const digital=['rtl','backend','verify','adc'].includes(skill.field);
  const kind=link?'duet':sync?'sync':skill.all?'spread':digital?'digital':'analog';
  const clip=HD.choreography(kind,hits);
  Object.assign(clip,{tech,targets:targets.map(f=>f.id),partner:partner?.id||(sync?'qi':null)});
  const label=skill.name;
  const name=partner?spec.name+' × '+specialists[partner.id].name:spec.name;
  let damage=0,broken=0,matched=false,log='';
  await perform(clip,name+' · '+label+(hits>1?' × '+hits:''),j=>{
    const base=skill.power+(s.upgrade?5:0);
    const outcomes=targets.filter(f=>f.life>0).map(f=>{
      const result=impact(f,base,skill,who,clip);
      matched||=result.effective;
      damage+=result.dealt;broken+=Number(result.shatter);
      if(f.life){
        if((tech==='sar'||tech==='spectrum')&&present().length>1)f.mark=true;
        if(tech==='phase'||tech==='clamp')f.slow=Math.max(f.slow,6);
        if(tech==='assertion'&&result.effective)f.slow=9;
      }
      return result
    });
    if(j===hits-1){
      if(sync||tech==='centroid')unit.guard=true;

      if(tech==='route'&&matched){
        const ally=lowestHealth();ally.guard=true;log=specialists[ally.id].name+'获得防护。'
      }
      if(tech==='pump'||tech==='zero'){
        const low=lowestHealth(),gain=restore(low,healing[tech]);
        if(gain)log=specialists[low.id].name+' +'+gain+'。'
      }else if(tech==='switch'){
        const low=present().filter(m=>m!==unit).sort((a,b)=>a.bp-b.bp)[0];
        if(low&&low.bp<3){low.bp++;log=specialists[low.id].name+'增幅 +1。'}
      }else if(tech==='chop'){
        for(const m of present())restore(m,healing.chop);
        log='全队恢复 14。'
      }else if(tech==='buck'){b.wall=true;log='本轮全队减伤一半。'}
    }
    return outcomes
  });
  if(broken&&unit.bp<3&&(spec.mastery.includes(skill.field)||tech==='proof')){
    unit.bp++;log+='返能 +1。'
  }
  return label+' · '+damage+' 伤害。'+(broken?broken+' 体破盾。':'')+log
}
async function retaliate(f){
  const targets=threatened(f);
  if(!targets.length)return '';
  const heavy=surge(f),clip=HD.choreography(heavy?'surge':f.slot?'assist':'strike',1,targets.every(m=>m.guard));
  clip.targets=targets.map(m=>m.id);clip.tech=f.pic;clip.source=f.id;
  let saved;
  const name=heavy?f.power:f.phase?faultOf(f).name:f.stat;
  await perform(clip,f.name+' · '+name,()=>{
    if(f.pic==='ray')shiftFault(f);
    return targets.map(m=>{
      const lost=intent(f,m);
      m.hp=Math.max(0,m.hp-lost);
      if(!m.hp&&b.rescue){b.rescue=false;m.hp=1;saved=m}
      return {id:m.id,text:'−'+lost,color:m.guard?'cyan':'red',fx:m.guard?'block':'hurt'}
    })
  });
  if(saved){
    const rescue=HD.choreography('rescue');rescue.targets=[saved.id];
    await perform(rescue,'西堤稳压',()=>({id:saved.id,text:'稳压',color:'cyan',fx:'heal'}))
  }
  return name
}
async function strike(skill,care=b.active){
  if(locked||mode!=='battle')return;
  const unit=currentUnit(),who=unit.id,spec=specialists[who],ability=skill.tech;
  const cost=skill.cost??(skill.field?b.boost:0),partner=skill.ids&&partnerFor(skill);
  if(!unit.hp||unit.used||cost>unit.bp||skill.cost&&b.boost)return;
  if(ability==='heal'&&(!b.tonic||b.members[care].hp>=b.members[care].max))return;
  if(skill.ids&&!canLink(skill)||ability==='sync'&&!present().some(m=>m.id==='qi')||ability==='gate'&&chosen().stun)return;
  locked=true;b.choosing=false;previewCommand(null);
  unit.bp-=cost;b.boost=0;
  if(partner){partner.bp--;partner.used=true}
  let log='';
  const title=spec.name+' · ';
  if(ability==='guard'){
    unit.guard=true;log='已防护，蓄力 2 点。';
    await perform(HD.choreography('guard'),title+'防护',()=>({id:who,text:'防护',color:'cyan',fx:'tick'}))
  }else if(ability==='heal'||ability==='supply'){
    const supply=ability==='supply',targets=supply?present():[b.members[care]];
    const clip=HD.choreography('heal');clip.tech=supply?'supply':'heal';clip.targets=targets.map(m=>m.id);
    await perform(clip,title+(supply?'稳压母线':'修复液'),()=>{
      if(supply)b.wall=true;else b.tonic--;
      return targets.map(m=>{
        const wasDown=!m.hp,amt=restore(m,supply?healing.supply:healing.tonic);
        log=supply?'全队恢复，本轮减伤一半。':specialists[m.id].name+(wasDown?'复苏，下一轮行动。':'恢复 '+amt+' 点。');
        return {id:m.id,text:amt?'+'+amt:'稳压',color:'cyan',fx:'heal'}
      })
    })
  }else if(ability==='gate'){
    const f=chosen(),clip=HD.choreography('guard');clip.tech='gate';clip.targets=[f.id];
    await perform(clip,title+'时钟门控',()=>{f.gated=true;return {id:f.id,text:'停钟',color:'gold',fx:'block'}});
    log=f.name+'本轮无法行动。'
  }else{
    log=await offense(skill,partner,cost);
    if(!liveFoes().length){locked=false;return victory()}
    if(!chosen().life)b.target=liveFoes()[0].slot
  }
  unit.used=true;
  unit.bp=Math.min(3,unit.bp+(ability==='guard'?2:cost===0?1:0));
  if(!present().some(m=>!m.used)){
    let count=0;
    for(const f of liveFoes()){
      if(await retaliate(f))count++;
      if(!present().length){locked=false;return defeat()}
    }
    log+=count?count+' 体反击。':'敌方行动全部中断。';
    for(const f of liveFoes()){
      if(f.stun&&b.turn>f.brokenAt){
        f.stun=false;f.shield=f.armor;
        if(f.pic==='dragon')shiftFault(f);
      }
      f.slow=0;f.gated=false
    }
    b.turn++;b.wall=false;
    for(const m of b.members){m.used=false;m.guard=false}
  }
  b.active=b.members.findIndex(m=>m.hp&&!m.used);
  b.msg=log;locked=false;battleMenu()
}
function drillEnd(won){
  const again=()=>fight(b.i,true);
  if(won)sound.play('win');
  show('drillEnd',frame(won?'演练成功':'信号中断',`<p>${b.e.name}　·　第 ${b.turn} 回合</p><div class="row">${btn('other','选择对手')}${btn('again','再次演练')}</div>`,'compact'),
    {other:drillsMenu,again},drillsMenu);
}
function defeat(){
  if(b.drill)return drillEnd(false);
  sound.set('mist');
  show('defeat',frame('信号中断',`<p>耐久耗尽了。强攻前防护，破盾后用满增幅。重试会恢复全部耐久和本场消耗的道具。</p><div class="row">${btn('retry','再次挑战')}${btn('back','返回探索')}</div>`,'compact'),
    {retry:()=>fight(b.i),back:()=>toMap(true)},()=>toMap(true));
}
function victory(){
  if(b.drill)return drillEnd(true);
  const e=b.e;s.coins+=e.prize;s.tonic=b.tonic+(b.i===2?0:1);s.turns+=b.turn;
  if(b.i===3)s.pump=3;else s.stage=[2,7,8][b.i];save();sound.set('dawn');sound.play('win');
  const done=()=>{
    toMap(true);
    if(b.i===0)talk([['captain','听见没有？三短一长。那孩子还在等我的答复。'],['lu','收音匣里有一段欠压记录，时间正好是昨夜十一点。我们先去西侧的潮音泵站。'],['captain','我来接稳压母线。电源和版图交给我，供电压降、走线串扰都能对付。'],['lu','辛岚加入了队伍。进战斗后按 1、2 或点击头像，就能决定谁先出手。']]);
    if(b.i===3)talk([['captain','闸门开了！两边的水轮都在转，还有一格备用电。'],['lu','主电源够了。备用电送去哪里，在中间的配电台决定吧。']]);
    if(b.i===1)talk([['qi','栈桥已经通电。塔顶风大，系好你的围巾。'],['lu','你也一样。别又把护目镜落在这里。']]);
    if(b.i===2)talk([['captain','收到了！她说，“娘，你还记得给我留灯啊。”'],['lu','从她出港起，您就没熄过一盏。'],['qi','陆汐，剩下七艘船怎么办？']],finale);
  };
  show('won',frame('信号恢复',`<p>${e.name}　·　第 ${b.turn} 回合<br>晶砂 +${e.prize}　${b.i===2?'灯塔重新点亮':'修复液 +1'}</p>`+btn('continue','继续旅程','wide'),'compact'),{continue:done});
}
function drawBattle(t,dt){
  const clip=b.anim?.clip,state=HD.sampleDuel(clip,b.anim?.update()||0,opts.motion);
  b.arrival??=t;state.intro=t-b.arrival;
  const f=chosen();
  stage3D.paint('arena',s,[],t,dt,{...state,pic:b.e.pic,foes:b.foes,focusId:f.id,source:clip?.source,fallen:clip?.fallen,
    actor:currentUnit().id,partner:clip?.partner,units:b.members,targets:clip?.targets||[],tech:clip?.tech,wall:b.wall,boost:b.boost});
  if(mode==='battle'&&!locked)placeFoeButtons()
}
