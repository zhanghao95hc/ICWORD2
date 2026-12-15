"use strict";
// Signal traces, recorded evidence and controls share the same scene state.
// The envelope is seconds long. Individual carrier traces show a 1 ms window.
function cadence(hz){
  return `<div class="cadence" aria-label="三短一长"><span>归潮号　·　三短一长</span>
    <i></i><i></i><i></i><i></i><b>${hz?hz/1000+' kHz':'静音 · 零交点'}</b></div>`;
}
function listen(hz){
  sound.bell(hz);
  if(!hz||!opts.motion)return;
  ui.querySelectorAll('.cadence i').forEach((n,i)=>n.animate(
    [{background:'#ffda8a',boxShadow:'0 0 18px #ffc261'},{background:'#87ffe2'}],
    {delay:[18,258,498,898][i],duration:i===3?570:120}));
}
function receiver(diff=false,tower=false,focus=0){
  const hz=tower?1000:3000;
  const scope=(f,y,color)=>`<path d="${Array.from({length:321},(_,i)=>(i?'L':'M')+(136+i*2.3).toFixed(1)+' '+(y-f(i/320)*29).toFixed(1)).join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>`;
  const signal=t=>Math.sin(6*Math.PI*t),swell=t=>.94*Math.sin(4*Math.PI*t)+.26*Math.sin(26*Math.PI*t);
  const label=diff?(tower?'塔端':'船端'):'两尺';
  const trace=`<svg class="meterGlass" viewBox="0 0 900 260" role="img" aria-label="甲尺含船钟与共模干扰，乙尺记录共模干扰">
    <path d="M130 49H880M130 132H880M130 215H880" fill="none" stroke="#9cd5c759"/>
    <g fill="#dfdcc4" font-size="20"><text x="23" y="56">甲尺 A</text><text x="23" y="139">乙尺 B</text><text x="23" y="222">${diff?(tower?'塔端回放':'A − B'):'等待相减'}</text></g>
    ${scope(t=>swell(t)*.61+signal(t)*.54,49,'#7de7e7')}${scope(t=>swell(t)*.61,132,'#eabf7b')}
    ${diff?scope(tower?t=>-.54*Math.sin(2*Math.PI*t):t=>.54*signal(t),215,tower?'#ffad83':'#75ffca'):''}</svg>`;
  const audition=atTower=>{receiver(diff,atTower,atTower?1:0);listen(atTower?1000:3000)};
  const done=()=>talk([
    ['lu','听，船上敲的是高音。再听塔里录的，整整低了一大截。','tones'],
    ['captain','难怪她一直在绕圈。她在问能不能回家，塔却一次次叫她往外走。'],
    ['captain','南泊位有个记录匣，能查出塔从几点开始听错的。糟了，水母的触须缠住了两根线！'],
    ['lu','它让两根线一起抖。刚才我们怎么去掉浪声的？用「差分消噪」试试。','shield']
  ],()=>update(1,'南泊位 · 战斗中按 R 查看干扰和克制技能'));
  show('receiver',frame('潮汐港　·　差分检流井',`<div class="experiment">
    <div class="legend"><span>输入焊盘　/　双路探针</span><b>${label}　·　1 ms</b></div>
    ${trace}${cadence(hz)}
    <div class="row">${btn('ship','试听船钟',!tower?'chosen':'')}${btn('tower','试听塔端',tower?'chosen':'')}</div>
    <div class="feedback">${diff?'船上敲的是高音（3 kHz，进港），塔里录成了低音（1 kHz，掉头）。':'海浪让两把尺同时抬高，只有甲尺接着船钟。拉下手柄，扣掉共同的起伏。'}</div>
    <div class="row">${diff?btn('record','记录两端差异'):btn('subtract','拉下相减手柄　A − B')}${btn('back','离开检流井')}</div></div>`,'bench'),
    {ship:()=>audition(false),tower:()=>audition(true),subtract:()=>{receiver(true,false,2);listen(3000)},record:done,back:()=>toMap()},()=>toMap(),focus)
}

