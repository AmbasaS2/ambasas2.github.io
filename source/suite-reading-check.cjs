const assert=require('node:assert/strict');
const pages=['sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager','konggomul-talk','folio','map','phrase-desk'];
async function checkReading(page,visit,mobile=false){
 for(const lang of ['ko','en'])for(const slug of pages){
  await visit(lang+'/'+slug+'.html');
  const doc=page.locator('article.doc.suite-reading');
  await doc.waitFor();
  assert.equal(await doc.locator('.suite-jump').count(),1,slug+' task navigation');
  const missing=await doc.locator('.suite-jump a').evaluateAll(xs=>xs.filter(x=>!document.getElementById(decodeURIComponent(x.hash.slice(1)))).map(x=>x.hash));
  assert.deepEqual(missing,[],slug+' navigation targets');
  if(['konggomul-talk','folio','map','phrase-desk'].includes(slug)){
   const count={'konggomul-talk':8,folio:8,map:8,'phrase-desk':9}[slug];
   const features={'konggomul-talk':'data-kong-preview',folio:'data-folio-preview',map:'data-map-preview','phrase-desk':'data-phrase-preview'}[slug];
   assert.equal(await doc.locator('.suite-jump a').count(),count,slug+' jump links');
   await doc.locator('.suite-reading-feature ['+features+']').first().waitFor({state:'attached'});
   assert.ok(await doc.locator('.suite-reading-feature').count()>10,slug+' contextual panels');
   if(slug==='folio'){
    const manage=doc.locator('.suite-jump a[href="#folio-character-manage"]');
    assert.equal(await manage.count(),1,lang+' character/persona management shortcut');
    assert.match(await manage.innerText(),lang==='ko'?/캐릭터.*페르소나 관리/:/Manage characters and personas/);
    for(const id of ['character-manage','persona-manage'])assert.equal(await doc.locator('[data-folio-preview="'+id+'"]').count(),1,lang+' '+id+' preview');
    const personaNotes=doc.locator('#folio-persona-manage + .fg-persona-notes');
    assert.equal(await personaNotes.count(),1,lang+' persona guide notes');
    assert.deepEqual(await personaNotes.locator('.suite-note-group').evaluateAll(xs=>xs.map(x=>x.querySelectorAll('.suite-option').length)),[6,5,4],lang+' persona guide option groups');
    assert.equal(await personaNotes.locator('.suite-option').first().evaluate(x=>getComputedStyle(x).display),mobile?'block':'grid',lang+' persona guide responsive layout');
    assert.match(await personaNotes.innerText(),lang==='ko'?/자동 원문 반영 OFF/:/Original sync OFF/);
    assert.match(await personaNotes.innerText(),/1\.4\.0/);
    await doc.locator('[data-folio-preview="quick"] .folio-grid').waitFor();
    assert.equal(await doc.locator('[data-folio-common]').count(),1);
    assert.equal(await doc.locator('[data-folio-preview="quick"] .folio-grid').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),3);
    const d=doc.locator('.suite-standalone-detail');
    assert.equal(await d.count(),1);assert.equal(await d.getAttribute('open'),null);
    await d.locator('summary').click();assert.ok(await d.locator('.suite-tech-body').isVisible());await d.locator('summary').click();
   }
   if(slug==='map'){
    await doc.locator('[data-map-preview="quick"] .mp-canvas').waitFor();
    assert.equal(await doc.locator('[data-map-common]').count(),1);
    assert.equal(await doc.locator('[data-map-preview="search-person"] .mp-canvas').count(),0);
   }
   if(slug==='phrase-desk'){
    const quiz=doc.locator('#phrase-quiz').locator('..'),practice=doc.locator('#phrase-practice').locator('..');
    assert.equal(await quiz.locator('[data-phrase-preview="practice"]').count(),0);
    assert.equal(await practice.locator('[data-phrase-preview="quiz"]').count(),0);
    await doc.locator('[data-phrase-preview="calendar"] .pg-workspace').waitFor();
    assert.equal(await doc.locator('[data-phrase-preview="calendar"] .pd-notebook').count(),0);
    assert.equal(await doc.locator('.pg-note-steps li').count(),5);
   }
  }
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
 console.log('SUITE READING PASS: nine bilingual guides; task links, preserved examples, technical disclosures, theme comparison'+(mobile?' on mobile':''));
}
module.exports={checkReading};
