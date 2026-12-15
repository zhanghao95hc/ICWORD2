"use strict";
// Progress changes only at completed objectives. All conversations and experiments can be resumed from the field.
const people={
  navigator:['领航员','归潮号 · 辛岚的女儿','pilotFace'],worker:['西堤泵工','潮音泵站 · 值班室',null],artisan:['外岛工匠','盐场 · 检修间',null],
  lu:['陆汐','混合信号电路设计师','luFace'],qi:['祁砚','数字电路设计师','qiFace'],captain:['辛岚','领航船长 · 电源设计师','captainFace'],
  kid:['小葵','修表铺的学徒','kidFace'],merchant:['黎叔','行脚商人','merchantFace'],owl:['阿刻','报时鸮','owlFace'],bell:['回声','天镜灯塔','dragon'],pilot:['归潮号','领航员 · 船钟传音',null]
};
const tasks=[
  ['退潮灯下的归航钟','到东侧找辛岚，对照两端船钟','captain'],
  ['沉在焊盘下的记录匣','调查码头南面的电光水母','jelly'],
  ['两种声音','从北面高街进入星轨工坊，找祁砚','lab'],
  ['假频的来历','在工坊左边的示波器上找回高音','scope'],
  ['一位之差','去中央芯片台，让最轻的钟声也能点灯','sar'],
  ['错开的钟声','从工坊右侧登上栈桥，依次点亮三座晶柱','pass'],
  ['栈桥守卫','驱散栈桥东侧的赤甲虫','bug'],
  ['最后的回声','登上天镜灯塔，在圆盘下唤醒核心','spire'],
  ['灯火归处','在灯塔核心前决定引航计划','core']
];
const phase=[2,0,1], pillarNames=['中相','末相','初相'];
const routes=['quay','lab','pass','spire'];
function goal(){
  if(s.receiver)return islandGoal();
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
  const local={2:'与工坊里的祁砚交谈',5:'点亮晶柱 · '+['东岸初相','西桥中相','北台末相'][s.relay.length]+'　'+s.relay.length+' / 3',7:'登上中庭，沿中央阶梯到八窗驱动台'};
  const tip=here!==destination?'前往'+names[obj]+'　·　'+title:local[s.stage]||objective;
  return {title,tip,obj,objective};
}
function startGame(){
  s=fresh();land='quay';save();resetCamera();fade();
  talk([
    ['bell','这里是天镜灯塔。退潮，亮红灯。归潮号，立即掉头！'],
    ['captain','陆汐，听！那声钟那么高，她明明在喊「我要进港」！','tones'],
    ['captain','三短，一长……最后这一下总拖着不肯停。是我女儿。','rhythm'],
    ['lu','高音该亮绿灯，低音才亮红灯。塔里那块分辨钟声的芯片，是我签字装上去的。','tones'],
    ['captain','又是船舷擦过浮标的声音。她已经绕了两圈。再往外就是暗礁了。'],
    ['lu','辛岚，跟我去广场东边。把船上敲的和塔里录的各听一遍，看看哪儿出了错。']
  ],()=>{toMap(true);toast('走近金色标记按 E 调查，也可以直接点击标记')});
}
function talk(lines,done=()=>toMap()){
  const partner=siteList().find(p=>p.actor&&lines.some(([who])=>p.id===who)&&rangeTo(p)<194);
  if(partner)facePoint(partner);
  let i=0,last='',changedAt=-Infinity;
  conversation={partner,speaker:lines[0][0]};
  const next=()=>{if(++i<lines.length)line();else{conversation=null;done()}};
  const previous=()=>{if(i>0){i--;line()}};
  const chapter=names[s.map];
  show('talk',`<div class="letterbox"></div><div class="dialogPlace">${icon('pennant')} ${chapter}<i></i>${goal().title}</div><div class="portraits"></div>
    <section class="textbox"><div class="speaker"></div><div class="line"></div><div class="followUp"></div><div class="next"></div></section>`,{next,previous,ask:toggleAnswer});
  const layer=ui.querySelector('.portraits'),speaker=ui.querySelector('.speaker'),lineBox=ui.querySelector('.line');
  function line(){
    const [who,text,topic]=lines[i],[name,job,portrait]=people[who];
    conversation.speaker=who;
    if(last!==who){
      const prior=layer.lastElementChild;
      const stamp=performance.now();
      const skip=stamp-changedAt<204||layer.childElementCount>1||prior?.getAnimations().some(a=>a.playState==='running');
      changedAt=stamp;
      const radio=['artisan','worker','pilot'].includes(who)||who==='bell'&&s.stage===0;
      const pic=radio?signalReceiver(who==='pilot',who):img[portrait].cloneNode();
      if(!radio){pic.className='portrait portrait-'+who+(who==='bell'?' minor':'');pic.alt=name}
      const tone=({navigator:'#79f0de',captain:'#9fe1bd',lu:'#86eee7',qi:'#ffcb83',bell:'#ff9980',pilot:'#84f8e4'})[who]||'#efd18b';
      ui.style.setProperty('--voice',tone);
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
    if(who==='pilot'&&last!==who)sound.bell(3000);
    lineBox.textContent=text;
    conversation.topic=topic;conversation.asking=false;renderAnswer();
    if(opts.motion)lineBox.animate([{opacity:.35,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:137,easing:'ease-out'});
    ui.querySelector('.textbox').style.setProperty('--progress',((i+1)/lines.length*100)+'%');
    ui.querySelector('.next').innerHTML=`${i?'<button tabindex="-1" data-id="previous">'+keycap('←')+' 上一句</button>':''}<i class="lineBeads" aria-label="第 ${i+1} 句，共 ${lines.length} 句">${lines.map((_,n)=>'<i class="'+(n===i?'active':n<i?'past':'')+'"></i>').join('')}</i><div class="continueLine">${keycap('E')} ${i===lines.length-1?'确认':'继续'}　<span>◆</span></div><div class="returnLine">${keycap('E')} 或 ${keycap('Esc')} 回到原句</div>`;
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
    </g></svg><div class="place">${names[s.map]}<span>${s.receiver?'二号 · '+(s.receiver.twin?'Ⅲ':s.receiver.beacon?'Ⅱ':'Ⅰ'):s.map==='vault'?'Ⅰ · B1':roman[routes.indexOf(s.map)]||'Ⅰ'}</span><em id="area"></em></div>
  <div class="quest">${icon('pennant')} ${g.tip}</div></div>
  <div class="mapControls"><span>${icon('coin')} ${s.coins}</span><button id="chart">${icon('chart')} 地图${keycap('Tab')}</button><button id="log">${icon('book')} 旅程手记${keycap('J')}</button></div>
  <div id="markers"></div><div id="near"></div>
  ${leaders}${bankHud()}<aside class="tips mapTips">${keycap('W A S D')} 移动　${keycap('Shift')} 奔跑　${keycap('E')} 互动　${keycap('Esc')} 菜单</aside>`,
    {...Object.fromEntries(ids.map((id,i)=>['lead'+i,()=>chooseLeader(i)])),observe:observeBank},()=>journal());
  fillPhotos();
  $('log').onclick=()=>journal();
  $('chart').onclick=chart;populate();
}
function points(){
  const a=[];
  const add=(id,label,u,v,type,actor='',dy=0)=>a.push({id,label,...HD.screen(u,v),actor,type,dy});
  if(['hall','model','bay','lane'].includes(s.map)){islandPoints(add);return a}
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
  if(s.receiver)islandPoints(add,a);
  return a;
}
function interact(id){
  if(mode!=='map')return;
  keys.clear();target=null;walking=false;
  const facing=sites.find(p=>p.id===id);if(facing?.actor)facePoint(facing);
  if(s.receiver&&islandInteract(id))return;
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
      else if(s.side===2)talk([['owl','咔嗒。咔嗒。……当！'],['kid','阿刻！我叫你去听钟，你还真等到有人回它才肯走呀。'],['captain','小葵，等船进港，能借它在码头敲第一声吗？'],['kid','说好了。这颗蓝宝石先借给你们，拧上发条能多存一格电。']],()=>{s.side=3;s.tonic++;update(s.stage,'支线完成 · 初始增幅 +1，修复液 +1')});
      else talk([['kid','我在教阿刻打拍子。等船回来的时候，整条街都能听见！']]);break;
    case 'owl':talk([['owl','嘀、嘀、嘀……嘀——咔。'],['captain','最后那一声，它也拖长了。小家伙，翅膀怎么裹着一根红毛线？'],['lu',s.finds.includes('divider')?'这根发条上有小葵刻的时标。慢的是塔里的钟，阿刻一拍也没走错。':'它守在瀑布边，替岸上的人记着船钟。把发条拧紧，我们带它回港。']],()=>{s.side=2;update(s.stage,'带阿刻回潮汐港找小葵')});break;
    case 'merchant':shop();break;
    case 'captain':
      if(!s.stage)talk([['captain','她第一次独自领船。出门前还跟我打赌，说这么大的雾，我一定认不出她。你听，她输了吧？'],['captain','浪声这么大，你听得清吗？'],
        ['lu','甲尺把浪和钟声都记下来了，乙尺只记了浪。扣掉两边相同的浪，就能听清了。','subtract']],receiver);
      else talk([['captain',s.stage>=7?'岸上所有的灯都给你留着。':'听高低。高音是要回港，低音才是退潮。']]);break;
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
      if(s.stage<5)return toast('先在工坊调好记钟声的速度和亮灯的门槛');
      travel('pass',s.map==='lab'?-9.5:16.63,3.65);break;
    case 'spire':
      if(s.stage<7)return toast(s.stage<6?'三座晶柱还没全部接通':'赤甲虫封住了塔门');
      travel('spire',-6.72,2.71);break;
    case 'qi':
      if(s.stage===2)talk([
        ['qi','看这两排灯。上面闪两下，下面才闪一下。下面那排一亮，灯塔就记一次钟声。','sample'],
        ['captain',s.reserve==='shore'?'西堤的灯早就不闪了，怎么塔还慢半拍？':'我女儿听见我回钟了。塔还在叫她掉头。电不是已经稳了吗？'],
        ['qi',s.finds.includes('divider')?'你带来的刻痕纸上，少掉的正好是一半。开泵那会儿，塔把记录速度减半了。':'昨晚一缺电，塔就自动省电。原来每秒记八千次，后来只记四千次。','sample'],
        ['qi','糟了。省电这段是我写的，得有人亲手调回去。我忘了写进交班簿。'],
        ['lu','走，去左边的示波器。放同一段钟声，换几档速度，听听哪一档能认出归航的高音。','scope']
      ],()=>update(3,'祁砚加入队伍 · 解锁双相采样'));
      else talk([['qi',s.stage<5?'示波器上两条线要对齐，用电还得在九毫瓦以内。':'先去东岸，再去西桥，最后去北台。点错了也不会烧掉，放心。']]);break;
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
      if(s.relay.length===3)update(6,'三只钟已对齐 · 东桥降下　／　祁砚领悟「帧号比对」');else update(5,pillarNames[i]+'已接通');break;
    }
    case 'layout':
      if(s.trim)return toast('校准表已载入 · 覆海潮伤害降低 18');
      layoutGame();break;
    case 'core':
      if(s.stage===8)return s.checked?finale():retest();
      talk([
        ['bell','07 号，退潮，掉头。07 号，退潮，掉头……','ticket'],
        ['qi',s.finds.includes('tickets')?'跟海关的重票一样。瞧，龙身上每片鳞都刻着 07。':'新设置已经传到了，可你看龙的鳞片。每一片都刻着 07。'],
        ['qi','它在反复播放那道错的退潮令。难怪塔听不见后来的钟声！','ticket'],
        ['captain',s.finds.includes('tickets')?'那张票上还有我女儿织的围巾呢。把多出来的撕了，原件得留给我。':'她还在礁外等。陆汐，别让她再绕一圈了。'],
        ['lu','先打掉它的护盾。每次护盾长回来，弱点都会变。看清它怕什么，再出手。','shield']
      ],()=>fight(2));break;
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
  const entries=['高音进港，低音掉头。','噪灵的护盾会被弱点击穿。','记得太慢，会把高音听成低音。','每秒记八千次，终于听清了。','亮灯门槛定在 1010，最轻的钟声也能过。','三相晶柱重新开始供电。','栈桥已畅通。','旧票已清。再同时开泵、点灯试一次。'];
  const ids=membersAt(s.stage);
  const party=ids.map(id=>{
    const role=specialists[id];
    return `<div class="traveler" style="--tone:${role.color}"><span class="cameo" data-photo="${id}"></span>
      <div>${role.name}${id===(s.leader||'lu')?icon('star'):''}<small>${role.job}</small></div></div>`;
  }).join('');
  const links=[['go','sail','继续探索'],['crew','team','同行队员'],['save','save','保存进度'],['load','load','读取存档'],['help','book','操作说明'],['settings','tune','游戏设置'],['acceptance','chip','验收记录'],['echoes','wave','航程回响'],['quit','exit','返回标题']];
  const memo=s.receiver?islandMemo():s.stage>=studyStage&&ids.some(id=>!elective(id))?'研习已开放 · 在「同行队员」中为每人选修一招。':s.checked?'合泵点灯复测通过 · 归潮号已应答。':s.stage===8?'在塔顶同时开泵点灯，记录两毫秒内的读数。':s.stage===2&&s.pump===1?'启动电流 4 mA · 持续 2 ms · 允许压降 50 mV':reserveText()||entries[s.stage-1]||'一封来自灯塔的委托。';
  if(s.receiver)links[6][2]='二号卷宗';
  show('journal',frame('旅程手记',`<div class="journal"><article>
    <div class="mission"><h3><span>${icon('pennant')} 主线</span>${g.title}</h3><p>${g.objective}</p></div>
    <div class="mission side"><h3><span>${icon('star')} 支线</span>停摆的报时鸮</h3><p>${side}　·　旧图纸 ${['clock','customs'].filter(k=>s.finds.includes(k)).length}/2</p></div>
    <div class="travelers">${party}${ids.length===1?'<small>独自旅行</small>':''}</div>
    <div class="gear">${icon('chip')} ${s.upgrade?'镀金探针　攻击 +5':'标准探针'}<span>${s.seals.length===4?'星砂护符　耐久 +25':'晶砂采集 '+s.seals.length+' / 4'}</span>
      <i>${[0,1,2,3].map(i=>`<i class="gem ${i<s.seals.length?'lit':''}"></i>`).join('')}</i></div>
    <div class="pouch"><span>${icon('bottle')} 修复液 × ${s.tonic}</span><span>${icon('coin')} 晶砂 × ${s.coins}</span><span>${icon('clock')} ${clock(s.elapsed)}</span></div>
    <p class="note">${icon('book')} ${memo}</p></article>
    <nav>${links.map(([id,ic,t])=>btn(id,icon(ic)+t)).join('')}</nav></div>`,'large ledger'),
    {go:()=>toMap(),crew:crewPanel,acceptance:()=>inspection(),echoes:()=>voyageLog(),save:()=>saveMenu(()=>journal(2)),
     load:()=>loadMenu(()=>journal(3)),help:helpMenu,settings:()=>settings(()=>journal(5)),quit:()=>{save();title()}},()=>toMap(),idx);
  fillPhotos();
}
function helpMenu(){
  show('help',frame('操作说明',`<p>方向键或 WASD 移动，按住 Shift 奔跑。也能点击地面行走，点击人物、装置或标记会自动靠近并互动。</p>
  <p>按 E 或 Enter 确认，对话中按 ← 回看，有问题时按 Q 追问。Esc 返回。Tab 查看地图，G 查看${s.receiver?'二号卷宗':'电气图'}，J 打开手记和「航程回响」，M 切换声音，F 切换全屏。</p>
  <p>金色菱形指向当前目标。每次推进故事都会自动保存。点头像或按 1 至 3 切换领队或待命队员。战斗中按 R 分析故障，命中弱点即可削盾。按 V 查看伤害和消耗。</p>
  <p>每战法力全满。普攻回 ${manaGain.attack} MP，防护回 ${manaGain.guard} MP。联携由双方各自支付。选目标时按 Esc 重选，不消耗法力。</p>`+btn('ok','返回手记','wide')),{ok:()=>journal(4)},()=>journal(4));
}
function finale(){
  show('choice',routeSwitch(true),{open:()=>ending(true),sail:()=>ending(false),wait:()=>toMap()},()=>toMap());
}
function ending(open){
  endingAt=now;isRelay=open;
  land='dawn';sound.set('dawn');fade();put('end'+Number(open),true);
  show('end',`<div class="epilogue"><div class="chapter">序 章 终　 /　${read('end0')&&read('end1')?'双结局达成':'雾 中 归 航'}</div>
  <h2>${open?'群岛的灯':'第八艘船'}</h2><p>${open?'祁砚把图纸寄往各岛。第一页有圈淡淡的水印，圈里是陆汐的字「试灯时，记得开泵」。天亮前，盐场的旧灯先亮了，接着是风车下的第二盏。七艘船循光进港。':'辛岚把舵交给了女儿。陆汐在船头接好新芯片，跟着船钟数过七面帆。靠岸时，小葵在堤上大喊：“还少一艘！你们忘了数自己！”'}</p>
  <p>${s.reserve==='shore'?'西堤教室的窗上，贴满了孩子们剪的纸船。':s.reserve==='signal'?'母女俩隔着甲板又敲了一遍三短一长。':''}${s.side===3?'阿刻站在小葵肩头，准时敲响了第一声晨钟。':'这一次，船钟和岸上的钟声分毫不差。'}</p>
  <div class="record">二号机委托　·　外岛的柜子太小，装不下救过港口的那颗电容。</div>
  <div class="record">信号战共 ${s.turns} 回合　 ·　晶砂采集 ${s.seals.length} / 4　 ·　${clock(s.elapsed)}</div>
  <div class="row passage">${btn('continueIsland','启程 · 归潮二号')}${btn('replay','回到灯塔')}${btn('title','返回标题')}</div></div>`,{continueIsland:()=>inheritIsland(open),replay:()=>toMap(true),title},title);
}
