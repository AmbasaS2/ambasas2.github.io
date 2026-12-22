const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{inflateRawSync}=require('node:zlib');
// Confirm the downloadable ZIP retains the exact original card and the
// full-resolution PNGs in gallery order, never a WebP renamed as PNG.
const pngFile=im=>im.file.replace(/\.webp$/,'.png');
const pngHref=im=>'../assets/characters/harry-potter/downloads/'+pngFile(im);
function assertPng(bytes,im){
 assert.ok(bytes.length>24,'Nonempty PNG: '+im.file);
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a','Actual PNG signature: '+im.file);
 assert.equal(bytes.subarray(12,16).toString('ascii'),'IHDR');
 assert.equal(bytes.readUInt32BE(16),im.width,'Original PNG width: '+im.file);
 assert.equal(bytes.readUInt32BE(20),im.height,'Original PNG height: '+im.file);
}
function assertCharacterZip(bytes,entry){
 const root=path.resolve(__dirname,'..'),jsonName=entry.release+'.json';
 const expected=[[jsonName,path.join(root,'source','character-cards',jsonName),null],
  ...entry.images.map((im,i)=>[entry.release+'_'+String(i+1).padStart(2,'0')+'.png',path.join(root,'site','assets','characters','harry-potter','downloads',pngFile(im)),im])];
 let offset=0,firstPng;
 for(const [name,file,im] of expected){
  assert.equal(bytes.readUInt32LE(offset),0x04034b50,'ZIP local header '+name);
  const method=bytes.readUInt16LE(offset+8),compressed=bytes.readUInt32LE(offset+18),size=bytes.readUInt32LE(offset+22);
  const nameLen=bytes.readUInt16LE(offset+26),extraLen=bytes.readUInt16LE(offset+28),start=offset+30+nameLen+extraLen;
  assert.equal(bytes.subarray(offset+30,offset+30+nameLen).toString('utf8'),name);
  const payload=bytes.subarray(start,start+compressed);
  const actual=method===8?inflateRawSync(payload):payload;
  assert.ok(method===0||method===8);assert.equal(actual.length,size);
  if(im){
   assertPng(actual,im);
   if(!firstPng)firstPng=actual;
   // Pre-deployment and local builds have generated files; the public check
   // uses the PNG signature, dimensions and a real individual download below.
   if(fs.existsSync(file))assert.ok(actual.equals(fs.readFileSync(file)),'Exact generated PNG/download bytes for '+name);
  }else assert.ok(actual.equals(fs.readFileSync(file)),'Exact source card bytes for '+name);
  offset=start+compressed;
 }
 assert.equal(bytes.readUInt32LE(offset),0x02014b50,'No unexpected ZIP entries');
 return firstPng;
}
async function assertImageLinks(page,entry){
 const downloads=page.locator('.character-image a.image-download[download]');
 assert.deepEqual(await downloads.evaluateAll(els=>els.map(el=>el.getAttribute('href'))),entry.images.map(pngHref),'Full-size PNG links in gallery order');
 assert.deepEqual(await page.locator('.character-image img').evaluateAll(els=>els.map(el=>el.getAttribute('src').split('/').pop())),entry.images.map(im=>im.file),'WebP display assets remain unchanged');
}

