const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const native=fs.readFileSync('native-st/public/index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const names=['iRiver','Nacre','Vitrail'];
const panels=['user-settings-button','ai-config-button'];
const root='http://127.0.0.1:8765/';
const med=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
function diff(a,b){
 const x=PNG.sync.read(a),y=PNG.sync.read(b);assert.equal(x.width,y.width);assert.equal(x.height,y.height);
 let changed=0,total=0,visible=0;for(let i=0;i<x.data.length;i+=4){let d=Math.max(Math.abs(x.data[i]-y.data[i]),Math.abs(x.data[i+1]-y.data[i+1]),Math.abs(x.data[i+2]-y.data[i+2]));if(d>2)changed++;if(d>12)visible++;total+=d;}
 return {fraction:changed/(x.width*x.height),mean:total/(x.width*x.height),visible:visible/(x.width*x.height)};
}
async function setup(page,name){
 const theme=JSON.parse(fs.readFileSync('native-st/public/qa-themes/'+name+'.json','utf8'));
 await page.route('**/*',r=>r.request().url().startsWith(root)?r.continue():r.abort());
 await page.route(root+'fixture',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:native}));
 await page.goto(root+'fixture',{waitUntil:'load'});
 await page.evaluate(({theme,panels})=>{
   const colors={main_text_color:'SmartThemeBodyColor',italics_text_color:'SmartThemeEmColor',underline_text_color:'SmartThemeUnderlineColor',quote_text_color:'SmartThemeQuoteColor',blur_tint_color:'SmartThemeBlurTintColor',chat_tint_color:'SmartThemeChatTintColor',user_mes_blur_tint_color:'SmartThemeUserMesBlurTintColor',bot_mes_blur_tint_color:'SmartThemeBotMesBlurTintColor',shadow_color:'SmartThemeShadowColor',border_color:'SmartThemeBorderColor'};
   for(const [key,v] of Object.entries(colors))document.documentElement.style.setProperty('--'+v,theme[key]);
   for(const [key,v] of Object.entries({'--SmartThemeBlurStrength':theme.blur_strength+'px','--fontScale':theme.font_scale,'--sheldWidth':theme.chat_width+'vw','--animation-duration':'125ms','--SmartThemeShadowWidth':'0px'}))document.documentElement.style.setProperty(key,v);
   document.body.classList.toggle('bubblechat',theme.chat_display===1);
   document.body.classList.toggle('no-blur',theme.fast_ui_mode);
   document.body.classList.toggle('noShadows',theme.noShadows);
   document.body.classList.add('rounded-avatars');
   document.getElementById('preloader')?.remove();
   document.querySelectorAll('dialog[open]').forEach(x=>x.close());
   document.getElementById('chat').innerHTML=Array.from({length:200},(_,i)=>'<div class="mes" is_system="false" is_user="'+(i%2===1)+'" mesid="'+i+'"><div class="mesAvatarWrapper"><div class="avatar"></div><span class="mesIDDisplay">#'+i+'</span></div><div class="mes_block"><div class="ch_name"><span class="name_text">Sample</span></div><div class="mes_text"><p>Representative message with <q>quoted text</q> and <em>narration</em>.</p><p>Additional text for layout.</p></div></div></div>').join('');
   const style=document.createElement('style');style.id='qa-theme';style.textContent=theme.custom_css;document.head.append(style);
   const fix=document.createElement('style');fix.textContent='#preloader{display:none!important}#top-settings-holder{visibility:visible!important}';document.head.append(fix);
   for(const id of panels){
     const el=document.getElementById(id),panel=el.querySelector('.drawer-content'),toggle=el.querySelector('.drawer-toggle');
     if(!panel||!toggle)throw Error('Native panel missing '+id);
     // Native markup/CSS, synthetic data for controls normally populated by app scripts.
     if(id!=='user-settings-button'){
       const block=document.createElement('div');block.className='qa-populated flex-container flexFlowColumn';
       block.innerHTML=Array.from({length:35},(_,i)=>'<div class="inline-drawer"><div class="inline-drawer-header inline-drawer-toggle"><span>Sample setting '+i+'</span><i class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></i></div><div class="flex-container"><input class="text_pole" value="Example"><input type="checkbox"><div class="menu_button">Save</div></div></div>').join('');
       panel.append(block);
     }
     // Reproduce the native open/close class changes without starting a server or calling an API.
     toggle.addEventListener('click',()=>{
       const was=panel.classList.contains('openDrawer');
       document.querySelectorAll('#top-settings-holder .drawer-content.openDrawer:not(.pinnedOpen)').forEach(x=>{x.classList.remove('openDrawer');x.classList.add('closedDrawer')});
       document.querySelectorAll('#top-settings-holder .drawer-icon.openIcon').forEach(x=>{x.classList.remove('openIcon');x.classList.add('closedIcon')});
       if(!was){panel.classList.replace('closedDrawer','openDrawer');toggle.querySelector('.drawer-icon')?.classList.replace('closedIcon','openIcon');}
     });
   }
 },{theme,panels});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(300);
}
async function close(page,id){
 await page.evaluate(id=>{const el=document.getElementById(id),d=el.querySelector('.drawer-content');if(d.classList.contains('openDrawer'))el.querySelector('.drawer-toggle').click()},id);
 await page.waitForTimeout(290);
}


