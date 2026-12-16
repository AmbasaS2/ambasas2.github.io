(()=>{
 'use strict';
 const gallery=document.querySelector('.decorative-gallery');
 if(!gallery)return;
 const frame=gallery.querySelector('iframe'),viewport=window.mountThemePreviewViewport(gallery.querySelector('.ir-device'),frame,gallery);
 const all=sel=>[...gallery.querySelectorAll(sel)],editions=all('[data-decor-edition]'),effects=all('[data-decor-variant]'),buttons=[...editions,...effects];
 const download=gallery.querySelector('[data-decor-download]'),label=gallery.querySelector('[data-decor-download-label]'),error=gallery.querySelector('[data-decor-error]');
 const root=document.documentElement,modes=all('[data-decor-mode]'),language=document.querySelector('a.lang[hreflang]');
 buttons.push(...modes);
 let mode=modes.find(x=>x.dataset.decorMode===root.dataset.theme);
 let edition=editions.find(x=>x.dataset.decorEdition===root.dataset.guideArt)||editions[0];
 let effect=effects.find(x=>root.dataset.guideArt.endsWith(x.dataset.decorVariant)),busy=false;
 function keyFor(m,e,v){
  const dark=m.dataset.decorMode==='dark';
  return v?(dark?'Vitrail-Dark-':'Vitrail-')+v.dataset.decorVariant:dark?'Nacre':e.dataset.decorEdition;
 }
 function sync(changed,save=false){
  const key=keyFor(mode,edition,effect),light=mode.dataset.decorMode==='light';
  root.dataset.theme=mode.dataset.decorMode;
  root.dataset.guideArt=key;
  root.dispatchEvent(new CustomEvent("guide-mode-change",{detail:{save}}));
  if(edition)edition.parentElement.hidden=!light;
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===mode||x===edition||x===effect)));
  download.href=document.querySelector('.decor-files a[download="'+key+'.json"]').href;
  download.download=key+'.json';
  label.textContent=[mode.textContent,effect?.textContent||(light&&edition?.textContent)].filter(Boolean).join(' · ');
  frame.title=gallery.dataset.family+' · '+label.textContent;
  const url=new URL(location.href);
  if(changed){
   url.searchParams.set('mode',mode.dataset.decorMode);
   if(edition){
    if(key==='Nacre-Silver')url.searchParams.set('finish','silver');else url.searchParams.delete('finish');
   }else if(effect.dataset.decorVariant==='Clear')url.searchParams.set('effect','clear');else url.searchParams.delete('effect');
   history.replaceState(history.state,'',url);
  }
  if(language)language.search=url.search;
 }
 const toggle=document.querySelector('#theme');
 toggle.disabled=true;
 function enable(){if(!busy&&typeof frame.contentWindow.themePreviewSetVariant==='function'){toggle.disabled=false;buttons.forEach(b=>b.disabled=false)}}
 frame.addEventListener('load',enable);
 sync(false);
 const initial=new URL(frame.dataset.src,location.href);
 initial.searchParams.set('theme',root.dataset.guideArt);
 frame.src=initial.href;
 gallery.addEventListener('click',ev=>select(ev.target.closest('button'),false));
 root.addEventListener('guide-mode-request',ev=>select(modes.find(b=>b.dataset.decorMode===ev.detail),true));
 async function select(b,siteToggle){
  if(!b)return;
  if(b.dataset.decorDevice){
   viewport.setDevice(b.dataset.decorDevice);
   all('[data-decor-device]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }else if(b.hasAttribute('data-decor-close'))frame.contentWindow.iriverCloseTab?.();
  else if(buttons.includes(b)&&!busy&&(b.getAttribute('aria-pressed')!=='true'||!error.hidden)){
   const next=editions.includes(b)?b:edition,glass=effects.includes(b)?b:effect;
   const target=modes.includes(b)?b:mode,key=keyFor(target,next,glass);
   busy=true;toggle.disabled=true;buttons.forEach(x=>x.disabled=true);error.hidden=true;
   gallery.setAttribute('aria-busy','true');
   try{
    await frame.contentWindow.themePreviewSetVariant(key);
    mode=target;edition=next;effect=glass;
    sync(true,siteToggle);
   }catch(err){
    error.textContent=document.documentElement.lang==='ko'?'미리보기를 불러오지 못했습니다. 다시 선택해 주세요.':'Could not load the preview. Please select the theme again.';
    error.hidden=false;
   }finally{busy=false;gallery.removeAttribute('aria-busy');enable()}
  }
 }
})();
