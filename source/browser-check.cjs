const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const slugs = ['konggomul-talk','map','phrase-desk','folio','sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager','iriver-theme'];
const base = 'https://ambasas2.github.io/';
const out = 'qa-screenshots';
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
  const errors=[];
  try{
    const context=await browser.newContext({viewport:{width:1440,height:900},locale:'ko-KR',permissions:['clipboard-read','clipboard-write']});
    const page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    const visit=async(p)=>{let r=await page.goto(base+p,{waitUntil:'domcontentloaded',timeout:30000});assert.equal(r.status(),200,p);await page.locator('main').waitFor();};
    await visit('ko/index.html');
    assert.equal(await page.locator('.project-card').count(),8);
    await page.evaluate(()=>document.fonts.load('400 16px PyeojinGothic','펴진고딕 ABC'));
    assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family==='PyeojinGothic'&&f.status==='loaded')),'PyeojinGothic not loaded');
    assert.match(await page.locator('body').evaluate(x=>getComputedStyle(x).fontFamily),/PyeojinGothic/);
    assert.equal(await page.locator('link[rel=icon]').getAttribute('href'),'../assets/ambasa-icon-v2.svg');
    assert.ok(!(await page.locator('.intro').innerText()).includes('한 곳에서'));
    await page.screenshot({path:out+'/desktop-light.png',fullPage:true});
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.screenshot({path:out+'/desktop-dark.png',fullPage:true});
    await page.locator('a.lang').click();
    assert.match(page.url(),/\/en\/index\.html$/);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    for(const lang of ['ko','en']){
      for(const slug of slugs){
        await visit(lang+'/'+slug+'.html');
        assert.ok((await page.locator('article.doc').innerText()).trim().length>1000,lang+'/'+slug+' empty');
        const broken=await page.locator('article.doc img').evaluateAll(async imgs=>{
          const first=imgs[0];if(!first)return ['no images'];
          first.loading='eager';try{await first.decode()}catch{}
          return first.naturalWidth===0?[first.src]:[];
        });
        assert.deepEqual(broken,[],lang+'/'+slug+' broken image');
      }
    }
    await visit('ko/phrase-desk.html');
    await page.locator('.copy-install').click();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://github.com/AmbasaS2/phrase-desk');
    await page.locator('article.doc .image-link:visible').first().click();
    assert.equal(await page.locator('#zoom-dialog').evaluate(x=>x.open),true);
    await page.waitForFunction(()=>{const x=document.querySelector('#zoom-image');return x.complete&&x.naturalWidth>0&&x.getBoundingClientRect().width>10});
    await page.waitForFunction(()=>document.querySelector('#zoom-image').style.width.endsWith('px'));
    const before=await page.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
    await page.locator('#zoom-plus').click();
    assert.equal(await page.locator('#zoom-fit').textContent(),'150%');
    const after=await page.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
    assert.ok(after>=before*1.45,'actual zoom width did not grow: '+before+' -> '+after);
    await page.locator('#zoom-plus').click();
    assert.ok(await page.locator('#zoom-scroll').evaluate(x=>x.scrollWidth>=x.clientWidth),'zoom scroll unavailable');
    await page.screenshot({path:out+'/zoom.png'});
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.engine-comparison .comparison-card').count(),2);
    const engine=page.locator('[data-settings="phrase-settings"]');
    await engine.locator('[data-field="engine"]').selectOption('google');
    assert.equal(await engine.locator('[data-field="profile"]').isDisabled(),true);
    await engine.locator('[data-field="display"]').selectOption('both');
    assert.match(await engine.locator('[data-live="phrase"]').innerText(),/Take it easy today/);
    const demo=page.locator('[data-demo="translation"]');
    await demo.locator('.demo-tab').nth(1).click();
    assert.equal(await demo.locator('.demo-panel:visible').count(),1);
    assert.match(await demo.locator('.demo-panel:visible').innerText(),/He leaned/);
    const study=page.locator('[data-demo="study"]');
    await study.locator('.demo-reveal').click();
    assert.equal(await study.locator('.demo-reveal').getAttribute('aria-pressed'),'true');
    await page.locator('#search-open').click();
    await page.locator('#search-input').fill('Jev');
    await page.locator('#search-results .search-result').first().waitFor();
    assert.ok(await page.locator('#search-results .search-result').count()>0);
    await page.keyboard.press('Escape');
    for(const lang of ['ko','en']){
      for(const slug of slugs.filter(s=>s!=='iriver-theme'&&s!=='sloth-guide')){
        await visit(lang+'/'+slug+'.html');
        assert.ok(await page.locator('.settings-preview').count()>0,lang+'/'+slug+' missing settings preview');
        const preview=page.locator('.settings-preview').first();
        const tabs=preview.locator('.settings-tab');
        if(await tabs.count()>1){await tabs.nth(1).click();assert.equal(await preview.locator('.settings-panel:visible').count(),1)}
        const input=preview.locator('.settings-panel:visible select').first();
        if(await input.count()){let opts=await input.locator('option').allTextContents();if(opts.length>1)await input.selectOption({index:1})}
      }
    }
    await visit('ko/folio.html');
    const folio=page.locator('[data-settings="folio-settings"]');
    await folio.locator('.settings-tab').nth(2).click();
    const mobileCols=folio.locator('.settings-panel:visible [data-field="cols"]');
    await mobileCols.evaluate(el=>{el.value=4;el.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await folio.locator('.settings-panel:visible .preview-characters').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),4);
    await folio.locator('.settings-tab').nth(1).click();
    assert.equal(await folio.locator('.settings-panel:visible [data-field="cols"]').inputValue(),'4');
    await page.screenshot({path:out+'/folio-settings.png'});
    await visit('en/iriver-theme.html');
    assert.equal(await page.locator('.palette-card').count(),12);
    await page.locator('[data-filter=light]').click();
    assert.equal(await page.locator('.palette-card:visible').count(),7);
    await page.locator('[data-filter=dark]').click();
    assert.equal(await page.locator('.palette-card:visible').count(),5);
    await page.screenshot({path:out+'/theme-gallery.png'});
    const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'ko-KR'});
    const m=await mobile.newPage();
    m.on('pageerror',e=>errors.push(e.message));
    const overflow=[];
    for(const lang of ['ko','en']){
      for(const slug of ['index',...slugs]){
        const p=lang+'/'+slug+'.html';
        let r=await m.goto(base+p,{waitUntil:'domcontentloaded'});
        assert.equal(r.status(),200,p);
        const n=await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        if(n>2)overflow.push(p+': '+n+'px');
      }
    }
    assert.deepEqual(overflow,[],'mobile overflow');
    await m.goto(base+'ko/index.html');await m.screenshot({path:out+'/mobile-home.png',fullPage:true});
    await m.locator('#menu').click();
    assert.equal(await m.locator('#sidebar').isVisible(),true);
    await m.locator('#sidebar a[href="memory-books.html"]').click();
    assert.match(m.url(),/\/ko\/memory-books\.html$/);
    assert.equal(await m.locator('#toc-details').evaluate(e=>e.open),false);
    await m.locator('#toc-details summary').click();
    assert.equal(await m.locator('#toc-details').evaluate(e=>e.open),true);
    await m.locator('#toc-details summary').click();
    await m.screenshot({path:out+'/mobile-guide.png'});
    await m.goto(base+'ko/phrase-desk.html');
    await m.locator('article.doc .image-link:visible').first().click();
    await m.waitForFunction(()=>{const x=document.querySelector('#zoom-image');return x.complete&&x.naturalWidth>0&&x.style.width.endsWith('px')});
    const mb=await m.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
    await m.locator('#zoom-plus').click();
    const ma=await m.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
    assert.ok(ma>=mb*1.45,'mobile image zoom did not grow');
    assert.ok(await m.locator('#zoom-scroll').evaluate(x=>x.scrollWidth>x.clientWidth),'mobile image cannot pan horizontally');
    await m.screenshot({path:out+'/mobile-zoom.png'});
    assert.deepEqual(errors,[],'browser JavaScript errors');
    console.log('PASS: 22 bilingual desktop/mobile pages, 8 cards, theme switch and persistence, install clipboard, zoom, search, palette filters, mobile navigation, mobile overflow and JavaScript errors.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
