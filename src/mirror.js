"use strict";
// These plots use fixed teaching cases, in microseconds and millivolts.
// The mock receiver and the measured front end expose the same port names.
const corners=[
  {label:'常温',desc:'普通工艺 · 1.0 V · 25 ℃',settle:1.65,ready:2},
  {label:'寒夜',desc:'快工艺 · 1.1 V · −20 ℃',settle:1.2,ready:1},
  {label:'热浪',desc:'慢工艺 · 0.9 V · 85 ℃',settle:3.65,ready:4}
];
const sheet=(w,h,body,label)=>`<svg class="instrumentPlate" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs><pattern id="etchGrid" width="32" height="26" patternUnits="userSpaceOnUse"><path d="M32 0H0V26" fill="none" stroke="#73a8ba22"/></pattern></defs>
  <rect width="100%" height="100%" fill="url(#etchGrid)"/>${body}</svg>`;
const plotText=(x,y,text,cls='',align='middle')=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${align}">${text}</text>`;
const curve=(x,y,w,fn,color,dash=false)=>`<path ${dash?'':'data-write'} d="${Array.from({length:321},(_,i)=>(i?'L':'M')+(x+w*i/320).toFixed(1)+' '+(y+fn(i/320)).toFixed(1)).join(' ')}" stroke="${color}" stroke-width="${dash?2:3.5}" fill="none" ${dash?'stroke-dasharray="7 6" opacity=".68"':''}/>`;
const splitBench=(plot,tag,title,text)=>`<div class="benchSplit">${plot}<article class="postcard"><small>${tag}</small><strong>${title}</strong>${text}</article></div>`;
const ribbon=(labels,done,focus=-1)=>'<div class="ledgerRibbon">'+labels.map((v,i)=>`<span class="${focus===i?'now':done(i)?'ready':''}">${done(i)?'✓ ':''}${v}</span>`).join('')+'</div>';
function mirrorStop(id){
  const [lines,open]={
    probe:[[
      ['lu','她的钟声进了这张图，就一路传到闸口。要是中间听错了，咱们得知道从哪儿开始错的。'],
      ['captain','给你五根探针。哪儿插一根，哪儿就能偷听一下。第一根插在挡杂音的地方。','probe']
    ],probeBoard],
    power:[[
      ['captain','水泵要开了。陆汐，要是我这边一黑，你就替我看着海上。'],
      ['lu','还看得见！那盏琥珀灯一直亮着。'],
      ['captain','我想让它一直守到电压稳了。刚才指针贴着红线上上下下，闸门跟着开了又关。','gap']
    ],powerBoard],
    band:[[
      ['pilot','你们听见这边的风了没？桅杆上的绳子一绷紧，叫得比我的钟还尖。'],
      ['lu','听见了。试试把那些小尖刺磨掉。别把她敲的三道大波也磨平了。','filter']
    ],bandBoard],
    settle:[[
      ['captain','这排小杯子要接住一滴水，杯口刚打开就合上，水还没流满呢。'],
      ['lu','电容也是。电还没充够就去读数，末尾那个数就会跳。试试在最难熬的天气里多等一会儿。','corner']
    ],settleBoard],
    match:[[
      ['captain','我带了五只看起来一样的表。刚通电时，全都指得不准。过一会儿，有一只还是偏左。'],
      ['lu','先别扔。咱们换只表，再换个天气。看误差是跟着表走，还是跟着天气走。','offset']
    ],matchBoard]
  }[id];
  talk(lines,()=>open())
}
function probeBoard(seq=[],msg=''){
  const parts=['输入低通','采样开关','电容阵列','比较器','逐位控制'];
  const purpose=['挡杂音','开门取样','存下电量','比高低','逐位记数'];
  const hints=['钟声刚进门，先挡住尖锐的杂音。','声音清楚了。谁负责按时开门，让它进来？','门一关，谁替我们把刚才那一刻的电量存住？','存好了。拿它跟尺上的刻度比一比，看看谁高。','谁把每次比出的高低记成一串 1 和 0？'];
  const route=seq.map((_,i)=>plotText(116+208*i,184,parts[i],'lit')).join('');
  const diagram=sheet(1060,270,`<path d="M40 106H1020M984 106H1028V239H595V106H564" fill="none" stroke="#b88546" stroke-width="4"/>
    <path d="M575 98L562 106L575 114" fill="#f4d299"/>${purpose.map((label,i)=>{
      const x=116+208*i;
      return `<circle cx="${x}" cy="106" r="38" fill="${i<seq.length?'#275356':'#0f2837'}" stroke="${i===seq.length?'#ffc368':'#76aea9'}" stroke-width="3"/>`+
        plotText(x,43,label,i===seq.length?'hot':'')+plotText(x,114,i<seq.length?'✓':i+1)
    }).join('')}${route}${plotText(741,226,'按上一位结果，换个刻度再比','small')}`,'五处探针与逐位反馈');
  const pick=i=>{
    if(i!==seq.length)return probeBoard(seq,'这里还用不上。'+hints[seq.length]);
    sound.play('ok');probeBoard([...seq,i])
  };
  const choices=[3,1,4,0,2].filter(i=>!seq.includes(i)).map(i=>['pin'+i,parts[i]+'<small>'+purpose[i]+'</small>',()=>pick(i)]);
  if(seq.length)choices.push(['undo','拔回一根',()=>probeBoard(seq.slice(0,-1))]);
  if(seq.length===5)choices.unshift(['wire','接通五处测点',()=>{
    recordBank('probe','R1','从船钟入口追到最后一位','五处测点依次接通','低通 → 开关 → 电容阵列 → 比较器 → 逐位控制',{parts});
    bankFinish()
  }]);
  workbench('沿钟声放探针','静湾　/　'+seq.length+' · 5',diagram,msg||hints[seq.length]||'五根针都有了读数。接通后再查供电。',choices)
}
function powerPlot(n,highlight=false){
  const bars=[57,34,43,39,44,47,56,59,60];
  const line=bars.map((v,i)=>(i?'L':'M')+(40+i*68)+' '+(246-v*3.2)).join(' ');
  return sheet(630,300,`<path d="M34 82H598M34 113H598" stroke="#ffa573" stroke-dasharray="6 7"/>
    <path d="${line}" fill="none" stroke="#8ff5dc" stroke-width="4"/>
    ${plotText(40,43,'电压回升','lit','start')}${plotText(578,141,'停发线','small','end')}
    ${plotText(295,71,'恢复线','hot')}
    <path d="M53 229H550V268H53Z" stroke="#304b60" stroke-width="9" fill="none"/>
    <path d="M53 229H550V268H53Z" stroke="${n?'#e7af58':'#566777'}" stroke-width="3" fill="none" stroke-dasharray="80 6"/>
    ${highlight?'<path d="M550 230V268H54V251" fill="none" stroke="#6effdc" stroke-width="7"/>':''}
    <path d="M175 221l14 8-14 8M408 261l-14 7 14 7" fill="#ffd78c"/>
    <circle r="21" cx="53" cy="229" fill="#122d43" stroke="#9fe5d7"/>${plotText(53,236,'电')}
    <circle r="20" cx="550" cy="229" fill="${n?'#ffb341':'#425262'}" stroke="#ffecca"/>
    ${plotText(310,206,'独立供电　→　琥珀灯','hot')}${plotText(306,261,'←　电流返回','small')}`,'供电、恢复刻线和独立灯回路')
}
function powerBoard(n=0,msg=''){
  const steps=['给小灯单独接电','电压太低，停发灯令','越过高一点的线再恢复'];
  const wrong=['泵和塔一起缺电时，小灯也会跟着黑。','电压都不够了，听慢了又会把高音听低。','指针还在红线附近打颤，闸门会一开一关。'];
  const prompts=['水泵抢走了电。怎么让外面的船知道要等？','主电源跌到下方停发线以下，要不要继续指路？','指针反复碰到停发线。怎么让门只开一次？'];
  const options=[['跟塔共用电源','接独立稳压电源'],['暂停指路，亮琥珀灯','让钟走慢点'],['刚过停发线就重开','等越过上方恢复线']];
  const pick=i=>{
    if(i!==[1,0,1][n])return powerBoard(n,wrong[n]);
    if(n<2)return powerBoard(n+1);
    recordBank('power','R2','开泵、欠压，再缓慢恢复','低于停发线禁发，越过恢复线再解除','独立稳压、欠压检测和恢复迟滞均接通');
    talk([['captain','泵开了，灯还亮着。再看这两条线。掉到下面才关，回到上面才开，门就不会来回乱动了。','gap'],
      ['lu','她看得见咱们在等了。走，去西边台阶上面，把钟声里的尖啸找出来。']],()=>bankFinish('辛岚学会标出回路　·　地图按 R'))
  };
  workbench('守一盏小灯','独立电源廊　/　'+(n+1)+' · 3',splitBench(powerPlot(n),'辛岚的接线簿',steps[n],['这盏灯和塔上的红绿灯分开接。','看青线，别让半段钟声趁缺电时溜过去。','两道线隔出一点余地。电压在中间晃时，让门保持原样。'][n]),
    msg||prompts[n],options[n].map((v,i)=>['power'+i,v,()=>pick(i)]))
}
const filters=[
  {name:'全放进来',bell:100,noise:93},{name:'只挡尖音',bell:92,noise:13},{name:'紧紧关住',bell:43,noise:3}
];
function bandPlot(i,prev){
  const signal=t=>-72*Math.sin(t*6*Math.PI);
  const heard=j=>t=>signal(t)*filters[j].bell/100- .36*filters[j].noise*Math.sin(t*24*Math.PI);
  return sheet(630,300,plotText(30,33,'青 · 原声　 金 · 滤后　 虚线 · 上次','small','start')+
    '<path d="M25 148H605" stroke="#9cd5c759"/>'+curve(30,148,570,signal,'#6dffe0')+
    (prev==null?'':curve(30,148,570,heard(prev),'#d3dce5',true))+curve(30,148,570,heard(i),'#ffb95a')+
    plotText(314,278,'同一毫秒　·　三次起伏是船钟','lit'),'船钟和滤波后波形')
}
function bandBoard(i=0,prev=null,msg=''){
  const f=filters[i],bad=f.noise>20?'尖刺还太高。把门再关小一点。':f.bell<80?'尖刺没了，钟声也弱了一半。松一档。':'';
  const pick=j=>{sound.play('nav');bandBoard(j,i)};
  const check=()=>{
    if(bad)return bandBoard(i,prev,bad);
    recordBank('band','R1','3 kHz 船钟叠加 12 kHz 尖音','钟声至少留 80%，尖音最多留 20%','钟声 92% · 尖音 13%',{pass:f.bell,stop:f.noise});
    talk([['pilot','刚才有一下，我都快听不见自己了。现在好多了，绳子还在响，可钟声清清楚楚。'],
      ['lu','记下这两条线。过木桥，到对面试试最轻的那一声。']],()=>bankFinish('陆汐学会叠看波形　·　地图按 R'))
  };
  workbench('留下船钟','低通滤波　/　带内与带外',splitBench(bandPlot(i,prev),'陆汐的两根探针','原声占多少？',
    '船钟　3 kHz　<b class="lit">'+f.bell+'%</b><hr>尖音　12 kHz　<b class="hot">'+f.noise+'%</b><hr>留下至少 80% 的船钟，让尖音最多剩 20%。'),
    msg||'换一档看金线。既要去掉小尖刺，也得保住三道大波。',[...filters.map((v,j)=>['filter'+j,v.name,()=>pick(j),i===j]),['keepBand','记录两条曲线',check]],i)
}
const windows=[2,4,6];
function settling(j,w){
  const c=corners[j],us=windows[w],power=[7.9,8.8,9.7][w];
  return {corner:c.label,needs:c.settle,wait:c.ready,us,power,ok:us>=c.settle&&power<=9}
}
function settleBoard(j=0,w=0,seen=[],msg=''){
  const c=corners[j],m=settling(j,w),read=m.us>=m.needs;
  const measure=()=>{
    if(m.power>9)return settleBoard(j,w,seen,'已经听清了，可是超过 9 mW。缩短一档试试。');
    if(!read)return settleBoard(j,w,seen,'末尾的数字还在跳。把窗口加长一点。');
    const passed=[...new Set([...seen,j])],next=corners.findIndex((_,k)=>!passed.includes(k));
    if(next>=0)return settleBoard(next,w,passed,'这组通过了。已换好下一种天气，用同一档再试。');
    recordBank('settle','R1 · R4','快、慢和普通工艺各试一次','末位稳定且不超过 9 mW','最慢 3.65 µs · 取样 4 µs · 8.8 mW',{runs:corners.map((_,k)=>settling(k,w))});
    talk([['captain','两格在晴天够了，热起来就差一点。留四格，三天的记录都没再跳。'],
      ['lu','记好了。再去上院看看，刚通电时还得等多久。']],()=>bankFinish())
  };
  const graph=sheet(630,300,plotText(35,38,c.desc,'small','start')+
    '<path d="M28 104H605" stroke="#6ae4de" stroke-dasharray="7 7"/>'+
    curve(33,89,558,x=>145*Math.exp(-x*6*2.3/c.settle),'#8cfce1')+
    `<path d="M${33+93*m.us} 53V240" stroke="#ffce7d" stroke-width="4"/>`+
    plotText(35,81,'进入虚线以上才稳','lit','start')+plotText(302,272,'金线 · 关门读数　'+m.us+' µs','hot'),'充电曲线和读取时刻');
  const body=splitBench(graph,'同一档要过三关','末位　'+(read?'1010 · 1010':'1010 · 1011'),
    '至少等　'+c.settle+' µs<hr>用电　'+m.power+' / 9 mW<hr>换档后，三种天气都要重新测。')+
    ribbon(corners.map(v=>v.label),i=>seen.includes(i),j);
  workbench('等水杯接满','采样窗口　/　工艺、电压、温度',body,msg||'末位不能跳，用电不能超。选一档，再按「测这一组」。',
    [...windows.map((v,i)=>['window'+i,v+' µs',()=>settleBoard(j,i,w===i?seen:[]),w===i]),['weather','换天气',()=>settleBoard((j+1)%3,w,seen)],['measure','测这一组',measure]],4)
}
const offsets=[-2,1,3,-1,0];
function matchBoard(j=0,k=0,wait=1,phase=0,seen=1,msg=''){
  const c=corners[j],off=offsets[k],ready=wait>=c.ready;
  const x=315+off*14+(ready?0:30*(c.ready-wait));
  const graph=sheet(630,300,plotText(315,36,c.desc+'　·　第 '+wait+' 拍','small')+
    '<path d="M122 211A188 151 0 0 1 498 211" fill="none" stroke="#ae8648" stroke-width="9"/>'+
    Array.from({length:21},(_,i)=>`<path d="M315 63v${i%5?12:21}" stroke="#d9c9a3" stroke-width="3" transform="rotate(${(i-10)*7} 315 244)"/>`).join('')+
    `<path d="M310 233L${x} 93L320 233Z" fill="${ready?'#8ef6d8':'#ffba62'}"/><circle cx="315" cy="230" r="13" fill="#edbc72"/>`+
    plotText(315,278,ready?'量尺已稳　·　仍差 '+off+' mV':'量尺还在晃　·　别急着读数',ready?'lit':'hot'),'基准恢复和比较器偏差');
  const answer=i=>{
    const warn=m=>matchBoard(j,k,wait,phase,seen,m);
    if(i!==phase)return warn(phase?'同一天，换只表就变了。再看看表号。':'同一只表，换个天气，等的拍数变了。');
    if(!phase){
      if(j!==2||!ready)return warn('切到热浪，再多等几拍，直等到指针停稳。');
      return matchBoard(j,0,4,1,1)
    }
    if(seen===1)return warn('先换一只表，看看稳定后偏了多少。');
    recordBank('match','R2 · R5','更换天气，再在同一温度换表','分开记录启动延迟和每只表自己的偏差','最慢等 4 拍 · 五只表偏差 −2 至 +3 mV',{ready:corners.map(v=>v.ready),offsets});
    talk([['captain','等上四拍，热天也稳了。可这只偏左的表，等到明天也还是偏左。'],
      ['lu','给它们各记一笔。以后换表要查偏差，停过电要等指针。两件事不能拿一张单子糊弄过去。'],
      ['qi',twins().done.bench?'我把四张值班记录也送到了。去西边签收台，把两张图叠起来看。':'收到静湾的图了。来东边的渡门吧，带上你们的指针，我给你们看我的铜牌。']],()=>bankFinish())
  };
  const changes=phase?[['swapMeter','换一只表',()=>matchBoard(j,(k+1)%5,4,1,seen|1<<((k+1)%5))]]:
    [['climate','换天气',()=>matchBoard((j+1)%3,0,1,0,seen|1<<((j+1)%3))],['tick','再等一拍',()=>matchBoard(j,k,Math.min(5,wait+1),0,seen)]];
  const body=splitBench(graph,phase?'同一天 · 换表':'同一只表 · 换天气',phase?'第 '+(k+1)+' 只表':'当前天气 · '+c.label,
    phase?'第一只表　−2 mV<hr>这只表　'+off+' mV<hr>等了四拍，量尺早已稳住。':'热浪那天等得最久。<hr>这一次，要到第 '+c.ready+' 拍才稳。<hr>先换到热浪，等到指针停稳。');
  workbench('等到指针不再晃','听针台　/　'+(phase+1)+' · 2',body,msg||(phase?'量尺都稳了，换只表读数却变了。原因是什么？':'同一只表，天一热就得多等几拍。原因是什么？'),
    [...changes,['delay','量尺启动慢',()=>answer(0)],['bias','每只表各有偏差',()=>answer(1)]])
}