const wrapRule='\n/* Keep the native CSS editor responsive when inspecting embedded artwork. */\n#user-settings-block #customCSS { white-space: pre !important; overflow-wrap: normal !important; word-break: normal !important; overflow-x: auto !important; }\n';
function splitAssets(css) {
 return css.replace(/url\("(data:[^"\\\r\n]{2048,})"\)/g,(_,uri)=>'url("'+uri.match(/.{1,512}/g).join('\\\n')+'")');
}
const variants={base:css=>css,split:splitAssets,noWrap:css=>css+wrapRule,both:css=>splitAssets(css)+wrapRule};
const metrics=async c=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
const delta=(a,b,k)=>Math.max(0,((b[k]||0)-(a[k]||0))*1000);
async function settle(page){await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
async function measureApply(page,cdp,css){
 const a=await metrics(cdp);
 const t=Date.now();
 const timings=await page.evaluate(css=>{
   const start=performance.now(),editor=document.getElementById('customCSS'),style=document.getElementById('qa-theme');
   editor.value=css;
   const editorSet=performance.now()-start;
   style.textContent=css;
   const styleSet=performance.now()-start;
   const geom=editor.getBoundingClientRect();
   const layout=performance.now()-start;
   return {editorSet,styleSet,layout,w:geom.width,h:geom.height,scrollWidth:editor.scrollWidth,scrollHeight:editor.scrollHeight};
 },css);
 await settle(page);
 const inputMs=Date.now()-t;
 await page.screenshot({animations:'disabled',caret:'hide'});
 const readbackMs=Date.now()-t,b=await metrics(cdp);
 return {...timings,inputMs,readbackMs,style:delta(a,b,'RecalcStyleDuration'),layoutCost:delta(a,b,'LayoutDuration'),task:delta(a,b,'TaskDuration')};
}
async function click(page,cdp,id){
 const loc=page.locator('#'+id+' > .drawer-toggle .drawer-icon').first(),box=await loc.boundingBox();
 if(!box)throw Error('Missing icon '+id);
 const a=await metrics(cdp),t=Date.now();
 await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
 await settle(page);
 const inputMs=Date.now()-t;
 await page.screenshot({animations:'disabled',caret:'hide'});
 const readbackMs=Date.now()-t,b=await metrics(cdp);
 return {inputMs,readbackMs,style:delta(a,b,'RecalcStyleDuration'),layoutCost:delta(a,b,'LayoutDuration'),task:delta(a,b,'TaskDuration')};
}
async function snapshot(page){
 return await page.evaluate(()=>{
   const sels=['html','#bg1','#top-bar','#chat > .mes','#chat > .mes:nth-child(2)','#send_form','#send_but','#user-settings-block','#left-nav-panel'];
   return sels.map(s=>{const el=document.querySelector(s);if(!el)return null;const st=getComputedStyle(el);return [s,st.backgroundImage,st.backgroundColor,st.color,st.boxShadow,st.borderColor]});
 });
}
function sum(rows){return Object.fromEntries(Object.keys(rows[0]).map(k=>[k,Math.round(med(rows.map(r=>r[k]))*10)/10]))}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 try{
  for(const [device,viewport] of [['desktop',{width:1280,height:800}],['mobile',{width:390,height:844}]]){
   for(const name of names){
    const page=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:device==='mobile',hasTouch:device==='mobile'});
    await setup(page,name);
    const cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:device==='mobile'?4:2});
    const original=JSON.parse(fs.readFileSync('native-st/public/qa-themes/'+name+'.json','utf8')).custom_css;
    await page.evaluate(css=>document.getElementById('customCSS').value=css,original);
    const originalSnap=await snapshot(page);
    const baseVisual=await page.screenshot({animations:'disabled',caret:'hide'});
    for(const variant of (name==='iRiver'?['base']:Object.keys(variants))){
     const css=variants[variant](original);
     if(variant==='split'||variant==='both')assert.equal(css.replace(/\\\n/g,'').slice(0,original.length),original,'CSS line continuation changes underlying data');
     await page.evaluate(css=>{document.getElementById('qa-theme').textContent=css;document.getElementById('customCSS').value=css},css);
     await settle(page);
     assert.deepEqual(await snapshot(page),originalSnap,'Computed decorative art changed '+name+' '+variant);
     const visual=diff(baseVisual,await page.screenshot({animations:'disabled',caret:'hide'}));
     const opened=[],ai=[],applied=[];
     for(let i=0;i<3;i++){
       opened.push(await click(page,cdp,'user-settings-button'));
       // Force the actual text area into layout with the full CSS, exactly as applyCustomCSS does.
       await page.evaluate(()=>{document.getElementById('customCSS').value='';document.getElementById('qa-theme').textContent=''});
       await settle(page);
       applied.push(await measureApply(page,cdp,css));
       await close(page,'user-settings-button');
       ai.push(await click(page,cdp,'ai-config-button'));await close(page,'ai-config-button');
     }
     console.log('EDITOR_COST '+JSON.stringify({name,device,variant,bytes:css.length,maxLine:Math.max(...css.split('\n').map(x=>x.length)),open:sum(opened),apply:sum(applied),other:sum(ai),visual}));
    }
    await page.close();
   }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