// Two non-blocking side instruments. Their readings persist separately from
// the half-sheets so revisiting cannot award a second set of supplies.
function fieldInstrument(step=0){
  const clock=s.map==='clock',tag=clock?'divider':'tickets';
  const row=(title,n,d)=>`<div class="benchRow"><span>${title}</span><div>${Array.from({length:16},(_,i)=>`<i class="${n&&i%d<d/2?'high':''}"></i>`).join('')}</div><b>${n?n+' kHz':'—'}</b></div>`;
  const ticket=(title,ids)=>`<div class="benchRow tickets"><span>${title}</span><div>${ids.map(x=>`<i>${x}</i>`).join('')}</div></div>`;
  const graph=clock?row('摆轮时标',8,2)+row('一分为二',step>=1?4:0,4)+row('再分一半',step>=2?2:0,8):
    ticket('收到',['05','06','07'])+ticket('放行',['05','06',...(step?['07']:[]),...(step===2?['07']:[])]);
  const hint=(clock?['转动观察环，给摆轮的每两个刻痕记一笔。','八响变成四响。再把四响送到第二枚摆轮。','大钟没慢。接到中间那只轮子上，记钟声的速度就会减半。']:
    ['对照上下两行。闸口已经收到了 07 号，还没放行。','归潮号领到了第 07 号票。登记杆没弹回，再松一下手。','收到一张 07 号票，放行栏却记了两笔。闸口把同一张票用过两回！'])[step];
  const done=()=>{
    if(!s.finds.includes(tag)){s.finds.push(tag);save()}
    talk([['lu',clock?'小葵用阿刻的发条给慢钟对时。她在纸边圈了两次，昨晚十一点，少了一半刻痕。':'第 07 号旁写着，归潮号，出港八人，另带给守塔人的手织围巾一条。']])
  };
  show('instrument',frame(clock?'白昼钟表铺　·　分频观察环':'旧海关　·　帧号登记杆',
    `<div class="meterGlass fieldReadout">${graph}</div><div class="feedback">${hint}</div>
    <div class="row">${btn('step',step===2?'记下读数':clock?'转动观察环':step?'松开登记杆':'拉下登记杆')}${btn('back','返回房间')}</div>`,'bench'),
    {step:()=>step===2?done():fieldInstrument(step+1),back:()=>toMap()},()=>toMap())
}

function pumpTrace(cap,rate,old=0,trip=false){
  const path=n=>`M150 34H286L692 ${34+8000/n*.54} Q739 34 820 34H880`;
  const spikes=Array.from({length:29},(_,i)=>{
    const x=159.125+i*25.375;
    const dense=(trip&&x<692)||rate===8;
    return dense||i%2===0?`M${x} 192v-30h${dense?12:24}v30`:''
  }).join('');
  return `<svg class="meterGlass" viewBox="0 0 900 231" role="img" aria-label="同一时间轴上的泵站板端电压和工坊采样时钟">
    <g stroke="#82bacc61" fill="none"><path d="M146 34H880M146 138H880M146 192H880M286 20V203M692 20V203"/></g>
    <path stroke="#ff996e" stroke-dasharray="6 6" d="M146 61H880"/>
    ${old&&cap!==old?`<path stroke="#e8c686" stroke-dasharray="4 6" stroke-width="2" fill="none" d="${path(old)}"/>`:''}
    <path class="powerRun" stroke="#63ffe1" stroke-width="3.5" fill="none" d="${path(cap)}"/>
    <path stroke="#ffdf9c" fill="none" stroke-width="2.5" d="${spikes}"/>
    <g fill="#d7ebe5" font-size="19"><text x="20" y="41">板端电压</text><text x="20" y="183">采样时钟</text>
      <text x="222" y="224">启动　0 ms</text><text x="673" y="224">2 ms</text><text x="151" y="88" fill="#ffa68d">限值 50 mV</text>
      <text x="766" y="151" fill="#ffe2a0">${rate} kS/s</text></g></svg>`
}