if(require.main===module){
 import('./character-gallery.mjs').then(({characterEntries})=>{
  for(const e of characterEntries.filter(e=>e.release))assertCharacterZip(fs.readFileSync(path.join(__dirname,'..','site',e.cardFile)),e);
  console.log('ZIP content verified');
 });
}
async function checkCharacterProfile(page){
 await page.waitForLoadState('load');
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
    await assertImageLinks(page,e);
    assert.equal(await page.locator('.character-intro,.character-download,.character-greetings,.character-info').count(),0,'Unreleased character exposes images only');
    const item=search.find(x=>x.slug===e.slug);
    assert.ok(item,'Unreleased page is still searchable by name');
    assert.equal(item.description,'','Unreleased profile must not leak in search');
    assert.equal(item.text,[e.en||e.ko,e.en,e.ko,'Harry Potter AU',e.keywords?.[lang]?.join(' ')].filter(Boolean).join(' '),'Unreleased card text must not leak in search');
   }
   for(const e of characterEntries.filter(e=>e.release)){
    await page.goto(base+lang+'/'+e.slug+'.html',{waitUntil:'domcontentloaded'});
    await assertImageLinks(page,e);
    assert.equal(await page.locator('.character-info').isVisible(),false);
    assert.equal(await page.locator('.character-greetings').isVisible(),true,'Greeting is the primary tab');
    assert.equal(await page.locator('[data-profile-tab="0"]').getAttribute('aria-selected'),'true');
    const count=e.greetings[lang].length;
    assert.equal(await page.locator('.character-greeting-panel').count(),count);
    assert.equal(await page.locator('.character-greeting-tab').count(),count>1?count:0);
    if(count>1){await page.locator('[data-greeting-tab="1"]').click();assert.equal(await page.locator('.character-greeting-panel').nth(1).isVisible(),true);await page.locator('[data-greeting-tab="0"]').click();}
    const prose=page.locator('.character-greeting-panel').first().locator('.character-copy p:not(:has(>.character-dateline))').first();
    assert.equal(await prose.evaluate(el=>getComputedStyle(el).textAlign),'left','Greeting prose uses natural left alignment');
    assert.equal(await prose.evaluate(el=>getComputedStyle(el).textAlignLast),'auto','Do not stretch the final line');
    const speech=page.locator('.character-dialogue');
    assert.ok(await speech.count()>0,'Published greeting speech is highlighted');
    assert.ok(await page.locator('.character-greeting-panel .character-copy').first().evaluate(el=>{const s=getComputedStyle(el);return parseFloat(s.fontSize)>=16&&parseFloat(s.lineHeight)/parseFloat(s.fontSize)>=1.75}),'roomy reading typography');
    assert.ok(await speech.first().evaluate(el=>{const s=getComputedStyle(el);return s.backgroundImage.startsWith('linear-gradient(')&&s.backgroundImage.includes('30%')&&(s.boxDecorationBreak||s.webkitBoxDecorationBreak)==='clone'}),'dialogue has a lower-70% marker replicated across line breaks');
    if(count>1){
     const tabs=page.locator('.character-greeting-tab');
     assert.equal(await page.locator('.character-greeting-tabs').getAttribute('aria-orientation'),'vertical');
     assert.deepEqual(await tabs.locator('.character-scene-number').allTextContents(),Array.from({length:count},(_,i)=>(i+1)+'.'),'numbered scene buttons');
     if(e.greetingKeywords?.[lang])assert.deepEqual((await tabs.locator('.character-scene-tab-title').allTextContents()).map(t=>t.trim()),e.greetingKeywords[lang].map(t=>t.replace(/\s*·\s*/g,' ')),'source greeting order and titles');
    }
    if(count===1&&e.greetingKeywords?.[lang]){
     const title=page.locator('.character-scene-title');
     assert.equal((await title.innerText()).trim(),e.greetingKeywords[lang][0],'single greeting title');
     const style=await title.evaluate(el=>({font:getComputedStyle(el).fontFamily,size:parseFloat(getComputedStyle(el).fontSize)}));
     assert.match(style.font,lang==='ko'?/RIDIBatang/:/Georgia/);
     assert.ok(Math.abs(style.size-16)<.05,'Single scene title matches the compact scene button typography');
    }
    assert.deepEqual((await page.locator('.character-profile-keywords .site-tag').allTextContents()).map(t=>t.trim()),e.keywords[lang],'all requested keywords in order');
    assert.equal(await page.locator('#profile-panel-0 .character-greetings > .character-profile-keywords:first-child').count(),1,'Greeting keywords sit inside the greeting tab, before its scene selectors and story');
    assert.equal(await page.locator('.character-profile-keywords').isVisible(),true);
    if(e.release==='Remus_Lupin')assert.deepEqual(await page.locator('.character-profile-keywords .site-tag').allTextContents(),lang==='ko'?['폴리주스','애니마구스','반장 순찰']:['Polyjuice','Animagus','Prefect Patrol']);
    assert.deepEqual((await page.locator('.character-profile > .character-heading .character-meta .site-tag').allTextContents()).map(t=>t.trim()),e.releaseMeta[lang].split(/\s*·\s*/), 'identity chips immediately below the character name');
    assert.equal(await page.locator('.character-profile-content .character-meta').count(),0,'metadata no longer sits under the gallery');
    if(e.release==='Cedric_Diggory')assert.equal(await page.locator('.character-profile-keywords .site-tag').first().textContent(),lang==='ko'?'무도회':'Yule Ball');
    if(e.release==='George_Weasley')assert.equal(count,1,'removed alternate greeting stays removed');
    await page.locator('[data-profile-tab="1"]').click();
    assert.equal(await page.locator('.character-info').isVisible(),true);
    assert.equal(await page.locator('.character-greetings').isVisible(),false);
    assert.equal(await page.locator('.character-profile-keywords').isVisible(),false,'Greeting keywords are hidden in character sheet mode');
    const expectedHeadings=[...e.sheet[lang].matchAll(/^#{1,2} +([^\n]+)$/gm)].map(m=>m[1].trim());
    assert.deepEqual(await page.locator('.character-info :is(.character-sheet-section,.character-sheet-chapter) > :is(h2,h3)').allTextContents(),expectedHeadings,'All source headings remain in order');
    assert.ok(await page.locator('.character-identity dt').count()>=5,'structured identity fields');
    assert.equal(await page.locator('.character-identity dd').first().evaluate(el=>getComputedStyle(el).textAlign),'left','Sheet content uses natural left alignment');
    assert.notEqual(await page.locator('.character-info :is(h2,h3)').first().evaluate(el=>getComputedStyle(el).textAlign),'justify','Sheet headings retain natural alignment');
    assert.equal(await page.locator('.character-sheet-toc a').count(),expectedHeadings.length);
    assert.deepEqual(await page.locator('.character-sheet-toc a .character-sheet-toc-label').allTextContents(),expectedHeadings,'Contents preserve every heading in source order');
    assert.equal(await page.locator('.character-sheet-toc').getAttribute('open'),null,'Contents start collapsed');
    assert.equal(await page.locator('.character-download').getAttribute('href'),'../'+e.cardFile);
    if(lang==='en'){
     const zip=await page.request.get(new URL('../'+e.cardFile,page.url()).href);
     assert.equal(zip.status(),200);
     const bytes=await zip.body();assert.equal(bytes.subarray(0,2).toString(),'PK');
     const firstPng=assertCharacterZip(bytes,e);
     await zip.dispose();
     const individual=await page.request.get(new URL(pngHref(e.images[0]),page.url()).href);
     assert.equal(individual.status(),200);
     assert.match(individual.headers()['content-type'],/^image\/png(?:;|$)/i);
     const png=await individual.body();
     assertPng(png,e.images[0]);
     assert.ok(png.equals(firstPng),'Individual PNG bytes match the corresponding ZIP member');
     await individual.dispose();
    }
    await page.locator('[data-profile-tab="0"]').click();
    if(e.release==='Tom_Riddle'){
     assert.ok(await page.locator('.character-dateline').count()>=1);
     assert.ok(await page.locator('.character-thought').count()>=1);
     assert.equal(await page.locator('.character-thought').first().evaluate(el=>getComputedStyle(el).fontStyle),'italic');
     assert.equal(await page.locator('.character-thought').first().evaluate(el=>getComputedStyle(el).fontSynthesisStyle),'auto','allow italic synthesis for Korean fonts');
     assert.ok(await page.locator('.character-thought').first().evaluate(el=>['rgb(229, 208, 168)','rgb(121, 95, 53)'].includes(getComputedStyle(el).color)),'champagne thought color');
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
  assert.equal(await page.locator('.character-info').isVisible(),false);
  assert.equal(await page.locator('.character-greetings').isVisible(),true);
  await page.locator('[data-profile-tab="1"]').click();
  assert.equal((await page.locator('.character-info .character-copy').innerText()).trim(),fixture.sheet.en);
  assert.equal(await page.locator('.character-info .character-copy tag').count(),0,'uploaded text must be escaped');
  await page.locator('[data-profile-tab="0"]').click();
  assert.equal(await page.locator('.character-info').isVisible(),false);
  const tabs=page.locator('.character-greeting-tab'),panels=page.locator('.character-greeting-panel');
  assert.equal(await tabs.count(),2);assert.equal(await panels.nth(0).isVisible(),true);assert.equal(await panels.nth(1).isVisible(),false);
  await tabs.nth(1).click();assert.equal(await panels.nth(0).isVisible(),false);assert.equal((await panels.nth(1).innerText()).trim(),'Alternate greeting.');
  await tabs.nth(1).press('ArrowUp');assert.equal(await panels.nth(0).isVisible(),true);
  await tabs.nth(0).press('ArrowDown');assert.equal(await panels.nth(1).isVisible(),true);
  await tabs.nth(1).press('ArrowLeft');assert.equal(await panels.nth(0).isVisible(),true);
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'),'true');
  const targets=[page.locator('.character-profile-tab').first(),page.locator('.character-greeting-panel .character-copy p').first(),tabs.first()];
  const size=locator=>locator.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  const baseline=await Promise.all(targets.map(size)),toggle=page.locator('#guide-font-toggle');
  await toggle.click();await page.locator('#guide-font-range').press('End');
  for(let i=0;i<targets.length;i++)assert.ok(Math.abs(await size(targets[i])-baseline[i]*1.5)<.1,'profile information and greeting tab text scales');
  await page.locator('#guide-font-reset').click();await page.keyboard.press('Escape');
 }finally{await page.close()}
 await checkReadingLayouts(context.browser(),base);
}
async function checkReadingLayouts(browser,base){
 for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:720}]){
  const mobile=viewport.width<=920;
  const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const page=await context.newPage();
  try{
   for(const lang of ['ko','en']){
    await page.goto(base+lang+'/character-regulus-black.html',{waitUntil:'domcontentloaded'});
    // Test both real theme modes using the shared site switch, not injected CSS.
    for(const mode of ['dark','light']){
     if(await page.locator('html').getAttribute('data-theme')!==mode)await page.locator('#theme').click();
     assert.equal(await page.locator('html').getAttribute('data-theme'),mode);
     const primary=page.locator('.character-profile-tabs'),greets=page.locator('.character-greeting-panel'),sheet=page.locator('.character-info');
     await page.locator('[data-profile-tab="0"]').click();
     await page.locator('[data-greeting-tab="0"]').click();
     assert.equal(await greets.first().isVisible(),true);
     assert.equal(await page.locator('[data-greeting-tab="0"] .character-scene-tab-title').textContent(),lang==='ko'?'깜고, 그리고 발푸르기스의 밤 기념 사교 파티':'A Black Cat and the Walpurgis Night Society Ball');
     assert.ok((await page.locator('.character-meta,.character-profile-keywords,.character-greeting-tabs,.character-download-meta').allTextContents()).every(t=>!t.includes('·')),'No decorative middle dot separators');
     assert.equal(await page.locator('.character-heading .character-meta .site-tag').count(),3);
     const arrangement=await page.evaluate(()=>{
      const q=s=>document.querySelector(s),h=q('.character-heading h1').getBoundingClientRect(),m=q('.character-heading .character-meta').getBoundingClientRect(),g=q('.character-gallery').getBoundingClientRect(),a=q('[data-greeting-tab="0"]').getBoundingClientRect(),b=q('[data-greeting-tab="1"]').getBoundingClientRect(),t=q('.character-greeting-tabs').getBoundingClientRect();
      const s=getComputedStyle(q('[data-greeting-tab="0"]'));
      return {underName:m.top>=h.bottom&&m.top-h.bottom<=20,beforeGallery:m.bottom<=g.top+1,stack:b.top>=a.bottom&&Math.abs(a.left-b.left)<1,full:Math.abs(a.width-t.width)<1&&Math.abs(b.width-t.width)<1,font:s.fontFamily,size:parseFloat(s.fontSize),align:s.textAlign};
     });
     assert.ok(arrangement.underName&&(!mobile||arrangement.beforeGallery),'Identity chips follow the name even on mobile');
     assert.ok(arrangement.stack&&arrangement.full&&arrangement.align==='left','Spacious vertical scene buttons');
     assert.match(arrangement.font,lang==='ko'?/RIDIBatang/:/Georgia/);
     assert.ok(Math.abs(arrangement.size-16)<.05,'Compact scene title size');
     assert.equal(await page.locator('.character-profile-keywords .site-tag').count(),3);
     assert.ok(await page.locator('.character-profile-keywords').evaluate(el=>{const r=el.getBoundingClientRect(),tabs=document.querySelector('.character-profile-tabs'),scenes=document.querySelector('.character-greeting-tabs').getBoundingClientRect();return Boolean(tabs.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)&&r.bottom<=scenes.top+1;}),'Keywords are between the main tabs and greeting choices');
     const serif=await page.locator('.character-greeting-panel .character-copy').first().evaluate(async el=>{
      if(document.documentElement.lang==='ko')await document.fonts.load('400 17px RIDIBatang','레귤러스');
      await document.fonts.ready;
      return {body:getComputedStyle(el).fontFamily,tab:getComputedStyle(document.querySelector('.character-profile-tab')).fontFamily,
       loaded:[...document.fonts].some(f=>f.family==='RIDIBatang'&&f.status==='loaded')};
     });
     assert.match(serif.body,lang==='ko'?/RIDIBatang/:/Georgia/);
     assert.match(serif.tab,/PyeojinGothic/);
     if(lang==='ko')assert.ok(serif.loaded,'Official Korean reading webfont is loaded');

     const measure=await page.evaluate(()=>{
      const q=s=>document.querySelector(s),style=s=>getComputedStyle(q(s)),copy=q('.character-greeting-panel .character-copy');
      const rect=copy.getBoundingClientRect(),panel=q('.character-greeting-panel').getBoundingClientRect(),gallery=q('.character-gallery').getBoundingClientRect(),content=q('.character-profile-content').getBoundingClientRect();
      function contrast(a,b){
       const rgb=x=>{const ctx=document.createElement('canvas').getContext('2d');ctx.fillStyle=x;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data].slice(0,3)};
       const lum=c=>rgb(c).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
       const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
      }
      const bg=style('.character-greeting-panel').backgroundColor;
      const marker=style('.character-greeting-panel .character-dialogue');
      const ctx=document.createElement('canvas').getContext('2d');
      ctx.fillStyle=bg;ctx.fillRect(0,0,1,1);
      ctx.fillStyle=marker.getPropertyValue('--dialogue-highlight').trim();ctx.fillRect(0,0,1,1);
      const tinted='rgb('+[...ctx.getImageData(0,0,1,1).data].slice(0,3).join(',')+')';
      return {markerContrast:contrast(tinted,bg),markerInk:contrast(marker.color,tinted),
       markerGradient:marker.backgroundImage,markerClone:marker.boxDecorationBreak||marker.webkitBoxDecorationBreak,size:parseFloat(style('.character-copy').fontSize),leading:parseFloat(style('.character-copy').lineHeight)/parseFloat(style('.character-copy').fontSize),
       gap:parseFloat(style('.character-greeting-panel .character-copy p').marginBottom),inset:rect.left-panel.left,contrast:contrast(style('.character-copy').color,bg),
       thought:contrast(style('.character-greeting-panel').getPropertyValue('--thought-ink').trim(),bg),
       sceneSelected:contrast(style('[data-greeting-tab="0"]').color,style('[data-greeting-tab="0"]').backgroundColor),
       sceneIdle:contrast(style('[data-greeting-tab="1"]').color,style('[data-greeting-tab="1"]').backgroundColor),
       overflow:document.documentElement.scrollWidth-innerWidth,
       mobile:gallery.bottom<=content.top+1,desktop:gallery.right<=content.left+1};
     });
     assert.equal(measure.size,17);assert.ok(measure.leading>=1.75&&measure.leading<=1.86,JSON.stringify(measure));
     assert.ok(measure.gap>=16&&measure.gap<=21,JSON.stringify(measure));
     assert.ok(measure.contrast>=4.5&&measure.thought>=4.5,'Readable ink in '+mode+' '+JSON.stringify(measure));
     assert.ok(measure.sceneSelected>=4.5&&measure.sceneIdle>=4.5,'Readable scene buttons in '+mode+' '+JSON.stringify(measure));
     assert.ok(measure.markerContrast>=(mode==='dark'?1.4:1.23)&&measure.markerInk>=4.5,'Visible and readable marker in '+mode+' '+JSON.stringify(measure));
     assert.ok(measure.markerGradient.startsWith('linear-gradient(')&&measure.markerGradient.includes('30%')&&measure.markerClone==='clone','Lower marker stroke wraps with dialogue');
     assert.ok(measure.overflow<=2&&measure.inset>=10&&measure.inset<=(mobile?20:60),JSON.stringify(measure));
     assert.ok(mobile?measure.mobile:measure.desktop,'Responsive text and image positions');
     // Scroll well into the first greeting. The primary tabs remain usable.
     const paragraph=greets.first().locator('.character-copy p').nth(7);
     await paragraph.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
     await page.waitForFunction(()=>{const t=document.querySelector('.character-profile-tabs').getBoundingClientRect();const h=document.querySelector('.top').getBoundingClientRect();return Math.abs(t.top-h.bottom)<3;});
     await page.locator('[data-profile-tab="1"]').click();
     assert.equal(await sheet.isVisible(),true);assert.equal(await greets.first().isVisible(),false);
     assert.equal(await page.locator('.character-profile-keywords').isVisible(),false);
     await page.waitForFunction(()=>document.querySelector('.character-sheet-toc').getBoundingClientRect().top<innerHeight);
     assert.ok(await sheet.locator('.character-identity-row').count()>=7);
     const sizes=await sheet.locator('.character-sheet-section').first().evaluate(el=>({heading:parseFloat(getComputedStyle(el.querySelector('h2')).fontSize),body:parseFloat(getComputedStyle(el.querySelector('dd')).fontSize),border:getComputedStyle(el).borderTopWidth}));
     assert.ok(sizes.heading>sizes.body&&sizes.border==='0px');
     assert.match(await sheet.locator('.character-sheet-section h2').first().evaluate(el=>getComputedStyle(el).fontFamily),lang==='ko'?/RIDIBatang/:/Georgia/);
     const toc=sheet.locator('.character-sheet-toc');
     if(await toc.getAttribute('open')===null)await toc.locator('summary').click();
     assert.notEqual(await toc.getAttribute('open'),null,'Table of contents is expanded');
     const tocLayout=await toc.evaluate(el=>{
      const list=el.querySelector('ul'),links=[...list.children],r=list.getBoundingClientRect();
      const a=links[0].getBoundingClientRect(),b=links[1].getBoundingClientRect();
      return {columns:getComputedStyle(list).gridTemplateColumns.split(/ +/).length,
       twoAcross:b.left>a.left&&Math.abs(a.top-b.top)<1,
       fits:links.every(li=>{const x=li.getBoundingClientRect();return x.left>=r.left-1&&x.right<=r.right+1&&li.scrollWidth<=li.clientWidth+1}),
       height:parseFloat(getComputedStyle(links[0].querySelector('a')).minHeight)};
     });
     assert.ok(tocLayout.columns===2&&tocLayout.twoAcross&&tocLayout.fits&&tocLayout.height>=30,'Compact two-column TOC at all widths: '+JSON.stringify(tocLayout));
     const jump=sheet.locator('.character-sheet-toc a').nth(3);
     const href=await jump.getAttribute('href');
     await jump.click();
     await page.waitForFunction(href=>{const node=document.querySelector(href),tabs=document.querySelector('.character-profile-tabs').getBoundingClientRect();const r=node.getBoundingClientRect();return r.top>=tabs.bottom-1&&r.top<innerHeight*.6;},href);
     await page.locator('[data-profile-tab="0"]').click();
     assert.equal(await greets.first().isVisible(),true);
     assert.equal(await page.locator('.character-profile-keywords').isVisible(),true);
     await page.waitForFunction(()=>document.querySelector('.character-greeting-tabs').getBoundingClientRect().top<innerHeight);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2));
    }
    await page.goto(base+lang+'/character-weasley-twins-childhood.html',{waitUntil:'domcontentloaded'});
    await page.locator('[data-profile-tab="1"]').click();
    assert.equal(await page.locator('.character-sheet-chapter').count(),2,'Shared twin sheet retains both character chapters');
    const twinToc=page.locator('.character-sheet-toc');
    await twinToc.locator('summary').click();
    assert.equal(await twinToc.locator('.character-sheet-toc-major').count(),2,'Both twin sections have distinct contents headings');
    assert.ok(await twinToc.evaluate(el=>{
     const list=el.querySelector('ul'),r=list.getBoundingClientRect();
     return [...el.querySelectorAll('.character-sheet-toc-major')].every(li=>Math.abs(li.getBoundingClientRect().width-r.width)<1&&li.nextElementSibling?.classList.contains('character-sheet-toc-child'));
    }),'Full-width twin section labels group their subsections');

    await page.locator('#guide-font-toggle').click();
    await page.locator('#guide-font-range').press('End');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),'150% font scale fits '+viewport.width);
    assert.ok(await twinToc.locator('ul').evaluate(ul=>getComputedStyle(ul).gridTemplateColumns.split(/ +/).length===2&&[...ul.querySelectorAll('li')].every(li=>li.scrollWidth<=li.clientWidth+1)),'Expanded twin contents still fit at 150%');

    await page.locator('#guide-font-reset').click();
    await page.keyboard.press('Escape');
   }
  }finally{await context.close()}
 }
}
module.exports={checkCharacterProfile,checkProfileContent,checkReadingLayouts};

