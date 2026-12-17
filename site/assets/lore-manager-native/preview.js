import {createStandaloneLibrary} from './library-shelf.js?v=reader-cards2';
import {configureUiLocale} from './ui-language.js?v=reader-cards2';
import {fixtures} from './fixtures.js?v=reader-pager1';
import {mountSettings} from './settings-ui.js?v=reader-cards2';
const params=new URLSearchParams(location.search),panel=params.get('panel')||'shelf',ko=params.get('lang')!=='en',t=(k,en)=>ko?k:en;
document.documentElement.lang=ko?'ko':'en';configureUiLocale(()=>ko?'ko':'en');
const data=fixtures(),{books,translations,prepared,types,tags}=data;
const settingsPanels=new Set(['settings','translation','bulk','integrated','bulk-edit','tokens','suite-tokens','backup','restore','export','reset']);
const chatContext=['quick','window'].includes(panel);
document.body.dataset.lmPanel=panel;
document.body.dataset.lmContext=settingsPanels.has(panel)?'settings':chatContext?'chat':'library';
let linkedBook='',linkedUid='1';
if(panel==='suite'||panel==='suite-tokens'){
 try{
  const rows=JSON.parse(params.get('records')||'[]');
  if(Array.isArray(rows)&&rows.length>0&&rows.length<=20){
   for(const map of [books,translations,prepared,types,tags])for(const k of Object.keys(map))delete map[k];
   for(const x of rows){if(!['Nexus','Memory'].includes(x.book)||typeof x.original!=='string'||x.original.length>6000||typeof x.title!=='string')continue;
    const b=x.book;books[b]??={entries:{}};translations[b]??={};prepared[b]??={};types[b]=b==='Memory'?'memory':'general';tags[b]=[];
    const uid=Object.keys(books[b].entries).length+1;
    books[b].entries[uid]={uid,comment:x.title,content:x.original,...(panel==='suite-tokens'&&Number.isFinite(x.tokens)&&x.tokens>=0?{exampleTokens:x.tokens}:{}),key:Array.isArray(x.keys)?x.keys.filter(k=>typeof k==='string'):[],keysecondary:[],order:100-uid*5,constant:x.mode==='constant',vectorized:x.mode==='vector',disable:false,position:0,depth:4,probability:100,useProbability:true,displayIndex:uid};
    prepared[b][uid]={title:x.translatedTitle||x.title,text:x.translation||x.original,key:'',keysecondary:'',pair:{sourceLanguage:'English',translationLanguage:'Korean'}};translations[b][uid]=structuredClone(prepared[b][uid]);
   }
  }
 }catch{}
}
if(panel==='linked'){
 try{
  const x=JSON.parse(params.get('record')||'{}');
  if(['Nexus','Memory','Characters','Hogwarts','NPC','World'].includes(x.book)&&typeof x.original==='string'&&x.original.length<=4000&&typeof x.title==='string'&&x.title.length<=150){
   linkedBook=x.book;books[linkedBook]??={entries:{}};
   const uid=Math.max(0,...Object.keys(books[linkedBook].entries).map(Number).filter(Number.isFinite))+1;linkedUid=String(uid);
   books[linkedBook].entries[uid]={uid,comment:x.title,content:x.original,key:Array.isArray(x.keys)?x.keys.filter(k=>typeof k==='string').slice(0,20):[],keysecondary:[],order:100,constant:x.mode==='constant',vectorized:x.mode==='vector',disable:false,position:0,depth:4,probability:100,useProbability:true,displayIndex:uid};
   prepared[linkedBook]??={};translations[linkedBook]??={};prepared[linkedBook][uid]={title:typeof x.translatedTitle==='string'?x.translatedTitle:x.title,text:typeof x.translation==='string'?x.translation:x.original,key:'',keysecondary:'',pair:{sourceLanguage:'English',translationLanguage:'Korean'}};
   translations[linkedBook][uid]=structuredClone(prepared[linkedBook][uid]);types[linkedBook]??='general';tags[linkedBook]??=[];
  }
 }catch{}
}
const prefs={theme:['mac','blackberry','ebook','antique'].includes(panel)?panel:'mac',rows:3,launcher:44,fontScale:100,linked:true,favoritesEnabled:true,favorites:[],tagOrder:[...new Set(Object.values(tags).flat())],memory:['continuous','page'].includes(panel)?panel:'timeline',size:{},position:{},pageSize:5,order:'normal',recent:null,auto:false,sync:false,retranslate:false};
const workspace=document.querySelector('#lm-workspace'),menu=document.querySelector('#lm-menu'),toast=document.querySelector('#lm-toast');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function notify(message,type){toast.textContent=message;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,type==='error'?4500:2300)}
function dialog(title,content,actions){
 return new Promise(resolve=>{
  const previous=document.activeElement,host=document.querySelector('#lm-host');
  const layer=document.createElement('div');layer.className='lm-popup-layer';
  const d=document.createElement('dialog');d.className='lm-popup';d.setAttribute('aria-label',title||content?.querySelector?.('.ag-title')?.textContent||t('사용 안내','User guide'));d.setAttribute('aria-modal','true');
  d.innerHTML=(title?'<h3>'+e(title)+'</h3>':'')+'<div class="lm-popup-body">'+(typeof content==='string'?content:'')+'</div><div class="lm-actions"></div>';
  if(content instanceof HTMLElement)d.querySelector('.lm-popup-body').append(content);
  const area=d.querySelector('.lm-actions');
  function finish(value,values={}){d.close();layer.remove();host.inert=false;if(previous instanceof HTMLElement&&previous.isConnected)previous.focus({preventScroll:true});resolve({value,values})}
  for(const [label,value] of actions){const b=document.createElement('button');b.type='button';b.className='menu_button';b.textContent=label;b.onclick=()=>finish(value,Object.fromEntries([...d.querySelectorAll('[name]')].map(x=>[x.name,x.type==='checkbox'?x.checked:x.value])));area.append(b)}
  d.addEventListener('keydown',ev=>{
   if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();finish(null)}
   else if(ev.key==='Tab'){const items=[...d.querySelectorAll('button,input,select,textarea,a[href],[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);if(!items.length)return;const first=items[0],last=items.at(-1);if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}}
  });
  layer.append(d);document.body.append(layer);host.inert=true;d.show();d.querySelector('input,select,textarea,button')?.focus({preventScroll:true});
 })
}
const cancel=[t('취소','Cancel'),null];
const ok=[t('확인','Confirm'),true];
function localMarkdown(el,text){
 const blocks=String(text).split(/\n{2,}/);
 for(const block of blocks){let line=block.trim();if(!line)continue;const match=line.match(/^#{1,6}\s+([^\n]+)(?:\n([\s\S]*))?$/);if(match){let h=document.createElement('h4');h.textContent=match[1];el.append(h);line=match[2]||'';if(!line)continue}
  const p=document.createElement('p');const parts=line.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g);for(const part of parts){if(part.startsWith('**')&&part.endsWith('**')){let b=document.createElement('strong');b.textContent=part.slice(2,-2);p.append(b)}else if(part.startsWith('*')&&part.endsWith('*')&&part.length>2){let em=document.createElement('em');em.textContent=part.slice(1,-1);p.append(em)}else p.append(document.createTextNode(part))}p.style.whiteSpace='pre-wrap';el.append(p)
 }
}
const entryImages={},covers={};
const linkedNames=new Set(['Nexus','Memory','World','NPC',linkedBook].filter(Boolean));
const maps=[books,translations,prepared,types,tags,entryImages,covers];
// These callbacks change sample records in this frame only. No server calls.
function renameSampleBook(book,next){
 if(!books[book]||Object.hasOwn(books,next))throw Error(t('이미 있는 이름입니다.','A book with this name already exists.'));
 for(const map of maps)if(Object.hasOwn(map,book)){map[next]=map[book];delete map[book]}
 if(linkedNames.delete(book))linkedNames.add(next);
 prefs.favorites=prefs.favorites.map(name=>name===book?next:name);
 if(prefs.recent?.book===book)prefs.recent={...prefs.recent,book:next};
}
function deleteSampleBook(book){
 for(const uid of Object.keys(entryImages[book]||{}))imageSave(entryImages[book],uid,null);
 imageSave(covers,book,null);
 for(const map of maps)delete map[book];
 linkedNames.delete(book);prefs.favorites=prefs.favorites.filter(name=>name!==book);
 if(prefs.recent?.book===book)prefs.recent=null;
}
function renameSampleTag(tag,next){
 if(prefs.tagOrder.includes(next)&&tag!==next)throw Error(t('이미 있는 태그입니다.','This tag already exists.'));
 for(const name of Object.keys(tags))tags[name]=[...new Set(tags[name].map(value=>value===tag?next:value))];
 prefs.tagOrder=prefs.tagOrder.map(value=>value===tag?next:value);
}
function deleteSampleTag(tag){
 for(const name of Object.keys(tags))tags[name]=tags[name].filter(value=>value!==tag);
 prefs.tagOrder=prefs.tagOrder.filter(value=>value!==tag);
}
function imageSave(map,key,file){if(map[key])URL.revokeObjectURL(map[key]);if(file)map[key]=URL.createObjectURL(file);else delete map[key]}
const safeCopy=v=>structuredClone(v);
const translate=(book,entry)=>{const r=prepared[book]?.[entry.uid];if(!r)throw Error(t('저장된 번역을 찾을 수 없습니다.','No prepared translation is available.'));translations[book]??={};translations[book][entry.uid]=safeCopy(r);return translations[book][entry.uid]};
function translateOriginal(book,entry){if(prefs.retranslate)translate(book,entry)}
function libraryTranslation(book,entry){
 const x=translations[book]?.[entry.uid];if(!x)return null;
 const sample=prepared[book]?.[entry.uid];
 const sources=sample?.keywordSources;
 return {...x,key:sources&&JSON.stringify(entry.key)!==JSON.stringify(sources.key)?'':x.key,
  keysecondary:sources&&JSON.stringify(entry.keysecondary)!==JSON.stringify(sources.keysecondary)?'':x.keysecondary};
}
async function reviseDraft({text,start,end,kind,stillCurrent,onStart}){
 const selected=end>start?text.slice(start,end):text;
 const request=await dialog(t('AI 수정','AI editing'),'<label>'+t('수정 지시','Editing instruction')+'<textarea class="text_pole" name="instruction" placeholder="'+e(t('문장을 간결하게 다듬어 줘','Make the text more concise'))+'"></textarea></label>',[cancel,[t('미리보기','Preview'),true]]);
 if(!request.value||!request.values.instruction.trim()||!stillCurrent())return null;onStart?.();
 // Deterministic local transformation of a draft; never contact an AI service.
 let revised=selected.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
 if(revised===selected)revised=selected.replace(/([.!?。])\s+/g,'$1\n');
 if(revised===selected)revised=selected+'\n'+t('기록을 다시 확인한다.','The record is reviewed.');
 const preview=await dialog(t('AI 수정 미리보기','AI edit preview'),'<div class="lm-panel"><strong>'+t('수정 전','Before')+'</strong><pre>'+e(selected)+'</pre></div><div class="lm-panel"><strong>'+t('수정 후','After')+'</strong><pre>'+e(revised)+'</pre></div>',[cancel,[t('적용','Apply'),true]]);
 if(!preview.value||!stillCurrent())return null;return {text:end>start?text.slice(0,start)+revised+text.slice(end):revised,start:end>start?start:0,end:(end>start?start:0)+revised.length}
}
let initializing=true;
let library,opening=!settingsPanels.has(panel)&&panel!=='quick',resizing=0;
function sizeFrame(height){
 const frame=window.frameElement;if(!frame)return;const h=Math.round(height);
 if(Math.abs(frame.getBoundingClientRect().height-h)>1)frame.style.height=h+'px';
}
function fitFrame(){
 if(resizing)return;
 resizing=requestAnimationFrame(()=>{
  resizing=0;if(opening)return;
  const open=Boolean(document.querySelector('#slb-library-overlay'));
  document.body.classList.toggle('lm-library-open',open);
  if(open)return;
  if(workspace.childElementCount)sizeFrame(Math.max(320,Math.min(740,workspace.getBoundingClientRect().height+24)));
  else if(chatContext)sizeFrame(menu.hidden?290:350);
  else sizeFrame(120);
 });
}
function openEditor(book,entry){
 library.close();document.body.dataset.lmContext='settings';menu.hidden=true;
 mountSettings(workspace,{data,prefs,quickGuide,panel:'integrated',notify,dialog,library,book,entry,t,e});fitFrame();
}
function quickGuide(topic){
 const panel=buildAmbasaGuide(document,{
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
            "기존 로북매와 동시에 실행하지 마세요. 기존 확장 삭제 전 설정과 번역 기록을 보존하세요.",
            "Do not run both managers together. Preserve settings and translations before removing the original extension."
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
            "제목, 키워드, 원문과 저장된 번역을 검색합니다. 전체, 현재 캐릭터, 태그 선택 또는 별 버튼으로 책을 골라 보세요.",
            "Search titles, keys, source and saved translations. Filter books by All, Current character, tag or the star button."
          ]
        },
        {
          "icon": "book-open",
          "label": [
            "읽기 방식",
            "Reading styles"
          ],
          "body": [
            "책 제목 옆 …에서 항목 수, 발동 방식별 개수, 보기 방식과 태그를 확인하거나 설정합니다. 로어를 읽을 때 목차는 기본적으로 접혀 있고, 펼치면 목록·표시 개수·정렬을 사용할 수 있습니다. 백과사전은 선택한 로어 하나만 본문에 표시하며 좌우 화살표로 이동합니다.",
            "Use the ellipsis beside the book title to see entry and activation counts, choose the reading format and manage tags. Contents start collapsed; expand them for the list, page size and sorting. Encyclopedia displays only the selected entry; use the arrows to move between entries."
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
            "톱니바퀴에서 테마, 글씨 크기와 표시 방식을 설정할 수 있습니다. 현재 캐릭터에 연결된 로어북이 없으면 모든 책이 표시됩니다.",
            "Use the gear menu for the theme, text size and reading display. All books are shown if the current character has no linked lorebooks."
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
        "발동 설정",
        "Activation settings"
      ],
      "heading": [
        "서재에서 발동 설정 바꾸기",
        "Change activation settings directly in the library"
      ],
      "lead": [
        "제목 옆 아이콘으로 주입 방식을 바꾸거나, 더보기 → 발동 설정에서 발동 조건·그룹·주기·적용 대상을 수정하세요.",
        "Change the mode using the title icon, or open More → Activation settings to edit activation, groups, timing and scope."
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
            "아이콘으로 주입 방식만 바꾸면 키워드와 순서는 그대로입니다. 발동 설정 창에서는 수정한 설정만 저장하며, 저장된 키워드 번역은 읽기용입니다.",
            "The title icon only changes the recall mode. The activation settings dialog saves only edited settings; stored keyword translations are read-only."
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
            "원문 / 번역 보기",
            "Original / translation"
          ],
          "body": [
            "검색창 옆 번역 아이콘을 켜면 책 전체의 저장된 번역을, 끄면 원문을 읽습니다. 번역이 없으면 원문이 표시되며 AI를 호출하지 않습니다. 항목 제목 오른쪽 …에서 수정하거나 AI 번역을 요청하세요. 본문 아래에는 원문 토큰과 UID가 표시됩니다.",
            "Use the language icon beside search to show saved translations across the book or switch back to originals. Untranslated entries show their source, without AI calls. Use the ellipsis beside an entry title to edit or request AI translation. Original token count and UID appear below the full entry."
          ]
        },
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
            "읽기 좋은 표현만 바꿀 때 번역문을 수정합니다. 원문 자동 반영이 꺼져 있으면 저장된 원문은 유지됩니다.",
            "Edit the translation to improve reading. With original sync off, the saved source remains unchanged."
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
},ko,topic,'lore-manager');
 return dialog('',panel,[[t('닫기','Close'),true]]);
}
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

