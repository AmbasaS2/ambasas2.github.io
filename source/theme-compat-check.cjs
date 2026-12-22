// Targeted CSS-cascade regression tests against the official ST release stylesheets.
// No ST server, credentials, external assets or private theme content is used.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const ROOT=path.resolve('public/assets/iriver-native/themes');
const RELEASES={'1.19.1':'82b64a45c34facbc98ff4b9f33c067d3ccab6a17','1.20.1':'591f1ebe607ef8939317be695b4c6235b98ae4fc'};
const OLD_MARKER='\n/* ST 1.20+: retain native character-filter state borders. */';
const paletteVars={main_text_color:'--SmartThemeBodyColor',italics_text_color:'--SmartThemeEmColor',underline_text_color:'--SmartThemeUnderlineColor',quote_text_color:'--SmartThemeQuoteColor',blur_tint_color:'--SmartThemeBlurTintColor',chat_tint_color:'--SmartThemeChatTintColor',user_mes_blur_tint_color:'--SmartThemeUserMesBlurTintColor',bot_mes_blur_tint_color:'--SmartThemeBotMesBlurTintColor',shadow_color:'--SmartThemeShadowColor',border_color:'--SmartThemeBorderColor'};
async function getText(url){
 for(let i=0;i<3;i++){try{const r=await fetch(url,{signal:AbortSignal.timeout(40000)});if(!r.ok)throw Error(r.status+' '+url);return await r.text()}catch(e){if(i===2)throw e;}}
}
async function officialStyles(sha){
 const base='https://raw.githubusercontent.com/SillyTavern/SillyTavern/'+sha+'/public/';
 async function inline(url){
  let css=await getText(url);
  const imports=[...css.matchAll(/@import\s+(?:url\(\s*['"]?([^'")\s]+)['"]?\s*\)|['"]([^'"]+)['"])\s*;/g)];
  for(const m of imports){const ref=m[1]||m[2];const u=ref.startsWith("/")?new URL(ref.slice(1),base):new URL(ref,url);assert.equal(u.origin,'https://raw.githubusercontent.com');css=css.replace(m[0],await inline(u.href));}
  return css;
 }
 const files=['css/select2.min.css','style.css','css/st-tailwind.css','css/toggle-dependent.css','css/world-info.css','css/select2-overrides.css','css/mobile-styles.css'];
 return (await Promise.all(files.map(file=>inline(base+file)))).join('\n');
}
function fixture(version){
 const modern=version==='1.20.1';
 const item=(id,cls)=>'<li id="'+id+'" class="select2-selection__choice '+(modern?cls:'')+'"><button class="select2-selection__choice__remove">×</button><span class="select2-selection__choice__display">'+id+'</span></li>';
 return '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style id="native"></style><style id="theme"></style><style>*,*::before,*::after{transition:none!important;animation:none!important}</style></head><body>'+
 '<div id="top-settings-holder"><div class="drawer"><div id="WorldInfo" class="drawer-content openDrawer" style="display:block;position:relative"><div class="world_entry"><span class="select2 select2-container select2-container--default"><span class="selection"><span class="select2-selection select2-selection--multiple"><ul class="select2-selection__rendered">'+item('plain','character_filter_oneOf')+item('required','character_filter_required')+item('excluded','character_filter_excluded')+'</ul></span></span></span></div></div></div>'+
 '<div class="drawer"><div id="rm_api_block" class="drawer-content openDrawer" style="display:block;position:relative"><div class="flex-container flex"><div id="customize_additional_parameters" class="menu_button menu_button_icon"><span>Additional Parameters</span>'+(modern?'<span class="additional_parameters_count"></span>':'')+'</div></div></div></div></div>'+
 '<div id="sheld"><div id="chat" style="height:120px;overflow-y:scroll;"><div style="height:300px"></div></div><div id="send_form"><textarea id="send_textarea"></textarea></div></div>'+
 '<i id="active-probe" style="color:var(--active)"></i><i id="quote-probe" style="color:var(--SmartThemeQuoteColor,#e74c3c)"></i><i id="gold-probe" style="color:var(--golden)"></i></body></html>';
}
async function snapshot(page,css,theme,modern) {
 const vars=Object.fromEntries(Object.entries(paletteVars).map(([k,v])=>[v,theme[k]]));
 return page.evaluate(({css,vars,modern})=>{
  const el=id=>document.getElementById(id);
  for(const [name,value] of Object.entries(vars))document.documentElement.style.setProperty(name,value);
  el('theme').textContent=css;
  const sample=(id)=>{const e=el(id),s=getComputedStyle(e),r=e.getBoundingClientRect();return {borderTopColor:s.borderTopColor,borderTopStyle:s.borderTopStyle,borderTopWidth:s.borderTopWidth,borderBottomColor:s.borderBottomColor,backgroundColor:s.backgroundColor,color:s.color,boxShadow:s.boxShadow,opacity:s.opacity,width:r.width,height:r.height}};
  const b=el('customize_additional_parameters');
  b.classList.remove('additional_parameters_active');
  const before=sample(b.id);
  if(modern){b.classList.add('additional_parameters_active');b.querySelector('.additional_parameters_count').textContent='2'}
  const after=sample(b.id);b.classList.remove('additional_parameters_active');
  if(modern)b.querySelector('.additional_parameters_count').textContent='';
  const ch=el('chat'),sb=getComputedStyle(ch,'::-webkit-scrollbar'),thumb=getComputedStyle(ch,'::-webkit-scrollbar-thumb');
  const scrollbar={width:sb.width,height:sb.height,radius:thumb.borderTopLeftRadius,color:thumb.backgroundColor,clip:thumb.backgroundClip};
  document.body.classList.add('movingUI');
  const moving=getComputedStyle(ch,'::-webkit-scrollbar-thumb');
  scrollbar.movingClip=moving.backgroundClip;
  scrollbar.movingRadii=[moving.borderTopLeftRadius,moving.borderTopRightRadius,moving.borderBottomLeftRadius,moving.borderBottomRightRadius];
  document.body.classList.remove('movingUI');
  return {plain:sample('plain'),required:sample('required'),excluded:sample('excluded'),inactive:before,active:after,input:sample('send_textarea'),scrollbar,activeColor:getComputedStyle(el('active-probe')).color,quoteColor:getComputedStyle(el('quote-probe')).color,goldColor:getComputedStyle(el('gold-probe')).color};
 },{css,vars,modern});
}
// Exercise the actual Chromium scrollbar paint in both modes on a scrollable probe.
async function checkMovingScrollbarPaint(page,css,label){
 const marker='::-webkit-scrollbar-thumb,\n::-webkit-scrollbar-thumb:vertical,\n::-webkit-scrollbar-thumb:horizontal {\n    background-color: var(--SmartThemeUnderlineColor);\n    background-clip: border-box;\n';
 assert.equal(css.split(marker).length,2,label+' exactly one clipping fix');
 const original=css.replace(marker,marker.replace('    background-clip: border-box;\n',''));
 const probe=page.locator('#scrollbar-paint-probe');
 await page.evaluate(()=>{
  const e=document.createElement('div');e.id='scrollbar-paint-probe';
  e.style.cssText='position:fixed!important;left:12px!important;top:12px!important;width:100px!important;height:180px!important;z-index:2147483646!important;overflow-y:scroll!important;overflow-x:hidden!important;background:rgb(245,245,245)!important;border:0!important;padding:0!important;margin:0!important;--SmartThemeUnderlineColor:rgb(12,100,200)!important';
  const filler=document.createElement('div');filler.style.height='360px';e.append(filler);document.body.append(e);
 });
 const measure=async(code,moving)=>{
  await page.evaluate(({code,moving})=>{document.getElementById('theme').textContent=code;document.body.classList.toggle('movingUI',moving)},{code,moving});
  const png=await probe.screenshot({animations:'disabled'});
  return page.evaluate(async base64=>{
   const img=new Image();img.src='data:image/png;base64,'+base64;await img.decode();
   const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
   const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);const pixels=ctx.getImageData(0,0,img.width,img.height).data;
   const rows=[];
   for(let y=0;y<img.height;y++){let seen=false;for(let x=img.width-10;x<img.width;x++){const i=(y*img.width+x)*4;if(Math.abs(pixels[i]-12)<=3&&Math.abs(pixels[i+1]-100)<=3&&Math.abs(pixels[i+2]-200)<=3){seen=true;break}}if(seen)rows.push(y);}
   return {first:rows[0]??-1,last:rows.at(-1)??-1,rows:rows.length};
  },png.toString('base64'));
 };
 try{
  const normalBefore=await measure(original,false),normalAfter=await measure(css,false);
  const movingBefore=await measure(original,true),movingAfter=await measure(css,true);
  assert.ok(normalBefore.rows>20,label+' visible normal scrollbar '+JSON.stringify(normalBefore));
  assert.deepEqual(normalAfter,normalBefore,label+' normal scrollbar paint unchanged');
  assert.ok(movingBefore.rows>20&&movingBefore.first>=15,label+' reproduce clipped top '+JSON.stringify(movingBefore));
  assert.ok(movingAfter.rows>movingBefore.rows&&movingAfter.first<=4&&movingAfter.last>=movingBefore.last-2,label+' restore rounded top paint '+JSON.stringify({movingBefore,movingAfter}));
  console.log('MOVING UI SCROLLBAR PASS: '+label+' clipped top row '+movingBefore.first+' -> '+movingAfter.first);
 }finally{await page.evaluate(code=>{document.getElementById('theme').textContent=code;document.body.classList.remove('movingUI');document.getElementById('scrollbar-paint-probe').remove()},css)}
}
(async()=>{
 assert.deepEqual(fs.readFileSync(path.join(ROOT,'Vitrail.json')),fs.readFileSync(path.join(ROOT,'Vitrail-Blur.json')),'legacy preview alias');
 const themes=fs.readdirSync(ROOT).filter(f=>f.endsWith('.json')&&f!=='Vitrail.json').map(f=>({file:f,...JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8'))}));
 assert.equal(themes.length,35,'all public theme JSONs');
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox'],ignoreDefaultArgs:['--hide-scrollbars']});
 try{
  for(const [version,sha] of Object.entries(RELEASES)){
   const native=await officialStyles(sha);
   const modern=version==='1.20.1';
   let total=0;
   for(const width of [390,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    await page.route('**/*',route=>route.abort());
    await page.setContent(fixture(version));
    await page.locator('#native').evaluate((e,css)=>e.textContent=css,native);
    for(const theme of themes){
     const css=theme.custom_css,pos=css.indexOf(OLD_MARKER);
     const label=version+' '+width+' '+theme.file;
     assert.ok(pos>=0,label+' compat marker');
     const orig=await snapshot(page,css.slice(0,pos),theme,modern);
     const next=await snapshot(page,css,theme,modern);
     if(theme.file.startsWith('iRiver_')){
      assert.equal(next.scrollbar.width,'6px',label+' scrollbar width');
      assert.equal(next.scrollbar.clip,'border-box',label+' normal thumb paint');
      assert.equal(next.scrollbar.movingClip,'border-box',label+' Moving UI thumb paint');
      assert.deepEqual(next.scrollbar.movingRadii,Array(4).fill('999px'),label+' all corners rounded');
      if(width===1280&&theme.file==='iRiver_Fig_Campagne_Highlighter.json')await checkMovingScrollbarPaint(page,css,label);
     }
     if(!modern){assert.deepEqual(next,orig,label+' legacy styles unchanged');}
     else{
      for(const k of ['plain','inactive','input','scrollbar'])assert.deepEqual(next[k],orig[k],label+' unchanged '+k);
      assert.equal(next.required.borderTopColor,next.activeColor,label+' required native color');
      assert.equal(next.required.borderTopStyle,'solid',label+' required solid');
      assert.equal(next.required.borderTopWidth,'1px',label+' required border');
      assert.equal(next.excluded.borderTopColor,next.quoteColor,label+' excluded native color');
      assert.equal(next.excluded.borderTopStyle,'dashed',label+' excluded dashed');
      assert.equal(next.excluded.borderTopWidth,'1px',label+' excluded border');
      // This patch is only needed on iRiver; all other theme CSS must stay unchanged.
      if(theme.file.startsWith('iRiver_')){
       assert.ok(next.active.boxShadow.includes(next.goldColor)&&next.active.boxShadow.includes('inset'),label+' visible native active glow');
       assert.equal(next.active.width,orig.active.width,label+' active width unchanged');
       assert.equal(next.active.height,orig.active.height,label+' active height unchanged');
      }else assert.deepEqual(next.active,orig.active,label+' active button unchanged');
     }
     total++;
    }
    await page.close();
   }
   console.log(version+': '+total+' public-theme/viewport assertions passed');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
