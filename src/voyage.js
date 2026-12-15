"use strict";
// Engraved scenes in the brass receiver. The same plates are set into the
// switchboard at the pump station and the route selector at the tower.
function engraving(kind){
  if(['scope','pump','clocks'].includes(kind))return instrumentPlate(kind);
  const water=Array.from({length:6},(_,i)=>`<path d="M-157 ${56+i*9} q13 -6 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0"/>`).join('');
  const ship=`<path fill="#471f25" d="M-87 28L-48 39H49L89 21 68 50 31 57H-58Z"/>
    <path fill="none" d="M-79 37L-52 47H46L83 31M-20 37V-93M39 36V-55M-80 29L-20 -72 76 30M-63 32V19H-27V35M-61 27H-28"/>
    <path fill="#fadd98" d="M-25 -66Q-38 -7 -68 6L-25 3ZM-13 -75Q38 -32 22 17L-13 24Z"/>
    <path fill="#b77645" d="M-11 -63Q17 -25 6 19L22 17Q32 -29 -11 -63Z"/>
    <path fill="#d7c797" d="M44 -46Q56 -3 82 14L44 21Z"/>
    <path fill="#cc4637" d="M-19 -93Q4 -100 14 -86L36 -87Q18 -70 0 -79L-19 -81Z"/>
    <path d="M-56 22H-35M-55 27H-34M-55 32H-33" stroke="#ffba57"/>
    <path fill="#b63230" d="M-27 2H-13V8H-27Z"/><circle class="lamp" cx="-20" cy="12" r="5"/>`;
  const tower=`<path fill="#173646" d="M-83 58L-55 30 -28 26 -24 15 35 21 48 38 71 45 88 58Z"/>
    <path fill="#cb9559" d="M-30 32L-16 -51H16L30 32Z"/><path fill="#fff0b4" d="M-28 27L-16 -50H-7L-10 27Z"/>
    <path fill="#81392c" d="M-20 -20L18 -40 20 -25 -23 -2ZM-27 15L22 -9 25 6 -20 29Z"/>
    <path fill="#122432" d="M-7 32V14Q0 6 7 14V32ZM-26 -49V-56H26V-49ZM-24 -78L0 -96 24 -78Z"/>
    <path d="M0 -96V-107M-17 -78V-56M17 -56V-78M-22 -47H22M-28 -66V-54M28 -66V-54M-28 -62H28"/>
    <circle cx="0" cy="-68" r="7" class="lamp"/>`;
  const houses=Array.from({length:5},(_,i)=>`<g transform="translate(${i*42-84} ${i%2?10:27})">
    <path fill="#102534" d="M-20 26V-24L0 -43 20 -24V26Z"/><path d="M-24 -22L0 -48 24 -22M-20 -18H20"/>
    <path stroke-width="7" stroke="#ffc372" d="M-9 -9v9M8 -9v9M-9 9v9M8 9v9"/></g>`).join('');
  const beam=kind==='signal'||kind==='tower';
  return `<g stroke="#eec987" stroke-width="2" stroke-linejoin="round" fill="none">
    <circle cy="-6" r="101" stroke-dasharray="1 5" opacity=".33"/>
    <path d="M-121 28L-62 -16 -47 -6 -25 -26 40 2 73 -24 122 24V55H-122Z" fill="#285265" stroke="none"/>
    <path d="M-134 38L-68 15 27 29 100 5 144 27V55H-136Z" fill="#133546" stroke="none"/>
    ${kind==='shore'?houses:beam?'<path fill="currentColor" stroke="none" opacity=".39" d="M0 -67L-145 -94V-45ZM0 -67L150 -81V-32Z"/>'+tower:ship}
    <g stroke="#7ebebc" stroke-width="1.4" opacity=".77">${water}</g>
    <path d="M-14 60h32m-42 7h43m-24 8h32m-42 7h26m-13 7h7" stroke="currentColor" stroke-width="3"/>
    <path stroke-width="1.7" d="M-90 -49q5 -3 10 4q2 -6 8 -6m6 -12q4 -3 7 3q3 -6 8 -6M66 -27q6 -3 10 4q3 -7 8 -7"/>
    </g>`
}
function instrumentPlate(kind){
  const tickMarks=n=>Array.from({length:n},(_,i)=>`<path transform="rotate(${360*i/n})" d="M0 -50v${i%3?4:9}"/>`).join('');
  const brassWheel=`<circle r="57" fill="#182d39" stroke-width="7"/><circle r="53" stroke="#a06e4a" stroke-width="3"/>
    ${tickMarks(24)}<circle r="9" fill="#d19447"/>`;
  let motif;
  if(kind==='clocks'){
    motif=`<path d="M-102 44V-3H102V44M-120 46H120M-115 55H115"/>
      ${[-1,1,0].map(i=>`<g transform="translate(${i*90} ${i?1:-25}) scale(${i?.73:1.18})">
        ${brassWheel}<path d="M-9 8L26 -30" stroke="currentColor" stroke-width="5"/>
        <circle r="4" fill="#fff4cb"/></g>`).join('')}`
  }else if(kind==='pump'){
    motif=`<g transform="translate(-36 -13) scale(1.2)">${brassWheel}
      ${Array.from({length:8},(_,i)=>`<path transform="rotate(${45*i})" fill="#397578" d="M3 -9Q17 -17 13 -35L-3 -37Q4 -21 -4 -10Z"/>`).join('')}
      </g><path d="M-96 53L-75 19M0 17L17 53M-116 53H119" stroke-width="4"/>
      <path d="M23 -51H50V-8H112V54H45V13H28" fill="#162a34"/>
      <g transform="translate(77 -34) scale(.65)">${brassWheel}<path d="M0 0L23 -29" stroke-width="5" stroke="currentColor"/></g>
      <path d="M55 12H101M55 22H101M55 32H101M55 42H101" stroke-width="6" stroke="currentColor"/>`
  }else{
    const wave=Array.from({length:117},(_,i)=>[i*1.5-108,-12-31*Math.sin(6*Math.PI*i/116)]);
    motif=`<path fill="#55352a" d="M-135 -80H136V57H-135Z"/><rect x="-127" y="-72" width="215" height="121" rx="7" fill="#051d2a"/>
      <path stroke="#92dfdd" opacity=".32" d="M-116 -12H75M-116 -44H75M-116 20H75M-66 -66V41M-21 -66V41M24 -66V41"/>
      <path d="M${wave.map(([x,y])=>x+' '+y.toFixed(1)).join('L')}" stroke="currentColor" stroke-width="3"/>
      ${Array.from({length:9},(_,i)=>`<circle cx="${-108+21.75*i}" cy="${-12-31*Math.sin(i*Math.PI*.75)}" r="3.6" fill="#f6cc71"/>`).join('')}
      ${[-45,-6,32].map(y=>`<circle cx="112" cy="${y}" r="13" fill="#1c2f37"/><path d="M112 ${y}l5 -10"/>`).join('')}
      <path d="M-100 60H-66M66 60H100" stroke-width="7"/>`
  }
  return `<g stroke="#e8c88a" stroke-width="2.5" stroke-linejoin="round" fill="none">
    <circle cy="-7" r="104" stroke-dasharray="1 7" opacity=".5"/>${motif}
    <path d="M-87 73H86M-51 81H53" stroke="currentColor" opacity=".54"/></g>`
}
function signalReceiver(reply,who){
  const kind=who==='artisan'?'shore':who==='worker'?'pump':reply?'ship':'tower';
  const caption=({shore:'盐场工匠来电',pump:'泵房值班室',ship:'归潮号回钟',tower:'灯塔发出退潮信号'})[kind];
  const box=document.createElement('div');
  box.className='receiverPlate';
  const ticks=Array.from({length:72},(_,n)=>`<path transform="rotate(${n*5})" d="M0 -140v${n%6?5:12}" stroke-width="${n%6?1.5:3}"/>`).join('');
  box.innerHTML=`<svg viewBox="-190 -190 380 380" role="img" aria-label="${caption}">
    <defs>
      <linearGradient id="rim" x2=".65" y2="1"><stop stop-color="#764323"/><stop offset=".25" stop-color="#fff2b1"/><stop offset=".52" stop-color="#cc8641"/><stop offset=".79" stop-color="#713c29"/><stop offset="1" stop-color="#fcd599"/></linearGradient>
      <radialGradient id="glass"><stop stop-color="#27647a"/><stop offset=".9" stop-color="#091b2e"/></radialGradient>
      <clipPath id="glassEdge"><circle r="121"/></clipPath>
    </defs>
    <circle r="167" fill="#071821" stroke="url(#rim)" stroke-width="9"/>
    <circle r="156" fill="#492f23" stroke="#db9950" stroke-width="4" stroke-dasharray="3 3"/>
    <circle r="148" stroke="url(#rim)" stroke-width="8" fill="url(#glass)"/>
    <g stroke="#efc875">${ticks}</g>
    <g clip-path="url(#glassEdge)">${engraving(kind)}</g>
    <circle r="122" stroke="url(#rim)" stroke-width="6" fill="none"/>
    ${[0,90,180,270].map(d=>`<g transform="rotate(${d})"><path d="M-16 -158L0 -183 16 -158 0 -132Z" fill="#143342" stroke="url(#rim)" stroke-width="4"/><path d="M-6 -158L0 -171 6 -158 0 -147Z" fill="currentColor"/></g>`).join('')}
    <g fill="currentColor" transform="translate(-56 105)">${[0,1,2,3].map(i=>`<rect x="${i*22}" y="-4" width="${i===3?47:14}" height="7"/>`).join('')}</g>
    </svg>`;
  return box
}