library=createStandaloneLibrary({
 openGuide:()=>quickGuide('shelf'),
 saveInjection:async(book,original,mode)=>{
  const entry=books[book].entries[original.uid];
  entry.constant=mode==='constant';
  entry.vectorized=mode==='vectorized';
  entry.disable=mode==='disabled';
  return safeCopy(books[book]);
 },
 saveLoreSettings:async(book,original,patch)=>{
  const entry=books[book].entries[original.uid];
  if(!entry||JSON.stringify(entry)!==JSON.stringify(original))throw Error(t('다른 화면에서 변경되었습니다.','Entry changed in another view.'));
  const next={...patch};if(Object.hasOwn(next,'mode')){
   entry.constant=next.mode==='constant';entry.vectorized=next.mode==='vectorized';entry.disable=next.mode==='disabled';delete next.mode;
  }
  if(Object.hasOwn(next,'useProbability'))next.probability=next.useProbability?(next.probability??entry.probability??100):null;
  if(Object.hasOwn(next,'position'))next.role=next.position===4?(next.role??entry.role??0):null;
  Object.assign(entry,safeCopy(next));return safeCopy(books[book]);
 },
 getLoreTargets:()=>({modern:true,personas:[{value:'example.png',label:t('내 페르소나','My persona')}],names:[{value:'Remus Lupin',label:t('리무스 루핀','Remus Lupin')},{value:'Sirius Black',label:t('시리우스 블랙','Sirius Black')}],tags:[{value:'marauders',label:t('마루더즈','Marauders')},{value:'hogwarts',label:t('호그와트','Hogwarts')}]}),
 document,allowAutomaticFocus:()=>!initializing,listBooks:()=>Object.keys(books),linkedBooks:()=>new Set(linkedNames),getCharacterName:()=>t('리무스 루핀','Remus Lupin'),
 loadBook:async book=>books[book]?safeCopy(books[book]):null,loadTranslations:async()=>true,probeTranslationFiles:async()=>null,
 translationFor:libraryTranslation,searchTranslationFor:(book,entry)=>translations[book]?.[entry.uid],renderReadMarkdown:localMarkdown,getEntryTokenCount:(_book,entry)=>Math.ceil(Array.from(String(entry.content||'')).length/4),
 saveContent:async(book,uid,old,next)=>{const entry=books[book].entries[uid];entry.content=next;translateOriginal(book,entry);return safeCopy(books[book])},
 saveTranslation:async(book,entry,next)=>{translations[book]??={};translations[book][entry.uid]={...(translations[book][entry.uid]||prepared[book]?.[entry.uid]||{}),text:next};if(prefs.sync){books[book].entries[entry.uid].content=next;return safeCopy(books[book])}return null},
 saveTitle:async(book,entry,kind,next)=>{
  if(kind==='source'){books[book].entries[entry.uid].comment=next;translateOriginal(book,books[book].entries[entry.uid]);return safeCopy(books[book])}
  translations[book]??={};translations[book][entry.uid]={...(translations[book][entry.uid]||prepared[book]?.[entry.uid]||{}),title:next};
  if(prefs.sync){books[book].entries[entry.uid].comment=next;return safeCopy(books[book])}
 },
 deleteEntry:async(book,entry)=>{
  for(const map of [books[book].entries,translations[book],prepared[book]])if(map)delete map[entry.uid];
  imageSave(entryImages[book]||{},entry.uid,null);
  if(prefs.recent?.book===book&&String(prefs.recent.uid)===String(entry.uid))prefs.recent=null;
  return safeCopy(books[book]);
 },
 renameBook:async(book,next)=>renameSampleBook(book,next),deleteBook:async book=>deleteSampleBook(book),
 translateOne:async(book,entry)=>translate(book,entry),autoTranslateOne:async(book,entry)=>prefs.auto?translate(book,entry):null,reviseDraft,
 openAdvanced:(book,entry)=>openEditor(book,entry),getType:book=>types[book]||'general',getTypeMap:()=>types,setType:async(book,type)=>types[book]=type,
 getTags:book=>tags[book]||[],getTagMap:()=>tags,
 getTagOrder:()=>prefs.tagOrder,setTagOrder:async order=>prefs.tagOrder=[...order],
 renameGlobalTag:async(tag,next)=>renameSampleTag(tag,next),deleteGlobalTag:async tag=>deleteSampleTag(tag),
 setTags:async(book,value)=>{tags[book]=[...value];prefs.tagOrder=[...new Set([...prefs.tagOrder,...value])]},

 getEntryImage:(book,entry)=>entryImages[book]?.[entry.uid]||'',getEntryImageMap:book=>entryImages[book]||null,
 uploadEntryImage:async(book,entry,file)=>{entryImages[book]??={};imageSave(entryImages[book],entry.uid,file)},removeEntryImage:async(book,entry)=>imageSave(entryImages[book]||{},entry.uid,null),
 getBookCover:book=>covers[book]||'',getBookCoverMap:()=>covers,uploadBookCover:async(book,file)=>imageSave(covers,book,file),removeBookCover:async book=>imageSave(covers,book,null),
 getTheme:()=>prefs.theme,setTheme:async v=>prefs.theme=v,getLauncherSize:()=>prefs.launcher,setLauncherSize:async v=>prefs.launcher=v,getFontScale:()=>prefs.fontScale,setFontScale:async v=>prefs.fontScale=v,
 getWindowSize:n=>prefs.size[n]||{width:Math.min(prefs.theme==='blackberry'?350:460,innerWidth-16),height:Math.min(640,innerHeight-16)},setWindowSize:(v,n)=>prefs.size[n]=v,getWindowPosition:n=>prefs.position[n]||null,setWindowPosition:(v,n)=>prefs.position[n]=v,
 getShelfRows:()=>prefs.rows,setShelfRows:async v=>prefs.rows=v,getListPageSize:()=>prefs.pageSize,setListPageSize:async v=>prefs.pageSize=v,getListOrder:()=>prefs.order,setListOrder:async v=>prefs.order=v,
 getMemoryView:()=>prefs.memory,setMemoryView:async v=>prefs.memory=v,getLinkedOnly:()=>prefs.linked,setLinkedOnly:async v=>prefs.linked=v,getFavoritesEnabled:()=>prefs.favoritesEnabled,setFavoritesEnabled:async v=>prefs.favoritesEnabled=v,getFavorites:()=>prefs.favorites,setFavorites:async v=>prefs.favorites=[...v],
 getRecent:()=>prefs.recent,setRecent:v=>prefs.recent=v,getResumeScope:()=>panel+'-'+(ko?'ko':'en'),notify
});
menu.innerHTML='<button type="button" class="menu_button lm-menu-action" id="lm-open"><i class="fa-solid fa-otter" aria-hidden="true"></i><span>'+t('로어북 매니저','Lorebook Manager')+'</span></button>';
function openLibrary(){
 opening=true;menu.hidden=true;sizeFrame(panel==='window'||panel==='quick'?660:panel==='linked'?580:640);
 requestAnimationFrame(()=>{library.open();opening=false;fitFrame()});
}
document.querySelector('#lm-open').onclick=openLibrary;
if(chatContext){
 const chat=document.createElement('div');chat.id='lm-chat';
 chat.innerHTML='<div class="lm-chat-top"><i class="fa-solid fa-bars" aria-hidden="true"></i><strong>'+t('리무스 루핀','Remus Lupin')+'</strong><i class="fa-solid fa-gear" aria-hidden="true"></i></div>'+
 '<div class="lm-chat-messages"><article><span class="lm-avatar">'+t('나','You')+'</span><div><b>'+t('나','You')+'</b><p>'+t('어제 시리우스가 발견한 편지 말이야. 누구 거였지?','About the letter Sirius found yesterday. Whose was it?')+'</p></div></article><article><span class="lm-avatar">R</span><div><b>'+t('리무스 루핀','Remus Lupin')+'</b><p>'+t('리무스가 가방을 뒤적였다. “잠깐, 기억을 좀 확인해 보자.”','Remus rummaged in his bag. “Hang on, let me check what we know.”')+'</p></div></article></div>'+
 '<div class="lm-composer"><span class="lm-composer-icon" aria-hidden="true"><i class="fa-solid fa-bars"></i></span><button id="lm-extension-toggle" type="button" aria-label="'+e(t('확장 메뉴','Extensions'))+'" aria-expanded="false"><i class="fa-solid fa-dice" aria-hidden="true"></i></button><div class="lm-composer-input">'+t('메시지 입력…','Type a message…')+'</div><span class="lm-composer-icon" aria-hidden="true"><i class="fa-solid fa-paper-plane"></i></span></div>';
 document.querySelector('#lm-host').prepend(chat);
 const toggle=chat.querySelector('#lm-extension-toggle');
 toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));fitFrame()};
 menu.hidden=true;
 document.querySelector('#lm-open').addEventListener('click',()=>toggle.setAttribute('aria-expanded','false'));
}else menu.hidden=true;
const observer=new MutationObserver(records=>{
 if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(x=>x.nodeType===1&&(x.id==='slb-library-overlay'||x.id==='lm-editor'||x.id==='slb-ai-tools')))){
  const open=library.isOpen();
  if(!open&&!chatContext&&!settingsPanels.has(panel)&&!workspace.childElementCount)menu.hidden=false;
  fitFrame();
 }
});
observer.observe(document.body,{childList:true,subtree:true});
new ResizeObserver(()=>fitFrame()).observe(workspace);
async function init(){
 if(settingsPanels.has(panel)){mountSettings(workspace,{data,prefs,quickGuide,panel:panel==='suite-tokens'?'tokens':panel,book:panel==='suite-tokens'?(books.Memory?'Memory':Object.keys(books)[0]):undefined,notify,dialog,library,t,e});fitFrame();return}
 if(panel==='quick'){fitFrame();return}
 sizeFrame(panel==='window'?660:panel==='linked'?580:640);
 await new Promise(resolve=>requestAnimationFrame(resolve));
 library.open();menu.hidden=true;
 const booksByPanel={card:'Nexus',timeline:'Memory',continuous:'Memory',page:'Memory',world:'World',people:'NPC',contents:'World','book-search':'Memory',tags:'Nexus',reader:'Nexus','ai-edit':'Nexus'};
 if(panel==='linked'&&linkedBook)await library.openEntry(linkedBook,linkedUid);
 const book=booksByPanel[panel];
 if(book){
  if(['reader','ai-edit'].includes(panel)){
   await library.openEntry(book,'1');
   if(panel==='ai-edit'){
    document.querySelector('[data-action="more-tools"][data-uid="1"]')?.click();
    document.querySelector('[data-action="edit"][data-uid="1"]')?.click();
   }
  }else{
   document.querySelector('[data-action="select-book"][data-book="'+book+'"]')?.click();
   for(let i=0;i<60&&!document.querySelector('.slb-library-reader-frame');i++)await new Promise(r=>setTimeout(r,16));
  }
 }
 if(['theme','window'].includes(panel))document.querySelector('[data-action="settings"]')?.click();
 opening=false;document.body.classList.add('lm-library-open');
}
init().then(()=>{initializing=false;document.documentElement.dataset.ready='true'}).catch(error=>{initializing=false;document.documentElement.dataset.ready='error';notify(String(error),'error');console.error(error)});
