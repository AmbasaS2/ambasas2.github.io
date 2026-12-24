const assert=require('node:assert/strict');
const slugs=['konggomul-talk','map','phrase-desk','folio','chat-kit','sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager'];
async function checkGuideUpdates(page,base){
 for(const lang of ['ko','en']){
  for(const slug of slugs){
   const other=lang==='ko'?'en':'ko';
   let response=await page.goto(base+lang+'/'+slug+'-updates.html',{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,lang+'/'+slug+' updates');
   const tab=page.locator('.guide-page-tabs');
   assert.equal(await tab.locator('a[aria-current="page"]').getAttribute('href'),slug+'-updates.html');
   assert.equal(await tab.locator('a').first().getAttribute('href'),slug+'.html');
   assert.equal(await page.locator('.top-tools .lang').getAttribute('href'),'../'+other+'/'+slug+'-updates.html');
   assert.equal(await page.locator('article.guide-updates-doc').count(),1);
   assert.equal(await page.locator('script[src*="complete-showcase"],script[src*="folio-guide-v1"],script[src*="guide-showcase"]').count(),0,'no guide simulation loaded');
   assert.ok(await page.locator('.guide-updates-doc').innerText());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'updates overflow '+lang+'/'+slug);
   if(slug==='sloth-guide')assert.equal(await page.locator('.guide-suite-updates a').count(),4);
   else assert.ok(await page.locator('.guide-update-entry').count()>0);
   // Every existing manual has the exact preserved URL with a real update tab.
   response=await page.goto(base+lang+'/'+slug+'.html',{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200);
   assert.equal(await tab.locator('a[aria-current="page"]').getAttribute('href'),slug+'.html');
   assert.equal(await tab.locator('a').last().getAttribute('href'),slug+'-updates.html');
  }
  await page.goto(base+lang+'/folio.html',{waitUntil:'domcontentloaded'});
  const panel=page.locator('[data-folio-preview="filter"]');
  const searchExamples=await page.locator('#folio-filter > .fg-hint').textContent();
  assert.match(searchExamples,/Remus/);
  assert.match(searchExamples,/Letter/);
  assert.match(searchExamples,/1\.20/);
  assert.equal(await page.locator('[data-cpf="globalSearchEnabled"],.fg-filter-search-setting,.folio-global-search-setting').count(),0);
  assert.equal(await panel.locator('.folio-search-mode').count(),1);
  assert.equal(await panel.locator('.folio-search-mode [aria-hidden="true"]').textContent(),'');
  assert.equal(await panel.locator('.folio-search-wrap > .folio-search-icon').count(),0);
  assert.equal(await panel.locator('.folio-search-wrap').evaluate(el=>el.children.length),2);
  assert.deepEqual(await panel.locator('.folio-search-mode').evaluate(el=>{
   const style=getComputedStyle(el),icon=el.firstElementChild,iconStyle=getComputedStyle(icon);
   const buttonBox=el.getBoundingClientRect(),iconBox=icon.getBoundingClientRect();
   const input=el.parentElement.querySelector('.folio-search'),inputBox=input?.getBoundingClientRect();
   const inside=Boolean(inputBox&&el.parentElement.classList.contains('folio-search-wrap')&&style.position==='absolute'&&
    buttonBox.left>=inputBox.left-.5&&buttonBox.right<=inputBox.left+parseFloat(getComputedStyle(input).paddingLeft)+.5&&
    buttonBox.top>=inputBox.top-.5&&buttonBox.bottom<=inputBox.bottom+.5&&parseFloat(style.borderTopWidth)===0);
   return [inside,style.backgroundColor,style.boxShadow,style.fontSize,iconStyle.fontSize,iconStyle.lineHeight,
    style.marginTop,style.marginBottom,Math.abs(iconBox.top+iconBox.height/2-buttonBox.top-buttonBox.height/2)<1];
  }),[true,'rgba(0, 0, 0, 0)','none','11px','11px','11px','0px','0px',true]);
  await panel.locator('[data-cpf="query"]').fill('Remus');
  const original=await panel.locator('.folio-card').count();
  assert.ok(original>0);
  await panel.locator('[data-cp="search-mode:chat"]').click();
  const query=panel.locator('[data-cpf="globalQuery"]');
  assert.equal(await panel.locator('.folio-grid').count(),0);
  assert.ok(await panel.locator('[data-cp="global-search-submit"]').isDisabled());
  assert.ok(await panel.locator('.folio-global-chat-prompt-detail').isVisible());
  assert.equal(await panel.locator('.folio-search-mode').count(),1);
  assert.deepEqual(await panel.locator('.folio-search-mode').evaluate(el=>{
   const style=getComputedStyle(el),icon=el.firstElementChild,iconStyle=getComputedStyle(icon);
   const buttonBox=el.getBoundingClientRect(),iconBox=icon.getBoundingClientRect();
   const input=el.parentElement.querySelector('.folio-search'),inputBox=input?.getBoundingClientRect();
   const inside=Boolean(inputBox&&el.parentElement.classList.contains('folio-search-wrap')&&style.position==='absolute'&&
    buttonBox.left>=inputBox.left-.5&&buttonBox.right<=inputBox.left+parseFloat(getComputedStyle(input).paddingLeft)+.5&&
    buttonBox.top>=inputBox.top-.5&&buttonBox.bottom<=inputBox.bottom+.5&&parseFloat(style.borderTopWidth)===0);
   return [inside,style.backgroundColor,style.boxShadow,style.fontSize,iconStyle.fontSize,iconStyle.lineHeight,
    style.marginTop,style.marginBottom,Math.abs(iconBox.top+iconBox.height/2-buttonBox.top-buttonBox.height/2)<1];
  }),[true,'rgba(0, 0, 0, 0)','none','11px','11px','11px','0px','0px',true]);
  await query.fill('Letter');
  assert.equal(await panel.locator('.folio-global-chat-row').count(),0,'typing does not search');
  await query.press('Enter');
  const results=panel.locator('.folio-global-chat-results');
  const rows=results.locator('.folio-global-chat-row');
  const pager=results.locator('.folio-pager');
  const status=pager.locator('.folio-page-status');
  const prev=pager.locator('[data-cp="global-prev"]'),next=pager.locator('[data-cp="global-next"]');
  const firstPage=await results.locator('.folio-global-chat-title').allTextContents();
  assert.equal(firstPage.length,5);
  assert.equal(await status.textContent(),'1 / 2');
  assert.ok(await prev.isDisabled());
  assert.ok(await panel.locator('.folio-global-chat-excerpt').first().isVisible());
  await next.click();
  assert.equal(await rows.count(),2);
  assert.equal(await status.textContent(),'2 / 2');
  assert.ok(await next.isDisabled());
  assert.ok((await results.locator('.folio-global-chat-title').allTextContents()).every(title=>!firstPage.includes(title)));
  await prev.click();
  assert.deepEqual(await results.locator('.folio-global-chat-title').allTextContents(),firstPage);
  await next.click();
  await query.fill('greenhouse');
  assert.equal(await rows.count(),0);
  await query.press('Enter');
  assert.equal(await rows.count(),1);
  assert.ok(await pager.isHidden());
  await query.fill('Letter');
  await query.press('Enter');
  assert.equal(await status.textContent(),'1 / 2');
  assert.deepEqual(await results.locator('.folio-global-chat-title').allTextContents(),firstPage);
  const geometry=await panel.locator('.folio-filter-controls').evaluate(el=>[el.getBoundingClientRect().right,Math.max(...[...el.querySelectorAll('button,input')].map(x=>x.getBoundingClientRect().right))]);
  assert.ok(geometry[1]<=geometry[0]+2,'chat search toolbar overflow '+geometry);
  await panel.locator('[data-cp="search-mode:char"]').click();
  assert.equal(await panel.locator('[data-cpf="query"]').inputValue(),'Remus');
  assert.equal(await panel.locator('.folio-card').count(),original);
  await panel.locator('[data-cp="search-mode:chat"]').click();
  await panel.locator('[data-cpf="globalQuery"]').fill('zzzz nonexistent');
  await panel.locator('[data-cp="global-search-submit"]').click();
  assert.equal(await panel.locator('.folio-global-chat-row').count(),0);
  await panel.locator('[data-cpf="globalQuery"]').fill('Letter');
  await panel.locator('[data-cp="global-search-submit"]').click();
  await next.click();
  await panel.locator('.folio-global-chat-row').first().click();
  assert.ok(await panel.locator('.fg-chat-screen').isVisible());
  await panel.locator('[data-cp="return-home"]').click();
  assert.equal(await panel.locator('[data-cpf="query"]').inputValue(),'Remus');
  await panel.locator('[data-cp="switch-mode"]').click();
  assert.equal(await panel.locator('.folio-search-mode').count(),0,'persona name mode unchanged');
  assert.ok(await panel.locator('.folio-search-wrap > .folio-search-icon').isVisible());
  await panel.locator('[data-cp="switch-mode"]').click();
  assert.equal(await panel.locator('.folio-search-mode').count(),1);
  assert.equal(await panel.locator('[data-cpf="query"]').inputValue(),'Remus');
  await panel.locator('[data-cp="search-mode:chat"]').click();
  await panel.locator('[data-cp="search-mode:char"]').click();
  assert.equal(await panel.locator('.folio-search-mode [aria-hidden="true"]').textContent(),'');
  assert.equal(await panel.locator('.folio-search-wrap > .folio-search-icon').count(),0);
  assert.equal(await panel.locator('[data-cpf="query"]').inputValue(),'Remus');
  await page.locator('.guide-page-tabs a').last().click();
  assert.ok(page.url().endsWith('/'+lang+'/folio-updates.html'));
  await page.locator('.guide-page-tabs a').first().click();
  assert.ok(page.url().endsWith('/'+lang+'/folio.html'));
 }
 console.log('PASS: bilingual guide update tabs and explicit Folio search previews, width '+await page.evaluate(()=>innerWidth));
}
module.exports={checkGuideUpdates};
