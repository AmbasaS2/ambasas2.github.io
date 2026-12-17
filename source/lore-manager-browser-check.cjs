const assert=require('node:assert/strict');
const ids=["quick","theme","mac","blackberry","ebook","antique","window","shelf","search","book-search","tags","card","timeline","world","people","contents","continuous","page","reader","settings","translation","ai-edit","bulk","integrated","bulk-edit","tokens","backup","restore","export","reset"];
const themeIds=new Set(['mac','blackberry','ebook','antique']);
async function showTheme(page,id){
 if(themeIds.has(id)){
  const tab=page.locator('[data-guide-theme="'+id+'"]');
  await tab.click();
  await page.locator('[data-guide-theme-pane="'+id+'"]:not([hidden])').waitFor();
 }
}
const settingsIds=new Set(['settings','translation','bulk','integrated','bulk-edit','tokens','backup','restore','export','reset']);
async function assertPreviewTheme(fr,mode){
 await fr.locator('html[data-theme="'+mode+'"]').waitFor({state:'attached'});
 const result=await fr.locator('body').evaluate(body=>{
  const rgb=value=>(value.match(/[\d.]+/g)||[]).slice(0,3).map(Number);
  const luminance=value=>{const a=rgb(value).map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});return a[0]*.2126+a[1]*.7152+a[2]*.0722};
  const s=getComputedStyle(body),bg=luminance(s.backgroundColor),fg=luminance(s.color);
  const input=body.querySelector('#slb-provider')||body.querySelector('#lm-extension-toggle')||body.querySelector('.lm-panel');
  const inputBg=input?luminance(getComputedStyle(input).backgroundColor):null;
  return {scheme:getComputedStyle(document.documentElement).colorScheme,bg,fg,inputBg,contrast:(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)};
 });
 assert.equal(result.scheme,mode);
 assert.ok(mode==='light'?result.bg>.55:result.bg<.18,mode+' preview canvas '+JSON.stringify(result));
 assert.ok(result.contrast>=4.5,mode+' preview text contrast '+JSON.stringify(result));
}
async function checkLoreManager(page,visit,out){
 for(const lang of ['ko','en']){
  await visit(lang+'/lore-manager.html');
  assert.equal(await page.locator('iframe[data-lm-preview]').count(),ids.length,lang+' panel count');
  assert.deepEqual(await page.locator('iframe[data-lm-preview]').evaluateAll(xs=>xs.map(x=>x.dataset.lmPreview)),ids,lang+' theme-first document order');
  assert.equal(await page.locator('article.doc img').count(),0);
  assert.equal(await page.locator('#preview-library-shelf').count(),1);
  assert.equal(await page.locator('[data-guide-theme-pane]:not([hidden])').count(),1,lang+' only one library theme visible');
  for(const id of ids){
   await showTheme(page,id);
   const iframe=page.locator('iframe[data-lm-preview="'+id+'"]');
   await iframe.scrollIntoViewIfNeeded();const fr=iframe.contentFrame();
   await fr.locator('html[data-ready="true"]').waitFor({timeout:15000,state:'attached'});
   await assertPreviewTheme(fr,await page.locator('html').getAttribute('data-theme'));
   if(id==='quick'){
    await fr.locator('#lm-extension-toggle').waitFor();
    assert.equal(await fr.locator('#lm-open').isVisible(),false,lang+' opening menu should be closed');
    assert.ok((await iframe.boundingBox()).height<=360,lang+' quick preview has unused space');
   }else if(['bulk-edit','tokens'].includes(id))await fr.locator('#lm-editor #world_popup').waitFor();
   else if(settingsIds.has(id))await fr.locator('#slb-ai-tools').waitFor();
   else await fr.locator('#slb-library-overlay .slb-library-shell').waitFor();
   if(id==='world'||id==='contents'){
    const toc=fr.locator('[data-action="world-toc-toggle"]');
    assert.equal(await toc.getAttribute('aria-expanded'),'false');
    const search=fr.locator('#slb-library-search');
    assert.equal(await search.isVisible(),true);
    const original=await search.boundingBox();
    await search.focus();
    const focused=await search.boundingBox();
    assert.ok(Math.abs(original.x-focused.x)<=1&&Math.abs(original.y-focused.y)<=1);
    await toc.click();
    assert.equal(await fr.locator('.slb-library-order-select').isVisible(),true);
    await toc.click();
    assert.equal(await fr.locator('[data-action="reader-entry-next"]').isVisible(),true);
    await toc.click();
    const entries=fr.locator('.slb-library-index-item');
    await entries.nth(1).click();
    assert.equal(await fr.locator('.slb-library-index-paper > *').count(),1);
    assert.equal(await fr.locator('.slb-library-detail-world').getAttribute('data-uid'),await entries.nth(1).getAttribute('data-uid'));
    await toc.click();
    const menu=fr.locator('.slb-library-book-meta summary');
    await menu.click();
    assert.equal(await fr.locator('#slb-library-book-type').isVisible(),true);
    assert.equal(await fr.locator('.slb-library-book-counts').isVisible(),true);
    assert.equal(await fr.locator('#slb-library-reader-memory-view').isVisible(),false);
    await menu.click();
   }
   if(id==='card'){
    const cards=fr.locator('#slb-library-catalog-contents [data-action="entry"]');
    const n=await cards.count();
    assert.ok(n>0);
    assert.equal(await cards.first().isVisible(),true);
    assert.equal(await fr.locator('.slb-library-detail').count(),0);
    await cards.first().click();
    assert.equal(await cards.count(),n);
    assert.equal(await fr.locator('.slb-library-detail').count(),1);
    assert.equal(await cards.first().getAttribute('aria-current'),'true');
    await fr.locator('[data-action="catalog-back"]').click();
    assert.equal(await fr.locator('.slb-library-detail').count(),0);
    await cards.first().click();
   }
   if(['card','world','contents','page'].includes(id)){
    const borders=await fr.locator('.slb-library-reader-frame :is(.slb-library-catalog-toc,.slb-library-diary-toc,.slb-library-index-layout,.slb-library-index,.slb-library-clean-list)').evaluateAll(els=>els.map(el=>{
     const s=getComputedStyle(el);return [s.borderTopWidth,s.borderRightWidth,s.borderBottomWidth,s.borderLeftWidth];
    }));
    assert.ok(borders.flat().every(w=>w==='0px'),JSON.stringify(borders));
   }
   if(id==='world'||id==='contents'){
    const gap=await fr.locator('.slb-library-reader-inner').evaluate(e=>e.querySelector('.slb-library-detail-head h3').getBoundingClientRect().top-e.querySelector('#slb-library-world-contents').getBoundingClientRect().bottom);
    assert.ok(gap>=0&&gap<=18,'heading gap '+gap);
   }
   if(id==='page'){
    const count=fr.locator('.slb-library-entry-stepper > span');
    assert.equal(await count.count(),1);
    assert.equal(await fr.locator('.slb-library-diary-page-number,.slb-library-diary-pager > span').count(),0);
    assert.equal(await fr.locator('.slb-library-diary-pager > button').count(),4);
    const before=await count.textContent();
    await fr.locator('.slb-library-diary-pager [data-action="diary-next"]').click();
    assert.notEqual(await count.textContent(),before);
    await fr.locator('.slb-library-entry-stepper [data-action="reader-entry-prev"]').click();
    assert.equal(await count.textContent(),before);
   }
   if(['people','world','contents','page','card'].includes(id)){
    if(id==='people'){
     await fr.locator('[data-action="entry"]').first().click();
     assert.equal(await fr.locator('[data-action="people-back"],.slb-library-person-back').count(),0);
     const toc=fr.locator('[data-action="people-toc-toggle"]');
     await toc.click();
     assert.equal(await fr.locator('#slb-library-people-contents').isVisible(),true);
     await toc.click();
     await fr.locator('[data-action="settings"]').click();
     await fr.locator('#slb-library-theme-mode').selectOption('ebook');
     await fr.locator('#slb-library-overlay[data-library-theme="ebook"]').waitFor();
     if(await fr.locator('#slb-library-theme-mode').isVisible())await fr.locator('[data-action="settings"]').click();
     const padding=await fr.locator('.slb-library-reader-frame').evaluate(el=>[getComputedStyle(el).padding,getComputedStyle(el.querySelector('.slb-library-ebook-paper')).padding,getComputedStyle(el.querySelector('.slb-library-reader-inner')).padding]);
     assert.deepEqual(padding,['0px','0px','4px 6px']);
    }
    const stepper=fr.locator('.slb-library-entry-stepper');
    await stepper.waitFor();
    const overlay=fr.locator('#slb-library-overlay');
    const previous=await overlay.evaluate(el=>el.style.getPropertyValue('--slb-font-scale'));
    try{
     for(const scale of [.9,1.25]){
      await overlay.evaluate((el,n)=>el.style.setProperty('--slb-font-scale',String(n)),scale);
      const sizes=await stepper.evaluate(el=>{
       const font=n=>parseFloat(getComputedStyle(n).fontSize);
       const label=el.parentElement.querySelector('.slb-library-toc-label,.slb-library-catalog-toc summary');
       return {count:font(el.querySelector('span')),label:label?font(label):null,arrows:[...el.querySelectorAll('button')].map(b=>[font(b.querySelector('i')),getComputedStyle(b).borderTopWidth])};
      });
      assert.ok(Math.abs(sizes.count-11*scale)<.05,JSON.stringify(sizes));
      if(sizes.label!==null)assert.ok(Math.abs(sizes.label-sizes.count)<.05,JSON.stringify(sizes));
      assert.ok(sizes.arrows.every(([size,border])=>Math.abs(size-11*scale*.85)<.05&&border==='0px'),JSON.stringify(sizes));
     }
    }finally{await overlay.evaluate((el,value)=>el.style.setProperty('--slb-font-scale',value),previous);}
   }
   if(id==='reader'){
    const language=fr.locator('[data-action="book-language"]');
    assert.equal(await language.locator('.fa-language').count(),1);
    assert.equal(await language.getAttribute('aria-pressed'),'true');
    await language.click();assert.equal(await language.getAttribute('aria-pressed'),'false');
    await language.click();assert.equal(await language.getAttribute('aria-pressed'),'true');
    assert.equal(await fr.locator('[data-action="toggle-view"]').count(),0);
    await fr.locator('.slb-library-entry-meta').first().waitFor();
    assert.match(await fr.locator('.slb-library-entry-meta').first().textContent(),/UID \d+/);
    assert.ok(await fr.locator('.slb-library-dialogue').count()>0);
    const more=fr.locator('[data-action="more-tools"]').first();
    assert.ok(await more.evaluate(node=>!!node.closest('.slb-library-detail-head,.slb-library-memory-record-heading,.slb-library-diary-heading')));
    await more.click();
    const open=fr.locator('[data-action="lore-settings"]');
    assert.equal(await open.textContent(),lang==='ko'?'발동 설정':'Activation settings');
    await open.click();
    const dialog=fr.locator('.slb-library-lore-dialog');
    await dialog.waitFor();
    assert.equal(await dialog.locator('.slb-library-lore-translation').count(),2);
    assert.ok((await dialog.boundingBox()).width<=430);
    const tabs=dialog.getByRole('tab');
    assert.equal(await dialog.locator('.slb-library-lore-tabs button').count(),3);
    await dialog.locator('.slb-library-lore-help-button').click();
    const help=fr.locator('.slb-library-lore-help-dialog');
    assert.equal(await help.locator('.slb-library-lore-help-section').count(),3);
    assert.equal(await help.locator('dt > i.fa-solid').count(),27);
    assert.equal(await help.locator('dt').count(),27);
    assert.equal(await fr.locator('.slb-library-breadcrumb').count(),0);
    assert.equal(await fr.locator('.slb-library-reader-book-tags .slb-library-book-meta').count(),1);
    const scrollbar=loc=>loc.evaluate(el=>getComputedStyle(el).scrollbarColor);
    const palette=await scrollbar(fr.locator('.slb-library-screen-scroll'));
    assert.equal(await scrollbar(dialog.locator('.slb-library-lore-scroll')),palette);
    assert.equal(await scrollbar(help.locator('.slb-library-lore-help-scroll')),palette);
    await help.locator('[role="tab"]').nth(1).click();
    assert.equal(await help.locator('.slb-library-lore-help-section:visible dt').count(),7);
    assert.match(await help.locator('.slb-library-lore-help-section:visible').textContent(),/200%/);
    await help.locator('[role="tab"]').nth(2).click();
    assert.equal(await help.locator('.slb-library-lore-help-section:visible dt').count(),3);
    assert.match(await help.locator('.slb-library-lore-help-section:visible').textContent(),/OR.*AND.*NOT/);
    await help.locator('.slb-library-cover-dismiss').click();
    assert.equal(await help.count(),0);
    await dialog.locator('[data-lore-field="position"]').selectOption('1');
    await tabs.nth(1).click();
    await dialog.locator('[data-lore-field="group"]').fill('demo group');
    await tabs.nth(2).click();
    await dialog.getByLabel(lang==='ko'?'페르소나':'Persona',{exact:true}).selectOption('example.png');
    await dialog.locator('.slb-library-lore-rule select').first().selectOption('required');
    await dialog.locator('[data-lore-field="trigger-continue"]').check();
    await dialog.locator('.slb-library-cover-save').click();
    await dialog.waitFor({state:'detached'});
    await more.click();await open.click();
    await dialog.waitFor();await tabs.nth(2).click();
    assert.equal(await dialog.locator('.slb-library-lore-rule select').first().inputValue(),'required');
    await tabs.nth(1).click();
    assert.equal(await dialog.locator('[data-lore-field="group"]').inputValue(),'demo group');
    await dialog.locator('[data-action="cover-cancel"]').last().click();
    await dialog.waitFor({state:'detached'});
   }
  }
 }
 await visit('ko/lore-manager.html');
 const get=async id=>{await showTheme(page,id);const iframe=page.locator('iframe[data-lm-preview="'+id+'"]');await iframe.scrollIntoViewIfNeeded();const fr=iframe.contentFrame();await fr.locator('html[data-ready="true"]').waitFor({state:'attached'});return fr};
 const quick=await get('quick');await quick.locator('#lm-extension-toggle').click();await quick.locator('#lm-open').click();await quick.locator('[data-action="select-book"][data-book="Nexus"]').waitFor();await quick.locator('[data-action="select-book"][data-book="Nexus"]').click();await quick.locator('.slb-library-reader-frame').waitFor();
 const shelf=await get('shelf');await shelf.locator('[data-action="settings"]').click();await shelf.locator('#slb-library-theme-mode').selectOption('blackberry');await shelf.locator('#slb-library-overlay[data-library-theme="blackberry"]').waitFor();await shelf.locator('[data-action="settings"]').click();
 await shelf.locator('[data-action="select-book"][data-book="Memory"]').click();await shelf.locator('.slb-library-memory-record').first().waitFor();await shelf.locator('.slb-library-book-meta summary').click();await shelf.locator('#slb-library-reader-memory-view').selectOption('page');if(await shelf.locator('.slb-library-book-tag-picker').isVisible())await shelf.locator('.slb-library-book-meta summary').click();await shelf.locator('[data-action="diary-next"]').first().click();await shelf.locator('[data-action="minimize"]').click();await shelf.locator('[data-action="restore"]').click();await shelf.locator('.slb-library-shell').waitFor();
 const search=await get('search');const searchField=search.locator('#slb-library-shelf-search');
 await searchField.fill('초콜릿');assert.equal(await search.locator('[data-action="global-result"]').count(),0);
 // A newly initialized guide preview must not steal keyboard focus from an active search.
 await searchField.focus();
 await page.evaluate(()=>{const source=document.querySelector('iframe[data-lm-preview="book-search"]');const frame=document.createElement('iframe');frame.id='lm-focus-regression';frame.src=source.src;frame.style.cssText='position:fixed;left:-10000px;top:0;width:460px;height:650px';document.body.append(frame)});
 try {
  await page.frameLocator('#lm-focus-regression').locator('html[data-ready="true"]').waitFor({state:'attached'});
  assert.ok(await page.evaluate(()=>document.activeElement===document.querySelector('iframe[data-lm-preview="search"]')),'background preview stole search focus');
  await page.keyboard.press('Enter');
  await search.locator('[data-action="global-result"]').first().click();
  await search.locator('.slb-library-reader-frame').waitFor();
 } finally {await page.evaluate(()=>document.querySelector('#lm-focus-regression')?.remove());}
 const tags=await get('tags');
 const star=tags.locator('[data-action="heading-favorite"]');
 await star.click();assert.equal(await star.getAttribute('aria-pressed'),'true');await star.click();assert.equal(await star.getAttribute('aria-pressed'),'false');
 await tags.locator('.slb-library-book-meta summary').click();
 const tagField=tags.locator('.slb-library-book-tag-field');
 assert.deepEqual(await tagField.locator('button').allTextContents(),['저장','관리']);
 assert.ok(await tagField.evaluate(el=>{const b=[...el.querySelectorAll('button')].map(x=>x.getBoundingClientRect());return b.length===2&&Math.abs(b[0].top-b[1].top)<1&&b[0].height===b[1].height&&b[0].right<=b[1].left}));
 await tagField.locator('[data-action="manage-tags"]').click();
 await tags.locator('.slb-library-tag-manage-row[data-tag="Memory"] [data-action="tag-rename"]').click();
 await tags.locator('.slb-library-tag-rename-input').fill('Memory QA');
 await tags.locator('[data-action="tag-rename-save"]').click();
 await tags.locator('.slb-library-tag-manage-row[data-tag="Memory QA"]').waitFor();
 await tags.locator('[data-action="manage-tags"]').click();
 await tags.locator('.slb-library-reader-book-title').click();
 assert.equal(await tags.locator('.slb-library-book-meta').getAttribute('open'),null);
 const leaf=await get('book-search');
 await leaf.locator('#slb-library-search').waitFor();
 await leaf.locator('#slb-library-search').fill('letter');await leaf.locator('#slb-library-search').press('Enter');
 const theme=await get('theme');
 if(!await theme.locator('#slb-library-settings-panel').isVisible())await theme.locator('[data-action="settings"]').click();
 await theme.locator('#slb-library-font-scale').waitFor({state:'visible'});
 await theme.locator('#slb-library-font-scale').evaluate(el=>{el.value='115';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));});
 assert.equal(await theme.locator('#slb-library-font-scale').inputValue(),'115');
 await theme.locator('[data-action="quick-guide"]').click();
 await theme.locator('dialog [data-guide-active="shelf"]').waitFor();
 assert.match(await theme.locator('dialog .ag-body').innerText(),/글씨 크기/);
 await theme.locator('dialog').getByRole('button',{name:'닫기',exact:true}).click();
 const reader=await get('reader');await reader.locator('[data-action="more-tools"]').first().click();await reader.locator('[data-action="edit"]').first().click();await reader.locator('.slb-library-editor-text').fill('수정한 기록');await reader.locator('[data-action="save-edit"]').click();await reader.locator('.slb-library-prose').filter({hasText:'수정한 기록'}).first().waitFor();
 const timeline=await get('timeline');await timeline.locator('[data-action="memory-toggle-full"]').first().click();await timeline.locator('.slb-library-memory-expanded:not([hidden])').first().waitFor();
 for(const theme of ['mac','blackberry','ebook','antique']){const frame=await get(theme);await frame.locator('#slb-library-overlay[data-library-theme="'+theme+'"]').waitFor();await page.locator('iframe[data-lm-preview="'+theme+'"]').screenshot({path:out+'/lore-manager-'+theme+'.png'})}
 const settings=await get('settings');await settings.locator('#slb-settings-tab-translation').click();await settings.locator('#slb-provider').selectOption('google');assert.equal(await settings.locator('#slb-provider').inputValue(),'google');
 await settings.locator('#slb-settings-guide').click();
 await settings.locator('dialog [data-guide-active="start"]').waitFor();
 await settings.locator('dialog [data-guide-page="shelf"]').click();
 assert.match(await settings.locator('dialog .ag-body').innerText(),/태그 선택/);
 // The settings preview can grow to 740px while the guide is open.
 await page.locator('iframe[data-lm-preview="settings"]').evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
 await settings.locator('dialog').getByRole('button',{name:'닫기',exact:true}).click();
 await settings.locator('[data-settings-group="translation-basic"] .slb-settings-info').click();
 await settings.locator('.lm-help').first().waitFor();
 await settings.locator('[data-settings-group="translation-basic"] .slb-settings-info').click();
 const initialTheme=await page.locator('html').getAttribute('data-theme');
 const flipTheme=initialTheme==='dark'?'light':'dark';
 const mac=await get('mac'),blackberry=await get('blackberry');
 const skinState=await mac.locator('.slb-library-shell').evaluate(x=>getComputedStyle(x).backgroundColor);
 const berryState=await blackberry.locator('.slb-library-shell').evaluate(x=>getComputedStyle(x).backgroundColor);
 await page.locator('#theme').click();
 for(const fr of [settings,quick,mac,blackberry])await assertPreviewTheme(fr,flipTheme);
 assert.equal(await settings.locator('#slb-provider').inputValue(),'google','theme switch reset translation setting');
 assert.equal(await mac.locator('.slb-library-shell').evaluate(x=>getComputedStyle(x).backgroundColor),skinState,'native Mac skin changed');
 assert.equal(await blackberry.locator('.slb-library-shell').evaluate(x=>getComputedStyle(x).backgroundColor),berryState,'native BlackBerry skin changed');
 if(out)await page.locator('iframe[data-lm-preview="settings"]').screenshot({path:out+'/lore-manager-settings-'+flipTheme+'.png'});
 await page.locator('#theme').click();await assertPreviewTheme(settings,initialTheme);
 if(out)await page.locator('iframe[data-lm-preview="settings"]').screenshot({path:out+'/lore-manager-settings-'+initialTheme+'.png'});await settings.locator('#slb-settings-tab-data').click();await settings.locator('#slb-backup-now').click();await settings.locator('.slb-backup-row').first().waitFor();
 const bulk=await get('bulk');assert.equal(await bulk.locator('[data-settings-group="translation-basic"]').isVisible(),false);await bulk.locator('#slb-translate-book').click();await bulk.locator('dialog [name="book:Nexus"]').check();const start=bulk.locator('dialog').getByRole('button',{name:'번역 시작'});assert.ok(await start.evaluate(b=>{const r=b.getBoundingClientRect(),d=b.closest('dialog').getBoundingClientRect();return r.width>0&&r.height>0&&r.top>=d.top&&r.bottom<=d.bottom&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}),'Bulk translation action is clipped');await page.locator('iframe[data-lm-preview="bulk"]').evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));await start.click();await bulk.locator('#slb-bulk-status').filter({hasText:'완료'}).waitFor();
 const restore=await get('restore');await restore.locator('[data-lm-action="copy:0"]').click();await restore.locator('dialog [name="name"]').fill('Memory restored QA');await page.locator('iframe[data-lm-preview="restore"]').evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));await restore.locator('dialog').getByRole('button',{name:'확인'}).click();await restore.locator('#lm-backup-book option').filter({hasText:'Memory restored QA'}).waitFor({state:'attached'});
 const tokens=await get('tokens');await tokens.locator('#slb-token-strip').waitFor();assert.equal(await tokens.locator('#slb-ai-tools').isVisible(),false);
 console.log('LORE MANAGER PASS: native frames, search, theme, edit, translation, backup and settings');
}
async function checkMobile(page,base,out){
 for(const lang of ['ko','en']){
  await page.goto(base+lang+'/lore-manager.html');
  assert.deepEqual(await page.locator('iframe[data-lm-preview]').evaluateAll(xs=>xs.map(x=>x.dataset.lmPreview)),ids,lang+' mobile theme-first order');
  await showTheme(page,'ebook');
  assert.equal(await page.locator('[data-guide-theme-pane]:not([hidden])').count(),1);
  const iframe=page.locator('iframe[data-lm-preview="quick"]');await iframe.scrollIntoViewIfNeeded();
  const quick=iframe.contentFrame();await quick.locator('html[data-ready="true"]').waitFor({state:'attached'});
  const mode=await page.locator('html').getAttribute('data-theme');await assertPreviewTheme(quick,mode);
  await page.locator('#theme').click();await assertPreviewTheme(quick,mode==='dark'?'light':'dark');
  await page.locator('#theme').click();await assertPreviewTheme(quick,mode);
  await quick.locator('#lm-extension-toggle').click();await quick.locator('#lm-open').click();
  const shell=quick.locator('.slb-library-shell');await shell.waitFor();
  assert.ok(await shell.evaluate(x=>{const r=x.getBoundingClientRect();return r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}),lang+' mobile library bounds');
  await quick.locator('[data-action="select-book"][data-book="Nexus"]').click();await quick.locator('.slb-library-reader-frame').waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),lang+' mobile guide width');
 }
 if(out)await page.locator('iframe[data-lm-preview="quick"]').screenshot({path:out+'/lore-manager-mobile-open.png'});
}
module.exports={checkLoreManager,checkMobile};
