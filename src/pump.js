"use strict";
// The emergency circuit lives within stage 2 so old chapter checkpoints still identify the same story events.
function pumpGoal(){
  const titles=['消失的半拍','撑过两毫秒','闸下的逆流','最后一格电'];
  const target=['logbook','bank','ray','bus'][s.pump];
  const text=['检查左侧事故记录仪','在右侧电容柜抑制电压跌落','驱散闸门前的逆流鳐','在中央配电台分配备用电力'][s.pump];
  if(s.map!=='vault')return {title:titles[s.pump],tip:'调查西侧的潮音泵站',objective:'循着电缆，到港口西侧泵站查明降频原因',obj:'vault'};
  return {title:titles[s.pump],tip:text,objective:text,obj:target};
}
function pumpItems(add){
  add('quay','潮汐港',-9.14,7.68,'back');
  add('logbook','事故记录仪',-4.87,-1.14,'wave','',156);
  add('bank','电容柜',4.87,-1.14,'chip','',156);
  if(s.pump===2)add('ray','逆流鳐',.07,-.5,'burst','ray');
  else add('bus','配电台',0,-1.67,s.pump>=4?'check':'pulse','',160);
  if(!s.finds.includes('drain'))add('drain','水位记录',0,7.81,'book','',81);
  if(s.pump>=4)add('lab','工坊检修梯',9.14,7.68,'way');
}
function pumpStep(n,notice){
  s.pump=n;update(s.stage,notice);
}
function inspectLog(){
  if(s.pump>0)return talk([['lu','启动电流 4 毫安，持续 2 毫秒。超过 50 毫伏的压降会触发降频。']]);
  talk([
    ['lu','昨夜十一点，取水泵启动。两毫秒以后，灯塔切进了低功耗模式。原来是它自己降的频。'],
    ['captain','昨晚西堤进了水。泵一停，孩子们就得睡在齐膝深的水里。是我让他们开泵的。'],
    ['lu','我签字时只测了平稳供电。真到水涨起来，水泵和灯塔得挤在同一根电缆上。这个工况我漏了。'],
    ['captain','如果再来一次，我还是会拉下手柄。'],
    ['lu','那就让你能放心拉。给灯塔补一组储能电容，把启动那两毫秒撑过去。']
  ],()=>pumpStep(1,'记录已抄入手记 · 去东侧电容柜'));
}
function bank(index=1,error=''){
  const values=[47,100,220,470],cap=values[index],mv=8000/cap;
  const graph=`<svg viewBox="0 0 840 182" class="droop" aria-label="两毫秒内的电源跌落">
  <path stroke="#52717b" stroke-width="1" fill="none" d="M42 18V155H805M42 29H805M42 77H805M42 103H805M42 129H805M231 18V155M420 18V155M609 18V155"/>
  <path stroke="#ff996e" stroke-dasharray="6 6" d="M42 64H805"/>
  <path stroke="#5de8d7" stroke-width="4" fill="none" d="M42 29H231L609 ${29+mv*.7} Q640 29 735 29H805"/>
  <g fill="#d7ebe5" font-size="14"><text x="224" y="174">0</text><text x="598" y="174">2 ms</text><text x="53" y="55" fill="#ffa68d">跌落上限 50 mV</text></g></svg>`;
  const write=()=>{
    if(mv>50||cap>250){
      sound.play('error');bank(index,mv>50?'压降过大。换大一档电容，减缓电压下降。':'容量超出空间限制。选择装得下的规格。');select(4,true);return
    }
    sound.play('save');
    talk([['lu','最低点只掉了 36.4 毫伏。拉下手柄吧！'],['captain','泵转起来了。可是……那道紫光在往闸里钻！'],['lu','逆流鳐！供电压降和纹波混叠缠在了一起。它每次反击都会换一种故障，留意左上角。']],()=>pumpStep(2,'稳定供电 · 迎战逆流鳐'));
  };
  const choices=values.map((v,i)=>btn('cap'+i,v+' µF',i===index?'chosen':'')).join('');
  show('experiment',frame('潮音泵站　·　储能电容',`<div class="experiment">
    <div class="legend"><span>启动电流　4 mA</span><span>维持时间　2 ms</span><b>容量上限　250 µF</b></div>
    ${graph}<p>恒流放电时，压降 ΔV = I × Δt / C。选择装得下的电容，让压降不超过 <b>50 mV</b>。<br>预计跌落　<b class="${mv>50?'red':''}">${mv.toFixed(1)} mV</b></p>
    <div class="row">${choices}</div><div class="feedback ${error?'red':''}">${error||'切换电容，比较青色曲线的最低点与橙色虚线。'}</div>
    <div class="row">${btn('install','接入泵站')}${btn('back','稍后再试')}</div></div>`,'bench'),
    {...Object.fromEntries(values.map((v,i)=>['cap'+i,()=>bank(i)])),install:write,back:()=>toMap()},()=>toMap(),index);
}
function distribute(){
  if(s.pump<3)return toast('先检查供电，再清理闸下的干扰');
  if(s.pump>=4)return toast(s.reserve==='shore'?'备用电力已送到西堤':'备用电力已送到信标');
  const pick=choice=>{
    s.reserve=choice;
    talk(choice==='shore'?[['captain','西堤的灯亮起来了。这下船上的孩子们也知道，家里一切都好。'],['lu','岸上的稳压器还能在紧急时帮我们撑一下。去东边的检修梯，祁砚在工坊等我们。']]:
      [['captain','听！她敲了三短一长。这回我终于能回敲了。'],['lu','把这道脉冲存进探针里。我们从东边的检修梯上工坊。']],()=>pumpStep(4,choice==='shore'?'西堤稳压 · 每战抵消一次致命伤害':'信标蓄能 · 初始增幅 +1'));
  };
  show('choice',frame('最后一格电',`<p>主电源已恢复。备用电池还够点亮一条支线，陆汐把手悬在拨杆上。</p>`+
    btn('shore','点亮西堤　·　每战抵消一次致命伤害','wide')+btn('signal','接通信标　·　每战初始增幅 +1','wide')+btn('wait','稍后决定','wide')),
    {shore:()=>pick('shore'),signal:()=>pick('signal'),wait:()=>toMap()},()=>toMap());
}
function reserveText(){
  if(s.reserve==='signal')return '信标蓄能 · 初始增幅 +1';
  if(s.reserve==='shore')return '西堤稳压 · 每战抵消一次致命伤害';
  return '';
}
