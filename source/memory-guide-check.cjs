const assert=require('node:assert/strict');
const fs=require('node:fs');
const ids=["quick","mode","books","overview-books","branch","ai","prompts","injection","mini","collect","range","progress","review","start","auto","side-config","side-run","side-review","npc","npc-review","workshop","overview","nexus","retcon","retcon-review","scene-merge","scene-split","scene-shorten","inject","individual","undo-collect","undo-work","skip","advanced-ai","chat-settings","mini-settings","stats","debug"];
module.exports=async function checkMemory({page,visit,out}){
 for(const lang of ['ko','en']){
  await visit(lang+'/memory-books.html');
  await page.locator('[data-memory-preview] .mb-frame').last().waitFor();
  assert.equal(await page.locator('[data-memory-preview]').count(),ids.length,lang+' contextual panels');
  for(const id of ids)assert.equal(await page.locator('[data-memory-preview="'+id+'"] .mb-frame').count(),1,lang+' '+id);
  assert.equal(await page.locator('article.doc img').count(),0,lang+' redundant screenshots');
  assert.equal(await page.locator('article.doc .showcase-note').count(),0);
  assert.ok(await page.locator('#preview-memory-settings').count());
  assert.ok(await page.locator('#preview-memory-collect').count());
  assert.ok(await page.locator('.mb-guide-example .mb-guide-notes').count()>=35,lang+' missing detailed walkthroughs');
  const fonts=await page.locator('.mb-guide-hint,.mb-guide-notes p').evaluateAll(xs=>xs.map(x=>parseFloat(getComputedStyle(x).fontSize)));
  assert.ok(fonts.every(n=>n>=15),lang+' small manual text');
  assert.ok(await page.locator('#preview-memory-retcon .mb-guide-notes p').count()>=8,lang+' missing revision examples');
  assert.equal(await page.locator('#preview-memory-retcon-review .mb-guide-notes > div').count(),2);
 }
 await visit('ko/memory-books.html');
 const p=id=>page.locator('[data-memory-preview="'+id+'"]');
 const b=(id,a)=>p(id).locator('[data-mb="'+a+'"]');
 const f=(id,a)=>p(id).locator('[data-mbf="'+a+'"]');
 await b('quick','memory').click();
 await b('quick','review').click();
 await b('quick','finish').click();
 assert.equal(await p('quick').locator('.mb-native-record').count(),3);
 await p('quick').locator('[data-record="scene0"] summary').click();
 await b('quick','translate:scene0').click();
 assert.match(await p('quick').locator('[data-record="scene0"]').innerText(),/붉은 편지/);
 assert.equal(await p('quick').locator('[data-record="scene0"]').evaluate(x=>x.open),true);
 await b('quick','cancel').click();await b('quick','confirm').click();
 assert.match(await p('quick').locator('.mb-info').last().innerText(),/취소/);
 await b('mini','menu').click();assert.equal(await p('mini').locator('.mb-mini-item').count(),5);
 await f('range','range').fill('120-130');
 await b('range','review').click();await b('range','finish').click();
 assert.equal(await p('range').locator('.mb-native-record').count(),2);
 await b('range','save').click();assert.match(await p('range').locator('.mb-info').last().innerText(),/Scene 1개/);
 await b('review','save').click();assert.match(await p('review').locator('.mb-info').last().innerText(),/Scene 2개/);
 await b('progress','cancel').click();await b('progress','confirm').click();assert.match(await p('progress').locator('.mb-info').last().innerText(),/취소/);
 await f('books','nexus').selectOption('none');assert.match(await p('books').locator('.mb-info').last().innerText(),/첫 수집/);
 await f('prompts','prompt').selectOption('compact');assert.match(await p('prompts').locator('.mb-info').last().innerText(),/300/);
 await p('injection').locator('.mb-recall-picker summary').first().click();await b('injection','recall:core:vector').click();
 assert.match(await p('injection').locator('.mb-recall-picker summary').first().innerText(),/벡터/);
 await f('auto','auto').check();await f('auto','unit').selectOption('messages');assert.equal(await f('auto','messages').inputValue(),'50');
 await b('auto','tab:side').click();await b('auto','run').click();await b('auto','save').click();assert.match(await p('auto').locator('.mb-info').last().innerText(),/저장/);
 await b('side-run','source:scene').click();await b('side-run','review').click();await b('side-run','save').click();
 await f('npc','book').selectOption('new');await b('npc','review').click();await b('npc','save').click();assert.match(await p('npc').locator('.mb-info').last().innerText(),/등록/);
 assert.equal(await p('workshop').locator('.mb-work-row').count(),12);
 await b('workshop','open:retcon').click();await b('workshop','example:add').click();await b('workshop','analyze').click();
 assert.equal(await p('workshop').locator('.mb-proposal').count(),3);
 await f('workshop','c1').uncheck();assert.match(await b('workshop','apply').innerText(),/1개/);
 await b('workshop','apply').click();
 for(const [id,expected] of [['revise','여름 여행'],['add','첫 데이트 전 생일'],['time','5년 후']]){
  await b('retcon','example:'+id).click();
  await b('retcon','analyze').click();
  const preview=p('retcon');
  assert.equal(await preview.locator('.mb-proposal').count(),3);
  assert.match(await preview.locator('.mb-proposal').first().innerText(),id==='time'?/첫 직장/:id==='revise'?/여행/:/생일/);
  assert.match(await preview.innerText(),new RegExp(expected));
  await b('retcon','language').click();
  assert.match(await preview.locator('.mb-record-body').first().innerText(),id==='revise'?/함께 여행한 적이 없다/:id==='add'?/케이크/:/첫 직장/);
  await b('retcon','home').first().click();
  await b('retcon','open:retcon').click();
 }
 await b('workshop','scene:split').click();await b('workshop','analyze').click();
 assert.equal(await p('workshop').locator('.mb-proposal').count(),2);
 await b('workshop','home').first().click();await b('workshop','open:inject').click();
 await p('workshop').locator('.mb-recall-picker summary').first().click();await b('workshop','recall:modeCore:vector').click();
 await b('workshop','recall-review').click();await b('workshop','apply-direct').click();
 await b('workshop','open:undo-work').click();await b('workshop','restore').click();
 await b('individual','more').click();assert.equal(await p('individual').locator('.mb-recall-entry').count(),8);
 await f('individual','all').check();await b('individual','bulk:keyword').click();await b('individual','review-individual').click();
 assert.match(await p('individual').locator('.mb-info').last().innerText(),/키워드/);
 await b('stats','tab:usage').click();assert.match(await p('stats').locator('.mb-summary-strip').innerText(),/24,100/);
 await b('debug','debug').click();assert.ok(await p('debug').locator('.mb-native-log').isVisible());
 if(out){fs.mkdirSync(out,{recursive:true});await p('workshop').screenshot({path:out+'/memory-workshop.png'});await p('collect').screenshot({path:out+'/memory-collection.png'});}
 console.log('MEMORY PASS: 38 contextual panels x 2 languages; range, review, translation, cancel, setup, auto, NPC, workshop, recall, statistics and debug.');
};
if(require.main===module)(async()=>{
 const {chromium}=require('playwright'),errors=[];
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 try{
  const context=await browser.newContext({viewport:{width:1440,height:900},locale:'ko-KR',permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  const visit=async path=>{const r=await page.goto((process.env.SITE_URL||'http://localhost:8765/')+path,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);await page.locator('main').waitFor();};
  await module.exports({page,visit,out:'qa-screenshots'});
  await page.setViewportSize({width:390,height:844});await visit('ko/memory-books.html');
  await page.locator('[data-memory-preview] .mb-frame').last().waitFor();
  const overflowing=await page.locator('[data-memory-preview] .mb-frame').evaluateAll(nodes=>nodes.filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.closest('[data-memory-preview]').dataset.memoryPreview));
  assert.deepEqual(overflowing,[],'mobile panel overflow');
  await page.locator('[data-memory-preview="review"]').screenshot({path:'qa-screenshots/memory-mobile-review.png'});
  assert.deepEqual(errors,[],'browser errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
