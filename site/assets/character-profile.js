(()=>{
 'use strict';
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const stacked=window.matchMedia('(min-width: 921px)');
 for(const gallery of document.querySelectorAll('[data-character-gallery]')){
  const track=gallery.querySelector('[data-gallery-track]'),slides=[...track.querySelectorAll('[data-gallery-slide]')];
  if(slides.length<2)continue;
  const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]'),live=gallery.querySelector('[data-gallery-live]');
  const strip=gallery.querySelector('[data-gallery-thumbnails]'),thumbs=[...gallery.querySelectorAll('[data-gallery-thumb]')];
  const last=slides.length-1,clamp=n=>Math.max(0,Math.min(last,n));
  let active=0,goal=null,drag=null,suppressClick=false,width=track.clientWidth,settle;
  const current=()=>clamp(Math.round(track.scrollLeft/Math.max(1,track.clientWidth)));
  function revealThumb(index){
   if(!strip||!thumbs[index])return;
   const frame=strip.getBoundingClientRect(),item=thumbs[index].getBoundingClientRect();
   if(item.left<frame.left+3)strip.scrollLeft+=item.left-frame.left-3;
   else if(item.right>frame.right-3)strip.scrollLeft+=item.right-frame.right+3;
  }
  function sync(index=current()){
   active=index;gallery.dataset.activeIndex=String(index);
   thumbs.forEach((thumb,i)=>{const pressed=String(i===index);if(thumb.getAttribute('aria-pressed')!==pressed)thumb.setAttribute('aria-pressed',pressed)});
   revealThumb(index);
   prev.disabled=index===0;next.disabled=index===last;
   const message=(index+1)+' / '+slides.length;if(live.textContent!==message)live.textContent=message;
  }
  function go(index,instant=false){
   if(stacked.matches)return;
   goal=clamp(index);
   if(instant||reduced.matches){track.scrollLeft=goal*track.clientWidth;sync(goal);goal=null;return}
   track.scrollTo({left:goal*track.clientWidth,behavior:'smooth'});
  }
  function moveBy(delta){go((goal??active)+delta)}
  track.addEventListener('scroll',()=>{
   if(stacked.matches)return;
   sync();clearTimeout(settle);
   settle=setTimeout(()=>{goal=null;sync()},140);
  },{passive:true});
  track.addEventListener('scrollend',()=>{if(stacked.matches)return;goal=null;sync()});
  prev.addEventListener('click',()=>moveBy(-1));next.addEventListener('click',()=>moveBy(1));
  thumbs.forEach((thumb,i)=>{
   thumb.addEventListener('click',()=>go(i));
   thumb.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)||event.altKey||event.ctrlKey||event.metaKey)return;
    event.preventDefault();
    const index=event.key==='Home'?0:event.key==='End'?last:clamp(i+(event.key==='ArrowLeft'?-1:1));
    go(index);thumbs[index].focus({preventScroll:true});revealThumb(index);
   });
  });
  track.addEventListener('keydown',event=>{
   if(stacked.matches||event.target!==track||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)||event.altKey||event.ctrlKey||event.metaKey)return;
   event.preventDefault();
   if(event.key==='Home')go(0);else if(event.key==='End')go(last);else moveBy(event.key==='ArrowLeft'?-1:1);
  });
  track.addEventListener('dragstart',event=>event.preventDefault());
  track.addEventListener('pointerdown',event=>{
   suppressClick=false;
   if(stacked.matches||event.pointerType!=='mouse'||event.button!==0||!event.target.closest('.image-link'))return;
   drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:track.scrollLeft,index:current(),started:false};
  });
  window.addEventListener('pointermove',event=>{
   if(!drag||event.pointerId!==drag.id)return;
   const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
   if(!drag.started){
    if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;
    drag.started=true;goal=null;track.classList.add('is-dragging');
    try{track.setPointerCapture(event.pointerId)}catch{}
   }
   event.preventDefault();track.scrollLeft=drag.left-dx;
  },{passive:false});
  function endDrag(event){
   if(!drag||event.pointerId!==drag.id)return;
   const previous=drag;drag=null;
   if(!previous.started)return;
   suppressClick=true;track.classList.remove('is-dragging');
   const dx=event.clientX-previous.x,threshold=Math.min(60,track.clientWidth*.18);
   const index=event.type==='pointercancel'?previous.index:Math.abs(dx)>=threshold?previous.index+(dx<0?1:-1):current();
   go(index);
  }
  window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
  track.addEventListener('click',event=>{
   if(suppressClick){suppressClick=false;event.preventDefault();event.stopImmediatePropagation()}
  },true);
  // Re-align an existing selection when the layout switches between desktop and mobile.
  new ResizeObserver(()=>{
   if(track.clientWidth===width)return;
   width=track.clientWidth;if(!stacked.matches)go(goal??active,true);
  }).observe(track);
  // Stacked desktop galleries are normal image links, never carousel drag targets.
  function applyLayout(){
   gallery.dataset.galleryLayout=stacked.matches?'stacked':'carousel';
   if(stacked.matches){
    clearTimeout(settle);goal=null;drag=null;suppressClick=false;
    track.classList.remove('is-dragging');track.removeAttribute('tabindex');track.scrollLeft=0;
   }else{
    track.tabIndex=0;go(active,true);
   }
  }
  stacked.addEventListener('change',applyLayout);
  sync();applyLayout();
 }
 for(const [selector,tabSelector,panelSelector] of [['[data-character-profile-tabs]','[data-profile-tab]','.character-profile-panel'],['[data-character-greetings]','[data-greeting-tab]','.character-greeting-panel']])for(const section of document.querySelectorAll(selector)){
  const tabs=[...section.querySelectorAll(tabSelector)],panels=[...section.querySelectorAll(panelSelector)];
  if(tabs.length<2)continue;
  const primary=section.matches('[data-character-profile-tabs]');
  let selected=-1;
  function choose(index,focus=false,activated=false){
   // Switching from deep inside a long panel should reveal the new panel's
   // beginning rather than leave the reader somewhere halfway down the page.
   const top=section.getBoundingClientRect().top+window.scrollY;
   const header=document.querySelector('.top')?.getBoundingClientRect().height||0;
   const reset=primary&&activated&&selected!==index&&section.getBoundingClientRect().top<header-2;
   tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1});
   panels.forEach((panel,i)=>{panel.hidden=i!==index});
   selected=index;
   if(primary&&activated&&index===0&&/^#character-sheet-section-\d+$/.test(location.hash))history.replaceState(history.state,'',location.pathname+location.search);
   if(reset)window.scrollTo({top:Math.max(0,top-header),behavior:'instant'});
   if(focus)tabs[index].focus({preventScroll:true});
  }
  tabs.forEach((tab,i)=>{
   tab.addEventListener('click',()=>choose(i,false,true));
   tab.addEventListener('keydown',event=>{
    const previous=event.key==='ArrowLeft'||(!primary&&event.key==='ArrowUp');
    const next=event.key==='ArrowRight'||(!primary&&event.key==='ArrowDown');
    if(!previous&&!next&&!['Home','End'].includes(event.key))return;
    event.preventDefault();
    choose(event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(next?1:-1)+tabs.length)%tabs.length,true,true);
   });
  });
  const linked=primary&&/^#character-sheet-section-\d+$/.test(location.hash)&&document.getElementById(location.hash.slice(1));
  choose(linked&&section.contains(linked)?1:0);
  if(linked&&section.contains(linked))requestAnimationFrame(()=>linked.scrollIntoView({block:'start',behavior:'instant'}));
  if(primary)window.addEventListener('hashchange',()=>{
   const node=/^#character-sheet-section-\d+$/.test(location.hash)&&document.getElementById(location.hash.slice(1));
   if(node&&section.contains(node)&&selected!==1){choose(1);node.scrollIntoView({block:'start',behavior:'instant'});}
  });
 }
})();

