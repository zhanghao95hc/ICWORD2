"use strict";
const roomTitles=['空闲','收帧','等确认','释放'];
const roomWork=[
  {
    lines:[['qi','牌上刻了 07。你没听见钟，我也没听见。可后头的人看见你把牌举起来，就会开门。'],['lu','那就先把它扣在桌上。等真有船叫我们，再让人看见号码。']],
    scene:'海面安静，07 在桌上',ask:'一声都没听到，送信人该做什么？',choices:['举起 07','等第一声钟'],ok:1,
    error:'空牌也举起来，闸口会以为有船。',got:'没听见，手就不举。'},
  {
    lines:[['pilot','短、短……等一等，我的钟槌卡住了！'],['qi','还有一短一长。缺了两声，你敢拿昨晚的接上去吗？','valid']],
    scene:'只听见前两下',ask:'第三下迟迟没来。这一遍还能不能送？',choices:['放下残缺的，等她重敲','拿昨晚的尾音补齐'],ok:0,
    error:'昨晚那艘船也许是在报告退潮。两遍不能拼成一遍。',got:'重新听全三短一长，举起 07。'},
  {
    lines:[['qi','听全了！我把 07 递过去。坏了，里面正给另一艘船系缆绳，没人腾得出手。'],['lu','她还在外头等。咱们换张票再叫一次？'],['qi','换了号码，他会当成又来一艘。你看着我的手。','busy']],
    scene:'闸口忙，还没接牌',ask:'船没变，闸口说「等一等」。举着牌的手怎么办？',choices:['再发一张 08','先放下 07','一直举着原来的 07'],ok:2,
    error:'换号会多算一艘，松手会漏掉这一艘。留住原牌，让对方腾出手再接。',got:'牌和号码都没动，等到对方接手。'},
  {
    lines:[['qi','里面喊了一声「收到了」！先别松手，我没听清他喊的号码。'],['captain','我听见了。他喊的是 06。那艘船，比我女儿先进的港。','receipt']],
    scene:'回话是 06，手里是 07',ask:'等到哪句话，才能放下手里这块牌？',choices:['收到 06','收到 07'],ok:1,
    error:'先前那声是给 06 的。核对自己手里的号码。',got:'收到同号回执，收起原牌。'}
];
function relayPlot(index,paused=0){
  const r=roomWork[index];
  const x=135+index*262;
  const rooms=roomTitles.map((label,j)=>{
    const u=135+j*262,here=j===index;
    return `<g transform="translate(${u},0)"><path d="M-93 103V48H93V103" fill="${here?'#62472c':'#153343'}" stroke="${here?'#e4b668':'#477585'}" stroke-width="2"/>
    <path d="M-105 48L-87 32H87L105 48Z" fill="${here?'#db9953':'#50809a'}"/>
    <path d="M-90 103H90" stroke="#97c9c5"/>${plotText(0,84,'0'+(j+1)+'　'+label,here?'hot':'')}
    <path d="M0 104V156" stroke="#839eaa" stroke-dasharray="4 5"/></g>`
  }).join('');
  return sheet(1060,270,rooms+`<path d="M42 160H1019M42 179H1019" stroke="#c58740" stroke-width="5"/>
    ${Array.from({length:49},(_,i)=>'<path d="M'+(51+i*20)+' 163v13" stroke="#ad7e4c" stroke-width="4"/>').join('')}
    <g transform="translate(${x},0)"><path d="M-47 129H39L52 142V188H-52V135Z" fill="#ffd994" stroke="#b96f39" stroke-width="5"/>
    <text text-anchor="middle" y="169" style="font: bold 32px Georgia;fill:#4c321f">07</text></g>`+
    plotText(530,239,paused?'定格　·　07 保持不动，闸口还在忙':r.scene,'hot'),'四间值班室里的同一块铜牌')
}
function relayStop(id){
  if(id==='bench'){
    const extra=twins().done.match?'静湾把量好的结果送来了。也可以换成我那只木头匣子，看看两边讲的是不是同一个意思。':'静湾那边还没量完。我做了只木头匣子，能学着她们回话，先拿它试闸口。';
    talk([['qi',extra,'mock'],['lu','试四回。好好的送一遍，半道停一次电，重开一次门，再让守门人故意晚点接牌。'],
      ['qi','你看着牌号和开门的次数。哪一张该收，哪一张该扔，得由你来定。']],()=>trialDesk());
    return
  }
  const i=bankStops.lane.findIndex(row=>row[0]===id),r=roomWork[i];
  const choose=j=>{
    if(j!==r.ok)return render(r.error);
    if(i===1)sound.bell(3000);
    recordBank(id,'R'+[1,5,3,3][i],r.scene,r.choices[j],r.got,{state:roomTitles[i]});
    if(i===2)return talk([['qi','成了。他走过来看了三眼，手里接过去的只有一块。你把刚才那一刻记下来。','busy']],()=>bankFinish('祁砚学会冻结铜牌　·　地图按 R'));
    if(i===3)return talk([['qi','收到了，零七！手放下，门关上。从现在起，就算再听见一声「收到」，也不许为它多开一次门。'],
      ['lu','带上这四间屋子的规矩。上西边的台阶，去大钟底下试车。']],()=>bankFinish());
    bankFinish(r.got)
  };
  const render=msg=>workbench('谁拿走了这一帧','值班室　/　0'+(i+1),relayPlot(i),msg||r.ask,r.choices.map((v,j)=>['move'+j,v,()=>choose(j)]));
  talk(r.lines,()=>render())
}
const challenges=[
  ['正常','R1','一整遍高音，闸口有空。','完完整整，只开一回。'],
  ['断电','R2 · R5','送到一半，泵一开，灯就黑了。','电不稳时等着。恢复后请船重敲，换新牌。'],
  ['重启','R3','闸口没接，双方重启了。','重启前没交完的牌作废，新钟声用新牌。'],
  ['闸口忙','R3','守门人要先给前一艘船系绳。','等的时候，手和牌都别动。']
];
const modelName=key=>key==='measured'?'静湾实测表':'木匣替身';
// One room clock here. The two clocks and their delayed acknowledgements
// belong to the next chapter. Both front ends supply the same interface.
function benchRun(i,model,t){
  const actual=model==='measured';
  const waits=actual?Math.max(...t.done.match.ready):4;
  const us=actual?t.done.settle.runs[0].us:4;
  const settled=!actual||t.done.settle.runs.every(c=>c.needs<=us&&c.power<=9);
  const start=['空闲','收齐'],finish=['送牌','回话','收牌'];
  // Drive the same four rooms from either source. Readiness is computed
  // independently of the request held in the sender.
  const interruptions=[[],['断电','来电','等稳','重敲'],['重启','重敲'],['忙','忙']][i];
  let req='',next=7,powered=true,recovery=waits,acceptedId='',ack='';
  const accepted=[];
  const frames=[...start,...interruptions,...finish].map(op=>{
    let received='',reply='';
    if(op==='断电'){powered=false;recovery=0}
    if(op==='来电'){powered=true;recovery=1}
    if(op==='等稳')recovery=waits;
    const ready=powered&&recovery>=waits&&settled&&op!=='重启';
    if(!ready){req='';ack='';acceptedId=''}
    if(ready&&!req&&(op==='收齐'||op==='重敲'))req='0'+next++;
    if(op==='送牌'&&req&&!acceptedId){
      received=acceptedId=req;
      accepted.push(req)
    }
    if(op==='回话'&&acceptedId)reply=ack=acceptedId;
    if(op==='收牌'&&ack===req){req='';ack='';acceptedId=''}
    return {op:op==='等稳'?'等'+waits+'拍':op,req,received,reply,ready}
  });
  const got=accepted.join('、'),want=i===1||i===2?'08':'07';
  return {model,site:'寄存器巷 · 四路试车台',rule:challenges[i][1],input:challenges[i][2],version:t.versions.lane,
    want,got,frames,us,waits,passed:got===want&&frames.every(f=>f.ready||!f.req)&&!frames.at(-1).req&&
      frames.some(f=>f.reply===want)&&frames.every(f=>f.op!=='忙'||f.req==='07'&&!f.received)}
}
function trialGraph(run){
  const count=run.frames.length,w=853/count;
  let body=['发生什么','手里举着','闸口接走','回了哪号'].map((s,i)=>plotText(90,61+i*57,s,'small')).join('');
  run.frames.forEach(({op,req,received,reply},j)=>{
    const x=164+j*w;
    body+=`<rect x="${x}" width="${w-4}" y="24" height="229" rx="5" fill="${received?'#1e5755':['重启','忙','断电'].includes(op)?'#67412c':'#193243'}"/>`;
    [op,req,received,reply].forEach((v,i)=>body+=plotText(x+(w-4)*.5,61+i*57,v||'—',!i?'':i===1?'hot':'lit'))
  });
  return sheet(1060,276,body,'送牌和签收的逐步回放')
}
function trialDesk(i,model,show=false,msg=''){
  const t=twins(),measured=!!t.done.match;
  model??=t.activeModel||(measured?'measured':'mock');
  const report=t.trials[model]||{};
  const next=challenges.findIndex((_,j)=>!report[j]);
  i??=next===-1?0:next;
  const run=benchRun(i,model,t);
  const view=trialGraph(run)+ribbon(challenges.map(v=>v[0]),j=>!!report[j],i);
  const replay=!!t.done.bench;
  const seal=()=>{
    if(replay)return returnField();
    recordBank('bench','R1 · R2 · R3 · R5',modelName(model)+' · 正常、掉电、重启、闸口忙','只接新牌，忙时不换号','07、08、08、07 · 每次只开一次闸',{model});
    talk([['qi','我把四间屋子的规矩写成了值班表。哪一拍能举牌，谁能撤，翻开就知道。','rtl'],
      ['lu',measured?'两岸都交卷了。把图带到上街西边签收台，一起对一遍。':'你先用木匣试通了。走东边的渡门，去问辛岚，真等四拍够不够。']],()=>bankFinish())
  };
  const choose=v=>{
    if(v!==run.want||!run.passed)return trialDesk(i,model,false,'看「闸口接走」那一行。'+challenges[i][3]);
    if(!replay&&!report[i]){
      t.activeModel=model;t.trials[model]=report;report[i]=run;save();sound.play('save')
    }
    trialDesk(i,model,true)
  };
  const choices=show||report[i]?[
    ['advance',next===-1?'收好四张记录':'下一组',next===-1?seal:()=>trialDesk(next,model)],
    ['replay','切换情形',()=>trialDesk((i+1)%4,model)]
  ]:[['take07','只收 07',()=>choose('07')],['takeBoth','两张都收',()=>choose('07、08')],['take08','只收 08',()=>choose('08')]];
  if(measured&&!replay)choices.push(['replace','换用'+modelName(model==='mock'?'measured':'mock'),()=>trialDesk(undefined,model==='mock'?'measured':'mock')]);
  workbench('四路试车台',modelName(model)+'　/　'+challenges[i][0],view,msg||(report[i]?challenges[i][3]+'　已核对 '+run.got+'。':challenges[i][2]+'看完这一遍，闸口该收哪张？'),choices)
}
function bankReport(map,close){
  const t=twins(),bay=map==='bay',analog=t.done.match;
  const info=bay?[
    ['原理图','低通 → 采样开关 → 电容阵列 → 比较器 → 逐位控制 ↺ 阵列'],
    ['前仿 · 三种工况',t.done.settle.runs.map(v=>v.corner+' '+v.needs+' µs').join('　')+'　/　最慢仍在 4 µs 内'],
    ['偏差 · 五个样本',analog.offsets.join('、')+' mV　·　与来电后等待的拍数分开记录'],
    ['前端模型','8 kS/s · 8.8 mW　/　低于停发线作废，越过恢复线并等量尺稳'],
    ['端口表','输入 · 船钟和时钟　→　输出 · 就绪、读数、取样结束']
  ]:[
    ['值班逻辑 RTL','空闲 → 收帧 → 等确认 → 释放　/　掉电、重启都撤销未交牌'],
    ['时钟约束','8 kS/s，每 125 µs 取一次　·　房内按同一拍检查，跨岸另验'],
    ['初步综合估算','4 个状态 · 2 位编码　/　8 位票号、请求和有效各 1 位，合计 12 位存储'],
    ['可测性','停在指定一拍，读出当前房间、牌号和举手状态，再从下一拍继续'],
    ['四份记录',challenges.map(([label],i)=>label+' '+t.trials[t.done.bench.model][i].got).join('　')]
  ];
  const choices=[['done','返回图纸',close]];
  if(!bay)choices.unshift(['recheck','回看四份记录',()=>trialReplay(0,()=>bankReport(map,close))]);
  workbench(names[map]+' · 交付单','教学模型　/　v'+t.versions[map],signRows(info),
    bay?'听清一声，才往对岸送一个完整的数。':'先在同一只钟下通过四次检查。两岸的钟还没放在一起试。',choices,0,close)
}
function trialReplay(i,backTo){
  const t=twins(),run=t.trials[t.done.bench.model][i];
  workbench('试车记录　/　'+challenges[i][0],modelName(run.model)+'　·　'+run.rule,trialGraph(run),
    '预期 '+run.want+'　·　收到 '+run.got+'　·　'+challenges[i][3],challenges.map(([label],j)=>['case'+j,label,()=>trialReplay(j,backTo),i===j]),i,backTo)
}
const signRows=(rows,mark=-1)=>'<div class="signTable">'+rows.map(([k,v],i)=>'<div class="'+(mark===i?'marked':'')+'"><b>'+k+'</b><span>'+v+'</span></div>').join('')+'</div>';
const agreement=[
  ['什么时候好','钟响就开门','供电、钟和量尺都稳','钟刚走时，量尺还在晃。要等到最慢那只表也稳住。'],
  ['哪一刻量','取满 4 µs 再读','开门立刻读','热天那次，等到 3.65 µs 末位才不跳。'],
  ['举牌到何时','收到同号回话，失电或重启就作废','每过一拍就换号','同一段钟声只能有一个号码。停电或重启后得从头听。']
];
function joinDesk(){
  const t=twins();
  if(t.signed)return chapterLetter();
  if(!t.done.match||!t.done.bench)return workbench('两岸签收台','缺少交付单',bankRoutes(t),bankTask(t)[3],
    [['openBook','看两岸图纸',()=>bankBook(returnField,'inspection')],['locate','带我去',()=>{toMap();journeyTo(sites.find(p=>p.id===goal().obj))}]]);
  const lines=[['qi','那天我说「好了」，就把门打开了。你们那边到底还差多少？'],
    ['captain','钟响第一拍的时候，我手里的尺还歪着。天气最热那天，直到第四拍才停。','stable'],
    ['lu','我把两张纸叠在窗上。看，咱们写的「好」字，足足差了三格。'],
    ['qi','那就一起重写。哪一刻可以开始，哪一刻读数，哪一刻能松手。一行一行对。','ports']];
  if(!t.agreement.length)talk(lines,()=>contractDesk());else contractDesk()
}
function contractDesk(msg=''){
  const t=twins(),n=t.agreement.length;
  const info=agreement.map(([name],j)=>[name,t.agreement[j]||['最慢的指针到第四拍才稳。','热天得等 3.65 µs，等 6 µs 又太费电。','守门人正忙，可能过几拍才会回话。'][j]]);
  function choose(i){
    if(i!==[2,1,1][n])return contractDesk(agreement[n][3]);
    t.agreement.push(agreement[n][i]);save();contractDesk()
  }
  const body=bankRoutes(t)+signRows(info,n);
  workbench('同一张图上的「好了」','两岸共签　/　'+n+' · 3',body,msg||(n<3?'两岸该怎样约定「'+agreement[n][0]+'」？':'把静湾量到的结果接到四间值班室，再核对一次。'),
    n<3?[1,2].map(i=>['line'+i,agreement[n][i],()=>choose(i)]):[['verify','接上静湾模型复测',()=>jointRun()]])
}
function jointRun(){
  const t=twins(),runs=challenges.map((_,i)=>benchRun(i,'measured',t));
  const rows=runs.map((r,i)=>[challenges[i][0],'应收 '+r.want+'　·　收到 '+r.got+'　·　开闸 '+r.frames.filter(f=>f.received).length+' 次']);
  const ok=runs.every(v=>v.passed&&v.waits===4&&v.us===4);
  const finish=()=>{
    if(t.signed)return chapterLetter();
    t.trials.measured={...runs};t.signed=true;
    t.delivery={runs,agreement:t.agreement.slice(),versions:{...t.versions},site:names[s.map]+' · 两岸签收台'};
    save();sound.play('save');
    talk([['lu','好，这回两张纸上的「好」字终于叠在一起了。'],
      ['pilot','娘，刚才等灯那一会儿，我把那条围巾拆了两行。想给你多织一截。'],
      ['captain','留着。下回雾里等得久了，就多织一行。回来让我看看，这座塔还欠你多少工夫。'],
      ['qi',s.receiver.first==='analog'?'我把那盏会眨眼的小灯挂在图纸匣上了。等回话的时候，不用一直举着手数拍子了。':'辛岚把那盏小灯接在图纸匣上了。就算整条街断电，它也还能亮。'],
      ['pilot','等一下。你们有人听见第二声吗？我刚刚……只敲了一遍。'],
      ['qi','我们试车时，四间屋子跟着同一只钟走。可河对岸的闸口，有它自己的钟。'],
      ['lu','把两本记录都带上。明早，去双钟验潮庭。']],chapterLetter)
  };
  workbench('并排核对两份记录','静湾模型　/　共用试车钟',signRows(rows),
    '来电后等 '+runs[1].waits+' 拍　·　取样 '+runs[0].us+' µs　·　此处只核对同一只钟下的收牌结果。',[['sealBoth','签收两份图纸',finish,false,!ok]],0,()=>contractDesk())
}

