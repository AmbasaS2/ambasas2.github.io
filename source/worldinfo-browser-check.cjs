const assert=require('node:assert/strict');
const ids=['quick','chat','docked','reader','reasons','translation','settings','order','insight','excluded','report','commands','debug'];
async function check(page,visit,out){
 for(const lang of ['ko','en']){
  await visit(lang+'/worldinfo-info.html');
  assert.equal(await page.locator('[data-wii-preview]').count(),ids.length);
  for(const id of ids){const el=page.locator('[data-wii-preview="'+id+'"]');await el.locator('.wi-native').waitFor();assert.ok((await el.innerText()).trim().length>20,lang+'/'+id)}
  assert.equal(await page.locator('article.doc img').count(),0);
  for(const id of ['reader','settings','translation','reasons','order','insight','excluded','report','commands','debug'])assert.equal(await page.locator('[data-wii-preview="'+id+'"] .wi-chat').count(),0,lang+'/'+id+' unrelated chat');
  assert.equal(await page.locator('.suite-feature-heading').count(),13);
  assert.equal(await page.locator('#wii-settings + .suite-guide-notes .suite-option').count(),10);
  assert.ok(await page.locator('.suite-guide-hint,.suite-guide-notes p').evaluateAll(xs=>xs.every(x=>parseFloat(getComputedStyle(x).fontSize)>=15)),lang+' small guide text');
  assert.equal(await page.locator('[data-complete^="wii-"]').count(),0);
  assert.ok(await page.locator('#preview-wii-reader').count());
  assert.ok(await page.locator('#preview-wii-insight').count());
 }
 await visit('ko/worldinfo-info.html');
 const panel=id=>page.locator('[data-wii-preview="'+id+'"]');
 const book=p=>p.locator('[data-wi="book"]');
 const quick=panel('quick');await book(quick).click();
 assert.equal(await quick.locator('.wii-lore-row').count(),6);
 const date=quick.locator('[data-wi="entry:scene"] .stwii--title');
 assert.equal(await date.evaluate(el=>getComputedStyle(el).whiteSpace),'nowrap');
 await quick.locator('.wi-topbar strong').click();assert.equal(await quick.locator('.stwii--list-panel').count(),0);
 await book(quick).click({button:'right'});
 assert.equal(await quick.locator('[data-wi-field="splitDateTitle"]').isChecked(),false);
 assert.equal(await quick.locator('[data-wi-field="closeOutside"]').isChecked(),true);
 await quick.locator('[data-wi-field="splitDateTitle"]').check();
 await quick.locator('[data-wi-field="closeOutside"]').uncheck();
 await quick.locator('.wi-topbar strong').click();assert.ok(await quick.locator('.stwii--config-panel').isVisible());
 await book(quick).click();assert.equal(await date.locator('.stwii--date-meta').evaluate(el=>getComputedStyle(el).display),'block');
 assert.equal(await date.locator('.stwii--date-separator').evaluate(el=>getComputedStyle(el).display),'none');
 await quick.locator('.wi-topbar strong').click();assert.ok(await quick.locator('.stwii--list-panel').isVisible());
 await book(quick).click({button:'right'});await quick.locator('[data-wi-field="closeOutside"]').check();
 await quick.locator('.wi-topbar strong').click();assert.equal(await quick.locator('.stwii--config-panel').count(),0);
 await book(quick).click();
 await quick.locator('[data-wi="entry:scene"]').click();
 assert.match(await quick.locator('.stwii--reader-activation').innerText(),/Jev/);
 assert.match(await quick.locator('.stwii--reader-body').innerText(),/빌린 책|returned a book/);
 await quick.locator('[data-wi="injected"]').click();
 const excerpt=await quick.locator('.stwii--reader-body').innerText();
 assert.match(excerpt,/James apologized to Remus/);
 assert.match(excerpt,/next full moon/);
 assert.match(excerpt,/\[…\]/);
 assert.doesNotMatch(excerpt,/returned a book/);
 await quick.locator('[data-wi="injected"]').click();
 assert.match(await quick.locator('.stwii--reader-body').innerText(),/빌린 책|returned a book/);
 assert.ok(await quick.locator('[data-wi="open-library"]').isVisible());
 const reader=quick.locator('.stwii--reader-dialog');const readerBox=await reader.boundingBox(),chatBox=await quick.locator('.wi-chat').boundingBox();
 assert.ok(readerBox.width<=560.5);
 assert.ok(Math.abs(readerBox.x+readerBox.width/2-(chatBox.x+chatBox.width/2))<=2,'reader centered in chat');
 assert.equal(await reader.locator('[data-wi-drag="reader"]').count(),0);
 await quick.locator('[data-wi="close-reader"]').click();
 await book(quick).click({button:'right'});
 assert.ok(await quick.locator('.stwii--config-panel').isVisible());
 await quick.locator('[data-wi-field="original"]').check();
 await book(quick).click();await quick.locator('[data-wi="entry:scene"]').click();
 assert.match(await quick.locator('.stwii--reader-body').innerText(),/James apologized to Remus/);
 const chat=panel('chat');assert.equal(await book(chat).getAttribute('data-stwii--badge-count'),'0');
 await chat.locator('[data-wi-field="input"]').fill('도서관으로 가자.');
 await chat.locator('.wi-composer button').click();
 assert.equal(await book(chat).getAttribute('data-stwii--badge-count'),'6');
 await book(chat).click();
 await chat.locator('[data-wi-field="input"]').fill('다음 메시지');
 await chat.locator('.wi-composer button').click();
 assert.match(await chat.locator('.wi-messages').innerText(),/다음 메시지/);
 assert.equal(await chat.locator('.stwii--list-panel').count(),0);
 const dock=panel('docked');assert.ok(await dock.locator('.stwii--list-docked .stwii--dock-header .stwii--token-total').isVisible());
 await book(dock).click();assert.equal(await dock.locator('.stwii--list-docked').count(),0);
 await book(dock).click();assert.ok(await dock.locator('.stwii--list-docked').isVisible());
 await dock.locator('.wi-topbar strong').click();assert.equal(await dock.locator('.stwii--list-docked').count(),0);
 await book(dock).click();assert.ok(await dock.locator('.stwii--list-docked').isVisible());
 await book(dock).click({button:'right'});
 assert.equal(await dock.locator('[data-wi-field="drag"]').count(),0);
 await dock.locator('[data-wi-field="top"]').click();assert.equal(await dock.locator('.stwii--trigger-docked').count(),0);await book(dock).click();
 assert.ok(await dock.locator('.stwii--list-panel:not(.stwii--list-docked)').isVisible());
 const reasons=panel('reasons');await reasons.locator('[data-wi="entry:library"]').click();
 const activation=await reasons.locator('.stwii--reader-activation').innerText();assert.match(activation,/설정 벡터화/);assert.match(activation,/실제 발동.*키워드 일치/);
 const translation=panel('translation');await translation.locator('[data-wi-field="library"]').check();await book(translation).click();await translation.locator('[data-wi="entry:james"]').click();assert.match(await translation.locator('.wi-library-crumb').innerText(),/독립 서재/);const linked=translation.locator('iframe.wi-library-frame').contentFrame();await linked.locator('html[data-ready="true"]').waitFor({state:'attached',timeout:15000});await linked.locator('.slb-library-reader-frame').waitFor();assert.match(await linked.locator('.slb-library-shell').innerText(),/제임스 포터|James Potter/);
 const pageTheme=await page.locator('html').getAttribute('data-theme');
 await linked.locator('html[data-theme="'+pageTheme+'"]').waitFor({state:'attached'});
 await page.locator('#theme').click();
 await linked.locator('html[data-theme="'+(pageTheme==='dark'?'light':'dark')+'"]').waitFor({state:'attached'});
 assert.match(await linked.locator('.slb-library-shell').innerText(),/제임스 포터|James Potter/);
 await page.locator('#theme').click();await linked.locator('html[data-theme="'+pageTheme+'"]').waitFor({state:'attached'});
 const order=panel('order');assert.ok(await order.locator('.stwii--messages').isVisible());assert.ok(await order.locator('.stwii--note').isVisible());
 await book(order).click({button:'right'});await order.locator('[data-wi-field="group"]').check();await book(order).click();assert.equal(await order.locator('.stwii--messages').count(),0);
 const insight=panel('insight');
 assert.ok(await insight.locator('.stwii--insight-grid').isVisible());
 assert.equal(await insight.locator('[data-wi-evidence="yes"] .stwii--insight-entry').count(),6);
 await insight.locator('[data-wi-evidence="yes"] [data-wi-term]').first().click();
 assert.ok(await insight.locator('.stwii--insight-term-help:not([hidden])').isVisible());
 const excluded=panel('excluded');assert.match(await excluded.locator('[data-wi-evidence="no"]').innerText(),/프리셋에서 제외/);
 await excluded.locator('[data-wi-evidence="unknown"] [data-wi-term]').last().click();
 assert.match(await excluded.locator('.stwii--insight-term-help:not([hidden])').innerText(),/빠졌다는 뜻이 아닙니다/);
 const report=panel('report');assert.ok(await report.locator('.stwii-report-table').isVisible());
 await report.locator('.stwii-report-table td details summary').first().click();
 assert.match(await report.locator('.stwii-report-table').innerText(),/제임스 포터/);
 const commands=panel('commands');await commands.locator('[data-wi="command:/sloth-wi-triggered"]').click();assert.match(await commands.locator('.wi-output').innerText(),/Nexus/);
 await commands.locator('[data-wi="command:/sloth-wi-position-reset"]').click();assert.match(await commands.locator('.wi-output').innerText(),/초기화/);
 const debug=panel('debug');assert.match(await debug.locator('.wi-debug pre').innerText(),/verified: 6/);await debug.locator('[data-wi="close-debug"]').click();await debug.locator('[data-wi="debug"]').click();assert.match(await debug.locator('.wi-debug pre').innerText(),/verified: 6/);
 await insight.screenshot({path:out+'/worldinfo-insight.png'});await dock.screenshot({path:out+'/worldinfo-floating.png'});await reasons.screenshot({path:out+'/worldinfo-reader.png'});
 console.log('WORLDINFO PASS: bilingual 13 presets, settings, book, chat, docking, lore reader, translations, injection order, insight, evidence, keyword report, commands, debug');
}
async function checkMobile(page,base,out){
 for(const lang of ['ko','en']){
  await page.goto(base+lang+'/worldinfo-info.html');await page.locator('[data-wii-preview="quick"] .wi-native').waitFor();
  const q=page.locator('[data-wii-preview="quick"]'),b=q.locator('[data-wi="book"]');
  await b.click();let box=await q.locator('.stwii--list-panel').boundingBox(),frame=await q.locator('.wi-native').boundingBox();
  assert.ok(box.y>=frame.y-1&&box.x>=frame.x-1&&box.x+box.width<=frame.x+frame.width+1,lang+' list clipped');
  await b.click({button:'right'});box=await q.locator('.stwii--config-panel').boundingBox();frame=await q.locator('.wi-native').boundingBox();
  assert.ok(box.y>=frame.y-1&&box.x>=frame.x-1&&box.x+box.width<=frame.x+frame.width+1,lang+' settings clipped');
  const bad=await page.locator('.wi-native,.suite-guide-notes').evaluateAll(xs=>xs.filter(x=>x.scrollWidth>x.clientWidth+3).map(x=>x.closest('.wi-doc-example')?.id||x.className));
  assert.deepEqual(bad,[],lang+' WorldInfo mobile overflow');
 }
 if(out)await page.locator('[data-wii-preview="settings"]').screenshot({path:out+'/worldinfo-mobile-settings.png'});
}
module.exports={check,checkMobile};
if(require.main===module)(async()=>{
 const {chromium}=require('playwright'),fs=require('node:fs');
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 const base=process.env.SITE_URL||'http://127.0.0.1:8765/',out='qa-worldinfo';
 fs.mkdirSync(out,{recursive:true});const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});page.setDefaultTimeout(8000);
  page.on('pageerror',e=>errors.push(e.message));
  const visit=async p=>{const res=await page.goto(base+p,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200);await page.locator('main').waitFor()};
  await check(page,visit,out);
  for(const width of [390,320]){
   await page.setViewportSize({width,height:844});await visit('ko/worldinfo-info.html');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile page overflow '+width);
   const q=page.locator('[data-wii-preview="quick"]'),b=q.locator('[data-wi="book"]');
   await b.click();const box=await q.locator('.stwii--list-panel').boundingBox(),frame=await q.locator('.wi-native').boundingBox();
   assert.ok(box.y>=frame.y-1&&box.x>=frame.x-1&&box.x+box.width<=frame.x+frame.width+1,'floating list clipped '+width);
   await b.click({button:'right'});const c=await q.locator('.stwii--config-panel').boundingBox();const f=await q.locator('.wi-native').boundingBox();
   assert.ok(c.y>=f.y-1&&c.x>=f.x-1&&c.x+c.width<=f.x+f.width+1,'settings clipped '+width);
   await q.screenshot({path:out+'/worldinfo-mobile-'+width+'.png'});
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
