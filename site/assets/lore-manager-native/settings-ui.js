import {settingsMarkup,quickMarkup} from './settings-markup.js?v=reader-typography1';
import {LORE_LANGUAGES, loreLanguageName} from './lore-language.js';
const safeClone=x=>structuredClone(x);
const crc32=b=>{let c=~0;for(const x of b){c^=x;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (~c)>>>0};
// Store-only ZIP, used exclusively to download the local fixture originals.
function zipFiles(files){
 const enc=new TextEncoder(),parts=[],central=[];let offset=0;
 for(const [name,value] of files){const n=enc.encode(name),d=enc.encode(JSON.stringify(value,null,2)),crc=crc32(d);
  const h=new Uint8Array(30+n.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,crc,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true);h.set(n,30);
  const ch=new Uint8Array(46+n.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,crc,true);cv.setUint32(20,d.length,true);cv.setUint32(24,d.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);ch.set(n,46);central.push(ch);parts.push(h,d);offset+=h.length+d.length;
 }
 const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,central.reduce((a,b)=>a+b.length,0),true);v.setUint32(16,offset,true);return new Blob([...parts,...central,end],{type:'application/zip'});
}
function download(name,data,type='application/json'){const url=URL.createObjectURL(data instanceof Blob?data:new Blob([JSON.stringify(data,null,2)],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function mountSettings(host,{data,prefs,quickGuide,panel,notify,dialog,library,book,entry,t,e}){
 const {books,translations,prepared,types,tags}=data;
 host.dataset.lmSettingsPanel=panel;
 if(!prefs.settings)prefs.settings={source:'en',target:'ko',provider:'profile',profile:'Lorebook AI',tokens:8192,content:true,title:true,keywords:true,hide:true,prompt:'',mode:'native',linked:true,icons:true,stats:false,filters:true,bulk:true,autoBackup:false};
 const s=prefs.settings,backups=prefs.backups??=([]),logs=prefs.logs??=([]);
 let chosen=typeof book==='string'&&books[book]?book:'Memory',tab='translation',job=null,selection=new Set(),filter='all',bulkMode=panel==='bulk-edit';
 let activeUid=entry!=null?String(entry):'',editorVisible=['integrated','bulk-edit','tokens'].includes(panel);
 if(panel==='settings'||panel==='integrated'||panel==='bulk-edit'||panel==='tokens')tab='display';
 if(['backup','restore','export','reset'].includes(panel))tab='data';
 if(editorVisible){s.mode='standard';if(panel==='tokens')s.stats=true}
 const action=(label,id,extra='')=>'<button type="button" class="menu_button '+extra+'" data-lm-action="'+e(id)+'">'+e(label)+'</button>';
 const check=(name,label,checked)=>'<label><input type="checkbox" name="'+e(name)+'"'+(checked?' checked':'')+'> '+e(label)+'</label>';
 const options=(values,current)=>values.map(([v,n])=>'<option value="'+e(v)+'"'+(v===current?' selected':'')+'>'+e(n)+'</option>').join('');
 const cancel=[t('취소','Cancel'),null],ok=[t('확인','Confirm'),true];
 const record=(message)=>{logs.unshift(new Date().toLocaleTimeString()+' '+message);if(logs.length>100)logs.pop()};
 const inform=(msg,type='info')=>{record(msg);notify(msg,type)};
 const backupRecord=(name,reason='manual')=>({id:Date.now()+Math.random(),book:name,reason,createdAt:Date.now(),entryCount:Object.keys(books[name].entries).length,lorebook:safeClone(books[name]),translations:safeClone(translations[name]||{})});
 function addBackup(name,reason='manual'){const v=backupRecord(name,reason),last=backups.find(b=>b.book===name);if(last&&JSON.stringify(last.lorebook)===JSON.stringify(v.lorebook)&&JSON.stringify(last.translations)===JSON.stringify(v.translations)&&reason!=='safety')return false;backups.unshift(v);if(backups.length>20)backups.length=20;return true}
 if(panel==='restore'&&!backups.length){addBackup('Memory');addBackup('Nexus');const [uid,entry]=Object.entries(books.Memory.entries)[0]||[];if(entry){prefs.entrySourceBackup={scope:'entry-source',book:'Memory',uid,sourceBefore:entry.content,createdAt:Date.now()};entry.content+='\n'+t('수정한 예시 문장입니다.','An edited example sentence.')}}
 host.innerHTML='<div class="slb-extension-settings" id="slb-ai-tools">'+settingsMarkup()+'</div><div id="lm-editor"></div>';
 const root=host.querySelector('#slb-ai-tools'),editor=host.querySelector('#lm-editor'),$=id=>root.querySelector('#'+id);
 const content=root.querySelector('.inline-drawer-content');content.style.display='block';content.classList.add('slb-settings-tabbed');
 $('slb-quick-options-host').innerHTML='<div class="slb-quick-options" id="slb-quick-options">'+quickMarkup()+'</div>';
 const panels=[['translation',t('번역','Translation'),'.slb-translation-settings'],['display',t('화면','Display'),'.slb-advanced-settings'],['data',t('데이터','Data'),'.slb-backup-settings']];
 const tablist=document.createElement('div');tablist.className='slb-settings-tabs';tablist.setAttribute('role','tablist');
 for(const [id,name] of panels){const b=document.createElement('button');b.type='button';b.className='slb-settings-tab';b.id='slb-settings-tab-'+id;b.setAttribute('role','tab');b.textContent=name;b.onclick=()=>activate(id);tablist.append(b)}
 content.prepend(tablist);
 const guide=document.createElement('button');
 guide.type='button';
 guide.className='menu_button menu_button_icon';
 guide.innerHTML='<i class="fa-solid fa-circle-question" aria-hidden="true"></i>';
 guide.id='slb-settings-guide';
 guide.setAttribute('aria-label',guide.title=t('사용 안내','User guide'));
 const toolbar=document.createElement('div');
 toolbar.className='slb-settings-tab-toolbar';
 toolbar.style.cssText='display:flex;align-items:center;gap:4px;min-width:0;';
 tablist.style.flex='1 1 0';
 tablist.before(toolbar);
 toolbar.append(tablist,guide);
 guide.style.cssText='flex:0 0 auto;margin-inline-start:auto;margin-block:0;padding:0;min-width:1.8em;width:1.8em;height:1.8em;border:0;background:transparent;box-shadow:none;';
 guide.onclick=ev=>{ev.preventDefault();ev.stopPropagation();return quickGuide('settings');};
 function activate(id){tab=id;for(const [key,name,sel] of panels){const p=root.querySelector(sel),b=$('slb-settings-tab-'+key),active=id===key;p.hidden=!active;p.open=active;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1}
  if(id==='data')renderBackups();
 }
 tablist.addEventListener('keydown',ev=>{let i=panels.findIndex(p=>p[0]===tab);if(ev.key==='ArrowRight')i=(i+1)%3;else if(ev.key==='ArrowLeft')i=(i+2)%3;else if(ev.key==='Home')i=0;else if(ev.key==='End')i=2;else return;ev.preventDefault();activate(panels[i][0]);$('slb-settings-tab-'+panels[i][0]).focus()});
 const languageList=[['en',t('영어','English')],['ko',t('한국어','Korean')],['ja',t('일본어','Japanese')],['zh-CN',t('중국어 간체','Simplified Chinese')],['zh-TW',t('중국어 번체','Traditional Chinese')],['es',t('스페인어','Spanish')],['fr',t('프랑스어','French')],['custom',t('직접 입력','Custom')]];
 function select(id,values,key){let el=$(id);el.innerHTML=options(values,s[key]);el.value=s[key];el.onchange=()=>{s[key]=el.value;syncControls()}}
 select('slb-source-language',languageList,'source');select('slb-target-language',languageList,'target');
 select('slb-profile',[['Lorebook AI','Lorebook AI'],['Gemini','Gemini'],['Claude','Claude']],'profile');
 $('slb-provider').value=s.provider;$('slb-provider').onchange=()=>{s.provider=$('slb-provider').value;syncControls()};
 function syncControls(){for(const dir of ['source','target'])$('slb-'+dir+'-custom').hidden=s[dir]!=='custom';root.querySelector('.slb-profile-field').hidden=false;root.querySelector('.slb-output-tokens-field').hidden=s.provider==='google';$('slb-ai-status').textContent=s.source===s.target?t('서로 다른 두 언어를 선택하세요.','Choose two different languages.'):''}
 syncControls();
 const number=$('slb-output-tokens');number.value=s.tokens;number.onchange=()=>{s.tokens=Math.min(65536,Math.max(512,Number(number.value)||512));number.value=s.tokens};
 $('slb-translate-prompt').value=s.prompt;$('slb-translate-prompt').oninput=ev=>s.prompt=ev.target.value;
 const checks={'slb-translate-content':'content','slb-translate-title':'title','slb-translate-keywords':'keywords','slb-hide-translated-source':'hide','slb-filter-linked-lorebooks':'linked','slb-show-mobile-entry-state':'icons','slb-show-mobile-token-summary':'stats','slb-show-mobile-entry-filters':'filters','slb-show-bulk-edit-toolbar':'bulk','slb-auto-backup-enabled':'autoBackup'};
 for(const [id,key] of Object.entries(checks)){let el=$(id);el.checked=s[key];el.onchange=()=>{s[key]=el.checked;if(id==='slb-filter-linked-lorebooks'&&!availableBooks().includes(chosen))chosen=availableBooks()[0];renderEditor()}}
 for(const [id,key] of [['slb-translate-missing','auto'],['slb-auto-translate','retranslate'],['slb-auto-sync','sync']]){let el=$(id);el.checked=!!prefs[key];el.onchange=()=>prefs[key]=el.checked}
 root.querySelectorAll('input[name="slb-manager-mode"]').forEach(el=>{el.checked=el.value===s.mode;el.onchange=()=>{s.mode=el.value;editorVisible=true;renderEditor()}});
 $('slb-open-library').onclick=()=>library.open();
 $('slb-test-profile').onclick=()=>{inform(t('연결 프로필: ','Connection profile: ')+s.profile);$('slb-ai-status').textContent=t('선택한 프로필: ','Selected profile: ')+s.profile};
 root.querySelectorAll('.slb-settings-info').forEach(b=>b.onclick=()=>{const old=b.parentElement.querySelector('.lm-help');if(old){old.remove();return}const p=document.createElement('p');p.className='lm-help';p.textContent=b.dataset.slbHelp;b.after(p)});
 const availableBooks=()=>Object.keys(books).filter(name=>!s.linked||name!=='Quidditch');
 const selectedBooks=()=>Object.keys(books).map(name=>check('book:'+name,name,name===chosen)).join('');
 const selectNames=values=>Object.keys(books).filter(name=>values['book:'+name]===true);
 const progress=$('slb-bulk-status'),run=$('slb-translate-book');
 async function bulkTranslate(){
  if(job){job.cancelled=true;return}
  const r=await dialog(t('로어북 일괄 번역','Bulk lorebook translation'),'<div class="lm-checks">'+selectedBooks()+'</div><label>'+t('번역 범위','Translation scope')+'<select class="text_pole" name="scope">'+options([['missing',t('미번역 항목만','Untranslated only')],['all',t('전체 재번역','Retranslate all')]],'missing')+'</select></label>',[cancel,[t('번역 시작','Start translation'),true]]);
  if(!r.value)return;const names=selectNames(r.values);if(!names.length){inform(t('로어북을 선택하세요.','Select at least one lorebook.'),'warning');return}
  const tasks=names.flatMap(name=>Object.values(books[name].entries).filter(x=>r.values.scope==='all'||!translations[name]?.[x.uid]).map(x=>[name,x]));
  const active={cancelled:false};job=active;run.querySelector('span').textContent=t('번역 중… (누르면 취소)','Translating… (click to cancel)');
  let done=0;for(const [name,x] of tasks){if(active.cancelled)break;progress.textContent=done+' / '+tasks.length;await new Promise(resolve=>setTimeout(resolve,220));if(active.cancelled)break;const value=prepared[name]?.[x.uid];if(value){translations[name]??={};translations[name][x.uid]=safeClone(value)}done++}
  run.querySelector('span').textContent=t('로어북 일괄 번역','Bulk lorebook translation');job=null;progress.textContent=(active.cancelled?t('취소됨','Cancelled'):t('완료','Complete'))+' · '+done+' / '+tasks.length;record(progress.textContent);renderEditor()
 }
 run.onclick=bulkTranslate;
 function backupListHtml(){return backups.length?backups.map((b,i)=>'<div class="slb-backup-row"><div class="slb-backup-info"><strong class="slb-backup-book">'+e(b.book)+' · '+e(b.reason==='safety'?t('안전 백업','Safety backup'):t('수동 백업','Manual backup'))+'</strong><small class="slb-backup-meta">'+e(new Date(b.createdAt).toLocaleString())+' · '+b.entryCount+' '+t('개 항목','entries')+'</small></div><div class="slb-backup-actions">'+action(t('현재 로어북 복원','Restore current book'),'restore:'+i)+action(t('새 로어북으로 복원','Restore as new book'),'copy:'+i)+action(t('JSON 내보내기','Export JSON'),'backup-export:'+i)+action(t('백업 삭제','Delete backup'),'backup-delete:'+i)+'</div></div>').join(''):'<p class="lm-subtle">'+t('저장된 백업이 없습니다.','No saved backups.')+'</p>'}
 const context=document.createElement('div');context.className='lm-panel';context.innerHTML='<label>'+t('현재 로어북','Current lorebook')+' <select class="text_pole" id="lm-backup-book"></select></label>';root.querySelector('.slb-backup-body').prepend(context);
 function sourceBackupHtml(){const b=prefs.entrySourceBackup;if(!b)return '';return '<div class="slb-backup-row"><div class="slb-backup-info"><strong class="slb-backup-book">'+e(t('최근 원문 교체 백업','Latest source replacement backup'))+'</strong><small class="slb-backup-meta">'+e(b.book)+' / '+e(books[b.book]?.entries[b.uid]?.comment||b.uid)+'</small></div><div class="slb-backup-actions">'+action(t('항목 원문 복원','Restore entry source'),'entry-source-restore')+action(t('백업 삭제','Delete backup'),'entry-source-delete')+'</div></div>'}
 function renderBackups(){$('slb-backup-count').textContent=backups.length+' / 20';$('slb-backup-list').innerHTML=sourceBackupHtml()+(backups.length||!prefs.entrySourceBackup?backupListHtml():'');const select=$('lm-backup-book');select.innerHTML=options(Object.keys(books).map(n=>[n,n]),chosen);select.onchange=()=>{chosen=select.value;renderEditor()}}
 $('slb-backup-now').onclick=()=>{const added=addBackup(chosen);renderBackups();inform(added?t('백업 완료','Backup complete'):t('동일한 백업이 있습니다.','An identical backup already exists.'))};
 $('slb-backup-export-all').onclick=()=>download('Lorebook-backups.json',{version:1,records:backups});
 $('slb-backup-import').onclick=()=>$('slb-backup-import-file').click();
 $('slb-backup-import-file').onchange=async ev=>{const file=ev.target.files[0];if(!file||file.size>5*1024*1024)return;try{let j=JSON.parse(await file.text());if(!Array.isArray(j.records))throw Error('invalid');let accepted=j.records.filter(x=>x&&typeof x.book==='string'&&x.lorebook?.entries&&Object.values(x.lorebook.entries).every(n=>typeof n?.content==='string')).slice(0,20);backups.unshift(...accepted.map(x=>({...x,id:Date.now()+Math.random()})));backups.length=Math.min(backups.length,20);renderBackups();inform(t('가져오기 완료','Import complete'))}catch{inform(t('백업 파일을 확인해 주세요.','Check the backup file.'),'error')}ev.target.value=''};
 async function confirmAction(title,desc){return (await dialog(title,'<p>'+e(desc)+'</p>',[cancel,ok])).value}
 $('slb-backup-clear').onclick=async()=>{if(await confirmAction(t('저장된 백업 모두 삭제','Delete all backups'),t('브라우저의 보관본만 삭제합니다.','Delete only browser-local backups.'))){backups.length=0;delete prefs.entrySourceBackup;renderBackups()}};
 function exportNames(names){if(!names.length)return;download('Lorebooks.zip',zipFiles(names.map(name=>[name.replace(/[^a-zA-Z0-9가-힣 _-]/g,'_')+'.json',books[name]])));inform(t('원본 내보내기 완료','Original export complete'))}
 $('slb-export-all-lorebooks').onclick=async()=>{if(await confirmAction(t('모든 로어북 내보내기','Export all lorebooks'),t('원본 JSON만 ZIP으로 저장합니다. 번역 기록은 포함되지 않습니다.','Save original JSON in a ZIP. Translations are not included.')))exportNames(Object.keys(books))};
 $('slb-export-selected-lorebooks').onclick=async()=>{let r=await dialog(t('여러 로어북 선택 내보내기','Export selected lorebooks'),'<div class="lm-checks">'+selectedBooks()+'</div>',[cancel,[t('내보내기','Export'),true]]);if(r.value)exportNames(selectNames(r.values))};
 for(const [id,title,desc,kind] of [['slb-clear-translations',t('번역본 초기화','Reset translations'),t('저장된 번역 기록을 삭제합니다. 원문은 유지됩니다.','Delete saved translations. Original lore remains.'),'translation'],['slb-clear-backups',t('백업 초기화','Reset backups'),t('이 브라우저의 보관본만 삭제합니다.','Delete only browser-local backups.'),'backup'],['slb-reset-extension',t('전체 데이터 초기화','Reset all data'),t('설정, 번역, 백업, 캐시를 삭제합니다. 실제 로어북 원문은 유지됩니다.','Delete settings, translations, backups and caches. Original lore remains.'),'all']]){
  $(id).onclick=async()=>{if(!await confirmAction(title,desc))return;if(kind!=='backup')for(const name of Object.keys(translations))translations[name]={};if(kind!=='translation'){backups.length=0;delete prefs.entrySourceBackup;}if(kind==='all'){delete prefs.settings;prefs.auto=prefs.sync=prefs.retranslate=false;mountSettings(host,{data,prefs,panel:'reset',notify,dialog,library,book:chosen,t,e});return}renderBackups();renderEditor();inform(t('초기화 완료','Reset complete'))}
 }
 const logGroup=document.createElement('div');logGroup.className='slb-settings-group';logGroup.dataset.settingsGroup='debug';logGroup.innerHTML='<button type="button" class="menu_button" id="lm-debug"><i class="fa-solid fa-bug"></i> '+t('디버그 로그','Debug logs')+'</button>';root.querySelector('.slb-backup-body').append(logGroup);
 $('lm-debug').onclick=async()=>{const text=logs.join('\n'),r=await dialog(t('디버그 로그','Debug logs'),text?'<pre>'+e(text)+'</pre>':'<p>'+t('기록이 없습니다.','No records.')+'</p>',[[t('닫기','Close'),null],[t('로그 복사','Copy logs'),true]]);if(r.value){try{await navigator.clipboard.writeText(text);inform(t('로그 복사 완료','Logs copied'))}catch{inform(t('로그를 선택해 복사하세요.','Select and copy the logs.'),'warning')}}};
 root.addEventListener('click',async ev=>{const el=ev.target.closest('[data-lm-action]');if(!el)return;const [k,i]=el.dataset.lmAction.split(':'),b=backups[Number(i)];if(k==='entry-source-restore'||k==='entry-source-delete'){const latest=prefs.entrySourceBackup;if(!latest)return;if(k==='entry-source-restore'){const entry=books[latest.book]?.entries[latest.uid];if(!entry)return;if(!await confirmAction(t('항목 원문 복원','Restore entry source'),t('이 항목의 원문만 복원합니다. 다른 항목과 번역문은 유지합니다.','Restore only this entry source. Other entries and translations stay unchanged.')))return;entry.content=latest.sourceBefore;inform(t('복원 완료','Restore complete'))}else if(await confirmAction(t('백업 삭제','Delete backup'),t('이 보관본만 삭제합니다.','Delete only this backup.')))delete prefs.entrySourceBackup;renderBackups();renderEditor();return}if(!b)return;
  if(k==='restore'){if(!await confirmAction(t('현재 로어북 복원','Restore current lorebook'),t('복원 전에 안전 백업을 만듭니다.','A safety backup is created before restoring.')))return;addBackup(chosen,'safety');books[chosen]=safeClone(b.lorebook);translations[chosen]=safeClone(b.translations);inform(t('복원 완료','Restore complete'))}
  else if(k==='copy'){let r=await dialog(t('새 로어북으로 복원','Restore as new book'),'<input class="text_pole" name="name" value="'+e(b.book+' restored')+'">',[cancel,ok]);let name=r.values.name?.trim();if(!r.value||!name||books[name])return;books[name]=safeClone(b.lorebook);translations[name]=safeClone(b.translations);types[name]=types[b.book]||'general';tags[name]=[];inform(t('복원 완료','Restore complete'))}
  else if(k==='backup-export')download(b.book+'-backup.json',{version:1,records:[b]});
  else if(k==='backup-delete'){if(await confirmAction(t('백업 삭제','Delete backup'),t('이 보관본만 삭제합니다.','Delete only this backup.')))backups.splice(Number(i),1)}
  renderBackups();renderEditor()
 });
 const modeName=x=>x.constant?'constant':x.vectorized?'vectorized':'normal',modeLabel=x=>x==='constant'?t('🔵 상시','🔵 Always on'):x==='vectorized'?t('🔗 벡터','🔗 Vector'):t('🟢 키워드','🟢 Keywords');
 const estimate=x=>Number.isFinite(x.exampleTokens)?x.exampleTokens:Math.ceil((String(x.content).length+String(x.comment).length)/4);
 const sourceList=()=>Object.values(books[chosen]?.entries||{});
 function renderEditor(){
  editor.hidden=!editorVisible;if(!editorVisible)return;const all=sourceList(),rows=all.filter(x=>filter==='all'||modeName(x)===filter),integrated=s.mode==='standard',sum=(arr)=>arr.reduce((a,x)=>a+estimate(x),0);
  let html='<div class="lm-panel" id="world_popup"><h3>'+t('월드 인포','World Info')+'</h3><label>'+t('로어북','Lorebook')+' <select class="text_pole" id="lm-world-book">'+options(availableBooks().map(n=>[n,n]),chosen)+'</select></label>';
  if(integrated&&s.stats)html+='<div class="lm-stat-grid" id="slb-token-strip">'+[['all',t('전체','Total')],['constant',t('상시','Constant')],['normal',t('키워드','Keywords')],['vectorized',t('벡터','Vector')]].map(([mode,name])=>{let set=mode==='all'?all:all.filter(x=>modeName(x)===mode);return '<div><small>'+name+'</small><strong>'+sum(set)+' t</strong><small>'+set.length+' '+t('개 항목','entries')+'</small></div>'}).join('')+'</div><small class="lm-subtle">'+t('저장된 로어 분량 (추정 토큰)','Stored lore size (estimated tokens)')+'</small>';
  if(integrated)html+='<div class="lm-actions">'+(s.filters?'<label>'+t('항목 필터','Entry filter')+' <select id="lm-filter" class="text_pole">'+options([['all',t('전체 보기','All')],['constant',t('상시 주입만 보기','Always on')],['normal',t('키워드 발동만 보기','Keywords')],['vectorized',t('벡터 검색만 보기','Vector')]],filter)+'</select></label>':'')+(s.bulk?'<label class="slb-bulk-mode-label"><input type="checkbox" id="lm-bulk-mode"'+(bulkMode?' checked':'')+'><i class="fa-solid fa-list-check"></i> '+t('일괄 편집','Bulk edit')+'</label>':'')+'</div>';
  if(integrated&&s.bulk&&bulkMode)html+='<div class="lm-panel"><strong>'+selection.size+' '+t('개 선택','selected')+'</strong><div class="lm-actions">'+action(t('전체 선택','Select all'),'select-all')+action(t('전체 해제','Clear all'),'select-none')+action(t('발동 방식','Activation'),'patch:activation')+action(t('위치','Position'),'patch:position')+action(t('깊이','Depth'),'patch:depth')+action(t('순서','Order'),'patch:order')+action(t('발동 확률','Probability'),'patch:probability')+action(t('번역','Translate'),'patch:translate')+action(t('삭제','Delete'),'patch:delete')+'</div></div>';
  html+='<div id="world_popup_entries_list">'+rows.map(x=>'<div class="lm-list-row world_entry">'+(integrated&&s.bulk&&bulkMode?'<input type="checkbox" class="slb-entry-selection-checkbox" data-select-uid="'+x.uid+'"'+(selection.has(String(x.uid))?' checked':'')+'>':'')+(integrated&&s.icons?'<span style="flex:0 0 auto">'+modeLabel(modeName(x))+'</span>':'')+'<button type="button" class="menu_button" style="flex:1;justify-content:flex-start" data-lm-action="entry:'+x.uid+'">'+e(integrated&&s.hide&&translations[chosen]?.[x.uid]?.title||x.comment)+'</button><small>'+x.order+'</small></div>'+(activeUid===String(x.uid)?'<div class="lm-panel world_entry_edit"><label>'+t('호출 키워드','Trigger keywords')+'<input class="text_pole" id="lm-entry-keys" value="'+e(x.key.join(', '))+'"></label><label>'+t('원문','Original')+'<textarea rows="4" class="text_pole" id="lm-entry-content">'+e(x.content)+'</textarea></label><div class="lm-actions">'+action(t('저장','Save'),'entry-save:'+x.uid)+'</div></div>':'')).join('')+'</div></div>';editor.innerHTML=html;
  editor.querySelector('#lm-world-book').onchange=ev=>{chosen=ev.target.value;selection.clear();activeUid='';if(s.autoBackup)addBackup(chosen,'auto');renderEditor()};
  const f=editor.querySelector('#lm-filter');if(f)f.onchange=ev=>{filter=ev.target.value;renderEditor()};const b=editor.querySelector('#lm-bulk-mode');if(b)b.onchange=ev=>{bulkMode=ev.target.checked;selection.clear();renderEditor()};
  editor.querySelectorAll('[data-select-uid]').forEach(el=>el.onchange=()=>{el.checked?selection.add(el.dataset.selectUid):selection.delete(el.dataset.selectUid);renderEditor()});
 }
 editor.addEventListener('click',async ev=>{const button=ev.target.closest('[data-lm-action]');if(!button)return;const [k,v]=button.dataset.lmAction.split(':');
  if(k==='entry')activeUid=activeUid===v?'':v;
  else if(k==='entry-save'){const x=books[chosen].entries[v];x.key=editor.querySelector('#lm-entry-keys').value.split(',').map(a=>a.trim()).filter(Boolean);x.content=editor.querySelector('#lm-entry-content').value;delete x.exampleTokens;inform(t('저장 완료','Saved'))}
  else if(k==='select-all')for(const x of sourceList())selection.add(String(x.uid));
  else if(k==='select-none')selection.clear();
  else if(k==='patch'){let ids=[...selection];if(!ids.length){inform(t('항목을 선택하세요.','Select entries.'),'warning');return}let control='';
   if(v==='activation')control='<select class="text_pole" name="value">'+options([['constant',t('상시 주입','Always on')],['normal',t('키워드','Keywords')],['vectorized',t('벡터','Vector')]],'constant')+'</select>';
   else if(v==='position')control='<select class="text_pole" name="value">'+options([['0',t('캐릭터 정의 전','Before character')],['1',t('캐릭터 정의 후','After character')],['4',t('채팅 깊이','Chat depth')]],'0')+'</select>';
   else if(!['translate','delete'].includes(v))control='<input class="text_pole" type="number" name="value" value="'+(v==='probability'?100:4)+'" min="0"'+(v==='probability'?' max="100"':'')+'>';
   const r=await dialog(button.textContent,'<p>'+ids.length+' '+t('개 항목에 적용합니다.','entries selected.')+'</p>'+control,[cancel,[t('적용','Apply'),true]]);if(!r.value)return;
   for(const uid of ids){const x=books[chosen].entries[uid];if(!x)continue;if(v==='delete'){delete books[chosen].entries[uid];delete translations[chosen]?.[uid];selection.delete(uid)}else if(v==='translate'){if(prepared[chosen]?.[uid]){translations[chosen]??={};translations[chosen][uid]=safeClone(prepared[chosen][uid])}}else if(v==='activation'){x.constant=r.values.value==='constant';x.vectorized=r.values.value==='vectorized'}else{x[v]=v==='probability'?Math.max(0,Math.min(100,Number(r.values.value))):Number(r.values.value)}}inform(t('일괄 적용 완료','Bulk update complete'));
  }renderEditor()
 });
 activate(tab);renderBackups();renderEditor();
 const focused={translation:['translation-basic','translation-options','automatic-translation'],bulk:['bulk-translation'],integrated:['editor-display'],backup:['backup'],restore:['backup'],export:['export'],reset:['data','debug']}[panel];
 if(focused){
  root.classList.add('lm-focused-settings');
  root.querySelectorAll('[data-settings-group]').forEach(node=>node.classList.toggle('lm-unrelated-group',!focused.includes(node.dataset.settingsGroup)));
 }
 if(['bulk-edit','tokens'].includes(panel))root.classList.add('lm-editor-only');
}
