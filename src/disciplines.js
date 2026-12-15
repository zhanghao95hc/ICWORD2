"use strict";
// School labels are presentation only. Matching always uses the stable field identifiers.
const fields={
  analog:{name:'模拟电路',short:'模拟',glyph:'wave',color:'#77f1da'},
  custom:{name:'定制数字电路',short:'定制',glyph:'array',color:'#8edcff'},
  verify:{name:'功能验证',short:'验证',glyph:'check',color:'#ffafc9'},
  layout:{name:'模拟版图',short:'版图',glyph:'chip',color:'#ffcc87'},
  power:{name:'模拟电源',short:'电源',glyph:'burst',color:'#a6f4a5'},
  rtl:{name:'数字前端',short:'前端',glyph:'pulse',color:'#cdb6ff'},
  backend:{name:'数字后端',short:'后端',glyph:'way',color:'#83c2ff'}
};
const faults={
  common:{name:'共模噪声',weak:['analog','layout'],story:'两条输入线上浮起同一层潮声。水母每次收拢触须，钟声就被淹没一次。',remedy:'差分读出能压低共同干扰。对称放置输入对，让两侧受到相近的耦合。'},
  mismatch:{name:'电容失配',weak:['custom','layout'],story:'左右蟹钳看着一般大，夹住的电荷却不相等。转换器在相邻两码之间来回跳。',remedy:'用定制逐次逼近逻辑逐位校准，或用共心排列抵消一阶梯度带来的失配。'},
  drop:{name:'供电压降',weak:['power','layout'],story:'泵一启动，狭窄的供电支路就拖低末端电压。逆流鳐顺着暗下去的灯盏游来。',remedy:'在负载附近补充电荷，或并排铺开供电支路，缩短大电流回路。'},
  alias:{name:'纹波混叠',weak:['analog','custom'],story:'泵的高频纹波落进采样窗口，在表盘上化作一道慢悠悠的假潮汐。',remedy:'在采样前滤除带外纹波，或调整采样时钟，辨出折回信号带的假频率。'},
  coupling:{name:'供电串扰',weak:['power','analog'],story:'线圈鲀每次鼓起尖刺，都从共用电源抽走一股电流。附近的收音匣跟着颤动。',remedy:'用局部储能稳住供电，也可以从模拟前端抑制传入信号链的扰动。'},
  setup:{name:'建立违例',weak:['backend','rtl'],story:'甲壳里藏着一条过长的组合路径。数据还未稳定，下一声采样钟已经响了。',remedy:'后端调整关键路径的布局与延迟，前端重新编码状态，减少译码层级。'},
  jitter:{name:'采样抖动',weak:['backend','custom'],story:'晶振蝉的鸣声忽早忽晚，采样沿落在了波形斜坡上。相同的输入读出不同的码。',remedy:'检查时钟树的缓冲与布线，或从定制采样锁存器入手，排查时钟沿的不确定性。'},
  replay:{name:'重复应答',weak:['verify','rtl'],story:'回声螺把一条有效请求当成两条。每次回音都是状态机又走了一遍旧路。',remedy:'用断言检查一次请求只能完成一次，或重写握手状态转移，阻断重复应答。'},
  loop:{name:'环路失稳',weak:['analog','power'],story:'稳压环路的修正总是迟到。每一次补偿都推高下一次振荡，龙从浪峰里抬起了头。',remedy:'从模拟环路检查相位裕量，或从电源端改善负载瞬态响应。'},
  cdc:{name:'跨域漏采',weak:['rtl','verify'],story:'龙把报时脉冲藏在两次慢钟采样之间。发送端敲了钟，接收端却一声也没听见。',remedy:'检查跨时钟域的同步与握手，用断言追踪每次发送是否都能到达。'},
  decode:{name:'译码延迟',weak:['backend','layout'],story:'最后一层鳞片是一排译码门。选择线绕过整座灯塔，迟迟点不亮航标。',remedy:'后端优化关键路径的延迟，或重新安排阵列和走线，减轻远端负载。'}
};
const faultCycles={
  jelly:['common'],crab:['mismatch'],ray:['drop','alias'],fish:['coupling'],
  bug:['setup'],cicada:['jitter'],shell:['replay'],dragon:['loop','cdc','decode']
};
const faultOf=f=>faults[faultCycles[f.pic][f.phase]];
const matchesFault=(f,skill)=>skill.universal||faultOf(f).weak.includes(skill.field);
function nextFault(f){
  const cycle=faultCycles[f.pic];
  return faults[cycle[(f.phase+1)%cycle.length]]
}
function shiftFault(f){
  f.phase=(f.phase+1)%faultCycles[f.pic].length
}
function fieldBadge(key,full=false){
  const field=fields[key];
  return `<span class="fieldTag" style="--signal:${field.color}" title="${field.name}">${icon(field.glyph)}${full?field.name:field.short}</span>`
}
function showFaultPortrait(pic){
  const slot=ui.querySelector('.faultDetail [data-monster]');
  if(img[pic]){
    const portrait=img[pic].cloneNode();portrait.alt='';slot.append(portrait);
    return
  }
  // The four escorts only exist in the lower part of cells 4–7 in the battle atlas.
  const col=4+['crab','fish','cicada','shell'].indexOf(pic);
  const tile=document.createElement('canvas');
  tile.width=tile.height=176;
  tile.getContext('2d').drawImage(img.guardians,col*240+32,73,176,167,0,4,176,167);
  slot.append(tile);
}
function faultReport(){
  if(mode!=='battle'||locked||!canSwitchUnit())return;
  const close=()=>battleMenu(b.lastCommand);
  const inspect=slot=>{
    b.target=slot;
    const f=chosen(),fault=faultOf(f),next=nextFault(f);
    const cycle=next===fault?'':`<div class="forecast">${icon('load')} ${f.pic==='ray'?'每次反击':'每次破盾重组'}后切换为「${next.name}」　${next.weak.map(key=>fieldBadge(key)).join('')}</div>`;
    const controls={close};
    const tabs=liveFoes().map(foe=>{
      const id='scan'+foe.slot;
      controls[id]=()=>inspect(foe.slot);
      return btn(id,'ABC'[foe.slot]+'　'+foe.name,foe===f?'chosen':'')
    }).join('');
    const weaknesses=fault.weak.map(key=>{
      const badge=fieldBadge(key,true);
      return b.members.some(m=>specialists[m.id].mastery.includes(key))?badge:
        badge+'<small class="optional">'+(s.stage<studyStage?'后期选修':'选修')+'</small>'
    }).join('');
    const rows=b.members.map((m,j)=>{
      const spec=specialists[m.id],id='use'+j;
      const counters=attackSkills(m.id).filter(move=>matchesFault(f,move));
      const ready=counters.filter(move=>!move.cost||move.cost<=m.bp&&!(m===currentUnit()&&b.boost));
      const available=ready.filter(move=>!manaPlan(move,m).reason);
      const reason=!m.hp?'已倒下':m.used?'已行动':!counters.length?'无直接克制':
        !ready.length?(m===currentUnit()&&b.boost?'先取消增幅':'增幅不足'):
        !available.length?'法力不足':m===currentUnit()?'预选技能':'切换队员';
      const disabled=!m.hp||m.used||!available.length;
      controls[id]=()=>{
        if(j!==b.active){b.active=j;b.boost=0}
        preselectTechnique(available[0].tech)
      };
      return btn(id,`<span class="cameo" data-photo="${m.id}"></span><b>${spec.name}</b>
        <span class="counterList">${counters.map(move=>`<span style="color:${fields[move.field].color}">${spec.mastery.includes(move.field)?'★ ':'选修 · '}${move.name}${move.mp?' · '+(move.cost?move.cost+'增幅 / ':'')+move.mp+' MP':''}</span>`).join('')||'可防护、支援或联携'}</span><small>${reason}</small>`,'counterRow',disabled)
    }).join('');
    show('report',frame('故障分析',`<div class="row scanTabs">${tabs}</div>
      <section class="faultDetail"><div data-monster="${f.pic}"></div><div>
        <h3>${fault.name}${weaknesses}</h3>
        <p>${fault.story}</p><p>${fault.remedy}</p>${cycle}</div>
      </section><div class="matchHelp">命中任一弱点即可削盾。仅 ★ 本职技能击破返还 1 点增幅。点选队员可预选技能。</div>
      ${rows}${btn('close','返回战斗　R','wide')}`,'analysisPanel'),controls,close,liveFoes().indexOf(f));
    showFaultPortrait(f.pic);fillPhotos()
  };
  inspect(b.target)
}
