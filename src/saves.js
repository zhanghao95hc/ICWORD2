"use strict";
// Slot 01 keeps the original key. Empty places are virtual, so adding a page
// never requires a second storage write or a separately synchronized index.
const pageSize=5;
const manualKey=n=>n===1?'manual':'manual'+n;
const slotNumber=n=>String(n).padStart(2,'0');
function manualSlots(){
  const used=new Set(),base=storagePrefix+'manual';
  let highest=0;
  try{
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(!key?.startsWith(base))continue;
      const n=key===base?1:Number(key.slice(base.length));
      if(!Number.isSafeInteger(n)||n<1||key!==storagePrefix+manualKey(n))continue;
      used.add(n);highest=Math.max(highest,n)
    }
  }catch{return null}
  let free=1;
  while(used.has(free))free++;
  // Leave at least two free positions, even when the chosen slots are sparse.
  const pages=Math.ceil(Math.max(highest,used.size+2)/pageSize);
  return {used,free,highest,pages}
}
function hasManualSave(){
  const catalog=manualSlots();
  if(catalog)for(const n of catalog.used)if(saved(manualKey(n)))return true;
  return false
}
function slotTime(value){
  const t=new Date(value);
  if(!value||!Number.isFinite(t.getTime()))return '日期未记录';
  return t.getFullYear()+'/'+slotNumber(t.getMonth()+1)+'/'+slotNumber(t.getDate())+'　'+slotNumber(t.getHours())+':'+slotNumber(t.getMinutes())
}
function slotChapter(rec){
  const r=rec.receiver;
  if(!r)return '序章　·　'+(rec.stage===8&&rec.checked===false?'合泵复测':tasks[rec.stage]?.[0]||'雾中归航');
  if(r.twin)return '第三章　·　'+(r.twin.signed?'两岸已签收':bankProgress(r.twin));
  const title=(r.beacon?'第二章':'第一章')+'　·　'+islandTitle(r);
  return title+'　／　'+(r.first?bankName(r):r.branch?branchName(r):inheritance(r))
}
function slotContent(label,rec,empty='空白档位',current=false){
  const number=`<span class="slotLabel">${label}</span>`;
  if(!rec)return number+'<span class="freeSlot">'+icon('sparkle')+empty+'</span>';
  const team=membersAt(rec.stage);
  if(team.includes(rec.leader))team.unshift(...team.splice(team.indexOf(rec.leader),1));
  const photos=team.map(id=>`<span class="cameo" data-photo="${id}"></span>`).join('');
  const seconds=Number.isFinite(rec.elapsed)?Math.max(0,Math.floor(rec.elapsed)):0;
  const duration=slotNumber(Math.floor(seconds/3600))+':'+clock(seconds%3600);
  return number+`<span class="savePlace"><b>${names[rec.map]}</b><small>${slotChapter(rec)}</small></span>
    <span class="saveParty">${photos}</span>
    <span class="saveTime">${icon('clock')} ${duration}<small>${current?'请选择保存位置':slotTime(rec.stamp)}</small></span>`
}
function saveMenu(done){slotMenu(true,done)}
function loadMenu(done){slotMenu(false,done)}
function slotMenu(writing,done,page,focus){
  const shelf=manualSlots(),auto=saved();
  if(!shelf&&writing){
    show('question',frame('暂时无法保存','<p>浏览器限制了本地存储。请允许此页面使用本地存储后重试。</p>'+btn('back','返回手记','wide'),'compact'),{back:done},done);
    return
  }
  const {used,free,highest,pages}=shelf||{used:new Set(),free:1,highest:0,pages:1};
  const pageOf=n=>Math.floor((n-1)/pageSize);
  const opening=page==null;
  page=clamp(page??pageOf(writing?free:highest),0,pages-1);
  const commands={back:done},rows=[];
  let firstEmpty,firstReadable;
  const refresh=(n,text)=>{slotMenu(writing,done,page,manualKey(n));toast(text)};
  function choose(n,raw,rec){
    const key=manualKey(n);
    const apply=()=>{
      // A second game window may have saved here while the chooser was open.
      let live;
      try{live=localStorage.getItem(storagePrefix+key)}
      catch{return refresh(n,'无法访问本地存储，请检查浏览器权限')}
      if(live!==raw)return refresh(n,'这个档位的内容已变化，请重新选择');
      if(!writing)return resume(key);
      if(!save(key)){
        if(mode==='question')refresh(n,'保存失败，原存档已保留。请检查浏览器可用空间。');
        return
      }
      const expanded=raw===null&&used.size+1===pages*pageSize-1;
      sound.play('save');done();
      toast('已保存至 '+slotNumber(n)+' 号档位'+(expanded?'　·　已新增 '+pageSize+' 个空位':''))
    };
    if(!writing||raw===null)return apply();
    const before=rec?names[rec.map]+'　·　'+slotTime(rec.stamp):'原存档无法读取';
    confirmBox('覆盖 '+slotNumber(n)+' 号存档？',before+'<br>保存后将替换这份进度，无法撤销。',apply,()=>slotMenu(true,done,page,key))
  }
  for(let i=1;i<=pageSize;i++){
    const n=page*pageSize+i,key=manualKey(n);
    let raw=null,rec;
    try{
      raw=localStorage.getItem(storagePrefix+key);
      if(raw!==null)rec=validRecord(JSON.parse(raw))
    }catch{/* Occupied but unreadable slots still require explicit overwrite. */}
    const empty=raw===null;
    if(empty)firstEmpty??=key;
    if(rec)firstReadable??=key;
    const label=`<small>手动</small>${slotNumber(n)}`;
    const body=slotContent(label,rec,empty?'空白档位':'无法读取 · 存档已保留');
    rows.push(btn(key,body,'saveRow'+(empty?' vacant':''),!writing&&!rec));
    if(writing||rec)commands[key]=()=>choose(n,raw,rec)
  }
  if(page>0)commands.prevPage=()=>slotMenu(writing,done,page-1);
  if(page+1<pages)commands.nextPage=()=>slotMenu(writing,done,page+1);
  if(!writing&&auto)commands.auto=()=>resume('auto');
  const top=writing?`<div class="saveRow saveNow">${slotContent(icon('sail')+' 当前',s,'',true)}</div>`:
    btn('auto',slotContent(icon('load')+' 自动',auto,'暂无自动存档'),'saveRow saveAuto',!auto);
  const body=`${top}<div class="saveCaption"><strong>手动存档　${used.size} / ${pages*pageSize}</strong>
    <small>${shelf?'剩余 1 个空位时自动增加 '+pageSize+' 个':'无法访问本地存储'}</small></div>
    <div class="saveList">${rows.join('')}</div>
    <footer class="saveFoot">${btn('prevPage','‹　上一页','',!commands.prevPage)}
      <span>${page+1}　/　${pages}</span>${btn('nextPage','下一页　›','',!commands.nextPage)}
      <small>↑ ↓ 选择　　← → 翻页　　E 确认</small>${btn('back','返回　Esc')}</footer>`;
  show(writing?'saveMenu':'loadMenu',frame(writing?'保存进度':'读取旅程',body,'saveBook'),commands,done);
  const preferred=writing?firstEmpty||manualKey(page*pageSize+1):firstReadable||'auto';
  const pick=focus||(!writing&&opening&&auto?'auto':preferred);
  const pos=focusables().findIndex(el=>el.dataset.id===pick);
  if(pos>=0)select(pos,true);
  fillPhotos()
}
