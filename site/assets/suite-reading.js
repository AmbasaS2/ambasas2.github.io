(()=>{
 'use strict';
 // Tabs keep existing iframe elements mounted, so a selected theme's
 // local state is not reset on each visit. Deep links still open any pane.
 for(const root of document.querySelectorAll('[data-suite-theme-compare]')){
  const buttons=[...root.querySelectorAll('[data-guide-theme]')],panes=[...root.querySelectorAll('[data-guide-theme-pane]')];
  function select(id,focus=false){
   if(!panes.some(x=>x.dataset.guideThemePane===id))return;
   for(const b of buttons){const active=b.dataset.guideTheme===id;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active&&focus)b.focus({preventScroll:true})}
   for(const p of panes)p.hidden=p.dataset.guideThemePane!==id;
  }
  function revealHash(){
   let id='';try{id=decodeURIComponent(location.hash.slice(1))}catch{}
   const p=document.getElementById(id)?.closest('[data-guide-theme-pane]');
   if(p&&root.contains(p)){select(p.dataset.guideThemePane);return true}
   return false;
  }
  root.addEventListener('click',e=>{const b=e.target.closest('[data-guide-theme]');if(b)select(b.dataset.guideTheme)});
  root.addEventListener('keydown',e=>{const b=e.target.closest('[data-guide-theme]');if(!b)return;const i=buttons.indexOf(b);let n;if(e.key==='ArrowRight')n=(i+1)%buttons.length;else if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=buttons.length-1;else return;e.preventDefault();select(buttons[n].dataset.guideTheme,true)});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;let id;try{id=decodeURIComponent(a.hash.slice(1))}catch{return}const pane=document.getElementById(id)?.closest('[data-guide-theme-pane]');if(pane&&root.contains(pane))select(pane.dataset.guideThemePane)});
  addEventListener('hashchange',revealHash);
  if(!revealHash())select(buttons[0].dataset.guideTheme);
 }
})();
