"use strict";
// Small idealized discrete-time demonstrations. No external instrumentation or simulator is required.
function wave(rate){
  const x=t=>t*800+20,y=v=>144-99*v,signal=t=>Math.sin(6*Math.PI*t);
  const path=f=>Array.from({length:401},(_,i)=>(i?'L':'M')+x(i/400).toFixed(1)+' '+y(f(i/400)).toFixed(2)).join(' ');
  const fold=3-Math.round(3/rate)*rate;
  const reconstruction=t=>rate===6?0:Math.sin(2*Math.PI*fold*t);
  const dots=Array.from({length:rate+1},(_,i)=>`<path d="M${x(i/rate)} 144V${y(signal(i/rate))}" stroke="#ffd585" opacity=".55"/><circle cx="${x(i/rate)}" cy="${y(signal(i/rate))}" r="6" fill="#ffe2a0" stroke="#0a2730" stroke-width="2"/>`).join('');
  return `<svg class="scope" viewBox="0 0 840 290" role="img" aria-label="原始波形、采样点和理想重建波形">
  <defs><pattern id="grid" width="40" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H40" fill="none" stroke="#5fa5a9" opacity=".31"/></pattern></defs>
  <rect x="0" y="0" width="840" height="290" fill="url(#grid)"/>
  <path d="M0 144H840" stroke="#91c2be" opacity=".6"/>
  <path d="${path(signal)}" stroke="#51f3e1" stroke-width="4" fill="none"/>
  <path d="${path(reconstruction)}" stroke="#ffcc7a" stroke-dasharray="10 7" stroke-width="3" fill="none"/>${dots}</svg>`;
}
function sample(i=0,msg=''){
  const rates=[4,6,8,12],rate=rates[i],watts=[5,7,9,13][i];
  const reason=['记得太慢，高音听成了低音。换快一档，看看金色虚线。','这次每个点都落在中线上，什么也听不见。再快一档。','','音调对了，可用电超过 9 mW。退一档再试。'][i];
  const check=()=>{
    if(i!==2){sound.play('error');sample(i,reason);select(4,true);return}
    sound.play('save');talk([['lu','两条线重合了！每秒记八千次，刚好九毫瓦。听，是进港的高音！'],['qi','过礁时，她得腾出一只手扶舵。那一下敲得特别轻。'],['qi','我把那一声留在中间的芯片台了。咱们把亮灯的门槛往上调，挡住杂音，又得让那一声过得去。','threshold']],()=>update(4,'采样时钟已锁定 · 8 kS/s'));
  };
  const choose=Object.fromEntries(rates.map((_,j)=>['rate'+j,()=>{sample(j);listen([1000,0,3000,3000][j])}]));
  show('experiment',frame('示波器　·　消除混叠',`<div class="experiment">
  <div class="legend"><span>青线　原声 3 kHz</span><b>● 记录的点　┄ 塔里听到的声音</b><span>时窗　1 ms</span></div>
  ${wave(rate)}
  <p>换档让金色虚线跟上青线，功耗不能超过 <b>9 mW</b>。当前功耗　<b class="${watts>9?'red':''}">${watts} mW</b></p>
  <div class="row">${rates.map((r,j)=>btn('rate'+j,r+' kS/s',i===j?'chosen':'')).join('')}</div>
  <div class="feedback ${msg?'red':''}">${msg||'塔里听到　·　'+['低音 1 kHz，船会掉头','一片安静，所有点都落在中线上','高音 3 kHz，可以进港','高音 3 kHz，但太耗电了'][i]}</div>
  <div class="row">${btn('write','写入时钟')}${btn('back','离开仪器')}</div></div>`,'bench'),
  {...choose,write:check,back:()=>toMap()},()=>toMap(),i);
}
function sar(bit=0,code=0,history=[],msg=''){
  const goal=.68,dac=n=>n/16,trial=code+(8>>bit),volts=dac(trial),keep=volts<=goal;
  function test(yes){
    if(yes!==keep){sound.play('error');sar(bit,code,history,keep?'没越过白线，轻轻敲也听得见。选「保留 1」。':'越过白线，会漏掉那声轻响。选「清零 0」。');return}
    const result=yes?trial:code;
    sound.play('tick');
    if(bit===3){
      talk([['lu','留、退、留、退。记下来就是 1010。再往上挪一格，就听不见她扶舵时敲的那一声了。'],
        ['qi','我存好了。可通往塔顶的桥还吊着。得先给桥上的三座晶柱送电。'],
        ['lu','东岸、西桥、北台，照这个顺序点亮，三只钟对准了，桥就会放下。走，去右边上梯子！']],()=>update(5,'陆汐领悟「双沿采样」 · 两击后留下标定'));return;
    }
    sar(bit+1,result,[...history,yes?'1':'0']);
  }
  const meter=(value,title)=>`<div class="meter"><span>${title}</span><div><i style="width:${value*100}%"></i><em style="left:68%"></em></div><b>${value.toFixed(4)} V</b></div>`;
  show('experiment',frame('芯片台　·　四位逐次逼近',`<div class="experiment">
    <div class="bits">${[8,4,2,1].map((n,i)=>`<div class="${i===bit?'trial':''}"><small>${n} / 16 V</small>${history[i]??(i===bit?'1':'·')}</div>`).join('')}</div>
    ${meter(goal,'最轻钟声')}${meter(volts,'亮灯门槛')}
    <p>看下面这条。门槛<b>没超过白线</b>就选「保留 1」，超过了就选「清零 0」退回来。</p>
    <div class="feedback ${msg?'red':''}">${msg||'第 '+(bit+1)+' / 4 位　·　当前试探值 '+trial+' / 16 V'}</div>
    <div class="row">${btn('keep','保留 1')}${btn('drop','清零 0')}${btn('back','离开仪器')}</div></div>`,'bench'),
    {keep:()=>test(true),drop:()=>test(false),back:()=>toMap()},()=>toMap());
}
