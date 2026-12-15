// Stress rapid dialogue changes and verify the transition surface throughout a door round trip.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  const p=await browser.newPage({viewport:{width:1600,height:900},offline:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  try{
    const press=k=>p.keyboard.press(k),mode=m=>p.locator('[data-mode='+m+']').waitFor();
    await p.goto(pathToFileURL(path.resolve('release/硅海回声.html')).href);
    await mode('title');await press('Enter');await mode('talk');
    for(let j=0;j<3;j++)await press('e');
    await p.waitForTimeout(800);
    assert.deepEqual(await p.locator('.portrait').evaluateAll(pics=>pics.map(v=>v.alt)),['陆汐']);
    const finishDialogue=async()=>{
      for(let i=0;i<12&&await p.locator('[data-mode=talk]').count();i++)await press('e');
      assert.equal(await p.locator('.answerNote').count(),0)
    };
    await press('q');await press('q');await finishDialogue();await mode('map');
    await p.locator('[data-point=captain]').click();await mode('talk');
    await finishDialogue();await mode('receiver');await press('Escape');
    await mode('map');await p.waitForTimeout(1000);
    assert.equal(await p.locator('.portrait').count(),0);
    assert.equal(await p.evaluate(()=>stage3D.stats().zoom),0);
    await p.evaluate(()=>{
      window.transits=[];
      const observer=new MutationObserver(()=>{
        const overlay=$('transition'),sprite=overlay.querySelector('canvas');
        if(!sprite||!overlay.getAnimations().length)return;
        const context=sprite.getContext('2d'),rgba=context.getImageData(0,0,sprite.width,sprite.height).data;
        let bright=0;
        for(let j=0;j<rgba.length;j+=997*4)if(rgba[j]+rgba[j+1]+rgba[j+2]>157)bright++;
        transits.push([stage3D.stats().map,bright]);
      });
      observer.observe($('transition'),{attributes:true,attributeFilter:['style']});
    });
    for(const [door,destination] of [['clock','clock'],['street','quay']]){
      await p.locator('[data-point='+door+']').click();
      await p.waitForFunction(key=>stage3D.stats().map===key,destination);
      await p.waitForTimeout(730);
      const state=await p.evaluate(()=>({history:transits,alpha:getComputedStyle($('transition')).opacity}));
      console.log(state);
      assert.equal(state.alpha,'0');assert.ok(state.history.some(([id,count])=>id===destination&&count>80));
    }
    assert.deepEqual(errors,[]);console.log('PASS | fast lines, speaker change, no stray portrait, rendered door transitions');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
