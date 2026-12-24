const paletteIcons={"Plum_Milk":"🥛","Blueberry_Cheesecake":"🫐","Fig_Campagne":"🥖","Finder_Blue":"📁","Fog_Gray":"🌫️","Pistachio_Cherry":"🍒","Redbean_Cream":"🍨","Light":"🎧","Dark":"🎧","Riddle_Diary":"📓","Gryffindor_Dark":"🦁","Slytherin_Dark":"🐍","Ravenclaw_Dark":"🦅","Hufflepuff_Dark":"🦡"};
const decorNames={
  "Nacre": "🦋 Nacre 나비자개 흑자개",
  "Nacre-Pearl": "🦋 Nacre 나비자개 백자개",
  "Nacre-Silver": "🦋 Nacre 나비자개 은백",
  "Vitrail-Blur": "💠 Vitrail 유리정원 아이리스 Blur",
  "Vitrail-Clear": "💠 Vitrail 유리정원 아이리스 Clear",
  "Vitrail-Dark-Blur": "💠 Vitrail 유리정원 히아신스 Blur",
  "Vitrail-Dark-Clear": "💠 Vitrail 유리정원 히아신스 Clear"
};
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const slugs = ['konggomul-talk','map','phrase-desk','folio','chat-kit','sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager','iriver-theme'];
const base = process.env.SITE_URL || 'https://ambasas2.github.io/';
const out = 'qa-screenshots';
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
  const errors=[];
  try{
    const context=await browser.newContext({viewport:{width:1440,height:900},locale:'ko-KR',colorScheme:'light',permissions:['clipboard-read','clipboard-write']});
    const page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    const visit=async(p)=>{let r=await page.goto(base+p,{waitUntil:'domcontentloaded',timeout:30000});assert.equal(r.status(),200,p);await page.locator('main').waitFor();};
    // Navigation must not fall back to legacy emoji or decorative controls when a detail page changes skin.
    const checkSharedIcons=async(target)=>{
      const state=await target.evaluate(async()=>{
        const icons=[...document.querySelectorAll('.nav-icon .studio-icon,.article-title .studio-icon')];
        const controls=['.nav-home-art','#menu','#search-open','a.lang','#guide-font-toggle','#theme'];
        await document.fonts.load('900 19px StudioFA','\uf015\uf002'+icons.map(x=>x.textContent).join(''));
        const iconStates=icons.map(e=>({name:e.dataset.faIcon,font:getComputedStyle(e).fontFamily,display:getComputedStyle(e).display,code:e.textContent.codePointAt(0)}));
        const controlStates=controls.map(sel=>{const e=document.querySelector(sel),p=getComputedStyle(e,'::before');return {sel,font:p.fontFamily,display:p.display,content:p.content,background:p.backgroundImage}});
        return {skin:document.documentElement.dataset.pageSkin,mode:document.documentElement.dataset.theme,icons:iconStates,controls:controlStates,legacy:document.querySelectorAll('.legacy-icon,.legacy-control-icon').length,fontLoaded:[...document.fonts].some(f=>f.family==='StudioFA'&&f.status==='loaded'),homeArt:getComputedStyle(document.querySelector('.nav-home-art')).backgroundImage};
      });
      assert.equal(state.icons.length>=14,true,'All common sidebar icons: '+target.url());
      assert.ok(state.fontLoaded&&state.legacy===0,JSON.stringify(state));
      assert.ok(state.icons.every(i=>i.font==='StudioFA'&&i.display!=='none'&&i.code>=0xf000),JSON.stringify(state));
      assert.ok(state.controls.every(i=>i.font==='StudioFA'&&i.display!=='none'&&i.background==='none'&&i.content!=='none'&&i.content!=='normal'),JSON.stringify(state));
      assert.equal(state.homeArt,'none');
      assert.ok(state.controls.at(-1).content.includes(state.mode==='dark'?'\uf185':'\uf186'),JSON.stringify(state));
    };
    const checkSiteArtwork=async(target,theme)=>{
      await checkSharedIcons(target);
      const art=await target.evaluate(async theme=>{
        const body=getComputedStyle(document.body),header=getComputedStyle(document.querySelector('body > .top'));
        const urls=css=>[...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m=>m[1]);
        const wallpaper=urls(body.backgroundImage);
        const tools=['#search-open','.top-tools .lang','#guide-font-toggle','#theme'].map(sel=>{
          const el=document.querySelector(sel),s=getComputedStyle(el),p=getComputedStyle(el,'::before');
          return {image:urls(p.backgroundImage),border:s.borderTopWidth,background:s.backgroundColor,width:parseFloat(p.width),label:el.textContent.trim(),visible:el.getBoundingClientRect().width>0};
        });
        const home=document.querySelector('.nav-home'),homeArt=urls(getComputedStyle(home.querySelector('.nav-home-art')).backgroundImage);
        const card=document.querySelector('.project-card'),cardStyle=card?getComputedStyle(card):null,cardIcon=card?.querySelector('.project-icon');
        const sources=[...wallpaper,...urls(header.backgroundImage),...tools.flatMap(t=>t.image),...homeArt];
        const decoded=await Promise.all([...new Set(sources)].map(async src=>{const im=new Image();im.src=src;await im.decode();return {src,w:im.naturalWidth,h:im.naturalHeight}}));
        return {wallpaper,tools,decoded,homeArt,homeText:home.textContent.trim(),cardArt:cardStyle?.backgroundImage||null,cardIconBorder:cardIcon?getComputedStyle(cardIcon).borderTopWidth:null,main:getComputedStyle(document.querySelector('.layout > main')).backgroundImage,overflow:document.documentElement.scrollWidth-innerWidth,portrait:innerWidth<=760};
      },theme);
      assert.ok(art.wallpaper.length===1&&art.wallpaper[0].includes(theme+'-wallpaper'+(art.portrait?'-mobile':'')),theme+' original responsive artwork');
      assert.ok(art.decoded.every(i=>i.w>0&&i.h>0),theme+' actual artwork decoded');
      assert.ok(art.main.includes(theme+'-corner-tl')&&art.main.includes(theme+'-corner-br'),theme+' reading frame original artwork');
      assert.ok(art.tools.every(t=>t.image.length===0&&t.visible&&t.border==='0px'&&t.background==='rgba(0, 0, 0, 0)'),theme+' unboxed Font Awesome toolbar');
      assert.equal(art.homeArt.length,0,theme+' Font Awesome home link');
      if(art.cardArt){assert.ok(art.cardArt.includes(theme+'-corner-tl')&&art.cardArt.includes(theme+'-corner-br')&&art.cardArt.includes('linear-gradient'),theme+' illustrated card material');assert.equal(art.cardIconBorder,'0px',theme+' no nested icon frame');}
      assert.ok(art.overflow<=2,theme+' site chrome overflow '+art.overflow);
    };
    const checkStudioShell=async(target,mode)=>{
      await checkSharedIcons(target);
      const state=await target.evaluate(async()=>{
        const style=el=>getComputedStyle(el);
        const root=document.documentElement,card=document.querySelector('.project-card');
        const intro=document.querySelector('.intro'),ornament=intro?getComputedStyle(intro,'::after').backgroundImage:'none';
        const iconNodes=[...document.querySelectorAll('.nav-icon .studio-icon,.project-grid .studio-icon')];
        await document.fonts.load('900 19px StudioFA',iconNodes.map(el=>el.textContent).join(''));
        const fontLoaded=[...document.fonts].some(f=>f.family==='StudioFA'&&f.status==='loaded');
        const glyphs=iconNodes.map(el=>({name:el.dataset.faIcon,font:style(el).fontFamily,code:el.textContent.codePointAt(0),hidden:el.getAttribute('aria-hidden')}));
        const toolbar=['#menu','#search-open','.top-tools .lang','#guide-font-toggle','#theme'].map(sel=>{const p=getComputedStyle(document.querySelector(sel),'::before');return {font:p.fontFamily,content:p.content};});
        if(intro){const url=ornament.match(/url\(["']?([^"')]+)["']?\)/)?.[1];if(!url)throw Error('Missing studio ornament');const im=new Image();im.src=url;await im.decode();}
        return {fontLoaded,glyphs,toolbar,mode:root.dataset.theme,skin:root.dataset.pageSkin,bg:style(document.body).backgroundColor,wallpaper:style(document.body).backgroundImage,main:style(document.querySelector('.layout > main')).backgroundImage,card:card?style(card).backgroundImage:'none',icons:[...document.querySelectorAll('.nav-icon .studio-icon')].some(el=>style(el).display!=='none'),tones:[...new Set([...document.querySelectorAll('.project-grid .studio-icon')].map(el=>style(el).color))],ornament,homeNames:[...document.querySelectorAll('.character-grid-home .character-tile-name')].map(el=>el.textContent),overflow:root.scrollWidth-innerWidth};
      });
      assert.equal(state.skin,'site');assert.equal(state.mode,mode);
      assert.equal(state.bg,mode==='dark'?'rgb(27, 27, 25)':'rgb(247, 246, 242)');
      assert.equal(state.wallpaper,'none');assert.equal(state.main,'none');assert.equal(state.card,'none');
      assert.ok(state.icons,'Studio navigation icons');assert.ok(state.overflow<=2,JSON.stringify(state));
      assert.ok(state.fontLoaded,'Existing Font Awesome webfont loaded');
      assert.ok(state.glyphs.every(g=>g.font==='StudioFA'&&g.code>=0xf000&&g.hidden==='true'),'Font Awesome project and navigation glyphs');
      assert.ok(state.toolbar.every(g=>g.font==='StudioFA'&&g.content!=='none'),'Font Awesome toolbar glyphs');
      assert.ok(state.toolbar.at(-1).content.includes(mode==='dark'?'\uf185':'\uf186'),'Theme toggle uses sun/moon according to destination');
      const expected=['comments','map','language','folder-open','wrench','diagram-project','book','scale-balanced','globe','book-open','headphones','gem','seedling','hat-wizard','images'];
      assert.deepEqual(state.glyphs.slice(0,expected.length).map(g=>g.name),expected);
      if(state.homeNames.length){assert.equal(state.tones.length,3,'Three subdued accent tones');assert.match(state.ornament,mode==="dark"?/anon-ghost-emoji-dark\.svg/:/anon-ghost-emoji\.svg/);assert.deepEqual(state.homeNames,['Remus Lupin','Sirius Black','Regulus Black','George Weasley']);}
    };
    const checkCharacterGallery=async(target,language)=>{
      await target.goto(base+language+'/characters.html',{waitUntil:'domcontentloaded'});
      assert.equal(await target.locator('html').getAttribute('data-theme'),'dark','Character archive defaults to dark independently of the website');
      const siteMode=await target.evaluate(()=>localStorage.getItem('ambasa-theme'));
      await target.locator('#theme').click();
      assert.equal(await target.locator('html').getAttribute('data-theme'),'light');
      await target.reload({waitUntil:'domcontentloaded'});
      assert.equal(await target.locator('html').getAttribute('data-theme'),'light','Character mode survives navigation');
      assert.equal(await target.evaluate(()=>localStorage.getItem('ambasa-theme')),siteMode,'Character mode does not modify site theme');
      await target.locator('#theme').click();
      assert.equal(await target.locator('html').getAttribute('data-theme'),'dark');
      const tiles=target.locator('.character-grid .character-tile');
      assert.equal(await tiles.count(),12);
      assert.ok(await tiles.locator('.character-tile-keywords .site-tag').count()>=12);
      assert.ok((await tiles.locator('.character-tile-keywords').allTextContents()).every(text=>!text.includes('·')),'Archive labels use separate backgrounds, not middle dots');
      assert.deepEqual(await tiles.locator('.character-tile-name').allTextContents(),['Remus Lupin','Sirius Black','Regulus Black','Bellatrix Black','Fred Weasley','George Weasley','Weasley Twins','Weasley Twins (Childhood)','Draco Malfoy','Denebola Malfoy (TS)','Cedric Diggory','Tom Riddle']);
      assert.match(await tiles.locator('.character-tile-name').first().evaluate(e=>getComputedStyle(e).fontFamily),/Georgia/);
      const hrefs=await tiles.evaluateAll(nodes=>nodes.map(e=>e.getAttribute('href')));
      assert.ok(!hrefs.includes('character-marauders.html'));
      assert.equal((await target.request.get(base+language+'/character-marauders.html')).status(),404);
      assert.ok(!(await (await target.request.get(base+language+'/search.json')).json()).some(e=>e.slug==='character-marauders'));
      assert.equal(hrefs[hrefs.indexOf('character-draco-malfoy.html')+1],'character-denebola-malfoy.html');
      assert.equal(await target.locator('.character-collections,.collection-link').count(),0);
      const expectedCovers = {"character-remus-lupin": "remus-lupin-dec20-02-thumb.webp", "character-sirius-black": "sirius-black-si-thumb.webp", "character-regulus-black": "regulus-black-03-thumb.webp", "character-bellatrix-black": "bellatrix-black-dec20-05-thumb.webp", "character-fred-weasley": "fred-weasley-fff-thumb.webp", "character-george-weasley": "george-weasley-gg-thumb.webp", "character-weasley-twins": "weasley-twins-dec20-01-thumb.webp", "character-weasley-twins-childhood": "weasley-twins-childhood-dec20-01-thumb.webp", "character-draco-malfoy": "draco-malfoy-dec20-01-thumb.webp", "character-denebola-malfoy": "denebola-malfoy-dec20-01-thumb.webp", "character-cedric-diggory": "cedric-diggory-dec20-01-thumb.webp", "character-tom-riddle": "tom-riddle-dec20-01-thumb.webp"};
      for(const [slug,file] of Object.entries(expectedCovers)){
        assert.equal((await target.locator('.character-tile[href="'+slug+'.html"] img').getAttribute('src')).split('/').pop(),file);
      }
      await tiles.locator('img').evaluateAll(nodes=>nodes.forEach(im=>im.loading='eager'));
      await target.waitForFunction(()=>[...document.querySelectorAll('.character-grid img')].every(im=>im.complete&&im.naturalWidth>0));
      assert.ok(await target.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2));
      await target.locator('.character-tile[href="character-denebola-malfoy.html"]').click();
      assert.equal(await target.locator('h1').textContent(),'Denebola Malfoy (TS)');
      assert.match(await target.title(),/^Denebola Malfoy \(TS\)/);
      const imgs=target.locator('.character-image img');
      assert.equal(await imgs.count(),6);
      assert.equal(await target.locator('.related-collection').count(),0);
      assert.deepEqual(await imgs.evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),["denebola-malfoy-dec20-01.webp", "denebola-malfoy-dec20-02.webp", "denebola-malfoy-dec20-03.webp", "malfoys-08.webp", "malfoys-11.webp", "malfoys-12.webp"]);
      assert.equal(await target.locator('.character-image a.image-download[download]').count(),6);
      await require('./character-profile-check.cjs').checkCharacterProfile(target);
      await target.locator('.character-image .image-link').first().click();
      await target.waitForFunction(()=>document.querySelector('#zoom-dialog').open&&document.querySelector('#zoom-image').naturalWidth>0);
      await target.keyboard.press('Escape');
      await target.locator('a.lang').click();
      assert.match(target.url(),new RegExp('/'+(language==='ko'?'en':'ko')+'/character-denebola-malfoy.html$'));
      assert.ok(await target.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2));
      await target.goto(base+language+'/character-draco-malfoy.html',{waitUntil:'domcontentloaded'});
      assert.equal(await target.locator('h1').textContent(),'Draco Malfoy');
      const dracoImages=target.locator('.character-image img');
      assert.deepEqual(await dracoImages.evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),["draco-malfoy-dec20-01.webp", "draco-malfoy-dec20-02.webp", "draco-malfoy-dec20-03.webp", "malfoys-05.webp", "malfoys-01.webp", "malfoys-02.webp", "malfoys-11.webp", "malfoys-12.webp"]);
      assert.equal(await target.locator('.character-image a.image-download[download]').count(),8);
      assert.deepEqual(await target.locator('[data-gallery-thumb] img').evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),["draco-malfoy-dec20-01.webp", "draco-malfoy-dec20-02.webp", "draco-malfoy-dec20-03.webp", "malfoys-05.webp", "malfoys-01.webp", "malfoys-02.webp", "malfoys-11.webp", "malfoys-12.webp"]);
      await target.goto(base+language+'/character-cedric-diggory.html',{waitUntil:'domcontentloaded'});
      assert.equal(await target.locator('h1').textContent(),'Cedric Diggory');
      const cedricImages=target.locator('.character-image img');
      assert.deepEqual(await cedricImages.evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),["cedric-diggory-dec20-01.webp", "cedric-diggory-dec20-02.webp", "cedric-diggory-dec20-03.webp", "cedric-diggory-04.webp", "cedric-diggory-02.webp", "cedric-diggory-03.webp", "cedric-diggory-01.webp"]);
      assert.equal(await target.locator('.character-image a.image-download[download]').count(),7);
      for(const [slug,files] of [["character-remus-lupin", ["remus-lupin-dec20-02.webp", "remus-lupin-dec20-04.webp", "remus-lupin-dec20-01.webp", "remus-lupin-dec20-03.webp", "remus-lupin-dec20-05.webp", "remus-lupin-04.webp", "remus-lupin-05.webp", "remus-lupin-01.webp", "remus-lupin-02.webp", "remus-lupin-03.webp"]], ["character-sirius-black", ["sirius-black-si.webp", "sirius-black-dec20-01.webp", "sirius-black-dec20-02.webp", "sirius-black-01.webp", "sirius-black-03.webp", "sirius-black-04.webp", "sirius-black-02.webp"]], ["character-regulus-black", ["regulus-black-03.webp", "regulus-black-cat.webp", "regulus-black-01.webp", "regulus-black-04.webp", "regulus-black-reg.webp", "regulus-black-reg1.webp", "regulus-black-reg2.webp", "regulus-black-regg.webp"]], ["character-bellatrix-black", ["bellatrix-black-dec20-05.webp", "bellatrix-black-dec20-01.webp", "bellatrix-black-dec20-02.webp", "bellatrix-black-dec20-03.webp", "bellatrix-black-dec20-04.webp", "bellatrix-black-dec20-06.webp", "bellatrix-black-05.webp", "bellatrix-black-01.webp", "bellatrix-black-02.webp", "bellatrix-black-03.webp", "bellatrix-black-04.webp"]], ["character-fred-weasley", ["fred-weasley-fff.webp", "fred-weasley-f.webp", "fred-weasley-g-corrected.webp", "fred-weasley-01.webp", "weasley-twins-01.webp", "weasley-twins-02.webp"]], ["character-george-weasley", ["george-weasley-gg.webp", "george-weasley-ff-corrected.webp", "george-weasley-01.webp", "weasley-twins-01.webp", "weasley-twins-02.webp"]], ["character-weasley-twins", ["weasley-twins-dec20-01.webp", "weasley-twins-dec20-02.webp", "weasley-twins-01.webp", "weasley-twins-02.webp"]], ["character-weasley-twins-childhood", ["weasley-twins-childhood-dec20-01.webp", "weasley-twins-childhood-dec20-02.webp", "weasley-twins-childhood-new.webp"]], ["character-draco-malfoy", ["draco-malfoy-dec20-01.webp", "draco-malfoy-dec20-02.webp", "draco-malfoy-dec20-03.webp", "malfoys-05.webp", "malfoys-01.webp", "malfoys-02.webp", "malfoys-11.webp", "malfoys-12.webp"]], ["character-denebola-malfoy", ["denebola-malfoy-dec20-01.webp", "denebola-malfoy-dec20-02.webp", "denebola-malfoy-dec20-03.webp", "malfoys-08.webp", "malfoys-11.webp", "malfoys-12.webp"]], ["character-cedric-diggory", ["cedric-diggory-dec20-01.webp", "cedric-diggory-dec20-02.webp", "cedric-diggory-dec20-03.webp", "cedric-diggory-04.webp", "cedric-diggory-02.webp", "cedric-diggory-03.webp", "cedric-diggory-01.webp"]], ["character-tom-riddle", ["tom-riddle-dec20-01.webp", "tom-riddle-dec20-02.webp", "tom-riddle-dec20-03.webp", "tom-riddle-tomy1.webp", "tom-riddle-tomy2.webp", "tom-riddle-04.webp", "tom-riddle-02.webp", "tom-riddle-03.webp", "tom-riddle-01.webp"]]]){
        await target.goto(base+language+'/'+slug+'.html',{waitUntil:'domcontentloaded'});
        assert.deepEqual(await target.locator('.character-image img').evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),files);
        assert.equal(await target.locator('.character-image a.image-download[download]').count(),files.length);
        assert.deepEqual(await target.locator('[data-gallery-thumb] img').evaluateAll(nodes=>nodes.map(e=>e.getAttribute('src').split('/').pop())),files.length>1?files:[]);
      }
    };
    await visit('ko/index.html');
    const personaHref='../persona/korean-hippie-perm/index.html';
    assert.equal(await page.locator('.project-card:not([href="'+personaHref+'"])').count(),9);
    assert.equal(await page.locator('.project-card[href="'+personaHref+'"]').count(),1);
    assert.equal(await page.locator('.project-card[href="'+personaHref+'"] h3').textContent(),'한국인 히피펌 페르소나');
    assert.match(await page.locator('.nav-link[href="'+personaHref+'"]').innerText(),/한국인 히피펌 페르소나/);
    await page.evaluate(()=>document.fonts.load('400 16px PyeojinGothic','펴진고딕 ABC'));
    assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family==='PyeojinGothic'&&f.status==='loaded')),'PyeojinGothic not loaded');
    assert.match(await page.locator('body').evaluate(x=>getComputedStyle(x).fontFamily),/PyeojinGothic/);
    assert.equal(await page.locator('link[rel=icon]').getAttribute('href'),'../assets/ambasa-icon-v2.svg');
    assert.match(await page.locator('.intro').innerText(),/내가 맹근 것들을 공유합리다\./);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light','Fresh visit defaults to studio light');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(247, 246, 242)');
    assert.match(await page.locator('#theme').getAttribute('aria-label'),/사이트 다크/);
    await checkStudioShell(page,'light');
    await visit('en/index.html');
    await checkStudioShell(page,'light');
    await checkCharacterGallery(page,'ko');
    await checkCharacterGallery(page,'en');
    await require('./character-profile-check.cjs').checkProfileContent(context,base);
    await visit('ko/index.html');
    await page.screenshot({path:out+'/desktop-light.png',fullPage:true});
    await page.locator('#theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(27, 27, 25)');
    assert.match(await page.locator('#theme').getAttribute('aria-label'),/사이트 라이트/);
    await checkStudioShell(page,'dark');
    await page.screenshot({path:out+'/desktop-dark.png',fullPage:true});
    await page.reload({waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','Stored studio dark survives reload');
    const checkGuideTools=async key=>{
      await checkSharedIcons(page);
      const dark=key==='Nacre'||key.startsWith('Vitrail-Dark');
      assert.equal(await page.locator('#theme').getAttribute('data-next-theme'),dark?'light':'dark');
      assert.ok(await page.locator('#search-open span').isVisible());
      if(key.startsWith('Nacre'))assert.ok(await page.locator('.brand-icon').isHidden());
      else {
        const family=key.startsWith('Vitrail-Dark')?'Vitrail-Dark-':'vitrail-';
        assert.ok((await page.locator('.brand-icon').evaluate(e=>getComputedStyle(e).backgroundImage)).includes('/site-art/'+family),key+' original brand artwork');
      }
    };
    const checkGuideStart=async (lang,siteMode)=>{
      const dark=siteMode==='dark';
      for(const [slug,key] of [['nacre','Nacre'],['vitrail',dark?'Vitrail-Dark-Blur':'Vitrail-Blur'],['iriver',dark?'Ravenclaw_Dark':'Plum_Milk']]){
        await visit(lang+'/'+slug+'-theme.html');
        assert.equal(await page.locator('html').getAttribute('data-theme'),slug==='nacre'?'dark':siteMode);
        assert.equal(await page.locator('html').getAttribute('data-site-theme'),siteMode);
        await checkSharedIcons(page);
        const frame=page.frameLocator('#iriver-native-frame');
        if(slug==='iriver'){
          await frame.locator('#preview-root[data-ready=true][data-palette="'+key+'"][data-variant=highlighter]').waitFor();
          assert.equal(await page.locator('[data-ir-variant]').first().getAttribute('data-ir-variant'),'highlighter');
          assert.equal(await page.locator('[data-ir-variant=highlighter]').getAttribute('aria-pressed'),'true');
          assert.equal(await page.locator('[data-ir-palette][aria-pressed=true]').getAttribute('data-ir-palette'),key);
          assert.equal(await page.locator('#ir-json-download').getAttribute('download'),paletteIcons[key]+' iRiver_'+key+'_Highlighter.json');
          assert.ok((await page.locator('#ir-zip-download').getAttribute('href')).endsWith('_'+key+'.zip'));
        }else{
          await frame.locator('#preview-root[data-ready=true][data-variant="'+key+'"]').waitFor();
          assert.equal(await page.locator('html').getAttribute('data-guide-art'),key);
          await checkGuideTools(key);
          assert.equal(await page.locator('[data-decor-mode]').first().getAttribute('data-decor-mode'),slug==='nacre'?'dark':'light');
          assert.equal(await page.locator('[data-decor-download]').getAttribute('download'),decorNames[key]+'.json');
        }
      }
    };
    await require('./decorative-typography-check.cjs').checkDecorativeTypography(browser,base,out);
    await require('./theme-preview-copy-check.cjs').checkThemePreviewCopy(browser,base);
    await checkGuideStart('ko','dark');
    await visit('ko/vitrail-theme.html?mode=light');
    assert.equal(await page.locator('html').getAttribute('data-site-theme'),'dark');
    await checkSiteArtwork(page,'vitrail');
    assert.equal(await page.locator('#theme').textContent(),'사이트 다크');
    await page.locator('#theme').click();
    await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
    assert.equal(await page.locator('#theme').textContent(),'사이트 라이트');
    await page.locator('#theme').click();
    await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
    await checkGuideStart('en','light');
    await visit('en/nacre-theme.html?mode=dark');
    assert.equal(await page.locator('html').getAttribute('data-site-theme'),'light');
    await checkSiteArtwork(page,'nacre');
    assert.equal(await page.locator('#theme').textContent(),'Site light');
    await page.locator('#theme').click();
    await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
    await page.locator('#theme').click();
    await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
    assert.equal(await page.locator('html').getAttribute('data-site-theme'),'dark');
    await visit('ko/iriver-theme.html');
    assert.equal(await page.locator('html').getAttribute('data-page-skin'),'iriver');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundImage),'none','iRiver has no decorative wallpaper');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(16, 28, 46)','iRiver Ravenclaw dark');
    await page.locator('#theme').click();
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(241, 237, 246)','iRiver Blueberry light');
    await page.locator('#theme').click();
    await visit('ko/index.html');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','General preference restored after theme guides');
    await page.locator('a.lang').click();
    assert.match(page.url(),/\/en\/index\.html$/);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    assert.equal(await page.locator('.project-card[href="'+personaHref+'"]').count(),1);
    assert.equal(await page.locator('.project-card[href="'+personaHref+'"] h3').textContent(),'Korean Hippie Perm (Persona Pack)');
    assert.match(await page.locator('.nav-link[href="'+personaHref+'"]').innerText(),/Korean Hippie Perm \(Persona Pack\)/);
    await page.locator('.project-card[href="'+personaHref+'"]').click();
    await page.locator('.gallery').waitFor();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','Persona uses the shared studio preference');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(27, 27, 25)');
    assert.equal(await page.locator('h1').textContent(),'Korean Hippie Perm (Persona Pack)');
    assert.match(await page.title(),/^Korean Hippie Perm \(Persona Pack\)/);
    await page.locator('#lang').click();
    assert.equal(await page.locator('h1').textContent(),'한국인 히피펌 페르소나');
    assert.equal(await page.locator('.heading .desc').textContent(),'Korean Hippie Perm (Persona Pack)');
    assert.match(await page.title(),/^한국인 히피펌 페르소나/);
    await page.locator('#lang').click();
    assert.equal(await page.locator('h1').textContent(),'Korean Hippie Perm (Persona Pack)');
    assert.equal(await page.locator('.gallery .item').count(),12);
    assert.equal(await page.locator('.gallery .save[download]').count(),12);
    const unloadedPersona=await page.locator('.gallery img').evaluateAll(async imgs=>{
      await Promise.all(imgs.map(async img=>{img.loading='eager';try{await img.decode()}catch{}}));
      return imgs.filter(img=>!img.naturalWidth).map(img=>img.src);
    });
    assert.deepEqual(unloadedPersona,[],'Broken persona images');
    await page.locator('.image-button').first().click();
    assert.equal(await page.locator('#viewer').evaluate(x=>x.open),true);
    assert.equal(await page.locator('#viewer-count').textContent(),'01 / 12');
    await page.locator('#next').click();
    assert.equal(await page.locator('#viewer-count').textContent(),'02 / 12');
    assert.equal(await page.locator('#viewer-save').getAttribute('download'),'korean-hippie-perm-02.webp');
    await page.locator('#close').click();
    const personaZip=await page.request.get(base+'persona/korean-hippie-perm/korean-hippie-perm-persona-pack.zip');
    assert.equal(personaZip.status(),200);
    const zipBytes=await personaZip.body();
    assert.equal(zipBytes.subarray(0,4).toString('hex'),'504b0304');
    assert.ok(zipBytes.length>1000000,'Persona ZIP is incomplete');
    for(const lang of ['ko','en']){
      for(const slug of slugs){
        await visit(lang+'/'+slug+'.html');
        assert.ok((await page.locator('article.doc').innerText()).trim().length>(slug==='iriver-theme'?200:1000),lang+'/'+slug+' empty');
        assert.equal(await page.locator('.demo-reference').count(),0,lang+'/'+slug+' obsolete image disclosure');
        assert.equal(await page.locator('#zoom-original').count(),0,lang+'/'+slug+' original image button');
        assert.equal(await page.locator('article.doc a').filter({hasText:/^(?:원본 화면 보기|전체 화면 보기|원래 설명 이미지 보기|View original screen|View full screen|View original illustration)$/i}).count(),0,lang+'/'+slug+' duplicate original link');
        const panelAttr={'phrase-desk':'phrase',folio:'folio','lorebook-ordering':'stlo','worldinfo-info':'wii','lore-manager':'lm'}[slug];
        if(panelAttr){
          const widths=await page.locator('article.doc [data-'+panelAttr+'-preview]').evaluateAll(nodes=>nodes.map(x=>x.getBoundingClientRect().width).filter(Boolean));
          assert.ok(widths.length&&widths.every(w=>w<=491),lang+'/'+slug+' preview widths '+widths);
        }
        const maxImages={'konggomul-talk':0,'map':0,'phrase-desk':0,'folio':0,'memory-books':0,'lorebook-ordering':0,'worldinfo-info':0,'lore-manager':0,'sloth-guide':0};
        if(slug==='lorebook-ordering')for(const id of ['preview-stlo-budget','preview-stlo-jev'])assert.equal(await page.locator('#'+id).count(),1,lang+' missing integration anchor '+id);
        if(slug in maxImages){const n=await page.locator('article.doc img[src*="/assets/notion/"],article.doc img[src*="/assets/github/"]').count();assert.ok(n<=maxImages[slug],lang+'/'+slug+' redundant images: '+n);console.log('IMAGE_AUDIT '+lang+'/'+slug+' '+n);}
        const broken=await page.locator('article.doc img').evaluateAll(async imgs=>{
          const first=imgs[0];if(!first)return [];
          first.loading='eager';try{await first.decode()}catch{}
          return first.naturalWidth===0?[first.src]:[];
        });
        assert.deepEqual(broken,[],lang+'/'+slug+' broken image');
      }
    }
    for(const lang of ['ko','en']){
      await visit(lang+'/index.html');
      assert.equal(await page.locator('.project-card[href="chat-kit.html"]').count(),1,lang+' Chat Kit home card');
      assert.equal(await page.locator('.home-section a[href*="/sloth-copilot"],.home-section a[href*="/sloth-chat-completion-tabs"]').count(),0,lang+' removed extension listing');
      await visit(lang+'/chat-kit-updates.html');
      assert.equal(await page.locator('.guide-page-tabs a[aria-current="page"]').getAttribute('href'),'chat-kit-updates.html');
      assert.equal(await page.locator('article.guide-updates-doc .guide-update-entry h3').first().innerText(),'1.0.5');
      assert.equal(await page.locator('script[src*="chat-kit-guide.js"]').count(),0);
      const search=await page.request.get(base+lang+'/search.json');
      assert.equal(search.status(),200);
      assert.match(await search.text(),/chat-kit/i,lang+' Chat Kit missing in search');
      await visit(lang+'/chat-kit.html');
      assert.equal(await page.locator('.guide-page-tabs a[aria-current="page"]').getAttribute('href'),'chat-kit.html');
      assert.equal(await page.locator('article.doc h1').count(),0,'no duplicate title');
      const ckInstall=page.locator('article.doc > .ck-guide-install.callout.blue_bg');
      assert.equal(await ckInstall.locator('pre').innerText(),'https://github.com/AmbasaS2/chat-kit');
      assert.equal(await ckInstall.locator('a[href="https://github.com/AmbasaS2/chat-kit"]').count(),1);
      await ckInstall.locator('.code-copy').click();
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://github.com/AmbasaS2/chat-kit');
      assert.equal(await page.locator('article.doc > .ck-guide-audience.callout.yellow_bg li').count(),3);
      const ckQuick=page.locator('article.doc > .ck-guide-quick.callout.blue_bg');
      assert.deepEqual(await ckQuick.locator('ul > li').allTextContents(),lang==='ko'?[
        'PC: 채팅 메시지 우클릭','모바일: 메시지 이름, 날짜 또는 빈 여백 더블탭','문장 수정: 수정할 문장 드래그 → 연필 버튼 → 수정 후 저장','메뉴 설정: 확장 관리 → Chat Kit → 표시할 항목 선택'
      ]:[
        'PC: Right-click a chat message','Mobile: Double-tap the message name, timestamp or blank space','Passage editing: Select the passage → Pencil button → Edit and save','Menu settings: Extension management → Chat Kit → Choose items to show'
      ]);
      assert.equal(await ckQuick.locator('.path-steps,.path-step').count(),0);
      assert.match(await page.locator('article.doc > h2:has(+ .ck-guide-mode)').innerText(),lang==='ko'?/사용 설명서/:/User guide/);
      const ckMenuInstruction=page.locator('.ck-guide-section > h3 + .ck-guide-menu-instruction');
      assert.equal(await ckMenuInstruction.count(),1);
      assert.match(await ckMenuInstruction.innerText(),lang==='ko'?/우클릭.*더블탭/:/right-click.*double-tap/);
      const ckMode=page.locator('[data-ck-mode]');
      const ckModeNote=page.locator('.ck-guide-mode-note');
      assert.equal(await ckModeNote.isVisible(),false);
      const ckMenu=page.locator('[data-ck-preview="menu"]');
      const ckSettings=page.locator('[data-ck-preview="settings"]');
      const copyText=lang==='ko'?'원문 복사':'Copy original';
      const translationText=lang==='ko'?'번역문 복사':'Copy translation';
      assert.equal(await page.locator('a[href="https://github.com/AmbasaS2/chat-kit"]').count()>=1,true);
      await page.locator('.copy-install').click();
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://github.com/AmbasaS2/chat-kit');
      assert.equal(await page.locator('[data-ck-preview]').count(),5);
      assert.equal(await ckSettings.locator('.ck-guide-settings-group').count(),4);
      assert.equal(await page.locator('.ck-guide-chat').count(),0);
      assert.equal(await ckMenu.getByRole('button',{name:translationText}).count(),0);
      await ckMenu.getByRole('button',{name:copyText}).click();
      assert.match(await ckMenu.locator('.ck-guide-status').innerText(),lang==='ko'?/클립보드에 복사됩니다/:/Copies to the clipboard/);
      assert.equal(await ckMenu.locator('textarea').count(),0);
      await ckMode.check();
      assert.equal(await ckModeNote.isVisible(),true);
      assert.equal(await ckModeNote.innerText(),lang==='ko'?'프레이즈 데스크 호환 기능을 함께 안내합니다.':'Includes guidance on features compatible with Phrase Desk.');
      assert.equal(await ckMenu.getByRole('button',{name:translationText}).count(),1);
      assert.equal(await ckSettings.getByText(translationText,{exact:true}).count()>=1,true);
      await ckMode.uncheck();
      assert.equal(await ckModeNote.isVisible(),false);
      assert.equal(await ckMenu.getByRole('button',{name:translationText}).count(),0);
      const ratio=await ckMenu.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)/parseFloat(getComputedStyle(el.parentElement).fontSize));
      assert.ok(Math.abs(ratio-.9)<.015,lang+' Chat Kit preview font scale '+ratio);
      for(const panel of [ckMenu,ckSettings]){
        const scales=await panel.evaluate(el=>{
          const base=parseFloat(getComputedStyle(el.parentElement).fontSize);
          const info=el.querySelector('.ck-guide-menu-head'),item=el.querySelector('.ck-guide-menu-item');
          return {info:parseFloat(getComputedStyle(info).fontSize)/base,item:parseFloat(getComputedStyle(item).fontSize)/base};
        });
        assert.ok(Math.abs(scales.info-.8)<.015,lang+' chat information font scale '+scales.info);
        assert.ok(Math.abs(scales.item-.9)<.015,lang+' menu item font scale '+scales.item);
      }
      // Opening a confirmation or nested menu must preserve the main menu.
      const primary=ckMenu.locator('.ck-guide-menu-main'),detail=ckMenu.locator('.ck-guide-menu-detail');
      const itemCount=await primary.locator('.ck-guide-menu-item').count();
      const checkDetail=async()=>{
        assert.equal(await primary.isVisible(),true);
        assert.equal(await primary.locator('.ck-guide-menu-item').count(),itemCount);
        assert.equal(await detail.isVisible(),true);
        const state=await ckMenu.evaluate(el=>{
          const rect=node=>{const r=node.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
          const base=parseFloat(getComputedStyle(el.parentElement).fontSize);
          const main=el.querySelector('.ck-guide-menu-main'),detail=el.querySelector('.ck-guide-menu-detail');
          return {layout:rect(el.querySelector('.ck-guide-menu-layout')),main:rect(main),detail:rect(detail),title:parseFloat(getComputedStyle(detail.querySelector('.ck-guide-title')).fontSize)/base};
        });
        assert.ok(Math.abs(state.title-.9)<.015,lang+' popup title font scale '+state.title);
        if(state.layout.width>=state.main.width+state.detail.width+12-1)assert.ok(state.detail.x>=state.main.right+10&&Math.abs(state.detail.y-state.main.y)<2,lang+' detail beside menu');
        else assert.ok(state.detail.y>=state.main.bottom+10,lang+' detail below menu');
      };
      for(const name of (lang==='ko'?['스와이프 청소','ST 새로고침','이 메시지만 삭제','최신까지 삭제']:['Clean swipes','Refresh ST','Delete this message','Delete through latest'])){
        await primary.getByText(name,{exact:true}).click();await checkDetail();
        assert.equal(await ckMenu.locator('.ck-guide-status').innerText(),'');
        await detail.getByRole('button',{name:lang==='ko'?'취소':'Cancel',exact:true}).click();
        assert.equal(await detail.count(),0);assert.equal(await primary.locator('.ck-guide-menu-item').count(),itemCount);
      }
      const swipesText=lang==='ko'?'스와이프 청소':'Clean swipes';
      await primary.getByText(swipesText,{exact:true}).click();
      await detail.getByRole('button',{name:swipesText,exact:true}).click();
      assert.equal(await detail.count(),0);
      assert.match(await ckMenu.locator('.ck-guide-status').innerText(),lang==='ko'?/현재 스와이프만 남습니다/:/Only the current swipe remains/);
      for(const name of (lang==='ko'?['채팅 바로가기','이름 가리기','범위 숨기기 / 해제','연결 설정']:['Jump to chat position','Capture alias','Hide / unhide range','Connection settings'])){
        await primary.getByText(name,{exact:true}).click();await checkDetail();
        await detail.getByRole('button',{name:lang==='ko'?/뒤로/:/Back/}).click();assert.equal(await detail.count(),0);
      }
      const connection=page.locator('[data-ck-preview="connection"]');
      await connection.locator('.ck-guide-menu-main').getByText(lang==='ko'?'모델':'Model',{exact:true}).click();
      assert.equal(await connection.locator('.ck-guide-menu-main').isVisible(),true);
      assert.equal(await connection.locator('.ck-guide-menu-detail').isVisible(),true);
      await connection.locator('.ck-guide-menu-detail').getByText('Example small model',{exact:true}).click();
      assert.equal(await connection.locator('.ck-guide-menu-detail').count(),0);
      assert.match(await connection.locator('.ck-guide-menu-main').innerText(),/Example small model/);
      // In Phrase Desk mode both the original and translated text support selection.
      await ckMode.check();
      const editPanel=page.locator('[data-ck-preview="edit"]'),editForm=editPanel.locator('.ck-guide-editor');
      assert.match(await page.locator('#chat-kit-edit .ck-guide-hint [data-ck-phrase]').innerText(),lang==='ko'?/원문 또는 번역문을 드래그/:/original or translation/);
      const dragExample=async(selector,selected)=>{
        await editPanel.locator(selector).evaluate((el,selected)=>{
          const n=el.firstChild,i=n.textContent.indexOf(selected);if(i<0)throw Error('Sample selection not found');
          const range=document.createRange();range.setStart(n,i);range.setEnd(n,i+selected.length);
          const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
          el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));
        },selected);
        const selectionButtons=editPanel.locator('.ck-guide-select-actions');
        await selectionButtons.getByRole('button',{name:'Aa',exact:true}).waitFor();
        assert.equal(await selectionButtons.locator('button').count(),2);
        await page.waitForTimeout(120);
        await selectionButtons.locator('button').nth(1).click();
        await editForm.waitFor();
      };
      for(const [selector,selected,original,translation] of [
        ['.ck-guide-text','He paused.','He paused.','그는 잠시 멈췄다.'],
        ['.ck-guide-translation','그는 잠시 멈췄다.','He paused.','그는 잠시 멈췄다.'],
        ['.ck-guide-translation','그는 조용히 미소 지었다.','He smiled quietly.','그는 조용히 미소 지었다.']
      ]){
        await dragExample(selector,selected);
        assert.equal(await editForm.locator('textarea').nth(0).inputValue(),original);
        assert.equal(await editForm.locator('textarea').nth(1).inputValue(),translation);
        assert.equal(await editForm.locator('textarea').nth(1).evaluate(el=>el.readOnly),false);
        await editForm.getByRole('button',{name:lang==='ko'?'취소':'Cancel',exact:true}).click();
      }
      await dragExample('.ck-guide-translation','그는 조용히 미소 지었다.');
      await editForm.locator('textarea').nth(1).fill('그는 나직하게 웃었다.');
      const reverse=editForm.getByLabel(lang==='ko'?'저장 후 원문에 반영 (선택 시 API 호출)':'Apply to original after saving (optional API request)');
      assert.equal(await reverse.isEnabled(),true);await reverse.check();
      await editForm.getByRole('button',{name:lang==='ko'?'저장':'Save',exact:true}).click();
      assert.equal(await editPanel.locator('.ck-guide-text').innerText(),'He paused. He laughed softly.');
      assert.equal(await editPanel.locator('.ck-guide-translation').innerText(),'그는 잠시 멈췄다. 그는 나직하게 웃었다.');
      await editPanel.getByRole('button',{name:lang==='ko'?'초기화':'Reset example',exact:true}).click();
      await dragExample('.ck-guide-translation','잠시');
      assert.equal(await editForm.locator('textarea').nth(0).inputValue(),'He paused. He smiled quietly.');
      assert.equal(await editForm.locator('textarea').nth(1).inputValue(),'잠시');
      await editForm.locator('textarea').nth(1).fill('잠깐');
      assert.equal(await editForm.getByLabel(lang==='ko'?'저장 후 원문에 반영 (선택 시 API 호출)':'Apply to original after saving (optional API request)').isDisabled(),true);
      await editForm.getByRole('button',{name:lang==='ko'?'저장':'Save',exact:true}).click();
      assert.equal(await editPanel.locator('.ck-guide-text').innerText(),'He paused. He smiled quietly.');
      assert.equal(await editPanel.locator('.ck-guide-translation').innerText(),'그는 잠깐 멈췄다. 그는 조용히 미소 지었다.');
      await ckMode.uncheck();
    }
    await visit('ko/phrase-desk.html');
    await page.locator('.copy-install').click();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://github.com/AmbasaS2/phrase-desk');
    await require('./phrase-guide-check.cjs').checkPhrase(page,base,out);
    await visit('ko/memory-books.html');
    if(await page.locator('article.doc .image-link:visible').count()){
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
    }
    await page.locator('#search-open').click();
    await page.locator('#search-input').fill('Jev');
    await page.locator('#search-results .search-result').first().waitFor();
    assert.ok(await page.locator('#search-results .search-result').count()>0);
    await page.keyboard.press('Escape');
    async function checkFolioBooks(panel){
      const click=key=>panel.locator('[data-cp="'+key+'"]').click();
      await click('manage:0');
      assert.match(await panel.locator('.fg-lore-entry').innerText(),/(연결된 로어북|Linked lorebooks)\s*3/);
      await click('sheet-sub:lore');
      await click('book-toggle');
      await panel.locator('[data-cpf="findBook"]').fill('hogw');
      await click('book-main:0');
      await click('book-extra');
      await panel.locator('[data-cpf="pickBook"]').first().check();
      await panel.locator('[data-cpf="findBook"]').fill('Potions');
      await panel.locator('[data-cpf="pickBook"]').check();
      await click('book-add');
      assert.match(await panel.locator('.fg-lore [role="status"]').innerText(),/6/);
      await click('book-unlink:0');
      assert.equal(await panel.locator('.fg-book-list .fg-book-row').count(),5);
      await click('sheet-sub-close');
      assert.match(await panel.locator('.fg-lore-entry').innerText(),/5/);
      await click('sheet-close');
    }
    for(const lang of ['ko','en']){
      await visit(lang+'/folio.html');
      await checkFolioBooks(page.locator('[data-folio-preview="character-manage"]'));
      const ids=['quick','home','filter','sort','drawer','chat-actions','memo','pin','character-manage','persona-manage','settings','appearance','font','debug'];
      assert.equal(await page.locator('[data-folio-preview]').count(),ids.length);
      for(const id of ids){const p=page.locator('[data-folio-preview="'+id+'"]');assert.ok(await p.locator('.fo-frame').isVisible(),lang+'/'+id+' hidden');if(id==='debug')assert.ok(await p.locator('[data-cp="debug"]').isVisible(),lang+'/debug missing button');else assert.ok((await p.innerText()).trim().length>15,lang+'/'+id+' empty');}
      assert.equal(await page.locator('[data-folio-common]').count(),1,lang+' repeated common settings');
      assert.ok(await page.locator('[data-folio-preview] .folio-grid').evaluateAll(xs=>xs.every(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length===3)),lang+' default grid columns');
      assert.equal(await page.locator('[data-folio-preview="settings"] .folio-device-settings[open]').count(),0);
      assert.equal(await page.locator('[data-folio-preview="appearance"] [data-cpf="font"]').count(),0);
      assert.equal(await page.locator('[data-folio-preview="font"] [data-cpf="style"]').count(),0);
      assert.equal(await page.locator('[data-folio-preview="debug"] .folio-grid').count(),0);
    }
    await visit('ko/folio.html');
    const fg=id=>page.locator('[data-folio-preview="'+id+'"]');
    const folio=fg('quick');
    assert.equal(await folio.locator('.folio-mode-button').getAttribute('aria-label'),'페르소나 목록으로 전환');
    assert.equal(await folio.locator('.folio-view-button').count(),2);
    assert.equal(await folio.locator('.folio-card').first().locator('.folio-card-tag').count(),3);
    assert.equal(await folio.locator('.folio-card-tag-overflow').first().innerText(),'+1');
    assert.ok(await folio.locator('.folio-name-line .folio-resume').first().isVisible());
    await folio.locator('[data-cp="filter-menu:tags"]').click();
    await folio.locator('[data-cp="tag:Marauders"]').click();
    assert.equal(await folio.locator('.folio-card').count(),4);
    await folio.locator('[data-cp="tag:all"]').click();
    await folio.locator('[data-cp="filter-menu:tags"]').click();
    await folio.locator('[data-cp="view:list"]').click();
    assert.equal(await folio.locator('.fg-native-root').getAttribute('data-view'),'list');
    await folio.locator('[data-cp="view:grid"]').click();
    await folio.locator('[data-cpf="query"]').fill('Peter Parker');
    assert.equal(await folio.locator('.folio-card').count(),1);
    await folio.locator('[data-cpf="query"]').fill('');
    await folio.locator('.folio-card-open[data-cp="open:0"]').click();
    assert.equal(await folio.locator('.folio-chat-row').count(),5);
    await folio.locator('[data-cp="chat-next"]').click();
    assert.equal(await folio.locator('.folio-chat-row').count(),3);
    await folio.locator('[data-cp="chat-prev"]').click();
    await folio.locator('[data-cpf="chatQuery"]').fill('기숙사 벽난로');
    await folio.locator('[data-cp="chat-menu:1"]').click();
    await folio.locator('.fg-chat-menu [data-cp="rename:1"]').click();
    await folio.locator('[data-cpf="renameDraft"]').fill('Renamed room');
    await folio.locator('[data-cp="rename-save:1"]').click();
    await folio.locator('[data-cpf="chatQuery"]').fill('Renamed room');
    assert.equal(await folio.locator('.folio-chat-row').count(),1);
    assert.match(await folio.locator('.folio-chat-list').innerText(),/Renamed room/);
    await folio.locator('[data-cp="close-drawer"]').click();
    const prefs=fg('settings');
    await prefs.locator('[data-cp="tab:mobile"]').click();
    await prefs.locator('[data-cpf="cols"]').selectOption('2');
    assert.equal(await prefs.locator('.folio-grid').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),2);
    await prefs.locator('[data-cp="tab:pc"]').click();
    assert.equal(await prefs.locator('[data-cpf="cols"]').inputValue(),'3');
    await prefs.locator('[data-cp="tab:mobile"]').click();
    assert.equal(await prefs.locator('[data-cpf="cols"]').inputValue(),'2');
    await prefs.screenshot({path:out+'/folio-workspace.png'});
    const memo=fg('memo');await memo.locator('[data-cpf="memoDraft"]').fill('무니 메모\n두번째 줄');await memo.locator('[data-cp="memo-save:0"]').click();assert.match(await memo.locator('.folio-card').first().innerText(),/무니 메모/);
    const pin=fg('pin');await pin.locator('[data-cp="pin:1"]').click();assert.equal(await pin.locator('.fg-pin-indicator').count(),2);
    const drawer=fg('drawer');await drawer.locator('[data-cp="new-chat"]').click();assert.ok(await drawer.locator('.fg-chat-screen').isVisible());await drawer.locator('[data-cp="return-home"]').click();assert.ok(await drawer.locator('.fg-shelf').isVisible());
    const settingsF=fg('settings');await settingsF.locator('[data-cpf="enabled"]').uncheck();assert.match(await settingsF.innerText(),/비활성화/);await settingsF.locator('[data-cpf="enabled"]').check();
    const cleanupF=settingsF;await cleanupF.locator('[data-cp="info"]').click();assert.match(await cleanupF.innerText(),/캐릭터, 채팅, 태그/);await cleanupF.locator('[data-cp="cleanup"]').click();await cleanupF.locator('[data-cp="cleanup-confirm"]').click();assert.equal(await cleanupF.locator('.fg-pin-indicator').count(),0);
    const debugF=fg('debug');await debugF.locator('[data-cp="debug"]').click();assert.ok(await debugF.locator('.fg-log').isVisible());
    await settingsF.locator('[data-cp="enabled-info"]').click();assert.match(await settingsF.innerText(),/Recent Chats의 두 표시 개수가 1/);await settingsF.locator('[data-cp="enabled-info"]').click();assert.equal(await page.locator('[data-folio-preview="recent"]').count(),0);
    const manage=fg('character-manage');
    await manage.locator('[data-cp="manage:0"]').click();
    assert.ok(await manage.locator('.fg-people-panel').isVisible());
    await manage.locator('[data-cp="sheet-translate"]').click();
    assert.match(await manage.locator('[data-cpf="sheet-description"]').inputValue(),/이름:/);
    await manage.locator('[data-cp="sheet-sub:images"]').click();
    await manage.locator('[data-cp="avatar-add"]').click();
    assert.equal(await manage.locator('.fg-avatar-tile').count(),4);
    await manage.locator('.fg-avatar-tile').nth(1).click();
    assert.ok(await manage.locator('.fg-avatar-tile').nth(1).evaluate(n=>n.classList.contains('selected')));
    await manage.locator('[data-cp="sheet-sub-close"]').click();
    await manage.locator('[data-cp="sheet-close"]').click();
    await manage.locator('[data-cp="switch-mode"]').click();
    assert.equal(await manage.locator('.folio-card').count(),3);
    await manage.locator('[data-cp="open:100"].folio-card-open').click();
    await manage.locator('[data-cp="sheet-sub:lore"]').click();
    assert.equal(await manage.locator('[data-cp="book-extra"]').count(),0);
    await manage.locator('[data-cp="sheet-sub-close"]').click();
    await manage.locator('[data-cp="sheet-tags"]').click();
    await manage.locator('[data-cpf="tagDraft"]').fill('Fantasy');
    await manage.locator('[data-cp="tag-save"]').click();
    assert.match(await manage.locator('.fg-tag-list').innerText(),/Fantasy/);
    await manage.locator('[data-cp="sheet-sub:links"]').first().click();
    await manage.locator('[data-cpf="linkQuery"]').fill('시리우스');
    await manage.locator('[data-cpf="linkPick"]').selectOption('1');
    await manage.locator('[data-cp="link-person"]').click();
    assert.match(await manage.locator('.fg-person-link-row').last().innerText(),/시리우스/);
    const tr=fg('settings');
    await tr.locator('[data-cp="translation-settings"]').click();
    assert.equal(await tr.locator('[data-cpf="tr-show"]').isChecked(),true);
    assert.equal(await tr.locator('[data-cpf="tr-auto"]').isChecked(),false);
    await tr.locator('[data-cpf="tr-provider"]').selectOption('profile');
    const promptBox=tr.locator('[data-cpf="tr-prompt"]');
    assert.equal(await promptBox.inputValue(),'');
    await promptBox.fill('Keep names');
    await tr.locator('[data-cp="prompt-reset"]').click();
    assert.equal(await promptBox.inputValue(),'');
    assert.equal(await tr.locator('[data-cp="prompt-preview"]').count(),0);
    const help=tr.locator('[data-cp="translation-help"]');await help.click();assert.equal(await help.getAttribute('aria-expanded'),'true');
    assert.match(await page.locator('.fg-faq').first().textContent(),/뻥치지 마!/);
    assert.ok(!(await page.locator('article.doc').textContent()).includes('캐릭터 정보·그리팅 먼저 열기 / 전체 채팅 일괄 검색'));
    console.log('FOLIO PASS: all contextual panels, search, paging, chat rename, independent device settings, notes, pins, cleanup and activation help');
    await require('./stlo-browser-check.cjs').checkSTLO(page,visit,out);
    await require('./worldinfo-browser-check.cjs').check(page,visit,out);
    await require('./lore-manager-browser-check.cjs').checkLoreManager(page,visit,out);
    await require('./sloth-guide-check.cjs').check(page,visit,out);
    await require('./suite-reading-check.cjs').checkReading(page,visit);
    {
    // Every manual section must have a self-contained, immediately usable workspace.
    const kongIds=['quick','opening','dock','toolbar','roles','rooms','guest','group','group-chat','group-manage','chat','message','context','context-group','reply-settings','appearance','backup','cleanup'];
    for(const lang of ['ko','en']){
      await visit(lang+'/konggomul-talk.html');
      assert.equal(await page.locator('[data-kong-preview]').count(),kongIds.length);
      assert.equal(await page.locator('article.doc img[src*="/assets/notion/"],article.doc img[src*="/assets/github/"]').count(),0);
      assert.ok(!(await page.locator('article.doc').innerText()).includes(lang==='ko'?'지금 대화 중인 캐릭터를 별도의 채팅방으로 데려오자':'Bring your current RP character into a separate chat room'));
      const doc=page.locator('article.doc');
      assert.equal(await doc.locator('.kg-demo-note,.kg-example-head>span,.kg-facts').count(),0);
      assert.ok(!(await doc.innerText()).includes(lang==='ko'?'아래 체험창은 모두 예시 데이터로 작동합니다.':'All previews below use sample data.'));
      assert.equal(await doc.locator('.kg-key-notes').count(),2);
      assert.ok(await doc.locator('.kg-notes').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=14));
      for(const id of kongIds)assert.ok((await page.locator('[data-kong-preview="'+id+'"]').innerText()).trim().length>0,id+' empty '+lang);
    }
    await visit('ko/konggomul-talk.html');
    const kg=id=>page.locator('[data-kong-preview="'+id+'"]');
    const kong=kg('quick');
    assert.match(await kong.innerText(),/리무스/);
    await kong.locator('[data-sc="new"]').click();
    await kong.locator('[data-sc="mode:groupTalk"]').click();
    assert.ok(await kong.locator('[data-sc="create-group"]').isDisabled());
    for(const who of ['remus','sirius','james','peter'])await kong.locator('[data-member="'+who+'"]').check();
    await kong.locator('[data-sc="create-group"]').click();
    assert.match(await kong.locator('.kg-messages').innerText(),/피터 파커/);
    await kong.locator('[data-sc-field="draft"]').fill('안녕!');
    await kong.locator('.kg-input-row button[type=submit]').click();
    await kong.locator('[data-sc="show-all"]').click();
    assert.match(await kong.locator('.kg-messages').innerText(),/안녕!/);
    assert.match(await kong.locator('.kg-messages').innerText(),/지하철/);
    await kong.locator('[data-sc="settings"]').click();
    await kong.locator('[data-sc="theme:melonSoda"]').click();
    assert.equal(await kong.locator('.kg-frame').getAttribute('data-kt-theme'),'melonSoda');
    const open=kg('opening');
    assert.equal(await open.locator('.kg-rp,.kg-rp-input,.kg-global-settings').count(),0);
    assert.equal(await open.locator('button').count(),1);
    await open.locator('[data-sc="open-panel"]').click();
    assert.ok(await open.locator('.kg-room-list').isVisible());
    const dock=kg('dock');
    assert.equal(await dock.locator('[data-sc="cleanup-menu"],[data-sc="debug"],[data-sc-field="profile"]').count(),0);
    assert.equal(await dock.locator('.kg-rp-input textarea').count(),1);
    await dock.locator('[data-sc-field="position"]').selectOption('below');
    assert.ok(await dock.locator('.kg-rp-input').evaluate(el=>el.nextElementSibling?.classList.contains('kg-frame')));
    await dock.locator('[data-sc="min"]').click();
    assert.ok(await dock.locator('.kg-rp-input .kg-launcher').isVisible());
    await dock.locator('[data-sc-field="dock"]').selectOption('right');
    assert.ok(await dock.locator('.kg-rp-input .kg-launcher').evaluate(el=>el.nextElementSibling?.classList.contains('kg-rp-send')));
    await dock.locator('[data-sc="min"]').click();
    assert.ok(await dock.locator('.kg-frame').isVisible());
    await dock.locator('[data-sc-field="dock"]').selectOption('floating');
    assert.equal(await dock.locator('[data-sc-field="position"]').count(),0);
    await dock.locator('[data-sc-field="dock"]').selectOption('left');
    assert.equal(await dock.locator('[data-sc-field="position"]').inputValue(),'below');
    const toolbar=kg('toolbar');
    await toolbar.locator('[data-sc="roombar"]').click();
    assert.ok(await toolbar.locator('[data-sc="room-pin:1"]').isVisible());
    await toolbar.locator('[data-sc="min"]').click();
    assert.ok(await toolbar.locator('.kg-launcher').isVisible());
    await toolbar.locator('[data-sc="min"]').click();
    assert.ok(await toolbar.locator('.kg-messages').isVisible());
    await toolbar.locator('[data-sc="close"]').click();
    assert.equal(await toolbar.locator('.kg-launcher').count(),0);
    assert.equal(await toolbar.locator('.kg-rp,.kg-rp-input').count(),0);
    await toolbar.locator('[data-sc="open-panel"]').click();
    assert.ok(await toolbar.locator('.kg-room-list').isVisible());
    const roles=kg('roles');
    assert.equal(await roles.locator('.kg-mode-card').count(),6);
    await roles.locator('[data-sc="mode:parallel"]').click();
    assert.match(await roles.locator('.kg-messages').innerText(),/참을성은 품절/);
    const rooms=kg('rooms');
    await rooms.locator('[data-sc="rename:1"]').click();
    await rooms.locator('[data-sc-field="modalName"]').fill('초콜릿 비밀 회의');
    await rooms.locator('[data-sc="modal-confirm"]').click();
    assert.match(await rooms.locator('.kg-room-list').innerText(),/초콜릿 비밀 회의/);
    await rooms.locator('[data-sc-field="search"]').fill('초콜릿');
    assert.equal(await rooms.locator('.kg-room').count(),1);
    await rooms.locator('[data-sc="room:1"]').click({button:'right'});
    await rooms.locator('[data-sc="room-pin:1"]').click();
    assert.match(await rooms.locator('.kg-feedback').innerText(),/고정/);
    const guest=kg('guest');
    await guest.locator('[data-sc-field="guestSearch"]').fill('시리우스');
    assert.equal(await guest.locator('.kg-person-option').count(),1);
    await guest.locator('[data-sc="guest:sirius"]').click();
    assert.match(await guest.locator('.kg-messages').innerText(),/무니/);
    const group=kg('group');
    assert.ok(await group.locator('[data-sc="create-group"]').isDisabled());
    await group.locator('[data-member="remus"]').check();
    assert.ok(await group.locator('[data-sc="create-group"]').isDisabled());
    await group.locator('[data-member="peter"]').check();
    assert.ok(await group.locator('[data-sc="create-group"]').isEnabled());
    const gc=kg('group-chat');
    await gc.locator('[data-sc-field="draft"]').fill('오늘 계획은?');
    await gc.locator('.kg-input-row button[type=submit]').click();
    await gc.locator('[data-sc="show-all"]').click();
    assert.match(await gc.locator('.kg-messages').innerText(),/피터 파커/);
    await gc.locator('.kg-bubble').last().click({button:'right'});
    assert.equal(await gc.locator('[data-sc^="msg-regen:"]').count(),0);
    const gm=kg('group-manage');
    await gm.locator('[data-sc="edit-members"]').click();
    await gm.locator('[data-member="james"]').uncheck();
    await gm.locator('[data-sc="create-group"]').click();
    assert.equal(await gm.locator('.kg-participants>div').count(),3);
    await gm.locator('[data-sc="unlink-rp"]').click();
    assert.match(await gm.locator('.kg-rp-state').innerText(),/연결 해제/);
    await gm.locator('[data-sc="rp-change"]').click();
    await gm.locator('[data-sc="rp-choice:saved"]').click();
    assert.match(await gm.locator('.kg-rp-state').innerText(),/저장한 참고 맥락/);
    const chat=kg('chat');
    await chat.locator('[data-sc-field="draft"]').fill('OOC: 다음은?');
    await chat.locator('[data-sc-field="draft"]').press('Enter');
    await chat.locator('.kg-bubble').last().filter({hasText:/OOC: 지금 장면/}).waitFor();
    const msg=kg('message');
    await msg.locator('[data-sc="msg-regen:1"]').click();
    assert.match(await msg.locator('.kg-swipe').innerText(),/2\/2/);
    await msg.locator('[data-sc="swipe-prev:1"]').click();
    assert.match(await msg.locator('.kg-swipe').innerText(),/1\/2/);
    await msg.locator('[data-message-menu="1"]').click({button:'right'});
    await msg.locator('[data-sc="msg-edit:1"]').click();
    await msg.locator('[data-sc-field="modalText"]').fill('초콜릿은 내 몫도 남겨 둬.');
    await msg.locator('[data-sc="modal-confirm"]').click();
    assert.match(await msg.locator('.kg-swipe').innerText(),/3\/3/);
    const context=kg('context');
    await context.locator('[data-sc-field="lore"]').uncheck();
    await context.locator('[data-sc-field="recent"]').fill('25');
    await context.locator('[data-sc="context-preview"]').click();
    assert.match(await context.locator('.kg-context-preview').innerText(),/최근 RP: 25개/);
    assert.match(await context.locator('.kg-context-preview').innerText(),/– 로어북/);
    await context.locator('[data-sc="modal-cancel"]').first().click();
    const groupContext=kg('context-group');
    assert.equal(await groupContext.locator('[data-sc-field="groupTokens"]').inputValue(),'1000');
    assert.equal(await groupContext.locator('[data-sc-field="groupMemory"]').inputValue(),'80');
    assert.ok(!(await groupContext.locator('[data-sc-field="groupPreset"]').isChecked()));
    const appearance=kg('appearance');
    await appearance.locator('[data-sc="theme:chocoStrawberry"]').click();
    await appearance.locator('[data-sc-field="nickname"]').fill('별빛하늘길다');
    assert.equal(await appearance.locator('[data-sc-field="nickname"]').inputValue(),'별빛하늘');
    assert.match(await appearance.locator('.kg-live-appearance').innerText(),/별빛하늘/);
    await appearance.locator('[data-sc-field="avatar"]').evaluate(el=>{el.value='38';el.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await appearance.locator('.kg-live-appearance .kg-avatar').evaluate(el=>el.getBoundingClientRect().width),38);
    await appearance.locator('[data-sc="back-settings"]').click();
    assert.equal(await appearance.locator('.kg-frame').getAttribute('data-kt-theme'),'chocoStrawberry');
    assert.match(await appearance.locator('.kg-messages').innerText(),/별빛하늘/);
    const backup=kg('backup');
    await backup.locator('[data-sc-field="scope"]').selectOption('guest');
    await backup.locator('[data-sc="data:import"]').click();
    assert.match(await backup.locator('.kg-modal').innerText(),/게스트톡 전체/);
    assert.match(await backup.locator('.kg-modal').innerText(),/백업/);
    await backup.locator('[data-sc="modal-cancel"]').first().click();
    await backup.locator('[data-sc="data:reset"]').click();
    await backup.locator('[data-sc="modal-confirm"]').click();
    assert.match(await backup.locator('.kg-feedback').innerText(),/예시 데이터만/);
    const clean=kg('cleanup');
    assert.equal(await clean.locator('[data-sc-field="dock"],[data-sc-field="profile"]').count(),0);
    assert.equal(await clean.locator('[data-sc="cleanup-menu"]').count(),1);
    await clean.locator('[data-sc="cleanup-menu"]').click();
    await clean.locator('[data-sc="cleanup:all"]').click();
    assert.match(await clean.locator('.kg-warning').innerText(),/새 초기화 백업은 생성되지 않습니다/);
    await clean.locator('[data-sc="modal-cancel"]').first().click();
    await clean.locator('[data-sc="debug"]').click();
    assert.ok(await clean.locator('.kg-modal').isVisible());
    await clean.locator('[data-sc="modal-cancel"]').first().click();
    const kongShot=await kg('appearance').screenshot({type:'jpeg',quality:65,path:out+'/kong-appearance.jpg'});
    console.log('KONG_APPEARANCE_JPEG '+kongShot.toString('base64'));
    const roleShot=await kg('group').screenshot({type:'jpeg',quality:65,path:out+'/kong-group.jpg'});
    console.log('KONG_GROUP_JPEG '+roleShot.toString('base64'));
    console.log('KONG PASS: all contextual starting states, room/guest/group workflows, message variants, local settings and scoped backup/cleanup.');
    }
    await visit('ko/map.html');
    const map=page.locator('[data-showcase="map"]');
    const mapSettings=page.locator('[data-map-preview="settings"]');
    await mapSettings.locator('[data-sc-field="theme"]').selectOption('around');
    await mapSettings.locator('[data-sc="toggle-board"]').click();
    assert.match(await mapSettings.locator('.mp-canvas').evaluate(x=>getComputedStyle(x).backgroundImage),/around\.svg/);
    await map.locator('.mp-marker[data-sc="place:library"]').click();
    assert.match(await map.locator('.mp-detail').innerText(),/도서관/);
    await map.locator('[data-sc="applymenu:place/library"]').click();
    await map.locator('[data-sc="apply:notebook"]').click();
    await map.locator('[data-sc="notebook"]').click();
    assert.match(await map.locator('.mp-detail').innerText(),/도서관/);
    await map.locator('[data-sc="current"]').click();
    assert.match(await map.locator('.mp-detail').innerText(),/그리핀도르 휴게실/);
    await map.locator('[data-sc="people"]').click();
    assert.equal(await map.locator('.mp-person').count(),0);
    await mapSettings.locator('[data-sc-field="font"]').evaluate(x=>{x.value='18';x.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await mapSettings.locator('.mp-font-output').innerText(),'18px');
    await map.screenshot({path:out+'/map.png'});

    for(const lang of ['ko','en']){
      await visit(lang+'/map.html');
      const ids=['quick','settings','opening','board','toolbar','location','person','quests','apply','discover','search-person','search-place','notebook','tracking','recovery','cleanup'];
      assert.equal(await page.locator('[data-map-preview]').count(),ids.length);
      for(const id of ids)assert.ok((await page.locator('[data-map-preview="'+id+'"]').innerText()).trim().length>0,lang+'/'+id+' empty');
      assert.equal(await page.locator('[data-map-common]').count(),1,lang+' duplicated settings');
      assert.equal(await page.locator('[data-map-preview="quick"] [data-sc-field="profile"]').count(),0);
      for(const id of ['settings','opening','toolbar','location','person','quests','apply','search-person','search-place','notebook','tracking','cleanup'])assert.equal(await page.locator('[data-map-preview="'+id+'"] .mp-canvas').count(),0,lang+'/'+id+' repeats map board');
      assert.equal(await page.locator('article.doc img[src*="/assets/notion/"],article.doc img[src*="/assets/github/"]').count(),0);
    }
    await visit('ko/map.html');
    const mg=id=>page.locator('[data-map-preview="'+id+'"]');
    const opening=mg('opening');await opening.locator('[data-sc="open"]').click();await opening.locator('[data-sc="launch"]').click();
    assert.ok(await opening.locator('.mp-canvas').isVisible());
    const searchMap=mg('search-person');await searchMap.locator('.mg-search-form button').click();await searchMap.locator('[data-sc="result:person/peter"]').click();assert.match(await searchMap.locator('.mp-detail').innerText(),/피터 파커/);
    await searchMap.locator('[data-sc="showperson:peter"]').click();assert.equal(await searchMap.locator('.mp-person[data-sc="person:peter"]').count(),1);
    await searchMap.locator('[data-sc="track:peter"]').click();await searchMap.locator('[data-sc="notebook"]').click();await searchMap.locator('[data-sc="tracking"]').click();assert.match(await searchMap.locator('.mp-detail').innerText(),/피터 파커/);
    const discovery=mg('discover');await discovery.locator('[data-sc="explore"]').click();assert.ok(await discovery.locator('.mp-discovery').count()>0);await discovery.locator('[data-sc="hidefind:envelope"]').click();assert.equal(await discovery.locator('.mp-discovery[data-sc="find:envelope"]').count(),0);
    const recovery=mg('recovery');await recovery.locator('[data-sc="fresh"]').click();await recovery.locator('[data-sc="cancel"]').click();await recovery.locator('[data-sc="refresh"]').click();await recovery.locator('[data-sc="restore"]').click();assert.ok(await recovery.locator('[data-sc="restore"]').isDisabled());
    const tracking=mg('tracking');await tracking.locator('[data-sc="track-refresh:peter"]').click();await tracking.locator('[data-sc="track-history"]').click();await tracking.locator('[data-sc="route"]').click();assert.ok(await tracking.locator('.mg-route line').count()>0);
    const apply=mg('apply');await apply.locator('[data-sc-field="includeQuest"]').check();await apply.locator('[data-sc="apply:notebook"]').click();await apply.locator('[data-sc="notebook"]').click();assert.match(await apply.locator('.mp-detail').innerText(),/도서관/);assert.match(await apply.locator('.mp-detail').innerText(),/주인 없는 편지/);
    const cleanup=mg('cleanup');await cleanup.locator('[data-sc="cleanup"]').click();await cleanup.locator('[data-sc="confirm"]').click();assert.match(await cleanup.innerText(),/공용 데이터 정리 완료/);await cleanup.locator('[data-sc="debug"]').click();assert.ok(await cleanup.locator('.mg-dialog pre').isVisible());
    console.log('MAP PASS: one shared settings area, focused contexts, opening, person search, markers, discovery, recovery, application, cleanup and on-demand route map');

    await require('./memory-guide-check.cjs')({page,visit,out});
    for(const lang of ['ko','en']){
      await visit(lang+'/iriver-theme.html');
      assert.doesNotMatch(await page.locator('article.doc').innerText(),/감사 크레딧|커스텀 CSS와 업데이트|Acknowledgements|Custom CSS and updates|Persistent-Custom-CSS/i);
      assert.equal(await page.locator('article.doc h2').count(),1);
      assert.ok(await page.locator('article.doc a[href$="/LICENSE"]').isVisible());
      const palette=lang==='ko'?'Light':'Dark',variant=lang==='ko'?'default':'highlighter';
      await page.locator('[data-ir-palette="'+palette+'"]').click();
      await page.locator('[data-ir-variant="'+variant+'"]').click();
      const downloadLink=page.locator('#ir-json-download');
      const filename='iRiver_'+palette+'_'+(variant==='default'?'Default_Dialogue':'Highlighter')+'.json';
      const pageUrl=page.url();
      const [download]=await Promise.all([page.waitForEvent('download',{timeout:15000}),downloadLink.click()]);
      assert.equal(download.suggestedFilename(),paletteIcons[palette]+' '+filename);
      assert.equal(await download.failure(),null);
      const downloaded=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
      assert.equal(downloaded.name,paletteIcons[palette]+' iRiver '+palette+' '+(variant==='default'?'Default':'Highlighter'));
      assert.ok(downloaded.custom_css.includes('iRiver Theme v2.1.1'));
      assert.ok(downloaded.custom_css.includes('--iriver-scroll-gauge: 6px;'),'Downloaded JSON must match rounded scrollbar preview');
      assert.ok(downloaded.custom_css.includes('background-color: var(--SmartThemeUnderlineColor);\n    background-clip: border-box;\n    border: 0;'),'Downloaded JSON retains Moving UI scrollbar fix');
      assert.equal(page.url(),pageUrl,'JSON download must not navigate away');
    }
    for(const lang of ['ko','en']){
      for(const [slug,name,display,icon] of [['nacre-theme','Nacre','Nacre_나비 자개','🦋'],['vitrail-theme','Vitrail','Vitrail_유리 정원','💠']]){
        await visit(lang+'/'+slug+'.html?mode='+(name==='Nacre'?'dark':'light'));
        assert.equal(await page.locator('h1').textContent(),name==='Nacre'?(lang==='ko'?'나비 자개':'Nacre'):(lang==='ko'?'유리정원':'Vitrail'));
        const frame=page.frameLocator('#iriver-native-frame');
        await frame.locator('#preview-root[data-ready=true][data-theme="'+name+'"]').waitFor();
        assert.equal(await frame.locator('#top-settings-holder .drawer-icon').count(),9);
        await frame.locator('#extensionsMenuButton').click();
        const menu=frame.locator('#extensionsMenu');
        assert.ok(await menu.isVisible(),slug+' extension menu visible');
        assert.deepEqual(await menu.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.opacity]}),[name==='Nacre'?'rgb(28, 25, 33)':'rgb(238, 229, 240)','none','1'],slug+' opaque solid extension menu');
        const menuSkin=await menu.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.opacity,s.borderTopColor,s.borderTopWidth,s.borderTopLeftRadius,s.boxShadow,s.backdropFilter]});
        await frame.locator('#extensionsMenuButton').click();
        assert.equal(await menu.count(),0,slug+' extension menu closed');
        await frame.locator('#options_button').click();
        const basicMenu=frame.locator('#options');
        assert.ok(await basicMenu.isVisible(),slug+' native chat menu visible');
        const basicSkin=await basicMenu.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.opacity,s.borderTopColor,s.borderTopWidth,s.borderTopLeftRadius,s.boxShadow,s.backdropFilter]});
        assert.deepEqual(basicSkin,menuSkin,slug+' native and extension menu skin parity');
        const innerSkin=await basicMenu.locator('.options-content').evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.boxShadow]});
        assert.deepEqual(innerSkin,['rgba(0, 0, 0, 0)','none','none'],slug+' no competing inner background');
        await frame.locator('#options_button').click();
        assert.equal(await basicMenu.count(),0,slug+' native chat menu closed');
        if(name==='Vitrail'){
          // Native popup structure: the dialog owns the surface; the content is not a second card.
          const modalSkin=await frame.locator('body').evaluate(body=>{
            const dialog=document.createElement('dialog');dialog.className='popup';
            dialog.innerHTML='<div class="popup-body"><div class="popup-content"><div><div data-i18n="Are you sure you want to delete the theme?">Are you sure you want to delete the theme?</div><b>Sample theme</b></div></div><div class="popup-controls"><div class="popup-button-ok menu_button">Yes</div><div class="popup-button-cancel menu_button">No</div></div></div>';
            body.append(dialog);
            try{
              dialog.showModal();
              const outer=getComputedStyle(dialog),inner=getComputedStyle(dialog.querySelector('.popup-content'));
              return {outer:outer.backgroundColor,trim:[outer.backgroundImage,outer.boxShadow],inner:[inner.backgroundColor,inner.backgroundImage,inner.borderTopWidth,inner.borderTopLeftRadius,inner.boxShadow]};
            }finally{dialog.close();dialog.remove();}
          });
          assert.equal(modalSkin.outer,'rgb(248, 245, 237)',slug+' opaque original dialog shell');
          assert.deepEqual(modalSkin.trim,['none','none'],slug+' single dialog edge');
          assert.deepEqual(modalSkin.inner,['rgba(0, 0, 0, 0)','none','0px','0px','none'],slug+' no nested confirmation card');
        }
        if(name==='Nacre'){
          // Isolated native Quick Reply fixtures; the public preview deliberately omits QR.
          const qrSurfaces=await frame.locator('body').evaluate(body=>{
            const fixture=document.createElement('div');
            fixture.innerHTML='<div class="ctx-blocker"><ul class="ctx-menu list-group"><li class="list-group-item ctx-item">Quick reply</li></ul></div><div id="qr--popout" class="qr--popout draggable"><div class="qr--body"><div class="qr--buttons qr--color" style="--qr--color:rgb(40, 80, 120)"><div class="qr--button">Quick reply</div></div></div></div>';
            body.append(fixture);
            try{
              return ['.ctx-blocker .ctx-menu.list-group','#qr--popout'].map(sel=>{
                const s=getComputedStyle(fixture.querySelector(sel));
                return [s.backgroundColor,s.opacity];
              });
            }finally{fixture.remove();}
          });
          assert.deepEqual(qrSurfaces,[['rgb(28, 25, 33)','1'],['rgb(28, 25, 33)','1']],slug+' opaque quick reply surfaces');
        }
        await frame.locator('[data-ir-tab="openai"]').click();
        assert.ok(await frame.locator('#openai_api-presets').isVisible());
        // Check a real text command rather than a selected tab or icon-only control.
        const commandKey=frame.locator('#left-nav-panel .preview-preset-customize-row .menu_button').first();
        assert.ok(await commandKey.isVisible(),slug+' preset customization command visible');
        const keySkin=await commandKey.evaluate(el=>{
          const s=getComputedStyle(el);
          return {image:s.backgroundImage.slice(0,400),background:s.backgroundColor,top:s.borderTopColor,bottom:s.borderBottomColor,left:s.borderLeftColor,right:s.borderRightColor,width:s.borderTopWidth,radius:s.borderTopLeftRadius,otherRadius:s.borderTopRightRadius,shadow:s.boxShadow};
        });
        if(name==='Nacre'){
          assert.ok(keySkin.image.startsWith('linear-gradient(145deg'),slug+' existing command material');
          assert.equal(keySkin.top,'rgba(0, 0, 0, 0)',slug+' no dark enclosing stroke');
          assert.equal(keySkin.bottom,'rgba(201, 176, 215, 0.282)',slug+' subtle inlaid edge');
          assert.equal(keySkin.width,'1px',slug+' existing button geometry preserved');
          assert.equal(keySkin.radius,'3px',slug+' existing asymmetric corners preserved');
        }else{
          assert.ok(keySkin.image.startsWith('linear-gradient(145deg')&&keySkin.image.includes('rgba(226, 232, 213, 0.8)')&&keySkin.image.includes('data:image/webp;base64,'),slug+' soft sage pearl material');
          assert.equal(keySkin.background,'rgb(233, 233, 220)',slug+' soft glass fallback');
          assert.deepEqual([keySkin.top,keySkin.left,keySkin.right],Array(3).fill('rgba(0, 0, 0, 0)'),slug+' no enclosing stroke');
          assert.equal(keySkin.bottom,'rgba(179, 154, 112, 0.2)',slug+' understated bottom edge');
          assert.equal(keySkin.width,'1px',slug+' unchanged border allocation');
          assert.deepEqual([keySkin.radius,keySkin.otherRadius],['3px','9px'],slug+' asymmetric inlay corners');
          assert.ok(keySkin.shadow.includes('inset'),slug+' subtle glass highlight');
          const iconKey=frame.locator('#openai_api-presets .menu_button').first();
          const iconSkin=await iconKey.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.borderTopLeftRadius,s.borderTopRightRadius,s.backgroundImage.slice(0,400),s.borderTopColor,s.borderLeftColor,s.borderRightColor]});
          assert.deepEqual(iconSkin,['rgb(233, 233, 220)','3px','9px',keySkin.image,...Array(3).fill('rgba(0, 0, 0, 0)')],slug+' real icon commands share the pearl finish without a rim');
          const moveKey=frame.locator('#left-nav-panel [data-action="hint:move"]');
          assert.ok(await moveKey.isVisible(),slug+' move toggle command preview');
          const tabSkins=await frame.locator('.openai-tab-button').evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el);return {active:el.classList.contains('active'),bg:s.backgroundColor,image:s.backgroundImage,radius:s.borderTopLeftRadius,bottom:s.borderBottomColor}}));
          assert.ok(tabSkins.every(s=>s.bg==='rgba(0, 0, 0, 0)'&&s.radius==='0px'),slug+' tabs are not solid keycaps');
          assert.ok(tabSkins.some(s=>s.active&&s.image.includes('data:image/svg+xml')&&s.bottom!=='rgba(0, 0, 0, 0)')&&tabSkins.some(s=>!s.active&&s.image==='none'),slug+' selected tab keeps floral crest and gold seam');
          if(lang==='ko'){
            const glassShot=await frame.locator('#left-nav-panel').screenshot({type:'jpeg',quality:60,path:out+'/vitrail-ai-panel.jpg'});
            console.log('VITRAIL_AI_PANEL_JPEG '+glassShot.toString('base64'));
          }
          // Compare actual CustomPreset IDs against an ordinary command in a neutral drawer.
          const fixtureSkin=await frame.locator('body').evaluate(async body=>{
            const panel=body.querySelector('#left-nav-panel'),holder=body.querySelector('#top-settings-holder');
            const probe=document.createElement('div');probe.className='drawer-content';holder.append(probe);
            const fixture=document.createElement('div');
            fixture.innerHTML='<div id="custom_preset_container"><button id="custom_preset_toggle_btn" class="menu_button">Customize preset</button></div><div id="custom_preset_toggle_group_section"><button id="custom_preset_toggle_group_manage_btn" class="menu_button">Manage toggles</button><button id="custom_preset_toggle_move_btn" class="menu_button">Move toggles</button></div>';
            panel.append(fixture);
            probe.innerHTML='<button class="menu_button">Common command</button><button class="menu_button active">Active</button><button class="menu_button" disabled>Disabled</button>';
            const skin=el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.borderTopColor,s.borderBottomColor,s.borderTopLeftRadius,s.borderTopRightRadius,s.boxShadow,s.color,s.borderLeftColor,s.borderRightColor]};
            try{
              const controls=[...fixture.querySelectorAll('button')],refs=[...probe.querySelectorAll('button')];
              const normal=controls.map(skin),common=skin(refs[0]);
              controls[0].classList.add('active');controls[1].disabled=true;
              // The visible drawer animates state changes, whereas the hidden comparison drawer
              // already has its final computed state. Force style calculation, then let transitions finish.
              void getComputedStyle(controls[0]).backgroundColor;
              void getComputedStyle(controls[1]).backgroundColor;
              await new Promise(resolve=>setTimeout(resolve,600));
              return {normal,common,active:skin(controls[0]),commonActive:skin(refs[1]),disabled:skin(controls[1]),commonDisabled:skin(refs[2])};
            }finally{fixture.remove();probe.remove();}
          });
          assert.deepEqual(fixtureSkin.normal,[fixtureSkin.common,fixtureSkin.common,fixtureSkin.common],slug+' extension commands match common glass keys');
          assert.deepEqual(fixtureSkin.active,fixtureSkin.commonActive,slug+' common active state');
          assert.equal(fixtureSkin.active[0],'rgb(228, 226, 211)',slug+' selected pale olive glass face');
          assert.ok(fixtureSkin.active[1].includes('data:image/webp;base64,'),slug+' selected glass retains pearl texture');
          assert.deepEqual(fixtureSkin.disabled,fixtureSkin.commonDisabled,slug+' common disabled state');
          assert.ok([...fixtureSkin.normal,fixtureSkin.active,fixtureSkin.disabled].every(s=>[s[2],s[8],s[9]].every(c=>c==='rgba(0, 0, 0, 0)')),slug+' no enclosing stroke in normal, active or disabled states');
          await commandKey.hover();
          const hoverEdges=await commandKey.evaluate(el=>{const s=getComputedStyle(el);return [s.borderTopColor,s.borderLeftColor,s.borderRightColor]});
          assert.deepEqual(hoverEdges,Array(3).fill('rgba(0, 0, 0, 0)'),slug+' no enclosing stroke on hover');
        }

        const toggle=frame.locator('.prompt-manager-toggle-action').first();
        const before=await toggle.getAttribute('class');
        const promptRow=frame.locator('#completion_prompt_manager_list li.completion_prompt_manager_prompt').first();
        const readPromptSkin=()=>promptRow.evaluate(el=>{const s=getComputedStyle(el);return {disabled:el.classList.contains('completion_prompt_manager_prompt_disabled'),background:s.backgroundColor,image:s.backgroundImage.slice(0,400),edges:[s.borderTopWidth,s.borderLeftWidth,s.borderRightWidth],radius:[s.borderTopLeftRadius,s.borderTopRightRadius],bottom:s.borderBottomColor};});
        const beforePrompt=name==='Vitrail'?await readPromptSkin():null;
        await toggle.click();
        assert.notEqual(await toggle.getAttribute('class'),before);
        if(name==='Vitrail'){
          await page.mouse.move(0,0);
          const afterPrompt=await readPromptSkin();
          assert.notEqual(afterPrompt.disabled,beforePrompt.disabled,slug+' prompt enabled state changes');
          const enabled=beforePrompt.disabled?afterPrompt:beforePrompt;
          const disabled=beforePrompt.disabled?beforePrompt:afterPrompt;
          assert.equal(enabled.background,keySkin.background,slug+' enabled prompt matches command base color');
          assert.equal(enabled.image,keySkin.image,slug+' enabled prompt matches command pearl material');
          assert.equal(disabled.background,'rgba(0, 0, 0, 0)',slug+' disabled prompt stays transparent');
          assert.equal(disabled.image,'none',slug+' disabled prompt has no pearl highlight');
          assert.deepEqual(enabled.edges,['0px','0px','0px'],slug+' no enclosing prompt outline');
          assert.deepEqual(enabled.radius,disabled.radius,slug+' unchanged row shape');
          assert.equal(enabled.bottom,'rgba(179, 154, 112, 0.2)',slug+' quiet prompt bottom seam');
        }
        if(name==='Vitrail'){
          await frame.locator('[data-action="openai-tab:parameters"]').click();
          const rows=frame.locator('#range_block_openai > .range-block');
          assert.ok(await rows.count()>=6,slug+' representative parameter rows rendered');
          const paints=await rows.evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el);return {background:s.backgroundColor,image:s.backgroundImage,radius:s.borderTopLeftRadius,edges:[s.borderTopWidth,s.borderRightWidth,s.borderBottomWidth,s.borderLeftWidth],shadow:s.boxShadow};}));
          assert.ok(paints.every(s=>s.background==='rgba(0, 0, 0, 0)'&&s.image==='none'&&s.radius==='0px'&&s.edges.every(x=>x==='0px')&&s.shadow==='none'),slug+' all parameter rows have no callout surface');
          const streaming=frame.locator('#range_block_openai .range-block:has(> .toggle-description)');
          assert.equal(await streaming.count(),1,slug+' native toggle-description row included');
          const stream=frame.locator('#stream_toggle');
          const checked=await stream.isChecked();await stream.click();
          assert.equal(await stream.isChecked(),!checked,slug+' streaming still toggles');
          await stream.click();assert.equal(await stream.isChecked(),checked);
          assert.ok(await frame.locator('#openai_max_tokens').isVisible()&&await frame.locator('#temp_openai').isVisible(),slug+' numeric and slider controls preserved');
          if(lang==='ko')await frame.locator('#left-nav-panel').screenshot({path:out+'/vitrail-open-parameters.png'});
          await frame.locator('[data-action="openai-tab:prompts"]').click();
          assert.ok(await frame.locator('#completion_prompt_manager_list').isVisible(),slug+' return to prompts works');
        }
        await frame.locator('[data-ir-tab="user"]').click();
        assert.ok(await frame.locator('#user-settings-block.openDrawer').isVisible());
        if(name==='Vitrail'){
          // The preview constructs only the active panel. Check user controls after opening it,
          // instead of assuming that a hidden user drawer exists while OpenAI is active.
          const userSkins=await frame.locator('#user-settings-block.openDrawer').evaluate(panel=>{
            const fixture=document.createElement('div');
            fixture.innerHTML='<button class="menu_button">User command</button><div class="menu_button menu_button_icon fa-solid fa-pencil" role="button"></div>';
            panel.append(fixture);
            const skin=el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.borderTopColor,s.borderTopLeftRadius,s.borderTopRightRadius,s.boxShadow,s.color]};
            try{return [...fixture.children].map(skin)}finally{fixture.remove();}
          });
          assert.deepEqual(userSkins[0],userSkins[1],slug+' text and native glyph commands have the same glass material');
          assert.equal(userSkins[0][0],'rgb(233, 233, 220)',slug+' user-panel soft sage face');
          assert.ok(userSkins[0][1].startsWith('linear-gradient(145deg')&&userSkins[0][1].includes('rgba(226, 232, 213, 0.8)')&&userSkins[0][1].includes('data:image/webp;base64,'),slug+' user-panel pearl finish');
          assert.deepEqual(userSkins[0].slice(2,5),['rgba(0, 0, 0, 0)','3px','9px'],slug+' user-panel borderless inlay');
        }
        const drawerMotion=await frame.locator('#user-settings-block.openDrawer').evaluate(el=>{const s=getComputedStyle(el);return [s.transitionProperty,s.transitionTimingFunction]});
        assert.deepEqual(drawerMotion,['height, display','ease-in-out'],slug+' native drawer uses standard height transition');
        await page.locator('[data-decor-close]').click();
        assert.equal(await frame.locator('.drawer-content.openDrawer').count(),0);
        assert.ok(await frame.locator('#chat').isVisible());

        if(name==='Vitrail'){
          await frame.locator('[data-ir-tab="world"]').click();
          const compact=frame.locator('#WorldInfo #WIMultiSelector + .range-block .inline-drawer-header');
          const contents=frame.locator('#WorldInfo #WIMultiSelector + .range-block .inline-drawer-content');
          assert.ok(await compact.isVisible(),slug+' compact world activation header visible');
          const compactSkin=await compact.evaluate(el=>{
            const s=getComputedStyle(el),text=el.querySelector('b'),icon=el.querySelector('.inline-drawer-icon');
            const r=el.getBoundingClientRect(),b=text.getBoundingClientRect(),i=icon.getBoundingClientRect();
            return {background:s.backgroundColor,image:s.backgroundImage,shadow:s.boxShadow,border:s.borderTopWidth,radius:s.borderTopLeftRadius,nonoverlap:b.right<=i.left+.5,fits:b.left>=r.left-.5&&i.right<=r.right+.5};
          });
          assert.deepEqual([compactSkin.background,compactSkin.image,compactSkin.shadow,compactSkin.border,compactSkin.radius],['rgba(0, 0, 0, 0)','none','none','0px','0px'],slug+' no decorative overlap on compact world heading');
          assert.ok(compactSkin.nonoverlap&&compactSkin.fits,slug+' label and disclosure icon fit without overlap');
          assert.equal(await contents.isVisible(),false,slug+' activation starts collapsed');
          await compact.click();assert.ok(await contents.isVisible(),slug+' activation expands');
          await compact.click();assert.equal(await contents.isVisible(),false,slug+' activation collapses');
          await page.locator('[data-decor-close]').click();
        }

        if(name==='Vitrail'){
          // Compare fields and headings to the approved user-settings finish across every native drawer.
          const readField=el=>{const s=getComputedStyle(el);return {face:s.backgroundColor,radius:[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius],edge:s.borderTopColor,bottom:s.borderBottomColor,shadow:s.boxShadow,image:s.backgroundImage};};
          const nativeFieldExpected={face:'rgb(255, 253, 245)',radius:['2px','7px','2px','7px'],edge:'rgba(195, 180, 150, 0.44)',bottom:'rgba(195, 180, 150, 0.44)',shadow:'none'};
          const assertField=(skin,label)=>{
            const {image,...paint}=skin;
            assert.deepEqual(paint,nativeFieldExpected,slug+' '+label+' approved glass fields');
          };
          const checkField=async (selector,label)=>{
            const el=frame.locator(selector).first();assert.ok(await el.isVisible(),slug+' '+label+' visible');
            const skin=await el.evaluate(readField);assertField(skin,label);return skin;
          };
          const panelIds=[['user','user-settings-block'],['openai','left-nav-panel'],['profiles','rm_api_block'],['format','AdvancedFormatting'],['world','WorldInfo'],['backgrounds','Backgrounds'],['extensions','rm_extensions_block'],['persona','PersonaManagement'],['characters','right-nav-panel']];
          for(const [tab,id] of panelIds){
            await frame.locator('[data-ir-tab="'+tab+'"]').click();
            const panel=frame.locator('#'+id+'.openDrawer');
            assert.ok(await panel.isVisible(),slug+' '+tab+' panel visible');
            const probes=await panel.evaluate(el=>{
              // The guide mounts only one drawer; use native shapes inside that drawer.
              const fixture=document.createElement('div');fixture.id='qa-glass-field-fixture';
              fixture.innerHTML='<select><option>Default</option></select><input class="text_pole" type="search" value="Search"><span class="select2-container"><span class="select2-selection select2-selection--single"><span class="select2-selection__rendered">Model</span></span><span class="select2-selection select2-selection--multiple"><span class="select2-selection__choice">Lorebook</span></span></span>';
              el.append(fixture);
              const field=x=>{const s=getComputedStyle(x);return {face:s.backgroundColor,radius:[s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius],edge:s.borderTopColor,bottom:s.borderBottomColor,shadow:s.boxShadow,image:s.backgroundImage};};
              try{
                const select=fixture.querySelector('select');
                if(getComputedStyle(select).appearance==='base-select'){
                  const picker=getComputedStyle(select,'::picker(select)');
                  if(picker.scrollbarWidth!=='thin'||picker.scrollbarColor==='auto')throw Error('Missing themed picker scrollbar');
                }
                return [...fixture.querySelectorAll('select,input,.select2-selection')].map(field);
              }finally{fixture.remove();}
            });
            for(const [i,skin] of probes.entries()){
              assertField(skin,tab+' native field '+i);
              if(i===0)assert.ok(skin.image.includes('data:image/svg+xml'),slug+' '+tab+' select arrow preserved');
              else assert.equal(skin.image,'none',slug+' '+tab+' no obsolete field gradient');
            }
            if(tab==='profiles'){
              await checkField('#main_api','API selector');
              await checkField('#chat_completion_source','chat source selector');
              const sort=panel.locator('#model_sorting_form .inline-drawer-header');
              const heading=await sort.evaluate(el=>{const s=getComputedStyle(el);return {image:s.backgroundImage,radius:s.borderTopLeftRadius,edge:s.borderTopWidth,padding:parseFloat(s.paddingInlineStart),font:parseFloat(s.fontSize)};});
              assert.ok(heading.image.includes('url(')&&heading.radius==='0px'&&heading.edge==='0px'&&heading.padding>=heading.font*1.9,slug+' model sorting is an open floral heading with safe icon space');
              // Check the actual connection-manager and API-title markup, not just the guide wrapper.
              const titles=await panel.evaluate(el=>{
                const fixture=document.createElement('div');fixture.className='wide100p';fixture.innerHTML='<div class="flex-container alignItemsBaseline"><h3 class="margin0">Connection Profile</h3></div>';
                const apiTitle=document.createElement('h3');apiTitle.id='title_api';apiTitle.textContent='API';
                el.append(fixture,apiTitle);
                const skin=x=>{const s=getComputedStyle(x);return {image:s.backgroundImage,padding:parseFloat(s.paddingInlineStart),font:parseFloat(s.fontSize)};};
                try{return [skin(fixture.querySelector('h3')),skin(apiTitle)]}finally{fixture.remove();apiTitle.remove();}
              });
              assert.ok(titles.every(s=>s.image.includes('url(')&&s.padding>=s.font*1.7),slug+' native API titles reserve floral icon space');
              if(lang==='ko')await panel.screenshot({path:out+'/vitrail-api-unified.png'});
            }
            if(tab==='world'){
              await checkField('#world_info','lorebook selector');
              const compact=panel.locator('#WIMultiSelector + .range-block .inline-drawer-header');
              assert.equal(await compact.evaluate(el=>getComputedStyle(el).backgroundImage),'none',slug+' compact lorebook header exception retained');
              if(lang==='ko')await panel.screenshot({path:out+'/vitrail-world-unified.png'});
            }
            if(tab==='user'){
              await checkField('#ui_language_select','user language selector');
              if(lang==='ko')await panel.screenshot({path:out+'/vitrail-user-unified.png'});
            }
            await page.locator('[data-decor-close]').click();
          }
        }

        // Exercise the native deletion state in all three chat layouts. The preview
        // is isolated; these actions only operate on its sample messages.
        for(const mode of ['1','0','2']){
          await frame.locator('[data-ir-tab="user"]').click();
          await frame.locator('#chat_display').selectOption(mode);
          await page.locator('[data-decor-close]').click();
          const cards=frame.locator('#chat > .mes');
          const paint=el=>{const s=getComputedStyle(el);return {bg:s.backgroundColor,image:s.backgroundImage,outline:s.outlineColor,width:s.outlineWidth}};
          const before=await cards.evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el);return {bg:s.backgroundColor,image:s.backgroundImage,outline:s.outlineColor,width:s.outlineWidth}}));
          await frame.locator('[data-action="start-delete"]').click();
          await cards.nth(1).locator('.del_checkbox').click();
          assert.equal(await frame.locator('#chat > .mes.selected').count(),1,slug+' selected suffix');
          assert.equal(await cards.nth(1).locator('.del_checkbox').isChecked(),true);
          assert.deepEqual(await cards.nth(0).evaluate(paint),before[0],slug+' preceding card unchanged');
          const expectedBg=name==='Nacre'?'rgb(102, 0, 0)':'rgb(243, 194, 194)';
          assert.equal((await cards.nth(1).evaluate(paint)).bg,expectedBg,slug+' selected user card '+mode);
          assert.equal((await cards.nth(1).evaluate(paint)).width,'2px');
          if(name==='Vitrail'&&mode==='1')assert.match((await cards.nth(1).evaluate(paint)).image,/rgb\(248, 212, 212\)/,slug+' glass gradient also turns red');
          await cards.nth(0).locator('.del_checkbox').click();
          assert.equal(await frame.locator('#chat > .mes.selected').count(),2,slug+' all later cards selected');
          assert.equal((await cards.nth(0).evaluate(paint)).bg,expectedBg,slug+' selected assistant card '+mode);
          const del=frame.locator('#dialogue_del_mes_ok');

          const normalDanger=await del.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.color]});
          assert.deepEqual(normalDanger,['rgb(140, 41, 47)','none','rgb(255, 255, 255)'],slug+' destructive button normal skin '+mode);
          await del.hover();
          const hoverDanger=await del.evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.color,matchMedia('(hover: hover) and (pointer: fine)').matches]});
          assert.deepEqual(hoverDanger.slice(0,3),[hoverDanger[3]?'rgb(163, 52, 58)':'rgb(140, 41, 47)','none','rgb(255, 255, 255)'],slug+' destructive button hover skin '+mode);
          await frame.locator('#dialogue_del_mes_cancel').click();
          assert.equal(await frame.locator('#chat > .mes.selected').count(),0);
          assert.equal(await frame.locator('.del_checkbox').count(),0);
          assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el);return {bg:s.backgroundColor,image:s.backgroundImage,outline:s.outlineColor,width:s.outlineWidth}})),before,slug+' exact normal skin restored '+mode);
        }
        await frame.locator('[data-ir-tab="user"]').click();
        await frame.locator('#chat_display').selectOption('1');
        await page.locator('[data-decor-close]').click();
        await frame.locator('[data-action="start-delete"]').click();
        await frame.locator('#chat > .mes').nth(1).locator('.del_checkbox').click();
        await frame.locator('#dialogue_del_mes_ok').click();
        assert.equal(await frame.locator('#chat > .mes').count(),1,slug+' deletes only selected sample suffix');
        await frame.locator('[data-action="reset-chat"]').click();
        assert.equal(await frame.locator('#chat > .mes').count(),2,slug+' reset restores sample messages');
        const json=await page.request.get(base+'assets/iriver-native/themes/'+name+'.json');
        assert.equal(json.status(),200);const published=await json.json();assert.equal(published.name,decorNames[name==='Nacre'?'Nacre':'Vitrail-Blur']);assert.ok(published.custom_css.includes('final sculpted composer objects'),'Updated v1.0 theme JSON');assert.ok(Math.max(...published.custom_css.split('\n').map(x=>x.length))<2048,'Bound embedded data line length');assert.ok(published.custom_css.includes('#user-settings-block #customCSS { white-space: pre !important;'),'Native CSS editor guard');assert.ok(await frame.locator('#decorative-theme').evaluate(el=>el.textContent.includes('final sculpted composer objects')),'Preview uses the selected A design');
        if(name==='Vitrail'){
          const blurButton=page.locator('[data-decor-variant=Blur]'),clearButton=page.locator('[data-decor-variant=Clear]');
          const activeDownload=page.locator('[data-decor-download]');
          assert.equal(await blurButton.getAttribute('aria-pressed'),'true');
          const clearResponse=await page.request.get(base+'assets/iriver-native/themes/Vitrail-Clear.json');
          assert.equal(clearResponse.status(),200);const clear=await clearResponse.json();
          assert.equal(clear.name,decorNames['Vitrail-Clear']);
          const background=()=>frame.locator('#bg1').evaluate(async el=>{
            const s=getComputedStyle(el),uri=s.backgroundImage.match(/url\(["']?(data:image\/[^"']+)["']?\)/)?.[1];
            assertBrowser(uri,'Missing embedded artwork');
            const img=new Image();img.src=uri;await img.decode();
            let h=2166136261;for(let i=0;i<uri.length;i++)h=Math.imul(h^uri.charCodeAt(i),16777619);
            return {hash:h,w:img.naturalWidth,h:img.naturalHeight,size:s.backgroundSize};
            function assertBrowser(value,msg){if(!value)throw Error(msg);}
          });
          for(const device of ['mobile','desktop']){
            await page.locator('[data-decor-device='+device+']').click();
            await frame.locator('#preview-root[data-device='+device+']').waitFor();
            const blurArt=await background();
            await frame.locator('[data-ir-tab="user"]').click();
            await clearButton.click();
            await frame.locator('#preview-root[data-variant="Vitrail-Clear"][data-device='+device+']').waitFor();
            await page.waitForFunction(()=>document.querySelector('[data-decor-variant=Clear]').getAttribute('aria-pressed')==='true');
            assert.ok(await frame.locator('#user-settings-block.openDrawer').isVisible(),'Variant switch preserves open settings');
            assert.equal(await frame.locator('#themes option').textContent(),clear.name);
            assert.equal(await activeDownload.getAttribute('download'),decorNames['Vitrail-Clear']+'.json');
            assert.ok(await frame.locator('#decorative-theme').evaluate((el,css)=>el.textContent===css,clear.custom_css),'Clear preview uses exact published JSON');
            await page.locator('[data-decor-close]').click();
            const clearArt=await background();
            assert.notEqual(clearArt.hash,blurArt.hash,device+' uses distinct Clear wallpaper');
            assert.equal(clearArt.size,'cover');
            assert.ok(device==='desktop'?clearArt.w>clearArt.h:clearArt.h>clearArt.w,'Correct wallpaper orientation');
            await blurButton.click();
            await frame.locator('#preview-root[data-variant="Vitrail-Blur"][data-device='+device+']').waitFor();
            await page.waitForFunction(()=>document.querySelector('[data-decor-variant=Blur]').getAttribute('aria-pressed')==='true');
            assert.deepEqual(await background(),blurArt,'Blur restores exact original wallpaper');
            assert.equal(await activeDownload.getAttribute('download'),decorNames['Vitrail-Blur']+'.json');
          }
          await page.locator('[data-decor-device=mobile]').click();
        }
        assert.equal(await page.locator('.decor-files a').count(),name==='Nacre'?3:4);
        if(name==='Vitrail'){
          await page.locator('[data-decor-variant=Clear]').click();
          await page.waitForFunction(()=>document.documentElement.dataset.guideArt==='Vitrail-Clear');
          assert.ok(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundImage.includes('Vitrail-Clear-wallpaper')));
          await page.locator('[data-decor-variant=Blur]').click();
        }
        const mode=name==='Nacre'?'light':'dark';
        await page.locator('[data-decor-mode='+mode+']').click();
        const first=name==='Nacre'?'Nacre-Pearl':'Vitrail-Dark-Blur';
        await page.waitForFunction(f=>document.documentElement.dataset.guideArt===f,first);
        await frame.locator('#preview-root[data-ready=true][data-variant="'+first+'"]').waitFor();
        assert.equal(await page.locator('html').getAttribute('data-theme'),mode);
        const variants=name==='Nacre'
          ? [['edition','Nacre-Silver','Nacre-Silver'],['edition','Nacre-Pearl','Nacre-Pearl']]
          : [['variant','Clear','Vitrail-Dark-Clear'],['variant','Blur','Vitrail-Dark-Blur']];
        for(const device of ['desktop','mobile']){
          await page.locator('[data-decor-device='+device+']').click();
          for(const [kind,value,file] of variants){
            const choice=page.locator('[data-decor-'+kind+'="'+value+'"]');
            await choice.click();
            await frame.locator('#preview-root[data-variant="'+file+'"][data-device="'+device+'"]').waitFor();
            await page.waitForFunction(f=>document.querySelector('[data-decor-download]').download===f+'.json',decorNames[file]);
            const rows=await frame.locator('#nonQRFormItems').evaluate(form=>{
              const rect=id=>form.querySelector('#'+id).getBoundingClientRect();
              const field=rect('send_textarea'),send=rect('send_but');
              return getComputedStyle(form).flexWrap==='wrap' &&
                ['options_button','extensionsMenuButton'].every(id=>rect(id).bottom<=field.top+1) &&
                send.left>=field.right-1 && Math.abs(send.bottom-field.bottom)<=1;
            });
            assert.ok(rows,file+' '+device+' preserves the original two composer rows');
            assert.equal(await choice.getAttribute('aria-pressed'),'true');
            assert.equal(await page.locator('html').getAttribute('data-guide-art'),file);
            await checkGuideTools(file);
            if(name==='Vitrail'){
              const pane=await frame.locator('#chat').evaluate(el=>{
                const style=getComputedStyle(el);
                return [style.backgroundColor,style.backdropFilter];
              });
              assert.deepEqual(pane,[value==='Blur'?'rgba(65, 63, 81, 0.56)':'rgba(0, 0, 0, 0)','none']);
            }
            const outerArt=name==='Vitrail'?'Vitrail-Dark-Clear':file;
            assert.ok(await page.locator('body').evaluate((el,f)=>getComputedStyle(el).backgroundImage.includes(f+'-wallpaper'),outerArt));
            const href=await page.locator('[data-decor-download]').evaluate(a=>a.href);
            assert.ok(new URL(href).pathname.endsWith('/'+file+'.json'));
            const item=await page.request.get(href);
            assert.ok(item.ok());
            const theme=await item.json();assert.equal(theme.name,decorNames[file]);
            assert.ok(await frame.locator('#decorative-theme').evaluate((el,css)=>el.textContent===css,theme.custom_css));
            assert.equal(await page.locator('.decor-files a[download="'+decorNames[file]+'.json"]').count(),1);
          }
        }
      }
    }
    await require('./theme-device-check.cjs')({page,visit,out});
    await visit('en/iriver-theme.html');
    assert.equal(await page.locator('.palette-card').count(),14);
    await page.locator('[data-filter=light]').click();
    assert.equal(await page.locator('.palette-card:visible').count(),8);
    await page.locator('[data-filter=dark]').click();
    assert.equal(await page.locator('.palette-card:visible').count(),6);
    assert.equal(await page.locator('.ir-gallery img').count(),0);
    const ir=page.locator('#iriver-preview'),native=page.frameLocator('#iriver-native-frame'),nativeRoot=native.locator('#preview-root');
    await native.locator('#preview-root[data-ready=true]').waitFor();
    const glyphs=await native.locator('#top-settings-holder .drawer-icon').evaluateAll(xs=>xs.map(x=>({tab:x.dataset.irTab,content:getComputedStyle(x,'::before').content.replace(/"/g,''),font:getComputedStyle(x,'::before').fontFamily})));
    assert.deepEqual(glyphs.map(x=>x.tab),['openai','profiles','format','world','user','backgrounds','extensions','persona','characters']);
    const codepoints=['f1de','f1e6','f031','f02d','f4fe','f03e','f187','f0f4','f564'].map(x=>String.fromCodePoint(parseInt(x,16)));
    assert.deepEqual(glyphs.map(x=>x.content),codepoints,'original Font Awesome glyph order');
    assert.ok(glyphs.every(x=>x.font.includes('Font Awesome')),'native icon font');
    await native.locator('html').evaluate(async()=>{await document.fonts.ready;await document.fonts.load('900 20px "Font Awesome 6 Free"','\uf564')});
    assert.ok(await native.locator('html').evaluate(()=>[...document.fonts].some(f=>f.family.includes('Font Awesome')&&f.status==='loaded')),'Font Awesome font file missing');
    const checks=await page.evaluate(()=>Object.keys(window.iRiverPalettes));
    assert.equal(checks.length,14);
    assert.ok(checks.includes('Light')&&checks.includes('Dark'),'monochrome palettes available');
    const initialTheme=await page.locator('html').getAttribute('data-theme');
    await page.locator('[data-filter=all]').click();
    for(const palette of checks){
      await page.locator('[data-ir-palette="'+palette+'"]').click();
      for(const variant of ['default','highlighter']){
        await page.locator('[data-ir-variant="'+variant+'"]').click();
        await native.locator('#preview-root[data-ready=true][data-palette="'+palette+'"][data-variant="'+variant+'"]').waitFor();
        const state=await nativeRoot.evaluate(el=>({palette:el.dataset.palette,variant:el.dataset.variant,actual:getComputedStyle(document.documentElement).getPropertyValue('--SmartThemeBodyColor').trim(),expected:window.iRiverPalettes[el.dataset.palette][el.dataset.variant].main_text_color,quote:getComputedStyle(el.querySelector('.mes_text q')).backgroundColor,themeCSS:document.querySelector('#native-theme').getAttribute('href')}));
        assert.equal(state.palette,palette);assert.equal(state.variant,variant);assert.equal(state.actual,state.expected);
        assert.equal(state.quote==='rgba(0, 0, 0, 0)',variant==='default');
        if(palette==='Light'||palette==='Dark'){
          const bot=await native.locator('#chat > .mes[is_user="false"][is_system="false"]').first().evaluate(el=>getComputedStyle(el).backgroundColor);
          const user=await native.locator('#chat > .mes[is_user="true"][is_system="false"]').first().evaluate(el=>getComputedStyle(el).backgroundColor);
          assert.equal(bot,palette==='Light'?'rgb(255, 255, 255)':'rgb(32, 32, 32)',palette+' character bubble');
          assert.equal(user,palette==='Light'?'rgb(233, 233, 233)':'rgb(51, 51, 51)',palette+' user bubble');
        }
        assert.ok(state.themeCSS.endsWith(palette+'_'+(variant==='default'?'Default_Dialogue':'Highlighter')+'.css?v=20261221-scrollbar-clip'));
        const filename='iRiver_'+palette+'_'+(variant==='default'?'Default_Dialogue':'Highlighter')+'.json';
        const jsonLink=page.locator('#ir-json-download');
        assert.equal(await jsonLink.getAttribute('download'),paletteIcons[palette]+' '+filename);
        assert.equal(await jsonLink.evaluate(a=>new URL(a.href).origin),new URL(base).origin);
        assert.ok((await jsonLink.getAttribute('href')).endsWith('/'+filename+'?v=20261221-scrollbar-clip'));
      }
    }
    assert.equal(await page.locator('html').getAttribute('data-theme'),initialTheme,'preview theme changed the website');
    await page.locator('[data-ir-palette="Plum_Milk"]').click();
    await page.locator('[data-ir-variant="highlighter"]').click();
    await native.locator('#preview-root[data-ready=true][data-palette="Plum_Milk"][data-variant="highlighter"]').waitFor();
    const order=await native.locator('#leftSendForm > div').evaluateAll(xs=>xs.slice().sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left).map(x=>x.id||x.className));
    assert.deepEqual(order,['options_button','extensionsMenuButton'],'Only the menu and dice remain on the left of the composer');
    assert.equal(await native.locator('#rightSendForm #send_but').count(),1);
    assert.ok(await native.locator('#chat .mes_timer').first().isVisible(),'message timer default');
    assert.ok(await native.locator('#chat .timestamp').first().isVisible(),'timestamp default');
    assert.equal(await native.locator('#send_form').evaluate(x=>getComputedStyle(x).paddingTop),'3px');
    assert.equal(await native.locator('#qr--bar').count(),0,'Quick Reply bar omitted from guide preview');
    assert.ok(await native.locator('#send_textarea').isVisible(),'Composer remains visible');
    const inlineHeader=await native.locator('#chat .ch_name').first().evaluate(x=>{const a=x.querySelector('.name_text').getBoundingClientRect(),b=x.querySelector('.preview-msg-actions').getBoundingClientRect();return Math.abs((a.top+a.bottom)/2-(b.top+b.bottom)/2)<15;});
    assert.ok(inlineHeader,'message actions should stay in the name row');
    const chatShot=await page.locator('#iriver-native-frame').screenshot({type:'jpeg',quality:55,path:out+'/iriver-native-chat.jpg'});
    console.log('IRIVER_NATIVE_CHAT_JPEG '+chatShot.toString('base64'));
    const checkIriverCharacterLayout=async panel=>{
      const layout=await panel.evaluate(el=>{
        const list=el.querySelector('#rm_print_characters_block'),search=el.querySelector('[data-character-search]'),controls=el.querySelector('#avatar_controls');
        const bounds=list.getBoundingClientRect(),rows=[...list.querySelectorAll('.preview-character')].map(x=>x.getBoundingClientRect()),buttons=[...controls.children].map(x=>x.getBoundingClientRect()),input=search.getBoundingClientRect();
        return {rows:rows.length,stacked:rows.every((r,i)=>i===0||r.top>=rows[i-1].bottom-1),contained:rows.every(r=>r.left>=bounds.left-1&&r.right<=bounds.right+1),overflow:list.scrollWidth-list.clientWidth,buttonCount:buttons.length,toolbar:buttons.length===2&&buttons[1].left>=buttons[0].right-1&&Math.abs((buttons[0].top+buttons[0].bottom)/2-(buttons[1].top+buttons[1].bottom)/2)<3&&Math.abs((input.top+input.bottom)/2-(buttons[0].top+buttons[0].bottom)/2)<5,inputWidth:input.width};
      });
      assert.ok(layout.rows===3&&layout.stacked&&layout.contained&&layout.overflow<=2&&layout.toolbar&&layout.inputWidth>80,'iRiver character layout '+JSON.stringify(layout));
      assert.equal(await panel.locator('#world_button').evaluate(x=>getComputedStyle(x).userSelect),'none');
      await panel.locator('[data-character-search]').fill('Jamie');
      assert.equal(await panel.locator('.preview-character:visible').count(),1);
      await panel.locator('[data-character-search]').fill('');
      assert.equal(await panel.locator('.preview-character:visible').count(),3);
    };
    for(const tab of ['openai','profiles','format','world','user','backgrounds','extensions','persona','characters']){
      await native.locator('#top-settings-holder [data-ir-tab="'+tab+'"]').click();
      const panel=native.locator('.drawer-content.openDrawer[data-panel="'+tab+'"]');
      await panel.waitFor({state:'visible'});
      assert.ok(await panel.evaluate(x=>x.clientWidth>150&&x.scrollWidth<=x.clientWidth+3),tab+' native drawer overflow');
      if(tab==='openai'){const geometry=await panel.locator('.preview-preset-customize').evaluate(x=>{const r=x.getBoundingClientRect(),label=x.querySelector('span').getBoundingClientRect(),style=getComputedStyle(x);return {width:r.width,height:r.height,labelWidth:label.width,labelHeight:label.height,nowrap:style.whiteSpace,writing:style.writingMode}});assert.ok(geometry.width>geometry.height*2&&geometry.labelWidth>geometry.labelHeight*2&&geometry.nowrap==='nowrap'&&geometry.writing==='horizontal-tb',JSON.stringify(geometry));}
      if(tab==='openai')assert.equal(await panel.locator('#completion_prompt_manager_list').evaluate(x=>getComputedStyle(x).borderTopLeftRadius),'6px');
      if(tab==='world'){
        assert.equal(await panel.locator('.wi-card-entry').first().evaluate(x=>getComputedStyle(x).borderTopLeftRadius),'6px');
        assert.equal(await panel.locator('[data-action="ext:world-settings"]').innerText(),'Click to expand');
        assert.doesNotMatch(await panel.innerText(),/Active World Info|Global settings/);
      }
      if(tab==='extensions')assert.equal(await panel.locator('h3[data-i18n="Extensions"]').evaluate(x=>getComputedStyle(x).whiteSpace),'nowrap');
      if(tab==='characters')await checkIriverCharacterLayout(panel);
      if(tab==='persona')assert.equal(await panel.locator('#persona_lore_button').evaluate(x=>getComputedStyle(x).userSelect),'none');
      if(tab==='user'){
        assert.equal(await panel.locator('#themes').inputValue(),'Plum_Milk|highlighter');
        assert.equal(await panel.locator('[data-field=timer]').isChecked(),true);
        assert.equal(await panel.locator('[data-field=timestamps]').isChecked(),true);
        const shot=await page.locator('#iriver-native-frame').screenshot({type:'jpeg',quality:55,path:out+'/iriver-native-user.jpg'});
        console.log('IRIVER_NATIVE_USER_JPEG '+shot.toString('base64'));
      }
      await native.locator('#top-settings-holder [data-ir-tab="'+tab+'"]').click();
      assert.equal(await native.locator('.drawer-content.openDrawer').count(),0);
    }
    assert.equal(await native.locator('#extensionsMenuButton').evaluate(x=>getComputedStyle(x,'::before').content.replace(/"/g,'')),String.fromCodePoint(0xf522));
    assert.equal(await native.locator('#send_but').evaluate(x=>getComputedStyle(x,'::before').content.replace(/"/g,'')),String.fromCodePoint(0xf04b));
    await native.locator('#options_button').click();
    assert.ok(await native.locator('#options .options-content').isVisible());
    await native.locator('#options_button').click();
    await page.locator('[data-ir-device="desktop"]').click();
    assert.ok(await ir.evaluate(el=>el.classList.contains('desktop')));
    assert.equal(await native.locator('#leftSendForm > div').count(),2);
    await native.locator('#top-settings-holder [data-ir-tab="openai"]').click();
    {const panel=native.locator('.drawer-content.openDrawer[data-panel="openai"]');const geometry=await panel.locator('.preview-preset-customize').evaluate(x=>{const r=x.getBoundingClientRect(),label=x.querySelector('span').getBoundingClientRect(),style=getComputedStyle(x);return {width:r.width,height:r.height,labelWidth:label.width,labelHeight:label.height,nowrap:style.whiteSpace,writing:style.writingMode}});assert.ok(geometry.width>geometry.height*2&&geometry.labelWidth>geometry.labelHeight*2&&geometry.nowrap==='nowrap'&&geometry.writing==='horizontal-tb',JSON.stringify(geometry));}
    await native.locator('#top-settings-holder [data-ir-tab="openai"]').click();
    await native.locator('#send_textarea').fill('Sample only');
    await native.locator('#send_but').click();
    assert.match(await native.locator('#chat').innerText(),/Sample only/);
    await page.screenshot({path:out+'/theme-gallery.png'});
    const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'ko-KR'});
    const m=await mobile.newPage();
    await m.goto(base+'ko/index.html');
    await checkStudioShell(m,'light');
    await m.locator('#theme').click();
    await checkStudioShell(m,'dark');
    await checkCharacterGallery(m,'ko');
    m.on('pageerror',e=>errors.push(e.message));
    const overflow=[];
    for(const lang of ['ko','en']){
      for(const slug of ['index',...slugs,'nacre-theme','vitrail-theme','characters','character-denebola-malfoy']){
        const p=lang+'/'+slug+'.html';
        let r=await m.goto(base+p,{waitUntil:'domcontentloaded'});
        assert.equal(r.status(),200,p);
        await checkSharedIcons(m);
        const n=await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        if(n>2)overflow.push(p+': '+n+'px');
      }
    }
    assert.deepEqual(overflow,[],'mobile overflow');
    await m.goto(base+'ko/chat-kit.html');
    const mobileCK=m.locator('[data-ck-preview="menu"]');
    await mobileCK.locator('.ck-guide-menu-main').getByText('스와이프 청소',{exact:true}).click();
    const mobilePanels=await mobileCK.evaluate(el=>{
      const primary=el.querySelector('.ck-guide-menu-main').getBoundingClientRect();
      const detail=el.querySelector('.ck-guide-menu-detail').getBoundingClientRect();
      const title=el.querySelector('.ck-guide-menu-detail .ck-guide-title');
      return {mainBottom:primary.bottom,detailTop:detail.top,detailRight:detail.right,titleRatio:parseFloat(getComputedStyle(title).fontSize)/parseFloat(getComputedStyle(el.parentElement).fontSize)};
    });
    assert.ok(mobilePanels.detailTop>=mobilePanels.mainBottom+10,'mobile Chat Kit detail below menu');
    assert.ok(mobilePanels.detailRight<=390&&Math.abs(mobilePanels.titleRatio-.9)<.015,'mobile Chat Kit compact title and fit');
    assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),'mobile Chat Kit popup overflow');
    await mobileCK.locator('.ck-guide-menu-detail').getByRole('button',{name:'취소',exact:true}).click();
    assert.equal(await mobileCK.locator('.ck-guide-menu-detail').count(),0);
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
    await m.goto(base+'ko/konggomul-talk.html');
    await m.locator('[data-showcase="kong"] [data-sc="new"]').click();
    assert.equal(await m.locator('[data-showcase="kong"] .kg-mode-card').count(),6);
    await m.locator('[data-kong-preview="guest"] [data-sc="guest:sirius"]').click();
    assert.match(await m.locator('[data-kong-preview="guest"] .kg-messages').innerText(),/무니/);
    await m.locator('[data-kong-preview="rooms"] [data-sc="rename:1"]').click();
    await m.locator('[data-kong-preview="rooms"] [data-sc-field="modalName"]').fill('모바일 방');
    await m.locator('[data-kong-preview="rooms"] [data-sc="modal-confirm"]').click();
    assert.match(await m.locator('[data-kong-preview="rooms"] .kg-room-list').innerText(),/모바일 방/);
    assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),'mobile Konggomul overflow');
    const mobileKong=await m.locator('[data-kong-preview="guest"]').screenshot({type:'jpeg',quality:65,path:out+'/mobile-kong.jpg'});
    console.log('KONG_MOBILE_JPEG '+mobileKong.toString('base64'));
    await m.goto(base+'ko/map.html');
    assert.equal(await m.locator('[data-map-common]').count(),1);
    assert.equal(await m.locator('[data-map-preview="search-person"] .mp-canvas').count(),0);
    assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile map overflow');
    await m.locator('[data-showcase="map"] .mp-marker[data-sc="place:library"]').click();
    assert.match(await m.locator('[data-showcase="map"] .mp-detail').innerText(),/도서관/);
    await m.locator('[data-showcase="map"]').screenshot({path:out+'/mobile-map.png'});
    await m.goto(base+'ko/folio.html');
    await checkFolioBooks(m.locator('[data-folio-preview="character-manage"]'));
    assert.equal(await m.locator('[data-folio-common]').count(),1);
    assert.equal(await m.locator('[data-folio-preview="quick"] .folio-grid').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),3);
    await m.locator('[data-folio-preview="quick"] .folio-card-open').first().click();
    assert.ok(await m.locator('[data-folio-preview="quick"] .folio-drawer').isVisible());
    await m.locator('[data-folio-preview="quick"]').screenshot({path:out+'/mobile-folio.png'});
    await m.goto(base+'ko/iriver-theme.html');
    await m.locator('[data-ir-palette="Ravenclaw_Dark"]').click();
    await m.locator('[data-ir-variant="highlighter"]').click();
    const mn=m.frameLocator('#iriver-native-frame');
    await mn.locator('#preview-root[data-ready=true][data-palette="Ravenclaw_Dark"][data-variant="highlighter"]').waitFor();
    assert.equal(await mn.locator('#leftSendForm > div').count(),2);
    assert.equal(await mn.locator('#qr--bar').count(),0,'Quick Reply bar omitted on mobile');
    await mn.locator('#top-settings-holder [data-ir-tab="openai"]').click();
    {const panel=mn.locator('.drawer-content.openDrawer[data-panel="openai"]');const geometry=await panel.locator('.preview-preset-customize').evaluate(x=>{const r=x.getBoundingClientRect(),label=x.querySelector('span').getBoundingClientRect(),style=getComputedStyle(x);return {width:r.width,height:r.height,labelWidth:label.width,labelHeight:label.height,nowrap:style.whiteSpace,writing:style.writingMode}});assert.ok(geometry.width>geometry.height*2&&geometry.labelWidth>geometry.labelHeight*2&&geometry.nowrap==='nowrap'&&geometry.writing==='horizontal-tb',JSON.stringify(geometry));}
    await mn.locator('#top-settings-holder [data-ir-tab="openai"]').click();
    await mn.locator('#top-settings-holder [data-ir-tab="user"]').click();
    assert.ok(await mn.locator('#user-settings-block.openDrawer').isVisible());
    await mn.locator('#top-settings-holder [data-ir-tab="user"]').click();
    assert.ok(await mn.locator('#chat').isVisible());
    await mn.locator('#top-settings-holder [data-ir-tab="characters"]').click();
    await checkIriverCharacterLayout(mn.locator('.drawer-content.openDrawer[data-panel="characters"]'));
    await mn.locator('#top-settings-holder [data-ir-tab="characters"]').click();
    assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),'mobile iRiver overflow');
    await m.locator('.ir-gallery').screenshot({path:out+'/mobile-iriver.png'});
    await require('./phrase-guide-check.cjs').checkPhraseMobile(m,base,out);
    for(const lang of ['ko','en']){
      await m.goto(base+lang+'/memory-books.html');await m.locator('[data-memory-preview] .mb-frame').last().waitFor();
      assert.equal(await m.locator('.mb-structured-notes').count(),37,lang+' mobile memory guide notes');
      assert.ok(await m.locator('.mb-option').evaluateAll(xs=>xs.every(x=>getComputedStyle(x).display==='block')),lang+' mobile memory option labels');
      const bad=await m.locator('.mb-structured-notes').evaluateAll(xs=>xs.filter(x=>x.scrollWidth>x.clientWidth+3).map(x=>x.closest('.mb-guide-example').id));
      assert.deepEqual(bad,[],lang+' memory notes overflow');
    }
    await m.goto(base+'ko/memory-books.html');
    if(await m.locator('article.doc .image-link:visible').count()){
      await m.locator('article.doc .image-link:visible').first().click();
      await m.waitForFunction(()=>{const x=document.querySelector('#zoom-image');return x.complete&&x.naturalWidth>0&&x.style.width.endsWith('px')});
      const mb=await m.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
      await m.locator('#zoom-plus').click();
      const ma=await m.locator('#zoom-image').evaluate(x=>x.getBoundingClientRect().width);
      assert.ok(ma>=mb*1.45,'mobile image zoom did not grow');
      assert.ok(await m.locator('#zoom-scroll').evaluate(x=>x.scrollWidth>x.clientWidth),'mobile image cannot pan horizontally');
      await m.screenshot({path:out+'/mobile-zoom.png'});
    }
    await require('./stlo-browser-check.cjs').checkSTLOMobile(m,base,out);
    await require('./worldinfo-browser-check.cjs').checkMobile(m,base,out);
    await require('./lore-manager-browser-check.cjs').checkMobile(m,base,out);
    await require('./sloth-guide-check.cjs').checkMobile(m,base,out);
    await require('./suite-reading-check.cjs').checkReading(m,p=>m.goto(base+p),true);
    await require('./guide-font-check.cjs').checkGuideFont(page,visit);
    await require('./guide-font-check.cjs').checkGuideFont(m,p=>m.goto(base+p,{waitUntil:'domcontentloaded'}),true);
    await require('./guide-updates-check.cjs').checkGuideUpdates(page,base);
    await require('./guide-updates-check.cjs').checkGuideUpdates(m,base);
    assert.deepEqual(errors,[],'browser JavaScript errors');
    console.log('PASS: all eight extension guides, the integration guide, bilingual pages, interactive workflows, zoom where screenshots remain, navigation, mobile overflow and JavaScript errors.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