function routeSwitch(final){
  const channels=final?[
    ['open','群岛的灯','公开图纸，附上开泵试灯的记录，让各岛接力引航。','沿岸接力','tower'],
    ['sail','第八艘船','带上新芯片，随辛岚出海，领七艘船过礁。','登船领航','ship']
  ]:[
    ['shore','点亮西堤','教室的台阶刚露出水面，孩子们还得摸黑下楼。','每战抵消一次致命伤害','shore'],
    ['signal','接通信标','归潮号泊在礁外。辛岚可以敲一声钟，告诉女儿岸上有人。','每战全员初始增幅 +1','signal']
  ];
  const caption=final?'归潮号已经靠岸。雾里还有七艘船，怎么给它们领路？':'水泵转稳了。备用电池只够接通一条支路。';
  return frame(final?'灯火归处':'最后一格电',`<p>${caption}</p><div class="branches">${channels.map(([id,title,body,tag,kind],n)=>btn(id,
    `<svg viewBox="-174 -120 348 221" aria-hidden="true">${engraving(kind)}</svg><strong>${title}</strong><span>${body}</span><b>${icon(n?'wave':'star')} ${tag}</b>`,'branchTile')).join('')}</div>
    ${btn('wait',keycap('Esc')+'　稍后决定','later')}`,'switchboard')
}
function trialLamps(ran,mv,rate){
  const checks=[['瞬态压降','≤ 50 mV',mv+' mV',Number(mv)<=50],['采样时钟','8 kS/s',rate+' kS/s',rate===8],
    ['船钟判决','3 kHz 归航',rate===8?'3 kHz 归航':'1 kHz 退潮',rate===8]];
  return `<div class="trialLamps cadence">${checks.map(([name,goal,value,ok])=>
    `<div class="${ran?(ok?'met':'miss'):''}"><small>${ran?(ok?'✓ ':'× '):'◇ '}${name}</small>${ran?value:goal}</div>`).join('')}</div>`
}

