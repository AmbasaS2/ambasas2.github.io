(()=>{
 'use strict';
 const root=document.documentElement,wrap=document.getElementById('guide-font-control');
 if(!wrap)return;
 const toggle=document.getElementById('guide-font-toggle'),panel=document.getElementById('guide-font-panel'),range=document.getElementById('guide-font-range'),value=document.getElementById('guide-font-value'),minus=document.getElementById('guide-font-minus'),plus=document.getElementById('guide-font-plus'),reset=document.getElementById('guide-font-reset');
 const key='ambasa-guide-font',normalize=raw=>{
  if(raw===null||raw===undefined||String(raw).trim()===''||!Number.isFinite(Number(raw)))return 100;
  return Math.min(150,Math.max(80,Math.round(Number(raw)/10)*10));
 };
 let current=100,prepared=false,width=window.innerWidth,raf=0;
 const readingRoots='.article-head,article.doc,.toc,.doc-end,.intro,.home-section,.ir-gallery';
 const preview='iframe,[data-kong-preview],[data-folio-preview],[data-map-preview],[data-phrase-preview],[data-memory-preview],[data-stlo-preview],[data-wii-preview],[data-sloth-library],[data-sloth-metrics],[data-flow-status],.sl-scenario,[data-showcase],[data-complete],[data-demo],[data-settings],.settings-preview,.demo,#iriver-preview,.ir-layout';
 const semantic='h1,h2,h3,h4,h5,h6,p,li,dt,dd,summary,figcaption,caption,th,td,blockquote,pre,legend';
 const directText=el=>Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent.trim());
 function measure(){
  // Temporarily restore the existing typography. Batch reads before writes,
  // so nested labels never inherit an already-scaled base.
  root.removeAttribute('data-guide-font-scale');
  const candidates=new Set();
  for(const area of document.querySelectorAll(readingRoots)){
   for(const el of area.querySelectorAll(semantic+',strong,b,em,small,span,a,code,div,label')){
    if(el.closest(preview)||el.closest('button,input,select,textarea,svg,[aria-hidden="true"]')||el.querySelector(preview))continue;
    if(el.matches(semantic)||directText(el))candidates.add(el);
   }
  }
  const measurements=[...candidates].map(el=>[el,parseFloat(getComputedStyle(el).fontSize)]);
  for(const [el,base] of measurements)if(Number.isFinite(base)&&base>0){
   el.setAttribute('data-guide-text','');el.style.setProperty('--guide-text-base',base+'px');
  }
  prepared=true;width=window.innerWidth;
 }
 function apply(raw,persist=true){
  current=normalize(raw);
  if(current!==100&&!prepared)measure();
  root.style.setProperty('--guide-text-scale',String(current/100));
  root.dataset.guideFontScale=String(current);
  range.value=String(current);value.textContent=current+'%';range.setAttribute('aria-valuetext',current+'%');
  minus.disabled=current<=80;plus.disabled=current>=150;
  if(persist)try{localStorage.setItem(key,String(current))}catch{}
 }
 function close(focus=false){
  panel.hidden=true;toggle.setAttribute('aria-expanded','false');if(focus)toggle.focus({preventScroll:true});
 }
 toggle.addEventListener('click',()=>{
  if(!panel.hidden){close();return}
  panel.hidden=false;toggle.setAttribute('aria-expanded','true');range.focus({preventScroll:true});
 });
 range.addEventListener('input',()=>apply(range.value));
 minus.addEventListener('click',()=>apply(current-10));
 plus.addEventListener('click',()=>apply(current+10));
 reset.addEventListener('click',()=>apply(100));
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!wrap.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close(true)}});
 window.addEventListener('resize',()=>{
  if(window.innerWidth===width)return;
  prepared=false;width=window.innerWidth;
  if(current!==100){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{measure();apply(current,false)})}
 });
 window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue,false)});
 let stored;try{stored=localStorage.getItem(key)}catch{}
 apply(stored,false);
})();
