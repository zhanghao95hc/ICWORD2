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
    talk([['lu','看，A 和 B 都分到了两边。就算越往右的电容做得越大，只要差得均匀，两组加起来也一样。'],
      ['qi','每颗多少还会有点偏差。拿上这张校准表，照表调一调，遇上龙的大浪也好扛些。']],()=>{
      s.trim=true;update(s.stage,'覆海潮伤害降低 18 · 已解锁选修技「共心校正」');
    });
  }
  const tiles=[...cells].map((v,i)=>btn('cell'+i,`<i></i>${v}`,'unit unit'+v+(picked===i?' picked':''))).join('');
  const coord=([x,y])=>'（'+x.toFixed(2)+'，'+y.toFixed(2)+'）';
  const board=`<p>点两格交换位置。把<b>同一个字母</b>排在正对角，左上配右下，左下配右上。转半圈，图案要一样。</p>
  <div class="matrix"><div class="tiles">${tiles}</div>
    <aside><div>A 重心　${coord(a)}</div><div>B 重心　${coord(d)}</div>
    <div class="test">${aligned?'◆':'◇'}　重心重合<br>${symmetric?'◆':'◇'}　中心对称</div></aside>
  </div>
  <div class="feedback ${feedback?'red':''}">${feedback||'覆潮之龙强攻伤害降低 18　·　解锁选修技「共心校正」'}</div>
  <div class="row">${btn('apply','核对图纸')}${btn('reset','重置排列')}${btn('leave','返回灯塔')}</div>`;
  const moves=Object.fromEntries([...cells].map((_,i)=>['cell'+i,()=>swap(i)]));
  show('layout',frame('设计台　·　共心布局练习',board,'bench'),{...moves,apply:validate,reset:()=>layoutGame(),leave:()=>toMap()},()=>toMap(),idx);
}
