
(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],lang=document.body.dataset.lang,ko=lang==='ko';const t=(a,b)=>ko?a:b;try{localStorage.setItem('ambasa-lang',lang)}catch{};const theme=$('#theme'),root=document.documentElement;const guided=['nacre','vitrail'].includes(root.dataset.pageSkin);
function updateTheme(){
 const dark=root.dataset.theme==='dark';
 theme.textContent=dark?t('사이트 라이트','Site light'):t('사이트 다크','Site dark');
 const family=root.dataset.pageSkin==='vitrail'?t('유리정원','Vitrail'):root.dataset.pageSkin==='iriver'?'iRiver':t('나비 자개','Nacre');
 const name=family+(dark&&root.dataset.pageSkin==='site'?t(' 백자개',' White Pearl'):'');
 theme.title=root.dataset.pageSkin==='site'?theme.textContent:theme.textContent+' · '+name;
 theme.setAttribute('aria-label',theme.title);
 theme.dataset.nextTheme=dark?'light':'dark';
}
function saveMode(){
 const characterScope=root.dataset.themeScope==='characters';
 if(!characterScope)root.dataset.siteTheme=root.dataset.theme;
 try{localStorage.setItem(characterScope?'ambasa-character-theme':'ambasa-theme',root.dataset.theme)}catch{}
 updateTheme();
}
theme.addEventListener('click',()=>{
 if(guided){
  root.dispatchEvent(new CustomEvent('guide-mode-request',{detail:theme.dataset.nextTheme}));
  return;
 }
 root.dataset.theme=theme.dataset.nextTheme;
 saveMode();
});
root.addEventListener('guide-mode-change',e=>{if(e.detail.save)saveMode();else updateTheme()});
updateTheme();
const menu=$('#menu'),sidebar=$('#sidebar');function closeMenu(){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{let open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});document.addEventListener('pointerdown',e=>{if(sidebar.classList.contains('open')&&!sidebar.contains(e.target)&&!menu.contains(e.target))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const toc=$('#toc-details');if(toc&&matchMedia('(max-width:1000px)').matches)toc.open=false;all('.toc nav a').forEach(a=>a.addEventListener('click',()=>{if(matchMedia('(max-width:1000px)').matches)toc.open=false}));if(toc&&'IntersectionObserver'in window){let links=all('.toc nav a'),byId=new Map(links.map(a=>[decodeURIComponent(a.hash.slice(1)),a]));let observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>a.classList.remove('current'));byId.get(entry.target.id)?.classList.add('current')}},{rootMargin:'-80px 0px -70% 0px'});for(let id of byId.keys()){let el=document.getElementById(id);if(el)observer.observe(el)}}
let timer;function toast(message){document.querySelector('.toast')?.remove();let el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=message;document.body.append(el);clearTimeout(timer);timer=setTimeout(()=>el.remove(),1900)}async function copy(value){try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(value);else{let box=document.createElement('textarea');box.value=value;box.style.position='fixed';box.style.opacity='0';document.body.append(box);box.select();if(!document.execCommand('copy'))throw Error();box.remove()}toast(t('복사했습니다.','Copied!'))}catch{toast(t('복사하지 못했습니다.','Copy failed.'))}}all('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.copy)));all('.code-wrap').forEach(w=>{let b=document.createElement('button');b.className='code-copy';b.textContent=t('복사','Copy');b.addEventListener('click',()=>copy(w.querySelector('pre').innerText));w.append(b)});
const search=$('#search-dialog'),input=$('#search-input'),results=$('#search-results');let index,pending;async function loadIndex(){if(index)return index;if(!pending)pending=fetch('search.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>index=x).catch(()=>{pending=null;return null});return pending}function createResult(item,q){let a=document.createElement('a');a.className='search-result';a.href=item.slug+'.html';let h=document.createElement('strong');h.textContent=item.title;let p=document.createElement('small');let heading=item.headings?.find(x=>q&&x.name.toLowerCase().includes(q));if(heading){a.href+='#'+encodeURIComponent(heading.id);p.textContent=heading.name}else{let raw=item.text||'',i=raw.toLowerCase().indexOf(q);p.textContent=q&&i>=0?((i>35?'…':'')+raw.slice(Math.max(0,i-35),i+115)+'…'):item.description}a.append(h,p);return a}let seq=0;async function showResults(){let n=++seq,q=input.value.trim().toLowerCase(),items=await loadIndex();if(n!==seq)return;results.replaceChildren();if(!items){results.textContent=t('검색 목록을 불러오지 못했습니다.','Search index could not be loaded.');return}let words=q.split(/\s+/).filter(Boolean);let matches=items.map(i=>{let name=(i.title+' '+i.description+' '+i.slug).toLowerCase(),body=i.text.toLowerCase();return {item:i,score:words.every(w=>name.includes(w)||body.includes(w))?words.reduce((s,w)=>s+(name.includes(w)?8:body.includes(w)?1:0),0):-1}}).filter(i=>i.score>=0).sort((a,b)=>b.score-a.score);if(!matches.length){results.textContent=t('검색 결과가 없습니다.','No matches.');return}for(let m of matches)results.append(createResult(m.item,q))}function openSearch(){if(!search.open)search.showModal();input.focus();showResults()}$('#search-open').addEventListener('click',openSearch);input.addEventListener('input',showResults);input.addEventListener('keydown',e=>{if(e.key==='Enter'){let a=results.querySelector('a');if(a){e.preventDefault();location.href=a.href}}});document.addEventListener('keydown',e=>{if((e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]'))||((e.ctrlKey||e.metaKey)&&e.key==='k')){e.preventDefault();openSearch()}});search.addEventListener('click',e=>{if(e.target===search)search.close()});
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
 const label = document.body.dataset.lang === 'ko' ? '사용 안내' : 'User guide';
 return '<button type="button" class="preview-help '+cls+'" aria-label="'+label+'" title="'+label+'" data-help-topic="'+topic+'" onclick="event.stopPropagation();openPreviewHelp(this)"><span aria-hidden="true" class="preview-help-icon"><svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.7 8.7a3.35 3.35 0 1 1 5.63 2.47l-.9.82a2.05 2.05 0 0 0-.68 1.53v.48h-1.9v-.48a3.95 3.95 0 0 1 1.3-2.93l.9-.82a1.45 1.45 0 1 0-2.45-1.07H8.7ZM12 16.1a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg></span>'+(showLabel?' '+label:'')+'</button>';
}
/* AMBASA_GUIDE_DATA_BEGIN */
const ambasaTutorialData = {
  "memory-books": {
    "title": [
      "게으름뱅이 메모리북 사용 안내",
      "Sloth Memory Books guide"
    ],
    "starts": {
      "ai": "start",
      "books": "start",
      "recall": "recall",
      "side": "auto",
      "auto": "auto",
      "workshop": "workshop",
      "mb": "workshop"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "처음 설정",
          "Setup"
        ],
        "heading": [
          "Nexus와 Memory, 두 권이면 시작할 수 있어요",
          "Start with Nexus and Memory"
        ],
        "lead": [
          "1:1 채팅에서는 For 게으름뱅이 모드를 사용하세요. 책이 없다면 첫 수집 결과를 저장할 때 만들 수 있습니다.",
          "Use For Sloth mode for one-to-one chats. If the books do not exist, create them when saving your first collection."
        ],
        "steps": [
          {
            "icon": "book",
            "label": [
              "Nexus",
              "Nexus"
            ],
            "body": [
              "핵심 사실, 관계, 현재 상태와 NPC 등 지금의 설정을 담습니다.",
              "Holds core facts, relationships, current continuity and NPC information."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "Memory",
              "Memory"
            ],
            "body": [
              "이미 끝난 사건을 Scene으로 남깁니다. 두 책을 서로 다른 로어북으로 지정하세요.",
              "Keeps completed events as Scenes. Assign two different lorebooks."
            ]
          },
          {
            "icon": "brain",
            "label": [
              "수집에 사용할 AI",
              "Collection AI"
            ],
            "body": [
              "수집 설정에서 연결 프로필이나 메모리북 AI 프로필을 지정합니다. RP 모델은 그대로 써도 됩니다.",
              "Choose a connection or Memory Books AI profile under collection settings. Your RP model can stay unchanged."
            ]
          },
          {
            "icon": "file-lines",
            "label": [
              "요약 프롬프트",
              "Summary prompt"
            ],
            "body": [
              "기본형부터 시작해 보세요. 프롬프트 관리에서 요약·사이드·압축·병합·분할을 고르고 ⛶로 작성 지침, 응답 형식, 전체 프롬프트를 확인하세요.",
              "Start with Default. In Prompt manager, choose Summary, Side, Compress, Merge or Split. Select ⛶ to inspect instructions, response format and the full prompt."
            ]
          }
        ]
      },
      {
        "key": "collect",
        "nav": [
          "기억 수집",
          "Collect"
        ],
        "heading": [
          "롤플하다가 끝난 사건을 기억으로 남기기",
          "Collect completed episodes during RP"
        ],
        "lead": [
          "입력창 옆 메모리북 아이콘에서 기억 수집을 실행하세요. 직접 수집할 때는 결과를 읽고 저장 여부를 결정합니다.",
          "Open the Memory Books icon near the input and collect. For manual collection, review the result before deciding to save."
        ],
        "steps": [
          {
            "icon": "list",
            "label": [
              "구간 수집",
              "Range collection"
            ],
            "body": [
              "필요한 메시지 범위를 지정해 오래된 구간이나 긴 채팅을 나누어 처리할 수 있습니다.",
              "Choose a message range to collect older sections or divide a long chat."
            ]
          },
          {
            "icon": "file-lines",
            "label": [
              "결과 확인",
              "Review"
            ],
            "body": [
              "전체 번역으로 Scene과 Nexus 변경안을 읽어 보세요. 고급 설정 → 기억 관리에서 미리보기 Google 번역 사용을 켜면 번역할 때 원문이 Google로 전송돼요. 번역 보정은 빠진 항목만 다시 시도해요. 저장은 원문으로 해요.",
              "Translate all previews Scenes and Nexus changes. With Google previews enabled under Advanced settings → Memory, translating sends the source text to Google. Correction retries missing items only. Only originals are saved."
            ]
          },
          {
            "icon": "floppy-disk",
            "label": [
              "저장과 Hide",
              "Save and Hide"
            ],
            "body": [
              "저장한 기억의 원문은 Hide 설정에 따라 숨겨집니다. 모델이 미완결로 판정한 메시지는 다음 수집 대상으로 남습니다.",
              "Saved sources follow the Hide setting. Messages marked unfinished by the model remain available for the next collection."
            ]
          },
          {
            "icon": "clock",
            "label": [
              "최근 메시지 남기기",
              "Keep recent messages"
            ],
            "body": [
              "고급 설정 → 기억 관리에서 수집 후에도 화면에 남길 최근 메시지 수를 지정합니다.",
              "Set how many recently collected messages stay visible under Advanced settings → Memory."
            ]
          }
        ]
      },
      {
        "key": "recall",
        "nav": [
          "기억 호출",
          "Recall"
        ],
        "heading": [
          "모든 기억을 파란불로 만들 필요는 없어요",
          "Not every memory needs to be always on"
        ],
        "lead": [
          "신규 설치 기본값은 Core, Current와 최근 Scene 3개는 상시, 이전 Scene, Anchor와 NPC는 키워드입니다. 기존 사용자 설정은 유지됩니다.",
          "New installations use Always on for Core, Current and the latest three Scenes; older Scenes, Anchors and NPCs use Keywords. Existing settings are preserved."
        ],
        "steps": [
          {
            "icon": "circle",
            "label": [
              "상시와 키워드",
              "Always on and Keywords"
            ],
            "body": [
              "상시는 매번 후보가 됩니다. 오래된 사건은 키워드나 다른 호출 방식으로 두어도 원문은 줄어들지 않습니다.",
              "Always-on entries are candidates every time. Older events can use keywords or another recall mode without shortening their saved text."
            ],
            "color": "#5995ed"
          },
          {
            "icon": "link",
            "label": [
              "벡터",
              "Vector"
            ],
            "body": [
              "벡터로 불러오려면 실리태번에서 벡터 저장소를 설정해야 합니다.",
              "Set up SillyTavern Vector Storage before using vector recall."
            ]
          },
          {
            "icon": "brain",
            "label": [
              "Jev를 함께 쓴다면",
              "Using Jev"
            ],
            "body": [
              "예산관리기의 전체 항목 검토를 사용하면 키워드가 맞지 않는 기억도 Jev 후보가 됩니다. 모든 기억을 상시로 바꿀 필요는 없습니다.",
              "STLO's all-entry review can consider memories without a keyword match. There is no need to make every memory always on."
            ]
          },
          {
            "icon": "ban",
            "label": [
              "주입 안 함",
              "No injection"
            ],
            "body": [
              "기억을 지우지 않고 보관할 때 사용합니다. 주입 방식 변경은 정비소에서 할 수 있습니다.",
              "Keep a record without normal injection. Change recall modes in the Memory Workshop."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "주입 방식 체험",
            "Try recall modes"
          ],
          "options": [
            {
              "label": [
                "상시",
                "Always on"
              ],
              "body": [
                "매번 호출 후보가 됩니다. 실제 주입은 예산과 다른 주입 조건도 적용됩니다.",
                "Considered every time. The final injection still follows budget and other injection conditions."
              ],
              "icon": "circle",
              "color": "#5995ed"
            },
            {
              "label": [
                "키워드",
                "Keywords"
              ],
              "body": [
                "등록된 키워드에 따라 실리태번이 발동시킵니다. 모드를 바꿔도 키워드가 자동 생성되지는 않습니다.",
                "SillyTavern triggers the entry using its existing keys. Changing modes does not create keys."
              ],
              "icon": "circle",
              "color": "#36a269"
            },
            {
              "label": [
                "벡터",
                "Vector"
              ],
              "body": [
                "실리태번의 벡터 저장소와 검색 설정이 필요합니다.",
                "Requires SillyTavern Vector Storage and its search settings."
              ],
              "icon": "link"
            },
            {
              "label": [
                "주입 안 함",
                "No injection"
              ],
              "body": [
                "기억 원문은 남고 일반 주입 대상에서는 제외됩니다.",
                "Keeps the original entry while excluding it from normal injection."
              ],
              "icon": "ban"
            }
          ]
        }
      },
      {
        "key": "workshop",
        "nav": [
          "기억 정비소",
          "Workshop"
        ],
        "heading": [
          "무엇을 정리하고 싶은지 먼저 고르세요",
          "Choose what you want to tidy up"
        ],
        "lead": [
          "정비소에서 변경안을 확인하고 원하는 결과만 저장하세요. 병합과 줄이기는 목적이 서로 다릅니다.",
          "Review drafts in the Workshop and save the changes you want. Merging and shortening serve different purposes."
        ],
        "steps": [
          {
            "icon": "code-merge",
            "label": [
              "병합",
              "Merge"
            ],
            "body": [
              "관련 Scene을 직접 선택하거나 자동 탐색으로 후보를 찾습니다. 겹치는 내용은 통합하고 고유한 사건은 남기는 기능입니다.",
              "Select related Scenes or find candidates automatically. Integrate overlap while retaining distinct events."
            ]
          },
          {
            "icon": "scissors",
            "label": [
              "분할",
              "Split"
            ],
            "body": [
              "독립적인 사건이 한 기억에 섞여 있다면 별도로 나눕니다.",
              "Separate genuinely independent events in one memory."
            ]
          },
          {
            "icon": "compress",
            "label": [
              "사건 줄이기",
              "Shorten"
            ],
            "body": [
              "75%는 군더더기 위주, 55%는 주요 전개 위주, 35%는 핵심 기억 위주로 줄이도록 요청합니다. 실제 분량은 모델에 따라 달라집니다.",
              "75% targets incidental detail, 55% focuses on major developments, and 35% focuses on core continuity. Actual length varies by model."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "기억 조작과 Nexus 분석",
              "Edit and Nexus review"
            ],
            "body": [
              "기억 조작으로 내용을 변경하거나 명시적으로 새 엔트리를 제안할 수 있습니다. Nexus 분석은 현재 설정의 중복이나 충돌을 정리합니다.",
              "Edit memories or explicitly propose new entries. Nexus review helps organize overlapping or conflicting current facts."
            ]
          },
          {
            "icon": "arrow-rotate-left",
            "label": [
              "되돌리기",
              "Undo"
            ],
            "body": [
              "지원되는 수집 및 정비 저장 작업은 되돌리기를 통해 복원할 수 있습니다.",
              "Undo supported collection and Workshop saves."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "Scene 정비 방식 비교",
            "Compare Scene tools"
          ],
          "options": [
            {
              "label": [
                "병합",
                "Merge"
              ],
              "body": [
                "같은 약속을 두 번 기록했다면 하나로 통합합니다. 서로 다른 사건까지 무조건 줄이는 기능은 아닙니다.",
                "Integrate two records of the same promise. Distinct events do not need to be shortened."
              ],
              "icon": "code-merge"
            },
            {
              "label": [
                "분할",
                "Split"
              ],
              "body": [
                "데이트 기록에 별개의 구조 사건이 섞였다면 독립된 기억으로 나눕니다.",
                "Separate an independent rescue incident from a date record."
              ],
              "icon": "scissors"
            },
            {
              "label": [
                "사건 줄이기",
                "Shorten"
              ],
              "body": [
                "긴 사건의 의미와 주요 결과를 남기면서 분량을 줄입니다.",
                "Shorten a long event while preserving its meaning and major outcomes."
              ],
              "icon": "compress"
            }
          ]
        }
      },
      {
        "key": "auto",
        "nav": [
          "자동 수집",
          "Automation"
        ],
        "heading": [
          "필요할 때만 자동 기능을 켜세요",
          "Enable automation only when useful"
        ],
        "lead": [
          "수동 수집만 사용해도 됩니다. 자동 수집과 사이드 프롬프트, NPC 관리는 별도로 조절할 수 있어요.",
          "Manual collection is enough to start. Automatic collection, Side Prompts and NPC management are separate options."
        ],
        "steps": [
          {
            "icon": "clock",
            "label": [
              "자동 기억 수집",
              "Automatic collection"
            ],
            "body": [
              "메시지 수나 토큰 기준의 수집 간격을 설정합니다. 현재 메시지부터 다시 계산하면 간격 기준이 새로 시작됩니다.",
              "Set a message or token interval. Recalculating from the current message restarts the interval."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "사이드 프롬프트",
              "Side Prompts"
            ],
            "body": [
              "일기, 명대사 등 별도 기록을 만들 때 사용합니다. 일반 자동 기억 수집이 사이드 프롬프트를 자동 후속 실행하는 것은 아닙니다.",
              "Use for separate records such as diaries or quotations. Normal automatic memory collection does not run Side Prompts afterward."
            ]
          },
          {
            "icon": "users",
            "label": [
              "NPC 관리",
              "NPC management"
            ],
            "body": [
              "별도의 NPC 책을 지정하거나 정비소에서 인물별 정리 제안을 확인합니다. NPC 책 없이도 기억 수집은 가능합니다.",
              "Assign an NPC book or review per-character proposals in the Workshop. Collection works without an NPC book."
            ]
          }
        ]
      },
      {
        "key": "links",
        "nav": [
          "연동과 복구",
          "Links and recovery"
        ],
        "heading": [
          "기억은 보존하고 필요한 연결만 사용하세요",
          "Preserve memories and choose useful connections"
        ],
        "lead": [
          "메모리북은 다른 확장 없이도 사용할 수 있습니다. 연동은 고급 설정에서 원하는 것만 켜세요.",
          "Memory Books works on its own. Enable only the integrations you want in Advanced settings."
        ],
        "steps": [
          {
            "icon": "scale-balanced",
            "label": [
              "예산관리기 연동",
              "STLO integration"
            ],
            "body": [
              "채팅 및 기억 관리의 권장 설정 자동 적용은 지정하지 않은 Nexus와 Memory 예산에 최초 한 번 적용됩니다. 수동 변경은 유지됩니다.",
              "Automatic recommended settings apply once to unconfigured Nexus and Memory budgets. Manual changes are preserved."
            ]
          },
          {
            "icon": "language",
            "label": [
              "로북매 번역 연동",
              "Lorebook Manager translation"
            ],
            "body": [
              "자동 번역 연동을 켜면 저장 후 로북매가 설정에 따라 번역해요. 원문과 언어가 일치하는 AI 미리보기는 재사용할 수 있어요. Google 미리보기는 전달하지 않아요.",
              "With automatic translation on, Lorebook Manager translates selected fields after saving. It can reuse matching AI previews. Google previews are never passed on."
            ]
          },
          {
            "icon": "code-branch",
            "label": [
              "채팅별 로어북과 분기",
              "Chat books and branches"
            ],
            "body": [
              "AU나 분기 채팅은 독립 책을 지정할 수 있습니다. 기존 기록을 옮기기 전에는 원본 책과 연결 상태를 확인하세요.",
              "Assign independent books to AUs and branches. Check the original books and links before moving records."
            ]
          },
          {
            "icon": "arrow-rotate-left",
            "label": [
              "복구",
              "Recovery"
            ],
            "body": [
              "정비소 또는 수집의 되돌리기 기능을 확인하세요. 저장되지 않은 제안은 원본을 변경하지 않습니다.",
              "Check Undo in the Workshop or collection. Unsaved proposals do not change the original."
            ]
          }
        ]
      }
    ]
  },
  "lorebook-ordering": {
    "title": [
      "로어북 예산 관리기 사용 안내",
      "Lorebook Budget Management guide"
    ],
    "starts": {
      "budget": "budget",
      "jev": "jev",
      "report": "report"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "시작하기",
          "Start"
        ],
        "heading": [
          "예산 관리만 써도 됩니다",
          "Start with budget management alone"
        ],
        "lead": [
          "입력창 왼쪽 확장 메뉴에서 로어북 예산 관리기를 여세요. Jev 연결은 선택 사항입니다.",
          "Open Lorebook Budget Management from Extensions beside the input. Jev is optional."
        ],
        "steps": [
          {
            "icon": "wand-magic-sparkles",
            "label": [
              "권장 설정",
              "Recommended settings"
            ],
            "body": [
              "예산 관리나 Jev 호출 탭의 우측 상단에서 값을 미리 보고 적용합니다. 설정 저장을 눌러야 실제로 반영됩니다.",
              "Preview and apply recommendations in Budget or Jev recall. Press Save Settings to commit them."
            ]
          },
          {
            "icon": "book",
            "label": [
              "메모리북을 쓴다면",
              "With Memory Books"
            ],
            "body": [
              "Nexus와 Memory가 모두 연결되어 있으면 컨텍스트 20%, 최대 22,000토큰, 두 책 각각 6,000토큰을 제안합니다.",
              "With both books linked, recommendations use 20% of context up to 22,000 tokens and 6,000 per book."
            ]
          },
          {
            "icon": "sliders",
            "label": [
              "메모리북을 안 쓴다면",
              "Without Memory Books"
            ],
            "body": [
              "전체는 10%, 최대 10,000토큰을 제안하고 개별 책 예산은 유지합니다. 적용 후 직접 조정할 수 있습니다.",
              "Recommendations use 10% up to 10,000 tokens and retain individual book limits. You can change them afterward."
            ]
          },
          {
            "icon": "floppy-disk",
            "label": [
              "저장",
              "Save"
            ],
            "body": [
              "권장값은 Jev 연결과 사용 여부, 보호 및 예산 무시 설정을 바꾸지 않습니다. 다른 책도 그대로입니다.",
              "Recommendations preserve Jev connection and enabled state, protection, budget exemptions and unrelated books."
            ]
          }
        ]
      },
      {
        "key": "budget",
        "nav": [
          "예산 관리",
          "Budget"
        ],
        "heading": [
          "전체 예산과 책별 최대량은 달라요",
          "Total budget and per-book caps are different"
        ],
        "lead": [
          "전체 로어북 예산은 컨텍스트 비율과 토큰 상한으로 계산합니다. 책별 제한은 예약량이 아니라 한 책의 최대 사용량입니다.",
          "The total World Info budget is calculated from context percentage and token cap. A per-book cap is a maximum, not a reservation."
        ],
        "steps": [
          {
            "icon": "scale-balanced",
            "label": [
              "우선 점수",
              "Priority score"
            ],
            "body": [
              "5가 가장 높고 1이 가장 낮습니다. 예산이 부족할 때 어떤 책을 먼저 처리할지 정합니다.",
              "5 is highest and 1 lowest. It determines which books are processed first when space is limited."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "책별 최대 주입량",
              "Per-book cap"
            ],
            "body": [
              "토큰이나 비율로 최대치를 설정할 수 있습니다. 개별 제한 없음과 예산 무시는 같은 뜻이 아닙니다.",
              "Set a token or percentage cap. No individual limit and Ignore budget are not the same."
            ]
          },
          {
            "icon": "circle",
            "label": [
              "상시 주입 항목",
              "Always-on entries"
            ],
            "body": [
              "각 책에서 상시 항목의 보호 및 예산 설정을 조절합니다. 일반 항목은 남은 예산을 사용합니다.",
              "Adjust protection and budget settings for always-on entries per book. Normal entries use available space."
            ],
            "color": "#5995ed"
          },
          {
            "icon": "floppy-disk",
            "label": [
              "설정 저장",
              "Save Settings"
            ],
            "body": [
              "책을 추가하고 값을 변경한 뒤 저장하세요. 저장하지 않고 닫으면 변경안이 적용되지 않습니다.",
              "Add books, edit values and save. Closing without saving leaves the draft unapplied."
            ]
          }
        ],
        "demo": {
          "type": "budget",
          "title": [
            "책별 예산 체험",
            "Try a book budget"
          ],
          "lead": [
            "상시 기억 2,000토큰이 먼저 들어간 예시입니다.",
            "Example with 2,000 tokens of always-on memories."
          ]
        }
      },
      {
        "key": "jev",
        "nav": [
          "Jev 연결",
          "Jev recall"
        ],
        "heading": [
          "현재 장면에 필요한 기억을 찾게 하기",
          "Find memories relevant to the current scene"
        ],
        "lead": [
          "현재 캐릭터의 Jev 스위치를 켜고 연결 방식과 전체 주입 예산을 정한 뒤 저장하세요. RP 모델은 바꿀 필요가 없습니다.",
          "Enable Jev for the current character, select a connection and total injection budget, then save. Keep your RP model."
        ],
        "steps": [
          {
            "icon": "plug",
            "label": [
              "연결 설정",
              "Connection"
            ],
            "body": [
              "기존 NanoGPT 또는 TypeSafe 프로필을 선택하거나 TypeSafe 직접 연결 키를 저장합니다. 구독 전용 연결은 별도 Custom 프로필을 사용합니다.",
              "Choose a NanoGPT or TypeSafe profile, or save a TypeSafe direct key. Subscription-only NanoGPT uses a dedicated Custom profile."
            ]
          },
          {
            "icon": "magnifying-glass",
            "label": [
              "검토 범위",
              "Review scope"
            ],
            "body": [
              "전체 항목은 키워드가 맞지 않는 기억도 살펴봅니다. 검색 후보 또는 자동 전환은 입력량을 조절합니다.",
              "All entries can find memories without matching keys. Search candidates or adaptive review can reduce input."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "읽기 방식",
              "Reading mode"
            ],
            "body": [
              "전문 읽기, 요약 읽기, 요약 선별 후 전문 검토는 Jev가 읽는 분량입니다. RP에 넣는 분량을 뜻하지 않습니다.",
              "Full, summary and summary-then-full control what Jev reads, not what the RP receives."
            ]
          },
          {
            "icon": "sliders",
            "label": [
              "판정 성향",
              "Tendency"
            ],
            "body": [
              "엄격, 신중, 균형(기본값), 관대 순으로 관련성 판정 성향을 바꿉니다. 처음에는 균형으로 시작하세요.",
              "Strict, Careful, Balanced (default) and Lenient change relevance judgment. Start with Balanced."
            ]
          },
          {
            "icon": "calculator",
            "label": [
              "Jev 전체 주입 예산",
              "Total Jev injection budget"
            ],
            "body": [
              "선택한 로어에 적용되는 주입 한도입니다. Jev의 입력 토큰 상한은 별도 개념입니다.",
              "Caps the selected lore sent to RP. It is not the input limit of the Jev request."
            ]
          }
        ]
      },
      {
        "key": "partial",
        "nav": [
          "부분 주입",
          "Partial injection"
        ],
        "heading": [
          "필요한 문단을 골라 전달하기",
          "Send only the passages needed"
        ],
        "lead": [
          "부분 주입을 켜면 Jev가 일반 후보 로어의 필요한 원문 문단을 선택할 수 있습니다. 전문이 필요하거나 판단이 불확실하면 전문을 유지합니다.",
          "With Partial injection enabled, Jev can choose needed original passages from ordinary lore candidates. Full context or uncertain judgment keeps the full entry."
        ],
        "steps": [
          {
            "icon": "scissors",
            "label": [
              "비연속 문단 선택",
              "Non-adjacent passages"
            ],
            "body": [
              "필요하다면 떨어져 있는 문단을 함께 가져옵니다. 원본 로어북의 내용은 바뀌지 않습니다.",
              "Select separated passages together when needed. The saved lorebook is unchanged."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "상시 및 기능성 로어",
              "Protected lore"
            ],
            "body": [
              "상시, 네이티브 발동과 Outlet 등 기존 보호 경로는 그대로 유지됩니다.",
              "Always-on, native activation, Outlets and protected paths retain their existing behavior."
            ]
          },
          {
            "icon": "calculator",
            "label": [
              "토큰과 비용",
              "Tokens and cost"
            ],
            "body": [
              "실제 RP 입력은 줄어들 수 있지만 기존 전문 기준 예산을 유지하며 Jev 입력량이 늘 수 있습니다. 총 비용 절감을 보장하지 않습니다.",
              "RP input may shrink, but full-entry budget accounting remains and Jev input may increase. Total savings are not guaranteed."
            ]
          },
          {
            "icon": "gift",
            "label": [
              "보너스",
              "Bonus"
            ],
            "body": [
              "현재 장면에 필수적이지 않아도 자연스럽게 떠올릴 만한 기억을 추가로 고려하는 별도 선택 기능입니다.",
              "An optional, separate feature that considers memories worth recalling even when not strictly necessary."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "부분 주입 예시",
            "Partial injection example"
          ],
          "options": [
            {
              "label": [
                "원문 전체",
                "Full entry"
              ],
              "body": [
                "1. 첫 만남\n2. 장미를 건넴\n3. 이유를 털어놓음\n4. 카페를 나섬\n5. 기차를 탐\n6. 다음 만남을 약속함",
                "1. First meeting\n2. Gives a rose\n3. Explains the reason\n4. Leaves the cafe\n5. Boards the train\n6. Promises to meet again"
              ],
              "icon": "book-open"
            },
            {
              "label": [
                "실제 주입 내용",
                "Injected passages"
              ],
              "body": [
                "2. 장미를 건넴\n3. 이유를 털어놓음\n6. 다음 만남을 약속함\n\n예시에서는 2, 3, 6번만 전달됩니다. 원문은 그대로 보존됩니다.",
                "2. Gives a rose\n3. Explains the reason\n6. Promises to meet again\n\nOnly these passages are sent in this example. The saved entry remains intact."
              ],
              "icon": "scissors"
            }
          ]
        }
      },
      {
        "key": "report",
        "nav": [
          "검색 결과",
          "Results"
        ],
        "heading": [
          "선택과 실제 주입을 구분하기",
          "Distinguish selection from final injection"
        ],
        "lead": [
          "답변 생성 후 검색 결과에서 후보, Jev 판정, 예산 결과를 읽어 보세요.",
          "After a reply, review candidates, Jev decisions and budget results."
        ],
        "steps": [
          {
            "icon": "list",
            "label": [
              "후보와 선택 점수",
              "Candidates and scores"
            ],
            "body": [
              "Jev가 고려하고 선택한 항목입니다. 점수가 높아도 책별 또는 전체 예산 등의 조건 때문에 빠질 수 있습니다.",
              "These entries were considered or selected. A high score may still fail a book or total budget."
            ]
          },
          {
            "icon": "calculator",
            "label": [
              "예산 결과",
              "Budget results"
            ],
            "body": [
              "책마다 사용량과 제외된 이유를 확인하고 필요한 경우 우선 점수나 한도를 조절하세요.",
              "Check per-book use and exclusions before adjusting priorities or caps."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "실제 주입 확인",
              "Confirm injection"
            ],
            "body": [
              "월드인포인포를 함께 사용하면 최종 요청에 포함된 로어와 발췌 내용을 확인할 수 있습니다.",
              "World Info Info can confirm lore and passages in the final request."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "조정할 때",
              "When to adjust"
            ],
            "body": [
              "필요한 기억을 놓친다면 검토 범위와 판정 성향을 먼저 확인하세요. 많이 들어간다면 예산과 보호 설정을 확인합니다.",
              "If memories are missing, inspect review scope and tendency first. If too much enters, inspect budgets and protection."
            ]
          }
        ]
      }
    ]
  },
  "worldinfo-info": {
    "title": [
      "월드인포인포 사용 안내",
      "World Info Info guide"
    ],
    "starts": {
      "wi": "list",
      "settings": "settings"
    },
    "pages": [
      {
        "key": "list",
        "nav": [
          "주입 목록",
          "Injection list"
        ],
        "heading": [
          "실제로 들어간 로어 확인하기",
          "Check what was actually injected"
        ],
        "lead": [
          "일반 RP 답변을 생성한 뒤 책 버튼을 누르세요. 숫자는 실제 주입을 확인한 로어 항목 수입니다.",
          "Generate a normal RP reply, then press the book. Its number counts entries with confirmed injection."
        ],
        "steps": [
          {
            "icon": "book-open",
            "label": [
              "로어 제목",
              "Entry title"
            ],
            "body": [
              "목록의 제목을 눌러 원문을 열람합니다. 책과 항목 순서를 확인할 수 있습니다.",
              "Select an entry to read it and inspect its book and order."
            ]
          },
          {
            "icon": "circle",
            "label": [
              "발동 방식 아이콘",
              "Activation icons"
            ],
            "body": [
              "파랑은 상시, 초록은 키워드 등 저장된 주입 방식입니다. Jev 호출은 수정 구슬 표시로 구분합니다.",
              "Blue means Always on, green Keywords, and other icons show stored recall modes. Jev has its own recall marker."
            ],
            "color": "#5995ed"
          },
          {
            "icon": "thumbtack",
            "label": [
              "Sticky와 토큰",
              "Sticky and tokens"
            ],
            "body": [
              "Sticky의 남은 유지 횟수와 계측된 로어 토큰 합계도 확인할 수 있습니다.",
              "Check remaining Sticky turns and measured lore token totals."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "확인 불가",
              "Unconfirmed"
            ],
            "body": [
              "주입을 증명할 근거가 부족하다는 뜻입니다. 선택됐다는 사실만으로 실제 주입을 인정하지 않습니다.",
              "There is insufficient evidence of injection. A selected entry alone is not proof of injection."
            ]
          }
        ]
      },
      {
        "key": "reader",
        "nav": [
          "로어 열람",
          "Reader"
        ],
        "heading": [
          "원문과 실제 주입 내용은 다를 수 있어요",
          "Original and injected content can differ"
        ],
        "lead": [
          "부분 주입이 증명된 엔트리에서만 원문 전체와 실제 주입 내용 전환 기능이 나타납니다.",
          "The full-text/injected-content switch appears only for entries with proven partial injection."
        ],
        "steps": [
          {
            "icon": "book-open",
            "label": [
              "원문 전체",
              "Full entry"
            ],
            "body": [
              "로어북에 저장된 원문을 그대로 확인합니다.",
              "Read the original saved entry."
            ]
          },
          {
            "icon": "scissors",
            "label": [
              "실제 주입 내용",
              "Injected content"
            ],
            "body": [
              "이번 요청에 포함된 발췌 본문을 읽습니다. 토큰 집계도 실제 주입 내용 기준입니다.",
              "Read the passages included in this request. Token counts use the injected content."
            ]
          },
          {
            "icon": "brain",
            "label": [
              "Jev 선택 점수",
              "Jev selection score"
            ],
            "body": [
              "열람창의 점수는 Jev의 선택 점수입니다. 부분 주입 여부는 별도로 표시됩니다.",
              "The reader shows the Jev selection score. Partial injection is indicated separately."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "독립 서재 바로가기",
              "Open in library"
            ],
            "body": [
              "로북매 연동이 가능할 때만 펼친 책 버튼이 나타납니다. 누르면 해당 엔트리를 독립 서재에서 엽니다.",
              "The open-book button appears only when Lorebook Manager integration is available. It opens that exact entry."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "부분 주입 예시",
            "Partial injection example"
          ],
          "options": [
            {
              "label": [
                "원문 전체",
                "Full entry"
              ],
              "body": [
                "1. 첫 만남\n2. 장미를 건넴\n3. 이유를 털어놓음\n4. 카페를 나섬\n5. 기차를 탐\n6. 다음 만남을 약속함",
                "1. First meeting\n2. Gives a rose\n3. Explains the reason\n4. Leaves the cafe\n5. Boards the train\n6. Promises to meet again"
              ],
              "icon": "book-open"
            },
            {
              "label": [
                "실제 주입 내용",
                "Injected passages"
              ],
              "body": [
                "2. 장미를 건넴\n3. 이유를 털어놓음\n6. 다음 만남을 약속함\n\n예시에서는 2, 3, 6번만 전달됩니다. 원문은 그대로 보존됩니다.",
                "2. Gives a rose\n3. Explains the reason\n6. Promises to meet again\n\nOnly these passages are sent in this example. The saved entry remains intact."
              ],
              "icon": "scissors"
            }
          ]
        }
      },
      {
        "key": "insights",
        "nav": [
          "인사이트",
          "Insights"
        ],
        "heading": [
          "왜 발동했는지, 실제로 들어갔는지",
          "Why it triggered and whether it entered"
        ],
        "lead": [
          "책 버튼을 우클릭하거나 길게 누르고 로어 인사이트를 여세요.",
          "Right-click or hold the book button and open Lore Insight."
        ],
        "steps": [
          {
            "icon": "list",
            "label": [
              "활성화 보고서",
              "Activation report"
            ],
            "body": [
              "키워드나 재귀 발동 등 확인 가능한 발동 경로를 살펴봅니다.",
              "Inspect available activation paths, including keywords and recursion."
            ]
          },
          {
            "icon": "chart-simple",
            "label": [
              "최종 요청과 토큰",
              "Final request and tokens"
            ],
            "body": [
              "어떤 로어가 주입되었는지, 어떤 책이 공간을 얼마나 사용했는지 확인합니다.",
              "Check confirmed entries and how much space each book used."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "근거가 없는 경우",
              "Missing evidence"
            ],
            "body": [
              "Outlet이나 확장 경로도 증거를 확인할 수 있을 때만 주입으로 표시됩니다.",
              "Outlets and extension paths count as injected only when evidence is available."
            ]
          }
        ]
      },
      {
        "key": "settings",
        "nav": [
          "설정과 연동",
          "Settings"
        ],
        "heading": [
          "읽기 편한 곳에 책 버튼 두기",
          "Put the book where it is easy to reach"
        ],
        "lead": [
          "책 버튼의 우클릭 또는 길게 누르기로 설정을 엽니다.",
          "Right-click or hold the book button to open settings."
        ],
        "steps": [
          {
            "icon": "gear",
            "label": [
              "챗탑바 표시",
              "Chat top bar"
            ],
            "body": [
              "챗탑바를 사용한다면 책 버튼을 상단에 표시하도록 선택할 수 있습니다.",
              "If you use the chat top bar, place the book button there."
            ]
          },
          {
            "icon": "language",
            "label": [
              "번역문 열람",
              "Read translations"
            ],
            "body": [
              "지원되는 번역 확장에 저장된 번역을 표시할 수 있습니다. 패널을 닫으면 번역 조회도 중단합니다.",
              "Read saved translations from supported extensions. Closing the panel stops translation lookup."
            ]
          },
          {
            "icon": "book",
            "label": [
              "독립 서재 연동",
              "Library integration"
            ],
            "body": [
              "로북매 독립 서재 연동을 켜면 목록에서 항목을 직접 서재로 열 수 있습니다. 열람창의 바로가기와는 다른 선택입니다.",
              "Enable the integration to open entries directly from the list. This is separate from the reader shortcut."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "주입 경로 확인",
              "Activation path"
            ],
            "body": [
              "서재에서 바로 열면 월드인포인포 자체 열람창의 주입 경로 정보는 볼 수 없습니다.",
              "Opening directly in the library bypasses the World Info Info reader's activation details."
            ]
          }
        ]
      }
    ]
  },
  "lore-manager": {
    "title": [
      "로어북 매니저 사용 안내",
      "Lorebook Manager guide"
    ],
    "starts": {
      "settings": "start",
      "shelf": "shelf"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "처음 설정",
          "Setup"
        ],
        "heading": [
          "서재만 쓸지, 편집도 함께 쓸지 고르세요",
          "Choose reading or integrated editing"
        ],
        "lead": [
          "독립 서재는 월드 인포 화면을 바꾸지 않고도 사용할 수 있습니다.",
          "Use the standalone library without replacing the World Info screen."
        ],
        "steps": [
          {
            "icon": "display",
            "label": [
              "화면 설정",
              "Display"
            ],
            "body": [
              "실리태번 기본 화면, 로어북 매니저 통합 화면, Foldy 연동 화면 중 필요한 것을 선택합니다.",
              "Choose the native SillyTavern, integrated manager or Foldy-compatible editor."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "독립 서재",
              "Standalone library"
            ],
            "body": [
              "확장 메뉴에서 로어북 매니저를 열고 읽을 책을 선택합니다.",
              "Open Lorebook Manager from Extensions and choose a book."
            ]
          },
          {
            "icon": "language",
            "label": [
              "번역 설정",
              "Translation"
            ],
            "body": [
              "번역 언어와 연결 프로필을 지정하고 한 항목부터 시험하세요. 번역은 원문과 별도로 저장됩니다.",
              "Set language and profile and try one entry. Translations are stored separately from originals."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "백업",
              "Backup"
            ],
            "body": [
              "이전 배포본에서 옮길 때는 설정과 번역 기록을 백업하고 구버전을 비활성화하세요.",
              "Back up settings and translations, then disable the previous release before switching."
            ]
          }
        ]
      },
      {
        "key": "shelf",
        "nav": [
          "독립 서재",
          "Library"
        ],
        "heading": [
          "원하는 방식으로 책을 읽기",
          "Read a book in the style you like"
        ],
        "lead": [
          "확장 메뉴에서 서재를 열고 책이나 제목을 누르세요. 서가에서는 여러 책을, 책 안에서는 해당 책만 검색합니다.",
          "Open the library, choose a book and select an entry. Search the shelf across books or search within the current book."
        ],
        "steps": [
          {
            "icon": "magnifying-glass",
            "label": [
              "검색과 필터",
              "Search and filters"
            ],
            "body": [
              "제목, 키워드, 원문과 저장된 번역을 검색합니다. 연결 책, 즐겨찾기와 정렬로 원하는 책을 찾으세요.",
              "Search titles, keys, source and saved translations. Use linked books, favorites and sorting."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "읽기 방식",
              "Reading styles"
            ],
            "body": [
              "카드파일은 설정, 메모리는 사건, 백과사전은 세계관, 인물록은 NPC 기록에 잘 어울립니다.",
              "Card files suit settings, Memory suits events, Encyclopedia suits lore, and People suits NPC records."
            ]
          },
          {
            "icon": "list",
            "label": [
              "메모리 보기",
              "Memory views"
            ],
            "body": [
              "타임라인, 연속 기록장, 페이지 넘김 중 읽기 편한 것을 선택합니다. 보기 방식과 정렬은 실제 주입 순서를 바꾸지 않습니다.",
              "Choose Timeline, Continuous journal or Page turn. Display and sorting do not change injection order."
            ]
          },
          {
            "icon": "gear",
            "label": [
              "서재 설정",
              "Library settings"
            ],
            "body": [
              "톱니바퀴에서 표시 방식과 로꾸 옵션을 설정할 수 있습니다.",
              "Use the gear menu for reading display and appearance options."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "보기 방식 예시",
            "Choose a reading style"
          ],
          "options": [
            {
              "label": [
                "카드파일",
                "Card file"
              ],
              "body": [
                "관계: 서로 신뢰한다.\n약속: 중요한 결정은 함께 한다.",
                "Relationship: mutual trust.\nPromise: make important decisions together."
              ],
              "icon": "list"
            },
            {
              "label": [
                "메모리",
                "Memory"
              ],
              "body": [
                "12월 14일\n두 사람이 장미를 건넨 날의 기억을 시간 흐름으로 읽습니다.",
                "December 14\nRead the day of the rose in narrative order."
              ],
              "icon": "book-open"
            },
            {
              "label": [
                "백과사전",
                "Encyclopedia"
              ],
              "body": [
                "장소: 파리의 카페\n영업 시간과 주변 인물 등 세계관 정보를 읽습니다.",
                "Place: a Paris café\nRead world information such as hours and nearby people."
              ],
              "icon": "book"
            },
            {
              "label": [
                "인물록",
                "People"
              ],
              "body": [
                "인물: 앨리스\n관계, 특징, 과거 사건을 인물별로 읽습니다.",
                "Person: Alice\nRead relationships, traits and past events by person."
              ],
              "icon": "users"
            }
          ]
        }
      },
      {
        "key": "recall",
        "nav": [
          "주입 방식",
          "Recall mode"
        ],
        "heading": [
          "서재에서 주입 방식만 바로 바꾸기",
          "Change injection mode directly in the library"
        ],
        "lead": [
          "엔트리 제목 옆의 기존 파랑, 초록 또는 사슬 아이콘을 누르면 네 가지 선택지가 열립니다.",
          "Select the blue, green or chain icon beside an entry to open the four choices."
        ],
        "steps": [
          {
            "icon": "circle",
            "label": [
              "현재 아이콘",
              "Current icon"
            ],
            "body": [
              "본문을 열지 않고도 주입 방식을 확인하고 변경할 수 있습니다. 선택하면 해당 엔트리의 주입 설정만 저장됩니다.",
              "Inspect or change the mode without opening the body. Selecting a mode saves only that entry's injection settings."
            ],
            "color": "#36a269"
          },
          {
            "icon": "link",
            "label": [
              "벡터 호출",
              "Vector recall"
            ],
            "body": [
              "벡터 모드는 실리태번 벡터 설정을 필요로 합니다. 키워드는 새로 생성하거나 지우지 않습니다.",
              "Vector mode requires SillyTavern vector settings. It does not create or remove keywords."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "원문 보호",
              "Source preservation"
            ],
            "body": [
              "본문, 번역, 키워드, 순서 등 다른 데이터는 변경하지 않습니다. 기본 편집기에서도 같은 주입 방식을 확인할 수 있습니다.",
              "The body, translation, keys and order stay unchanged. The native editor sees the same saved mode."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "주입 방식 체험",
            "Try recall modes"
          ],
          "options": [
            {
              "label": [
                "상시",
                "Always on"
              ],
              "body": [
                "매번 호출 후보가 됩니다. 실제 주입은 예산과 다른 주입 조건도 적용됩니다.",
                "Considered every time. The final injection still follows budget and other injection conditions."
              ],
              "icon": "circle",
              "color": "#5995ed"
            },
            {
              "label": [
                "키워드",
                "Keywords"
              ],
              "body": [
                "등록된 키워드에 따라 실리태번이 발동시킵니다. 모드를 바꿔도 키워드가 자동 생성되지는 않습니다.",
                "SillyTavern triggers the entry using its existing keys. Changing modes does not create keys."
              ],
              "icon": "circle",
              "color": "#36a269"
            },
            {
              "label": [
                "벡터",
                "Vector"
              ],
              "body": [
                "실리태번의 벡터 저장소와 검색 설정이 필요합니다.",
                "Requires SillyTavern Vector Storage and its search settings."
              ],
              "icon": "link"
            },
            {
              "label": [
                "주입 안 함",
                "No injection"
              ],
              "body": [
                "기억 원문은 남고 일반 주입 대상에서는 제외됩니다.",
                "Keeps the original entry while excluding it from normal injection."
              ],
              "icon": "ban"
            }
          ]
        }
      },
      {
        "key": "translate",
        "nav": [
          "번역과 편집",
          "Translation"
        ],
        "heading": [
          "원문과 읽기용 번역을 따로 관리하기",
          "Manage sources and translations separately"
        ],
        "lead": [
          "번역 설정에서 언어와 연결을 선택하고 필요한 항목부터 번역하세요.",
          "Choose languages and a connection, then translate the entries you need."
        ],
        "steps": [
          {
            "icon": "language",
            "label": [
              "항목 번역",
              "Translate an entry"
            ],
            "body": [
              "번역 옵션에서 본문, 제목, 호출 키워드를 선택하세요. 메모리북 자동 번역 연동을 켜면 저장할 때 선택한 항목 중 번역이 빠진 것만 요청해요.",
              "Choose body, title or trigger keywords in Translation options. When Memory Books auto-translation is linked, saving requests only missing translations for the fields you selected."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "번역문 편집",
              "Edit translation"
            ],
            "body": [
              "읽기 좋은 표현만 바꿀 때 번역문을 수정합니다. 저장된 원문은 유지됩니다.",
              "Edit the translation when you only want to improve reading. The saved source remains."
            ]
          },
          {
            "icon": "file-lines",
            "label": [
              "원문 편집",
              "Edit source"
            ],
            "body": [
              "RP에 쓰이는 내용을 변경하려면 원문을 수정합니다. 변경한 내용을 확인한 뒤 저장하세요.",
              "Edit the source to change what RP can use. Review it before saving."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "AI 사용",
              "AI use"
            ],
            "body": [
              "번역이나 AI 수정 요청은 선택한 연결을 사용합니다. 저장된 번역 열람 자체는 새 번역 요청이 아닙니다.",
              "Translation or AI revision uses the selected connection. Reading a saved translation does not request another translation."
            ]
          }
        ]
      },
      {
        "key": "manage",
        "nav": [
          "관리와 백업",
          "Manage and backup"
        ],
        "heading": [
          "여러 항목을 관리할 때만 편집 기능 사용",
          "Use editing tools when managing several entries"
        ],
        "lead": [
          "독립 서재에서 읽는 것만으로도 충분합니다. 일괄 편집은 바꿀 엔트리를 확인한 뒤 사용하세요.",
          "Reading in the standalone library is enough for many users. Review the target entries before bulk editing."
        ],
        "steps": [
          {
            "icon": "sliders",
            "label": [
              "일괄 편집",
              "Bulk editing"
            ],
            "body": [
              "선택한 항목의 주입 조건이나 설정을 한꺼번에 조절할 수 있습니다.",
              "Adjust the injection conditions or settings of selected entries together."
            ]
          },
          {
            "icon": "calculator",
            "label": [
              "토큰 통계",
              "Token statistics"
            ],
            "body": [
              "로어북별 분량을 파악할 때 토큰 통계를 확인합니다.",
              "Inspect token statistics to understand book sizes."
            ]
          },
          {
            "icon": "floppy-disk",
            "label": [
              "백업과 내보내기",
              "Back up and export"
            ],
            "body": [
              "로어북 원본 JSON ZIP과 번역 기록은 별개입니다. 필요할 때 두 자료를 각각 백업하세요.",
              "Original lorebook JSON ZIPs and translation records are separate. Back up both as needed."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "데이터 정리",
              "Data cleanup"
            ],
            "body": [
              "삭제나 초기화 전 범위와 대상 파일을 확인하세요. 읽기 화면을 바꾸는 것과 데이터 삭제는 다릅니다.",
              "Check the scope and files before cleanup or reset. Changing a reading view is not deleting data."
            ]
          }
        ]
      }
    ]
  },
  "phrase-desk": {
    "title": [
      "Phrase Desk 사용 안내",
      "Phrase Desk guide"
    ],
    "starts": {
      "settings": "start",
      "notes": "notes"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "번역 시작",
          "Start"
        ],
        "heading": [
          "번역만 쓸지, 공부도 할지 고르세요",
          "Translate only or study as well"
        ],
        "lead": [
          "확장 설정의 번역 설정에서 연결, 학습 언어, 번역 언어를 지정합니다. 한 메시지부터 시험해 보세요.",
          "Set the connection, study language and translation language. Try one message first."
        ],
        "steps": [
          {
            "icon": "globe",
            "label": [
              "번역 엔진",
              "Translation engine"
            ],
            "body": [
              "구글 간편 번역은 모델 API 없이 빠르게 읽을 때, 연결 프로필은 캐릭터의 말투와 프롬프트를 반영하고 싶을 때 사용합니다.",
              "Quick Google Translation does not use the model API. Choose a connection profile for voice and prompt-aware translation."
            ]
          },
          {
            "icon": "language",
            "label": [
              "학습 언어와 번역 언어",
              "Study and target languages"
            ],
            "body": [
              "학습 언어는 입력 번역, 교정과 표현 연습에 사용합니다. 번역 언어는 읽는 번역문과 해설에 사용합니다.",
              "Study language controls input, corrections and practice. Target language controls reading translations and explanations."
            ]
          },
          {
            "icon": "comment",
            "label": [
              "자동 번역",
              "Automatic translation"
            ],
            "body": [
              "필요하면 캐릭터만, 유저만, 둘 다 중 선택하세요. 수동 번역만 사용해도 됩니다.",
              "Choose character only, user only or both if needed. Manual translation works too."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "번역 프롬프트",
              "Translation prompts"
            ],
            "body": [
              "고급 설정의 입력, 출력, 캐릭터 전용 프롬프트는 연결 프로필 번역에서 사용합니다.",
              "Input, output and character-specific prompts in Advanced settings apply to profile-based translation."
            ]
          }
        ]
      },
      {
        "key": "display",
        "nav": [
          "메시지 번역",
          "Display"
        ],
        "heading": [
          "원문과 번역을 읽기 편하게 표시하기",
          "Choose how to read original and translation"
        ],
        "lead": [
          "메시지 옆 지구본으로 번역하고, 번역 버튼을 길게 누르면 새 번역을 요청할 수 있습니다.",
          "Use the globe beside a message to translate. Holding it requests a fresh translation."
        ],
        "steps": [
          {
            "icon": "globe",
            "label": [
              "채팅 번역 방식",
              "Chat translation mode"
            ],
            "body": [
              "번역문만, 전체 원문과 번역 병기, 대사만 병기 중에서 선택합니다.",
              "Choose translation only, full bilingual or dialogue-only bilingual."
            ]
          },
          {
            "icon": "list",
            "label": [
              "병기 스타일",
              "Bilingual style"
            ],
            "body": [
              "문장 옆, 문장 아래, 줄별, 문단별, 완전 분리 등 읽기 편한 방식을 고르세요.",
              "Choose side-by-side sentences, below sentences, line, paragraph or separated views."
            ]
          },
          {
            "icon": "eye",
            "label": [
              "뜻 블러와 주석",
              "Blur and annotations"
            ],
            "body": [
              "고급 설정에서 뜻을 가리거나 해설을 함께 표시하는 학습 옵션을 조절합니다.",
              "Use Advanced settings for hiding meanings or displaying learning annotations."
            ]
          },
          {
            "icon": "font",
            "label": [
              "입력창 Aa",
              "Input Aa"
            ],
            "body": [
              "짧게 누르면 불러온 메시지의 원문과 번역 표시를 전환합니다. 길게 누르면 빠른 메뉴를 엽니다.",
              "Tap to switch loaded messages between original and translated display. Hold for the quick menu."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "번역 표시 체험",
            "Try bilingual display"
          ],
          "options": [
            {
              "label": [
                "원문",
                "Original"
              ],
              "body": [
                "“You could've told me, you know.”",
                "“You could've told me, you know.”"
              ],
              "icon": "file-lines"
            },
            {
              "label": [
                "번역문만",
                "Translation only"
              ],
              "body": [
                "나한테 말해도 됐잖아.",
                "나한테 말해도 됐잖아."
              ],
              "icon": "language"
            },
            {
              "label": [
                "병기",
                "Bilingual"
              ],
              "body": [
                "“You could've told me, you know.”\n나한테 말해도 됐잖아.",
                "“You could've told me, you know.”\n나한테 말해도 됐잖아."
              ],
              "icon": "comments"
            }
          ]
        }
      },
      {
        "key": "input",
        "nav": [
          "입력과 교정",
          "Input"
        ],
        "heading": [
          "보낼 문장을 직접 고르기",
          "Choose what to send"
        ],
        "lead": [
          "입력 번역과 보내기 전 입력 교정은 별개 기능입니다. 고급 설정에서 필요한 것만 켜세요.",
          "Input translation and pre-send correction are separate. Enable only what you need."
        ],
        "steps": [
          {
            "icon": "language",
            "label": [
              "입력 번역",
              "Input translation"
            ],
            "body": [
              "입력창에 쓴 글을 학습 언어로 번역합니다. 출력 번역 프롬프트와 따로 관리합니다.",
              "Translate what you type into the study language. Its prompt is separate from the output prompt."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "입력 교정",
              "Input correction"
            ],
            "body": [
              "추천문과 교정 이유를 확인하고 원문 그대로 보내거나 추천문으로 보내세요.",
              "Review the suggestion and explanation, then send your original or suggested sentence."
            ]
          },
          {
            "icon": "floppy-disk",
            "label": [
              "표현 저장",
              "Save expression"
            ],
            "body": [
              "교정 추천문을 표현 노트에 저장할 수 있습니다. 저장 자체는 추가 모델 요청을 하지 않습니다.",
              "Save the suggested expression to the notebook. Saving itself does not call the model again."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "프롬프트 저장",
              "Save prompts"
            ],
            "body": [
              "커스텀 입력 및 출력 프롬프트를 편집한 후 저장해야 실제 번역에 반영됩니다. 기존 번역은 그대로 남습니다.",
              "Save edited custom input and output prompts before they apply. Existing translations remain."
            ]
          }
        ]
      },
      {
        "key": "notes",
        "nav": [
          "표현 노트",
          "Notebook"
        ],
        "heading": [
          "롤플에서 만난 표현 모으기",
          "Collect expressions from roleplay"
        ],
        "lead": [
          "원문 표현을 드래그한 뒤 나타나는 Aa를 누르세요.",
          "Select an original expression, then press the Aa button."
        ],
        "steps": [
          {
            "icon": "floppy-disk",
            "label": [
              "표현 저장",
              "Save expression"
            ],
            "body": [
              "선택한 표현을 바로 노트에 추가합니다. AI 요청은 발생하지 않습니다.",
              "Add the selection to the notebook directly without an AI call."
            ]
          },
          {
            "icon": "brain",
            "label": [
              "표현 알아보기",
              "Explore expression"
            ],
            "body": [
              "문맥에 맞는 뜻과 뉘앙스, 문법 설명을 연결 프로필로 요청합니다. 결과는 저장 전에 수정할 수 있습니다.",
              "Request context-aware meaning, nuance and grammar through your profile. Edit the result before saving."
            ]
          },
          {
            "icon": "magnifying-glass",
            "label": [
              "노트 검색과 필터",
              "Search and filters"
            ],
            "body": [
              "표현, 뜻, 태그로 검색하고 언어 및 학습 상태 필터로 원하는 표현을 찾아보세요.",
              "Search expressions, meanings and tags, then filter by language and study status."
            ]
          },
          {
            "icon": "pen",
            "label": [
              "AI 어휘 교정",
              "Vocabulary review"
            ],
            "body": [
              "어색한 표현이나 반복되는 표현을 검토하고 필요한 기록만 수정합니다.",
              "Review awkward or repeated expressions and change the records you need."
            ]
          }
        ]
      },
      {
        "key": "practice",
        "nav": [
          "복습과 연습",
          "Practice"
        ],
        "heading": [
          "모은 표현을 실제로 써보기",
          "Practice the expressions you saved"
        ],
        "lead": [
          "표현 노트에서 공부할 항목을 고르고 쪽지 시험이나 AI 답변 연습을 사용하세요.",
          "Select expressions in the notebook and use quizzes or AI response practice."
        ],
        "steps": [
          {
            "icon": "file-lines",
            "label": [
              "쪽지 시험",
              "Quiz"
            ],
            "body": [
              "저장한 표현을 떠올려 답을 확인합니다. 학습 상태를 조절해 복습할 항목을 정리하세요.",
              "Recall saved expressions and check the answers. Use study status to organize review."
            ]
          },
          {
            "icon": "comments",
            "label": [
              "AI 답변 연습",
              "AI response practice"
            ],
            "body": [
              "표현을 사용해 답변하고 피드백을 받습니다. AI가 필요한 기능은 선택한 모델 연결을 사용합니다.",
              "Write a response using the expression and receive feedback. AI tools use your selected profile."
            ]
          },
          {
            "icon": "calendar-days",
            "label": [
              "학습 달력",
              "Learning calendar"
            ],
            "body": [
              "공부한 날짜와 활동 기록을 확인합니다.",
              "Review study dates and activity."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "저장과 백업",
              "Data and backup"
            ],
            "body": [
              "번역 캐시 삭제와 표현 노트 데이터 정리는 별개입니다. 필요한 기록을 먼저 백업하세요.",
              "Translation cache and notebook cleanup are separate. Back up records you want to keep."
            ]
          }
        ]
      }
    ]
  },
  "konggomul-talk": {
    "title": [
      "콩고물 톡 사용 안내",
      "Konggomul Talk guide"
    ],
    "starts": {
      "kt": "start",
      "room": "modes",
      "settings": "start"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "대화 시작",
          "Start"
        ],
        "heading": [
          "본편 밖에 별도의 대화방 만들기",
          "Start a room outside the main RP"
        ],
        "lead": [
          "확장 메뉴에서 콩고물 톡을 열고 홈의 새로운 대화를 선택하세요. 콩톡의 메시지는 메인 RP와 별도로 저장됩니다.",
          "Open Konggomul Talk from Extensions and choose New conversation on Home. Its messages are stored separately from the main RP."
        ],
        "steps": [
          {
            "icon": "plug",
            "label": [
              "연결 프로필",
              "Connection profile"
            ],
            "body": [
              "공통 설정에서 대화에 사용할 연결을 지정하세요.",
              "Choose the connection used for room conversations in common settings."
            ]
          },
          {
            "icon": "comment",
            "label": [
              "새로운 대화",
              "New conversation"
            ],
            "body": [
              "현재 RP 캐릭터로 여러 방을 만들고 각각 다른 모드를 지정할 수 있습니다.",
              "Create several rooms for the current character, each with its own mode."
            ]
          },
          {
            "icon": "user-plus",
            "label": [
              "게스트톡",
              "Guest Talk"
            ],
            "body": [
              "다른 설치된 캐릭터를 골라 별도의 1:1 대화를 시작합니다.",
              "Choose another installed character and start a separate one-to-one room."
            ]
          },
          {
            "icon": "users",
            "label": [
              "그룹톡",
              "Group Talk"
            ],
            "body": [
              "두 명 이상의 캐릭터를 초대해 한 방에서 이야기합니다.",
              "Invite two or more characters into a shared room."
            ]
          }
        ]
      },
      {
        "key": "modes",
        "nav": [
          "대화 모드",
          "Modes"
        ],
        "heading": [
          "어떤 역할로 대화할까요?",
          "Choose the role for your conversation"
        ],
        "lead": [
          "방마다 모드와 대화 기록이 분리됩니다. 같은 캐릭터라도 잡담방과 상담방을 각각 만들 수 있습니다.",
          "Rooms keep their modes and histories separately. Make a casual room and an advisory room for the same character."
        ],
        "steps": [
          {
            "icon": "comment",
            "label": [
              "콩톡",
              "Kong Talk"
            ],
            "body": [
              "현재 RP 캐릭터와 본편 밖에서 잡담합니다.",
              "Chat with your current RP character outside the main story."
            ]
          },
          {
            "icon": "book-open",
            "label": [
              "RP 어시",
              "RP Assistant"
            ],
            "body": [
              "감정선, 다음 전개와 답변 방향을 상의합니다. OOC는 요청했을 때 작성합니다.",
              "Discuss emotions, next developments and responses. OOC is written when requested."
            ]
          },
          {
            "icon": "user-plus",
            "label": [
              "게스트톡",
              "Guest Talk"
            ],
            "body": [
              "다른 캐릭터와 별도의 1:1 대화를 진행합니다.",
              "Talk one-to-one with another character."
            ]
          },
          {
            "icon": "users",
            "label": [
              "그룹톡",
              "Group Talk"
            ],
            "body": [
              "여러 캐릭터의 답변을 한 번의 API 요청으로 생성합니다. 참여자와 분량을 조정할 수 있습니다.",
              "Generate replies from several characters in one API request. Adjust participants and length."
            ]
          },
          {
            "icon": "shuffle",
            "label": [
              "평행우주 AU",
              "Parallel AU"
            ],
            "body": [
              "현대 AU와 반대 성격 AU에서 본편을 작품처럼 함께 봅니다.",
              "Watch the main RP as a story with a modern AU or opposite-personality AU character."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "모드 비교",
            "Compare room modes"
          ],
          "options": [
            {
              "label": [
                "콩톡",
                "Kong Talk"
              ],
              "body": [
                "오늘 있었던 일을 캐릭터와 잡담합니다.",
                "Chat casually about today with your character."
              ],
              "icon": "comment"
            },
            {
              "label": [
                "RP 어시",
                "RP Assistant"
              ],
              "body": [
                "캐릭터의 감정과 다음 장면을 상담합니다.",
                "Discuss emotions and the next scene."
              ],
              "icon": "book-open"
            },
            {
              "label": [
                "게스트톡",
                "Guest Talk"
              ],
              "body": [
                "다른 캐릭터와 1:1 방을 엽니다.",
                "Open a separate one-to-one room with another character."
              ],
              "icon": "user-plus"
            },
            {
              "label": [
                "그룹톡",
                "Group Talk"
              ],
              "body": [
                "여러 캐릭터가 한 방에 답합니다.",
                "Several characters reply in one room."
              ],
              "icon": "users"
            }
          ]
        }
      },
      {
        "key": "context",
        "nav": [
          "참고 맥락",
          "Context"
        ],
        "heading": [
          "대화에 참고할 범위 조절하기",
          "Control the context your room uses"
        ],
        "lead": [
          "콩톡은 메인 RP를 참고할 수 있지만 콩톡 대화를 메인 RP에 주입하는 기능은 아닙니다.",
          "Konggomul Talk can refer to the main RP, but does not inject its conversation back into the main RP."
        ],
        "steps": [
          {
            "icon": "sliders",
            "label": [
              "모드별 고급 설정",
              "Mode settings"
            ],
            "body": [
              "각 모드의 기억 범위와 답변 길이 등 제공되는 옵션을 필요한 경우 조절합니다.",
              "Adjust the available memory range and response length options per mode if needed."
            ]
          },
          {
            "icon": "book",
            "label": [
              "로어와 이전 대화",
              "Lore and history"
            ],
            "body": [
              "설정에서 참고 범위를 조절하세요. 범위를 넓히면 모델 입력이 늘어날 수 있습니다.",
              "Use the context settings to control what is consulted. A wider range can increase model input."
            ]
          },
          {
            "icon": "users",
            "label": [
              "그룹톡 참여자",
              "Group participants"
            ],
            "body": [
              "그룹톡의 참여 캐릭터를 변경할 수 있습니다. 방의 기록과 메인 RP는 별개입니다.",
              "Change group participants as needed. Room history remains separate from the main RP."
            ]
          }
        ]
      },
      {
        "key": "layout",
        "nav": [
          "화면과 방 관리",
          "Layout and rooms"
        ],
        "heading": [
          "편한 위치에서 대화하고 방을 정리하기",
          "Chat where you like and manage rooms"
        ],
        "lead": [
          "플로팅과 도킹은 대화 기록을 바꾸지 않는 표시 방식입니다.",
          "Floating and docking are display modes that do not change your chat history."
        ],
        "steps": [
          {
            "icon": "display",
            "label": [
              "플로팅과 도킹",
              "Floating and docking"
            ],
            "body": [
              "플로팅은 이동하고 크기를 조절할 수 있습니다. 도킹은 입력창 위나 아래에 배치합니다.",
              "Move and resize a floating panel, or dock it above or below the input."
            ]
          },
          {
            "icon": "bars",
            "label": [
              "홈과 접기",
              "Home and collapse"
            ],
            "body": [
              "홈에서 방을 검색합니다. 접으면 작은 아이콘으로 남고 닫으면 패널이 사라집니다.",
              "Find rooms on Home. Collapse keeps a small icon; close removes the panel."
            ]
          },
          {
            "icon": "thumbtack",
            "label": [
              "고정과 이름 변경",
              "Pin and rename"
            ],
            "body": [
              "방 제목을 우클릭하거나 길게 눌러 고정, 이름 변경, 모드 변경, 삭제를 선택할 수 있습니다.",
              "Right-click or hold a room title to pin, rename, change mode or delete."
            ]
          },
          {
            "icon": "shield-halved",
            "label": [
              "저장과 백업",
              "Saving and backup"
            ],
            "body": [
              "방 기록은 같은 실리태번 서버와 계정에서 이어 사용할 수 있습니다. 정리 전 필요한 기록을 확인하세요.",
              "Continue room histories on the same SillyTavern server and account. Check saved records before cleanup."
            ]
          }
        ]
      }
    ]
  },
  "map": {
    "title": [
      "지도 사용 안내",
      "Map guide"
    ],
    "starts": {
      "map": "board",
      "settings": "start",
      "toolbar": "board"
    },
    "pages": [
      {
        "key": "start",
        "nav": [
          "지도 생성",
          "Start"
        ],
        "heading": [
          "현재 RP의 주변 세계를 펼치기",
          "Explore the world around the current RP"
        ],
        "lead": [
          "확장 관리에서 연결 프로필, 테마와 출력 모드를 설정한 뒤 확장 메뉴에서 지도를 여세요.",
          "Choose a connection, theme and output mode in settings, then open Map from Extensions."
        ],
        "steps": [
          {
            "icon": "plug",
            "label": [
              "연결 프로필",
              "Connection profile"
            ],
            "body": [
              "메인 API나 별도 프로필을 선택합니다. 지도 생성과 탐색은 선택한 연결을 사용합니다.",
              "Choose the main API or a separate profile. Generation and exploration use that connection."
            ]
          },
          {
            "icon": "map-location-dot",
            "label": [
              "지도 테마",
              "Theme"
            ],
            "body": [
              "현재 RP 분위기와 취향에 맞는 테마를 선택하세요. 글씨 크기도 조절할 수 있습니다.",
              "Choose a theme that fits the RP and adjust the text size if needed."
            ]
          },
          {
            "icon": "rotate",
            "label": [
              "이어서 갱신 또는 새 지도",
              "Refresh or new map"
            ],
            "body": [
              "같은 배경이 이어지면 갱신하고 장소나 세계가 크게 바뀌면 새 지도를 생성하세요. 새 지도에도 수첩은 유지됩니다.",
              "Refresh when the setting continues; generate a fresh map after a major change. The notebook is kept."
            ]
          }
        ]
      },
      {
        "key": "board",
        "nav": [
          "지도판",
          "Map board"
        ],
        "heading": [
          "장소, 인물, 퀘스트 살펴보기",
          "Inspect places, people and quests"
        ],
        "lead": [
          "지도의 표식을 누르면 상세 정보를 볼 수 있습니다. 정보를 읽는 것만으로는 RP에 반영되지 않습니다.",
          "Select map markers to inspect details. Reading a discovery alone does not inject it into RP."
        ],
        "steps": [
          {
            "icon": "location-dot",
            "label": [
              "장소",
              "Places"
            ],
            "body": [
              "현재 상황, 주변 인물과 퀘스트를 살펴봅니다. 장소 카드의 갱신은 해당 장소만 다시 확인합니다.",
              "Inspect the situation, nearby people and quests. A place card's refresh updates only that place."
            ]
          },
          {
            "icon": "user",
            "label": [
              "인물",
              "People"
            ],
            "body": [
              "발자국이나 위치 표식을 눌러 행동과 관계, 이어갈 단서를 확인합니다. 저장된 상세가 없으면 생성할 수 있습니다.",
              "Select a person marker for actions, relationships and leads. Missing details may be generated."
            ]
          },
          {
            "icon": "list",
            "label": [
              "퀘스트",
              "Quests"
            ],
            "body": [
              "지도판 아래 목록에서 각 장소의 사건과 반영 상태를 확인합니다. 장소 이름을 눌러 이동할 수 있습니다.",
              "Check events and application status in the quest list. Select a place to navigate to it."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "지도와 RP",
              "Map and RP"
            ],
            "body": [
              "지도 정보는 사용자가 반영 방식을 선택했을 때만 이후 RP에 전달됩니다.",
              "Map information enters subsequent RP only when you choose to apply it."
            ]
          }
        ]
      },
      {
        "key": "apply",
        "nav": [
          "반영과 수첩",
          "Apply or keep"
        ],
        "heading": [
          "읽은 정보 중 필요한 것만 반영하기",
          "Apply only the information you want"
        ],
        "lead": [
          "RP 반영과 수첩 수집은 서로 다른 작업입니다. 직접 반영한 내용은 다음 답변의 확장 프롬프트로 전달됩니다.",
          "Applying to RP and saving to the notebook are different. Applied information goes to the next reply's extension prompt."
        ],
        "steps": [
          {
            "icon": "wand-magic-sparkles",
            "label": [
              "배경 반영",
              "Apply as background"
            ],
            "body": [
              "이후 RP의 배경 정보로 전달합니다.",
              "Send the information as background."
            ]
          },
          {
            "icon": "user",
            "label": [
              "캐릭터에게 반영",
              "Apply to character"
            ],
            "body": [
              "캐릭터가 먼저 알아차리도록 전달합니다.",
              "Let the character notice first."
            ]
          },
          {
            "icon": "user",
            "label": [
              "유저에게 반영",
              "Apply to user"
            ],
            "body": [
              "유저가 먼저 알아차릴 수 있도록 전달합니다.",
              "Let the user notice first."
            ]
          },
          {
            "icon": "book",
            "label": [
              "수첩에만 수집",
              "Notebook only"
            ],
            "body": [
              "보관만 하고 RP에는 넣지 않습니다. 장소와 연결 퀘스트를 함께 수집할 수도 있습니다.",
              "Keep a record without injecting it. You can also save linked quests with a place."
            ]
          },
          {
            "icon": "ban",
            "label": [
              "반영 해제",
              "Remove application"
            ],
            "body": [
              "RP 반영 설정만 풀고 지도 원본은 남깁니다.",
              "Remove RP application while retaining the original map item."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "반영 방식 체험",
            "Try application modes"
          ],
          "options": [
            {
              "label": [
                "배경",
                "Background"
              ],
              "body": [
                "다음 RP의 배경 정보로 전달됩니다.",
                "Sent as background in the next RP."
              ],
              "icon": "wand-magic-sparkles"
            },
            {
              "label": [
                "캐릭터",
                "Character"
              ],
              "body": [
                "캐릭터가 먼저 정보를 알아차립니다.",
                "The character notices first."
              ],
              "icon": "user"
            },
            {
              "label": [
                "유저",
                "User"
              ],
              "body": [
                "유저가 먼저 알아차릴 수 있도록 전달합니다.",
                "The user can notice first."
              ],
              "icon": "user"
            },
            {
              "label": [
                "수첩",
                "Notebook"
              ],
              "body": [
                "기록만 저장합니다. RP 주입은 없습니다.",
                "Save the record only; no RP injection."
              ],
              "icon": "book"
            }
          ]
        }
      },
      {
        "key": "explore",
        "nav": [
          "탐색과 추적",
          "Explore"
        ],
        "heading": [
          "더 찾거나 이전 지도 복구하기",
          "Discover more or restore a map"
        ],
        "lead": [
          "이미 저장한 정보를 읽는 것과 새로운 정보를 생성하는 것은 다릅니다.",
          "Reading saved information and generating new information are different."
        ],
        "steps": [
          {
            "icon": "magnifying-glass",
            "label": [
              "검색과 탐색",
              "Search and explore"
            ],
            "body": [
              "검색은 필요한 인물이나 장소를 찾는 기능입니다. 주변 탐색은 현재 지도에 없는 새로운 대상을 별도 요청으로 찾습니다.",
              "Search for a person or place. Explore surroundings makes a separate request for new discoveries."
            ]
          },
          {
            "icon": "rotate",
            "label": [
              "전체 지도 갱신",
              "Refresh all"
            ],
            "body": [
              "현재 장면을 이어 갱신하거나 새 지도를 생성합니다. 선택된 장소 갱신과 구분하세요.",
              "Continue refreshing the scene or generate a new map. This differs from refreshing a single place."
            ]
          },
          {
            "icon": "arrow-rotate-left",
            "label": [
              "직전 지도 복구",
              "Restore previous map"
            ],
            "body": [
              "지원되는 경우 직전 지도 상태를 복구합니다. 수첩 관리와 별도입니다.",
              "Restore the previous map when available. This is separate from notebook management."
            ]
          },
          {
            "icon": "location-dot",
            "label": [
              "인물 추적과 수첩",
              "Tracking and notebook"
            ],
            "body": [
              "저장한 정보와 추적 목록을 관리하고 필요할 때 지도에서 확인합니다.",
              "Manage saved discoveries and tracked people, then inspect them on the map."
            ]
          }
        ]
      }
    ]
  },
  "folio": {
    "title": [
      "Folio 사용 안내",
      "Folio guide"
    ],
    "starts": {
      "fo": "find",
      "settings": "layout"
    },
    "pages": [
      {
        "key": "find",
        "nav": [
          "캐릭터 찾기",
          "Find"
        ],
        "heading": [
          "메인 화면에서 원하는 캐릭터 찾기",
          "Find a character on the home screen"
        ],
        "lead": [
          "Folio를 활성화하고 현재 채팅을 닫으면 캐릭터 중심의 메인 화면을 사용할 수 있습니다.",
          "Enable Folio and close the current chat to use the character-focused home screen."
        ],
        "steps": [
          {
            "icon": "magnifying-glass",
            "label": [
              "검색",
              "Search"
            ],
            "body": [
              "캐릭터 이름을 검색합니다. 채팅에서 메인으로 돌아오면 검색어가 유지됩니다.",
              "Search character names. Your query is kept when returning home from a chat."
            ]
          },
          {
            "icon": "tag",
            "label": [
              "태그",
              "Tags"
            ],
            "body": [
              "여러 태그를 선택하면 선택한 태그를 모두 가진 캐릭터만 표시합니다. 전체를 눌러 해제합니다.",
              "Multiple tags match characters that have all selected tags. Choose All to reset."
            ]
          },
          {
            "icon": "sort",
            "label": [
              "정렬",
              "Sorting"
            ],
            "body": [
              "최근 대화순, 이름, 대화량이나 랜덤으로 정렬합니다. 대화량은 채팅방 개수와 다릅니다.",
              "Sort by recent chat, name, chat size or random. Chat size is not the number of rooms."
            ]
          },
          {
            "icon": "thumbtack",
            "label": [
              "고정",
              "Pin"
            ],
            "body": [
              "자주 쓰는 캐릭터를 고정해 빠르게 찾으세요.",
              "Pin frequently used characters for easy access."
            ]
          }
        ],
        "demo": {
          "type": "choices",
          "title": [
            "태그 필터 체험",
            "Try tag filtering"
          ],
          "options": [
            {
              "label": [
                "전체",
                "All"
              ],
              "body": [
                "앨리스 / 벤 / 클라라",
                "Alice / Ben / Clara"
              ],
              "icon": "tag"
            },
            {
              "label": [
                "마법",
                "Magic"
              ],
              "body": [
                "앨리스 / 벤",
                "Alice / Ben"
              ],
              "icon": "tag"
            },
            {
              "label": [
                "마법 + 모험",
                "Magic + Adventure"
              ],
              "body": [
                "벤\n두 태그를 모두 가진 캐릭터만 표시됩니다.",
                "Ben\nOnly characters with both tags remain."
              ],
              "icon": "tag"
            }
          ]
        }
      },
      {
        "key": "chats",
        "nav": [
          "채팅 서랍",
          "Chats"
        ],
        "heading": [
          "초상화를 눌러 기존 채팅 열기",
          "Open chats from the portrait"
        ],
        "lead": [
          "캐릭터 초상화나 이름을 누르면 채팅 영역 하단에 서랍이 열립니다.",
          "Select a portrait or name to open the chat drawer at the bottom."
        ],
        "steps": [
          {
            "icon": "clock",
            "label": [
              "이어하기",
              "Continue"
            ],
            "body": [
              "마지막으로 연 채팅은 시계 표시로 구분됩니다. 이어하기 버튼으로 바로 들어갈 수 있습니다.",
              "A clock marks the last opened room. Continue opens that room directly."
            ]
          },
          {
            "icon": "magnifying-glass",
            "label": [
              "채팅방 검색과 정렬",
              "Find and sort rooms"
            ],
            "body": [
              "선택한 캐릭터의 채팅 제목을 검색합니다. 본문 검색은 하지 않습니다.",
              "Search saved chat titles for this character, not message bodies."
            ]
          },
          {
            "icon": "thumbtack",
            "label": [
              "방 관리",
              "Manage rooms"
            ],
            "body": [
              "우클릭 또는 길게 누르기 메뉴에서 고정, 이름 변경, 삭제를 선택할 수 있습니다.",
              "Right-click or hold a room for pinning, renaming or deletion."
            ]
          },
          {
            "icon": "comment",
            "label": [
              "새 대화",
              "New chat"
            ],
            "body": [
              "서랍 아래 새 대화 시작으로 채팅을 만듭니다.",
              "Start a new chat from the bottom of the drawer."
            ]
          }
        ]
      },
      {
        "key": "layout",
        "nav": [
          "메모와 화면",
          "Display"
        ],
        "heading": [
          "PC와 모바일을 각각 편하게 설정하기",
          "Customize desktop and mobile separately"
        ],
        "lead": [
          "확장 관리의 공통 설정과 PC, 모바일 옵션에서 표시 방식을 정하세요.",
          "Use common, desktop and mobile settings in Extensions."
        ],
        "steps": [
          {
            "icon": "pen",
            "label": [
              "캐릭터 메모",
              "Character notes"
            ],
            "body": [
              "캐릭터 정보의 메모를 눌러 버전이나 AU를 구분할 짧은 기록을 남길 수 있습니다.",
              "Select the note to record a version or AU distinction."
            ]
          },
          {
            "icon": "display",
            "label": [
              "카드와 표시 개수",
              "Cards and counts"
            ],
            "body": [
              "PC와 모바일에서 카드 형태, 열과 표시 개수를 따로 조절할 수 있습니다.",
              "Adjust card style, columns and visible counts separately per device."
            ]
          },
          {
            "icon": "gear",
            "label": [
              "자동 적용 설정",
              "Automatic settings"
            ],
            "body": [
              "Folio를 켜면 기본 Recent Chats의 두 표시 개수를 1로 줄이고 기본 웰컴 패널을 숨깁니다.",
              "Enabling Folio reduces both native Recent Chats counts to 1 and hides the native welcome panel."
            ]
          },
          {
            "icon": "circle-info",
            "label": [
              "성능과 복원",
              "Performance and restore"
            ],
            "body": [
              "Folio는 실리태번 전체를 가속하는 기능이 아닙니다. 비활성화하면 다른 곳에서 변경하지 않은 기존 설정을 복원합니다.",
              "Folio does not accelerate all of SillyTavern. Disabling restores prior settings if they were not changed elsewhere."
            ]
          }
        ]
      }
    ]
  }
};
/* AMBASA_GUIDE_DATA_END */
/* AMBASA_GUIDE_RENDERER_BEGIN */
function buildAmbasaGuide(doc, guide, ko, topic, slug, options = {}) {
    const lang = ko ? 0 : 1, tr = pair => pair[lang], pages = guide.pages;
    const start = guide.starts?.[topic] || topic;
    let active = Math.max(0, pages.findIndex(p => p.key === start));
    const panel = doc.createElement("section");
    panel.dataset.quickGuide = slug;
    panel.className = "ambasa-guide";
    const add = (parent, tag, cls, text) => {
        const el = doc.createElement(tag);
        if (cls) el.className = cls;
        if (text != null) el.textContent = text;
        if (parent) parent.append(el);
        return el;
    };
    const btn = (parent, label, cls, action) => {
        const b = add(parent, "button", cls, label); b.type = "button"; b.addEventListener("click", action); return b;
    };
    const icons = {"wand-magic-sparkles":"\ue2ca","book-open":"\uf518","book":"\uf02d","brain":"\uf5dc","sliders":"\uf1de","circle-info":"\uf05a","magnifying-glass":"\uf002","link":"\uf0c1","circle":"\uf111","ban":"\uf05e","code-merge":"\uf387","scissors":"\uf0c4","compress":"\uf066","pen":"\uf304","floppy-disk":"\uf0c7","arrow-rotate-left":"\uf2ea","clock":"\uf017","file-lines":"\uf15c","users":"\uf0c0","user":"\uf007","user-plus":"\uf234","globe":"\uf0ac","language":"\uf1ab","calendar-days":"\uf073","comment":"\uf075","comments":"\uf086","shuffle":"\uf074","map-location-dot":"\uf5a0","location-dot":"\uf3c5","rotate":"\uf2f1","list":"\uf03a","tag":"\uf02b","thumbtack":"\uf08d","gear":"\uf013","display":"\ue163","shield-halved":"\uf3ed","bars":"\uf0c9","calculator":"\uf1ec","chart-simple":"\ue473","scale-balanced":"\uf24e","plug":"\uf1e6","code-branch":"\uf126","gift":"\uf06b","eye":"\uf06e","font":"\uf031","sort":"\uf0dc","external-link":"\uf35d","chevron-left":"\uf053","chevron-right":"\uf054"};
    const icon = (parent, name, color) => {
        if (!name) return;
        const i = add(parent, options.web ? "span" : "i", options.web ? "ag-glyph" : "fa-solid fa-" + name);
        if (options.web) i.textContent = icons[name] || "\uf05a";
        i.setAttribute("aria-hidden", "true"); if (color) i.style.color = color;
        return i;
    };
    const style = add(panel, "style");
    style.textContent = (options.web ? "@font-face{font-family:AmbasaGuideGlyphs;src:url('../assets/iriver-native/webfonts/fa-solid-900.woff2') format('woff2');font-weight:900}.ambasa-guide .ag-glyph{font-family:AmbasaGuideGlyphs;font-weight:900;font-style:normal}" : "") +
        `.ambasa-guide{width:100%;max-width:36rem;box-sizing:border-box;margin:0 auto;text-align:start;line-height:1.5;overflow-wrap:anywhere;--ag-line:color-mix(in srgb,currentColor 20%,transparent);--ag-soft:color-mix(in srgb,currentColor 6%,transparent)}
        .ambasa-guide *{box-sizing:border-box}
        .ambasa-guide :is(h3,h4,p){margin:0}
        .ambasa-guide .ag-title{font-size:1.13em;font-weight:650;text-align:start;margin:0 0 .6em}
        .ambasa-guide .ag-nav{display:flex;flex-wrap:wrap;gap:3px 5px;border-bottom:1px solid var(--ag-line);padding-bottom:7px;margin-bottom:12px}
        .ambasa-guide .ag-button{appearance:none;font:inherit;color:inherit;background:transparent;border:1px solid transparent;box-shadow:none;border-radius:5px;padding:4px 8px;min-height:30px;min-width:30px;max-width:100%;cursor:pointer;text-align:center}
        .ambasa-guide .ag-nav .ag-button,.ambasa-guide .ag-demo-choices .ag-button{font-size:.88em;line-height:1.3;white-space:normal}
        .ambasa-guide .ag-button:is(:hover,:focus-visible){background:var(--ag-soft);border-color:var(--ag-line)}
        .ambasa-guide .ag-button[aria-pressed=true]{background:var(--ag-soft);border-color:var(--ag-line);font-weight:650}
        .ambasa-guide .ag-button:disabled{opacity:.35;cursor:default}
        .ambasa-guide .ag-body{display:grid;gap:10px;min-width:0}
        .ambasa-guide .ag-body h4{font-size:1.06em;line-height:1.35;font-weight:650}
        .ambasa-guide .ag-lead{opacity:.87;font-size:.94em}
        .ambasa-guide .ag-steps{display:grid;gap:0;min-width:0}
        .ambasa-guide .ag-step{display:grid;grid-template-columns:27px minmax(0,1fr);align-items:start;gap:8px;padding:9px 0;border-top:1px solid var(--ag-line)}
        .ambasa-guide .ag-step:first-child{border-top:0}
        .ambasa-guide .ag-step-icon{display:grid;place-items:center;border-radius:5px;background:var(--ag-soft);height:27px}
        .ambasa-guide .ag-step strong{display:block;font-weight:650;font-size:.95em;margin:0 0 2px}
        .ambasa-guide .ag-step p{font-size:.92em;line-height:1.48}
        .ambasa-guide .ag-demo{border:1px solid var(--ag-line);padding:10px;border-radius:7px;display:grid;gap:8px;min-width:0}
        .ambasa-guide .ag-demo strong{font-size:.93em}
        .ambasa-guide .ag-demo-choices{display:flex;flex-wrap:wrap;gap:4px}
        .ambasa-guide .ag-demo-choices i,.ambasa-guide .ag-demo-choices .ag-glyph{margin-inline-end:5px}
        .ambasa-guide .ag-example{white-space:pre-line;background:var(--ag-soft);padding:8px;border-radius:5px;font-size:.92em;line-height:1.5;min-width:0}
        .ambasa-guide .ag-demo-note{font-size:.79em;opacity:.68}
        .ambasa-guide .ag-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-top:12px;border-top:1px solid var(--ag-line);padding-top:9px}
        .ambasa-guide .ag-manual{display:inline-flex;align-items:center;gap:5px;color:inherit;font-size:.87em;text-decoration:underline;text-underline-offset:2px}
        .ambasa-guide .ag-controls{display:flex;align-items:center;gap:4px;margin-inline-start:auto;flex-shrink:0}
        .ambasa-guide .ag-count{font-size:.82em;font-variant-numeric:tabular-nums;min-width:3.2em;text-align:center;opacity:.8}
        .ambasa-guide .ag-budget-bar{height:12px;border-radius:4px;display:flex;overflow:hidden;background:var(--ag-soft)}
        .ambasa-guide .ag-budget-bar>span:first-child{background:#5995ed}
        .ambasa-guide .ag-budget-bar>span:last-child{flex:1;background:#36a269}
        .ambasa-guide input[type=range]{width:100%;max-width:100%;margin:0}
        .ambasa-guide .ag-budget-caption{font-variant-numeric:tabular-nums;font-size:.88em;white-space:pre-line}
        @media(max-width:360px){.ambasa-guide .ag-button{padding:4px 6px}.ambasa-guide .ag-step{grid-template-columns:24px minmax(0,1fr);gap:6px}.ambasa-guide .ag-step-icon{height:24px}}`;
    add(panel,"h3","ag-title",tr(guide.title));
    const nav = add(panel,"nav","ag-nav"); nav.setAttribute("aria-label",ko?"사용 안내 목차":"Guide contents");
    const body = add(panel,"div","ag-body");
    const footer = add(panel,"div","ag-footer");
    const manual = add(footer,"a","ag-manual");
    manual.href = "https://ambasas2.github.io/"+(ko?"ko":"en")+"/"+slug+".html";
    manual.target="_blank"; manual.rel="noopener noreferrer"; icon(manual,"external-link");
    manual.append(doc.createTextNode(ko?"사용설명서 바로가기":"Open user guide"));
    const controls = add(footer,"div","ag-controls");
    const previous = btn(controls,"","ag-button",()=>show(active-1)); icon(previous,"chevron-left"); previous.setAttribute("aria-label",ko?"이전 페이지":"Previous page");
    const count = add(controls,"span","ag-count"); count.setAttribute("role","status");
    const next = btn(controls,"","ag-button",()=>show(active+1)); icon(next,"chevron-right"); next.setAttribute("aria-label",ko?"다음 페이지":"Next page");
    const tabs = pages.map((p,i)=>{const b=btn(nav,tr(p.nav),"ag-button",()=>show(i)); b.dataset.guidePage=p.key; return b;});
    function renderDemo(parent,demo) {
        const sample=add(parent,"section","ag-demo"); add(sample,"strong","",tr(demo.title));
        if(demo.type==="choices"){
            const group=add(sample,"div","ag-demo-choices"); group.setAttribute("role","group"); group.setAttribute("aria-label",tr(demo.title));
            const example=add(sample,"div","ag-example"); example.setAttribute("aria-live","polite");
            const buttons=demo.options.map((o,i)=>{const b=btn(group,"","ag-button",()=>select(i)); b.dataset.guideDemoChoice=String(i); icon(b,o.icon,o.color); b.append(doc.createTextNode(tr(o.label))); return b;});
            function select(i){buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));example.textContent=tr(demo.options[i].body);}
            select(0);
        } else if(demo.type==="budget"){
            add(sample,"p","ag-lead",tr(demo.lead));
            const range=add(sample,"input"); range.type="range";range.min="2000";range.max="6000";range.step="500";range.value="3000";range.setAttribute("aria-label",ko?"책별 예산 예시":"Example book cap");
            const bar=add(sample,"div","ag-budget-bar"); bar.setAttribute("aria-hidden","true"); const used=add(bar,"span"); add(bar,"span");
            const caption=add(sample,"p","ag-budget-caption"); caption.setAttribute("aria-live","polite");
            const render=()=>{const n=Number(range.value);used.style.width=(2000/n*100)+"%";caption.textContent=ko?`최대 ${n.toLocaleString("ko-KR")}토큰\n상시 2,000 / 추가 가능 ${(n-2000).toLocaleString("ko-KR")}`:`Cap ${n.toLocaleString("en-US")} tokens\nAlways on 2,000 / Remaining ${(n-2000).toLocaleString("en-US")}`;};
            range.addEventListener("input",render);render();
        }
        add(sample,"small","ag-demo-note",ko?"연습용 예시입니다. 실제 설정이나 데이터는 바뀌지 않습니다.":"Practice example. No actual settings or data are changed.");
    }
    function show(index){
        if(index<0||index>=pages.length)return;
        active=index;const p=pages[index];panel.dataset.guideActive=p.key;
        tabs.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
        body.replaceChildren();add(body,"h4","",tr(p.heading));add(body,"p","ag-lead",tr(p.lead));
        const steps=add(body,"div","ag-steps");
        for(const step of p.steps){
            const item=add(steps,"div","ag-step");icon(add(item,"span","ag-step-icon"),step.icon,step.color);
            const text=add(item,"div");add(text,"strong","",tr(step.label));add(text,"p","",tr(step.body));
        }
        if(p.demo)renderDemo(body,p.demo);
        previous.disabled=index===0;next.disabled=index===pages.length-1;count.textContent=(index+1)+" / "+pages.length;
        const scroller = panel.closest(".popup-content, .lm-popup-body, dialog");
        if (scroller) scroller.scrollTop = 0;
    }
    show(active);
    return panel;
}
/* AMBASA_GUIDE_RENDERER_END */
function openPreviewHelp(trigger) {
 const topic=trigger.dataset.helpTopic;
 const aliases={mb:["memory-books","workshop"],budget:["lorebook-ordering","budget"],jev:["lorebook-ordering","jev"],report:["lorebook-ordering","report"],wi:["worldinfo-info","list"],fo:["folio","layout"],kt:["konggomul-talk","modes"],map:["map","board"],settings:["phrase-desk","start"],notes:["phrase-desk","notes"],"map-settings":["map","start"],"kt-settings":["konggomul-talk","start"],"mb-settings":["memory-books","start"],"mb-collect":["memory-books","collect"],"mb-recall":["memory-books","recall"],"mb-auto":["memory-books","auto"],"mb-links":["memory-books","links"],"kt-context":["konggomul-talk","context"],"kt-layout":["konggomul-talk","layout"]};
 const [slug,start]=aliases[topic]||[];
 if(!ambasaTutorialData[slug])return;
 const ko=document.body.dataset.lang==='ko';
 const dialog=document.createElement('dialog');
 dialog.className='preview-help-dialog';
 dialog.setAttribute('aria-label',ambasaTutorialData[slug].title[ko?0:1]);
 dialog.append(buildAmbasaGuide(document,ambasaTutorialData[slug],ko,start,slug,{web:true}));
 const close=document.createElement('button');
 close.type='button';close.className='ag-preview-close';close.textContent=ko?'닫기':'Close';
 close.onclick=()=>dialog.close();dialog.append(close);
 dialog.onclose=()=>{dialog.remove();if(trigger.isConnected)trigger.focus({preventScroll:true});};
 document.body.append(dialog);dialog.showModal();
}