function receipts(mains){
  const rays=Array.from({length:24},(_,i)=>'<path d="M0 -44v'+(i%3?4:8)+'" transform="rotate('+i*15+')" stroke="#954830"/>').join('');
  const stamp=(x,y,turn,time)=>`<g transform="translate(${x} ${y}) rotate(${turn})">
    <path d="M-85 -110H85V-21Q62 -10 85 1V116H-85V1Q-62 -10 -85 -21Z" fill="#140e13" opacity=".46" transform="translate(6 10)"/>
    <path d="M-85 -110H85V-21Q62 -10 85 1V116H-85V1Q-62 -10 -85 -21Z" fill="url(#stock)" stroke="#f8d89a" stroke-width="3"/>
    <path d="M-76 -100H76V-27M-76 -27V-100M-76 8V105H76V8M-66 -11H67" fill="none" stroke="#97663e" stroke-dasharray="5 2" />
    <text y="-62">北 闸</text><text y="-33" style="font:19px Georgia">${time}</text>
    <g transform="translate(0 49) rotate(-8)"><circle r="47" fill="none" stroke="#954830" stroke-width="3"/>
     ${rays}<circle r="35" fill="none" stroke="#954830"/><text y="12" style="font:bold 37px Georgia;fill:#9e3828">07</text></g></g>`;
  return `<svg class="receiptArt" viewBox="0 0 444 360" aria-label="两张北闸收据，都盖着零七的印章">
    <defs><linearGradient id="stock" x2="0.2" y2="1"><stop stop-color="#ffefc8"/><stop offset=".6" stop-color="#eccc95"/><stop offset="1" stop-color="#ba8554"/></linearGradient>
    <radialGradient id="wick"><stop stop-color="#ffcf55" stop-opacity=".8"/><stop offset="1" stop-color="#ff8f35" stop-opacity="0"/></radialGradient></defs>
    <g opacity=".62" fill="none" stroke="#6f938f"><circle cx="215" cy="184" r="157"/><circle cx="215" cy="184" r="149" stroke-dasharray="2 9" stroke-width="9"/>
    <path d="M7 184H418M216 12V352M12 149H47L81 115H383M17 225H71L98 251H428"/></g>
    ${stamp(146,164,-16,'06:41 · I')}${stamp(277,185,11,'06:41 · II')}
    <g transform="translate(74 269)"><circle r="88" fill="url(#wick)"/>
      <path d="M-12 -39C-22 -78 22 -78 12 -39" stroke="#d99140" stroke-width="6" fill="none"/>
      <path d="M-34 -23H34L27 29H-27Z" fill="#ffe89a" stroke="#784026" stroke-width="5"/>
      <path d="M-39 -24L-11 -47H11L39 -24ZM-34 31H34L40 44H-40Z" fill="#283343" stroke="#e6ad62" stroke-width="4"/>
      <path d="M-26 -22L-17 30M26 -22L17 30" stroke="#ad6135" stroke-width="4"/>
      <ellipse rx="17" ry="30" fill="#fff4c6"/><circle class="${mains?'':'signalWink'}" r="76" fill="url(#wick)"/>
    </g></svg>`
}
function chapterLetter(){
  const r=s.receiver;
  const body=`<article class="sealLetter">${receipts(r.first==='digital')}
    <div><small>双钟验潮庭　·　清晨 06:42</small><h3>一遍钟声，两枚印章</h3>
    <p>陆汐、辛岚、祁砚亲启</p><p>归潮号昨晚只敲了一遍。随信附上闸口的两张收据，请看盖在纸上的号码。</p>
    <p>明早请带上你们的值班表，来听一听河两边的钟。</p></div></article>
    <aside class="keepsake">${icon('star')}　${r.first==='analog'?'祁砚的候信灯一闪一闪，压着信封。':'辛岚的值夜灯压着信封，插头拔了，灯还亮着。'}
    ${r.branch==='shore'?'岸边那只独立钟也记下了时间。':'她把船上的原声留在了舵旁。'}</aside>`;
  workbench('第三章完　·　两岸同时开工','两份图纸已签收',body,'第四章　/　第二次应答　·　待续',
    [['stay','留在'+names[s.map],returnField],['review','查阅图纸',()=>bankBook(chapterLetter,'inspection')],['title','保存并返回标题',()=>{save();title()}]],0,returnField,'island',false)
}
