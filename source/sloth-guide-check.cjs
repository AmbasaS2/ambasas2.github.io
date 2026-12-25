const assert=require('node:assert/strict');
const ids={mb:['tutorial','books','overview-books','ai','prompts','injection','branch','skip','mini','range','chat-settings','start','auto','side-run','npc-review','retcon','retcon-review','workshop','undo-work','stats'],st:['budget','protection','connection','injection','adaptive','tendency','partial','report-jev'],wi:['settings','chat','reasons','insight','order','report','reader']};
async function checkMemoryDialogs(page){
 const launcher=page.locator('[data-memory-preview="prompts"] .mb-launch [data-mb="launch:summary"]');
 await launcher.click();
 const dialog=page.locator('dialog[open][data-float="manager"]');
 await dialog.locator('[data-mb="kind:side"]').click();
 assert.equal(await dialog.locator('[data-mbf="preset"] option').count(),2);
 assert.ok(await dialog.evaluate(d=>d.matches(':modal')&&d.scrollWidth<=d.clientWidth+2&&d.getBoundingClientRect().width<=innerWidth));
 await dialog.locator('[data-mb="format-view"]').click();
 const expanded=page.locator('dialog[open][data-float="expanded"]');
 assert.ok(await expanded.locator('[data-mbf="largeFormat"]').evaluate(x=>x.readOnly&&x.value.length>0));
 await expanded.locator('[data-mb="studio-cancel"]').click();
 await dialog.locator('[data-mb="dismiss"]').first().click();
 const section=page.locator('details').filter({has:page.locator('#sloth-hide')}).last();
 if(!await section.evaluate(x=>x.open))await section.locator(':scope > summary').click();
 await page.locator('[data-memory-preview="chat-settings"] [data-mb="launch:chat-settings"]').click();
 const adv=page.locator('dialog[open][data-float="advanced"]');
 assert.ok(await adv.locator('[data-mbf="googlePreview"]').isVisible());
 await adv.locator('[data-mb="dismiss"]').click();
}
async function structure(page,visit,lang){
 await visit(lang+'/sloth-guide.html');
 await checkMemoryDialogs(page);
 assert.equal(await page.locator('article.doc img').count(),0,lang+' redundant images');
 assert.equal(await page.locator('article.doc [data-complete]').count(),0);
 assert.equal(await page.locator('.sl-role-card').count(),4);
 for(const [key,attr,frame] of [['mb','memory','.mb-frame'],['st','stlo','.sg-window'],['wi','wii','.wi-native']]){
  const roots=page.locator('[data-'+attr+'-preview]');assert.deepEqual(await roots.evaluateAll((xs,attr)=>xs.map(x=>x.getAttribute('data-'+attr+'-preview')),attr),ids[key],lang+' '+key+' contextual panel order');
  assert.ok(await roots.count()>0);await roots.first().locator(frame).waitFor({state:'attached'});
 }
 assert.equal(await page.locator('[data-sloth-lm]').count(),3);
 assert.equal(await page.locator('[data-sloth-metrics] .sl-metric').count(),4);
 assert.ok(await page.evaluate(()=>window.slothFlow.get().saved.example&&window.slothFlow.get().run.example));
 assert.equal(await page.locator('#sloth-verified [data-wi="entry:scene"]').count(),1);
 assert.match(await page.locator('[data-metric="stored"]').innerText(),/960/);
 assert.match(await page.locator('[data-metric="collection"]').innerText(),/24,100/);
 assert.match(await page.locator('[data-metric="actual"]').innerText(),/660/);
 assert.ok(await page.locator('article.doc .suite-guide-hint,article.doc .suite-guide-notes p').evaluateAll(xs=>xs.every(x=>parseFloat(getComputedStyle(x).fontSize)>=15)));
 assert.ok(!(await page.locator('article.doc').innerText()).includes(lang==='ko'?'직접 체험':'Try it'));
}
async function check(page,visit,out){
 for(const lang of ['ko','en'])await structure(page,visit,lang);
 await visit('ko/sloth-guide.html');
 const c=page.locator('#sloth-collect [data-memory-preview]'),rp=page.locator('#sloth-rp [data-wii-preview]'),st=page.locator('#sloth-stlo-report'),verified=page.locator('#sloth-verified'),insight=page.locator('#sloth-insight'),read=page.locator('#sloth-read');
 const book=page.locator('#sloth-budget [data-stlo-preview]'),jev=page.locator('#sloth-jev [data-stlo-preview]');
 await rp.locator('.wi-composer button').click();
 assert.ok(await page.evaluate(()=>!window.slothFlow.get().run.example&&window.slothFlow.get().saved.example));
 assert.equal(await rp.locator('.sl-rp-inserted [data-wi="entry:scene"]').count(),1,'first RP click must recall the prepared promise');
 assert.match(await rp.locator('.wi-messages').innerText(),/약속했지/);
 assert.equal(await verified.locator('[data-wi="entry:scene"]').count(),1);
 const tokenFrame=page.locator('[data-sloth-lm="tokens"]');await tokenFrame.scrollIntoViewIfNeeded();const tokenView=tokenFrame.contentFrame();
 await tokenView.locator('html[data-ready="true"]').waitFor({state:'attached'});
 assert.match(await tokenView.locator('#slb-token-strip').innerText(),/720 t/);
 await tokenView.locator('#lm-world-book').selectOption('Nexus');assert.match(await tokenView.locator('#slb-token-strip').innerText(),/240 t/);
 await c.locator('[data-mb="menu"]').click();await c.locator('[data-mb="memory"]').click();await c.locator('[data-mb="review"]').click();await c.locator('[data-mb="finish"]').click();
 assert.equal(await c.locator('.mb-native-record').count(),3);
 await c.locator('[data-record="scene1"] summary').click();await c.locator('[data-mb="translate-all"]').click();assert.match(await c.locator('[data-record="scene1"]').innerText(),/약속/);
 await c.locator('[data-mb="save"]').click();assert.match(await page.locator('[data-flow-status="collection"]').innerText(),/저장 완료/);
 assert.equal(await page.evaluate(()=>window.slothFlow.get().saved.records.length),3);
 const send=async()=>{await rp.locator('.wi-composer button').click();await page.waitForFunction(()=>!!window.slothFlow.get().run)};
 await page.locator('[data-flow-field="jev"]').uncheck();await send();assert.equal(await verified.locator('[data-wi="entry:scene"]').count(),0,'old Scene recalled without native hit or Jev');
 assert.match(await st.innerText(),/로어북 예산 보고서/);
 assert.match(await page.locator('[data-metric="jev"]').innerText(),/꺼짐/);
 assert.match(await page.locator('[data-metric="actual"]').innerText(),/240/);
 await jev.locator('[data-sf="j:on"]').check();await jev.locator('[data-st="save"]').click();
 await send();assert.equal(await verified.locator('[data-wi="entry:scene"]').count(),1,'Jev did not recall promise');
 assert.match(await verified.locator('[data-wi="entry:scene"]').innerText(),/🔮/);
 assert.match(await st.innerText(),/Jev 검색 결과/);assert.match(await insight.innerText(),/주입 확인 로어/);
 assert.equal(await insight.locator('[data-wi-evidence="yes"] .stwii--insight-entry').count(),2);
 assert.equal(await insight.locator('[data-wi-evidence="no"] .stwii--insight-entry').count(),1);
 assert.equal(await insight.locator('[data-wi-evidence="unknown"] .stwii--insight-entry').count(),1);
 const run=await page.evaluate(()=>window.slothFlow.get().run);
 assert.equal(run.actual,660);assert.equal(run.selected,1);
 assert.match(await page.locator('[data-metric="actual"]').innerText(),/660/);
 assert.equal(await page.locator('[data-flow-field="jev"]').isChecked(),true);
 await read.locator('[data-wi="entry:scene"]').click();assert.match(await read.locator('.stwii--reader-body').innerText(),/단서를 공유하기로 약속/);
 await read.locator('[data-wi="close-reader"]').click();
 await read.locator('[data-wi="book"]').click({button:'right'});await read.locator('[data-wi-field="library"]').check();await read.locator('[data-wi="book"]').click();
 await read.locator('[data-wi="entry:scene"]').click();
 const linked=read.locator('iframe.wi-library-frame').contentFrame();await linked.locator('html[data-ready="true"]').waitFor({state:'attached'});await linked.locator('.slb-library-shell').waitFor();assert.match(await linked.locator('.slb-library-shell').innerText(),/약속|The promise/);
 await page.locator('[data-flow-open-library]').click();
 const lib=page.locator('[data-sloth-library] iframe').contentFrame();await lib.locator('html[data-ready="true"]').waitFor({state:'attached'});await lib.locator('[data-action="select-book"][data-book="Memory"]').click();await lib.locator('.slb-library-memory-record').first().waitFor();
 assert.match(await lib.locator('.slb-library-shell').innerText(),/붉은 편지|The red letter/);
 await book.locator('[data-sf="b:Memory:cap"]').fill('100');await book.locator('[data-st="save"]').click();
 await send();assert.equal(await verified.locator('[data-wi="entry:scene"]').count(),0,'book cap ignored');
 assert.ok(await page.evaluate(()=>window.slothFlow.get().run.budgetRejected.some(x=>x.id==='scene')));
 assert.equal(await page.locator('[data-sloth-library] iframe').count(),1,'changing recall deleted saved library');
 assert.equal(await page.evaluate(()=>window.slothFlow.get().saved.records.length),3);
 await page.locator('[data-flow-field="age"]').selectOption('recent');
 await book.locator('[data-sf="b:Memory:cap"]').fill('2000');await book.locator('[data-st="save"]').click();
 await jev.locator('[data-sf="j:on"]').uncheck();await jev.locator('[data-st="save"]').click();
 await send();assert.equal(await verified.locator('[data-wi="entry:scene"]').count(),1,'recent always-on Scene absent');
 const before=await page.evaluate(()=>window.slothFlow.get());
 await book.locator('[data-st="recommend"]').click();await book.locator('[data-st="recommend-cancel"]').click();
 assert.deepEqual(await page.evaluate(()=>window.slothFlow.get()),before,'cancel changed shared example');
 await book.locator('[data-st="recommend"]').click();await book.locator('[data-st="recommend-apply"]').click();
 assert.equal(await page.evaluate(()=>window.slothFlow.get().globalPercent),before.globalPercent,'draft leaked before save');
 await book.locator('[data-st="save"]').click();
 const recommended=await page.evaluate(()=>window.slothFlow.get());
 assert.equal(recommended.globalPercent,20);assert.equal(recommended.globalCap,22000);assert.equal(recommended.jev.budget,6400);
 assert.equal(recommended.jev.on,before.jev.on);assert.equal(recommended.jev.profile,before.jev.profile);
 assert.equal(recommended.books.find(b=>b.id==='Memory').cap,6000);assert.equal(recommended.books.find(b=>b.id==='Nexus').cap,6000);
 if(out){await page.locator('#sloth-stlo-report').screenshot({path:out+'/sloth-report.png'});await page.locator('#sloth-insight').screenshot({path:out+'/sloth-insight.png'});await page.locator('#sloth-library').screenshot({path:out+'/sloth-library.png'});}
 console.log('SLOTH PASS: prepared first-click recall, synchronized token examples, shared collection, native/Jev recall, budget rejection, evidence, linked reader and independent library');
}
async function checkMobile(page,base,out){
 for(const lang of ['ko','en']){
  await structure(page,p=>page.goto(base+p),lang);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),lang+' mobile sloth guide width');
  await checkMemoryDialogs(page);
  await page.locator('#sloth-rp .wi-composer button').click();
  assert.equal(await page.locator('#sloth-rp .sl-rp-inserted [data-wi="entry:scene"]').count(),1,lang+' first-click recall');
  const c=page.locator('#sloth-collect [data-memory-preview]');await c.locator('[data-mb="menu"]').click();await c.locator('[data-mb="memory"]').click();await c.locator('[data-mb="review"]').click();await c.locator('[data-mb="finish"]').click();await c.locator('[data-mb="save"]').click();
  await page.locator('#sloth-rp .wi-composer button').click();
  assert.ok(await page.locator('#sloth-insight .wi-native').evaluate(x=>x.scrollWidth<=x.clientWidth+3));
  await page.locator('[data-flow-open-library]').click();
  const frame=page.locator('[data-sloth-library] iframe');await frame.scrollIntoViewIfNeeded();const lib=frame.contentFrame();await lib.locator('html[data-ready="true"]').waitFor({state:'attached'});await lib.locator('.slb-library-shell').waitFor();
  assert.ok(await lib.locator('.slb-library-shell').evaluate(x=>{const r=x.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1}));
 }
 if(out)await page.locator('#sloth-library iframe').screenshot({path:out+'/sloth-mobile-library.png'});
}
module.exports={check,checkMobile};
