"use strict";
// Eight equal unit capacitors, two groups of four. Centroids use unit pitch in both axes.
function layoutGame(cells='AAAABBBB',picked=-1,idx=0,feedback=''){
  function center(group){
    let x=0,y=0;
    for(let i=0;i<8;i++)if(cells[i]===group){x+=i%4+.5;y+=Math.floor(i/4)+.5}
    return [x/4,y/4];
  }
  const a=center('A'),d=center('B');
  const aligned=a[0]===d[0]&&a[1]===d[1],symmetric=cells.split('').reverse().join('')===cells;
  const swap=i=>{
    if(picked<0||i===picked)return layoutGame(cells,picked===i?-1:i,i);
    const list=cells.split('');
    [list[i],list[picked]]=[list[picked],list[i]];
    layoutGame(list.join(''),-1,i);
  };
  function validate(){
    if(!aligned||!symmetric){
      sound.play('error');layoutGame(cells,-1,8,!aligned?'重心仍有偏差。试着让每一行都包含两个 A 和两个 B。':'重心已对齐。再检查左上角和右下角是否同色。');return;
    }
    sound.play('save');
    talk([['lu','两组单位电容的重心叠在一起了。假如电容值从左到右均匀变化，两组受的影响就能相互抵消。'],
      ['qi','随机失配还在。练习通过，设计台把预存的校准表和图纸给我们了。只换参数，不动已经制成的芯片。']],()=>{
      s.trim=true;update(s.stage,'覆海潮伤害降低 18 · 已解锁选修技「共心校正」');
    });
  }
  const tiles=[...cells].map((v,i)=>btn('cell'+i,`<i></i>${v}`,'unit unit'+v+(picked===i?' picked':''))).join('');
  const coord=([x,y])=>'（'+x.toFixed(2)+'，'+y.toFixed(2)+'）';
  const board=`<p>两组电容各有四个相同的单元。依次选中两格交换位置，让两组<b>重心重合</b>，并使整个阵列<b>旋转半圈后图案不变</b>。</p>
  <div class="matrix"><div class="tiles">${tiles}</div>
    <aside><div>A 重心　${coord(a)}</div><div>B 重心　${coord(d)}</div>
    <div class="test">${aligned?'◆':'◇'}　重心重合<br>${symmetric?'◆':'◇'}　中心对称</div></aside>
  </div>
  <div class="feedback ${feedback?'red':''}">${feedback||'覆潮之龙强攻伤害降低 18　·　解锁选修技「共心校正」'}</div>
  <div class="row">${btn('apply','核对图纸')}${btn('reset','重置排列')}${btn('leave','返回灯塔')}</div>`;
  const moves=Object.fromEntries([...cells].map((_,i)=>['cell'+i,()=>swap(i)]));
  show('layout',frame('设计台　·　共心布局练习',board,'bench'),{...moves,apply:validate,reset:()=>layoutGame(),leave:()=>toMap()},()=>toMap(),idx);
}
