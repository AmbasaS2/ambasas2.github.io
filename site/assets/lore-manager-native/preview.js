import {createStandaloneLibrary} from './library-shelf.js?v=focus1';
import {configureUiLocale} from './ui-language.js';
import {fixtures} from './fixtures.js';
import {mountSettings} from './settings-ui.js?v=backup1';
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
const prefs={theme:['mac','blackberry','ebook','antique'].includes(panel)?panel:'mac',rows:3,launcher:44,linked:true,favorites:[],memory:['continuous','page'].includes(panel)?panel:'timeline',size:{},position:{},pageSize:5,order:'normal',recent:null,auto:false,sync:false,retranslate:false};
const workspace=document.querySelector('#lm-workspace'),menu=document.querySelector('#lm-menu'),toast=document.querySelector('#lm-toast');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function notify(message,type){toast.textContent=message;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,type==='error'?4500:2300)}
function dialog(title,content,actions){
 return new Promise(resolve=>{
  const previous=document.activeElement,host=document.querySelector('#lm-host');
  const layer=document.createElement('div');layer.className='lm-popup-layer';
  const d=document.createElement('dialog');d.className='lm-popup';d.setAttribute('aria-label',title);d.setAttribute('aria-modal','true');
  d.innerHTML='<h3>'+e(title)+'</h3><div class="lm-popup-body">'+content+'</div><div class="lm-actions"></div>';const area=d.querySelector('.lm-actions');
  function finish(value,values={}){d.close();layer.remove();host.inert=false;if(previous instanceof HTMLElement&&previous.isConnected)previous.focus({preventScroll:true});resolve({value,values})}
  for(const [label,value] of actions){const b=document.createElement('button');b.type='button';b.className='menu_button';b.textContent=label;b.onclick=()=>finish(value,Object.fromEntries([...d.querySelectorAll('[name]')].map(x=>[x.name,x.type==='checkbox'?x.checked:x.value])));area.append(b)}
  d.addEventListener('keydown',ev=>{
   if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();finish(null)}
   else if(ev.key==='Tab'){const items=[...d.querySelectorAll('button,input,select,textarea,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);if(!items.length)return;const first=items[0],last=items.at(-1);if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}}
  });
  layer.append(d);document.body.append(layer);host.inert=true;d.show();d.querySelector('input,select,textarea,button')?.focus({preventScroll:true});
 })
}
const cancel=[t('취소','Cancel'),null];
const ok=[t('확인','Confirm'),true];
function localMarkdown(el,text){
 const blocks=String(text).split(/\n{2,}/);
 for(const block of blocks){let line=block.trim();if(!line)continue;const match=line.match(/^#{1,6}\s+([^\n]+)(?:\n([\s\S]*))?$/);if(match){let h=document.createElement('h4');h.textContent=match[1];el.append(h);line=match[2]||'';if(!line)continue}
  const p=document.createElement('p');const parts=line.split(/(\*\*[^*\n]+\*\*)/g);for(const part of parts){if(part.startsWith('**')&&part.endsWith('**')){let b=document.createElement('strong');b.textContent=part.slice(2,-2);p.append(b)}else p.append(document.createTextNode(part))}p.style.whiteSpace='pre-wrap';el.append(p)
 }
}
const entryImages={},covers={};
function imageSave(map,key,file){if(map[key])URL.revokeObjectURL(map[key]);if(file)map[key]=URL.createObjectURL(file);else delete map[key]}
const safeCopy=v=>structuredClone(v);
const translate=(book,entry)=>{const r=prepared[book]?.[entry.uid];if(!r)throw Error(t('저장된 번역을 찾을 수 없습니다.','No prepared translation is available.'));translations[book]??={};translations[book][entry.uid]=safeCopy(r);return translations[book][entry.uid]};
function translateOriginal(book,entry){if(prefs.retranslate)translate(book,entry)}
function libraryTranslation(book,entry){const x=translations[book]?.[entry.uid];if(!x)return null;return x}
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
 const rows={
  settings:["번역과 편집","Translation and editing","번역 언어와 연결 프로필을 고른 뒤 한 항목부터 번역해 보세요. 여러 책을 번역할 때는 미번역 항목만 선택하면 기존 번역을 유지할 수 있습니다.","Choose a language and connection profile, then try one entry. For several books, translate missing entries only to keep existing translations.","표현만 다듬으려면 번역문을 편집하세요. 원문을 바꾸면 RP에 쓰이는 내용도 달라집니다.","Edit the translation to improve the wording you read. Editing the source also changes what the RP can use."],
  shelf:["독립 서재","Standalone library","책을 연 뒤 제목을 누르면 본문이 열립니다. 제목 옆 아이콘을 누르면 그 항목의 주입 방식을 바로 바꿀 수 있습니다.","Open a book and select a title to read it. Select the icon beside the title to change that entry’s injection mode immediately.","상시는 매번 후보가 되고 키워드는 등록한 단어로 발동합니다. 벡터는 실리태번의 벡터 검색 설정이 필요합니다. 주입 안 함을 선택해도 본문은 남습니다.","Always on considers the entry each time. Keywords uses existing keys. Vector requires SillyTavern vector search. No injection keeps the entry for reading.","주입 방식을 바꿔도 키워드는 생성되지 않습니다. 번역문은 읽기용입니다.","Changing the mode does not create keywords. Translations are for reading."]
 }[topic].filter((_,i)=>i%2===(ko?0:1));
 return dialog(rows.shift(),'<section data-quick-guide>'+rows.map(x=>'<p>'+e(x)+'</p>').join('')+'</section>',[[t('닫기','Close'),true]]);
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
 document,allowAutomaticFocus:()=>!initializing,listBooks:()=>Object.keys(books),linkedBooks:()=>new Set(['Nexus','Memory','World','NPC',linkedBook].filter(Boolean)),getCharacterName:()=>t('리무스 루핀','Remus Lupin'),
 loadBook:async book=>books[book]?safeCopy(books[book]):null,loadTranslations:async()=>true,probeTranslationFiles:async()=>null,
 translationFor:libraryTranslation,searchTranslationFor:(book,entry)=>translations[book]?.[entry.uid],renderReadMarkdown:localMarkdown,
 saveContent:async(book,uid,old,next)=>{const entry=books[book].entries[uid];entry.content=next;translateOriginal(book,entry);return safeCopy(books[book])},
 saveTranslation:async(book,entry,next)=>{translations[book]??={};translations[book][entry.uid]={...(translations[book][entry.uid]||prepared[book]?.[entry.uid]||{}),text:next};if(prefs.sync){books[book].entries[entry.uid].content=next;return safeCopy(books[book])}return null},
 translateOne:async(book,entry)=>translate(book,entry),autoTranslateOne:async(book,entry)=>prefs.auto?translate(book,entry):null,reviseDraft,
 openAdvanced:(book,entry)=>openEditor(book,entry),getType:book=>types[book]||'general',getTypeMap:()=>types,setType:async(book,type)=>types[book]=type,
 getTags:book=>tags[book]||[],getTagMap:()=>tags,setTags:async(book,value)=>tags[book]=[...value],
 getEntryImage:(book,entry)=>entryImages[book]?.[entry.uid]||'',getEntryImageMap:book=>entryImages[book]||null,
 uploadEntryImage:async(book,entry,file)=>{entryImages[book]??={};imageSave(entryImages[book],entry.uid,file)},removeEntryImage:async(book,entry)=>imageSave(entryImages[book]||{},entry.uid,null),
 getBookCover:book=>covers[book]||'',getBookCoverMap:()=>covers,uploadBookCover:async(book,file)=>imageSave(covers,book,file),removeBookCover:async book=>imageSave(covers,book,null),
 getTheme:()=>prefs.theme,setTheme:async v=>prefs.theme=v,getLauncherSize:()=>prefs.launcher,setLauncherSize:async v=>prefs.launcher=v,
 getWindowSize:n=>prefs.size[n]||{width:Math.min(prefs.theme==='blackberry'?350:460,innerWidth-16),height:Math.min(640,innerHeight-16)},setWindowSize:(v,n)=>prefs.size[n]=v,getWindowPosition:n=>prefs.position[n]||null,setWindowPosition:(v,n)=>prefs.position[n]=v,
 getShelfRows:()=>prefs.rows,setShelfRows:async v=>prefs.rows=v,getListPageSize:()=>prefs.pageSize,setListPageSize:async v=>prefs.pageSize=v,getListOrder:()=>prefs.order,setListOrder:async v=>prefs.order=v,
 getMemoryView:()=>prefs.memory,setMemoryView:async v=>prefs.memory=v,getLinkedOnly:()=>prefs.linked,setLinkedOnly:async v=>prefs.linked=v,getFavorites:()=>prefs.favorites,setFavorites:async v=>prefs.favorites=[...v],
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
   if(panel==='book-search')document.querySelector('[data-action="reader-search-toggle"]')?.click();
  }
 }
 if(['theme','window'].includes(panel))document.querySelector('[data-action="settings"]')?.click();
 opening=false;document.body.classList.add('lm-library-open');
}
init().then(()=>{initializing=false;document.documentElement.dataset.ready='true'}).catch(error=>{initializing=false;document.documentElement.dataset.ready='error';notify(String(error),'error');console.error(error)});
