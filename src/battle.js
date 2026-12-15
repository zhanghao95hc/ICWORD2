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
    const maxMp=specialists[id].maxMp;
    return {id,max,hp:max,maxMp,mp:maxMp,bp:1+Number(s.side===3)+Number(s.reserve==='signal'),guard:false,used:false}
  });
  b={i,e,drill,members,active:0,foes:formation(i),target:0,rescue:s.reserve==='shore',boost:0,turn:1,tonic:s.tonic,
    wall:false,choosing:false,aim:null,anim:null,
    history:[],hint:['用「逐次逼近」对付容甲蟹，「差分消噪」对付水母。普攻回复 3 MP，防护回复 8 MP。','赤甲的关键路径太慢。用祁砚的状态重编码或时序收敛破盾。按 R 查看对策。',s.trim?'已载入校准表，强攻减伤 18。护盾重组后按 R 复查故障。':'龙的故障会随护盾重组改变。每三轮强攻全队，优先清理护卫。','压降交给辛岚，混叠交给陆汐。逆流鳐反击后会切换故障。'][i]};
  if(drill)b.hint='先选招式，再用 Q / E 选敌，按 Enter 确认，Esc 重选。金角标表示克制。';
  land='arena';sound.set('duel');fade();battleMenu()
}
const bar=(n,max,cls)=>`<div class="bar ${cls}"><i style="width:${Math.max(0,100*n/max)}%"></i></div>`;
// Practice is entered only from the title. Use a fresh in-memory party and
// never enter the map, story reward code or either save path during the drill.
function drillsMenu(){
  land='overture';fade();sound.set('tide');
  const ids=[0,3,1,2],actions={quit:title,trial:()=>studyMenu('lu',true)};
  const tiles=ids.map(i=>{
    const e=enemies[i],id='drill'+i;
    actions[id]=()=>{
      s={...fresh(),stage:7,tonic:3,side:3,reserve:'signal',study:{...drillStudy},trim:false};
      // Trial courses may include the layout manual without applying its story damage bonus.
      s.trialCourses=true;
      fight(i,true)
    };
    return btn(id,`<div data-monster="${e.pic}"></div><div><small>${['潮汐港','鸣泉栈桥','天镜灯塔','潮音泵站'][i]}</small><strong>${e.name}</strong><small>${1+wings[i].length} 体　·　${e.power}</small></div>`)
  });
  show('drills',frame('战斗演练',`<p class="drillIntro">三人全员出战，初始增幅全满。演练不消耗旅程道具，也不写入存档。</p>
    <div class="drillGrid">${tiles.join('')}</div><div class="row drillChoices">${btn('trial',icon('book')+' 研习试配　'+Object.keys(drillStudy).length+' / 3')}${btn('quit','返回标题')}</div>`,'large'),actions,title);
  for(const slot of ui.querySelectorAll('[data-monster]')){
    const photo=img[slot.dataset.monster].cloneNode();photo.alt='';slot.append(photo)
  }
}
function retreat(){
  if(b.drill)return confirmBox('离开演练','结束本场演练，返回对手选择。',drillsMenu,()=>battleMenu('retreat'));
  confirmBox('撤离信号域','退出后可重新挑战，战斗消耗的修复液会归还。',()=>toMap(true),()=>battleMenu('retreat'));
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
function actionClip(entry,kind,hits=1){
  const clip=HD.choreography(kind,hits);
  clip.mana=entry.mana;
  return clip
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
// The preview passes copies of the enemy records and an isolated clip to
// the same contact routine that the animation calls, in the same order.
const modifiers={probe:5,mark:8,recoding:5,offField:.55,slow:6,weaken:9};
const attackCount=(skill,cost)=>skill.hits??(skill.cost?1:1+cost);
const commandCost=skill=>skill.cost??(skill.field?b.boost:0);
function attackContact(f,skill,who,clip){
  const hit=impact(f,skill.power+(s.upgrade?modifiers.probe:0),skill,who,clip);
  if(f.life){
    const tech=skill.tech;
    if(['sar','spectrum','edges'].includes(tech)&&present().length>1)f.mark=who;
    if(tech==='handshake'||tech==='clamp')f.slow=Math.max(f.slow,modifiers.slow);
    if((tech==='latch'||tech==='assertion')&&hit.effective)f.slow=modifiers.weaken
  }
  return hit
}
function masteryRefund(skill,unit,broken,remaining){
  return !!broken&&remaining<3&&specialists[unit.id].mastery.includes(skill.field)&&!skill.universal
}
// Record each target separately. Marks, break windows and weakness changes
// belong to the damaged monster, never to the encounter as a whole.
function shieldPierce(skill,foe,who){
  return skill.tech==='dedup'&&foe.mark&&foe.mark!==who?3:skill.pierce||1
}
function impact(f,base,skill,who,clip){
  const correct=matchesFault(f,skill),pierce=shieldPierce(skill,f,who);
  const effective=correct&&!skill.universal&&!f.stun;
  const doubled=f.stun;
  const extra=effective&&skill.tech==='fsm'?modifiers.recoding:0;
  base+=extra;
  const bonus=f.mark&&who!==f.mark?modifiers.mark:0;
  if(bonus)f.mark=false;
  const amount=(f.stun?2*base:correct?base:Math.round(base*modifiers.offField))+bonus;
  const shatter=correct&&f.shield>0&&f.shield<=pierce;
  if(correct)f.shield=Math.max(0,f.shield-pierce);
  if(shatter){f.stun=true;f.brokenAt=b.turn}
  const dealt=Math.min(f.life,amount);
  f.life-=dealt;
  if(!f.life)clip.fallen.push(f.id);
  return {id:f.id,dealt,amount,bonus,extra,doubled,shatter,effective,text:(shatter&&f.life?'破盾 ':effective?'克制 ':'')+'−'+dealt,color:shatter||bonus?'gold':effective?'cyan':'',fx:shatter?'break':'hit'}
}
function restore(m,value){
  const amt=Math.min(value,m.max-m.hp);
  if(!m.hp)m.used=true;
  m.hp+=amt;
  return amt
}
async function offense(skill,partner,cost,entry){
  const unit=currentUnit(),who=unit.id,spec=specialists[who],tech=skill.tech;
  const sync=tech==='sync',link=!!partner;
  const targets=skill.all?liveFoes():[chosen()];
  const hits=attackCount(skill,cost);
  const digital=['rtl','backend','verify','custom'].includes(skill.field);
  const kind=link?'duet':sync?'sync':skill.all?'spread':digital?'digital':'analog';
  const clip=actionClip(entry,kind,hits);
  Object.assign(clip,{tech,targets:targets.map(f=>f.id),partner:partner?.id||(sync?'qi':null)});
  const label=skill.name;
  const name=partner?spec.name+' × '+specialists[partner.id].name:spec.name;
  let broken=false,matched=false;
  await perform(clip,name+' · '+label+(hits>1?' × '+hits:''),j=>{
    const outcomes=targets.filter(f=>f.life>0).map(f=>{
      const result=attackContact(f,skill,who,clip);
      matched||=result.effective;
      broken||=result.shatter;
      entry.hits[f.slot].push(result.dealt);
      return result
    });
    if(j===hits-1){
      if(sync||tech==='centroid'||tech==='compensate')unit.guard=true;

      if((tech==='route'||tech==='limit')&&matched){
        lowestHealth().guard=true
      }
      if(tech==='pump'||tech==='zero'){
        restore(lowestHealth(),healing[tech])
      }else if(tech==='switch'){
        const low=present().filter(m=>m!==unit).sort((a,b)=>a.bp-b.bp)[0];
        if(low&&low.bp<3)low.bp++
      }else if(tech==='chop'){
        for(const m of present())restore(m,healing.chop);
      }else if(tech==='buck')b.wall=true
    }
    return outcomes
  });
  if(masteryRefund(skill,unit,broken,unit.bp)){
    unit.bp++;entry.refund=true
  }
}
async function retaliate(f){
  const targets=threatened(f);
  if(!targets.length){
    recordEvent(f.name,'无法行动',[f.stun?'护盾已破':'时钟门控生效'],true);return
  }
  const heavy=surge(f),clip=HD.choreography(heavy?'surge':f.slot?'assist':'strike',1,targets.every(m=>m.guard));
  clip.targets=targets.map(m=>m.id);clip.tech=f.pic;clip.source=f.id;
  let saved;
  const name=heavy?f.power:f.phase?faultOf(f).name:f.stat;
  const lines=[];
  await perform(clip,f.name+' · '+name,()=>{
    if(f.pic==='ray')shiftFault(f);
    return targets.map(m=>{
      const lost=intent(f,m),before=m.hp;
      m.hp=Math.max(0,m.hp-lost);
      if(!m.hp&&b.rescue){b.rescue=false;m.hp=1;saved=m}
      const actual=before-m.hp;
      lines.push(specialists[m.id].name+'　−'+actual+' 耐久'+(!m.hp?' · 倒下':m===saved?' · 西堤稳压保留 1 点':m.guard?' · 防护':''));
      return {id:m.id,text:actual?'−'+actual:'稳压',color:m.guard?'cyan':'red',fx:m.guard?'block':'hurt'}
    })
  });
  if(saved){
    const rescue=HD.choreography('rescue');rescue.targets=[saved.id];
    await perform(rescue,'西堤稳压',()=>({id:saved.id,text:'稳压',color:'cyan',fx:'heal'}))
  }
  if(f.pic==='ray')lines.push('故障切换为「'+faultOf(f).name+'」');
  recordEvent(f.name,name,lines,true)
}
async function strike(skill,care=b.active){
  if(locked||mode!=='battle')return;
  const unit=currentUnit(),who=unit.id,spec=specialists[who],ability=skill.tech;
  if(!canUseSkill(who,skill))return;
  const cost=commandCost(skill),partner=skill.ids&&partnerFor(skill);
  if(!unit.hp||unit.used||cost>unit.bp||skill.cost&&b.boost)return;
  if(ability==='heal'&&(!b.tonic||b.members[care].hp>=b.members[care].max))return;
  if(skill.ids&&!canLink(skill)||ability==='sync'&&!present().some(m=>m.id==='qi')||ability==='gate'&&chosen().stun)return;
  const mana=manaPlan(skill,unit,partner);
  if(mana.reason)return;
  const entry=beginAction(skill,partner);
  locked=true;b.aim=null;b.choosing=false;previewCommand(null);
  entry.mana=mana.rows.filter(r=>r.before!==r.after);
  for(const row of entry.mana){
    const member=b.members.find(m=>m.id===row.id);
    member.mp=row.after
  }
  unit.bp-=cost;b.boost=0;
  if(partner){partner.bp--;partner.used=true}
  const title=spec.name+' · ';
  if(ability==='guard'){
    unit.guard=true;
    await perform(actionClip(entry,'guard'),title+'防护',()=>({id:who,text:'防护',color:'cyan',fx:'tick'}))
  }else if(ability==='heal'||ability==='supply'){
    const supply=ability==='supply',targets=supply?present():[b.members[care]];
    const clip=actionClip(entry,'heal');clip.tech=supply?'supply':'heal';clip.targets=targets.map(m=>m.id);
    await perform(clip,title+(supply?'稳压母线':'修复液'),()=>{
      if(supply)b.wall=true;else b.tonic--;
      return targets.map(m=>{
        const amt=restore(m,supply?healing.supply:healing.tonic);
        return {id:m.id,text:amt?'+'+amt:'稳压',color:'cyan',fx:'heal'}
      })
    })
  }else if(ability==='gate'){
    const f=chosen(),clip=actionClip(entry,'guard');clip.tech='gate';clip.targets=[f.id];
    await perform(clip,title+'时钟门控',()=>{f.gated=true;return {id:f.id,text:'停钟',color:'gold',fx:'block'}});
  }else{
    await offense(skill,partner,cost,entry);
    if(!liveFoes().length){finishAction(entry);locked=false;return victory()}
    if(!chosen().life)b.target=liveFoes()[0].slot
  }
  unit.used=true;
  unit.bp=Math.min(3,unit.bp+(ability==='guard'?2:cost===0?1:0));
  finishAction(entry);
  if(!present().some(m=>!m.used)){
    for(const f of liveFoes()){
      await retaliate(f);
      if(!present().length){locked=false;return defeat()}
    }
    for(const f of liveFoes()){
      if(f.stun&&b.turn>f.brokenAt){
        f.stun=false;f.shield=f.armor;
        if(f.pic==='dragon')shiftFault(f);
        recordEvent(f.name,'护盾重组',['护盾恢复至 '+f.shield+' 层'+(f.pic==='dragon'?' · '+faultOf(f).name:'')],true);
      }
      f.slow=0;f.gated=false
    }
    b.turn++;b.wall=false;
    for(const m of b.members){m.used=false;m.guard=false}
  }
  b.active=b.members.findIndex(m=>m.hp&&!m.used);
  locked=false;battleMenu()
}
function drillEnd(won){
  const again=()=>fight(b.i,true);
  if(won)sound.play('win');
  show('drillEnd',frame(won?'演练成功':'信号中断',`<p>${b.e.name}　·　第 ${b.turn} 回合</p><div class="row">${btn('other','选择对手')}${btn('again','再次演练')}</div>${historyButton()}`,'compact'),
    {history:openBattleHistory,other:drillsMenu,again},drillsMenu);
}
function defeat(){
  if(b.drill)return drillEnd(false);
  sound.set('mist');
  show('defeat',frame('信号中断',`<p>耐久耗尽了。强攻前防护，破盾后用满增幅。重试会回满耐久和法力，返还本场消耗的道具。</p><div class="row">${btn('retry','再次挑战')}${btn('back','返回探索')}</div>${historyButton()}`,'compact'),
    {history:openBattleHistory,retry:()=>fight(b.i),back:()=>toMap(true)},()=>toMap(true));
}
function victory(){
  if(b.drill)return drillEnd(true);
  const e=b.e;s.coins+=e.prize;s.tonic=b.tonic+(b.i===2?0:1);s.turns+=b.turn;
  if(b.i===3)s.pump=3;else s.stage=[2,7,8][b.i];save();sound.set('dawn');sound.play('win');
  const done=()=>{
    toMap(true);
    if(b.i===0)talk([['captain','记录匣捞到了。红印从昨晚十一点开始……那是西堤开泵的时间。'],['lu','这儿！先是灯塔的电压掉了，接着才听错了钟声。去西边泵站，查查开泵那一刻。','cable'],['captain','我跟你去。那根电缆是我亲手铺的，哪儿接着什么，我最清楚。']],()=>{toMap();toast('辛岚入队 · 按 1、2 切换领队或选择待命队员')});
    if(b.i===3)talk([['captain','西堤来信，教室的地板已经露出来了。水泵再起一次，灯也没暗。'],['lu','可工坊那排小灯还在偷懒。等送完电，咱们上去问问祁砚。'],['captain','我去看看还剩多少电。中央配电台有一格备用，西堤和信标，只能选一边。']]);
    if(b.i===1)talk([['qi','等一下。船上只敲了一遍钟，闸口怎么收到了两张票？两张都写着 07。','ticket'],['qi','塔每听完一遍钟，就给闸口送一张票。两张票的号码一样，说明同一段钟声送了两遍。'],['captain','那要是送的还是叫她掉头的那段……你看，红灯又亮了！'],['qi',s.finds.includes('tickets')?'你们从海关抄来的票号呢？对，就是这张。我拿它去对塔里的放行记录。':'我怀疑有人一直在用旧票。走，上灯塔，去翻翻闸口的放行记录。'],['lu','我在新票上做个记号。这样，再混进一张旧的，咱们一眼就能认出来。']]);
    if(b.i===2)talk([['qi','旧票清干净了。八扇灯窗都准备好了。陆汐，发信号吗？'],['lu',s.finds.includes('archive')?'先等等。翻到工坊手稿那一页，祁砚写的“合泵点灯，待补测”。今天把它填上。':'先别发。上回试灯时，泵停着。今天得把昨夜那两毫秒再过一遍。'],['captain','好。你开灯，我开泵。就按昨晚西堤进水时那样来。','retest']],retest);
  };
  show('won',frame(b.i===2?'重复的旧票已清除':'信号恢复',`<p>${e.name}　·　第 ${b.turn} 回合<br>晶砂 +${e.prize}　${b.i===2?'八窗待测':'修复液 +1'}</p>${b.i===1?'<p class="unlockNote">跨专业研习已开放 · 手记 → 同行队员</p>':''}`+btn('continue','继续旅程','wide')+historyButton(),'compact'),{continue:done,history:openBattleHistory});
}
function drawBattle(t,dt){
  const clip=b.anim?.clip,state=HD.sampleDuel(clip,b.anim?.update()||0,opts.motion);
  b.arrival??=t;state.intro=t-b.arrival;
  const f=chosen();
  stage3D.paint('arena',s,[],t,dt,{...state,pic:b.e.pic,foes:b.foes,focusId:f.id,aimedIds:b.aim?b.aimedIds:[],source:clip?.source,fallen:clip?.fallen,
    actor:currentUnit().id,partner:clip?.partner,units:b.members,targets:clip?.targets||[],tech:clip?.tech,mana:clip?.mana,wall:b.wall,boost:b.boost});
  if(mode==='battle'&&!locked)placeFoeButtons()
}
