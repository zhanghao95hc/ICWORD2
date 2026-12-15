"use strict";
// The only persistent state belongs to the inherited voyage. Instrument
// previews, the selected teammate's view and replay cursors stay local.
const bankAsides={
  probe:['探针能听见什么？','陆汐','探针能把看不见的电压画出来。把前后两处的线叠起来，第一处走样的地方就值得仔细查。','入口 · 原来的声音','下一站 · 哪里变了'],
  gap:['为什么画两条线？','辛岚','像水箱。水快空时停用，得存够一截水再开。关和开各有一条线，水面晃一晃就不用反复开关。这叫迟滞。','降过下线 · 暂停','升过上线 · 允许恢复'],
  filter:['低通能挡住什么？','陆汐','钟声起伏得慢，绳子的尖啸起伏得快。低通让慢的通过，把快的削弱。门关得过紧，连钟声也会弱下去。','3 kHz · 留下船钟','12 kHz · 削弱尖啸'],
  corner:['怎么还要看天气？','辛岚','有的芯片天生快些，有的慢些。供电和冷热也会改变它的速度。我们把这三件事合在一起试，看看最慢时得等多久。','PVT · 工艺、电压、温度','µs · 一秒的一百万分之一'],
  offset:['偏左一点也要紧吗？','陆汐','试想两边一样重，一只秤却总偏左。比较器也会这样。两声钟差得很小时，这一点偏差就可能让它判错。','同一只换天气 · 查启动','同一天换表 · 查偏差'],
  busy:['为什么不能先把牌放下？','祁砚','举牌就是告诉对方「有你的信」。对方忙时还没接住，手先松了，他一抬头什么也看不见。这种等下游腾出手的情形叫背压。','手举着 · 请求还在','牌不换 · 内容不变'],
  mock:['木匣也能顶班？','祁砚','我按静湾来信做了个替身，约好等几拍才回答。先拿它试我这边的门。等陆汐量完，再换成她的记录复查。','行为模型 · 照约定回话','复测 · 用静湾的记录再试'],
  rtl:['值班表怎么变成电路？','祁砚','每响一拍，先看牌在哪一间、守门人怎么回话，再决定下一拍把牌放哪儿。把这些规则写成电路能用的描述，就叫 RTL。','寄存器 · 记住上一拍','逻辑 · 决定下一拍'],
  ports:['两岸为什么要共用一张图？','陆汐','你说准备好了，我以为能开门，你却只是刚拿到钥匙。得先说清每个信号的意思、什么时候看、到什么时候还算数。','就绪 · 可以开始听','有效 · 这一遍能用']
};
const onBank=()=>s.map==='bay'||s.map==='lane';
const twins=()=>s.receiver.twin;
const bankStops={
  bay:[
    ['probe','接线台',8.54,7.94,'chip','在东侧接线台追踪钟声'],
    ['power','独立电源廊',-8.54,7.94,'pulse','到西侧电源廊，给小灯留电'],
    ['band','滤波亭',-8.49,-.84,'wave','上西阶，滤掉尖锐的杂音'],
    ['settle','采样亭',8.49,-.84,'wave','过小桥，试试听多久才听得准'],
    ['match','听针台',0,-9.25,'chip','在上院分清两种晃动的指针']
  ],
  lane:[
    ['idle','一室 · 候铃',-5.72,8.85,'book','在下街第一间值班室领铜牌'],
    ['collect','二室 · 收齐',2.86,8.85,'wave','到右边第二室，收齐一遍钟声'],
    ['hold','三室 · 等回音',5.72,-.12,'pulse','上东阶，守住正在等回话的铜牌'],
    ['release','四室 · 收牌',-2.86,-.12,'book','到左边第四室，核对回话再收牌'],
    ['bench','四路试车台',0,-8.46,'chip','上西阶，在大钟下试四种情形']
  ]
};
const farBank=id=>id==='bay'?'lane':'bay';
const bankCount=(t,map)=>bankStops[map].filter(([k])=>t.done[k]).length;
const bankProgress=t=>'静湾 '+bankCount(t,'bay')+'/5　·　寄存器巷 '+bankCount(t,'lane')+'/5';
const nextStop=(t,map)=>bankStops[map].find(([id])=>!t.done[id]);
function bankTask(t){
  const here=onBank()?s.map:t.last;
  for(const map of [here,farBank(here)]){
    const next=nextStop(t,map);
    if(next)return [true,map,next[0],next[5]]
  }
  return [true,here,'joint',t.signed?'两岸已签收 · 可重读来信或自由探索':'去上层西侧的签收台，对齐两岸图纸']
}
function bankPoints(add,t){
  if(!t){add('model','返回沙盘室',0,s.map==='bay'?12.67:11.41,'back');return}
  const bay=s.map==='bay';
  add('ferry','返回沙盘室',0,bay?12.67:11.41,'back');
  for(const [id,label,x,z,type] of bankStops[s.map])add(id,label,x,z,t.done[id]?'check':type,'',id==='match'||id==='bench'?219:161);
  add('joint','两岸签收台',-6.69,bay?-9.61:-8.76,t.signed?'check':'book','',134);
  add('cross','渡门 · '+names[farBank(s.map)],7.81,bay?-10.09:-8.77,'way','',155)
}
function startBanks(){
  const r=s.receiver;
  if(r.twin)return embark();
  r.chapter=3;
  r.twin={last:r.first==='analog'?'bay':'lane',seen:{},done:{},trials:{},agreement:[],signed:false,versions:{bay:1,lane:1}};
  visitBank(r.twin.last)
}
function embark(){
  const t=twins();
  islandPanel('第三章 · 两岸同时开工',bankRoutes(t)+
    '<p>'+bankTask(t)[3]+'</p><div class="row">'+btn('bay','前往静湾')+btn('lane','前往寄存器巷')+btn('leave','留在这里')+'</div>',
    {bay:()=>visitBank('bay'),lane:()=>visitBank('lane'),leave:returnField},returnField,bankTask(t)[1]==='bay'?0:1)
}
function visitBank(map){
  const t=twins(),bay=map==='bay',first=!t.seen.bay&&!t.seen.lane;
  t.last=map;
  travel(map,0,bay?10.18:10.22);
  if(t.seen[map])return;
  const opening=first?[
    ['pilot','天快亮了。娘，雾里只看得见一盏小灯。它一闪，我就把手搭上了舵。是叫我走吗？','amber'],
    ['captain','先别动。你看看那盏灯，是不是跟咱们船舱里的一样？'],
    ['pilot','是啊。可从这么远看，它也像一扇刚打开的窗。'],
    ['qi','我昨晚跟守门人说，等钟一走就开门。'],
    ['lu','祁砚，你说的「好了」，是钟走了？我说的是，咱们能听清她了。']
  ]:[['lu',bay?'铜牌送过来之前，得先弄清楚，牌上记的是不是她敲的那一声。':'就算静湾听清了，咱们也得守着这张票，看它会不会开两次门。']];
  const route=bay?[
    ['captain',s.receiver.first==='digital'?'看，我给小灯单接了一路电。哪怕整条街都黑了，她也看得见。':'祁砚寄来一盏会眨眼的小灯。闸口还没回话，它就一直闪。'],
    ['lu','听，钟已经走了。可上院那根用来量声音的指针还在晃。现在就量，同一声钟能量出两个数。','stable'],
    ['captain','从码头右边那张桌子查起。你顺着钟声走，我去对面看供电。']
  ]:[
    ['qi',s.receiver.first==='analog'?'我给「等回话」装的灯闪了两次。可我手上，明明只有这一块铜牌。':'辛岚那盏小灯，停电时也亮着。可下面的值班室一来电，就想把昨晚的票再送一次。'],
    ['qi','跟我走一趟。只带一块 07 号铜牌，穿过四间值班室。你当送信人，我替你看着闸门。','ticket'],
    ['lu','从左边第一间开始。走到街尾就上台阶，转回来往前走。']
  ];
  talk([...opening,...route],()=>{t.seen[map]=true;update(8,'第三章　两岸同时开工　·　G 查看图纸')})
}
function bankInteract(id){
  const t=twins();
  if(id==='ferry'||id==='model'){travel('model',0,12.45);return true}
  if(id==='cross'){visitBank(farBank(s.map));return true}
  if(id==='joint'){joinDesk();return true}
  const next=nextStop(t,s.map);
  if(t.done[id]){bankBook(returnField,'inspection',s.map,id);return true}
  if(next?.[0]!==id){toast('先去'+next?.[1]+'　·　'+next?.[5]);return true}
  if(s.map==='bay')mirrorStop(id);else relayStop(id);
  return true
}
function recordBank(id,rule,input,want,got,extra={}){
  const t=twins();
  if(t.done[id])return false;
  t.done[id]={rule,input,want,got,version:t.versions[s.map],site:names[s.map]+' · '+bankStops[s.map].find(row=>row[0]===id)[1],...extra};
  save();sound.play('save');return true
}
function bankFinish(note){
  const t=twins(),next=nextStop(t,s.map);
  update(8,note||(next?'已记录　·　'+next[5]:'图纸已封好　·　'+bankTask(t)[3]))
}
// Shared controls for both benches. An incomplete experiment can always
// be dismissed without selecting an answer or signing a report.
function workbench(title,kicker,body,question,choices,focus=0,cancel=returnField,modeName='island',instrument=true){
  const buttons={},html=choices.map(([id,label,action,active,disabled])=>{
    buttons[id]=action;return btn(id,label,active?'chosen':'',disabled)
  }).join('');
  buttons.leave=cancel;
  const heading=`<div class="shoreHeading">${icon('chip')} <strong>${title}</strong><i></i>${kicker}</div>`;
  const foot=`<footer>${keycap('←')} ${keycap('→')} 选择　 ${keycap('E')} 确认　 ${instrument?'·　教学模型':''} ${btn('leave','返回　Esc')}</footer>`;
  show(modeName,frame('归潮二号　/　第三章',heading+body+'<p class="askTask">'+question+'</p><div class="row workChoices">'+html+'</div>'+foot,
    'isle bankPanel '+(s.map==='lane'?'night':'jade')),buttons,cancel,focus)
}
function bankRoutes(t){
  return '<div class="bankRoutes">'+['bay','lane'].map(map=>`<article class="${map}">
    <strong>${map==='bay'?'静湾 · 听清钟声':'寄存器巷 · 送准铜牌'}</strong>
    <div>${bankStops[map].map(([key,label])=>'<span class="'+(t.done[key]?'ready':'')+'">'+(t.done[key]?'◆':'◇')+' '+label.split(' · ').at(-1)+'</span>').join('')}</div>
    </article>`).join('')+'</div>'
}
function bankBook(cancel,kind,map=onBank()?s.map:twins().last,focus){
  const t=twins(),rows=bankStops[map],id=focus||nextStop(t,map)?.[0]||rows[4][0],index=rows.findIndex(row=>row[0]===id);
  const rec=t.done[id],entry=rows[index],again=k=>bankBook(cancel,kind,map,k);
  const commands=rows.map(([k,name])=>['read'+k,(t.done[k]?'✓ ':'')+name.split(' · ').at(-1),()=>again(k),k===id]);
  const report=rec?`<small>${rec.rule}　/　${rec.site}　·　v${rec.version}</small>
    <p>${rec.input}</p><div>期望　${rec.want}</div><b>实测　${rec.got}</b>`:
    `<small>${names[map]}　·　待测</small><p>${entry[5]}</p><div>${nextStop(t,map)?.[0]===id?'这处仪器已经可以用了。':'先查完前面的测点，再回来。'}</div>`;
  const route=()=>{toMap();journeyTo(sites.find(p=>p.id===(map===s.map?id:onBank()?'cross':goal().obj)))};
  const tabs=`<div class="bookTools">${btn('swap','换看'+names[farBank(map)])}${btn('file','前两章卷宗')}${btn('route',map===s.map?'走到测点':onBank()?'走到渡门':'走向渡口')}</div>`;
  const extra=map==='bay'?(t.done.match?'电路图、前端模型与端口表已归档':'左岸交付 · 听清最轻的一声钟'):t.done.bench?'值班流程、时钟和检查方案已归档':'右岸交付 · 一块铜牌只送一次';
  const details=()=>bankReport(map,()=>again(id));
  const full=bankRoutes(t)+'<article class="reading">'+report+'</article>'+tabs;
  if(!nextStop(t,map))commands.push(['details','交付单',details]);
  workbench('两岸图纸',bankProgress(t),full,extra,commands,index,cancel,kind);
  // These controls precede the row in keyboard order.
  Object.assign(actions,{file:()=>islandBook(cancel,kind,0),swap:()=>bankBook(cancel,kind,farBank(map)),route});
  select(index+3,true)
}
function bankHud(){
  if(!onBank())return '';
  const t=twins(),side=s.map;
  return `<button class="shoreHud" data-id="observe" tabindex="-1">${icon('wave')} 同行观察　${keycap('R')}<small>${names[side]}　${bankCount(t,side)} / 5</small></button>`
}
function observeBank(which,inspect=false,freeze=2){
  const t=twins();
  const views=[['band','陆汐 · 叠看波形','到滤波亭留下一组对照'],['power','辛岚 · 标出回路','去独立电源廊查电'],['hold','祁砚 · 冻结铜牌','去第三室等回音']];
  const i=which??Math.max(0,views.findIndex(([k])=>t.done[k]));
  const [key,who,how]=views[i],open=t.done[key];
  const info=[
    [inspect?'叠上原声。金线里的尖刺退了下去，三道大波还在。':'青线是原声，金线是绳子尖啸混进来的声音。看看滤掉尖刺后还能剩多少。',()=>bandPlot(inspect?1:0,inspect?0:null)],
    [inspect?'沿亮起来的下半圈回到电池。塔停了，小灯的回路仍然完整。':'电从左边送到右边的灯。再往哪儿走，才能绕回电池？',()=>powerPlot(3,inspect)],
    [['安静的时候，牌扣在桌上。','听全了，举起 07。','定格在最忙的第三室。07 号还在，举牌的手没有松。','接到同号回话，收起牌。'][freeze],()=>relayPlot(freeze,freeze===2)]
  ][i];
  const choices=views.map(([k,label],j)=>['lens'+j,(t.done[k]?'◆ ':'◇ ')+label,()=>observeBank(j),i===j]);
  if(open){
    if(i===2)choices.push(['freeze','下一间',()=>observeBank(i,true,(freeze+1)%4)]);
    else choices.push(['compare',i?(inspect?'收起标记':'标出回流'):(inspect?'还原尖音':'叠看滤后'),()=>observeBank(i,!inspect)])
  }
  workbench('同行观察',who,open?info[1]():bankRoutes(t),open?info[0]:'尚未解锁　·　'+how,choices,inspect?3:i)
}