// Old and intermediate recordings are read-only. Only the live trial can
// acknowledge the ship, so trying a bad case never rolls back a repair.
function retest(index=0,ran=false){
  const trials=[['昨夜记录',100,4],['只补储能',220,4],['现场联试',220,8]];
  const [,cap,rate]=trials[index],ok=ran&&index===2,mv=(8000/cap).toFixed(1);
  const hint=['泵一开，电压就掉了。灯塔为了省电，只记下一半的拍子。再看「只补储能」。','换了大电容，电压稳了，记钟声还是慢。选「现场联试」，试试调快后的钟。','水泵在转，钟声也听清了。高音，进港！快回应归潮号。'];
  function send(){
    s.checked=true;save();sound.play('save');
    talk([
      ['pilot',s.reserve==='shore'?'归潮号呼叫岸上。西堤的灯我看见了。娘，你还在闸边吗？':s.reserve==='signal'?'娘！刚才那一声我听见了。你也把最后一下拖得那么长。':'归潮号呼叫岸上。三短一长，收得到吗？'],
      ['captain','我在。八扇窗都绿了。慢慢过礁，娘等你。'],
      ['pilot',s.finds.includes('tickets')?'八个人，一个不少。还有给守塔人的围巾，拆了点红毛线补船旗，可不许嫌短。':'收到。最后一根浮标过了……绳子接住！'],
      ['qi',s.finds.includes('divider')?'小葵送来了昨夜的刻痕纸。新钟和旧摆轮一拍不差。07 号这次只放行了一回。':'船靠岸了。07 号只放行了一回。陆汐，借你的笔用用。'],
      ['lu','给。上回空着的「同时开泵、点灯」这一栏，我先签。辛岚，开泵人签在我旁边。'],
      ['qi','雾里还有七艘船。外岛也想装灯，可他们的柜子太小，只装得下咱们换掉的那种小电容。'],
      ['lu','那就把「只能用小电容」写在新图纸第一行。今晚，咱们先把船接回来。']
    ],finale)
  }
  show('retest',frame('天镜灯塔　·　合泵点灯复测',`<div class="experiment">
    <div class="row">${trials.map(([tag],i)=>btn('case'+i,tag,i===index?'chosen':'')).join('')}</div>
    <div class="legend readings"><span>板端储能　${cap} µF</span><b>${ran?'压降　'+mv+' mV':'启动负载　4 mA'}</b><span>${index===2?'阈值　1010₂':'旧档　23:00'}</span></div>
    ${ran?pumpTrace(cap,rate,index?100:0,index===0):'<div class="meterGlass standby">待命　/　同时启动水泵与引航灯</div>'}
    ${trialLamps(ran,mv,rate)}
    <div class="feedback ${ran&&!ok?'red':''}" role="status">${ran?hint[index]:'选取记录回放，或切到现场联试。旧档只供对照，不会覆盖当前设置。'}</div>
    <div class="row">${btn('run',index===2?'同时开泵、点灯':'重放启动记录')}${btn('answer','回应归潮号','',!ok)}${btn('leave','稍后再测')}</div></div>`,'bench'),
    {...Object.fromEntries(trials.map((_,i)=>['case'+i,()=>{sound.bell(0);retest(i)}])),
     run:()=>{retest(index,true);listen(rate===8?3000:1000)},answer:()=>{if(ok)send()},leave:()=>toMap()},()=>toMap(),ran?(ok?4:index+1):3);
}

function netlist(cancel){
  if(s.receiver)return islandBook(cancel,'netlist',s.receiver.twin?4:0);
  const power=s.pump>=2,rate=s.stage>=4,lit=s.checked;
  const readout=[
    ['quay','输入焊盘',s.stage?'3 kHz':'待相减',s.stage>0],
    ['lab','采样保持',rate?'8 kS/s':s.pump?'4 kS/s':'待测',rate],
    ['pass','时钟树',s.relay.length+' / 3 相',s.stage>=6],
    ['spire','输出窗',lit?'已应答':s.stage===8?'待复测':'未放行',lit],
    ['vault','板端供电',power?'220 µF':s.pump?'100 µF':'待测',power],
    ['clock','分频旁证',s.finds.includes('divider')?'8 → 4 → 2':'可调查',s.finds.includes('divider')],
    ['customs','航海簿',s.finds.includes('tickets')?'07 × 2':'可调查',s.finds.includes('tickets')]
  ];
  const cards=readout.map(([key,tag,value,done],i)=>{
    const x=118+[0,1,2,3,0,1,3][i]*260,y=i<4?111:359;
    return `<g transform="translate(${x} ${y})" text-anchor="middle">
      <rect x="-105" y="-75" width="210" height="150" rx="6" fill="#0c2731" stroke="${key===s.map?'#ffda8b':'#51747a'}" stroke-width="${key===s.map?3:1}"/>
      <text y="-39" fill="#ffdd9f" font-size="24">${key===s.map?'◆ ':''}${names[key]}</text><text y="2" fill="#c5d8d5">${tag}</text>
      <text y="46" fill="${done?'#74ffe0':'#ffbc8f'}" font-size="24">${value}</text></g>`
  }).join('');
  const hint={quay:'船钟接在甲尺。水波同时抬高两尺，相减能留下船钟。',vault:'铜轨向东供电，深色沟渠送电流返回。水泵和灯塔共用这段电缆。',lab:'左边调快记录钟声的速度，中间试亮灯的门槛。调好再上东梯。',clock:'校时日志留下了分频前后的时标。',customs:'对照收到和放行两栏的编号，寻找重复的数据。',pass:'东岸、西桥、北台依次送电。三路时钟都来自同一只主钟。',spire:lit?'八扇输出窗已经同步。':s.trim?'设计台已调出预存校准表。':'中庭东侧可用阵列练习解锁校准表。'};
  show('netlist',frame('首版引航芯片　·　电气图',`<svg class="meterGlass" viewBox="0 0 1020 462" font-size="21" role="img" aria-label="输入、采样、时钟树与塔端的信号路径">
    <g stroke-width="4" fill="none"><path d="M118 111H898" stroke="#79decf"/>
    <path d="M118 284V228H898V186M378 228V186M638 228V186" stroke="#f4bf65"/>
    <path d="M378 284V186M898 284V186" stroke-dasharray="4 7" stroke="#91aabb" stroke-width="2"/></g>
    <text x="525" y="271" fill="#f4bf65">供电母线</text>
    <text x="533" y="358" fill="#79decf">→　信号链</text><text x="533" y="403" fill="#91aabb">┄　旁证</text>
    ${cards}</svg>
    <div class="feedback">${hint[s.map]}</div>
    <div class="row">${btn('chart','步行图')}${btn('close','返回探索')}</div>`,'bench electrical'),{chart,close:()=>toMap()},cancel)
}

