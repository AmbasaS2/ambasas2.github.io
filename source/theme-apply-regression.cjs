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



const metrics=async c=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
const delta=(a,b,k)=>Math.max(0,((b[k]||0)-(a[k]||0))*1000);
async function settle(page){await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
const read=name=>JSON.parse(fs.readFileSync('native-st/public/qa-themes/'+name+'.json','utf8'));
async function apply(page,cdp,theme){
 const a=await metrics(cdp);
 const start=Date.now();
 const cpu=await page.evaluate(theme=>{
   const t=performance.now(),editor=document.getElementById('customCSS'),style=document.getElementById('qa-theme');
   // Native applyCustomCSS sets the textarea then assigns style.innerHTML.
   editor.value=theme.custom_css;
   style.innerHTML=theme.custom_css;
   const assign=performance.now()-t;
   const colors={main_text_color:'SmartThemeBodyColor',italics_text_color:'SmartThemeEmColor',underline_text_color:'SmartThemeUnderlineColor',quote_text_color:'SmartThemeQuoteColor',blur_tint_color:'SmartThemeBlurTintColor',chat_tint_color:'SmartThemeChatTintColor',user_mes_blur_tint_color:'SmartThemeUserMesBlurTintColor',bot_mes_blur_tint_color:'SmartThemeBotMesBlurTintColor',shadow_color:'SmartThemeShadowColor',border_color:'SmartThemeBorderColor'};
   for(const [key,v] of Object.entries(colors))document.documentElement.style.setProperty('--'+v,theme[key]);
   for(const [key,v] of Object.entries({'--SmartThemeBlurStrength':theme.blur_strength+'px','--fontScale':theme.font_scale,'--sheldWidth':theme.chat_width+'vw'}))document.documentElement.style.setProperty(key,v);
   document.body.classList.toggle('bubblechat',theme.chat_display===1);
   document.body.classList.toggle('no-blur',theme.fast_ui_mode);
   document.body.classList.toggle('noShadows',theme.noShadows);
   editor.getBoundingClientRect();editor.scrollHeight;
   return {assign,layout:performance.now()-t};
 },theme);
 await settle(page);const input=Date.now()-start;
 await page.screenshot({animations:'disabled',caret:'hide'});const readback=Date.now()-start,b=await metrics(cdp);
 return {...cpu,input,readback,style:delta(a,b,'RecalcStyleDuration'),task:delta(a,b,'TaskDuration')};
}
(async()=>{
 const device=process.env.QA_DEVICE||'mobile',viewport=device==='mobile'?{width:390,height:844}:{width:1280,height:800};
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:device==='mobile',hasTouch:device==='mobile'});
  await setup(page,'iRiver');
  const cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:device==='mobile'?4:2});
  const iriver=read('iRiver');
  await page.evaluate(()=>{document.querySelector('#user-settings-button > .drawer-toggle').click()});
  await page.waitForTimeout(500);
  await apply(page,cdp,iriver);
  for(const name of ['Nacre','Vitrail']){
    const variants=['before','editor','latest'],rows={before:[],editor:[],latest:[]};
    // Alternate order; every sample starts from the same already-applied iRiver baseline.
    for(const order of [variants,[...variants].reverse(),['editor','latest','before']]){
      for(const v of order){
        await apply(page,cdp,iriver);await page.waitForTimeout(80);
        const theme=read(name+'-'+v),row=await apply(page,cdp,theme);
        rows[v].push(row);
      }
    }
    const out=Object.fromEntries(variants.map(v=>[v,Object.fromEntries(Object.keys(rows[v][0]).map(k=>[k,Math.round(med(rows[v].map(x=>x[k]))*10)/10]))]));
    console.log('APPLY_REGRESSION '+JSON.stringify({name,device,out,settingsOpen:true,samples:3}));
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
