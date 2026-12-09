import {createStandaloneLibrary} from './library-shelf.js';
import {configureUiLocale} from './ui-language.js';
import {fixtures} from './fixtures.js';
import {mountSettings} from './settings-ui.js?v=dialog2';
const params=new URLSearchParams(location.search),panel=params.get('panel')||'shelf',ko=params.get('lang')!=='en',t=(k,en)=>ko?k:en;
document.documentElement.lang=ko?'ko':'en';configureUiLocale(()=>ko?'ko':'en');
const data=fixtures(),{books,translations,prepared,types,tags}=data;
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
let library;
function openEditor(book,entry){library.close();mountSettings(workspace,{data,prefs,panel:'integrated',notify,dialog,library,book,entry,t,e})}
library=createStandaloneLibrary({
 document,listBooks:()=>Object.keys(books),linkedBooks:()=>new Set(['Nexus','Memory','World','NPC']),getCharacterName:()=>t('리무스 루핀','Remus Lupin'),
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
 getWindowSize:n=>prefs.size[n]||null,setWindowSize:(v,n)=>prefs.size[n]=v,getWindowPosition:n=>prefs.position[n]||null,setWindowPosition:(v,n)=>prefs.position[n]=v,
 getShelfRows:()=>prefs.rows,setShelfRows:async v=>prefs.rows=v,getListPageSize:()=>prefs.pageSize,setListPageSize:async v=>prefs.pageSize=v,getListOrder:()=>prefs.order,setListOrder:async v=>prefs.order=v,
 getMemoryView:()=>prefs.memory,setMemoryView:async v=>prefs.memory=v,getLinkedOnly:()=>prefs.linked,setLinkedOnly:async v=>prefs.linked=v,getFavorites:()=>prefs.favorites,setFavorites:async v=>prefs.favorites=[...v],
 getRecent:()=>prefs.recent,setRecent:v=>prefs.recent=v,getResumeScope:()=>panel+'-'+(ko?'ko':'en'),notify
});
menu.innerHTML='<strong>⚡ '+t('확장 메뉴','Extensions')+'</strong><button type="button" class="menu_button" id="lm-open"><i class="fa-solid fa-otter"></i> '+t('로어북 매니저','Lorebook Manager')+'</button><button type="button" class="menu_button" id="lm-settings"><i class="fa-solid fa-gear"></i> '+t('확장 관리','Extension settings')+'</button>';
document.querySelector('#lm-open').onclick=()=>library.open();
document.querySelector('#lm-settings').onclick=()=>{if(library.isOpen())library.close();mountSettings(workspace,{data,prefs,panel:'settings',notify,dialog,library,t,e})};
const settingsPanels=new Set(['settings','translation','bulk','integrated','bulk-edit','tokens','backup','restore','export','reset']);
async function init(){
 if(settingsPanels.has(panel)){mountSettings(workspace,{data,prefs,panel,notify,dialog,library,t,e});return}
 if(panel==='quick')return;
 library.open();
 const booksByPanel={'card':'Nexus','timeline':'Memory','continuous':'Memory','page':'Memory','world':'World','people':'NPC','contents':'World','book-search':'Memory','tags':'Nexus','reader':'Nexus','ai-edit':'Nexus'};
 const book=booksByPanel[panel];
 if(book){
  if(['reader','ai-edit'].includes(panel))await library.openEntry(book,'1');
  else document.querySelector('[data-action="select-book"][data-book="'+book+'"]')?.click();
  if(panel==='ai-edit')document.querySelector('[data-action="edit"][data-uid="1"]')?.click();
 }
 if(['theme','window'].includes(panel))document.querySelector('[data-action="settings"]')?.click();
}
init().then(()=>document.documentElement.dataset.ready='true').catch(error=>{document.documentElement.dataset.ready='error';notify(String(error),'error');console.error(error)});
