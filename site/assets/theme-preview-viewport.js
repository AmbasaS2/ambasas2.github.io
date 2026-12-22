/* Keep a real desktop iframe viewport, even in a narrow guide.
   Recalculate only on controls, iframe load and window resize. */
(()=>{'use strict';
 window.mountThemePreviewViewport=(root,frame,gallery)=>{
  const WIDTH=1100,HEIGHT=720,ko=document.documentElement.lang==='ko';
  let viewport=root.querySelector('.ir-viewport');
  if(!viewport){viewport=document.createElement('div');viewport.className='ir-viewport';root.append(viewport);}
  if(frame.parentElement!==viewport)viewport.append(frame);
  const zoom=document.createElement('button');zoom.type='button';zoom.className='ir-close-tab ir-zoom-toggle';zoom.hidden=true;
  (gallery.querySelector('.ir-toolbar-actions')||gallery.querySelector('.ir-toolbar')).append(zoom);
  let device='mobile',actual=false;
  const syncLabel=()=>{zoom.textContent=actual?(ko?'화면 맞춤':'Fit to width'):(ko?'원본 크기':'Actual size');zoom.setAttribute('aria-pressed',String(actual));zoom.hidden=device!=='desktop';};
  const fit=()=>{if(device!=='desktop')return;const width=viewport.clientWidth;if(width>0){const scale=actual?1:Math.min(1,width/WIDTH);root.style.setProperty('--ir-frame-scale',String(scale));root.style.setProperty('--ir-frame-height',Math.ceil(HEIGHT*scale)+'px');}};
  const centerActual=()=>{if(device==='desktop'&&actual){viewport.scrollLeft=Math.max(0,Math.round((viewport.scrollWidth-viewport.clientWidth)/2));viewport.scrollTop=0;}};
  const applyDevice=()=>{try{frame.contentWindow.themePreviewSetDevice?.(device);}catch{}};
  const setDevice=next=>{const valid=next==='desktop'?'desktop':'mobile';if(device!==valid){device=valid;actual=false;viewport.scrollTop=0;viewport.scrollLeft=0;}root.classList.toggle('mobile',device==='mobile');root.classList.toggle('desktop',device==='desktop');root.classList.toggle('actual-size',actual);syncLabel();fit();applyDevice();};
  zoom.addEventListener('click',()=>{if(device!=='desktop')return;actual=!actual;root.classList.toggle('actual-size',actual);viewport.scrollTop=0;viewport.scrollLeft=0;syncLabel();fit();centerActual();});
  frame.addEventListener('load',()=>{applyDevice();fit();});
  window.addEventListener('resize',fit,{passive:true});
  syncLabel();return {setDevice};
 };
})();