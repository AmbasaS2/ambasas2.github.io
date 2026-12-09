// Synchronous initialization prevents a dark flash in lazy-loaded preview frames.
// A same-origin parent is authoritative; switching theme never reloads the demo.
(()=>{
 const root=document.documentElement,media=matchMedia('(prefers-color-scheme: dark)');
 let owner=null;
 try{
  if(window.parent!==window)owner=window.parent.document.documentElement;
 }catch{}
 const valid=v=>v==='light'||v==='dark';
 function sync(){
  let mode=owner?.dataset.theme;
  if(!valid(mode)){
   try{mode=localStorage.getItem('ambasa-theme')}catch{}
  }
  if(!valid(mode))mode=media.matches?'dark':'light';
  root.dataset.theme=mode;
 }
 sync();
 const observer=owner?new MutationObserver(sync):null;
 observer?.observe(owner,{attributes:true,attributeFilter:['data-theme']});
 addEventListener('storage',e=>{if(e.key==='ambasa-theme'||e.key===null)sync()});
 media.addEventListener?.('change',sync);
 addEventListener('pagehide',()=>observer?.disconnect(),{once:true});
})();
