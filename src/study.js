"use strict";
// Only one technique identifier is saved per student. The skill itself always
// comes from the local catalogue, so a save cannot supply powers or a second kit.
const studyStage=7;
const courseBook=[
  {teacher:'lu',tech:'zero',text:'克制时削盾 2 层。给耐久比例最低的队员恢复 14 点。'},
  {teacher:'lu',tech:'sar',text:'逐位试探并标定目标，另一名队员的首击追加 8 点伤害。'},
  {teacher:'captain',tech:'pump',text:'抽送电荷，给耐久比例最低的队员恢复 8 点。'},
  {teacher:'qi',tech:'fsm',text:'重排状态转移，克制时每击追加 5 点伤害。'},
  {teacher:'qi',tech:'route',text:'克制时削盾 2 层，并保护耐久比例最低的队员。'},
  {source:'塔藏手稿',skill:{tech:'assertion',mp:4,name:'断言追踪',field:'verify',power:13,desc:'克制减攻'},text:'捕捉重复应答和跨域漏采，克制时敌人本轮攻击降低 9 点。'},
  {source:'阵列图纸',skill:{tech:'centroid',mp:6,name:'共心校正',field:'layout',power:18,cost:1,pierce:2,desc:'自护'},text:'克制时削盾 2 层。本轮自身减伤 80%。'}
].map(course=>{
  if(!course.teacher)return course;
  const teacher=specialists[course.teacher];
  const taught=teacher.moves.find(m=>m.tech===course.tech);
  return {...course,source:teacher.name+'传授',skill:{mp:4,...taught}}
});
function coursesFor(id){
  return courseBook.filter(({skill})=>!specialists[id].mastery.includes(skill.field))
}
function courseUnlocked(course,state){
  return state.stage>=studyStage&&(course.skill.field!=='layout'||!!state.trim||state.trialCourses===true)
}
function studiedCourse(id,state=s){
  return coursesFor(id).find(course=>course.skill.tech===state.study?.[id]&&courseUnlocked(course,state))
}
function validStudy(state){
  const study={};
  for(const id of membersAt(state.stage)){
    const course=studiedCourse(id,state);
    if(course)study[id]=course.skill.tech
  }
  return study
}
function elective(id){return studiedCourse(id)?.skill}
function attackSkills(id){
  const guest=elective(id);
  return [...specialists[id].moves,waves[id],...(guest?[guest]:[])]
}
function canUseSkill(id,skill){
  if(skill===specialists[id].signature||attackSkills(id).includes(skill))return true;
  if(pairs.includes(skill))return skill.ids.includes(id);
  return skill.tech==='heal'||skill.tech==='guard'
}

// A drill has its own experimental selections. It never borrows or writes a save.
let drillStudy={};
function openDrills(){
  drillStudy={};drillsMenu()
}
function studyState(practice){
  return practice?{stage:studyStage,trim:true,study:drillStudy}:s
}
function studyMenu(id,practice=false,idx=0){
  const state=studyState(practice);
  if(state.stage<studyStage||!membersAt(state.stage).includes(id))return;
  const member=specialists[id],learned=studiedCourse(id,state);
  const close=()=>practice?drillsMenu():crewPanel(id);
  const commands={back:close};
  const choices=coursesFor(id);
  const tiles=choices.map((course,i)=>{
    const m=course.skill,available=courseUnlocked(course,state),on=learned===course;
    const key='study-'+m.tech;
    commands[key]=()=>{
      if(!available||(!practice&&learned))return;
      if(practice){
        if(on)delete drillStudy[id];else drillStudy[id]=m.tech;
        return studyMenu(id,true,membersAt(studyStage).length+i)
      }
      confirmBox('研习「'+m.name+'」',member.name+'只有一次跨专业研习机会。确认后将自动保存，本次旅程内不可改选。',()=>{
        if(studiedCourse(id)||!courseUnlocked(course,s))return;
        s.study={...validStudy(s),[id]:m.tech};
        const ok=save();
        crewPanel(id);sound.play('save');
        if(ok)toast(member.name+'已习得「'+m.name+'」　·　已自动保存')
      },()=>studyMenu(id,false,i))
    };
    const status=!available?'完成灯塔电容阵列后开放':on?(practice?'已试配 · 再点移除':'已习得'):course.source;
    return btn(key,`<div>${fieldBadge(m.field,true)}<small>${m.cost?'1 增幅':'可增幅'} · ${m.mp} MP</small></div>
      <b>${m.name}</b><p>${course.text}</p><em>${status}</em>`,'course'+(on?' learned':''),!available||!!learned&&!practice)
  }).join('');
  const tabs=practice?`<div class="row trialTabs">${membersAt(studyStage).map((who,j)=>{
    commands['trial-'+who]=()=>studyMenu(who,true,j);
    return btn('trial-'+who,specialists[who].name+'　·　'+(studiedCourse(who,state)?.skill.name||'未试配'),who===id?'chosen':'')
  }).join('')}</div>`:'';
  const note=practice?'每人可试配一招，随时更换。退出演练后清空，不影响旅程存档。':
    learned?'研习名额已用完。本职技能和专精保持不变。':'每人限选一招。习得后保留所有本职技能，选修技破盾不返能。';
  show('study',frame(practice?'演练试配':'跨专业研习',`${tabs}
    <div class="studyWho" style="--tone:${member.color}"><span class="cameo" data-photo="${id}"></span>
      <div><b>${member.name}</b>　${member.job}　·　${learned?'已选 '+learned.skill.name:'可选 1 招'}<small>${note}</small></div></div>
    <div class="courseList">${tiles}</div>${btn('back',practice?'返回演练':'返回同行队员','wide')}`,'studyPanel'),commands,close,idx);
  fillPhotos()
}
