const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const native=fs.readFileSync('native-st/public/index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const names=['iRiver','Nacre','Vitrail'];
const panels=['ai-config-button','user-settings-button','extensions-settings-button'];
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
   document.getElementById('chat').innerHTML=Array.from({length:450},(_,i)=>'<div class="mes" is_system="false" is_user="'+(i%2===1)+'" mesid="'+i+'"><div class="mesAvatarWrapper"><div class="avatar"></div><span class="mesIDDisplay">#'+i+'</span></div><div class="mes_block"><div class="ch_name"><span class="name_text">Sample</span></div><div class="mes_text"><p>Representative message with <q>quoted text</q> and <em>narration</em>.</p><p>Additional text for layout.</p></div></div></div>').join('');
   const style=document.createElement('style');style.id='qa-theme';style.textContent=theme.custom_css;document.head.append(style);
   const fix=document.createElement('style');fix.textContent='#preloader{display:none!important}#top-settings-holder{visibility:visible!important}';document.head.append(fix);
   for(const id of panels){
     const el=document.getElementById(id),panel=el.querySelector('.drawer-content'),toggle=el.querySelector('.drawer-toggle');
     if(!panel||!toggle)throw Error('Native panel missing '+id);
     // Native markup/CSS, synthetic data for controls normally populated by app scripts.
     if(id!=='user-settings-button'){
       const block=document.createElement('div');block.className='qa-populated flex-container flexFlowColumn';
       block.innerHTML=Array.from({length:80},(_,i)=>'<div class="inline-drawer"><div class="inline-drawer-header inline-drawer-toggle"><span>Sample setting '+i+'</span><i class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></i></div><div class="flex-container"><input class="text_pole" value="Example"><input type="checkbox"><div class="menu_button">Save</div></div></div>').join('');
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

const variants={
 baseline:'',
 noBlur:'body:not(.no-blur) :is(#top-settings-holder .drawer-content,#left-nav-panel,#right-nav-panel,#movingDivs > :is(#WorldInfo,#PersonaManagement,#right-nav-panel,#left-nav-panel)):not(:where(.drawer-content .drawer-content,#extensions_settings *,#extensions_settings2 *)) {backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}',
 wallpaperVars:'@property --decor-wallpaper { syntax: "*"; inherits: false; } @property --decor-wallpaper-mobile { syntax: "*"; inherits: false; }',
};
variants.combined=variants.noBlur+'\n'+variants.wallpaperVars;
const metrics=async c=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
const delta=(a,b,k)=>Math.max(0,((b[k]||0)-(a[k]||0))*1000);
async function action(page,cdp,id){
 const loc=page.locator('#'+id+' > .drawer-toggle .drawer-icon').first();
 const box=await loc.boundingBox();if(!box||box.width<1)throw Error('No clickable icon '+id);
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.evaluate(id=>{
   window.__qaClick=new Promise(resolve=>{
     document.getElementById(id).querySelector('.drawer-toggle').addEventListener('click',()=>{
       const start=performance.now();
       // Two subsequent animation frames: ensure at least one render opportunity.
       requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(performance.now()-start)));
     },{once:true,capture:true});
   });
 },id);
 await page.mouse.move(x,y);
 const a=await metrics(cdp);
 const start=Date.now();
 await page.mouse.click(x,y);
 const frameMs=await page.evaluate(()=>window.__qaClick);
 const inputMs=Date.now()-start;
 // Forces a real compositor readback rather than measuring only element geometry.
 await page.screenshot({animations:'allow',caret:'hide'});
 const readbackMs=Date.now()-start;
 const b=await metrics(cdp);
 const panel=page.locator('#'+id+' > .drawer-content');
 assert.ok(await panel.evaluate(x=>x.classList.contains('openDrawer')&&x.getBoundingClientRect().height>20),'Input did not open '+id);
 return {frameMs,inputMs,readbackMs,style:delta(a,b,'RecalcStyleDuration'),layout:delta(a,b,'LayoutDuration'),task:delta(a,b,'TaskDuration')};
}
async function sample(page,cdp,id){
 const rows=[];
 // Warm the same panel once before measuring; decoded assets are retained for steady-state use.
 await action(page,cdp,id);await close(page,id);
 for(let i=0;i<3;i++){rows.push(await action(page,cdp,id));await close(page,id)}
 return Object.fromEntries(Object.keys(rows[0]).map(k=>[k,Math.round(med(rows.map(x=>x[k]))*10)/10]));
}
async function capture(page,id){
 await page.evaluate(id=>document.getElementById(id).querySelector('.drawer-toggle').click(),id);
 await page.mouse.move(1,1);await page.waitForTimeout(350);
 const screenshot=await page.screenshot({animations:'disabled',caret:'hide'});
 await close(page,id);return screenshot;
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 const results=[];
 try{
  for(const [device,viewport] of [['desktop',{width:1280,height:800}],['mobile',{width:390,height:844}]]){
   for(const name of names){
    const page=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:device==='mobile',hasTouch:device==='mobile'});
    await setup(page,name);
    const cdp=await page.context().newCDPSession(page);
    await cdp.send('Performance.enable');
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:device==='mobile'?4:2});
    // Identical baseline and variants share the same native DOM, chat, and device.
    const rows=[];
    for(const id of panels){
     const before=await sample(page,cdp,id),shot=await capture(page,id);
     const variantsOut={baseline:before};
     if(name!=='iRiver'){
       for(const variant of ['noBlur','wallpaperVars','combined']){
         const style=await page.addStyleTag({content:variants[variant]});
         await page.waitForTimeout(120);
         const after=await sample(page,cdp,id);
         const visual=diff(shot,await capture(page,id));
         variantsOut[variant]={...after,visual};
         await style.evaluate(el=>el.remove());
         await page.waitForTimeout(100);
       }
     }
     rows.push({id,variants:variantsOut});
     console.log('RENDER_ROW '+JSON.stringify({device,name,id,variants:variantsOut}));
    }
    results.push({device,name,rows});await page.close();
   }
  }
  for(const name of names){
   const rows=results.filter(x=>x.name===name).flatMap(x=>x.rows);
   for(const v of Object.keys(rows[0].variants)){
    const data=rows.map(x=>x.variants[v]),vis=data.filter(x=>x.visual).map(x=>x.visual);
    console.log('RENDER_SUMMARY '+JSON.stringify({name,variant:v,count:data.length,...Object.fromEntries(['frameMs','inputMs','readbackMs','style','layout','task'].map(k=>[k,med(data.map(x=>x[k]))])),visualMax:vis.length?Math.max(...vis.map(x=>x.visible)):null,visualMeanMax:vis.length?Math.max(...vis.map(x=>x.mean)):null}));
   }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
