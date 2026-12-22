const assert=require('node:assert/strict');

const copy={
 ko:{
  thoughts:['여기가 어디지? 나 갇힌 건가.','보면 모르나.'],
  dialogue:['“지금 우리 이 테마 안에 갇힌 건가? 넌 누구야, 날 구하러 온 거야?”','“아니. 나도 갇혀 있잖아.”'],
  narrative:['Char는 당황한 티를 내지 않고 침착하게 굴려 애썼지만 이내 무너졌다. Char는 User에게 허둥지둥 손을 뻗으며 말했다.','User는 Char를 안타까운 눈으로 바라봤다.']
 },
 en:{
  thoughts:['Where am I? Am I trapped?','Isn’t it obvious?'],
  dialogue:['“Are we trapped inside this theme? Who are you? Are you here to rescue me?”','“No. I’m trapped too.”'],
  narrative:['Char tried to hide their panic and stay composed, but it didn’t last. Flustered, Char reached out to User.','User gave Char a sympathetic look.']
 }
};
async function checkChat(frame,lang,target){
 const root=frame.locator('#preview-root[data-ready=true]');
 await root.waitFor();
 const result=await root.evaluate(el=>{
  const messages=[...el.querySelectorAll('#chat .mes')];
  return {
   names:messages.map(m=>m.querySelector('.name_text').textContent),
   date:messages.map(m=>m.querySelector('.timestamp')?.textContent),
   thoughts:messages.map(m=>[...m.querySelectorAll('.mes_text em')].map(e=>({text:e.textContent,style:getComputedStyle(e).fontStyle}))),
   dialogue:messages.map(m=>[...m.querySelectorAll('.mes_text q')].map(e=>({text:e.textContent,before:getComputedStyle(e,'::before').content,after:getComputedStyle(e,'::after').content}))),
   narrative:messages.map(m=>[...m.querySelectorAll('.mes_text p')].flatMap(p=>[...p.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>({text:n.textContent.trim(),style:getComputedStyle(p).fontStyle})))),
   body:messages.map(m=>m.querySelector('.mes_text').textContent)
  };
 });
 assert.deepEqual(result.names,['Char','User'],target+' sample speaker names');
 assert.ok(result.date.every(s=>s&&s.includes('2026')),target+' existing timestamps');
 assert.deepEqual(result.thoughts.map(a=>a.map(x=>x.text)),copy[lang].thoughts.map(x=>[x]),target+' thought text');
 assert.ok(result.thoughts.flat().every(x=>/italic|oblique/.test(x.style)),target+' italic thoughts');
 assert.deepEqual(result.dialogue.map(a=>a.map(x=>x.text)),copy[lang].dialogue.map(x=>[x]),target+' dialogue');
 assert.ok(result.dialogue.flat().every(x=>x.before==='none'&&x.after==='none'),target+' exactly one pair of curly quotes, no generated duplicates');
 assert.deepEqual(result.narrative.map(a=>a.map(x=>x.text)),copy[lang].narrative.map(x=>[x]),target+' plain narrative separate from thoughts');
 assert.ok(result.narrative.flat().every(x=>x.style==='normal'),target+' regular narrative');
 assert.ok(result.body[1].endsWith(copy[lang].thoughts[1]),target+' user thought follows dialogue');
 console.log('PASS preview dialogue '+target);
}
async function checkThemePreviewCopy(browser,base){
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 try{
  const page=await context.newPage();
  for(const lang of ['ko','en'])for(const family of ['iriver','nacre','vitrail']){
   const response=await page.goto(base+lang+'/'+family+'-theme.html?mode=light',{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200);
   const frame=page.frameLocator('#iriver-native-frame');
   const wait=variant=>frame.locator('#preview-root[data-ready=true][data-variant="'+variant+'"]').waitFor();
   if(family==='iriver'){
    await wait('highlighter');
    await checkChat(frame,lang,lang+'/iriver/highlighter');
    await page.locator('[data-ir-variant=default]').click();
    await wait('default');
    await checkChat(frame,lang,lang+'/iriver/default');
   }else if(family==='nacre'){
    await wait('Nacre-Pearl');
    await checkChat(frame,lang,lang+'/nacre/pearl');
    await page.locator('[data-decor-edition=Nacre-Silver]').click();
    await wait('Nacre-Silver');
    await checkChat(frame,lang,lang+'/nacre/silver');
    await page.locator('[data-decor-mode=dark]').click();
    await wait('Nacre');
    await checkChat(frame,lang,lang+'/nacre/dark');
   }else{
    await wait('Vitrail-Blur');
    await checkChat(frame,lang,lang+'/vitrail/light-blur');
    await page.locator('[data-decor-variant=Clear]').click();
    await wait('Vitrail-Clear');
    await checkChat(frame,lang,lang+'/vitrail/light-clear');
    await page.locator('[data-decor-mode=dark]').click();
    await wait('Vitrail-Dark-Clear');
    await checkChat(frame,lang,lang+'/vitrail/dark-clear');
    await page.locator('[data-decor-variant=Blur]').click();
    await wait('Vitrail-Dark-Blur');
    await checkChat(frame,lang,lang+'/vitrail/dark-blur');
   }
  }
 }finally{await context.close()}
}
module.exports={checkThemePreviewCopy};
