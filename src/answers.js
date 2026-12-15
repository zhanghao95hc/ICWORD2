"use strict";
// Each optional aside belongs to one spoken line. It never advances the
// conversation, repeats the voice cue or writes to the current journey.
const followUps={
  tones:['钟声怎么指路？','辛岚','船上有两种钟声。高音请求进港，低音报告退潮。塔听到高音该亮绿灯，听到低音就亮红灯，让船掉头。','高音 3 kHz · 进港','低音 1 kHz · 掉头'],
  rhythm:['怎么听出是她？','辛岚','她小时候得踮着脚敲钟。敲完三下就站不稳了，最后一下总要扶着钟槌歇一会儿。换哪口钟，我也认得那一长声。','三短一长 · 敲钟的节奏','高音或低音 · 要传的话'],
  subtract:['为什么要用两把尺？','陆汐','假如甲尺记下七格，旁边的乙尺告诉我，其中五格是浪。减掉这五格，剩下两格才是钟声。这种比法叫差分。','甲尺 · 浪和钟声','乙尺 · 只有浪'],
  shield:['怎么找到弱点？','陆汐','战斗时按 R 看对手怕什么。选一招能克制它的技能，击破护盾，就能打断它的下一次进攻。','R · 查看弱点','V · 查看招式'],
  cable:['开泵怎么会影响灯塔？','辛岚','泵和塔共用一根电缆。水泵刚转起来那一瞬，用的电流特别大，送到灯塔的电压就低了。这一下叫压降。','水泵启动 · 电流变大','塔端电压 · 短暂下降'],
  cap:['电容能撑多久？','辛岚','电容平时存些电，开泵时赶紧补上。这里最难熬的只有两毫秒，也就是一秒的五百分之一。容量越大，这一瞬电压掉得越少。','µF · 能存多少电','mV · 电压掉了多少'],
  sample:['记得慢，声音就变低？','祁砚','见过电影里的车轮吗？车飞快地跑，轮子看着却在慢慢倒转。塔也会上这种当，漏掉中间的起伏，把高音听成低音。这叫混叠。','原声 · 每秒振动 3000 次','误听 · 每秒振动 1000 次'],
  scope:['示波器上看什么？','陆汐','青线是原来的钟声，圆点是芯片每次记下的值，虚线是它拼出的声音。换档时，看看虚线能不能跟上青线。','kS/s · 每秒记几千次','mW · 这一路有多耗电'],
  threshold:['门槛为什么要试四次？','祁砚','台上有四个开关。第一个把门槛抬高一大步，后面每步都小一半。每拨一个，就听听最轻那声还在不在。听不见，就拨回来。','1 · 留下这一步','0 · 退回上一步'],
  ticket:['07 号指的是什么？','祁砚','塔把一整段钟声存成一份记录，叫一帧。07 是这份记录的号码。要是又见到同一张票，先翻翻它有没有盖过章。','一段钟声 · 一帧','票上的号码 · 帧号'],
  receipt:['回执为什么会晚？','祁砚','闸口正忙，来不及回话。塔得等到那句「收到了」才会把票收回去。就像我举着手等你点头，举得再久也只问了一遍。','闸口忙 · 先等着','收到回执 · 收起原票'],
  retest:['为什么要一起试？','陆汐','上次单试灯，每一盏都亮。偏偏涨潮那晚，灯和泵得一起用。这次得让泵在钟声中途启动，看看塔还认不认得归航。','旧记录 · 找出原因','现场联试 · 检查修复'],
  strip:['纸带下边的小齿是什么？','领航员','岸上的钟每走一格，就在纸边压个齿。纸上没有声音时，得先看这些齿，才能知道机器一路上有没有停过。','纸面 · 听到了什么','纸边 · 有没有一直在听'],
  budget:['为什么不能一直开最快？','辛岚','黎叔给记录钟声这一路只留了九毫瓦。用得再多，就得从拉船靠岸的绞盘那里借。测功耗时，别把整座灯塔都算进去。','采样 · 记录钟声','绞盘 · 拉船靠岸'],
  stable:['来电后还要等什么？','辛岚','记钟声得有个准拍子，还得有把量声音强弱的尺，叫基准。刚通电时，拍子可能已经对了，那把尺却还在晃。','时钟 · 什么时候量','基准 · 拿什么来比'],
  valid:['怎样才算听清了？','陆汐','从第一声到最后一声，供电得稳，每一拍都得记全。中间断过，哪怕还能听到最后一下，也得请她重新敲。','有效 · 可以判断方向','中断 · 等完整的新钟声'],
  amber:['琥珀灯亮了怎么办？','领航员','看到琥珀灯，我会把船停在浮标外。灯灭了再敲完整的一遍。直到塔上亮起绿灯，我才敢过礁。','琥珀灯 · 原地等','绿灯 · 可以进港'],
  banks:['两岸各自查什么？','陆汐','静湾负责听清原声，看看最轻的钟声有没有漏掉。寄存器巷负责把听见的消息送到闸口，看看一张票会不会开两次门。','模拟岸 · 听得清','数字岸 · 送得准']
};
function toggleAnswer(){
  if(!conversation?.topic)return;
  conversation.asking=!conversation.asking;
  renderAnswer()
}
function renderAnswer(){
  const el=ui.querySelector('.followUp'),row=followUps[conversation.topic]||bankAsides[conversation.topic];
  el.classList.toggle('asking',conversation.asking);
  if(!row){el.replaceChildren();return}
  const [question,who,reply,first,second]=row,open=conversation.asking;
  el.innerHTML=`<button class="askLine" data-id="ask" tabindex="-1" aria-expanded="${open}">${keycap('Q')} ${open?'收起追问':'追问　'+question}</button>`;
  if(open)el.insertAdjacentHTML('beforeend',`<aside class="answerNote" role="note" aria-live="polite">
    <div>${icon('book')} ${question}<small>${who}</small></div>
    <p>${reply}</p><footer><span>${first}</span><span>${second}</span></footer>
  </aside>`)
}
