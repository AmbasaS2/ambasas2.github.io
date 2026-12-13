const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const native=fs.readFileSync('native-st/public/index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const names=['iRiver','Nacre','Vitrail'];
const panels=['ai-config-button','extensions-settings-button'];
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


function factor(css){
 return css.replace(/#extensions_settings\s+\.inline-drawer-content\s*,\s*#extensions_settings\s+\.inline-drawer-content\s+\*\s*,\s*#extensions_settings2\s+\.inline-drawer-content\s*,\s*#extensions_settings2\s+\.inline-drawer-content\s+\*/g,':is(#extensions_settings,#extensions_settings2) .inline-drawer-content,:is(#extensions_settings,#extensions_settings2) .inline-drawer-content *').replace(/#extensions_settings\s+\*,\s*#extensions_settings2\s+\*/g,':is(#extensions_settings,#extensions_settings2) *');
}
const metrics=async c=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
const delta=(a,b,k)=>Math.max(0,((b[k]||0)-(a[k]||0))*1000);
async function click(page,cdp,id){
 const loc=page.locator('#'+id+' > .drawer-toggle .drawer-icon').first(),box=await loc.boundingBox();
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);
 const a=await metrics(cdp),start=Date.now();
 await page.mouse.click(x,y);
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const input=Date.now()-start;
 await page.screenshot({animations:'disabled',caret:'hide'});
 const readback=Date.now()-start,b=await metrics(cdp);
 assert.ok(await page.locator('#'+id+' > .drawer-content').evaluate(x=>x.classList.contains('openDrawer')&&x.getBoundingClientRect().height>20));
 return {input,readback,style:delta(a,b,'RecalcStyleDuration'),task:delta(a,b,'TaskDuration')};
}
async function sample(page,cdp,id){
 const rows=[];
 await click(page,cdp,id);await close(page,id);
 for(let i=0;i<3;i++){rows.push(await click(page,cdp,id));await close(page,id)}
 return Object.fromEntries(Object.keys(rows[0]).map(k=>[k,med(rows.map(x=>x[k]))]));
}
async function capture(page,id){
 await page.evaluate(id=>document.getElementById(id).querySelector('.drawer-toggle').click(),id);
 await page.mouse.move(1,1);await page.waitForTimeout(350);
 const shot=await page.screenshot({animations:'disabled',caret:'hide'});await close(page,id);return shot;
}
async function trace(page,cdp,id,css){
 const events=[];const onData=e=>events.push(...e.value.filter(x=>x.name==='SelectorStats'));
 cdp.on('Tracing.dataCollected',onData);
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-blink.debug',transferMode:'ReportEvents'});
 await click(page,cdp,id);await close(page,id);
 const done=new Promise(r=>cdp.once('Tracing.tracingComplete',r));
 await cdp.send('Tracing.end');await done;cdp.off('Tracing.dataCollected',onData);
 const map=new Map();
 for(const e of events)for(const row of (e.args?.selector_stats?.selector_timings||[])){
   const sel=row.selector;
   const r=map.get(sel)||{selector:sel,us:0,attempts:0,matches:0};
   r.us+=Number(row['elapsed (us)']||0);r.attempts+=Number(row.match_attempts||0);r.matches+=Number(row.match_count||0);map.set(sel,r);
 }
 const result=[...map.values()].sort((a,b)=>b.us-a.us);
 return {events:events.length,total:result.reduce((n,x)=>n+x.us,0),top:result.slice(0,14).map(x=>({...x,selector:x.selector.slice(0,1600)}))};
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 try{
  for(const name of names){
   const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
   await setup(page,name);
   const cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   const original=JSON.parse(fs.readFileSync('native-st/public/qa-themes/'+name+'.json','utf8')).custom_css;
   await page.evaluate(css=>document.getElementById('customCSS').value=css,original);
   for(const id of panels){
    const before=await sample(page,cdp,id),shot=await capture(page,id);
    if(name==='iRiver'){console.log('SELECTOR_RESULT '+JSON.stringify({name,id,before}));continue}
    const profile=await trace(page,cdp,id,original);
    console.log('SELECTOR_HOTSPOTS '+JSON.stringify({name,id,...profile}));
    const optimized=factor(original);
    await page.evaluate(css=>document.getElementById('qa-theme').textContent=css,optimized);await page.waitForTimeout(150);
    const after=await sample(page,cdp,id);
    const visual=diff(shot,await capture(page,id));
    console.log('SELECTOR_RESULT '+JSON.stringify({name,id,before,after,visual,replacements:(original.match(/#extensions_settings\s+\*,\s*#extensions_settings2\s+\*/g)||[]).length}));
    await page.evaluate(css=>document.getElementById('qa-theme').textContent=css,original);await page.waitForTimeout(100);
   }
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
