"use strict";
// The emergency circuit lives within stage 2 so old chapter checkpoints still identify the same story events.
function pumpGoal(){
  const titles=['消失的半拍','撑过两毫秒','闸下的逆流','最后一格电'];
  const target=['logbook','bank','ray','bus'][s.pump];
  const text=['检查左侧事故记录仪','到右侧电容柜，帮灯塔撑过开泵的瞬间','驱散闸门前的逆流鳐','在中央配电台分配备用电力'][s.pump];
  if(s.map!=='vault')return {title:titles[s.pump],tip:'前往西侧的潮音泵站',objective:'循着电缆，到港口西侧泵站查明灯塔为什么会听错',obj:'vault'};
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
  if(s.pump>0)return talk([['lu','危险的是开泵那两毫秒。电压掉得太多，塔就会自动放慢记录钟声的速度。','cable']]);
  talk([
    ['lu','昨晚十一点，水泵一开，灯塔就开始省电了。你看，记钟声的小灯，隔一拍才闪一次。'],
    ['captain','昨晚西堤进了水。泵一停，孩子们就得睡在齐膝深的水里。是我让他们开泵的。'],
    ['lu','泵跟塔共用一根电缆。我签字前只试了单开灯塔，漏了它俩一起开的情况。','cable'],
    ['captain','如果再来一次，我还是会拉下手柄。'],
    ['lu','那就让你能放心拉。去右边的柜子换颗更大的电容。平时多存点电，开泵时就能帮塔撑一下。','cap']
  ],()=>pumpStep(1,'记录已抄入手记 · 去东侧电容柜'));
}
function bank(index=1,error='',previous=0){
  const values=[47,100,220,470],cap=values[index],mv=8000/cap;
  const graph=pumpTrace(cap,4,previous);
  const write=()=>{
    if(mv>50||cap>250){
      sound.play('error');bank(index,mv>50?'电压掉得太多了。换大一档电容，再看看压降。':'容量超出空间限制。选择装得下的规格。',previous);select(4,true);return
    }
    sound.play('save');
    talk([['lu','这回泵开了，灯也没暗！可下面那排小灯……怎么还隔一拍才亮？'],['captain','这招倒能用在我的随身泵上。你法力见底的时候，我把存的电分你点儿。'],['captain','等等，那道紫光在往闸里钻！'],['lu','逆流鳐！小心，它每反击一次就换个弱点。盯住左上角，随时换招！','shield']],()=>pumpStep(2,'辛岚领悟「储能回灌」 · 攻击并为队友回复法力'));
  };
  const choices=values.map((v,i)=>btn('cap'+i,v+' µF',i===index?'chosen':'')).join('');
  show('experiment',frame('潮音泵站　·　板上储能柜',`<div class="experiment">
    <div class="legend"><span>启动电流　4 mA</span><span>维持时间　2 ms</span><b>容量上限　250 µF</b></div>
    ${graph}<p>换颗更大的电容，电压就掉得少些。选一颗能装进柜子、压降不超过 <b>50 mV</b> 的。<br>预计压降　<b class="${mv>50?'red':''}">${mv.toFixed(1)} mV</b></p>
    <div class="row">${choices}</div><div class="feedback ${error?'red':''}">${error||(cap>250?'这颗装不下，试小一档。':mv>50?'柜子装得下，但压降超过了 50 mV。':'放得下，压降也够小。装上试试。')}</div>
    <div class="row">${btn('install','装板并开泵')}${btn('back','稍后再试')}</div></div>`,'bench'),
    {...Object.fromEntries(values.map((v,i)=>['cap'+i,()=>bank(i,'',cap)])),install:write,back:()=>toMap()},()=>toMap(),index);
}
function distribute(){
  if(s.pump<3)return toast('先检查供电，再清理闸下的干扰');
  if(s.pump>=4)return toast(s.reserve==='shore'?'备用电力已送到西堤':'备用电力已送到信标');
  const pick=choice=>{
    s.reserve=choice;if(choice==='signal')sound.bell(3000);
    talk(choice==='shore'?[['captain','一楼，二楼……窗户一扇接一扇亮了。黎叔说孩子们已经排好队，准备下楼。'],['lu','岸上的稳压器还能在紧急时帮我们撑一下。去东边的检修梯，祁砚在工坊等我们。']]:
      [['captain','我回了三短一长。听，她跟着敲了一遍，最后那一下，拖得可真长。'],['lu','我把她的回音存好了。我们从东边的检修梯上工坊。']],()=>pumpStep(4,choice==='shore'?'西堤稳压 · 每战抵消一次致命伤害':'信标蓄能 · 初始增幅 +1'));
  };
  show('choice',routeSwitch(false),{shore:()=>pick('shore'),signal:()=>pick('signal'),wait:()=>toMap()},()=>toMap());
}
function reserveText(){
  if(s.reserve==='signal')return '信标蓄能 · 初始增幅 +1';
  if(s.reserve==='shore')return '西堤稳压 · 每战抵消一次致命伤害';
  return '';
}
