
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
// The interactive guide uses local examples. Only create the dialog on demand.
function previewHelpButton(topic, showLabel = false, cls = '') {
 const label = document.body.dataset.lang === 'ko' ? '빠른 안내' : 'Quick guide';
 return '<button type="button" class="preview-help '+cls+'" aria-label="'+label+'" title="'+label+'" data-help-topic="'+topic+'" onclick="event.stopPropagation();openPreviewHelp(this)"><span aria-hidden="true">?</span>'+(showLabel?' '+label:'')+'</button>';
}
function openPreviewHelp(trigger) {
 const rows = {
  mb: ["기억 정비소","Memory Workshop","병합할 Scene을 직접 고르거나 자동 탐색으로 관련 후보를 찾으세요. 초안을 확인한 뒤 저장하세요. 되돌리기를 지원하는 작업은 저장 후에도 취소할 수 있습니다.","Choose Scenes yourself to draft a merge, or let automatic search suggest related Scenes. Review the draft before saving. Use Undo to reverse supported changes."],
  budget: ["예산 관리","Budget","권장 설정에서 현재 캐릭터의 추천값을 미리 보세요. 적용한 뒤 설정 저장을 눌러야 반영됩니다.","Preview recommended values for this character. Apply them, then save settings to keep them.","전체 예산은 모든 책이 함께 씁니다. 책별 한도는 그 책이 쓸 수 있는 최대량이라서 해당 분량을 예약하지는 않습니다.","All books share the total budget. A book limit caps its use without reserving tokens."],
  jev: ["Jev 기억 호출","Jev recall","연결 프로필을 고르고 현재 캐릭터에서 Jev를 켜세요. 전체 항목을 검토하면 키워드가 맞지 않는 기억도 후보가 됩니다.","Choose a connection profile and enable Jev for this character. Reviewing all entries also considers memories without a keyword match.","읽기 방식은 Jev가 검토할 분량을 정합니다. 부분 주입은 선택된 항목에서 RP에 보낼 문단을 고릅니다. 판단이 불확실하면 전문을 씁니다.","Reading mode controls how much Jev reviews. Partial injection selects passages for the RP request. Uncertain excerpts fall back to the full text."],
  report: ["검색 결과","Search results","응답을 생성한 뒤 후보와 Jev가 선택한 항목을 비교하세요. 점수가 높아도 남은 예산에 따라 제외될 수 있습니다.","After generating a reply, compare candidates with Jev’s selections. Even a high score may not fit the remaining budget.","최종 요청에 들어간 내용은 월드인포인포에서 확인하세요.","Use WorldInfo Info to check what reached the final request."],
  wi: ["주입된 로어 확인","Check injected lore","답변 생성 후 책 버튼을 누르고 목록의 항목을 여세요. 활성화 보고서에서 발동 이유를, 인사이트에서 최종 요청에 포함된 근거를 볼 수 있습니다.","After a reply, open the book and select an entry. The activation report explains what triggered it. Insights shows the evidence in the final request.","부분 주입 항목에서는 원문 전체와 실제 주입 내용을 바꿔 볼 수 있습니다. 확인 불가는 주입 여부를 판별할 근거가 부족하다는 뜻입니다.","For partial entries, switch between the full text and the injected passages. Unconfirmed means there was too little evidence to tell whether the entry was used.","독립 서재가 연결돼 있으면 열람창의 펼친 책 아이콘으로 같은 항목을 열 수 있습니다.","When the library is connected, the open-book icon in the reader takes you to the same entry."],
  fo: ["캐릭터와 채팅 찾기","Find characters and chats","채팅을 닫고 첫 화면에서 이름이나 태그로 캐릭터를 찾으세요. 초상화나 이름을 누르면 저장된 채팅을 고를 수 있습니다.","Close the current chat, then search by name or tag on the welcome screen. Select a portrait or name to choose a saved chat.","자주 쓰는 캐릭터는 고정하세요. 화면에 보이는 카드 수는 PC와 모바일에서 따로 조절할 수 있습니다.","Pin characters you use often. Adjust the number of visible cards separately for desktop and mobile."],
  kt: ["대화방 사용법","Using rooms","연결 프로필을 고르고 대화할 캐릭터의 방을 여세요. 같은 캐릭터와 다른 설정으로 대화하려면 새 방을 만드세요.","Choose a connection profile and open a room for your character. Create another room to try a different setup with the same character.","기존 방에 한 명을 초대할 때는 게스트 톡을, 여러 명이 함께 이야기할 때는 그룹 톡을 사용하세요. 대화는 메인 RP와 따로 이어집니다.","Use Guest Talk to invite someone into the current room, or Group Talk for a conversation with several characters. These chats stay separate from the main RP."],
  map: ["지도와 수첩","Map and notebook","연결 프로필을 고르고 확장 메뉴에서 지도를 여세요. 같은 장소에서 이야기가 이어지면 갱신하고, 배경이 달라졌다면 새 지도를 만드세요.","Choose a profile and open Map from Extensions. Refresh to continue at the same location, or create a new map when the setting changes.","새 지도를 만들어도 수첩은 남습니다. 지도에서 살펴본 정보 중 RP에 쓸 내용만 직접 적용하세요.","Creating a new map keeps your notebook. Apply only the discoveries you want to bring into the RP."],
  settings: ["채팅 번역","Chat translation","연결 프로필과 번역 언어를 고른 뒤 메시지의 번역 버튼으로 먼저 확인하세요. 매번 번역하고 싶을 때만 자동 번역을 켜세요.","Choose a profile and target language. Try the translation button on one message before enabling automatic translation.","원문을 다시 읽으려면 표시를 전환하세요. 번역 버튼을 길게 누르면 새로 번역하므로 AI 사용량이 추가될 수 있습니다.","Switch views to reread the original. Holding the translation button requests a fresh translation and may use additional AI credits."],
  notes: ["표현 노트","Phrase notebook","병기 번역에서 다시 보고 싶은 표현을 저장하세요. 노트에 보이지 않으면 언어와 학습 상태 필터를 확인하세요.","Save an expression from a bilingual translation. If you cannot find it in the notebook, check the language and study status filters.","아직 헷갈리는 표현을 골라 복습하고 학습 달력에서 기록을 확인하세요.","Review expressions you still find difficult and check your activity in the study calendar."],
 }[trigger.dataset.helpTopic];
 const ko = document.body.dataset.lang === 'ko';
 const dialog = document.createElement('dialog');
 dialog.className = 'preview-help-dialog';
 rows.forEach((text,i)=>{
  if (i%2 !== (ko?0:1)) return;
  const line=document.createElement(i<2?'strong':'p');
  line.textContent=text;
  dialog.append(line);
 });
 const close=document.createElement('button');
 close.textContent=ko?'닫기':'Close';
 close.onclick=()=>dialog.close();
 dialog.append(close);
 dialog.onclose=()=>dialog.remove();
 document.body.append(dialog);
 dialog.showModal();
}
