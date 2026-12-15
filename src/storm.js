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
    const action=n===0?'等候回钟':n===1?(wait?'停在浮标外':tone===1?'误转向外海':'冒险进港'):n===2?'等量尺停稳':n===3?'只听见尾音':n===4?'等下一声':n===5?'循绿灯归港':'靠岸 · 只开一次闸';
    if(command==='退潮')position=65;
    if(command==='归航')position+=n===5?167:61;
    if(n===6)position=381;
    const note=[
      '归潮号就要敲钟了。盯住水泵启动的那一刻，看塔亮什么灯、船往哪儿走。',
      wait?'电压掉了 '+drop+' mV。钟声漏了半截，08 号票作废。琥珀灯亮了，船停在浮标外。':tone===1?'船上敲的是高音。塔一省电，记慢了，听成低音。红灯一亮，船往礁石那边掉头了！':'缺电时还在亮绿灯。看右边，光记钟声就用了 13 mW，比黎叔留的多了 4 mW。',
      '来电了。可量钟声的那把尺还在晃。要是现在就报方向，你敢跟着走吗？',
      '钟走准了，尺也稳了。只听到最后一声长响，前面敲了几下？谁也说不准。',
      '纸边的齿一格没少。这回真没人在敲钟，灯都灭着。',
      '她从头敲了。三短一长，一声没漏！给这段新钟声记上 09 号。高音，亮绿灯。',
      '闸口回话了，09 号已收，船已靠岸。'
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
  const answer=['太耗电 · R4','误叫船掉头 · R2','等重敲 · R5'];
  const observe=()=>{
    if(!r.runs.includes(i)){
      r.runs.push(i);
      r.reports['run'+i]={version:r.versions.spec,site:schemes[i],input:'3 kHz · 4 mA × 2 ms',observed:frames[1].light+' / '+frames[1].watts+' mW',result:answer[i]};
      save();sound.play('save');
      const remarks=[
        [['captain','你看柜门上那根红线。表针再往右走一点，绞盘就拉不动了。'],['lu','多用了四毫瓦。船好不容易到了岸边，总不能叫大家用手拉上来。','budget']],
        [['qi','又是这一招。塔把记录速度放慢，高音听成了低音。那条小船……它真往回开了。','sample'],['captain','停一下。把船往回挪两格。看见了吗？再往外一点就是礁。']],
        [['lu','泵一开，船就在琥珀灯前停住了。直到她重新敲完，才亮绿灯。我总算敢松口气了。','valid'],['qi','还差一件事。我故意晚了一会儿才回「收到」。去架构台看看，09 号到底开了几回闸。','receipt']]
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
    <p>${last?'09 号到了，闸门只开了一次。回想开泵那一刻，这座塔做得怎么样？':f.note}</p>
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
    ['R1','高低音换序，中间停一拍','归退—退归—',got.slice(0,3).concat(got.slice(11)).join('')],
    ['R2','缺电、停钟、量尺还在晃','等等等',got.slice(3,6).join('')],
    ['R3','同号票，闸口忙完又重启','归——',got.slice(8,11).join('')],
    ['R4','记钟声用电、电容大小','9 mW · 100 µF',stormRun(2)[0].watts+' mW · 100 µF'],
    ['R5','尾音、安静、重敲一遍','——归',got.slice(6,9).join('')]
  ]
}
function handshake(focus=0){
  const r=s.receiver,draft=r.draft??={bits:0,rows:{}};
  const {bits,rows}=draft;
  const tests=testInterface(bits);
  const pending=tests.filter(([id])=>!rows[id]);
  const good=tests.every(([id,,want])=>rows[id]?.got===want);
  const inputs=['电、钟和量尺都稳才听','同号票只开一次闸','来电后要从头听完'];
  const failed=tests.find(([id,,want])=>rows[id]&&rows[id].got!==want);
  const hint=good?'五项都对上了，可以封存。':pending.length&&pending.length<5?'规则改好了，按「复测」再试一次。':failed?({
    R2:'R2 · 缺电时还在指路。开启第一条规则。',
    R3:'R3 · 同号票开了几次闸？开启第二条规则。',
    R5:'R5 · 只听到尾音就亮灯了。开启第三条规则。'
  })[failed[0]]:'先回放五项验收，再点上方规则修正红字。';
  const body=`<div class="row flags">${inputs.map((v,i)=>btn('bit'+i,((bits>>i)&1?'◆ ':'◇ ')+v,(bits>>i)&1?'chosen':'')).join('')}</div>
    <div class="charter protocol"><div><b>规格</b><strong>怎么试</strong><span>预期</span>实际灯令</div>${tests.map(([id,name,want])=>{
      const row=rows[id];
      return `<div><b>${id}</b><strong>${name}</strong><span>${want}</span><span class="${row&&want!==row.got?'red':''}">${row?row.got+'　· v'+row.version:'待复测'}</span></div>`
    }).join('')}</div>
    <p class="objective">${hint}　｜　归 · 进港　退 · 掉头　等 · 停船　— · 不发令</p>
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
    if(i!==n)return toast(['记下微弱钟声的「采样前端」怕干扰，放在安静的西侧。','选「数字判决」。负责决定亮哪盏灯的电路得靠近时钟。','选「常开监测」。主电源一停，琥珀灯也得能用。','选「模拟输入」，让钟声从最近的接口进来。','选「时钟输入」，让它靠近数字判决。'][n]);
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
    <p>${['西边最安静。哪块电路专门采样，连很轻的钟声也要听清？','东边靠近时钟。谁负责根据记录判断该亮红灯还是绿灯？','主电源跌落，谁还得守住琥珀灯？','船钟的声音是一强一弱的模拟信号。给它在西边留个入口。','最后给数字岸接上时钟。'][n]}</p><div class="row">${candidates}</div>`,controls,returnField,focus,'planning')
}
function chooseBranch(){
  const r=s.receiver;
  const pick=key=>()=>{
    confirmBox('旧码头 · 铜线只有一卷',key==='shore'?'岸边再挂一只钟。下回记录断了，验潮庭能查到断在哪一刻。这卷线就不够装随船录音机了。':'把录音机装在船上。新芯片做好后，能拿船上的原声来比对。这卷线就不够再装一只岸钟了。',()=>{
      r.branch=key;save();
      talk([key==='shore'?['qi','我在岸边挂了第二只钟。下回塔说自己一拍也没漏，得先问过它。']:['navigator','我把复听机系在舵旁。哪天塔又说海上安静，我就把整片海带回来。'],
        ['lu','静湾的师傅能查出哪声钟没听清，寄存器巷的人能追查重复的票。去邮筒寄图纸，路上想想先去哪儿。','banks']],()=>update(8,branchName(r)+'　·　双岸施工线已点亮'))
    },chooseBranch)
  };
  islandPanel('旧码头 · 一卷铜线',`<div class="routeArt">${['shore','ship'].map((v,i)=>`<article><svg viewBox="-165 -120 330 240">${engraving(v)}</svg>${i?'船上录原声，以后和新芯片比。':'岸边加只钟，查哪一刻漏记了。'}</article>`).join('')}</div>
    <p>一卷铜线，只够多查一件事。你想留下哪条线索？</p><div class="row">${btn('shore','岸上复核')+btn('ship','船上复听')}</div>`,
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
  if(r.twin)return embark();
  if(r.first)return islandPanel('第二章完 · 两岸同时开工',handoffSlip(r)+
    '<p>两封信都已送出。渡船正等在门外。</p><div class="row">'+btn('depart','第三章 · 去'+bankName(r))+btn('walk','留在港口')+btn('review','查阅卷宗')+btn('title','保存并返回标题')+'</div>',
    {depart:startBanks,walk:returnField,review:()=>islandBook(handoff),title:()=>{save();title()}});
  const send=first=>()=>{
    const analog=first==='analog';
    confirmBox('两岸同时开工','第一站选择'+(analog?'静湾，查查最轻的钟声能不能听清。':'寄存器巷，查查同一张票有没有开两回闸。')+'另一岸会把进展寄来。',()=>{
      r.first=first;r.note=analog?'06:42　祁砚　／　我给「等待确认」接了一盏灯。刚才只递了一块铜牌，那盏灯却闪了两回。先别扔昨晚的票。':'06:42　辛岚　／　小灯已经单独接上电了。钟走了三格，量钟声的指针还在晃。先别让祁砚开门。';
      save();talk([['navigator','我一直想问，昨晚我敲最后那一下的时候，你们在做什么？'],
        ['captain',s.reserve==='signal'?'我在找你小时候那把钟槌。回你的最后一声，用的就是它。':'我在数西堤的窗户。数到第三扇，就听见你了。'],
        ['navigator','下回我不拖长了。'],
        ['lu','拖长吧。快一点、慢一点，都该是我们来想办法。']],handoff)
    },handoff)
  };
  islandPanel('双岸邮筒 · 先寄哪封信',handoffSlip(r)+'<div class="row">'+btn('analog','静湾 · 模拟岸')+btn('digital','寄存器巷 · 数字岸')+'</div>',{analog:send('analog'),digital:send('digital')})
}
