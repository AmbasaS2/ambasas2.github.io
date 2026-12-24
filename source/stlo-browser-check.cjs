const assert=require('node:assert/strict');
const tabOrder={"budget":["budget","list","cap","order","protection","book-jev","vector","group"],"jev":["connection","injection","adaptive","advanced","tendency","partial","prompts"],"report":["report-budget","report-jev"]};
const ids=['quick',...Object.values(tabOrder).flat(),'debug'];
async function checkBookAlignment(page,selector,expectedMode){
 const rows=await page.locator(selector+' .sg-book-row').evaluateAll(xs=>xs.map(row=>{
  const get=s=>row.querySelector(s)?.getBoundingClientRect();
  const priority=get('.sg-priority input'),unit=get('.sg-unit-row select'),number=get('.sg-unit-row input'),name=get('.sg-book-heading'),lock=get('.sg-btn.icon');
  const footer=row.parentElement.querySelector('.sg-book-footer');
  return {priority:priority?.y,unit:unit?.y,number:number?.y,name:name?.y,lock:lock?.y,ph:priority?.height,uh:unit?.height,lh:lock?.height,footer:footer?.querySelector('summary')?.getBoundingClientRect().y,state:footer?.querySelector(':scope > small')?.getBoundingClientRect().y};
 }));
 assert.ok(rows.length>0,'missing book rows');
 for(const [i,r] of rows.entries()){
  const msg=selector+' row '+i+' '+JSON.stringify(r);
  assert.ok(Math.abs(r.priority-r.unit)<=1,msg+' priority vs budget');
  if(r.number!==undefined)assert.ok(Math.abs(r.number-r.unit)<=1,msg+' token vs unit');
  assert.ok(Math.abs(r.name-r.lock)<=1,msg+' name vs lock');
  if(expectedMode==='desktop')assert.ok(Math.abs(r.name-r.unit)<=1,msg+' desktop baseline');
  assert.ok(Math.abs(r.ph-r.uh)<=1&&Math.abs(r.lh-r.uh)<=1,msg+' equal control heights');
  if(r.footer!==undefined&&r.state!==undefined)assert.ok(r.footer>=r.state+8,msg+' footer overlaps book state');
 }
}
async function checkSTLO(page,visit,out){
 for(const lang of ['ko','en']){
  await visit(lang+'/lorebook-ordering.html');
  assert.equal(await page.locator('[data-stlo-preview]').count(),ids.length);
  assert.deepEqual(await page.locator('[data-stlo-preview]').evaluateAll(xs=>xs.map(x=>x.dataset.stloPreview)),ids,lang+' document order');
  assert.deepEqual(await page.locator('[data-stlo-guide-tab]').evaluateAll(xs=>xs.map(x=>x.dataset.stloGuideTab)),Object.keys(tabOrder),lang+' tab hierarchy');
  for(const [tab,expected] of Object.entries(tabOrder)){
   const section=page.locator('[data-stlo-guide-tab="'+tab+'"]');
   assert.deepEqual(await section.locator('[data-stlo-preview]').evaluateAll(xs=>xs.map(x=>x.dataset.stloPreview)),expected,lang+' '+tab+' misplaced panel');
  }
  assert.equal(await page.locator('[data-stlo-preview="advanced"] [data-sf="j:tendency"]').count(),0);
  assert.equal(await page.locator('[data-stlo-preview="group"] [data-sf="b:Memory:exclude"]').count(),0);
  assert.equal(await page.locator('[data-stlo-preview="cap"] .sg-total').count(),1);
  for(const id of ids){const p=page.locator('[data-stlo-preview="'+id+'"]');assert.equal(await p.count(),1,lang+'/'+id);assert.ok((await p.innerText()).trim().length>10,lang+'/'+id+' empty');}
  assert.equal(await page.locator('article.doc img').count(),0);
  assert.equal(await page.locator('.guide-showcase,.settings-fold').count(),0);
  assert.equal(await page.locator('[data-stlo-preview]:not([data-stlo-preview="quick"]) [role=tab]').count(),0,lang+' repeated global tabs');
  assert.equal(await page.locator('[data-stlo-preview="vector"] [data-book]').count(),1);
  assert.equal(await page.locator('[data-stlo-preview="vector"] [data-sf="b:Memory:protect"]').count(),0);
  assert.equal(await page.locator('[data-stlo-preview="tendency"] [data-sf="j:recent"]').count(),0);
  assert.equal(await page.locator('[data-stlo-preview="connection"] [data-sf="j:budget"]').count(),0);
  assert.equal(await page.locator('[data-stlo-preview="partial"] [data-sf="j:tendency"]').count(),0);
  assert.ok(await page.locator('.sg-hint,.sg-notes p').evaluateAll(xs=>xs.every(x=>parseFloat(getComputedStyle(x).fontSize)>=15)));
  assert.ok(await page.locator('.sg-view').evaluateAll(xs=>xs.every(x=>getComputedStyle(x).maxHeight==='none')));
  assert.equal(await page.locator('.sg-example .sg-structured-notes').count(),17,lang+' missing structured explanations');
  assert.equal(await page.locator('#stlo-protection .sg-option').count(),4,lang+' protection options');
  assert.equal(await page.locator('#stlo-cap .sg-option').count(),5,lang+' budget units');
  assert.equal(await page.locator('#stlo-tendency .sg-option').count(),5,lang+' tendencies and bonus');
  assert.equal(await page.locator('.sg-feature-icon').count(),18,lang+' feature headings');
  assert.ok(await page.locator('.sg-structured-notes p,.sg-option-label').evaluateAll(xs=>xs.every(x=>parseFloat(getComputedStyle(x).fontSize)>=15)),lang+' small reading text');
  await checkBookAlignment(page,'[data-stlo-preview=budget]','desktop');
  await checkBookAlignment(page,'[data-stlo-preview=book-jev]','desktop');
 }
 await visit('ko/lorebook-ordering.html');
 const p=id=>page.locator('[data-stlo-preview="'+id+'"]');
 const b=(q,a)=>q.locator('[data-st="'+a+'"]');
 const f=(q,a)=>q.locator('[data-sf="'+a+'"]');
 const d=(q,a)=>q.locator('details[data-fold="'+a+'"]>summary');
 await b(p('quick'),'open').click();assert.equal(await p('quick').locator('[role=tab]').count(),3);
 await b(p('quick'),'tab:jev').click();
 const scopeSection=p('quick').locator('.sg-character');
 const scopeHelp=scopeSection.locator('.sg-info');
 assert.equal(await scopeSection.locator('strong').innerText(),'Jev 사용');
 assert.doesNotMatch(await scopeSection.innerText(),/모든 1:1 채팅/);
 assert.equal(await scopeHelp.locator('div').isVisible(),false);
 await scopeHelp.locator('summary').click();
 assert.equal(await scopeHelp.locator('div').isVisible(),true);
 assert.match(await scopeHelp.innerText(),/모든 1:1 채팅에 적용/);
 await scopeHelp.locator('summary').click();
 await b(p('quick'),'tab:report').click();assert.match(await p('quick').innerText(),/예산 보고서/);
 // Recommendation previews are opt-in, cancelable, and never activate Jev.
 const quick=p('quick');await b(quick,'tab:budget').click();
 assert.equal(await quick.locator('.sg-title [data-st="recommend"]').count(),1);
 assert.equal(await quick.locator('.sg-title [data-st="debug"]').count(),1);
 await b(quick,'tab:jev').click();await b(quick,'recommend').click();
 assert.ok(await quick.locator('.sg-recommend-panel').isVisible());
 await b(quick,'recommend-cancel').click();await b(quick,'tab:budget').click();
 const compact=await quick.locator('.sg-window').evaluate(el=>({height:el.getBoundingClientRect().height,viewport:innerHeight,footer:el.querySelector('.sg-footer').getBoundingClientRect().bottom,bottom:el.getBoundingClientRect().bottom}));
 assert.ok(compact.height<=compact.viewport*.8+2&&compact.footer<=compact.bottom+1,JSON.stringify(compact));
 assert.equal(await quick.locator('.sg-footer [data-st="save"]').count(),1);
 await b(quick,'recommend').click();await f(quick,'withoutSloth').check();
 const preview=quick.locator('.sg-recommend-panel');
 assert.equal(await preview.getByText('Nexus',{exact:true}).count(),0);
 assert.equal(await preview.getByText('Memory',{exact:true}).count(),0);
 await b(quick,'recommend-cancel').click();assert.equal(await f(quick,'globalPercent').inputValue(),'25');
 await b(quick,'recommend').click();await f(quick,'withoutSloth').uncheck();
 assert.match(await preview.innerText(),/6,400/);assert.equal(await preview.getByText('Nexus',{exact:true}).count(),1);
 assert.equal(await preview.locator('.sg-recommend-options>div').count(),6);
 const help=preview.locator('.sg-recommend-heading .sg-info');
 assert.equal(await help.locator('div').isVisible(),false);await help.locator('summary').click();assert.match(await help.innerText(),/글자 수 제한 없이/);await help.locator('summary').click();
 await b(quick,'recommend-apply').click();assert.equal(await f(quick,'globalPercent').inputValue(),'20');
 assert.equal(await f(quick,'globalCap').inputValue(),'22000');assert.equal(await f(quick,'b:Nexus:cap').inputValue(),'6000');
 assert.equal(await f(quick,'b:Memory:cap').inputValue(),'6000');assert.equal(await f(quick,'b:World:mode').inputValue(),'none');
 await b(quick,'tab:jev').click();await d(quick,'injection').click();
 assert.equal(await f(quick,'j:budget').inputValue(),'6400');assert.equal(await f(quick,'j:on').isChecked(),false);
 assert.equal(await b(quick,'close').innerText(),'닫기');
 await b(quick,'close').click();
 const closePrompt=quick.locator('.sg-close-prompt');
 assert.equal(await closePrompt.isVisible(),true);
 assert.equal(await b(quick,'close-save').innerText(),'저장 후 닫기');
 assert.equal(await b(quick,'close-confirm').innerText(),'저장 없이 닫기');
 assert.equal(await b(quick,'close-cancel').innerText(),'계속 편집');
 const checkCloseLayout=async()=>assert.ok(await closePrompt.evaluate(el=>{
  const rect=s=>el.querySelector(s).getBoundingClientRect();
  const a=rect('[data-st="close-save"]'),b=rect('[data-st="close-confirm"]'),c=rect('[data-st="close-cancel"]'),style=getComputedStyle(el.querySelector('[data-st="close-cancel"]'));
  return Math.abs(a.top-b.top)<=2&&a.right<=b.left+1&&c.top>=Math.max(a.bottom,b.bottom)-1&&c.left<=a.left+2&&c.right>=b.right-2&&c.height>=30&&style.backgroundColor==='rgba(0, 0, 0, 0)'&&parseFloat(style.borderTopWidth)===0;
 }),'close prompt action layout');
 await checkCloseLayout();
 const oldViewport=page.viewportSize();
 await page.setViewportSize({width:390,height:844});await checkCloseLayout();await page.setViewportSize(oldViewport);
 await b(quick,'close-cancel').click();assert.equal(await closePrompt.count(),0);assert.equal(await f(quick,'j:budget').inputValue(),'6400');
 await b(quick,'close').click();await page.keyboard.press('Escape');assert.equal(await closePrompt.count(),0);
 await b(quick,'close').click();await b(quick,'close-confirm').click();await b(quick,'open').click();await b(quick,'tab:budget').click();
 assert.equal(await f(quick,'globalPercent').inputValue(),'25');assert.equal(await f(quick,'globalCap').inputValue(),'0');
 await b(quick,'recommend').click();await f(quick,'withoutSloth').check();await b(quick,'recommend-apply').click();await b(quick,'save').click();
 assert.equal(await f(quick,'b:Nexus:mode').inputValue(),'none');assert.equal(await f(quick,'b:Memory:cap').inputValue(),'2000');
 await b(quick,'close').click();assert.equal(await b(quick,'close-confirm').count(),0);await b(quick,'open').click();
 assert.equal(await f(quick,'globalPercent').inputValue(),'10');
 assert.equal(await f(quick,'globalCap').inputValue(),'10000');
 await b(quick,'tab:jev').click();assert.equal(await f(quick,'j:budget').inputValue(),'3200');
 await f(quick,'j:budget').fill('3500');
 await b(quick,'tab:budget').click();await f(quick,'globalCap').fill('9000');
 await b(quick,'tab:report').click();await b(quick,'close').click();await b(quick,'close-save').click();
 await b(quick,'open').click();await b(quick,'tab:budget').click();assert.equal(await f(quick,'globalCap').inputValue(),'9000');
 await b(quick,'tab:jev').click();assert.equal(await f(quick,'j:budget').inputValue(),'3500');
 await b(quick,'close').click();assert.equal(await closePrompt.count(),0);await b(quick,'open').click();

 const cap=p('cap');await f(cap,'b:Memory:mode').selectOption('percent');assert.match(await cap.locator('[data-conversion=Memory]').innerText(),/2,000/);
 await f(cap,'b:Memory:cap').fill('50');assert.match(await cap.locator('[data-conversion=Memory]').innerText(),/4,000/);
 await f(cap,'b:Memory:mode').selectOption('context');assert.match(await cap.locator('[data-conversion=Memory]').innerText(),/8,000/);await f(cap,'b:Memory:mode').selectOption('percent');assert.match(await cap.locator('[data-conversion=Memory]').innerText(),/4,000/);
 await f(cap,'b:Memory:mode').selectOption('ignore');assert.equal(await f(cap,'b:Memory:cap').count(),0);
 assert.match(await cap.locator('[data-conversion=Memory]').innerText(),/제외/);
 const list=p('list');assert.ok(await b(list,'remove:Nexus').isDisabled());
 await b(list,'remove:NPC').click();assert.equal(await list.locator('[data-book=NPC]').count(),0);
 await f(list,'all').check();await f(list,'add').selectOption('Weave');await b(list,'add').click();assert.equal(await list.locator('[data-book=Weave]').count(),1);
 await b(list,'reorder:Weave').click();assert.equal(await list.locator('[data-book]').nth(2).getAttribute('data-book'),'Weave');
 const protect=p('protection');await protect.locator('[data-sf="b:Memory:protect"][value=exempt]').check();assert.match(await protect.locator('.sg-comparison').innerText(),/6,000 t/);assert.match(await protect.locator('.sg-comparison').innerText(),/5,000 t/);
 const conn=p('connection');await f(conn,'j:on').check();await f(conn,'j:connection').selectOption('direct');await b(conn,'key-save').click();await b(conn,'key-test').click();assert.match(await conn.locator('.sg-view').innerText(),/연결 테스트 결과/);await b(conn,'save').click();assert.match(await conn.locator('.sg-view').innerText(),/저장 완료/);
 const inject=p('injection');await inject.locator('[data-sf="j:scope"][value=adaptive]').check();assert.equal(await f(inject,'j:threshold').inputValue(),'56000');
 const vector=p('vector');await f(vector,'b:Memory:threshold').fill('0.8');await f(vector,'b:Memory:threshold').press('Tab');assert.equal(await vector.locator('.sg-comparison .sg-proof.yes').count(),1);
 const group=p('group');await b(group,'group-add:Memory').click();await f(group,'b:Memory:groupId:0').selectOption('sirius');await f(group,'b:Memory:groupPriority:0').selectOption('5');await f(group,'speaker').selectOption('sirius');assert.match(await group.locator('.sg-comparison').innerText(),/적용 우선 점수: 5/);await f(group,'b:Memory:only').check();await f(group,'speaker').selectOption('peter');assert.match(await group.locator('.sg-comparison').innerText(),/Memory 제외/);
 const tendency=p('tendency');await f(tendency,'j:tendency').selectOption('strict');assert.equal(await tendency.locator('.sg-comparison .sg-proof.yes').count(),1);await f(tendency,'j:bonus').check();assert.equal(await tendency.locator('.sg-comparison .sg-proof.yes').count(),2);await f(tendency,'j:bonus').uncheck();await f(tendency,'j:tendency').selectOption('cautious');assert.equal(await tendency.locator('.sg-comparison .sg-proof.yes').count(),2);
 const adaptive=p('adaptive');assert.match(await adaptive.locator('.sg-comparison').innerText(),/검색 후보 \+ 기억 단서/);await f(adaptive,'j:vectors').uncheck();assert.match(await adaptive.locator('.sg-comparison').innerText(),/전체 적격 항목 판정/);
 const partial=p('partial');await f(partial,'j:partial').check();assert.match(await partial.locator('.sg-comparison').innerText(),/필요한 원문 문단/);const excerpt=await partial.locator('.sg-comparison .sg-reader').innerText();assert.match(excerpt,/벽난로/);assert.match(excerpt,/중요한 결정/);assert.match(excerpt,/\[…\]/);assert.doesNotMatch(excerpt,/장작/);await f(partial,'j:loreLimit').fill('500');await f(partial,'j:loreLimit').press('Tab');assert.match(await partial.locator('.sg-comparison').innerText(),/원문 전체/);assert.match(await partial.locator('.sg-comparison .sg-reader').innerText(),/장작/);
 const prompts=p('prompts');await b(prompts,'prompt-save-as').click();await f(prompts,'j:promptName').fill('Marauders');await f(prompts,'j:promptBody').fill('Select memories related to promises.');await b(prompts,'prompt-confirm').click();assert.match(await f(prompts,'j:prompt').locator('option:checked').innerText(),/Marauders/);await b(prompts,'prompt-delete').click();await b(prompts,'prompt-confirm').click();assert.equal(await f(prompts,'j:prompt').inputValue(),'builtin');
 const report=p('report-jev');await b(report,'entry:promise').click();assert.match(await report.locator('.sg-reader').innerText(),/Timeline/);await d(report,'ai').click();assert.match(await report.innerText(),/18,200/);
 const debug=p('debug');await b(debug,'debug').click();assert.match(await debug.locator('.sg-debug pre').innerText(),/STLO/);
 assert.equal(await p('budget').locator('[data-conversion=Memory]').innerText(),'2,000 토큰','panel state leaked');
 if(out){await p('cap').screenshot({path:out+'/stlo-budget.png'});await p('connection').screenshot({path:out+'/stlo-jev.png'});await p('report-jev').screenshot({path:out+'/stlo-report.png'});}
 console.log('STLO PASS: 19 bilingual panels in native Budget → Jev recall → Search results order, with focused controls and interaction checks');
}
async function checkSTLOMobile(page,base,out){
 for(const lang of ['ko','en']){
  await page.goto(base+lang+'/lorebook-ordering.html');await page.locator('[data-stlo-preview="budget"] .sg-window').waitFor();
  assert.deepEqual(await page.locator('[data-stlo-preview]').evaluateAll(xs=>xs.map(x=>x.dataset.stloPreview)),ids,lang+' mobile document order');
  await checkBookAlignment(page,'[data-stlo-preview=budget]','mobile');await checkBookAlignment(page,'[data-stlo-preview=book-jev]','mobile');
  const bad=await page.locator('[data-stlo-preview],.sg-structured-notes').evaluateAll(xs=>xs.filter(x=>x.scrollWidth>x.clientWidth+3).map(x=>x.dataset.stloPreview||x.closest('.sg-example')?.id));
  assert.ok(await page.locator('.sg-option').evaluateAll(xs=>xs.every(x=>getComputedStyle(x).display==='block')),lang+' mobile option list should stack');
  assert.deepEqual(bad,[],lang+' mobile STLO overflow');
 }
 if(out)await page.locator('[data-stlo-preview=budget]').screenshot({path:out+'/stlo-mobile.png'});
}
module.exports={checkSTLO,checkSTLOMobile};
if(require.main===module){(async()=>{const {chromium}=require('playwright'),fs=require('node:fs');const out='qa-screenshots';fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});try{const base=process.env.SITE_URL||'http://localhost:8765/';const ctx=await browser.newContext({viewport:{width:1440,height:900}}),page=await ctx.newPage(),errors=[];page.on('pageerror',err=>errors.push(err.message));const visit=async path=>{const r=await page.goto(base+path,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);await page.locator('[data-stlo-preview] .sg-window').first().waitFor()};await checkSTLO(page,visit,out);await page.setViewportSize({width:390,height:844});await visit('ko/lorebook-ordering.html');await checkBookAlignment(page,'[data-stlo-preview=budget]','mobile');await checkBookAlignment(page,'[data-stlo-preview=book-jev]','mobile');await visit('en/lorebook-ordering.html');await checkBookAlignment(page,'[data-stlo-preview=budget]','mobile');await visit('ko/lorebook-ordering.html');assert.equal(await page.locator('[data-stlo-preview]').evaluateAll(xs=>xs.filter(x=>x.scrollWidth>x.clientWidth+3).length),0,'mobile overflow');await page.locator('[data-stlo-preview=budget]').screenshot({path:out+'/stlo-mobile.png'});assert.deepEqual(errors,[],'browser errors');}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});}
