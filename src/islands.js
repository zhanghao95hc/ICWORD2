"use strict";
// The chapter inherits one signed voyage, without consuming a prologue stage.
const charter=[
  ['bells','领航员','两盘船钟','高音进港，低音掉头。没响就不发令。','高音、低音、静默，再调换高低音的顺序。','议事厅 · 领航员'],
  ['pump','西堤泵工','负载曲线','缺电或停钟就作废这段，只亮独立供电的琥珀灯。','敲钟时开泵（4 mA，2 ms），再单独试一次停钟。','泵站 · 记录仪'],
  ['ticket','祁砚','07 号回执','同号票只开一次闸。回执迟到、重启也一样。','让回执晚到，再重启。查查 07 号放行了几次。','旧海关 · 帧号柜'],
  ['case','黎叔','柜体尺寸','记钟声最多用 9 mW，电容最大 100 µF。','只量采样这一路的功耗。装小电容再开泵。','西市 · 黎叔'],
  ['quiet','小葵','静默样本','电、钟和量尺都稳了，要听见第一遍完整的新钟声。','放半段旧钟声，停一会，再敲一遍。只有最后亮灯。','广场 · 小葵']
];
const islandTitle=r=>r.twin?(r.twin.signed?'两岸签收':'两岸同时开工'):r.first?'两岸交接':r.beacon?'两种沉默':'最小的柜子';
const inheritance=r=>r.origin==='open'?'群岛的灯':'第八艘船';
const branchName=r=>r.branch==='shore'?'岸上复核':r.branch==='ship'?'船上复听':'支线待定';
const bankName=r=>r.first==='analog'?'静湾':r.first==='digital'?'寄存器巷':'尚未交接';
const returnField=()=>{sound.bell(0);toMap()};
function islandState(origin){
  return {origin,chapter:1,intro:false,lit:false,recordings:[],evidence:[],signed:false,signal:'wait',beacon:false,
    versions:{spec:1,system:1,layout:1},runs:[],plan:[],reports:{},stale:[],branch:'',first:'',note:''}
}
function restoreIsland(rec){
  const r=rec.receiver;
  if(rec.stage!==8||!rec.checked||!['open','sail'].includes(r?.origin)){
    delete rec.receiver;
    if(['hall','model','bay','lane'].includes(rec.map))Object.assign(rec,{map:'customs'},HD.screen(0,4));
    return
  }
  const base=islandState(r.origin);
  rec.receiver={...base,...r,versions:{...base.versions,...r.versions}};
  if(['bay','lane'].includes(rec.map)&&!r.twin)Object.assign(rec,{map:'model'},HD.screen(0,12.6));
}
function inheritIsland(open){
  const r=islandState(open?'open':'sail');
  confirmBox('归潮二号 · 第一章','沿「'+inheritance(r)+'」继续，新章会记住这次选择。自动存档将移到旧海关，手动存档保留。',()=>{
    s.receiver=r;travel('hall',-.34,-1.37);commission()
  },()=>ending(open))
}
function commission(){
  const r=s.receiver;
  const prelude=r.origin==='open'?[
    ['artisan','盐场收到了你们的图。头一夜，孩子们追着灯跑了半条街。第二夜开泵，灯就哑了。'],
    ['captain','他连夜把样机背来了。柜门关不上，铜铰链把他手掌磨破了。咱们借了港里的大柜子，才装得下那颗电容。'],
    ['lu','这条虚线是我画的。线里面的零件，我挨个试了。线外那只柜子……我连尺寸都没问。']
  ]:[
    ['lu','归航那天，小葵说我们忘了数自己。我翻了外岛的航簿。还真少了第八艘。'],
    ['navigator','船上这本是我的字。两更过半，过盐场。你看，同一刻，他们的塔上写着「海面无船」。'],
    ['captain','我叫人量了那边的柜子。咱们的大电容，连门都进不去。']
  ];
  talk([...prelude,
    ['captain','各岛只够钱换一回。陆汐，照最小的柜子做，得让每家都能关上门。'],
    ['navigator','你们说，灯没亮就代表没船。可昨晚我站在甲板上，明明一直在敲。'],
    ['lu','这两张纸带，一张是你敲钟时录的，一张是海上安静时录的。怎么两张都空着？'],
    ['navigator','到左边的照明台来。纸边有一排小齿，斜着对光，看得清楚些。','strip']
  ],()=>{r.intro=true;update(8,'第一章　最小的柜子　·　按 G 检查二号卷宗')})
}
function islandMemo(){
  const r=s.receiver;
  if(r.twin)return bankProgress(r.twin)+'　·　'+(r.twin.signed?'两岸已签收':'按 G 查看两岸图纸');
  return inheritance(r)+'　·　工单 '+r.evidence.length+'/5　·　沙盘 '+r.runs.length+'/3　·　'+branchName(r)+(r.first?'　·　先到'+bankName(r):'')
}
function islandGoal(){
  const r=s.receiver,has=k=>r.evidence.includes(k);
  const jobs=[
    [!r.intro,'hall','navigator','到议事厅听取外岛委托'],
    [!r.lit,'hall','paper','拉开侧窗，检查两张无声纸带'],
    [!has('bells'),'hall','navigator','向领航员核对两段船钟'],
    [!has('ticket'),'customs','ticket','下楼找祁砚复核 07 号回执'],
    [!has('quiet'),'quay','silence','找小葵，录一段安静的海面'],
    [!has('case'),'quay','cabinet','到西市找黎叔量柜子'],
    [!has('pump'),'vault','curve','到泵站看开泵时的电压记录'],
    [!r.signed,'hall','sign','回海关顶层修订五份工单'],
    [!r.beacon,'quay','status','在钟楼外墙试亮待确认灯'],
    ...['上层快钟','中层慢钟','下层守钟'].map((name,i)=>[!r.runs.includes(i),'model','rig'+i,'在工坊沙盘回放风暴 · '+name]),
    [r.scheme!==2,'model','design','在下层架构台核对三套方案'],
    [r.plan.length!==5,'model','design','在下层架构台安排零件和接线口'],
    [!r.branch,'model','design','为旧码头选择一条复核支线'],
    [!r.first,'model','handoff','到双岸邮筒选择先查的一岸'],
    [true,'model','handoff','去沙盘室下层邮筒，启程前往'+bankName(r)]
  ];
  const [,dest,id,objective]=r.twin?bankTask(r.twin):jobs.find(job=>job[0]&&job[1]===s.map&&!r.signed&&r.lit&&['navigator','ticket','silence','cabinet','curve'].includes(job[2]))||jobs.find(job=>job[0]);
  const path={bay:'model',lane:'model',hall:'customs',customs:'quay',clock:'quay',vault:'quay',lab:'quay',model:'lab',pass:'lab',spire:'pass'};
  let obj=id,tip=objective;
  if(s.map!==dest){
    if(onBank()&&['bay','lane'].includes(dest))return {title:'第三章 · 两岸同时开工',tip:'从东侧渡门前往'+names[dest],objective,obj:'cross'};
    let child=dest;
    while(path[child]&&path[child]!==s.map)child=path[child];
    const next=path[child]===s.map?child:path[s.map];
    obj=s.map==='model'&&['bay','lane'].includes(next)?'handoff':next==='quay'&&['customs','clock'].includes(s.map)?'street':next;
    tip='前往'+names[next]+'　·　'+islandTitle(r)
  }
  if(r.first)return {title:r.twin?(r.twin.signed?'第三章完 · 两岸签收':'第三章 · 两岸同时开工'): '第二章完 · 两岸交接',tip,objective,obj};
  return {title:'归潮二号 · '+islandTitle(r),objective,tip,obj}
}
function islandPoints(add,points){
  const r=s.receiver||islandState('open'),done=k=>r.evidence.includes(k)?'check':'star';
  function relabel(id,newId,label,type){
    const p=points.find(p=>p.id===id);
    if(p)Object.assign(p,{id:newId,label,type})
  }
  if(onBank())return bankPoints(add,r.twin);
  switch(s.map){
    case 'hall':
      add('customs','旧海关 · 下楼',0,6.53,'back');
      add('paper','侧窗照明台',-4.22,-.06,r.lit?'check':'wave','',158);
      add('navigator','归潮号领航员',.81,-2.57,done('bells'),'navigator');
      add('sign','验收桌 · '+r.evidence.length+' / 5',4.17,-.08,r.signed?'check':'book','',148);
      break;
    case 'customs':
      add('hall','顶层议事厅',0,-3.73,'way','',137);
      add('ticket','祁砚的回执',-2.06,1.18,done('ticket'),'',86);
      break;
    case 'spire':relabel('core','core','二号卷宗','book');break;
    case 'quay':
      if(r.lit&&!r.evidence.includes('quiet'))relabel('kid','silence','小葵 · 录静默','star');
      if(r.lit&&!r.evidence.includes('case'))relabel('merchant','cabinet','黎叔 · 柜体尺寸','star');
      if(r.signed)add('status','待确认灯',-3.21,-1.43,r.beacon?'check':'pulse','',221);
      break;
    case 'vault':
      if(r.lit)relabel('logbook','curve','泵工的负载曲线',done('pump'));break;
    case 'lab':
      if(r.beacon)add('model','下行 · 风暴沙盘室',-.18,9.28,'way','',81);
      break;
    case 'model':
      add('lab','返回星轨工坊',-6.54,-3.28,'back','',109);
      [[0,-2.15],[0,4.78],[-4.98,12.11]].forEach(([x,z],i)=>add('rig'+i,['快钟 · 12 kS/s','慢钟 · 降至 4','守钟 · 有效位'][i],x,z,r.runs.includes(i)?'check':'wave','',313));
      add('design','架构台',4.99,12.11,r.branch?'check':'chip','',141);
      add('handoff',r.twin?'两岸渡口':'双岸邮筒',0,13.56,r.first?'check':'book','',149);
      break
  }
}
function islandInteract(id){
  if(onBank())return bankInteract(id);
  const r=s.receiver;
  switch(id){
    case 'core':islandBook();break;
    case 'customs':if(s.map!=='hall')return false;travel('customs',0,-2.88);break;
    case 'lab':if(s.map!=='model')return false;travel('lab',-.18,8.54);break;
    case 'hall':travel('hall',0,5.94);break;
    case 'model':travel('model',-5.64,-2.19);break;
    case 'navigator':case 'paper':case 'sign':
      if(!r.intro)commission();
      else if(id==='paper')lightTable(r.lit);
      else if(id==='sign')acceptanceDesk();
      else if(!r.lit)talk([['navigator','两张纸的正面都空着。斜着拿去对光，你再看看下边。']]);
      else collectBells();
      break;
    case 'ticket':
      if(!r.lit)talk([['qi','楼上有两份记录，先去听听船上的人怎么说。']]);
      else if(r.evidence.includes('ticket'))islandBook();
      else talk([['qi',s.finds.includes('tickets')?'还记得海关那两张 07 号票吗？我把那晚的两只钟照原样调好了。':'我从海关废纸篓里捡了两张 07 号票。一张皱的，一张新的。同一声钟，交了两次。','ticket'],
        ['qi','闸口盖了章，回给塔的那句「收到了」却晚了一步。塔一重启，又递来同一张票。你会再盖一次吗？','receipt']],duplicateTicket);
      break;
    case 'silence':case 'cabinet':case 'curve':islandVisit(id);break;
    case 'status':lampTest();break;
    case 'rig0':case 'rig1':case 'rig2':stormConsole(+id.at(-1));break;
    case 'design':architecture();break;
    case 'handoff':handoff();break;
    default:return false
  }
  return true
}
function islandPanel(title,html,commands,cancel=returnField,focus=0,kind='island'){
  const body=html+'<div class="isleFoot"><span>归潮二号　/　'+islandTitle(s.receiver)+'</span><span>方向键选择　·　E 确认　·　Esc 返回</span></div>';
  show(kind,frame(title,body,'isle'),commands,cancel,focus);
}
function fileEvidence(k){
  const r=s.receiver;
  if(!r.evidence.includes(k))r.evidence.push(k);
  sound.play('save');sound.bell(0);
  update(8,'已归档 · '+charter.find(c=>c[0]===k)[2]+'　　合同架 '+r.evidence.length+' / 5')
}
function lightTable(open=false){
  const r=s.receiver;
  const strip=(n,broken)=>{
    const teeth=Array.from({length:43},(_,i)=>broken&&i>16&&i<24?'':`<path d="M${160+i*18} 95v-${i%5===0?19:11}"/>`).join('');
    return `<svg viewBox="0 0 1010 112"><rect x="6" y="5" width="998" height="98" rx="3" fill="url(#parchment)"/><path d="M25 16H985V90H25Z M130 8v90" fill="none" stroke="#a8793c"/>
      <text x="73" y="65" text-anchor="middle" font-size="27" fill="#503426">${n}</text><path stroke="#825033" stroke-width="2.8" d="M152 52H963"/>
      <g class="tooth" stroke="#593423" stroke-width="5">${teeth}</g><circle cx="980" cy="53" r="7" fill="#684129"/></svg>`
  };
  const correct=()=>{
    if(r.lit)return returnField();
    talk([['navigator','甲是我的。右角还让我攥得皱巴巴的。那会儿我一直在敲，岸上的笔却停了。','strip'],
      ['lu','乙的齿一格不少，机器一直在听。只有这张空白，才真的是安静。'],
      ['qi','我去楼下查 07 号。你们找小葵录一段安静的时候，去西市量量柜门，再问泵工要开泵的记录。'],
      ['navigator','我带了两盘钟声。去走访之前，要不要先听一听？']],()=>{r.lit=true;update(8,'可按任意顺序走访　·　G 查看五份工单')})
  };
  islandPanel('照明台 · 消失的刻痕',`<div class="paperTray ${open?'lit':''}">
    <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="parchment" x2="0" y2="1"><stop stop-color="#f5e6b9"/><stop offset=".65" stop-color="#ecd09b"/><stop offset="1" stop-color="#bb8847"/></linearGradient></defs></svg>
    ${strip('甲',true)}${strip('乙',false)}</div>
    <p>${open?'机器每走一拍，就在纸边压一个齿。哪张纸带能证明它一直在听，却没听见钟声？':'甲和乙都没记下声音。窗闩上刻着一行小字，「读海图，光要从侧面来」。'}</p>
    <div class="row">${open?btn('a','甲 · 确实无声')+btn('b','乙 · 确实无声')+btn('shade','合上侧窗'):btn('light','拉开侧窗')}</div>`,
    {light:()=>lightTable(true),shade:()=>lightTable(),a:()=>toast('甲下面缺了一排齿。机器停了，就算有人敲钟也录不到。'),b:correct})
}
function collectBells(lastHz){
  const r=s.receiver,heard=r.recordings;
  const play=hz=>{
    if(!heard.includes(hz)){heard.push(hz);save()}
    collectBells(hz);listen(hz)
  };
  islandPanel('领航员 · 同一双手',`<div class="isleSplit"><svg viewBox="-165 -120 330 240">${engraving('ship')}</svg>
    <article>「娘一听长音就知道是我。可要我掉头的时候，她敲的也是三短一长。」<div class="bellKeys">${[3000,1000].map(h=>btn('hz'+h,icon('wave')+(h===3000?' 归航 · 3 kHz':' 退潮 · 1 kHz')+(heard.includes(h)?'　✓':''))).join('')}</div></article></div>
    ${heard.length?cadence(lastHz||heard.at(-1)):'<p>都是三短一长。各听一遍，高音进港，低音掉头。</p>'}
    ${btn('take',r.evidence.includes('bells')?'收好录音':'归档两段录音','wide',heard.length!==2)}`,
    {hz3000:()=>play(3000),hz1000:()=>play(1000),take:()=>fileEvidence('bells')},returnField,heard.length===2?2:heard.includes(3000)?1:0)
}
// A request spans several local ticks. The destination can see the same
// serial twice before the returning acknowledgment releases the source.
function duplicateTicket(phase=0,delayed=false,focus=0){
  const r=s.receiver;
  const request=2;
  const receive=Array.from({length:6},(_,j)=>phase+j*3).filter(j=>j>=request);
  const ack=receive[0]+(delayed?4:1);
  const release=Math.ceil(ack/2)*2;
  const offers=receive.filter(t=>t<release);
  const tracks=[
    ['塔钟 · 每两格',n=>n%2===0?'│':''],
    ['闸钟 · 每三格',n=>n%3===phase?'│':''],
    ['塔端持票',n=>n===request?'07':n>request&&n<release?'━':n===release?'收':''],
    ['闸口见票',n=>offers.includes(n)?'07':''],
    ['确认返回',n=>n===ack?'回':'']
  ];
  const lines=tracks.map(([name,read],i)=>'<div><span>'+name+'</span>'+Array.from({length:12},(_,n)=>{
    const value=read(n);
    return `<i class="${value?'mark':''} ${i===3&&n===offers[1]?'again':''}">${value}</i>`
  }).join('')+'</div>').join('');
  const attach=()=>{
    r.ticket={phase,delay:ack-receive[0],offers};
    fileEvidence('ticket')
  };
  const question=offers.length>1?'看「闸口见票」这一行。07 又来了，可这艘船已经进闸。你怎么回话？':'这次塔很快就收起了票。选「延迟回执」，看闸口会见到几次 07。';
  islandPanel('旧海关 · 一枚印章',`<div class="returnTimes">${lines}</div>
    <div class="row">${btn('phase','错开闸钟　·　+'+phase+' 格')+btn('delay',delayed?'恢复正常回执':'延迟回执　·　等四格')}</div>
    <p>${question}</p><div class="row">${btn('stamp','再盖一次','',offers.length<2)+btn('ack','核对旧印，只补回执','',offers.length<2)}</div>`,
    {phase:()=>duplicateTicket((phase+1)%3,delayed,0),delay:()=>duplicateTicket(phase,!delayed,delayed?1:3),
      stamp:()=>toast('船已进闸。再盖一次会把同一条命令送两遍。'),ack:attach},returnField,focus)
}
function islandVisit(id){
  const [k,lines,prompt,choices,hint]={
    silence:['quiet',[
      ['kid',s.side===3?'我让阿刻把嘴合上了。姐姐，你听，它胸口的小轮子还在走呢。':'我没敲钟，发条还上得满满的。看，一格一格，都在走。'],
      ['kid','要是它一直不响就算修好，那我拿块石头也能交差呀。'],
      ['lu','有道理。等来电了，钟走准了，量声音的尺也稳了，再敲一遍。它得能听见。','stable']
    ],'先放上回没听完的最后一声，安静一会，再从头敲。哪段该亮绿灯？',['旧音的尾巴','全新的归航钟','都不亮'],'只剩最后一下，认不出整段钟声。等她从头敲完，就该回应了。'],
    cabinet:['case',[
      ['merchant','我拿柜门拓了个样。师傅还特意嘱咐，门背后那道划痕别磨。'],
      ['captain','上回那颗大电容把柜门都刮花了。外岛只能装小的，最多 100 µF。'],
      ['merchant','得留点电给绞盘拉船。记录钟声，也就是采样，只能分到九毫瓦。铜牌上记作 9 mW。','budget']
    ],'黎叔的柜门上，该钉哪块铜牌？',['整塔 9 mW','采样 9 mW · 100 µF','采样 9 mW · 220 µF'],'只给采样这一路 9 mW。柜门还得关得上，最大 100 µF。'],
    curve:['pump',[
      ['worker','我画给你看。黄线往上一跳，泵开了。再看下头那条青线，灯塔的电压掉下去了。','cable'],
      ['captain','港里那颗大电容能撑住。换成外岛的小电容，青线就越过红线了。这时候听错了，可不能再叫船掉头。'],
      ['worker',s.reserve==='shore'?'教室当时还亮着。要是塔这头没听清，能不能也留盏小灯告诉船？':'你那一声回钟，连我在泵房都听见了。下回没人在岸上，怎么让船知道？']
    ],'电压跌了 80 mV，超过了 50 mV 的红线。听不清，该怎么告诉船？',['用备用电池亮灯，请船等一等','放慢记录速度，继续指路'],'记慢了会把进港听成掉头。先请船在浮标外等。']
  }[id];
  const render=()=>{
    const buttons={};
    const plot=k==='pump'?`<svg class="loadCurve" viewBox="0 0 940 160"><path d="M68 57H243V18H664V57H877" stroke="#ffce78"/><path d="M68 80H243L664 146Q765 80 877 80" stroke="#73ffe7"/><path stroke="#ff9481" stroke-dasharray="6 5" d="M68 121H875"/><text x="326" y="49">+ 4 mA　×　2 ms</text><text x="77" y="112">50 mV</text><text x="723" y="151">80 mV</text></svg>`:
      `<svg class="samplePlate" viewBox="-165 -120 330 240">${engraving(k==='case'?'shore':'clocks')}</svg>`;
    islandPanel(charter.find(c=>c[0]===k)[2],plot+'<p>'+prompt+'</p><div class="row">'+choices.map((c,i)=>{
      buttons['pick'+i]=()=>i===(k==='pump'?0:1)?fileEvidence(k):toast(hint);
      return btn('pick'+i,c)
    }).join('')+'</div>',buttons)
  };
  if(s.receiver.evidence.includes(k))return render();
  talk(lines,render)
}
function charterRows(plan=false){
  const r=s.receiver;
  return '<div class="charter">'+charter.map(([id,who,item,rule,test,place],i)=>{
    const ready=r.evidence.includes(id);
    return `<div class="${ready?'filed':''}"><b>R${i+1}</b><strong>${who}</strong><span>${ready?item:'待补录'}</span><div>${ready?plan?id==='ticket'&&r.ticket?'闸钟偏移 '+r.ticket.phase+' 格，回执等 '+r.ticket.delay+' 格，再复位核对 07。':test:rule:'线索在'+place}</div></div>`
  }).join('')+'</div>'
}
function islandBook(cancel=returnField,kind='inspection',page=0){
  const r=s.receiver;
  const view=i=>()=>islandBook(cancel,kind,i);
  if(r.twin&&page===4)return bankBook(cancel,kind);
  const pages=['验收规格','测试计划','风暴记录','交接'];
  if(r.twin)pages.push('两岸图纸');
  const tabs=pages.map((label,i)=>btn('sheet'+i,label,page===i?'chosen':'')).join('');
  const content=page<2?charterRows(page===1):page===2?stormLedger(r):handoffSlip(r);
  islandPanel('归潮二号 · '+inheritance(r),`<div class="row isleTabs">${tabs}</div>
    <div class="isleVersion">${r.origin==='open'?'盐场 · 工匠送回的样机':'归潮号 · 第八艘船的航簿'}　/　规格 v${r.versions.spec}　·　架构 v${r.versions.system}　·　规划 v${r.versions.layout}</div>
    ${content}<p class="objective">${islandGoal().objective}</p>${btn('leave','合上卷宗','wide')}`,
    {sheet0:view(0),sheet1:view(1),sheet2:view(2),sheet3:view(3),sheet4:view(4),leave:cancel},cancel,page,kind)
}
function acceptanceDesk(applied=false){
  const r=s.receiver;
  if(r.signed)return islandBook();
  if(r.evidence.length!==5)return islandPanel('五列合同架 · '+r.evidence.length+' / 5',charterRows()+'<p>空格留给还没到场的证人。已归档的纸带不用再录。</p>'+btn('back','继续走访','wide'),{back:returnField});
  const stamp=()=>{
    talk([['lu','我添了「数据有效」四个字。钟声要从头听到尾，中间断过就请她重敲。同一张票，只开一次闸。','valid'],
      ['navigator','那我在海上怎么看出来，你们到底听没听见？'],
      ['captain','去广场，抬头看钟楼。那盏琥珀色的小灯有自己的电池，我亲手接的。'],
      ['navigator','娘，你怎么把舱里那盏值夜灯拆了？'],
      ['captain','你小时候怕黑。今晚先借给怕黑的船。']],()=>{
        r.signed=true;r.versions.spec=2;update(8,'R1–R5 与测试计划已签署　·　到钟楼试灯')
      })
  };
  const attach=()=>acceptanceDesk(true);
  islandPanel('陆汐的第一稿',charterRows()+`<div class="clause" id="clause">${applied?'开泵时漏掉了半段钟声。怎样改规矩，才能避免指错路？':'「收到声音就点灯。」哪张纸带能说明这句有漏洞？点选或拖到这里。'}</div>
    <div class="row">${applied?btn('louder','提高音量')+btn('valid','补写「数据有效」')+btn('never','停止发令'):btn('counter','甲 · 敲了钟，纸边缺齿')+btn('normal','乙 · 没敲钟，纸边完整')}</div>`,
    {counter:attach,normal:()=>toast('乙是一次正常静默。找一张没能记录下船钟的纸带。'),louder:()=>toast('记录仪没电时，再响的钟声也录不全。'),never:()=>toast('小葵的 R5 还在等第一段新呼号。'),valid:stamp});
  if(!applied){
    const slot=$('clause');
    ui.querySelectorAll('.isle button').forEach(b=>{
      b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.id)
    });
    slot.ondragover=e=>{e.preventDefault();slot.classList.add('over')};
    slot.ondragleave=()=>slot.classList.remove('over');
    slot.ondrop=e=>{
      e.preventDefault();slot.classList.remove('over');
      const k=e.dataTransfer.getData('text/plain');if(['counter','normal'].includes(k))activate(k)
    }
  }
}
function lampTest(step=0){
  const r=s.receiver;
  const states=[['quiet','无船 · 时钟正常','方向灯熄灭，琥珀灯也熄灭。记录仪一直在听。'],
    ['wait','有船 · 泵站启动','方向灯熄灭，琥珀灯亮。刚才那段没听全，请船停在浮标外。'],
    ['ready','恢复 · 从头重敲','琥珀灯熄灭。三短一长听全了，是高音，亮绿灯。']];
  const [key,title,line]=states[step];
  // Preview the actual exterior lamp without committing a test on cancellation.
  const leave=()=>{r.signal=r.beacon?'quiet':'wait';returnField()};
  r.signal=key;
  const next=()=>{
    if(step<2)return lampTest(step+1);
    if(r.beacon)return leave();
    leave();
    talk([['navigator','今后看到琥珀灯，我就在浮标外等。等它熄了，从第一下重敲。','amber'],
      ['qi','我把昨晚的风暴搬到工坊楼下了。三层沙盘，三种灯塔。试试看，哪座能把船安全带回来？'],
      ['lu','先把琥珀灯和它的电池画进去。这回，连柜子一起，画在虚线里面。']],()=>{
        r.beacon=true;r.signal='quiet';r.chapter=2;update(8,'第二章　两种沉默　·　从星轨工坊向下走')
      })
  };
  show('island',`<div class="lampCard"><label>第一章　/　钟楼外墙　　　0${step+1}　/　03</label>
    <h2>${title}</h2><div class="watchLamps"><span class="${step===1?'amber':''}">待确认</span><span class="${step===2?'green':''}">归航</span></div>
    <p>${line}</p>${btn('next',step===2?'核对完毕':step===1?'恢复供电，重敲船钟':'敲钟时启动水泵')}</div>`,{next},leave);
  if(step===2)listen(3000)
}
