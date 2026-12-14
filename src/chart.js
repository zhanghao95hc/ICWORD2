"use strict";
function zone(){
  const x=HD.X(s.x),z=HD.Z(s.y);
  switch(s.map){
    case 'quay':return z< -14?'望潮台':z<=-8?'喷泉高街':z>5?'归航码头':x< -8.8?'西市小巷':x>8.8?'东堤小巷':z< -3?'钟楼阶道':'潮钟广场';
    case 'vault':return z>3.38?'下层检修道':'主泵室';
    case 'pass':return z< -10.99?'听泉台':z<=-6?'瀑布高桥':z< -2?'林间石阶':Math.abs(x)<5?'临水木桥':x<0?'西岸':'东岸';
    case 'lab':return z>4?'抄本回廊':'校准大厅';
    case 'spire':return z<=-11?'星图祭坛':z<=-4?'镜面中庭':z<0?'引星石阶':'升降台';
    default:return z>3?'门厅':s.map==='clock'?'修表间':'报关室';
  }
}
function discovery(id){
  if(id==='memo')return talk([['lu',s.map==='clock'?'阿刻的发条上有一圈小刻痕。小葵每修好一只怀表，就往上添一笔。':'最后一行的墨还没干。归潮号，出港八人，另带给守塔人的手织围巾一条。']]);
  const tag=id==='sheet'?s.map:id;
  const pair=id==='sheet'&&s.finds.includes(tag==='clock'?'customs':'clock');
  const clues={
    clock:'一张裁成两半的走线图。下方写着「别让泵的回流经过这里」。纸角盖着旧海关的蓝印。',
    customs:'报关单的背面画着一段电缆，断口处有一行小字「白昼钟表铺代修」。',
    overlook:'从高处才能看明白。西堤的泵房和塔顶的信标，沿同一排电杆接回港口。这里还留了一瓶补给。',
    drain:'刻度尺上缠了一根红线。昨晚水涨到了这里，刚好没过小葵的膝盖。箱子里还有一瓶修复液。',
    archive:'第一版手稿的页边写着「多看一眼错误的波形」。祁砚的字。书页里夹着六粒晶砂。'
  };
  const lines=[['lu',clues[tag]]];
  if(pair)lines.push(['lu','把两半对齐……原来这是一张改线图！泵的回流和信标的参考地分开走。图筒里还有给检修员的补给。']);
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
  let terrain='';
  for(const {l,n,r,b,h,end} of tiles){
    terrain+=rect(l,n,r,b,h!==end?'#8c7760':h>=3?'#cdac76':h>0?'#a18a63':h===0?'#567679':'#3d565f','#f3d698');
    if(h!==end)for(let i=1;i<8;i++)terrain+=rect(l,n+(b-n)*i/8,r,n+(b-n)*i/8+.081,'#f3dda9');
  }
  for(const b of blocks)terrain+=rect(...b,'#213c44','#334745');
  if(s.map==='quay')for(const l of [-8.85,2.32])terrain+=rect(l,-7.91,l+6.56,-3,'#543d39','#916956');
  const mark=p=>[x(HD.X(p.x)),y(HD.Z(p.y))].join(' ');
  const player=mark(s);
  const marks=list.map((p,i)=>`<g data-pin="${i}" transform="translate(${mark(p)})"><circle r="15" fill="${p.main?'#67431f':'#173543'}" stroke="${p.main?'#fff1b9':'#ffe1a0'}" stroke-width="2"/><text y="6" text-anchor="middle" font-size="18" fill="white">${i+1}</text></g>`).join('');
  const body=`<div class="mapGrid"><div><svg id="plan" viewBox="0 0 700 540">
    <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" fill="none" stroke="#ffeec021"/></pattern></defs>
    <rect width="700" height="540" fill="url(#grid)"/>${terrain}
    <g fill="#e9ce96" transform="translate(44 52)"><path d="M0 -17L9 13 0 6 -9 13z"/><text y="-24" text-anchor="middle" font-size="16">北</text></g>
    <polyline id="walkline" fill="none" stroke="#ffdf84" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>
    ${marks}<g pointer-events="none" transform="translate(${player})"><circle fill="#0b3039" r="10"/><path d="M0 -9L8 0 0 9 -8 0Z" fill="#5ffbdf" stroke="white" stroke-width="2"/></g>
    </svg><footer><b>◆ 陆汐</b>　　浅金为高地　　横纹为阶梯</footer></div><nav>
    ${list.map((p,i)=>btn('goto'+i,'<i>'+(i+1)+'</i>'+p.label+(p.main?'　'+icon('star'):''))).join('')}
    ${btn('back','返回　Esc')}</nav></div>`;
  const commands={back:()=>toMap()};
  list.forEach((p,i)=>commands['goto'+i]=()=>{toMap();journeyTo(p)});
  show('chart',frame(names[s.map]+'　·　'+zone(),body,'atlas'),commands,()=>toMap());
  $('plan').onclick=e=>{
    const pin=e.target.closest('[data-pin]');
    if(pin){activate('goto'+pin.dataset.pin);return}
    const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('plan').getScreenCTM().inverse());
    toMap();journeyTo(HD.screen((pt.x-350)/scale+(left+right)/2,(pt.y-269)/scale+(top+base)/2));
  };
  const lines=list.map(p=>[player,...HD.route(s.map,s,p).map(mark)].join(' '));
  const refresh=()=>$('walkline')?.setAttribute('points',lines[selection]||'');
  new MutationObserver(refresh).observe(document.querySelector('.atlas nav'),{attributes:true,subtree:true,attributeFilter:['class']});refresh();
}
