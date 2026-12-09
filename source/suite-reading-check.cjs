const assert=require('node:assert/strict');
const pages=['sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager'];
async function checkReading(page,visit,mobile=false){
 for(const lang of ['ko','en'])for(const slug of pages){
  await visit(lang+'/'+slug+'.html');
  const doc=page.locator('article.doc.suite-reading');
  await doc.waitFor();
  assert.equal(await doc.locator('.suite-jump').count(),1,slug+' task navigation');
  const missing=await doc.locator('.suite-jump a').evaluateAll(xs=>xs.filter(x=>!document.getElementById(decodeURIComponent(x.hash.slice(1)))).map(x=>x.hash));
  assert.deepEqual(missing,[],slug+' navigation targets');
  if(slug==='memory-books'){
   const auto=doc.locator('.suite-jump a[href="#preview-memory-side"]'),side=doc.locator('.suite-jump a[href="#preview-memory-side-config"]');
   assert.equal(await auto.count(),1);assert.equal(await side.count(),1);
   assert.match(await auto.innerText(),lang==='ko'?/자동 수집/:/Automatic collection/);
   assert.match(await side.innerText(),lang==='ko'?/사이드 프롬프트/:/Side Prompts/);
  }
  assert.ok(await doc.locator('.suite-outcome').count()>=3,slug+' core workflow summaries');
  assert.ok(await doc.locator('.suite-reading-notes p').evaluateAll(xs=>xs.every(x=>parseFloat(getComputedStyle(x).fontSize)>=15)),slug+' readable notes');
  if(slug==='memory-books'||slug==='lorebook-ordering'){
   const d=doc.locator('.suite-tech-detail').first();assert.equal(await d.getAttribute('open'),null);
   await d.locator('summary').click();assert.ok(await d.locator('.suite-tech-body').isVisible());await d.locator('summary').click();
  }
  if(slug==='lore-manager'){
   assert.equal(await doc.locator('[data-guide-theme-pane]:not([hidden])').count(),1);
   await doc.locator('[data-guide-theme="blackberry"]').click();
   assert.equal(await doc.locator('[data-guide-theme-pane="blackberry"]').getAttribute('hidden'),null);
   assert.equal(await doc.locator('[data-guide-theme-pane]:not([hidden])').count(),1);
   await doc.locator('[data-guide-theme="blackberry"]').press('ArrowRight');
   assert.equal(await doc.locator('[data-guide-theme="ebook"]').getAttribute('aria-selected'),'true');
   await page.evaluate(()=>{location.hash='lm-antique'});
   await doc.locator('[data-guide-theme-pane="antique"]:not([hidden])').waitFor();
  }
  if(mobile){
   const bad=await doc.locator('.suite-jump,.suite-reading-notes,.suite-outcome,.suite-theme-compare').evaluateAll(xs=>xs.filter(x=>x.getClientRects().length&&x.scrollWidth>x.clientWidth+3).map(x=>x.className));
   assert.deepEqual(bad,[],lang+'/'+slug+' reading overflow');
  }
 }
 console.log('SUITE READING PASS: five bilingual guides; task links, preserved examples, technical disclosures, theme comparison'+(mobile?' on mobile':''));
}
module.exports={checkReading};
