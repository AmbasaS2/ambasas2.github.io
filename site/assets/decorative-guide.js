(()=>{
 'use strict';
 const gallery=document.querySelector('.decorative-gallery');
 if(!gallery)return;
 const frame=gallery.querySelector('iframe'),viewport=window.mountThemePreviewViewport(gallery.querySelector('.ir-device'),frame,gallery);
 const all=sel=>[...gallery.querySelectorAll(sel)],editions=all('[data-decor-edition]'),effects=all('[data-decor-variant]'),buttons=[...editions,...effects];
 const download=gallery.querySelector('[data-decor-download]'),label=gallery.querySelector('[data-decor-download-label]'),error=gallery.querySelector('[data-decor-error]');
 let edition=editions[0],effect=effects[0],busy=false;
 function enable(){if(!busy)buttons.forEach(b=>b.disabled=false)}
 frame.addEventListener('load',enable);
 if(typeof frame.contentWindow.themePreviewSetVariant==='function')enable();
 gallery.addEventListener('click',async ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.decorDevice){
   viewport.setDevice(b.dataset.decorDevice);
   all('[data-decor-device]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }else if(b.hasAttribute('data-decor-close'))frame.contentWindow.iriverCloseTab?.();
  else if(buttons.includes(b)&&!busy&&(b.getAttribute('aria-pressed')!=='true'||!error.hidden)){
   const next=editions.includes(b)?b:edition,glass=effects.includes(b)?b:effect;
   const key=(next?.dataset.decorEdition||gallery.dataset.family)+(glass?'-'+glass.dataset.decorVariant:'');
   busy=true;buttons.forEach(x=>x.disabled=true);error.hidden=true;
   gallery.setAttribute('aria-busy','true');
   try{
    await frame.contentWindow.themePreviewSetVariant(key);
    edition=next;effect=glass;
    const href=new URL(download.href);
    href.pathname=href.pathname.slice(0,href.pathname.lastIndexOf('/')+1)+key+'.json';
    download.href=href.href;download.download=key+'.json';
    document.documentElement.dataset.guideArt=key;
    label.textContent=effect?effect.textContent:edition.textContent;
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===edition||x===effect)));
   }catch(err){
    error.textContent=document.documentElement.lang==='ko'?'미리보기를 불러오지 못했습니다. 다시 선택해 주세요.':'Could not load the preview. Please select the theme again.';
    error.hidden=false;
   }finally{busy=false;gallery.removeAttribute('aria-busy');enable()}
  }
 });
})();
