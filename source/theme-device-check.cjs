const assert=require('node:assert/strict');
module.exports=async({page,visit,out})=>{
 const initial=page.viewportSize();
 try{
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  for(const slug of ['iriver-theme','nacre-theme','vitrail-theme']){
   await visit('ko/'+slug+'.html');
   const frame=page.frameLocator('#iriver-native-frame'),root=frame.locator('#preview-root');
   await frame.locator('#preview-root[data-ready=true][data-device=mobile]').waitFor();
   const geom=()=>root.evaluate(el=>{const rect=id=>{const r=el.querySelector(id).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}};return {vw:innerWidth,vh:innerHeight,desktop:matchMedia('(min-width:1001px)').matches,chat:rect('#sheld'),nav:rect('#top-settings-holder')}});
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' mobile Quick Reply bar absent');
   const mobile=await geom();assert.ok(mobile.vw<=375&&!mobile.desktop,slug+' mobile viewport '+JSON.stringify(mobile));
   assert.ok(Math.abs(mobile.chat.w-mobile.vw)<3,slug+' mobile chat width');
   await page.locator('[data-ir-device=desktop],[data-decor-device=desktop]').click();
   await frame.locator('#preview-root[data-ready=true][data-device=desktop]').waitFor();
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' desktop Quick Reply bar absent');
   const desktop=await geom();
   assert.equal(desktop.vw,1440,slug+' desktop viewport');assert.equal(desktop.vh,900,slug+' desktop height');assert.ok(desktop.desktop,slug+' desktop media query');
   const widthValue=await root.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--preview-chat-width')));
   assert.ok(Math.abs(desktop.chat.w-1440*widthValue/100)<5&&desktop.chat.x>0,slug+' centered desktop chat '+JSON.stringify(desktop));
   assert.ok(Math.abs(desktop.nav.w-desktop.chat.w)<3,slug+' desktop navigation');
   await frame.locator('[data-ir-tab=openai]').click();
   const left=await frame.locator('#left-nav-panel.openDrawer').evaluate(x=>{const r=x.getBoundingClientRect();return {x:r.x,w:r.width}});
   assert.ok(Math.abs(left.x)<2&&left.w<900,slug+' left panel '+JSON.stringify(left));
   await frame.locator('[data-ir-tab=characters]').click();
   const right=await frame.locator('#right-nav-panel.openDrawer').evaluate(x=>{const r=x.getBoundingClientRect();return {x:r.x,w:r.width,right:r.right}});
   assert.ok(right.x>500&&Math.abs(right.right-1440)<2,slug+' right panel '+JSON.stringify(right));
   await frame.locator('[data-ir-tab=user]').click();
   const columns=await frame.locator('#UI-Theme-Block').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length);assert.equal(columns,2,slug+' desktop settings columns');
   await frame.locator('#chat_width_slider').evaluate(x=>{x.value='65';x.dispatchEvent(new Event('input',{bubbles:true}));});
   assert.ok(Math.abs((await geom()).chat.w-1440*.65)<5,slug+' chat width slider');
   await page.locator('[data-ir-close],[data-decor-close]').click();
   assert.equal(await frame.locator('.drawer-content.openDrawer').count(),0);
   await page.locator('.ir-zoom-toggle').click();
   assert.equal(await page.locator('.ir-device').evaluate(x=>x.classList.contains('actual-size')),true);
   assert.ok(await page.locator('.ir-viewport').evaluate(x=>x.scrollWidth>=1440),'actual-size preview');
   await page.locator('.ir-zoom-toggle').click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2),slug+' page overflow');
   if(width===1440)await page.locator('.ir-device').screenshot({path:out+'/'+slug+'-desktop-viewport.png'});
   await page.locator('[data-ir-device=mobile],[data-decor-device=mobile]').click();
   await frame.locator('#preview-root[data-ready=true][data-device=mobile]').waitFor();
   assert.equal(await frame.locator('#qr--bar').count(),0,slug+' Quick Reply bar remains absent after switching back');
   const back=await geom();assert.ok(back.vw<=375&&!back.desktop&&Math.abs(back.chat.w-back.vw)<3,slug+' mobile restoration');
  }
 }
 console.log('THEME DEVICE PASS: all three themes, 1440px desktop viewport on wide and phone-width guides, centered chat, side panels, settings columns, width control, zoom and mobile restoration');
 }finally{await page.setViewportSize(initial);}
};
