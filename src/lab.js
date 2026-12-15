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
  const reason=['三千赫兹被读成一千赫兹。请提高采样率。','刚好两倍时，这组采样点全落在零点。再快一些。','','信号清晰，但功耗超出电池预算。降低一档。'][i];
  const check=()=>{
    if(i!==2){sound.play('error');sample(i,reason);select(4,true);return}
    sound.play('save');talk([['lu','每秒八千次，九毫瓦。三短一长，终于能听清了。'],['qi','还差一步。芯片台上存着最弱一次船钟的幅度，0.68 伏。用四位逐次逼近，找出不会漏掉它的最高亮灯阈值。']],()=>update(4,'采样时钟已锁定 · 8 kS/s'));
  };
  const choose=Object.fromEntries(rates.map((_,j)=>['rate'+j,()=>{sample(j);listen([1000,0,3000,3000][j])}]));
  show('experiment',frame('示波器　·　消除混叠',`<div class="experiment">
  <div class="legend"><span>输入　3 kHz 正弦波</span><b>● 采样点　┄ 理想重建</b><span>时窗　1 ms</span></div>
  ${wave(rate)}
  <p>采样率应高于最高频率的两倍，同时功耗不超过 <b>9 mW</b>。当前功耗　<b class="${watts>9?'red':''}">${watts} mW</b></p>
  <div class="row">${rates.map((r,j)=>btn('rate'+j,r+' kS/s',i===j?'chosen':'')).join('')}</div>
  <div class="feedback ${msg?'red':''}">${msg||'三短一长　·　切档试听　·　'+['1 kHz 退潮','本题初相下取样全为零','3 kHz 归航','3 kHz 归航'][i]}</div>
  <div class="row">${btn('write','写入时钟')}${btn('back','离开仪器')}</div></div>`,'bench'),
  {...choose,write:check,back:()=>toMap()},()=>toMap(),i);
}
function sar(bit=0,code=0,history=[],msg=''){
  const goal=.68,dac=n=>n/16,trial=code+(8>>bit),volts=dac(trial),keep=volts<=goal;
  function test(yes){
    if(yes!==keep){sound.play('error');sar(bit,code,history,keep?'试探电压没有超过输入，这一位可以保留。':'试探电压已超过输入，这一位应清零。');return}
    const result=yes?trial:code;
    sound.play('tick');
    if(bit===3){
      talk([['lu','结果是 1010，阈值 0.625 伏。再多一格就是 0.6875 伏，会漏掉这艘船。'],
        ['qi','工坊已暂存阈值寄存器的值。送往塔顶的栈桥断了电，得先接东岸初相，再接西桥中相，最后去北台接末相。'],
        ['lu','这是送电顺序。等三路都通了，要让三只钟跟着同一个源走。去东梯！']],()=>update(5,'陆汐领悟「双沿采样」 · 两击后留下标定'));return;
    }
    sar(bit+1,result,[...history,yes?'1':'0']);
  }
  const meter=(value,title)=>`<div class="meter"><span>${title}</span><div><i style="width:${value*100}%"></i><em style="left:68%"></em></div><b>${value.toFixed(4)} V</b></div>`;
  show('experiment',frame('芯片台　·　四位逐次逼近',`<div class="experiment">
    <div class="bits">${[8,4,2,1].map((n,i)=>`<div class="${i===bit?'trial':''}"><small>${n} / 16 V</small>${history[i]??(i===bit?'1':'·')}</div>`).join('')}</div>
    ${meter(goal,'输入电压')}${meter(volts,'试探电压')}
    <p>从最高位开始，依次试着把每一位置为 1。试探电压<b>不超过</b>输入就保留这一位，超过就清零。</p>
    <div class="feedback ${msg?'red':''}">${msg||'第 '+(bit+1)+' / 4 位　·　当前试探值 '+trial+' / 16 V'}</div>
    <div class="row">${btn('keep','保留 1')}${btn('drop','清零 0')}${btn('back','离开仪器')}</div></div>`,'bench'),
    {keep:()=>test(true),drop:()=>test(false),back:()=>toMap()},()=>toMap());
}
