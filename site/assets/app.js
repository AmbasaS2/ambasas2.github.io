
(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],lang=document.body.dataset.lang,ko=lang==='ko';const t=(a,b)=>ko?a:b;try{localStorage.setItem('ambasa-lang',lang)}catch{};const theme=$('#theme'),root=document.documentElement;function updateTheme(){const dark=root.dataset.siteTheme==='dark',fixed=['nacre','vitrail'].includes(root.dataset.pageSkin);theme.textContent=fixed?(dark?t('사이트 라이트','Site light'):t('사이트 다크','Site dark')):(dark?t('라이트','Light'):t('다크','Dark'));let label=dark?t('유리 정원 라이트 모드로 전환','Switch to Vitrail light mode'):t('나비 자개 다크 모드로 전환','Switch to Nacre dark mode');if(fixed)label+=t(' (일반 페이지 설정, 이 테마 소개 화면은 고정)',' (general pages; this theme guide stays fixed)');theme.setAttribute('aria-label',label);theme.title=label;theme.dataset.nextTheme=dark?'light':'dark'}theme.addEventListener('click',()=>{const next=root.dataset.siteTheme==='dark'?'light':'dark';root.dataset.siteTheme=next;if(!['nacre','vitrail'].includes(root.dataset.pageSkin))root.dataset.theme=next;try{localStorage.setItem('ambasa-theme',next)}catch{};updateTheme()});updateTheme();
const menu=$('#menu'),sidebar=$('#sidebar');function closeMenu(){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{let open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});document.addEventListener('pointerdown',e=>{if(sidebar.classList.contains('open')&&!sidebar.contains(e.target)&&!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const toc=$('#toc-details');if(toc&&matchMedia('(max-width:1000px)').matches)toc.open=false;all('.toc nav a').forEach(a=>a.addEventListener('click',()=>{if(matchMedia('(max-width:1000px)').matches)toc.open=false}));if(toc&&'IntersectionObserver'in window){let links=all('.toc nav a'),byId=new Map(links.map(a=>[decodeURIComponent(a.hash.slice(1)),a]));let observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>a.classList.remove('current'));byId.get(entry.target.id)?.classList.add('current')}},{rootMargin:'-80px 0px -70% 0px'});for(let id of byId.keys()){let el=document.getElementById(id);if(el)observer.observe(el)}}
let timer;function toast(message){document.querySelector('.toast')?.remove();let el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=message;document.body.append(el);clearTimeout(timer);timer=setTimeout(()=>el.remove(),1900)}async function copy(value){try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(value);else{let box=document.createElement('textarea');box.value=value;box.style.position='fixed';box.style.opacity='0';document.body.append(box);box.select();if(!document.execCommand('copy'))throw Error();box.remove()}toast(t('복사했습니다.','Copied!'))}catch{toast(t('복사하지 못했습니다.','Copy failed.'))}}all('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.copy)));all('.code-wrap').forEach(w=>{let b=document.createElement('button');b.className='code-copy';b.textContent=t('복사','Copy');b.addEventListener('click',()=>copy(w.querySelector('pre').innerText));w.append(b)});
const search=$('#search-dialog'),input=$('#search-input'),results=$('#search-results');let index,pending;async function loadIndex(){if(index)return index;if(!pending)pending=fetch('search.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>index=x).catch(()=>{pending=null;return null});return pending}function createResult(item,q){let a=document.createElement('a');a.className='search-result';a.href=item.slug+'.html';let h=document.createElement('strong');h.textContent=item.icon+' '+item.title;let p=document.createElement('small');let heading=item.headings?.find(x=>q&&x.name.toLowerCase().includes(q));if(heading){a.href+='#'+encodeURIComponent(heading.id);p.textContent=heading.name}else{let raw=item.text||'',i=raw.toLowerCase().indexOf(q);p.textContent=q&&i>=0?((i>35?'…':'')+raw.slice(Math.max(0,i-35),i+115)+'…'):item.description}a.append(h,p);return a}let seq=0;async function showResults(){let n=++seq,q=input.value.trim().toLowerCase(),items=await loadIndex();if(n!==seq)return;results.replaceChildren();if(!items){results.textContent=t('검색 목록을 불러오지 못했습니다.','Search index could not be loaded.');return}let words=q.split(/\s+/).filter(Boolean);let matches=items.map(i=>{let name=(i.title+' '+i.description+' '+i.slug).toLowerCase(),body=i.text.toLowerCase();return {item:i,score:words.every(w=>name.includes(w)||body.includes(w))?words.reduce((s,w)=>s+(name.includes(w)?8:body.includes(w)?1:0),0):-1}}).filter(i=>i.score>=0).sort((a,b)=>b.score-a.score);if(!matches.length){results.textContent=t('검색 결과가 없습니다.','No matches.');return}for(let m of matches)results.append(createResult(m.item,q))}function openSearch(){if(!search.open)search.showModal();input.focus();showResults()}$('#search-open').addEventListener('click',openSearch);input.addEventListener('input',showResults);input.addEventListener('keydown',e=>{if(e.key==='Enter'){let a=results.querySelector('a');if(a){e.preventDefault();location.href=a.href}}});document.addEventListener('keydown',e=>{if((e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]'))||((e.ctrlKey||e.metaKey)&&e.key==='k')){e.preventDefault();openSearch()}});search.addEventListener('click',e=>{if(e.target===search)search.close()});
const zoom=$('#zoom-dialog'),zimg=$('#zoom-image'),scroll=$('#zoom-scroll'),fit=$('#zoom-fit');
let scale=1,activeSrc='',fitWidth=0,zoomReady=false;
function size(anchor=null){
  if(!zoom.open||!zoomReady||!zimg.naturalWidth||!scroll.clientWidth)return;
  const oldW=zimg.getBoundingClientRect().width||1,oldH=zimg.getBoundingClientRect().height||1;
  const ax=anchor?.x??scroll.clientWidth/2,ay=anchor?.y??scroll.clientHeight/2;
  const rx=(scroll.scrollLeft+ax-Math.max(0,(scroll.clientWidth-oldW)/2))/oldW,ry=(scroll.scrollTop+ay)/oldH;
  fitWidth=Math.min(scroll.clientWidth-2,zimg.naturalWidth);
  const newW=Math.max(1,Math.round(fitWidth*scale));
  zimg.style.setProperty('width',newW+'px','important');
  zimg.style.setProperty('max-width','none','important');
  zimg.classList.toggle('zoom-wide',newW>scroll.clientWidth);
  const newH=zimg.getBoundingClientRect().height;
  if(anchor!==false){scroll.scrollLeft=Math.max(0,rx*newW+Math.max(0,(scroll.clientWidth-newW)/2)-ax);scroll.scrollTop=Math.max(0,ry*newH-ay)}
  fit.textContent=Math.round(scale*100)+'%';
  $('#zoom-minus').disabled=scale<=1;$('#zoom-plus').disabled=scale>=8;
}
function setZoom(n,anchor=null){scale=Math.max(1,Math.min(8,n));size(anchor)}
function openImage(a){
  let image=a.querySelector('img');if(!image||typeof zoom.showModal!=='function')return false;
  zoomReady=false;scale=1;activeSrc=a.href||image.currentSrc||image.src;
  zimg.removeAttribute('style');zimg.classList.remove('zoom-wide');zimg.alt=image.alt;
  $('#zoom-caption').textContent=image.alt;
  if(!zoom.open)zoom.showModal();
  scroll.scrollTop=0;scroll.scrollLeft=0;fit.textContent='100%';zimg.src=activeSrc;
  if(zimg.complete&&zimg.naturalWidth){zoomReady=true;requestAnimationFrame(()=>size(false))}
  return true;
}
zimg.addEventListener('load',()=>{if(!zoom.open)return;zoomReady=true;requestAnimationFrame(()=>size(false))});
zimg.addEventListener('error',()=>{$('#zoom-caption').textContent=t('이미지를 불러오지 못했습니다.','Image could not load.')});
window.addEventListener('resize',()=>{if(zoom.open)size(false)});
all('.image-link').forEach(a=>{a.dataset.zoomLabel=t('크게 보기 ↗','View larger ↗');a.setAttribute('aria-label',t('이미지 크게 보기','View image larger'));a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(openImage(a))e.preventDefault()})});
$('#zoom-plus').addEventListener('click',()=>setZoom(scale+.5));
$('#zoom-minus').addEventListener('click',()=>setZoom(scale-.5));
fit.addEventListener('click',()=>{setZoom(1,false);scroll.scrollTo(0,0)});
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
zimg.addEventListener('dblclick',e=>{const b=scroll.getBoundingClientRect();setZoom(scale===1?2:1,{x:e.clientX-b.left,y:e.clientY-b.top})});
zoom.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')setZoom(scale+.5);if(e.key==='-')setZoom(scale-.5)});
scroll.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const b=scroll.getBoundingClientRect();setZoom(scale+(e.deltaY<0?.25:-.25),{x:e.clientX-b.left,y:e.clientY-b.top})},{passive:false});
let points=new Map(),startDistance=0,startScale=1,lastPoint=null;
scroll.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(e.pointerType==='mouse'&&scale===1)return;points.set(e.pointerId,[e.clientX,e.clientY]);try{scroll.setPointerCapture(e.pointerId)}catch{};if(points.size===2){let [a,b]=[...points.values()];startDistance=Math.hypot(a[0]-b[0],a[1]-b[1]);startScale=scale}else lastPoint=[e.clientX,e.clientY]});
scroll.addEventListener('pointermove',e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,[e.clientX,e.clientY]);if(points.size===2&&startDistance){let [a,b]=[...points.values()],rect=scroll.getBoundingClientRect();setZoom(startScale*Math.hypot(a[0]-b[0],a[1]-b[1])/startDistance,{x:(a[0]+b[0])/2-rect.left,y:(a[1]+b[1])/2-rect.top})}else if(points.size===1&&lastPoint){scroll.scrollLeft-=e.clientX-lastPoint[0];scroll.scrollTop-=e.clientY-lastPoint[1];lastPoint=[e.clientX,e.clientY]}});
for(let event of ['pointerup','pointercancel','lostpointercapture'])scroll.addEventListener(event,e=>{points.delete(e.pointerId);if(points.size<2)startDistance=0;lastPoint=points.size?[...points.values()][0]:null});
zoom.addEventListener('close',()=>{zoomReady=false;zimg.removeAttribute('src');points.clear();lastPoint=null;startDistance=0});
all('.demo').forEach(d=>{
  const tabs=[...d.querySelectorAll('.demo-tab')],panels=[...d.querySelectorAll('.demo-panel')];
  function choose(index){tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1});panels.forEach((p,i)=>p.hidden=i!==index)}
  tabs.forEach((b,i)=>{b.addEventListener('click',()=>choose(i));b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;choose(n);tabs[n].focus()})});if(tabs.length)choose(0);
  d.querySelectorAll('.demo-reveal').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))));
  const range=d.querySelector('input[type=range]');if(range){const value=d.querySelector('output'),bar=d.querySelector('.demo-bar span');const update=()=>{value.textContent=Number(range.value).toLocaleString(lang);bar.style.width=(Number(range.value)/Number(range.max)*100)+'%'};range.addEventListener('input',update);update()}
});
all('.filter').forEach(b=>b.addEventListener('click',()=>{all('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});all('.palette-card').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.palette!==b.dataset.filter)}));all('.filter').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(!a)return;let id=decodeURIComponent(a.hash.slice(1)),target=document.getElementById(id);if(target)for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true});
if(location.hash){let target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target){for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;requestAnimationFrame(()=>target.scrollIntoView())}}
})();