let endingAt=0,isRelay=false;
// Lights follow the quayside in one ending, the leading mast and its wake in the other.
function homecoming(t){
  const time=opts.motion?t-endingAt:20;
  const lights=isRelay?[[1284,102],[1214,243],[1140,262],[1039,288],[997,441],[1111,457],[1220,476],[1295,501]]:
    [[780,432],[933,456],[866,540],[1013,519],[1284,102]];
  c.save();
  for(const [i,[x,y]] of lights.entries()){
    const p=clamp((time-.27*i)*2.1,0,1);
    if(!p)continue;
    const value=.72+.19*Math.sin(t*2.8-i*.9);
    const color=isRelay?'#ffb64d':'#7defff';
    const r=i===0?68:30;
    glow(x,y,r,color,p*value);
    c.globalAlpha=p;ellipse(x,y,3,3,'#fff8d8');
    c.fillStyle='#fffaac';c.globalAlpha=p*.86;
    c.fillRect(x-.14*r,y-.9,.28*r,1.8);c.fillRect(x-.8,y-.24*r,1.6,.48*r);
    if(y>410){
      const h=598+Math.max(0,x-850)*.11;
      for(let n=0;n<20;n++){
        const u=n*.05;
        c.globalAlpha=p*value*(1-u)*.65;
        c.fillStyle=n%2?color:'#ffedaf';
        c.fillRect(x-9+Math.sin(2*t+n*4)*(6+u*15),h+n*6,4+14*Math.abs(Math.sin(1.7*t+n)),2.6)
      }
    }
  }
  c.restore()
}
// Build the log from completed objectives. Replaying a bell never calls a
// story callback or writes to the current slot.
function voyageLog(page){
  const pages=[
    [true,'潮钟广场','红灯下的长音','tower','辛岚',
      '她第一次当领航员。小时候够不着钟沿，最后一下总要拖长。今天雾这么浓，我还是一下就认出来了。',
      s.stage?'船敲高音请求进港，塔听成低音让船掉头。三短一长的节奏没变。':'灯塔刚下了退潮令。辛岚却认出了归潮号的呼号。'],
    [s.pump>=1,'潮音泵站','两毫秒','pump','陆汐',
      '单开一盏灯的时候，我把每个数字都抄得很漂亮。可涨潮的夜里，谁能叫辛岚把泵停了，再让我测一遍？',
      (s.pump>=2?'换上大电容，泵启动时电压只掉了 36.4 mV，原来要掉 80。':'昨夜十一点，泵一开，塔就缺电。记钟声的速度慢了一半。')+(s.finds.includes('drain')?'水尺的红线也停在十一点。':''),'captain'],
    [s.pump>=4,'配电台',s.reserve==='signal'?'隔雾回钟':s.reserve?'亮起的教室':'检修梯通电',s.reserve==='signal'?'signal':'shore','辛岚',
      !s.reserve?'西堤的水退了。检修梯又动起来，电缆一直通到工坊门口。':s.reserve==='signal'?'我回了一声，她也敲了一声。她知道岸上有人守着了。接下来，得让她看到一盏能放心往前开的绿灯。':'备用电送去西堤，教室的窗户就一扇一扇亮了。那孩子在船上也看得见。她小时候，坐在靠窗的第三排。',
      reserveText()||'泵站恢复供电，检修梯已经开启。'],
    [s.stage>=4,'星轨工坊','最轻的一声','scope','祁砚',
      '辛岚说，过礁时有一只手得扶舵。我把那声最轻的钟留在校准台上。以后再改参数，谁都得先让它过关。',
      '每秒记八千次，刚好 9 mW。'+(s.stage>=5?'门槛定在 0.625 V，最轻那声也过得去。':'还要试试亮灯的门槛。')+(s.finds.includes('divider')?'刻痕纸上也少了一半。':''),'lu'],
    [s.stage>=6,'鸣泉栈桥','同一个时刻','clocks','祁砚',
      s.stage<7?'东岸、西桥、北台。隔着这么远，三只针终于指向同一个刻度。得把这份新参数送到塔上去。':'我盯着两张回执，第一反应是船敲了两遍。辛岚说她只敲了一回。这次我信她，先翻了自己管的那本放行簿。',
      s.stage<7?'三路时钟已同步，吊桥落下。':s.finds.includes('tickets')?'旧海关的航海簿也放行过两张 07 号票。':'只敲了一遍钟，却收到两张 07 号票。','qi'],
    [s.checked,'天镜灯塔','留灯的人','ship','归潮号',
      !s.reserve?'八扇窗都绿了，老远就能看见。我们听见回钟了。':s.reserve==='shore'?'过最后一根浮标时，我看见老教室的灯了。左边第三扇，娘一定记得。':'岸上回钟时，我听见有人把最后一下故意敲长了。那一刻我就知道，娘还守在港口。',
      '同开水泵和引航灯。3 kHz，八窗同步，07 号放行一次。'+(s.side===3?'阿刻敲响了晨钟。':'')]
  ].filter(row=>row[0]);
  const r=s.receiver;
  if(r?.lit)pages.push([true,'海关议事厅','断掉的一齿',r.origin==='open'?'shore':'ship','领航员',
    r.origin==='open'?'工匠用扎样机的绳子，替我把那张纸带卷好了。上面一个字都没有，我还是舍不得丢。':'船在海上有吃水线，在海关有一道墨线。我第一次知道，一道墨线也会把整艘船抹掉。',
    '纸边缺了齿，说明机器停过。这样一张白纸，怎么能证明海上没人敲钟？']);
  if(r?.beacon)pages.push([true,'潮钟广场','舱里的值夜灯','tower','辛岚',
    '她小时候睡觉，总把小灯挪到舷窗边。我问她为什么。她说，怕外头也有个孩子睡不着。',
    '琥珀灯亮，船在浮标外等。灯灭后，从头敲完三短一长。']);
  if(r?.first)pages.push([true,'双岸邮筒','两封信','clocks',r.first==='analog'?'祁砚':'辛岚',
    r.note.split('／　').at(-1),'06:42　第一站 · '+bankName(r)+'。'+(r.branch==='shore'?'岸上多了一只独立的钟。':'领航员把随船接收机系在舵旁。')]);
  const t=r?.twin;
  if(t?.done.match)pages.push([true,'静湾','多等三拍','scope','辛岚',
    '她学走路的时候，扶着桌沿挪一步，我也退一步。后来有一天，她站住了，说，娘，你别退。今天我守着那根针，想起这句话。','钟走起来，量尺还会晃。最热那天，要到第四拍才稳。']);
  if(t?.done.bench)pages.push([true,'寄存器巷','一块铜牌','clocks','祁砚',
    '第三间屋子的窗台上，有一道磨得发亮的印子。送信人都爱搁着胳膊等。我也试了试，还挺合适。','等到同一个号码的回话才松手。若半道断电，就请船重敲。']);
  if(t?.signed)pages.push([true,'两岸签收台','围巾又长了一截','ship','陆汐',
    '她说，要把等灯的工夫都织进围巾里。我把卷尺放进了行李。明天去验潮庭，希望量出来能短一点。','两张图都盖了章。闸口却寄回两份同号的收据。']);
  page??=pages.length-1;
  const [,place,title,kind,who,quote,observation,id]=pages[page];
  const lesson=id&&learnedMove(id),color=lesson?specialists[id].color:'#95e6d6';
  const close=()=>{sound.bell(0);journal(7)};
  const commands={close};
  const tabs=pages.map(([,area,label],i)=>{
    commands['echo'+i]=()=>{sound.bell(0);voyageLog(i)};
    return btn('echo'+i,`<i>${String(i+1).padStart(2,'0')}</i><div><small>${area}</small>${label}</div>`,i===page?'chosen':'')
  }).join('');
  const controls=[[1000,'塔端 · 1 kHz'],[3000,'船钟 · 3 kHz']].map(([hz,label])=>{
    const id='play'+hz;
    commands[id]=()=>{
      const readout=ui.querySelector('.chime');
      readout.innerHTML=cadence(hz);
      readout.dataset.hz=hz;listen(hz);
      ui.querySelectorAll('.logBook .row button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===id))
    };
    return btn(id,icon('wave')+' '+label)
  }).join('');
  show('echoes',frame('航程回响',`<div class="logBook ${t?'twinPages':r?'sequelLog':''}" style="--tone:${color}">
    <nav>${tabs}</nav>
    <article><div class="inscription"><svg viewBox="-164 -117 328 215" aria-hidden="true">${engraving(kind)}</svg>
      <div><small>${place}　/　${who}</small><h3>${title}</h3></div></div>
      <p>“${quote}”</p>
      <div class="observation">${icon('chip')}<span>${observation}</span></div>
      ${lesson?`<div class="lessonLine">${specialists[id].name}领悟「${lesson.name}」　·　${lesson.brief}</div>`:''}
      <div class="chime" aria-live="polite" data-hz="${page>=3?3000:1000}">${cadence(page>=3?3000:1000)}</div>
      <div class="row">${controls}</div>
    </article></div><div class="logFoot">${icon('book')} 已记录 ${pages.length} / ${t?12:r?9:6}　·　选择钟声可回听${btn('close','返回手记　Esc')}</div>`,'logPanel'),commands,close,page)
}
