const assert=require('node:assert/strict');
const pages=['konggomul-talk','map','phrase-desk','folio','sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager','iriver-theme'];
const size=async el=>el.evaluate(x=>parseFloat(getComputedStyle(x).fontSize));
const state=page=>page.locator('html').getAttribute('data-guide-font-scale');
async function checkGuideFont(page,visit,mobile=false){
 const toggle=page.locator('#guide-font-toggle'),range=page.locator('#guide-font-range'),panel=page.locator('#guide-font-panel'),reset=page.locator('#guide-font-reset');
 await visit('ko/index.html');
 assert.equal(await toggle.count(),1);
 assert.equal(await state(page),'100');
 await toggle.click();await page.locator('#guide-font-plus').click();
 assert.equal(await state(page),'110');
 await page.locator('a.lang').click();
 assert.equal(await state(page),'110','font preference survives language change');
 await visit('en/folio.html');
 assert.equal(await state(page),'110','font preference survives page change');
 await page.reload({waitUntil:'domcontentloaded'});
 assert.equal(await state(page),'110','font preference survives reload');
 await toggle.click();await reset.click();await page.keyboard.press('Escape');
 assert.equal(await state(page),'100');assert.equal(await panel.isVisible(),false);
 for(const lang of ['ko','en'])for(const slug of pages){
  await visit(lang+'/'+slug+'.html');
  assert.equal(await toggle.count(),1,slug+' font button');
  assert.equal(await page.locator('.top-tools .lang + #guide-font-control').count(),1,slug+' font button next to language');
  const title=page.locator('.article-title h1');
  const heading=page.locator('article.doc h2,article.doc h3').first();
  const paragraph=page.locator('article.doc p').filter({hasText:/\S/}).first();
  const note=page.locator('.suite-reading-notes p').first();
  const targets=[title,heading,paragraph];if(await note.count())targets.push(note);
  const baseline=await Promise.all(targets.map(size));
  const pv=page.locator('[data-kong-preview],[data-folio-preview],[data-map-preview],[data-phrase-preview],[data-memory-preview],[data-stlo-preview],[data-wii-preview],iframe[data-lm-preview],#iriver-preview').first();
  const previewSize=await pv.count()?await size(pv):null;
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'),'true');
  await range.press('End');
  assert.equal(await state(page),'150',slug+' max text size');
  assert.equal(await page.locator('#guide-font-value').innerText(),'150%');
  for(let i=0;i<targets.length;i++){
   const actual=await size(targets[i]);assert.ok(Math.abs(actual-baseline[i]*1.5)<.1,slug+' text size '+baseline[i]+' -> '+actual);
  }
  if(previewSize!==null)assert.equal(await size(pv),previewSize,slug+' preview typography unchanged');
  assert.ok(await panel.evaluate(x=>{const r=x.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}),slug+' text-size popover fits viewport');
  if(mobile){
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),lang+'/'+slug+' enlarged text overflow');
   assert.ok(await page.locator('.top-inner').evaluate(x=>x.scrollWidth<=x.clientWidth+2),slug+' mobile header overflow');
  }
  await reset.click();assert.equal(await state(page),'100');
  assert.equal(await size(title),baseline[0],slug+' reset returns original text size');
  await page.keyboard.press('Escape');
  assert.equal(await panel.isVisible(),false);
 }
 if(mobile){
  const original=page.viewportSize();await page.setViewportSize({width:320,height:740});
  await visit('en/folio.html');await toggle.click();await range.press('End');
  assert.ok(await page.locator('.top-inner').evaluate(x=>x.scrollWidth<=x.clientWidth+2),'320px English header overflow');
  assert.ok(await panel.evaluate(x=>{const r=x.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1}),'320px popover overflow');
  await reset.click();await page.keyboard.press('Escape');if(original)await page.setViewportSize(original);
 }
 console.log('GUIDE FONT PASS: bilingual sitewide controls, scale, reset, persistence, preview isolation'+(mobile?' and mobile widths':''));
}
module.exports={checkGuideFont};
