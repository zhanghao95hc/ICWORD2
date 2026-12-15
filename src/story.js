"use strict";
// Progress changes only at completed objectives. All conversations and experiments can be resumed from the field.
const people={
  lu:['陆汐','混合信号电路设计师','luFace'],qi:['祁砚','数字电路设计师','qiFace'],captain:['辛岚','领航船长 · 电源设计师','captainFace'],
  kid:['小葵','修表铺的学徒','kidFace'],merchant:['黎叔','行脚商人','merchantFace'],owl:['阿刻','报时鸮','owlFace'],bell:['回声','天镜灯塔','dragon']
};
const tasks=[
  ['退潮灯下的归航钟','到东侧找辛岚，对照两端船钟','captain'],
  ['沉在焊盘下的记录匣','调查码头南面的电光水母','jelly'],
  ['两种声音','从北面高街进入星轨工坊，找祁砚','lab'],
  ['假频的来历','在工坊左边的示波器上重设采样率','scope'],
  ['一位之差','在工坊中央的芯片台校准比较阈值','sar'],
  ['错开的钟声','从工坊右侧登上栈桥，依次点亮三座晶柱','pass'],
  ['栈桥守卫','驱散栈桥东侧的赤甲虫','bug'],
  ['最后的回声','登上天镜灯塔，在圆盘下唤醒核心','spire'],
  ['灯火归处','在灯塔核心前决定引航计划','core']
];
const phase=[2,0,1], pillarNames=['中相','末相','初相'];
const routes=['quay','lab','pass','spire'];
function goal(){
  const task=s.stage===8&&!s.checked?['缺的那次验收','在塔顶核心同时开泵点灯，复测归航钟']:tasks[s.stage];
  if(['clock','customs'].includes(s.map)){
    const done=s.finds.includes(s.map);
    return {title:task[0],objective:task[1],tip:done?'从南侧门厅返回港口':'调查左侧桌上的发光图纸',obj:done?'street':'sheet'};
  }
  if(s.stage===2&&s.pump<4)return pumpGoal();
  if(s.map==='vault')return {title:task[0],objective:task[1],tip:'乘东边的检修梯前往星轨工坊',obj:'lab'};
  const [title,objective]=task;
  let destination=[0,0,1,1,1,2,2,3,3][s.stage], here=routes.indexOf(s.map);
  const obj=here<destination?routes[here+1]:here>destination?routes[here-1]:['captain','jelly','qi','scope','sar','r'+phase[s.relay.length],'bug','core','core'][s.stage];
  const local={2:'与工坊里的祁砚交谈',5:'按初、中、末相接通晶柱　'+s.relay.length+' / 3',7:'登上中庭，沿中央阶梯到八窗驱动台'};
  const tip=here!==destination?'前往'+names[obj]+'　·　'+title:local[s.stage]||objective;
  return {title,tip,obj,objective};
}
function startGame(){
  s=fresh();land='quay';save();resetCamera();fade();
  talk([
    ['bell','退潮。红灯。归潮号，掉头驶离港口。'],
    ['lu','这座塔的第一块引航芯片，是我签字放行的。昨天上塔，今天它就要把最后一班船赶回雾里。'],
    ['captain','陆汐，听。三短，一长。领航的是我女儿。她明明在喊我们开港！'],
    ['lu','辛岚，把船钟接上广场东边的甲尺。我去拿塔端的回放。两边的声音，一起听。']
  ],()=>{toMap(true);toast('走近金色标记按 E 调查，也可以直接点击标记')});
}
function talk(lines,done=()=>toMap()){
  const partner=siteList().find(p=>p.actor&&lines.some(([who])=>p.id===who)&&rangeTo(p)<194);
  if(partner)facePoint(partner);
  let i=0,last='',changedAt=-Infinity;
  conversation={partner,speaker:lines[0][0]};
  const next=()=>{if(++i<lines.length)line();else{conversation=null;done()}};
  show('talk',`<div class="letterbox"></div><div class="portraits"></div>
    <section class="textbox"><div class="speaker"></div><div class="line"></div><div class="next"></div></section>`,{next});
  const layer=ui.querySelector('.portraits'),speaker=ui.querySelector('.speaker'),lineBox=ui.querySelector('.line');
  function line(){
    const [who,text]=lines[i],[name,job,portrait]=people[who];
    conversation.speaker=who;
    if(last!==who){
      const prior=layer.lastElementChild;
      const stamp=performance.now();
      const skip=stamp-changedAt<204||layer.childElementCount>1||prior?.getAnimations().some(a=>a.playState==='running');
      changedAt=stamp;
      const pic=img[portrait].cloneNode();
      pic.className='portrait portrait-'+who+(who==='bell'?' minor':'');pic.alt=name;
      // Never queue three portraits when advancing in the middle of a crossfade.
      if(opts.motion&&!skip){
        layer.appendChild(pic);
        pic.animate([{opacity:0,translate:'-13px 0'},{opacity:1,translate:'0 0'}],{duration:204,easing:'ease-out'});
        if(prior){
          const fadeOut=prior.animate([{opacity:1},{opacity:0}],{duration:158,fill:'forwards'});
          const cleanup=setTimeout(()=>prior.remove(),220);
          fadeOut.onfinish=()=>{clearTimeout(cleanup);prior.remove()};
        }
      }else layer.replaceChildren(pic);
      speaker.innerHTML=icon('star')+' '+name+' <small>'+job+'</small>';
    }
    if(who==='bell'&&s.stage===0)sound.bell(1000);
    if(who==='captain'&&s.stage===0&&text.includes('三短'))sound.bell(3000);
    lineBox.textContent=text;
    if(opts.motion)lineBox.animate([{opacity:.35,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:137,easing:'ease-out'});
    ui.querySelector('.textbox').style.setProperty('--progress',((i+1)/lines.length*100)+'%');
    ui.querySelector('.next').innerHTML=`${i+1} / ${lines.length}　　${keycap('E')} ${i===lines.length-1?'确认':'继续'}　<span>◆</span>`;
    last=who;
  }
  line();
}
function update(stage,notice=''){
  s.stage=stage;save();toMap();if(notice)toast(notice);
}
function travel(dest,u,v){
  const {x,y}=HD.screen(u,v);s.map=dest;s.x=x;s.y=y;s.flip=false;s.dir=0;s.heading=0;
  save();sound.play('door');toMap(true);
}
function toMap(arrive=false){
  if(s.map==='pass')HD.setBridge(s.stage>=6);
  land=s.map;sound.set(['pass','spire','vault'].includes(land)?'mist':'tide');
  if(arrive){resetCamera();entering=now;fade()}
  const g=goal(),ids=membersAt(s.stage);
  const leaders=ids.length>1?`<nav class="leaders" aria-label="切换领队">${ids.map((id,i)=>
    `<button data-id="lead${i}" tabindex="-1" aria-label="由${specialists[id].name}领队" aria-pressed="${id===(s.leader||'lu')}" title="${specialists[id].job}">
      <span class="cameo" data-photo="${id}"></span>${keycap(i+1)}<b>${specialists[id].name}</b></button>`).join('')}</nav>`:'';
  show('map',`<div class="mapHeader"><svg class="windrose" viewBox="-56 -56 112 112" aria-hidden="true">${compass}
    <g id="bearing" opacity="0" stroke="#0b1c26" stroke-width="1.8" fill="#96ffec">
      <path d="M0 -56L10 -40L0 -43L-10 -40Z"/><path d="M0 -29L5 -12L0 -15L-5 -12Z"/>
    </g></svg><div class="place">${names[s.map]}<span>${s.map==='vault'?'Ⅰ · B1':roman[routes.indexOf(s.map)]||'Ⅰ'}</span><em id="area"></em></div>
  <div class="quest">${icon('pennant')} ${g.tip}</div></div>
  <div class="mapControls"><span>${icon('coin')} ${s.coins}</span><button id="chart">${icon('chart')} 地图${keycap('Tab')}</button><button id="log">${icon('book')} 旅程手记${keycap('J')}</button></div>
  <div id="markers"></div><div id="near"></div>
  ${leaders}<aside class="tips mapTips">${keycap('W A S D')} 移动　${keycap('Shift')} 奔跑　${keycap('E')} 互动　${keycap('Esc')} 菜单</aside>`,
    Object.fromEntries(ids.map((id,i)=>['lead'+i,()=>chooseLeader(i)])),()=>journal());
  fillPhotos();
  $('log').onclick=()=>journal();
  $('chart').onclick=chart;populate();
}
function points(){
  const a=[];
  const add=(id,label,u,v,type,actor='',dy=0)=>a.push({id,label,...HD.screen(u,v),actor,type,dy});
  function note(id,label,x,z){if(!s.finds.includes(id))add(id,label,x,z,'book','',79)}
  if(s.map==='vault')pumpItems(add);
  else if(s.map==='quay'){
    add('vault','潮音泵站',-10.84,-12.36,'way','',134);
    add('merchant','黎叔的摊位',-10.47,1.37,'shop','merchant');
    add('kid','小葵',-3.78,1.7,s.side===3?'chat':'star','kid');
    if(s.stage<2)add('captain','辛岚',3.39,.12,'chat','captain');
    add('lab','星轨工坊',5.92,-12.42,'way','',142);
    add('clock','白昼钟表铺',-5.57,-1.63,'chart','',152);
    add('customs','旧海关',5.57,-1.63,'chart','',152);
    if(s.stage===1)add('jelly','电光水母',-.11,8.91,'burst','jelly');
    if(!s.seals.includes('quay'))add('seal','拾取晶砂',5.2,8.84,'coin');
    note('overlook','远眺引航灯',-3.8,-19.86);
  }else if(['clock','customs'].includes(s.map)){
    add('street','返回潮汐港',0,7.08,'back');
    add('sheet',s.finds.includes(s.map)?'重读旧图纸':'调查半张图纸',-3.71,-.18,s.finds.includes(s.map)?'check':'chip','',159);
    add('memo',s.map==='clock'?'上弦的齿轮':'清点航海簿',3.49,-1.06,'book','',169);
  }else if(s.map==='lab'){
    add('quay','潮汐港',-7.6,-.43,'back','',120);
    if(s.stage<3)add('qi','祁砚',-1.81,.76,'chat','qi');
    add('scope','示波器',-5.27,-.43,'wave','',208);
    add('sar','芯片台',1.2,-.77,'chip','',222);
    add('pass','鸣泉栈桥',7.49,-.43,'way','',145);
    if(!s.seals.includes('lab'))add('seal','拾取晶砂',6.92,8.83,'coin');
    note('archive','查阅第一版手稿',-6.57,8.18);
  }else if(s.map==='pass'){
    HD.setBridge(s.stage>=6);
    add('lab','星轨工坊',-10.79,3.52,'back');
    [[-7.72,-8.81],[0,-14.51],[6.04,.85]].forEach(([x,z],i)=>add('r'+i,pillarNames[i],x,z,s.relay.includes(i)?'check':'pulse','',181));
    if(s.stage===6)add('bug','赤甲虫',13.78,3.73,'burst','bug');
    if(s.side<2)add('owl','报时鸮',-9.52,-7.4,'star','owl');
    add('spire','天镜灯塔',s.stage>=6?16.95:10.73,3.64,'way');
    if(!s.seals.includes('pass'))add('seal','拾取晶砂',8.8,-10.36,'coin');
  }else{
    add('pass','鸣泉栈桥',-7.4,1.83,'back','',135);
    add('core',s.checked?'引航计划':s.stage===8?'合泵复测':'灯塔核心',0,-13.67,'chip','',134);
    add('layout',s.trim?'校准表已载入':'阵列设计台 · 可选',5.52,-5.74,s.trim?'check':'chip','',155);
    add('return','直达潮汐港',7.4,1.83,'way','',135);
    if(!s.seals.includes('spire'))add('seal','拾取晶砂',-6.8,-6.66,'coin');
  }
  return a;
}
function interact(id){
  if(mode!=='map')return;
  keys.clear();target=null;walking=false;
  const facing=sites.find(p=>p.id===id);if(facing?.actor)facePoint(facing);
  switch(id){
    case 'clock':case 'customs':travel(id,0,6.52);break;
    case 'street':travel('quay',s.map==='clock'?-5.57:5.57,-.96);break;
    case 'sheet':case 'memo':case 'overlook':case 'archive':case 'drain':discovery(id);break;
    case 'seal':
      if(s.seals.includes(s.map))break;
      s.seals.push(s.map);s.coins+=12;save();sound.play('save');toMap();
      toast('晶砂 +12　·　收集 '+s.seals.length+'/4'+(s.seals.length===4?'　获得星砂护符，耐久 +25':''));break;
    case 'kid':
      if(s.side===0)talk([['kid','姐姐，你见过一只戴蓝宝石的机械猫头鹰吗？它叫阿刻，专门帮我数秒。'],['kid','它追着船钟声飞上鸣泉栈桥，一整天都没回来。能帮我找找它吗？']],()=>{s.side=1;update(s.stage,'支线开启 · 停摆的报时鸮')});
      else if(s.side===1)talk([['kid','走西边的石阶，到瀑布边的高桥，它最喜欢趴在那里听水声。']]);
      else if(s.side===2)talk([['owl','咔嗒。咔嗒。……当！'],['kid','阿刻！你慢了一秒，害我差点哭了一整天。'],['kid','这颗蓝宝石给你。发条上紧的时候，它能多存一格能量。']],()=>{s.side=3;s.tonic++;update(s.stage,'支线完成 · 初始增幅 +1，修复液 +1')});
      else talk([['kid','我在教阿刻打拍子。等船回来的时候，整条街都能听见！']]);break;
    case 'owl':talk([['owl','嘀、嘀、嘀……嘀。'],['lu','你在学三短一长的船钟？发条都快散了。跟我回港，去找你的小主人。']],()=>{s.side=2;update(s.stage,'带阿刻回潮汐港找小葵')});break;
    case 'merchant':shop();break;
    case 'captain':
      if(!s.stage)talk([['captain','她第一次独自领船。小时候手小，敲不到钟沿，最后一记总要拖得长一点。你听，还是这个习惯。'],['lu','浮标一起抬起来了。甲尺接船钟，乙尺只听浪。把两边一样的部分扣掉，看看塔究竟听见了什么。']],receiver);
      else talk([['captain',s.stage>=7?'岸上所有的灯都给你留着。':'三千赫兹。记住，别让退潮的回声骗了你。']]);break;
    case 'jelly':case 'bug':fight(id==='jelly'?0:1);break;
    case 'vault':
      if(s.stage<2)return toast('泵站检修中。先去听听辛岚的船钟。');
      travel('vault',-8.8,7.66);break;
    case 'logbook':inspectLog();break;
    case 'bank':
      if(!s.pump)return toast('请先检查左侧事故记录仪');
      if(s.pump===1)bank();else toast('储能电容已接入 · 220 µF');break;
    case 'bus':distribute();break;
    case 'ray':fight(3);break;
    case 'quay':case 'return':travel('quay',s.map==='vault'?-10.8:5.88,-11.49);break;
    case 'lab':
      if(s.stage<2)return toast('先帮辛岚清理码头上的干扰');
      if(s.pump<4)return toast('工坊尚未恢复供电 · 先去西侧潮音泵站');
      if(s.map==='quay'||s.map==='vault')travel('lab',-7.13,.63);else travel('lab',7.16,.63);break;
    case 'pass':
      if(s.stage<5)return toast('先在工坊完成采样与阈值校准');
      travel('pass',s.map==='lab'?-9.5:16.63,3.65);break;
    case 'spire':
      if(s.stage<7)return toast(s.stage<6?'三座晶柱还没全部接通':'赤甲虫封住了塔门');
      travel('spire',-6.72,2.71);break;
    case 'qi':
      if(s.stage===2)talk([['qi','你们来得正好。看这两排灯。电压那排已经稳了，下面的采样灯还比摆轮慢一半。'],['captain','水泵能开，西堤能住人。可我女儿听见的，还是叫她掉头的退潮令。'],['qi',s.finds.includes('divider')?'和钟表铺的刻痕对上了。分频器还留在保护档，每秒四千次。':'昨晚的欠压保护把时钟切到了每秒四千次。电压恢复后，分频寄存器还留在原档。'],['lu','用左边的示波器重放她的船钟。得看清三千赫兹，还得把功耗压在九毫瓦以内。'],['qi','你来听。我去盯住数字端的时序。等阈值调好，我们一起把参数送上塔。']],()=>update(3,'祁砚加入队伍 · 解锁双相采样'));
      else talk([['qi',s.stage<5?'采样率要严格高于信号最高频率的两倍。再看看电池预算。':'栈桥晶柱的相位次序是初相、中相、末相。点错了也不会烧掉，放心。']]);break;
    case 'scope':
      if(s.stage===3)sample();
      else toast(s.stage<3?'先和祁砚核对时钟':'采样时钟已锁定 · 8 kS/s');break;
    case 'sar':
      if(s.stage===4)sar();
      else toast(s.stage<4?'请先用示波器调整采样率':'阈值已写入 · 1010₂');break;
    case 'r0':case 'r1':case 'r2':{
      const i=+id[1];
      if(s.relay.includes(i))return toast(pillarNames[i]+'已接通');
      if(i!==phase[s.relay.length]){sound.play('error');return toast('相位未对齐 · 下一座是'+pillarNames[phase[s.relay.length]])}
      s.relay.push(i);sound.play(s.relay.length===3?'sync':'save');
      if(s.relay.length===3)update(6,'三路同源 · 东桥降下，鸣泉赤甲夹住了采样窗！');else update(5,pillarNames[i]+'已接通');break;
    }
    case 'layout':
      if(s.trim)return toast('校准表已载入 · 覆海潮伤害降低 18');
      layoutGame();break;
    case 'core':
      if(s.stage===8)return s.checked?finale():retest();
      talk([['bell','帧号 07。退潮。帧号 07。退潮。'],['qi',s.finds.includes('tickets')?'和海关的重票一样。07 号放行了两次。看，龙身上全是同一帧！':'新参数到了，放行队列却在重复读第 07 帧。那条龙是旧数据堆起来的回声！'],['captain','我把泵留在待命档。等你清掉它，咱们一起拉手柄。'],['lu','留意八扇窗。龙每次重组护盾，都会换一种故障。查清弱点，再动手。']],()=>fight(2));break;
  }
}
function shop(idx=0){
  function buy(price,upgrade){
    if(s.coins<price)return toast('晶砂不足，留意路边的亮点');
    s.coins-=price;if(upgrade)s.upgrade=true;else s.tonic++;
    save();sound.play('save');shop(0);toast(upgrade?'镀金探针已自动装备':'修复液 +1');
  }
  show('shop',frame('黎叔的摊位',`<p>${icon('coin')} 现有晶砂　${s.coins}　　 ${icon('bottle')} 修复液　${s.tonic}</p>`+
    btn('tonic','修复液　·　战斗中恢复 65 耐久　　12 晶砂','wide')+
    btn('probe',s.upgrade?'镀金探针　·　已装备':'镀金探针　·　攻击力 +5　　　　40 晶砂','wide',s.upgrade)+btn('back','离开','wide'),'bazaar'),
    {tonic:()=>buy(12,false),probe:()=>buy(40,true),back:()=>toMap()},()=>toMap(),idx);
  const merchant=img.merchantFace.cloneNode();merchant.className='shopkeeper';merchant.alt='黎叔';
  ui.querySelector('.bazaar').prepend(merchant);
}
function journal(idx=0){
  const g=goal();const side=['去港口问问小葵','在鸣泉栈桥寻找阿刻','把阿刻带回小葵身边','已完成 · 初始增幅 +1'][s.side];
  const entries=['三千赫兹是归航的钟声。','噪灵的护盾会被弱点击穿。','采样不足会产生混叠。','新时钟锁定在 8 kS/s。','四位逐次逼近结果为 1010。','三相晶柱重新开始供电。','栈桥已畅通。','旧帧已清除，需合泵复测。'];
  const ids=membersAt(s.stage);
  const party=ids.map(id=>{
    const role=specialists[id];
    return `<div class="traveler" style="--tone:${role.color}"><span class="cameo" data-photo="${id}"></span>
      <div>${role.name}${id===(s.leader||'lu')?icon('star'):''}<small>${role.job}</small></div></div>`;
  }).join('');
  const links=[['go','sail','继续探索'],['crew','team','同行队员'],['save','save','保存进度'],['load','load','读取存档'],['help','book','操作说明'],['settings','tune','游戏设置'],['acceptance','chip','验收记录'],['quit','exit','返回标题']];
  const memo=s.stage>=studyStage&&ids.some(id=>!elective(id))?'研习已开放 · 在「同行队员」中为每人选修一招。':s.checked?'合泵点灯复测通过 · 归潮号已应答。':s.stage===8?'在塔顶同时开泵点灯，记录两毫秒内的读数。':s.stage===2&&s.pump===1?'启动电流 4 mA · 持续 2 ms · 允许压降 50 mV':reserveText()||entries[s.stage-1]||'一封来自灯塔的委托。';
  show('journal',frame('旅程手记',`<div class="journal"><article>
    <div class="mission"><h3><span>${icon('pennant')} 主线</span>${g.title}</h3><p>${g.objective}</p></div>
    <div class="mission side"><h3><span>${icon('star')} 支线</span>停摆的报时鸮</h3><p>${side}　·　旧图纸 ${['clock','customs'].filter(k=>s.finds.includes(k)).length}/2</p></div>
    <div class="travelers">${party}${ids.length===1?'<small>独自旅行</small>':''}</div>
    <div class="gear">${icon('chip')} ${s.upgrade?'镀金探针　攻击 +5':'标准探针'}<span>${s.seals.length===4?'星砂护符　耐久 +25':'晶砂采集 '+s.seals.length+' / 4'}</span>
      <i>${[0,1,2,3].map(i=>`<i class="gem ${i<s.seals.length?'lit':''}"></i>`).join('')}</i></div>
    <div class="pouch"><span>${icon('bottle')} 修复液 × ${s.tonic}</span><span>${icon('coin')} 晶砂 × ${s.coins}</span><span>${icon('clock')} ${clock(s.elapsed)}</span></div>
    <p class="note">${icon('book')} ${memo}</p></article>
    <nav>${links.map(([id,ic,t])=>btn(id,icon(ic)+t)).join('')}</nav></div>`,'large ledger'),
    {go:()=>toMap(),crew:crewPanel,acceptance:()=>inspection(),save:()=>{if(save('manual')){sound.play('save');toast('手动存档已保存')}},
     load:()=>loadMenu(()=>journal(3)),help:helpMenu,settings:()=>settings(()=>journal(5)),quit:()=>{save();title()}},()=>toMap(),idx);
  fillPhotos();
}
function helpMenu(){
  show('help',frame('操作说明',`<p>方向键或 WASD 移动，按住 Shift 奔跑。也能点击地面行走，点击人物、装置或标记会自动靠近并互动。</p>
  <p>按 E、空格或 Enter 确认。用方向键选指令，Esc 返回。Tab 查看地图，G 查看电气图，J 打开手记，M 切换声音，F 切换全屏。</p>
  <p>金色菱形指向当前目标。每次推进故事都会自动保存。点头像或按 1 至 3 切换领队或待命队员。战斗中按 R 分析故障，命中弱点即可削盾。按 V 查看伤害和消耗。</p>
  <p>每战法力全满。普攻回 ${manaGain.attack} MP，防护回 ${manaGain.guard} MP。联携由双方各自支付。选目标时按 Esc 重选，不消耗法力。</p>`+btn('ok','返回手记','wide')),{ok:()=>journal(4)},()=>journal(4));
}
function finale(){
  show('choice',frame('灯火归处',`<p>归潮号已经靠岸。雾里还有七艘船，怎么给它们领路？</p>`+btn('open','公开芯片图纸，让每座小岛都点起灯','wide')+btn('sail','带上样片，和辛岚一起出海领航','wide')+btn('wait','再逛逛，稍后决定','wide')),{open:()=>ending(true),sail:()=>ending(false),wait:()=>toMap()},()=>toMap());
}
function ending(open){
  land='dawn';sound.set('dawn');fade();put('end'+Number(open),true);
  show('end',`<div class="epilogue"><div class="chapter">序 章 终　 /　${read('end0')&&read('end1')?'双结局达成':'雾 中 归 航'}</div>
  <h2>${open?'群岛的灯':'第八艘船'}</h2><p>${open?'天亮前，祁砚把图纸和复测记录发给了各岛。盐场先用旧信标回了一声，风车下接了第二声。七艘船循着接力的灯火回到了潮汐港。':'归潮号再次离港。陆汐把样片接上船头的收音匣，辛岚的女儿站在她身边，一声声领着七艘船穿过浅滩。日出时，孩子们数到了第八面帆。'}</p>
  <p>${s.reserve==='shore'?'西堤的灯下，孩子们举起了手绘的船旗。':s.reserve==='signal'?'归潮号回敲了约好的三短一长。':''}${s.side===3?'阿刻站在小葵肩头，准时敲响了第一声晨钟。':'这一次，船钟和岸上的钟声分毫不差。'}</p>
  <div class="record">二号机委托　·　只有 100 µF 的岛，也想在开泵时听见归航钟。</div>
  <div class="record">信号战共 ${s.turns} 回合　 ·　晶砂采集 ${s.seals.length} / 4　 ·　${clock(s.elapsed)}</div>
  <div class="row">${btn('replay','回到灯塔')}${btn('title','返回标题')}</div></div>`,{replay:()=>toMap(true),title},title);
}
