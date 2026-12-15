"use strict";
// Discrete teaching model. Each checkpoint names a different moment in the
// same input record. The load pulse alone lasts 2 ms, not an entire call.
const schemes=['快钟 · 12 kS/s','慢钟 · 欠压降频','守钟 · 有效位'];
const weather=['浮标外','短音中开泵','供电恢复','旧音尾段','一段静默','全新呼号','回执抵达'];
function stormRun(i){
  const cap=100,drop=4*2*1000/cap,over=drop>50;
  let retired=false,position=120;
  return weather.map((title,n)=>{
    const invalid=n===1&&over||n===2;
    const rate=i===0?12:i===1&&n===1?4:8;
    const watts=rate+1,margin=9-watts;
    const tone=Math.abs(3-Math.round(3/rate)*rate);
    const wait=invalid&&i===2;
    if(wait)retired=true;
    const frame=n<4?'08':n===4?'—':'09';
    const command=n===1&&!wait?(tone===1?'退潮':'归航'):n===5?'归航':'无';
    const light=wait?'待确认':command;
    const action=n===0?'等候回钟':n===1?(wait?'停在浮标外':tone===1?'误转向外海':'冒险进港'):n===2?'等基准稳定':n===3?'旧音不成帧':n===4?'等下一声':n===5?'循绿灯归港':'靠岸 · 只交付一次';
    if(command==='退潮')position=65;
    if(command==='归航')position+=n===5?167:61;
    if(n===6)position=381;
    const note=[
      '归潮号对准盐场的白塔。柜门已扣紧，小板上只有 100 µF。',
      wait?'跌落 '+drop+' mV，08 号作废。独立电池点亮琥珀灯，方向灯保持熄灭。':tone===1?'船上仍敲 3 kHz，4 kS/s 只看见 1 kHz 的假频。舵轮向反方向转了。':'音高分得清，采样支路却超出 4 mW。欠压时也没有拦下旧帧。',
      '泵已越过启动峰值。供电回来了，基准还在晃，这一刻仍不能交付。',
      '基准和时钟都稳了。只剩最后一记长音，不够拼出完整的新呼号。',
      '连续的时标，安静的海面。这里不需要任何方向灯。',
      '从第一下重敲。09 号是恢复后第一段完整呼号，3 kHz 归航。',
      '闸口回传 09 号确认。闸门只开一次，重复的回执不再触发方向灯。'
    ][n];
    return {title,n,frame,rate,margin,watts,command,light,action,position,note,retired,drop:n===1?drop:0}
  })
}
function stormArt(f){
  const color=({'归航':'#63ffdd','退潮':'#ff7352','待确认':'#ffbc4a'})[f.light]||'#486572';
  const waves=Array.from({length:6},(_,i)=>`<path d="M-10 ${151+i*10}${'q12 -6 24 0t24 0'.repeat(14)}" opacity="${.68-i*.078}"/>`).join('');
  const rain=Array.from({length:38},(_,i)=>`<path d="M${i*67%606} ${i*i*31%137}l-7 15"/>`).join('');
  return `<svg class="stormArt" viewBox="0 0 600 210" role="img" aria-label="${f.action}">
    <defs><linearGradient x2="0" y2="1" id="squall"><stop stop-color="#122434"/><stop offset="1" stop-color="#4c8a91"/></linearGradient>
    <radialGradient id="shine"><stop stop-color="${color}" stop-opacity=".87"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
    <rect width="600" height="210" fill="url(#squall)"/><circle cx="358" cy="42" r="27" fill="#ffe3ad" opacity=".62"/>
    <path fill="#143444" d="M0 113L62 73 113 90 189 64 266 103 327 87 413 124 570 67 615 82V210H0Z"/>
    <path fill="#0e2433" d="M0 143L187 138 345 146 481 120 519 112 600 124V210H0Z"/>
    <g stroke="#8fe4db" fill="none">${waves}</g><g stroke="#c8f7ed" opacity=".24">${rain}</g>
    <g stroke="#e7c785" stroke-width="2" fill="#163648"><path d="M473 131L489 41H521L537 131ZM481 42V21L505 7 529 21V42Z"/><path d="M477 42H532M477 21H532M483 80H528M480 99H531M498 130V110H511V130M570 140H434"/>
    <path fill="#953e2f" d="M485 60L525 69 527 81 483 72Z"/><path d="M203 148L211 126 219 148ZM211 126V114"/><circle cx="211" cy="114" r="4" fill="#ffbb58"/></g>
    <circle cx="505" cy="32" r="61" fill="url(#shine)"/><rect x="491" y="25" width="28" height="13" fill="${color}"/>
    <path d="M490 29L0 51V112L490 37Z" fill="${color}" opacity="${f.command==='无'?0:.21}"/>
    <g transform="translate(${f.position} 128) scale(${f.position<100?-.67:.67} .67)" class="stormBoat"><g fill="#5d2826" stroke="#ffdd99" stroke-width="3">
      <path d="M-63 4L32 6 74 -2 53 23H-46Z"/><path d="M-14 6V-85M37 4V-55M-52 5L-14 -68 65 -1"/>
      <path fill="#ffdf99" d="M-20 -64Q-28 -19 -57 -7L-20 -5ZM-8 -69Q21 -39 26 -6H-8ZM42 -44L68 -8H42Z"/>
      <path fill="#bf392e" d="M-13 -85L20 -74 -13 -70Z"/></g></g>
    <g fill="${color}"><path d="M470 157h54l-6 3h-53Zm23 11h39l-7 3h-37Zm-7 9h23l-3 3h-25Z"/></g>
    </svg>`
}
function stormConsole(i,n=0){
  const r=s.receiver,frames=stormRun(i),f=frames[n],last=n===frames.length-1;
  const answer=['采样超支 · R4','错误退潮 · R2','等待新帧 · R5'];
  const observe=()=>{
    if(!r.runs.includes(i)){
      r.runs.push(i);
      r.reports['run'+i]={version:r.versions.spec,site:schemes[i],input:'3 kHz · 4 mA × 2 ms',observed:frames[1].light+' / '+frames[1].watts+' mW',result:answer[i]};
      save();sound.play('save');
      const remarks=[
        [['captain','你看柜门上那根红线。表针再往右走一点，绞盘就拉不动了。'],['lu','就差四毫瓦。可船到了岸边，还得有人把它拉上来。']],
        [['qi','我听见她敲的是归航。那条小船……怎么往回开了？'],['captain','你把刻度调回去，看看它多走了几格。浮标后面就是礁。']],
        [['lu','泵一开，它就停了。第一回看见灯不亮，我还觉得松了口气。'],['qi','别急着松气。刚才第九号我扣了一会儿才回执。再确认一下，闸口只收过一次。']]
      ];
      return talk(remarks[i],()=>update(8,'记录已归档　·　'+answer[i]+'　　'+r.runs.length+' / 3'))
    }
    returnField();toast('回放结束　·　原报告保留')
  };
  function jump(step){
    stormConsole(i,step);
    if(step===5||step===1)listen(3000);else sound.bell(0)
  }
  const buttons={previous:()=>jump(n-1),next:()=>jump(n+1),reset:()=>jump(0)};
  const actions=last?answer.map((x,j)=>{
    buttons['report'+j]=j===i?observe:()=>toast(['先看采样支路上限，13 mW 装不进 9 mW 的预算。','留意水泵启动时的红灯，它让船调头了。','琥珀灯让船停下，09 号才是恢复后的第一段新呼号。'][i]);
    return btn('report'+j,x)
  }).join(''):btn('previous','上一步','',n===0)+btn('next','推进至 · '+weather[n+1]);
  const rows=[['采样支路',f.watts+' mW',f.margin<0],['电池余量',f.margin+' mW',f.margin<0],['采样时钟',f.rate+' kS/s'],['帧号',f.frame+(f.frame==='08'&&f.retired?' · 作废':'')],['塔灯',f.light,f.light==='退潮'],['船只动作',f.action]];
  islandPanel('风暴回放　/　'+schemes[i],`<div class="timeline">${weather.map((v,j)=>'<span class="'+(n===j?'here':n>j?'past':'')+'">'+v+'</span>').join('')}</div>
    <div class="stormBody">${stormArt(f)}<div class="stormRead">${rows.map(([label,value,bad])=>'<div>'+label+'<b class="'+(bad?'red':'')+'">'+value+'</b></div>').join('')}</div></div>
    <p>${last?'闸口回传 09 号确认，绿灯没有重发。回顾开泵那一刻，该记下哪条结论？':f.note}</p>
    <div class="row">${actions}${btn('reset','从头回放')}</div>`,buttons,returnField,last||n===0?0:1,'storm')
}
function stormLedger(r){
  const records=schemes.map((name,i)=>{
    const row=r.reports['run'+i];
    return `<div><b>0${i+1}</b><strong>${name}</strong><span>${row?.observed||'未观测'}</span>${row?row.result+' · 规格 v'+row.version:'带着船钟去沙盘复现'}</div>`
  }).join('');
  const result=r.reports.interface;
  return `<div class="charter runs">${records}</div><div class="isleVersion">开泵工况　3 kHz · 4 mA × 2 ms · 100 µF　/　教学模型</div>
    <p>${result?'接口复测　·　架构 v'+result.version+'　/　'+result.passed.join(' · '):'接口复测待完成'}${r.stale.length?'　·　旧版已封存 '+r.stale.length+' 份':''}</p>`
}
function architecture(){
  const r=s.receiver;
  if(r.runs.length!==3)return islandPanel('架构台 · 三份海况',stormLedger(r)+btn('leave','继续试航','wide'),{leave:returnField});
  if(r.branch)return islandBook(returnField,'inspection',3);
  if(r.scheme===2)return r.plan.length===5?chooseBranch():floorplan();
  const pick=i=>{
    if(i===0)return toast('采样支路 13 mW，R4 的上限是 9 mW。');
    if(i===1)return toast('降到 4 kS/s，船钟会被读成退潮，违反 R2。');
    handshake()
  };
  islandPanel('架构台 · 哪条船能进港',stormLedger(r)+'<div class="row">'+schemes.map((v,i)=>btn('use'+i,v)).join('')+'</div>',
    {use0:()=>pick(0),use1:()=>pick(1),use2:()=>pick(2)})
}
// Three independent interface clauses. Run the very same stimuli after a
// change. Historical trials and the paper recordings are never rewritten.
function testInterface(bits){
  const gate=!!(bits&1),once=!!(bits&2),fresh=!!(bits&4);
  const sequence=[
    [1,3],[2,1],[3,0],[4,3,'power'],[5,3,'clock'],[6,3,'ref'],
    [7,3,'tail'],[8,0],[9,3],[9,3,'busy'],[9,3,'reset'],[10,1],[11,3],[12,0]
  ];
  const receipt=new Set();
  const got=sequence.map(([id,hz,event])=>{
    if(!hz)return '—';
    if(gate&&['power','clock','ref'].includes(event))return '等';
    if(fresh&&event==='tail'||once&&receipt.has(id))return '—';
    receipt.add(id);
    return hz===3?'归':'退'
  });
  return [
    ['R1','交换与静默','归退—退归—',got.slice(0,3).concat(got.slice(11)).join('')],
    ['R2','欠压、失钟、基准未稳','等等等',got.slice(3,6).join('')],
    ['R3','新帧、背压、复位','归——',got.slice(8,11).join('')],
    ['R4','采样功耗与板上储能','9 mW · 100 µF',stormRun(2)[0].watts+' mW · 100 µF'],
    ['R5','旧尾、静默、新帧','——归',got.slice(6,9).join('')]
  ]
}
function handshake(focus=0){
  const r=s.receiver,draft=r.draft??={bits:0,rows:{}};
  const {bits,rows}=draft;
  const tests=testInterface(bits);
  const pending=tests.filter(([id])=>!rows[id]);
  const good=tests.every(([id,,want])=>rows[id]?.got===want);
  const inputs=['供电、时钟、基准都有效','帧号去重与确认','只收恢复后的完整帧'];
  const body=`<div class="row flags">${inputs.map((v,i)=>btn('bit'+i,((bits>>i)&1?'◆ ':'◇ ')+v,(bits>>i)&1?'chosen':'')).join('')}</div>
    <div class="charter protocol"><div><b>规格</b><strong>激励</strong><span>预期</span>实际灯令</div>${tests.map(([id,name,want])=>{
      const row=rows[id];
      return `<div><b>${id}</b><strong>${name}</strong><span>${want}</span><span class="${row&&want!==row.got?'red':''}">${row?row.got+'　· v'+row.version:'待复测'}</span></div>`
    }).join('')}</div>
    <p class="objective">归 · 归航　　退 · 退潮　　等 · 待确认　　— · 不发令</p>
    <div class="row">${btn('run',pending.length&&pending.length<5?'复测 '+pending.map(t=>t[0]).join(' · '):'回放五项验收')+btn('seal','封存接口 v'+r.versions.system,'',!good)}</div>`;
  const toggle=n=>()=>{
    const id=['R2','R3','R5'][n];
    draft.bits^=1<<n;
    if(rows[id]){
      r.stale.push({id,...rows[id]});
      delete rows[id]
    }
    r.versions.system++;save();handshake(n)
  };
  const run=()=>{
    for(const [id,name,want,got] of pending.length?pending:tests)rows[id]={version:r.versions.system,name,want,got};
    save();handshake(tests.every(t=>t[2]===t[3])?4:0)
  };
  islandPanel('接口约定 · 接上缺失的条件',body,{bit0:toggle(0),bit1:toggle(1),bit2:toggle(2),run,
    seal:()=>{
      if(!good)return;
      r.scheme=2;
      r.reports.interface={version:r.versions.system,bits,site:'风暴沙盘室 · 架构台',passed:tests.map(t=>t[0]),tests,rows};
      delete r.draft;save();floorplan()
    }},architecture,focus,'planning')
}
const planSlots=['西侧静区','东侧逻辑区','独立电源岛','西侧输入焊盘','东侧时钟焊盘'];
const modulesII=['采样前端','数字判决','常开监测','模拟输入','时钟输入'];
function floorplan(focus=0){
  const r=s.receiver,n=r.plan.length;
  const controls={leave:returnField};
  const blocks=planSlots.map((name,j)=>`<span class="zone${j} ${j===n?'socketFocus':j<n?'placed':''}"><small>${name}</small>${j<n?modulesII[r.plan[j]]:j===n?'请放置':'待放置'}</span>`).join('');
  function place(i){
    if(i!==n)return toast(['让前端靠近模拟输入，远离时钟翻转。','数字判决坐落在时钟一侧。','监测器必须有独立供电。','让模拟输入就近进入采样前端。','时钟端口靠近数字判决。'][n]);
    r.plan.push(i);save();sound.play('save');
    if(r.plan.length===5){
      r.reports.layout={version:r.versions.layout,system:r.versions.system,connections:r.plan.slice()};save();chooseBranch()
    }else floorplan()
  }
  const candidates=[2,4,1,3,0].filter(i=>!r.plan.includes(i)).map(i=>{
    controls['place'+i]=()=>place(i);
    return btn('place'+i,modulesII[i])
  }).join('');
  islandPanel('双岸规划 · '+n+' / 5',`<div class="diePlan">${blocks}</div>
    <p>${['先让船钟走最短的路进低通、采样保持与 SAR ADC。','判决逻辑靠近时钟，别让翻转的走线穿过输入。','主电源跌落，谁还得守住琥珀灯？','从西边接入船钟。','最后给数字岸接上时钟。'][n]}</p><div class="row">${candidates}</div>`,controls,returnField,focus,'planning')
}
function chooseBranch(){
  const r=s.receiver;
  const pick=key=>()=>{
    confirmBox('旧码头 · 铜线只有一卷',key==='shore'?'岸上增设独立时间记录，供验潮庭核对。船上保留常规测点。':'把随船接收机交给领航员，留作终章板测对照。岸上保留常规测点。',()=>{
      r.branch=key;save();
      talk([key==='shore'?['qi','我在岸边挂了第二只钟。下回塔说自己准时，得先问过它。']:['navigator','我把复听机系在舵旁。哪天塔又说海上安静，我就把整片海带回来。'],
        ['lu','两岸的图纸，给我一式两份。别替我选先去哪儿，我自己去邮筒投信。']],()=>update(8,branchName(r)+'　·　双岸施工线已点亮'))
    },chooseBranch)
  };
  islandPanel('旧码头 · 一卷铜线',`<div class="routeArt">${['shore','ship'].map((v,i)=>`<article><svg viewBox="-165 -120 330 240">${engraving(v)}</svg>${i?'随船听原声，留给回片板测。':'增设独立钟，留给验潮庭。'}</article>`).join('')}</div>
    <p>只能改造一条支线。两岸常规测点都保留。</p><div class="row">${btn('shore','岸上复核')+btn('ship','船上复听')}</div>`,
    {shore:pick('shore'),ship:pick('ship')})
}
function handoffSlip(r){
  return `<div class="isleSplit letter"><svg viewBox="-165 -120 330 240">${engraving(r.first==='analog'?'clocks':r.first?'pump':'shore')}</svg>
    <article><b>${branchName(r)}　/　${bankName(r)}</b><p>${r.note||'两岸共用一份接口约定。待两封信投进邮筒，另一岸会寄来带时间的便条。'}</p>
    <small>${r.plan.length===5?'模拟输入 → 采样前端　/　时钟 → 数字判决　/　监测独供':'平面规划　'+r.plan.length+' / 5'}</small></article></div>`
}
function handoff(){
  const r=s.receiver;
  if(!r.branch)return toast('先到东侧架构台，定好接口、端口和复核支线。');
  if(r.first)return islandPanel('第二章完 · 两岸同时开工',handoffSlip(r)+
    '<p>两封信都已送出。可以留在港口复查记录，或自由走访。</p><div class="row">'+btn('walk','留在港口')+btn('review','查阅卷宗')+btn('title','保存并返回标题')+'</div>',
    {walk:returnField,review:()=>islandBook(handoff),title:()=>{save();title()}});
  const send=first=>()=>{
    const analog=first==='analog';
    confirmBox('两岸同时开工','第一站选择'+(analog?'静湾，检查基准和采样窗口。':'寄存器巷，追踪帧号和回执。')+'另一岸会把进展寄来。',()=>{
      r.first=first;r.note=analog?'06:42　祁砚　／　我给「等待确认」接了一盏灯。刚才只递了一块铜牌，那盏灯却闪了两回。先别扔昨晚的票。':'06:42　辛岚　／　我把小灯接到常开支路了。钟已经走了三格，基准的指针还在晃。先别让祁砚开门。';
      save();talk([['navigator','我一直想问，昨晚我敲最后那一下的时候，你们在做什么？'],
        ['captain',s.reserve==='signal'?'我在找你小时候那把钟槌。回你的最后一声，用的就是它。':'我在数西堤的窗户。数到第三扇，就听见你了。'],
        ['navigator','下回我不拖长了。'],
        ['lu','拖长吧。快一点、慢一点，都该是我们来想办法。']],handoff)
    },handoff)
  };
  islandPanel('双岸邮筒 · 先寄哪封信',handoffSlip(r)+'<div class="row">'+btn('analog','静湾 · 模拟岸')+btn('digital','寄存器巷 · 数字岸')+'</div>',{analog:send('analog'),digital:send('digital')})
}
