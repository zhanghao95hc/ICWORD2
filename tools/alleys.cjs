// Exercise the optional district with actual UI input, no injected saves.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
(async()=>{
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1280,height:720},offline:true});
const root='output/town/';fs.mkdirSync(root,{recursive:true});
const errors=[];
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
p.setDefaultTimeout(18000);
const key=k=>p.keyboard.press(k),mode=m=>p.locator('[data-mode="'+m+'"]').waitFor();
const snap=async id=>{await p.waitForTimeout(570);await p.screenshot({path:root+id+'.png'})};
const talk=async()=>{await mode('talk');while(await p.locator('[data-mode=talk]').count())await key('e');await mode('map')};
const go=async label=>{
  await mode('map');await key('Tab');await mode('chart');
  await p.locator('.atlas button').filter({hasText:label}).first().click()
};
const arrived=async name=>{await p.locator('.place').filter({hasText:name}).waitFor();console.log(name)};
try{
await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
await mode('title');await key('Enter');await talk();
await p.locator('[data-point=clock]').click();await arrived('白昼钟表铺');
await go('调查半张图纸');await talk();await snap('diagram');
async function readBench(label,image){
  await go(label);await mode('instrument');await key('e');await key('e');await snap(image);await key('e');await talk()
}
await readBench('上弦的齿轮','divider');
await key('j');await p.locator('[data-id=save]').click();await p.locator('[data-id=manual]').click();
await p.reload();await mode('title');await key('Enter');await p.locator('[data-id=manual]').click();
await arrived('白昼钟表铺');await go('返回潮汐港');await arrived('潮汐港');
await go('旧海关');await arrived('旧海关');await go('调查半张图纸');await talk();
await p.locator('.mapControls span').filter({hasText:'42'}).waitFor();
await readBench('清点航海簿','tickets');await go('重读旧图纸');await talk();
await p.locator('.mapControls span').filter({hasText:'42'}).waitFor();
await key('j');await p.getByText('旧图纸 2/2',{exact:false}).waitFor();await snap('collected');await key('Escape');
await go('返回潮汐港');await arrived('潮汐港');
await go('远眺引航灯');await talk();await snap('vista');
await key('Tab');await p.locator('.atlas button').filter({hasText:'黎叔的摊位'}).hover();await snap('itinerary');await key('Escape');
await go('黎叔的摊位');await mode('shop');await key('Escape');await mode('map');
await key('Tab');await p.locator('#plan').click({position:{x:274,y:236}});
await mode('map');await p.waitForTimeout(830);await p.keyboard.down('w');await p.waitForTimeout(360);await p.keyboard.up('w');
assert.deepEqual(errors,[]);console.log('PASS | interiors, return, chart, discovery, rewards once, reload, manual movement')
}catch(e){console.log(errors,await p.locator('#ui').innerText());await snap('failure');throw e}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
