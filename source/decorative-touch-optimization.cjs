const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const native=fs.readFileSync('native-st/public/index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const names=['Nacre','Vitrail'];
const panels=['ai-config-button','extensions-settings-button','user-settings-button'];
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


// Pure transform: keep every original touch exclusion and expand the rightmost
// selector into individually indexable subjects. No new behavior or assets.
function splitComma(s){
 let depth=0,br=0,q='',start=0,out=[];
 for(let i=0;i<s.length;i++){
  let c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}
  if(c==='"'||c==="'"){q=c;continue}
  if(c==='(')depth++;else if(c===')')depth--;else if(c==='[')br++;else if(c===']')br--;
  else if(c===','&&!depth&&!br){out.push(s.slice(start,i).trim());start=i+1}
 }
 out.push(s.slice(start).trim());return out;
}
function endParen(s,start){
 let q='',d=0;
 for(let i=start;i<s.length;i++){let c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(c==='(')d++;else if(c===')'&&!--d)return i}
 throw Error('Unclosed selector');
}
function expandTail(s){
 // Expand only a subject :is(), never a group in the ancestor scope.
 let depth=0,q='',last=-1;
 for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(!depth&&s.startsWith(':is(',i))last=i;if(c==='(')depth++;else if(c===')')depth--}
 if(last<0)return [s];
 const end=endParen(s,last+3);
 if(end!==s.length-1)return [s];
 return splitComma(s.slice(last+4,end)).flatMap(x=>expandTail(s.slice(0,last)+x));
}
function touchOptimize(css,expanded=true){
 const marker='/* Touch-only controls: suppress native selection, drag and callouts. */';
 const a=css.indexOf(marker),b=css.indexOf('/* Restore visible focus',a);if(a<0||b<0)throw Error('Touch rule missing');
 const old=css.slice(a,b),start=old.indexOf(':is('),end=endParen(old,start+3),brace=old.indexOf(' {',end);
 const branches=splitComma(old.slice(start+4,end)),suffix=old.slice(end+1,brace).replace(/\s+/g,' ').trim();
 const subjects=expanded?branches.flatMap(expandTail):branches;
 const selector=subjects.map(x=>x.replace(/\s+/g,' ')+suffix).join(',\n    ');
 const result=old.slice(0,start)+selector+old.slice(brace);
 if(subjects.length<15||result===old)throw Error('Unexpected touch transform');
 return {css:css.slice(0,a)+result+css.slice(b),subjects:subjects.length,originalSelector:old.slice(start,brace),newSelector:selector};
}
// Remove only exact redundant declarations within the same conditional context
// and exact selector. Later identical declarations win on every matching element.
function exactCleanup(css){
 function tokens(start,end,stops){
  let out=[],last=start,q='',p=0,b=0;
  for(let i=start;i<end;i++){const c=css[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(c==='/'&&css[i+1]==='*'){const n=css.indexOf('*/',i+2);if(n<0)throw Error('comment');i=n+1;continue}if(c==='\\'){i++;continue}if(c==='(')p++;else if(c===')')p--;else if(c==='[')b++;else if(c===']')b--;
   if(!p&&!b&&stops.includes(c)){const x={start:last,end:i,delim:c};out.push(x);last=i+1;
    if(c==='{'){let d=1,j=i+1,qq='';for(;j<end;j++){const z=css[j];if(qq){if(z==='\\')j++;else if(z===qq)qq='';continue}if(z==='"'||z==="'"){qq=z;continue}if(z==='/'&&css[j+1]==='*'){j=css.indexOf('*/',j+2)+1;continue}if(z==='\\'){j++;continue}if(z==='{')d++;else if(z==='}'&&!--d)break}if(j>=end)throw Error('block');x.close=j;i=j;last=j+1}
   }
  }
  if(last<end)out.push({start:last,end,delim:''});return out;
 }
 const clean=x=>x.replace(/\/\*[\s\S]*?\*\//g,'').trim();
 const rules=[];
 function walk(start,end,context){
  for(const x of tokens(start,end,'{;')){
   if(x.delim!=='{')continue;const sel=clean(css.slice(x.start,x.end));
   if(sel.startsWith('@')){if(/^@(media|supports|container)\b/.test(sel))walk(x.end+1,x.close,context+'\u0000'+sel);continue}
   let declarations=[];for(const y of tokens(x.end+1,x.close,';')){
    const raw=css.slice(y.start,y.end),decl=clean(raw);
    if(!/^[-\w]+\s*:/.test(decl))continue;
    // Retain comments and avoid stripping any asset or custom property.
    if(/\/\*|data:|^--/.test(raw.trim()))continue;
    declarations.push({key:decl,start:y.start,end:y.end+(y.delim===';'?1:0)});
   }
   rules.push({context,sel,declarations});
  }
 }
 walk(0,css.length,'');const seen=new Set(),remove=[];
 for(let i=rules.length-1;i>=0;i--){const r=rules[i];for(let j=r.declarations.length-1;j>=0;j--){const d=r.declarations[j],k=r.context+'\u0000'+r.sel+'\u0000'+d.key;if(seen.has(k))remove.push([d.start,d.end]);else seen.add(k)}}
 let out=css;for(const [a,b] of remove.sort((a,b)=>b[0]-a[0]))out=out.slice(0,a)+out.slice(b);
 // Empty rules are harmless but remove those containing only whitespace.
 out=out.replace(/(^|\n)([ \t]*[^{}\n]+)\{\s*\}/g,'$1');
 return {css:out,duplicates:remove.length};
}

const metrics=async c=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
const delta=(a,b,k)=>Math.max(0,((b[k]||0)-(a[k]||0))*1000);
async function act(page,cdp,id){
 const loc=page.locator('#'+id+' > .drawer-toggle .drawer-icon').first(),box=await loc.boundingBox();assert.ok(box,id+' icon');
 const x=box.x+box.width/2,y=box.y+box.height/2;await page.mouse.move(x,y);
 const a=await metrics(cdp),start=Date.now();
 await page.mouse.click(x,y);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const input=Date.now()-start;
 await page.screenshot({animations:'disabled',caret:'hide'});
 const readback=Date.now()-start,b=await metrics(cdp);
 assert.ok(await page.locator('#'+id+' > .drawer-content').evaluate(x=>x.classList.contains('openDrawer')&&x.getBoundingClientRect().height>20));
 return {input,readback,style:delta(a,b,'RecalcStyleDuration'),task:delta(a,b,'TaskDuration')};
}
async function sample(page,cdp,id){
 let rows=[];await act(page,cdp,id);await close(page,id);
 for(let i=0;i<3;i++){rows.push(await act(page,cdp,id));await close(page,id)}
 return Object.fromEntries(Object.keys(rows[0]).map(k=>[k,Math.round(med(rows.map(x=>x[k]))*10)/10]));
}
async function capture(page,id){
 await page.evaluate(id=>document.getElementById(id).querySelector('.drawer-toggle').click(),id);
 await page.mouse.move(1,1);await page.waitForTimeout(350);
 const shot=await page.screenshot({animations:'disabled',caret:'hide'});await close(page,id);return shot;
}
async function install(page,css){
 await page.evaluate(css=>{document.getElementById('qa-theme').textContent=css;document.getElementById('customCSS').value=css},css);await page.waitForTimeout(150);
}
async function semantics(page,oldSel,newSel){
 return await page.evaluate(({oldSel,newSel})=>{
  const a=[...document.querySelectorAll(oldSel)],b=[...document.querySelectorAll(newSel)];
  return {same:a.length===b.length&&a.every((x,i)=>x===b[i]),count:a.length};
 },{oldSel,newSel});
}
async function touchState(page){
 return await page.evaluate(()=>[...document.querySelectorAll('#top-settings-holder *,#chat *,#send_form *,#qa-touch-cases *')].map(e=>{let s=getComputedStyle(e);return [s.userSelect,s.webkitUserDrag,s.webkitTouchCallout].join('|')}));
}
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
 try{
 for(const name of names){
   const original=JSON.parse(fs.readFileSync('native-st/public/qa-themes/'+name+'.json','utf8')).custom_css;
   const indexed=touchOptimize(original,true),grouped=touchOptimize(original,false),cleaned=exactCleanup(indexed.css);
   console.log('TOUCH_TRANSFORM '+JSON.stringify({name,subjects:indexed.subjects,grouped:grouped.subjects,duplicates:cleaned.duplicates,original:original.length,indexed:indexed.css.length,cleaned:cleaned.css.length,maxLine:Math.max(...cleaned.css.split('\n').map(s=>s.length))}));
   for(const [device,viewport] of [['mobile',{width:390,height:844}],['desktop',{width:1280,height:800}]]){
    const page=await browser.newPage({viewport,deviceScaleFactor:1,isMobile:device==='mobile',hasTouch:device==='mobile'});
    await setup(page,name);
    await page.evaluate(()=>{
     const panel=document.querySelector('#extensions-settings-button > .drawer-content');
     const d=document.createElement('div');d.id='qa-touch-cases';
     d.innerHTML='<div class="menu_button">Plain control</div><div class="menu_button"><input type="text" value="Editable"></div><div class="menu_button"><textarea>Editable</textarea></div><div class="menu_button"><span draggable="true">Drag</span></div><div class="menu_button"><span class="drag-handle">Drag handle</span></div><div class="menu_button" contenteditable="true">Editable</div><div class="menu_button"><select><option>Option</option></select></div><button><span>Button</span></button><input type="button" value="Submit"><div class="menu_button disabled">Disabled</div>';
     panel.append(d);
    });
    await install(page,original);
    const match=await semantics(page,indexed.originalSelector,indexed.newSelector);assert.ok(match.same,'Indexed selector does not preserve match set '+name+' '+device+' '+JSON.stringify(match));
    const matchG=await semantics(page,grouped.originalSelector,grouped.newSelector);assert.ok(matchG.same,'Grouped selector does not preserve match set');
    const beforeTouch=await touchState(page);
    for(const [variant,css] of [['grouped',grouped.css],['indexed',indexed.css],['cleaned',cleaned.css]]){
      await install(page,css);
      assert.deepEqual(await touchState(page),beforeTouch,'Touch properties changed '+name+' '+device+' '+variant);
    }
    await install(page,original);
    const cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:device==='mobile'?4:2});
    for(const id of panels){
      const shot=await capture(page,id),before=await sample(page,cdp,id),out={};
      for(const [variant,css] of (device==='mobile'?[['grouped',grouped.css],['indexed',indexed.css],['cleaned',cleaned.css]]:[['cleaned',cleaned.css]])){
       await install(page,css);
       const after=await sample(page,cdp,id),visual=diff(shot,await capture(page,id));
       out[variant]={after,visual};
       await install(page,original);
      }
      console.log('TOUCH_RESULT '+JSON.stringify({name,device,id,before,out,match:match.count}));
    }
    await page.close();
   }
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
