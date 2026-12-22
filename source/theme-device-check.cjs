const assert=require('node:assert/strict');
// Check decoded artwork, independent of its supported serialization.
const embeddedImages=css=>Array.from(css.matchAll(/url\("(data:image\/(?:svg\+xml(?:;base64)?|webp;base64|png;base64),[^"]+)"\)/g),m=>m[1]);
const isSVG=uri=>/^data:image\/svg\+xml(?:;base64)?,/.test(uri);
async function checkObjects(frame,slug){
 if(slug==='iriver-theme')return;
 const wallpaper=await frame.locator('#bg1').evaluate(async el=>{const st=getComputedStyle(el),size=st.backgroundSize,portrait=matchMedia('(max-width:600px), (max-aspect-ratio:3/4)').matches,m=st.backgroundImage.match(/url\(["']?(data:image\/[^"']+)["']?\)/);if(!m)throw Error('Embedded wallpaper missing');const im=new Image();im.src=m[1];await im.decode();return {size,w:im.naturalWidth,h:im.naturalHeight,portrait,vw:innerWidth,vh:innerHeight};});
 assert.equal(wallpaper.size,'cover',slug+' wallpaper preserves aspect ratio');
 assert.ok(wallpaper.w>0&&wallpaper.h>0&&(wallpaper.portrait?wallpaper.h>wallpaper.w:wallpaper.w>wallpaper.h),slug+' native portrait/landscape asset '+JSON.stringify(wallpaper));
 if(slug==='vitrail-theme'){
  const cards=await frame.locator('#chat > .mes[is_system="false"]').evaluateAll(nodes=>nodes.slice(0,2).map(n=>{
   const user=n.getAttribute('is_user')==='true',a=n.querySelector('.mesAvatarWrapper > .avatar'),w=n.querySelector('.mesAvatarWrapper'),h=n.querySelector('.mes_block > .ch_name'),name=h.querySelector('.name_text'),r=n.getBoundingClientRect(),ar=a.getBoundingClientRect(),nr=name.getBoundingClientRect(),s=getComputedStyle(n);
   const colors=user?'rgba(249, 251, 246, 0.68), rgba(235, 243, 232, 0.52)':'rgba(255, 251, 246, 0.72), rgba(248, 241, 230, 0.54)';
   return {avatar:user?r.right-ar.right:ar.left-r.left,name:nr.left-r.left,header:parseFloat(getComputedStyle(h).paddingInlineStart),fits:w.scrollWidth<=w.clientWidth+1&&h.scrollWidth<=h.clientWidth+1,gradient:s.backgroundImage.includes('linear-gradient('+colors+')')||s.backgroundImage.includes('linear-gradient(180deg, '+colors+')')};
  }));
  assert.equal(cards.length,2,'Vitrail message fixture');
  assert.ok(cards.every(c=>c.avatar>=0&&c.avatar<=18&&c.name>=0&&c.name<=12&&c.header===10&&c.fits&&c.gradient),'Vitrail compact native header alignment and preserved glass gradient '+JSON.stringify(cards));
 }
 const values=await frame.locator('#send_form').evaluate(el=>{
  const roles=['options_button','extensionsMenuButton','send_but'];
  const input=el.querySelector('#send_textarea'),field=getComputedStyle(input),inputRect=input.getBoundingClientRect(),sendRect=el.querySelector('#send_but').getBoundingClientRect();
  const form=getComputedStyle(el),row=getComputedStyle(el.querySelector('#nonQRFormItems')),send=getComputedStyle(el.querySelector('#send_but'));
  return {layout:{formPadding:form.padding,rowDisplay:row.display,rowWrap:row.flexWrap,inputOrder:field.order,menuOrder:getComputedStyle(el.querySelector('#leftSendForm')).order,sendPosition:send.position,sendRight:send.right,sendBottom:send.bottom},field:{color:field.color,radius:parseFloat(field.borderTopLeftRadius),surround:form.backgroundImage,surroundPosition:form.backgroundPosition,surroundSize:form.backgroundSize,surroundPadding:parseFloat(form.paddingBottom),background:field.backgroundColor,texture:field.backgroundImage,backgroundSize:field.backgroundSize,backgroundPosition:field.backgroundPosition,backgroundRepeat:field.backgroundRepeat,fontSize:parseFloat(field.fontSize),padding:parseFloat(field.paddingInlineStart),height:inputRect.height,gap:sendRect.left-inputRect.right,placeholder:el.querySelector('#send_textarea').getAttribute('placeholder'),placeholderOpacity:getComputedStyle(el.querySelector('#send_textarea'),'::placeholder').opacity,placeholderColor:getComputedStyle(el.querySelector('#send_textarea'),'::placeholder').color},buttons:roles.map(id=>{
   const x=el.querySelector('#'+id),style=getComputedStyle(x),before=getComputedStyle(x,'::before'),after=getComputedStyle(x,'::after'),rect=x.getBoundingClientRect();
   return {id,width:parseFloat(before.width),height:parseFloat(before.height),w:rect.width,h:rect.height,image:before.backgroundImage,position:before.backgroundPosition,size:before.backgroundSize,content:before.content,after:after.content,background:style.backgroundColor,border:style.borderTopWidth,borderImage:style.borderImageSource};
  })};
 });
 assert.ok(values.buttons.every(x=>x.width>=12&&x.height>=12&&x.width<=26.1&&x.height<=26.1&&x.width<=x.w+1&&x.height<=x.h+1),slug+' object dimensions '+JSON.stringify(values.buttons.map(({image,...x})=>x)));
 assert.ok(values.buttons.every(x=>(embeddedImages(x.image).length===1&&embeddedImages(x.image)[0].startsWith('data:image/webp;base64,'))&&x.content==='""'&&x.after==='none'&&x.background==='rgba(0, 0, 0, 0)'&&x.border==='0px'&&x.borderImage==='none'),slug+' object-only buttons');
 if(slug==='vitrail-theme'){
  assert.equal(new Set(values.buttons.map(x=>x.image)).size,1,slug+' shared original illustration sheet');
  assert.equal(new Set(values.buttons.map(x=>x.position)).size,3,slug+' distinct illustrated controls');
  assert.ok(values.buttons.every(x=>x.size==='400% 400%'),slug+' isolated illustration cells');
 }else assert.equal(new Set(values.buttons.map(x=>x.image)).size,3,slug+' distinct ornaments');
 assert.ok(values.field.placeholder,slug+' fixture has native placeholder');
 assert.ok(values.field.placeholderOpacity==='0'||values.field.placeholderColor==='rgba(0, 0, 0, 0)',slug+' placeholder hidden');
 assert.equal(values.field.background,slug==='nacre-theme'?'rgb(25, 21, 30)':'rgb(248, 241, 230)',slug+' input surface');
 assert.deepEqual(values.layout,{formPadding:'3px 8px 8px',rowDisplay:'flex',rowWrap:'wrap',inputOrder:'1',menuOrder:'0',sendPosition:'absolute',sendRight:'0px',sendBottom:'0px'},slug+' iRiver composer layout');
 assert.equal(values.field.radius,slug==='nacre-theme'?5:6,slug+' non-capsule field');
 const surroundArt=embeddedImages(values.field.surround),fieldArt=embeddedImages(values.field.texture);
 assert.equal(surroundArt.length,5,slug+' five embedded outer material layers');
 assert.ok(surroundArt.slice(0,4).every(isSVG),slug+' vector perimeter inlays');
 assert.equal(fieldArt.length,2,slug+' two embedded field ornaments');
 assert.ok(slug==='nacre-theme'?fieldArt.every(isSVG):fieldArt.every(uri=>isSVG(uri)||uri.startsWith('data:image/png;base64,')||uri.startsWith('data:image/webp;base64,')),slug+' supported field artwork');
 assert.equal(new Set(fieldArt).size,2,slug+' distinct left/right field ornaments');
 assert.match(values.field.surroundPosition.split(',')[0].trim(), /^(?:50%|center) (?:calc\(100% - 1px\)|bottom 1px)$/,slug+' ornament confined to bottom padding');
 const layers=values.field.surroundSize.split(',').map(x=>x.trim());
 assert.deepEqual(layers.slice(0,5),['168px 6px','168px 2px','6px 168px','6px 168px','240px 120px'],slug+' outer material and edge layers');
 assert.ok(values.field.surroundPadding>=7,slug+' bottom inlay fits existing padding');
 const fieldSizes=values.field.backgroundSize.split(',').map(x=>x.trim());
 const fieldPositions=values.field.backgroundPosition.split(',').map(x=>x.trim());
 const fieldRepeats=values.field.backgroundRepeat.split(',').map(x=>x.trim());
 assert.ok(fieldSizes.length>=2&&fieldSizes.slice(0,2).every(size=>{
  const [w,h]=size.split(/\s+/).map(parseFloat);
  return Math.abs(w-values.field.fontSize*.95)<.2&&Math.abs(h-values.field.fontSize*1.7)<.2;
 }),slug+' original ornament dimensions '+JSON.stringify(fieldSizes));
 assert.ok(fieldPositions.length>=2&&/^(?:2px|left 2px) (?:50%|center)$/.test(fieldPositions[0])&&/^(?:calc\(100% - 2px\)|right 2px) (?:50%|center)$/.test(fieldPositions[1]),slug+' original field ornament positions '+JSON.stringify(fieldPositions));
 assert.ok(fieldRepeats.slice(0,2).every(x=>x==='no-repeat'),slug+' no tiled field ornaments');
 assert.ok(values.field.padding>=values.field.fontSize*.95+3.5,slug+' native text clearance');
 if(slug==='nacre-theme')assert.ok(fieldSizes.includes('100% 100%'),slug+' original lacquer field gradient size');
 if(slug==='nacre-theme'){
  const artwork=values.buttons.map(x=>embeddedImages(x.image)[0]);
  const sizes=await frame.locator('#send_form').evaluate(async (_,urls)=>Promise.all(urls.map(async url=>{
   const im=new Image();im.src=url;await im.decode();return [im.naturalWidth,im.naturalHeight];
  })),artwork);
  assert.ok(sizes.every(([w,h])=>w===96&&h===96),'Nacre inlays decode at 96px');
 }
 assert.ok(Math.abs(values.field.gap)<=2,slug+' iRiver send alignment '+JSON.stringify({height:values.field.height,gap:values.field.gap}));
 await frame.locator('#send_form').evaluate(async (el,theme)=>{
   // Stress the existing toolbar using test-only buttons, not runtime UI changes.
   const row=el.querySelector('#leftSendForm');
   const probes=Array.from({length:5},(_,i)=>{const b=document.createElement('div');b.className='fa-solid fa-star interactable';b.style.setProperty('color','rgb(123, 145, 167)','important');b.textContent='';b.title='Test extension '+i;row.append(b);return b;});
   try {
    const formRect=el.getBoundingClientRect(),artTop=formRect.bottom-7;
    for(const p of probes){const rect=p.getBoundingClientRect();if(rect.width<=0||rect.height<=0||rect.bottom>artTop+1)throw Error('Extension control obscured by ornament');}
   } finally {probes.forEach(b=>b.remove());}
   const buttons=['options_button','extensionsMenuButton','send_but'];
   const backgrounds=[...buttons.map(id=>getComputedStyle(el.querySelector('#'+id),'::before').backgroundImage),getComputedStyle(el).backgroundImage,getComputedStyle(el.querySelector('#send_textarea')).backgroundImage];
   const images=backgrounds.flatMap(css=>Array.from(css.matchAll(/url\("(data:image\/(?:svg\+xml(?:;base64)?,|webp;base64,|png;base64,)[^"]+)"\)/g),m=>m[1]));
   if(images.length!==10)throw Error('Expected 3 buttons, 2 field ornaments and 5 outer material layers; got '+images.length);
   if(theme==='vitrail-theme'){
    const nav=[...el.ownerDocument.querySelectorAll('#top-settings-holder .drawer-icon')].map(b=>{const st=getComputedStyle(b,'::before');return {image:st.backgroundImage,position:st.backgroundPosition,size:st.backgroundSize}});
    if(nav.length!==9||new Set(nav.map(v=>v.position)).size!==9||new Set(nav.map(v=>v.image)).size!==1||!nav.every(v=>v.size==='400% 400%'&&v.image.startsWith('url("data:image/webp;base64,')))throw Error('Vitrail original illustrated navigation');
    const sprite=nav[0].image.slice(5,-2);
    if(images.filter(v=>v===sprite).length!==3)throw Error('Composer must share navigation illustration sheet');
    const art=new Image();art.src=sprite;await art.decode();
    if(art.naturalWidth!==192||art.naturalHeight!==192)throw Error('Vitrail 4x4 art sheet dimensions');
   }
   for(const src of new Set(images)){
    const img=new Image();img.src=src;await img.decode();
    if(!img.naturalWidth||!img.naturalHeight)throw Error('Invalid composer artwork');
   }
 },slug);
}
module.exports=async({page,visit,out})=>{
 const initial=page.viewportSize();
 const desktopWidth=1100,desktopHeight=720;
 try{
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  await visit('ko/index.html');
  const cards=await page.locator('.theme-index-card').evaluateAll(xs=>xs.map(x=>{const p=x.querySelector('.theme-card-preview').getBoundingClientRect(),t=x.lastElementChild.getBoundingClientRect();return {w:p.width,h:p.height,side:t.left>=p.right-1}}));
  assert.equal(cards.length,3,'iRiver, Nacre and Vitrail');
  assert.ok(cards.every(x=>x.side&&Math.abs(x.w-cards[0].w)<1&&Math.abs(x.h-cards[0].h)<1),'unified theme preview columns');
  for(const slug of ['iriver-theme','nacre-theme','vitrail-theme']){
   await visit('ko/'+slug+'.html'+(slug==='nacre-theme'?'?mode=dark':slug==='vitrail-theme'?'?mode=light':''));
   const frame=page.frameLocator('#iriver-native-frame'),root=frame.locator('#preview-root');
   await frame.locator('#preview-root[data-ready=true][data-device=mobile]').waitFor();
   if(slug!=='vitrail-theme'){
    const controls=await page.locator('.ir-toolbar').evaluate(bar=>{
     const group=bar.querySelector('.ir-toolbar-actions'),box=group.getBoundingClientRect(),bounds=bar.getBoundingClientRect(),device=group.querySelector('.ir-toggle').getBoundingClientRect(),close=group.querySelector('[data-ir-close],[data-decor-close]').getBoundingClientRect();
     return {right:Math.abs(box.right-bounds.right),gap:close.left-device.right,sameRow:Math.abs(device.top-close.top),fits:box.left>=bounds.left-1&&box.right<=bounds.right+1};
    });
    assert.ok(controls.right<=2&&controls.gap>=0&&controls.gap<=8.5&&controls.sameRow<=3&&controls.fits,slug+' right-aligned device and chat controls '+JSON.stringify(controls));
   }
   // The parent class and child data-device change before the iframe viewport is laid out.
   // Wait for the actual viewport before reading responsive wallpaper/media queries.
   const waitViewport=async device=>page.waitForFunction(({d,wantedWidth,wantedHeight})=>{const w=document.querySelector('#iriver-native-frame')?.contentWindow;if(!w)return false;return d==='desktop'?w.innerWidth===wantedWidth&&w.innerHeight===wantedHeight&&w.matchMedia('(min-width:1001px)').matches:w.innerWidth>0&&w.innerWidth<=375&&w.matchMedia('(max-width:600px), (max-aspect-ratio:3/4)').matches;},{d:device,wantedWidth:desktopWidth,wantedHeight:desktopHeight},{timeout:10000});
   const checkScrollbars=async()=>{
    const style=await frame.locator('#chat').evaluate(el=>({width:getComputedStyle(el,'::-webkit-scrollbar').width,height:getComputedStyle(el,'::-webkit-scrollbar').height,radius:getComputedStyle(el,'::-webkit-scrollbar-thumb').borderTopLeftRadius,track:getComputedStyle(el,'::-webkit-scrollbar-track').backgroundColor}));
    assert.deepEqual(style,{width:'6px',height:'6px',radius:'999px',track:'rgba(0, 0, 0, 0)'},slug+' rounded transparent-track scrollbar');
   };
   const geom=()=>root.evaluate(el=>{const rect=id=>{const r=el.querySelector(id).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}};return {vw:innerWidth,vh:innerHeight,desktop:matchMedia('(min-width:1001px)').matches,chat:rect('#sheld'),nav:rect('#top-settings-holder')}});
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' mobile Quick Reply bar absent');
   await waitViewport('mobile');
   await checkObjects(frame,slug);
   await checkScrollbars();
   const mobile=await geom();assert.ok(mobile.vw<=375&&!mobile.desktop,slug+' mobile viewport '+JSON.stringify(mobile));
   assert.ok(Math.abs(mobile.chat.w-mobile.vw)<3,slug+' mobile chat width');
   await page.locator('[data-ir-device=desktop],[data-decor-device=desktop]').click();
   await frame.locator('#preview-root[data-ready=true][data-device=desktop]').waitFor();
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' desktop Quick Reply bar absent');
   await waitViewport('desktop');
   await checkObjects(frame,slug);
   await checkScrollbars();
   const desktop=await geom();
   assert.equal(desktop.vw,desktopWidth,slug+' desktop viewport');assert.equal(desktop.vh,desktopHeight,slug+' desktop height');assert.ok(desktop.desktop,slug+' desktop media query');
   const widthValue=await root.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--preview-chat-width')));
   assert.ok(Math.abs(desktop.chat.w-desktopWidth*widthValue/100)<5&&desktop.chat.x>0,slug+' centered desktop chat '+JSON.stringify(desktop));
   assert.ok(Math.abs(desktop.nav.w-desktop.chat.w)<3,slug+' desktop navigation');
   await frame.locator('[data-ir-tab=openai]').click();
   const left=await frame.locator('#left-nav-panel.openDrawer').evaluate(x=>{const r=x.getBoundingClientRect();return {x:r.x,w:r.width}});
   assert.ok(Math.abs(left.x)<2&&left.w<900,slug+' left panel '+JSON.stringify(left));
   await frame.locator('[data-ir-tab=characters]').click();
   const right=await frame.locator('#right-nav-panel.openDrawer').evaluate(x=>{const r=x.getBoundingClientRect();return {x:r.x,w:r.width,right:r.right}});
   assert.ok(right.x>500&&Math.abs(right.right-desktopWidth)<2,slug+' right panel '+JSON.stringify(right));
   await frame.locator('[data-ir-tab=user]').click();
   const columns=await frame.locator('#UI-Theme-Block').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length);assert.equal(columns,2,slug+' desktop settings columns');
   await frame.locator('#chat_width_slider').evaluate(x=>{x.value='65';x.dispatchEvent(new Event('input',{bubbles:true}));});
   assert.ok(Math.abs((await geom()).chat.w-desktopWidth*.65)<5,slug+' chat width slider');
   await page.locator('[data-ir-close],[data-decor-close]').click();
   assert.equal(await frame.locator('.drawer-content.openDrawer').count(),0);
   const fitted=await page.locator('.ir-viewport').evaluate(el=>{const f=el.querySelector('iframe'),r=f.getBoundingClientRect();return {viewport:el.clientWidth,w:r.width,h:r.height};});
   assert.ok(Math.abs(fitted.w-Math.min(fitted.viewport,desktopWidth))<2&&Math.abs(fitted.w/fitted.h-desktopWidth/desktopHeight)<.02,slug+' readable aspect-preserving desktop fit '+JSON.stringify(fitted));
   if(slug==='iriver-theme')assert.ok(await page.locator('.ir-layout').evaluate(el=>el.querySelector('.ir-workbench').getBoundingClientRect().top>=el.querySelector('.ir-picker').getBoundingClientRect().bottom-1),'desktop preview uses full workbench width');
   await page.locator('.ir-zoom-toggle').click();
   assert.equal(await page.locator('.ir-device').evaluate(x=>x.classList.contains('actual-size')),true);
   const actual=await page.locator('.ir-viewport').evaluate(x=>({scrollWidth:x.scrollWidth,clientWidth:x.clientWidth,left:x.scrollLeft,top:x.scrollTop,frameWidth:x.querySelector('iframe').getBoundingClientRect().width}));
   assert.ok(actual.scrollWidth>=desktopWidth&&Math.abs(actual.frameWidth-desktopWidth)<1&&Math.abs(actual.left-Math.max(0,(actual.scrollWidth-actual.clientWidth)/2))<2&&actual.top===0,slug+' centered actual-size preview '+JSON.stringify(actual));
   await page.locator('.ir-zoom-toggle').click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),slug+' page overflow');
   if(width===1440)await page.locator('.ir-device').screenshot({path:out+'/'+slug+'-desktop-viewport.png'});
   await page.locator('[data-ir-device=mobile],[data-decor-device=mobile]').click();
   await frame.locator('#preview-root[data-ready=true][data-device=mobile]').waitFor();
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' Quick Reply bar remains absent after switching back');
   await waitViewport('mobile');
   await checkObjects(frame,slug);
   const back=await geom();assert.ok(back.vw<=375&&!back.desktop&&Math.abs(back.chat.w-back.vw)<3,slug+' mobile restoration');
  }
 }
 // The wallpaper picker is part of the theme header, not a third spaced toolbar item.
 for(const lang of ['ko','en']){
  for(const width of [320,390,530,1440]){
   await page.setViewportSize({width,height:900});
   await visit(lang+'/vitrail-theme.html');
   const geometry=await page.locator('.vitrail-gallery').evaluate(g=>{
    const r=sel=>{const b=g.querySelector(sel).getBoundingClientRect();return {x:b.left,y:b.top,right:b.right,bottom:b.bottom,w:b.width,h:b.height};};
    return {head:r('.ir-selected'),title:r('.vitrail-preview-title'),variant:r('.ir-selected .ir-toggle'),bar:r('.ir-toolbar'),device:r('.ir-toolbar .ir-toggle'),close:r('[data-decor-close]'),variantInToolbar:g.querySelectorAll('.ir-toolbar [data-decor-variant]').length};
   });
   const {head,title,variant,bar,device,close,variantInToolbar}=geometry;
   assert.equal(variantInToolbar,0,'Vitrail variant switch belongs in header');
   assert.ok(variant.x>=head.x-1&&variant.right<=head.right+1&&variant.bottom<=head.bottom+1,'Variant fits header '+JSON.stringify(geometry));
   assert.ok(title.right<=variant.x+1||title.bottom<=variant.y+1,'Title and variant controls do not overlap');
   assert.ok(head.bottom<=bar.y+1&&Math.abs(device.y-close.y)<=3&&Math.abs(device.x-bar.x)<=2&&Math.abs(close.right-bar.right)<=2,'Device controls left, chat action right '+JSON.stringify(geometry));
  }
 }
 console.log('THEME DEVICE PASS: all three themes, 1100px desktop viewport on wide and phone-width guides, centered chat, side panels, settings columns, width control, zoom and mobile restoration');
 }finally{await page.setViewportSize(initial);}
};
