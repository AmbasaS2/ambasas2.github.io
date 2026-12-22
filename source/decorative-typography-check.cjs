const assert=require('node:assert/strict');

async function checkDecorativeTypography(browser,base,out){
 for(const width of [1440,390,320]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<760,hasTouch:width<760,deviceScaleFactor:width<760?2:1});
  try{
   const page=await context.newPage();
   for(const lang of ['ko','en'])for(const family of ['nacre','vitrail']){
    const response=await page.goto(base+lang+'/'+family+'-theme.html?mode=light',{waitUntil:'domcontentloaded'});
    assert.equal(response.status(),200);
    const preview=page.frameLocator('#iriver-native-frame');
    const matches=s=>(lang==='ko'?/^RIDIBatang\b/:/^Georgia\b/).test(s||'');
    for(const mode of ['light','dark']){
     if(mode==='dark'){
      await page.locator('#theme').click();
      await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
     }
     const expected=family==='nacre'?(mode==='dark'?'Nacre':'Nacre-Pearl'):(mode==='dark'?'Vitrail-Dark-Blur':'Vitrail-Blur');
     await preview.locator('#preview-root[data-ready=true][data-variant="'+expected+'"]').waitFor();
     assert.equal(await page.locator('html').getAttribute('data-theme'),mode);
     const target=[width,lang,family,mode].join('/');
     const state=await page.evaluate(async()=>{
      const ko=document.documentElement.lang==='ko';
      const selectors=['.article-title h1','.article-title p','article.doc h2','article.doc p','article.doc li','.decor-files strong','.decor-files .primary','.action-row .primary','.decor-heading h2','.vitrail-preview-title strong','.vitrail-preview-mode','.decor-modes button','.decor-editions button','.decor-choices button','.ir-toolbar button','.ir-downloads .primary','.sidebar .nav-link>span:last-child','.toc summary','.toc nav a','.doc-end a','footer','#guide-font-toggle','#theme'];
      const elements=selectors.flatMap(sel=>[...document.querySelectorAll(sel)]);
      if(ko)await document.fonts.load('400 16px RIDIBatang','나비 자개 유리정원 소개 및 설정');
      await document.fonts.ready;
      const font=e=>e&&getComputedStyle(e).fontFamily;
      const within=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.left>=-1&&r.right<=innerWidth+2&&e.scrollWidth<=e.clientWidth+2};
      // Audit visible text nodes, not just the few headings previously selected.
      const hasText=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
      const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible';
      const text=[...document.querySelectorAll('body *')].filter(e=>hasText(e)&&visible(e)&&!e.closest('script,style,noscript,svg,[aria-hidden=true],.studio-icon,.studio-control-icon,code,pre'));
      return {
       fonts:elements.map(e=>[e.tagName+'.'+e.className,font(e)]),
       text:text.map(e=>[e.textContent.trim().slice(0,70),font(e)]),
       loaded:[...document.fonts].some(f=>f.family==='RIDIBatang'&&f.status==='loaded'),
       body:font(document.body), fits:[...document.querySelectorAll('.article-title h1,.article-title p,article.doc h2,article.doc>section>p')].every(within),
       overflow:document.documentElement.scrollWidth-innerWidth,
       icon:font(document.querySelector('.studio-icon')),
       descriptionSize:parseFloat(getComputedStyle(document.querySelector('.article-title p')).fontSize)
      };
     });
     assert.ok(state.fonts.length>=20&&state.fonts.every(([,f])=>matches(f)),target+' all page regions use serif '+JSON.stringify(state.fonts.filter(([,f])=>!matches(f))));
     assert.ok(state.text.length>=25&&state.text.every(([,f])=>matches(f)),target+' every visible text label uses serif '+JSON.stringify(state.text.filter(([,f])=>!matches(f))));
     assert.ok(matches(state.body),target+' body uses serif');
     assert.match(state.icon,/StudioFA/,target+' shared icons preserved');
     if(lang==='ko')assert.ok(state.loaded,target+' actual RIDIBatang webfont loaded');
     assert.ok(state.fits&&state.overflow<=2,target+' responsive text bounds '+JSON.stringify({fits:state.fits,overflow:state.overflow}));
     assert.equal(state.descriptionSize,16,target+' balanced body size');
     if(lang==='ko'){
      const descriptions=await page.locator('article.doc>section>#design~p').allTextContents();
      assert.equal(descriptions.length,family==='nacre'?3:4,target+' concise design labels');
      assert.ok(descriptions.every(s=>!s.trim().endsWith('요.')),target+' no conversational endings in design copy');
     }
     // The preview itself is a separate document. Inspect chat and a real settings panel
     // in its mobile and desktop device modes, not just the outer preview container.
     for(const device of ['mobile','desktop']){
      if(device==='desktop'){
       await page.locator('[data-decor-device=desktop]').click();
       await preview.locator('body[data-preview-device=desktop]').waitFor();
      }
      const chat=await preview.locator('#preview-root').evaluate(async el=>{
       const d=el.ownerDocument;
       if(d.documentElement.lang==='ko')await d.fonts.load('400 16px RIDIBatang','창밖으로 빗소리가 들렸다');
       await d.fonts.ready;
       const get=s=>{const e=d.querySelector(s);return e&&getComputedStyle(e).fontFamily};
       return {fonts:['body','#preview-root','.mes_text','.mes_text p','.mes_text q','.mes_text em','.name_text','.timestamp','#send_textarea','#extensionTopBarChatName'].map(s=>[s,get(s)]),
        loaded:[...d.fonts].some(f=>f.family==='RIDIBatang'&&f.status==='loaded'),
        styles:[...d.querySelectorAll('link[rel=stylesheet]')].map(e=>e.getAttribute('href')),
        glyph:getComputedStyle(d.querySelector('#top-settings-holder .drawer-icon'),'::before').fontFamily,
        overflow:d.documentElement.scrollWidth-d.defaultView.innerWidth};
      });
      assert.ok(chat.fonts.every(([,f])=>matches(f)),target+'/'+device+' native chat serif '+JSON.stringify(chat.fonts.filter(([,f])=>!matches(f))));
      if(lang==='ko')assert.ok(chat.loaded,target+'/'+device+' actual native RIDIBatang loaded');
      assert.ok(chat.styles.some(s=>s.includes('decorative-host.css?v=20261220-serif-all'))&&chat.styles.every(s=>!s.includes('decorative-guide.css')),target+' preview-only styles');
      assert.match(chat.glyph,/Font Awesome/,target+' native glyph font preserved');
      assert.ok(chat.overflow<=2,target+' native preview horizontal bounds');
      await preview.locator('[data-ir-tab=user]').click();
      const panel=preview.locator('#user-settings-block.openDrawer');
      await panel.waitFor();
      const settings=await panel.evaluate(el=>{
       const get=s=>{const e=el.querySelector(s);return e&&getComputedStyle(e).fontFamily};
       return ['.preview-head h3','.preview-head small','#themes','#font_scale_counter','#UI-Theme-Block .preview-user-checks label'].map(s=>[s,get(s)]);
      });
      assert.ok(settings.every(([,f])=>matches(f)),target+'/'+device+' settings panel serif '+JSON.stringify(settings.filter(([,f])=>!matches(f))));
      await preview.locator('[data-ir-tab=user]').click();
      await preview.locator('#chat').waitFor();
      if(device==='desktop'){
       await page.locator('[data-decor-device=mobile]').click();
       await preview.locator('body[data-preview-device=mobile]').waitFor();
      }
     }
     await page.locator('.article-head').screenshot({path:out+'/decor-type-'+family+'-'+lang+'-'+width+'-'+mode+'-header.png'});
     await page.locator('article.doc').screenshot({path:out+'/decor-type-'+family+'-'+lang+'-'+width+'-'+mode+'-body.png'});
     await page.locator('.decorative-gallery').screenshot({path:out+'/decor-type-'+family+'-'+lang+'-'+width+'-'+mode+'-preview.png'});
     console.log('PASS decorative typography '+target+' (outer, mobile & desktop preview)');
    }
   }
   // Other guide pages keep the original sans-serif and the iRiver preview
   // uses its own native font instead of the decorative preview override.
   await page.goto(base+'ko/index.html',{waitUntil:'domcontentloaded'});
   assert.match(await page.locator('body').evaluate(e=>getComputedStyle(e).fontFamily),/PyeojinGothic/,'other pages unchanged');
  }finally{await context.close()}
 }
}
module.exports={checkDecorativeTypography};