// Prologue entries are observations on the first board, not certificates for
// the next chip. Route through the same exits as normal walking, even on a
// remote inspection request, so this never unlocks a closed story gate.
function inspection(i=0){
  if(s.receiver)return islandBook(()=>journal(6),'inspection',s.receiver.twin?4:0);
  const rows=[
    ['钟声判决','辛岚的女儿','3 kHz 归航，1 kHz 退潮。','输入与采样',s.checked?'合泵时收到 3 kHz 的新呼号。':s.stage>=4?'台架已恢复 3 kHz，等待塔端联试。':s.stage?'船端 3 kHz，塔端却报 1 kHz。':'两把尺都在涨。先听辛岚的船钟。','quay','captain'],
    ['启动压降','西堤泵工','4 mA 持续 2 ms，跌落不超过 50 mV。','板上储能',s.pump>=2?'220 µF，跌落 36.4 mV。':s.pump?'昨夜 100 µF，跌落 80 mV。':'泵站尚无读数。','vault','logbook'],
    ['单次放行','祁砚','一次呼号只交付一次。','帧号与放行队列',s.stage>=8?'重复的 07 帧已清除。':s.finds.includes('tickets')?'航海簿上同一张票放行了两次。':'到旧海关对照收、发两栏。','customs','memo'],
    ['功耗预算','黎叔','采样支路不超过 9 mW。','采样时钟',s.stage>=4?'8 kS/s，9 mW。':s.pump?'保护档锁在 4 kS/s。':'工坊尚未复核。','lab','scope'],
    ['恢复应答','小葵','恢复供电后，接住下一段完整呼号。','阈值、三相送电与输出窗',s.checked?'八窗同步，归潮号已应答。':s.stage===8?'旧帧已清。还缺一次合泵点灯联试。':s.stage>=5?'阈值 1010₂。晶柱已接通 '+s.relay.length+' / 3。':'尚未向灯塔送出新参数。','spire','core']
  ];
  const [title,who,expected,module,observed,area,probe]=rows[i];
  const here=s.map;
  const path={clock:'quay',customs:'quay',vault:'quay',spire:'pass',pass:'lab',lab:'quay'};
  const ancestors=key=>key?[key,...ancestors(path[key])]:[];
  const route=ancestors(area),up=ancestors(here);
  const anchor=route.find(k=>up.includes(k));
  const next=anchor===here?route[route.indexOf(here)-1]:path[here];
  const available=!(area==='vault'&&s.stage<2||area==='lab'&&s.pump<4||area==='spire'&&s.stage<7);
  const dest=here===area?probe:next==='quay'&&['clock','customs'].includes(here)?'street':next;
  const point=available&&points().find(p=>p.id===dest);
  function routeTo(){toMap();journeyTo(sites.find(p=>p.id===dest))}
  show('inspection',frame('旅程手记　·　首版验收记录',`<div class="row">${rows.map(([name],j)=>btn('req'+j,'R'+(j+1)+' '+name,i===j?'chosen':'')).join('')}</div>
    <div class="meterGlass records"><h3>${title}　·　${who}</h3>
      <p><b>期望</b>${expected}</p><p><b>观测</b>${observed}</p><p><b>模块</b>${module}</p>
      <p><b>测点</b>${names[area]}　·　${point?(area===here?'已在本区':'先经 '+point.label):available?'读数已归档':'随主线开放'}</p>
    </div><div class="row">${btn('locate',point?'走向'+point.label:'查看电气图')}${btn('back','返回手记')}</div>`,'bench electrical'),
    {...Object.fromEntries(rows.map((_,j)=>['req'+j,()=>inspection(j)])),locate:point?routeTo:()=>netlist(()=>inspection(i)),back:()=>journal(6)},()=>journal(6),i)
}
