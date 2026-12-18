const assert=require('node:assert/strict');
async function checkCharacterProfile(page){
 const gallery=page.locator('[data-character-gallery]'),track=page.locator('[data-gallery-track]'),prev=page.locator('[data-gallery-prev]'),next=page.locator('[data-gallery-next]');
 const width=page.viewportSize().width,mobile=width<=920;
 const geom=await page.evaluate(()=>{
  const g=document.querySelector('.character-gallery').getBoundingClientRect(),h=document.querySelector('.character-profile>.character-heading').getBoundingClientRect();
  return {g:{x:g.x,y:g.y,r:g.right,w:g.width},h:{x:h.x,y:h.y,b:h.bottom},font:getComputedStyle(document.querySelector('.character-heading h1')).fontFamily,overflow:document.documentElement.scrollWidth-innerWidth}
 });
 assert.match(geom.font,/Georgia/);
 assert.ok(mobile?geom.h.b<=geom.g.y+1:geom.g.r<=geom.h.x+1,'responsive profile placement');
 assert.ok(geom.overflow<=3,'profile fits viewport');
 assert.equal(await gallery.getAttribute('data-active-index'),'0');
 const thumbs=page.locator('[data-gallery-thumb]'),count=await page.locator('[data-gallery-slide]').count();
 assert.equal(await thumbs.count(),count,'one thumbnail per image');
 assert.equal(await thumbs.first().getAttribute('aria-pressed'),'true');
 assert.ok(await thumbs.evaluateAll(xs=>xs.every(el=>el.querySelector('img').getAttribute('src').includes('/previews/'))),'use optimized preview images');
 if(!mobile){
  assert.equal(await gallery.getAttribute('data-gallery-layout'),'stacked');
  assert.equal(await prev.isVisible(),false,'desktop navigation arrows hidden');
  assert.equal(await thumbs.first().isVisible(),false,'desktop thumbnails hidden');
  assert.equal(await track.getAttribute('tabindex'),null,'desktop normal link keyboard navigation');
  const frames=await page.locator('[data-gallery-slide] .image-link').evaluateAll(els=>els.map(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,left:el.getBoundingClientRect().left,width:el.clientWidth,height:el.clientHeight,w:Number(el.firstElementChild.getAttribute('width')),h:Number(el.firstElementChild.getAttribute('height'))})));
  for(let i=0;i<frames.length;i++){
   const f=frames[i];assert.ok(Math.abs(f.height-f.width*f.h/f.w)<3,'desktop photo keeps natural aspect ratio');
   if(i>0){assert.ok(f.top>frames[i-1].bottom,'desktop photos stack vertically');assert.ok(Math.abs(f.left-frames[0].left)<1,'same gallery column')}
  }
  // All stacked images remain zoomable and individually downloadable, including the final photo.
  await page.locator('[data-gallery-slide] .image-link').last().click();
  await page.waitForFunction(()=>document.querySelector('#zoom-dialog').open&&document.querySelector('#zoom-image').naturalWidth>0);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.character-image a.image-download[download]').count(),count);
  return;
 }
 assert.equal(await gallery.getAttribute('data-gallery-layout'),'carousel');
 assert.ok(await thumbs.first().evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('[data-gallery-track]').getBoundingClientRect().bottom-1),'thumbnails below the large image');

 const waitIndex=async i=>page.waitForFunction(i=>{
  const t=document.querySelector('[data-gallery-track]');
  return document.querySelector('[data-character-gallery]').dataset.activeIndex===String(i)&&Math.abs(t.scrollLeft-i*t.clientWidth)<2;
 },i);
 assert.equal(await prev.isDisabled(),true);
 await next.click();await waitIndex(1);
 assert.equal(await thumbs.nth(1).getAttribute('aria-pressed'),'true');
 assert.equal(await prev.isDisabled(),false);
 // Native touch swipe on mobile and mouse drag on desktop, preserving click-to-zoom.
 const link=page.locator('[data-gallery-slide="1"] .image-link');
 await link.scrollIntoViewIfNeeded();
 const box=await link.boundingBox(),x=box.x+box.width*.32,y=Math.max(68,Math.min(page.viewportSize().height-68,box.y+box.height*.38));
 if(await page.evaluate(()=>navigator.maxTouchPoints>0)){
  const session=await page.context().newCDPSession(page);
  try{
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   for(let i=1;i<=10;i++){
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+box.width*.51*i/10,y}]});
    await page.waitForTimeout(17);
   }
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }finally{await session.detach()}
 }else{
  await page.mouse.move(x,y);await page.mouse.down();
  await page.mouse.move(x+box.width*.51,y,{steps:12});await page.mouse.up();
 }
 await waitIndex(0);
 assert.equal(await thumbs.first().getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('#zoom-dialog').evaluate(e=>e.open),false,'swiping must not open zoom');
 await track.focus();await track.press('End');await waitIndex((await page.locator('[data-gallery-slide]').count())-1);
 assert.equal(await next.isDisabled(),true);
 assert.equal(await thumbs.last().getAttribute('aria-pressed'),'true');
 await thumbs.first().click();await waitIndex(0);
 await thumbs.last().click();await waitIndex(count-1);
 assert.equal(await thumbs.last().getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('[data-gallery-thumb][aria-pressed=true]').count(),1);
 await thumbs.last().press('Home');await waitIndex(0);

 assert.equal(await prev.isDisabled(),true);
}
async function checkProfileContent(context,base){
 // Synthetic content only inside this test page: no unfinished descriptions or greetings are published.
 const {characterPage,characterEntries}=await import('./character-gallery.mjs');
 const entry=characterEntries.find(e=>e.slug==='character-cedric-diggory');
 const fixture={...entry,description:{en:'Profile information for regression testing.'},sheet:{en:'Character sheet <tag>.'},greetings:{en:[{title:'First scene',text:'First greeting\nSecond line.'},{title:'Alternate scene',text:'Alternate greeting.'}]}};
 const markup=characterPage(fixture,'en');
 const page=await context.newPage();
 try{
  for(const lang of ['ko','en']){
   const index=await page.request.get(base+lang+'/search.json');
   assert.equal(index.status(),200);
   const search=await index.json();
   for(const e of characterEntries.filter(e=>!e.release)){
    await page.goto(base+lang+'/'+e.slug+'.html',{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('.character-intro,.character-download,.character-greetings,.character-info').count(),0,'Unreleased character exposes images only');
    const item=search.find(x=>x.slug===e.slug);
    assert.ok(item,'Unreleased page is still searchable by name');
    assert.equal(item.description,'','Unreleased profile must not leak in search');
    assert.equal(item.text,[e.en||e.ko,e.en,e.ko,'Harry Potter AU'].filter(Boolean).join(' '),'Unreleased card text must not leak in search');
   }
   for(const e of characterEntries.filter(e=>e.release)){
    await page.goto(base+lang+'/'+e.slug+'.html',{waitUntil:'domcontentloaded'});
    const speech=page.locator('.character-dialogue');
    assert.ok(await speech.count()>0,'Published greeting speech is highlighted');
    assert.ok(await page.locator('.character-greeting-panel .character-copy').evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.fontSize)>=16&&parseFloat(s.lineHeight)/parseFloat(s.fontSize)>=1.9}),'roomy reading typography');
    assert.ok(await speech.first().evaluate(el=>{const m=getComputedStyle(el).backgroundColor.match(/rgba\(.*?, ([\d.]+)\)$/);return m&&Number(m[1])>0&&Number(m[1])<=.12}),'dialogue highlight remains subtle');
    assert.equal(await page.locator('.character-download').getAttribute('href'),'../'+e.cardFile);
    const zip=await page.request.get(new URL('../'+e.cardFile,page.url()).href);
    assert.equal(zip.status(),200);assert.equal((await zip.body()).subarray(0,2).toString(),'PK');
    if(e.release==='Tom_Riddle'){
     assert.equal(await page.locator('.character-dateline').count(),1);
     assert.equal(await page.locator('.character-thought').count(),1);
     assert.equal(await page.locator('.character-thought').evaluate(el=>getComputedStyle(el).fontStyle),'italic');
     assert.equal(await page.locator('.character-thought').evaluate(el=>getComputedStyle(el).fontSynthesisStyle),'auto','allow italic synthesis for Korean fonts');
     assert.ok(await page.locator('.character-thought').evaluate(el=>['rgb(229, 208, 168)','rgb(121, 95, 53)'].includes(getComputedStyle(el).color)),'champagne thought color');
    }
   }
  }
  const published=new Set(characterEntries.map(e=>e.release).filter(Boolean));
  for(const name of ['Tom_Riddle','Bellatrix_Black','Remus_Lupin','Cedric_Diggory','Draco_Malfoy','Denebola_Malfoy']){
   if(published.has(name))continue;
   const removed=await page.request.get(base+'assets/characters/harry-potter/packs/'+name+'.zip');
   assert.equal(removed.status(),404,'Withdrawn ZIP must not be publicly downloadable: '+name);
  }
  await page.goto(base+'en/character-cedric-diggory.html',{waitUntil:'domcontentloaded'});
  await page.locator('#main').evaluate((el,html)=>el.innerHTML=html,markup);
  await page.addScriptTag({url:base+'assets/character-profile.js'});
  assert.equal((await page.locator('.character-intro .character-description').innerText()).trim(),fixture.description.en);
  assert.equal(await page.locator('.character-info').getAttribute('open'),null);
  await page.locator('.character-info summary').click();
  assert.equal((await page.locator('.character-info .character-copy').innerText()).trim(),fixture.sheet.en);
  assert.equal(await page.locator('.character-info .character-copy tag').count(),0,'uploaded text must be escaped');
  const tabs=page.locator('.character-greeting-tab'),panels=page.locator('.character-greeting-panel');
  assert.equal(await tabs.count(),2);assert.equal(await panels.nth(0).isVisible(),true);assert.equal(await panels.nth(1).isVisible(),false);
  await tabs.nth(1).click();assert.equal(await panels.nth(0).isVisible(),false);assert.equal((await panels.nth(1).innerText()).trim(),'Alternate greeting.');
  await tabs.nth(1).press('ArrowLeft');assert.equal(await panels.nth(0).isVisible(),true);
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'),'true');
  const targets=[page.locator('.character-info summary'),page.locator('.character-greeting-panel .character-copy p').first(),tabs.first()];
  const size=locator=>locator.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  const baseline=await Promise.all(targets.map(size)),toggle=page.locator('#guide-font-toggle');
  await toggle.click();await page.locator('#guide-font-range').press('End');
  for(let i=0;i<targets.length;i++)assert.ok(Math.abs(await size(targets[i])-baseline[i]*1.5)<.1,'profile information and greeting tab text scales');
  await page.locator('#guide-font-reset').click();await page.keyboard.press('Escape');
 }finally{await page.close()}
}
module.exports={checkCharacterProfile,checkProfileContent};
