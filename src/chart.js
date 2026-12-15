"use strict";
function zone(){
  const x=HD.X(s.x),z=HD.Z(s.y);
  switch(s.map){
    case 'bay':return z>5?'潮口 · 供电廊':z< -5?'上院 · 听针台':Math.abs(x)<2?'隔离沟':x<0?'西院 · 滤波亭':'东院 · 采样亭';
    case 'lane':return z>5?'下街 · 收牌口':z> -4?'中街 · 等回音':'上街 · 联试所';
    case 'hall':return z>1.4?'签押廊':x< -2?'侧窗照明台':x>2?'验收桌':'五列合同架';
    case 'model':return z<1?'上层 · 快钟':z<8?'中层 · 慢钟':'下层 · 双岸';
    case 'quay':return z< -14?'望潮台':z<=-8?'差分井高街':z>5?'归航码头':x< -8.8?'西市小巷':x>8.8?'东堤小巷':z< -3?'钟楼阶道':'潮钟广场';
    case 'vault':return z>3.38?'下层检修道':'双母线泵室';
    case 'pass':return x>=15.6?'东岸塔梯':x>=12?'采样吊桥':z< -10.99?'听泉台':z<=-6?'瀑布高桥':z< -2?'时钟树石阶':Math.abs(x)<5?'临水木桥':x<0?'西岸':'东岸';
    case 'lab':return z>4?'采样回廊':'校准大厅';
    case 'spire':return z<=-11?'八窗驱动台':z<=-4?'镜面中庭':z<0?'引星石阶':'升降台';
    default:return z>3?'门厅':s.map==='clock'?'分频摆轮':'帧号柜';
  }
}
function discovery(id){
  if(id==='memo')return fieldInstrument();
  const tag=id==='sheet'?s.map:id;
  const pair=id==='sheet'&&s.finds.includes(tag==='clock'?'customs':'clock');
  const clues={
    clock:'一张裁成两半的走线图。下方写着「别让泵的回流经过这里」。纸角盖着旧海关的蓝印。',
    customs:'报关单的背面画着一段电缆，断口处有一行小字「白昼钟表铺代修」。',
    overlook:'从高处才能看明白。西堤的泵房和塔顶的信标，沿同一排电杆接回港口。这里还留了一瓶补给。',
    drain:'刻度尺上缠了一根红线。昨晚水涨到了这里，没过小葵的膝盖。水尺的时标停在了 23:00。箱子里还有一瓶修复液。',
    archive:'第一版手稿的页边写着「独立点灯，合格。合泵点灯，待补测」。祁砚的字。书页里夹着六粒晶砂。'
  };
  const lines=[['lu',clues[tag]]];
  if(pair)lines.push(['lu','把两半对齐……原来这是一张改线图！给泵单留一条回去的路，电流就不用再挤过信标脚下那段线了。图筒里还有给检修员的补给。']);
  talk(lines,()=>{
    if(s.finds.includes(tag))return toMap();
    s.finds.push(tag);
    if(pair){s.coins+=18;s.tonic++}
    else if(tag==='archive')s.coins+=6;
    else if(id!=='sheet')s.tonic++;
    update(s.stage,pair?'旧图纸修复　·　晶砂 +18　修复液 +1':id==='sheet'?'旧图纸 1 / 2　·　前往'+(tag==='clock'?'旧海关':'白昼钟表铺'):tag==='archive'?'晶砂 +6':'修复液 +1');
  });
}
function drawTrail(){
  let u=s;
  for(const v of target.via){
    const steps=Math.ceil(Math.hypot(u.x-v.x,(u.y-v.y)*90/49)/47);
    for(let j=1;j<=steps;j++){
      const p=stage3D.project(u.x+(v.x-u.x)*j/steps,u.y+(v.y-u.y)*j/steps,.065);
      if(p.y<125||p.y>840)continue;
      ellipse(p.x,p.y,4,2.9,'#ffedb9');glow(p.x,p.y,14,'#ffc34d',.71);
    }
    u=v;
  }
}
function chart(){
  const list=sites.slice().sort((a,b)=>Number(b.main)-Number(a.main));
  const {tiles,blocks}=maps[s.map];
  const left=Math.min(...tiles.map(t=>t.l)),right=Math.max(...tiles.map(t=>t.r));
  const top=Math.min(...tiles.map(t=>t.n)),base=Math.max(...tiles.map(t=>t.b));
  const scale=Math.min(615/(right-left),493/(base-top));
  const x=v=>350+(v-(left+right)/2)*scale,y=v=>269+(v-(top+base)/2)*scale;
  const rect=(l,n,r,b,fill,edge='none')=>`<rect x="${x(l)}" y="${y(n)}" width="${(r-l)*scale}" height="${(b-n)*scale}" fill="${fill}" stroke="${edge}" stroke-width="1.7"/>`;
  const contours=[['low','#527880','#384f5d'],['quay','#688f86','#496869'],['rise','#c4aa76','#92754b'],['peak','#e6c98a','#b3915d'],['house','#a25e44','#492f2d']];
  const gradients=contours.map(([id,top,base])=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${base}"/></linearGradient>`).join('');
  let terrain='';
  for(const {l,n,r,b,h,end} of tiles){
    terrain+=rect(l,n,r,b,h!==end?'#8c7760':h>=3?'url(#peak)':h>0?'url(#rise)':h===0?'url(#quay)':'url(#low)','#f3d698');
    if(h!==end)for(let i=1;i<8;i++)terrain+=rect(l,n+(b-n)*i/8,r,n+(b-n)*i/8+.081,'#f3dda9');
  }
  for(const b of blocks)terrain+=rect(...b,'url(#roof)','#1a3136');
  if(s.map==='quay')for(const l of [-8.85,2.32])terrain+=rect(l,-7.91,l+6.56,-3,'url(#house)','#c7986e');
  const mark=p=>[x(HD.X(p.x)),y(HD.Z(p.y))].join(' ');
  const player=mark(s);
  const marks=list.map((p,i)=>`<g data-pin="${i}" transform="translate(${mark(p)})"><circle r="15" fill="${p.main?'#67431f':'#173543'}" stroke="${p.main?'#fff1b9':'#ffe1a0'}" stroke-width="2"/><text y="6" text-anchor="middle" font-size="18" fill="white">${i+1}</text></g>`).join('');
  const body=`<div class="mapGrid"><div><svg id="plan" viewBox="0 0 700 540">
    <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" fill="none" stroke="#ffeec021"/></pattern>${gradients}
      <pattern id="roof" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#1a3340"/><path d="M0 7L7 0" stroke="#38555a"/></pattern>
      <pattern id="swell" width="72" height="45" patternUnits="userSpaceOnUse">
        <path d="M3 8q4 4 8 0q4 4 8 0q4 4 8 0M44 31q4 4 8 0q4 4 8 0" fill="none" stroke="#89eee02e"/>
      </pattern>
    </defs>
    <rect width="700" height="540" fill="url(#swell)"/>
    <rect width="700" height="540" fill="url(#grid)"/><g class="landmass">${terrain}</g>
    <g pointer-events="none" color="#f8d599" transform="translate(54 61) scale(.87)">${compass}<text y="-47" text-anchor="middle" font-size="17" fill="#ffe9af">北</text></g>
    <polyline id="walkline" fill="none" stroke="#ffdf84" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>
    ${marks}<g pointer-events="none" transform="translate(${player})"><circle fill="#0b3039" r="10"/><path d="M0 -9L8 0 0 9 -8 0Z" fill="#5ffbdf" stroke="white" stroke-width="2"/></g>
    </svg><footer><b>◆ ${specialists[s.leader||'lu'].name}</b>　　浅金为高地　横纹为阶梯<button class="circuitTab" data-id="netlist" tabindex="-1">${s.receiver?'二号卷宗':'电气图'}　G</button></footer></div><nav>
    ${list.map((p,i)=>btn('goto'+i,'<i>'+(i+1)+'</i>'+p.label+(p.main?'　'+icon('star'):''))).join('')}
    ${btn('back','返回　Esc')}</nav></div>`;
  const commands={back:()=>toMap(),netlist:()=>netlist(chart)};
  list.forEach((p,i)=>commands['goto'+i]=()=>{toMap();journeyTo(p)});
  show('chart',frame(names[s.map]+'　·　'+zone(),body,'atlas'),commands,()=>toMap());
  $('plan').onclick=e=>{
    const pin=e.target.closest('[data-pin]');
    if(pin){activate('goto'+pin.dataset.pin);return}
    const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('plan').getScreenCTM().inverse());
    toMap();journeyTo(HD.screen((pt.x-350)/scale+(left+right)/2,(pt.y-269)/scale+(top+base)/2));
  };
  const lines=list.map(p=>[player,...HD.route(s.map,s,p).map(mark)].join(' '));
  const pins=ui.querySelectorAll('[data-pin]'),route=$('walkline');
  const refresh=()=>{
    route.setAttribute('points',lines[selection]||'');
    pins.forEach((pin,i)=>pin.classList.toggle('destination',i===selection))
  };
  new MutationObserver(refresh).observe(document.querySelector('.atlas nav'),{attributes:true,subtree:true,attributeFilter:['class']});refresh();
}
