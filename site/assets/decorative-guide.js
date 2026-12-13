(()=>{'use strict';
 const gallery=document.querySelector('.decorative-gallery');if(!gallery)return;
 const frame=gallery.querySelector('iframe'),root=gallery.querySelector('.ir-device'),viewport=window.mountThemePreviewViewport(root,frame,gallery);
 const variants=[...gallery.querySelectorAll('[data-decor-variant]')],download=gallery.querySelector('[data-decor-download]'),error=gallery.querySelector('[data-decor-error]'),ko=document.documentElement.lang==='ko';
 let busy=false;
 function enableVariants(){if(!busy)variants.forEach(b=>b.disabled=false);}
 if(variants.length){frame.addEventListener('load',enableVariants);if(typeof frame.contentWindow.themePreviewSetVariant==='function')enableVariants();}
 gallery.addEventListener('click',async ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.decorDevice){const d=b.dataset.decorDevice;viewport.setDevice(d);gallery.querySelectorAll('[data-decor-device]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}
  else if(b.hasAttribute('data-decor-close'))frame.contentWindow.iriverCloseTab?.();
  else if(b.dataset.decorVariant&&!busy&&b.getAttribute('aria-pressed')!=='true'){
   const variant=b.dataset.decorVariant;if(!['Blur','Clear'].includes(variant))return;
   busy=true;variants.forEach(x=>x.disabled=true);error.hidden=true;
   try{
    await frame.contentWindow.themePreviewSetVariant(variant);
    variants.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    gallery.querySelector('[data-decor-variant-label]').textContent=variant;
    gallery.querySelector('[data-decor-download-label]').textContent=variant;
    download.download='Vitrail-'+variant+'.json';
    const href=new URL(download.href);href.pathname=href.pathname.replace(/Vitrail-(Blur|Clear)\.json$/,'Vitrail-'+variant+'.json');download.href=href.href;
   }catch(err){error.textContent=ko?'미리보기를 불러오지 못했습니다. 다시 시도해 주세요.':'Unable to load the preview. Please try again.';error.hidden=false;console.error(err);}
   finally{busy=false;enableVariants();}
  }
 });
})();
