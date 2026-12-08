(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(k,en)=>ko?k:en;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,label,cls='',disabled=false)=>'<button type="button" class="mb-btn '+cls+'" data-mb="'+e(a)+'"'+(disabled?' disabled':'')+'>'+e(label)+'</button>';
const row=(label,control)=>'<label class="mb-field"><span>'+e(label)+'</span>'+control+'</label>';
const sel=(n,opts,val)=>'<select data-mbf="'+n+'">'+opts.map(([v,l])=>'<option value="'+e(v)+'"'+(v===val?' selected':'')+'>'+e(l)+'</option>').join('')+'</select>';
const text=(n,v,placeholder='')=>'<input data-mbf="'+n+'" value="'+e(v)+'" placeholder="'+e(placeholder)+'">';
const number=(n,v,min=0,max=100000)=>'<input type="number" data-mbf="'+n+'" value="'+v+'" min="'+min+'" max="'+max+'">';
const area=(n,v,ph='')=>'<textarea rows="3" data-mbf="'+n+'" placeholder="'+e(ph)+'">'+e(v)+'</textarea>';
const check=(n,l,v)=>'<label class="mb-check"><input type="checkbox" data-mbf="'+n+'"'+(v?' checked':'')+'><span>'+e(l)+'</span></label>';
const box=(h,b)=>'<section class="mb-box"><h5>'+e(h)+'</h5>'+b+'</section>';
const info=s=>'<div class="mb-info">'+e(s)+'</div>';
const actions=(...xs)=>'<div class="mb-actions">'+xs.join('')+'</div>';
const modes=[['constant',t('🔵 상시','🔵 Always on')],['keyword',t('🟢 키워드','🟢 Keywords')],['vector',t('🔗 벡터','🔗 Vector')],['disabled',t('⊘ 미주입','⊘ No injection')]];
function shell(root,title,body,back=false){
 root.innerHTML='<div class="mb-frame"><div class="mb-header"><strong>📕 '+e(title)+'</strong>'+(back?btn('home',t('← 뒤로','← Back'),'quiet'):'')+'</div><div class="mb-content">'+body+'</div></div>';
}
function bind(root,s,draw,act){
 root.addEventListener('click',ev=>{let b=ev.target.closest('[data-mb]');if(b&&!b.disabled){act(b.dataset.mb,ev);}});
 root.addEventListener('input',ev=>{let x=ev.target,n=x.dataset.mbf;if(!n)return;if(x.type==='checkbox')s[n]=x.checked;else s[n]=x.value;});
 root.addEventListener('change',ev=>{let x=ev.target,n=x.dataset.mbf;if(!n)return;if(x.type==='checkbox')s[n]=x.checked;else s[n]=x.value;if(x.tagName==='SELECT'||x.type==='checkbox')draw()});
 draw();
}
function collection(root){
 let s={screen:'home',kind:'memory',range:'120-145',start:'120',request:'',hide:true,sideDiary:true,sideQuotes:false,lang:'original',saved:0,hidden:0,from:'',status:''};
 const title=()=>s.kind==='range'?t('구간 수집','Collect range'):s.kind==='side'?t('사이드 프롬프트','Side prompts'):t('기억 수집','Collect memories');
 const diary=t('Diary / 캐릭터의 일기','Diary'),quotes=t('Memorable Quotes / 명대사','Memorable Quotes');
 const menu=[['memory','📕',t('기억 수집','Collect memories')],['range','✂️',t('구간 수집','Collect range')],['side','📔',t('사이드 프롬프트','Side prompts')],['start','📍',t('수집 시작점 지정','Set collection start')],['clear','↩',t('수집 시작점 해제','Clear collection start')]];
 function draw(){
  let content='';
  if(s.screen==='home'){content='<div class="mb-summary-strip"><span>'+t('이번 범위 미수집','Uncollected messages')+'<strong>'+Math.max(0,26-s.saved*26)+'</strong></span><span>'+t('수집 시작점','Collection start')+'<strong>'+e(s.from||'–')+'</strong></span><span>'+t('저장된 Scene','Saved scenes')+'<strong>'+(12+s.saved)+'</strong></span></div><div class="mb-minimenu">'+menu.map(([id,ic,n])=>'<button type="button" data-mb="'+id+'"><span>'+ic+'</span><strong>'+e(n)+'</strong><span>›</span></button>').join('')+'</div>'+(s.status?info(s.status):'');}
  else if(s.screen==='start'){content=row(t('수집 시작 메시지 번호','Start message number'),number('start',s.start,0))+info(t('이전 메시지를 수집 완료로 기록하거나 숨기지 않습니다.','Earlier messages are not marked as collected or hidden.'))+actions(btn('start-save',t('지정','Set'),'primary'),btn('home',t('취소','Cancel')));}
  else if(s.screen==='setup'){content=box(t('수집 설정','Collection settings'),row(t('메시지 범위 (예시)','Message range (example)'),text('range',s.range))+(s.kind==='side'?check('sideDiary',diary,s.sideDiary)+check('sideQuotes',quotes,s.sideQuotes):row(t('수집 AI','Collection AI'),'<span class="mb-value">Example profile</span>')+row(t('요약 프롬프트','Summary prompt'),'<span class="mb-value">Default</span>')+check('hide',t('/hide 처리','Hide collected messages'),s.hide))+row(t('이번 요청','Request for this run'),area('request',s.request,t('추가 요청 (선택)','Optional request'))))+actions(btn('review',t('예시 결과 확인','Review sample result'),'primary',s.kind==='side'&&!s.sideDiary&&!s.sideQuotes),btn('home',t('취소','Cancel')));}
  else if(s.screen==='review'){
   let isSide=s.kind==='side',tr=s.lang==='translation';
   const preview=(kind,heading,original,translated)=>'<details class="mb-record" open><summary><span class="mb-role">'+kind+'</span><strong>'+e(heading)+'</strong></summary><div class="mb-record-body"><p>'+e(tr?translated:original)+'</p></div></details>';
   content='<div class="mb-review-head"><strong>'+t('수집 내용 확인','Review collection')+'</strong>'+btn('language',tr?t('원문','Original'):t('번역','Translation'),'quiet')+'</div>';
   if(isSide){if(s.sideDiary)content+=preview('Diary',t('오늘의 일기','Today’s diary'),'I finally told Avery how I felt.', '오늘 드디어 Avery에게 내 마음을 털어놓았다.');if(s.sideQuotes)content+=preview('Quote',t('명대사','Quote'),'“We can start over.”','“우리 다시 시작할 수 있어.”');content+=info(t('사이드 프롬프트만 실행합니다. Scene 수집 및 Hide는 변경되지 않습니다.','Side prompt only. Scene collection and Hide remain unchanged.'));}
   else{content+=preview('Scene 13',t('화해','Reconciliation'),'Timeline: Day 3\nScene: The two resolved a misunderstanding.\nResult: They agreed to talk openly.','Timeline: 3일차\nScene: 두 사람은 오해를 풀고 화해했다.\nResult: 솔직하게 이야기하기로 약속했다.')+preview('Nexus',t('Current Continuity','Current Continuity'),'They have reconciled.','두 사람은 화해한 상태입니다.');content+=info(s.hide?t('저장할 경우 수집된 원문만 Hide 처리합니다.','Saving hides only the collected source messages.'):t('저장해도 채팅 원문은 숨기지 않습니다.','Saving will not hide source messages.'))}
   content+=actions(btn('save',t('저장','Save'),'primary'),btn('cancel',t('취소','Cancel')));
  }
  shell(root,s.screen==='home'?t('메모리북 미니 메뉴','Memory Books mini menu'):s.screen==='start'?t('수집 시작점 지정','Set collection start'):title(),content,s.screen!=='home');
 }
 function act(a){if(a==='home'||a==='cancel'){s.screen='home';if(a==='cancel')s.status=t('취소했습니다. 예시 기억과 Hide 상태는 유지됩니다.','Canceled. Sample memories and Hide state remain unchanged.')}
 else if(a==='clear'){s.from='';s.status=t('수집 시작점만 해제했습니다.','Only the collection start was cleared.')}
 else if(a==='start')s.screen='start';else if(a==='start-save'){s.from=s.start;s.screen='home';s.status=t('수집 시작점을 지정했습니다.','Collection start set.')}
 else if(['memory','range','side'].includes(a)){s.kind=a;s.screen='setup';s.lang='original'}
 else if(a==='review'){s.screen='review';s.lang='original'}
 else if(a==='language')s.lang=s.lang==='original'?'translation':'original';
 else if(a==='save'){if(s.kind!=='side'){s.saved++;if(s.hide)s.hidden+=26;}s.status=s.kind==='side'?t('사이드 프롬프트 저장 예시 완료.','Sample side prompt saved.'):t('기억 저장 예시 완료.','Sample memory saved.');s.screen='home'}draw()}
 bind(root,s,draw,act)
}
function side(root){
 let s={tab:'auto',auto:false,unit:'tokens',tokens:50000,messages:50,diary:true,quotes:false,diaryBook:'diary',quoteBook:'quotes',diaryMode:'disabled',quoteMode:'disabled',interval:0,preview:'',review:false,saved:false};
 function draw(){let tabs='<div class="mb-tabs">'+[['auto',t('자동 수집','Automatic collection')],['side',t('사이드 프롬프트','Side prompts')]].map(([id,n])=>'<button data-mb="tab:'+id+'" aria-pressed="'+(s.tab===id)+'">'+e(n)+'</button>').join('')+'</div>';let body='';
 if(s.tab==='auto'){body=box(t('자동 수집','Automatic collection'),check('auto',t('자동 수집 활성화','Enable automatic collection'),s.auto)+row(t('수집 간격 기준','Interval unit'),sel('unit',[['tokens',t('토큰','Tokens')],['messages',t('메시지','Messages')]],s.unit))+row(s.unit==='tokens'?t('토큰 간격','Token interval'):t('메시지 간격','Message interval'),number(s.unit,s[s.unit],1))+info(s.auto?t('설정한 분량이 쌓이면 답변 종료 후 수집합니다.','Collect after a reply when the threshold is reached.'):t('자동 수집 꺼짐','Automatic collection off')))}
 else{const card=(type,name,book,mode)=>box(name,check(type,t('수동 기억 수집과 함께 실행','Run with manual memory collection'),s[type])+row(t('저장 로어북','Destination lorebook'),sel(book,[['diary','Diary'],['quotes','Memorable Quotes'],['new',t('첫 저장 시 새로 생성','Create on first save')]],s[book]))+row(t('주입 방식','Injection'),sel(mode,modes,s[mode])));
 body=card('diary','Diary','diaryBook','diaryMode')+card('quotes','Memorable Quotes','quoteBook','quoteMode')+row(t('자동 갱신 메시지 간격 (예시)','Auto-update message interval (example)'),number('interval',s.interval,0))+info(s.interval>0?t('일반 자동 수집을 꺼도 이 프롬프트의 간격으로 실행할 수 있습니다.','The prompt can run independently of general auto collection.'):t('간격 0: 선택한 프롬프트는 수동 기억 수집 시 함께 실행됩니다.','Interval 0: selected prompts run with manual collection.'))+actions(btn('run',t('사이드 프롬프트 실행','Run side prompts'),'primary',!s.diary&&!s.quotes));
 if(s.review)body+=box(t('초안 확인','Review draft'),row(t('초안 (예시)','Sample draft'),area('preview',s.preview))+actions(btn('save',t('선택 저장','Save selected'),'primary'),btn('cancel',t('취소','Cancel'))));if(s.saved)body+=info(t('예시 저장 완료. 일반 기억과 Hide는 변경되지 않았습니다.','Sample saved. Regular memories and Hide remain unchanged.'))}
 shell(root,t('수집 및 사이드 프롬프트','Collection and side prompts'),tabs+body)}
 bind(root,s,draw,a=>{if(a.startsWith('tab:'))s.tab=a.split(':')[1];else if(a==='run'){s.review=true;s.saved=false;s.preview=s.diary?'I finally told Avery how I felt.':'“We can start over.”'}else if(a==='save'){s.saved=true;s.review=false}else if(a==='cancel')s.review=false;draw()})
}
function npc(root){
 let s={book:'none',autoLink:true,autoRun:false,mode:'vector',name:'NPC - Avery',stage:'setup',selected:true,saved:false};
 function draw(){let body=box(t('NPC 관리 (선택)','NPC management (optional)'),row(t('NPC 로어북','NPC lorebook'),sel('book',[['none',t('미지정','Unassigned')],['existing','NPC - Avery'],['new',t('새 로어북 생성','Create a lorebook')]],s.book))+(s.book==='new'?row(t('새 책 이름','New book name'),text('name',s.name)):'')+check('autoLink',t('캐릭터 로어북 자동 연동','Auto-link character lorebook'),s.autoLink)+check('autoRun',t('NPC 기록 자동 갱신','Auto-update NPC records'),s.autoRun)+row(t('주입 방식','Injection mode'),sel('mode',modes,s.mode))+actions(btn('review',t('NPC 정리','Organize NPC records'),'primary',s.book==='none')));
 if(s.stage==='review')body+=box(t('인물별 기억 확인','Review individual NPC entries'),check('selected','Jamie',s.selected)+'<div class="mb-record-body"><p>'+t('Jamie는 두 사람의 친구이며 도서관에서 일합니다.','Jamie is a friend of the two and works at the library.')+'</p><small>'+t('Nexus의 개별 NPC 기록에서 복사하는 예시','Example of copying an individual NPC record from Nexus')+'</small></div>'+actions(btn('save',t('선택 저장','Save selected'),'primary',!s.selected),btn('cancel',t('취소','Cancel'))));
 if(s.saved)body+=info(t('예시 NPC 기록을 등록했습니다. 원본 기록은 유지됩니다.','Sample NPC record registered. The original is retained.'));
 shell(root,t('NPC 관리','NPC management'),body)}
 bind(root,s,draw,a=>{if(a==='review')s.stage='review';else if(a==='cancel')s.stage='setup';else if(a==='save'){s.stage='setup';s.saved=true;if(s.book==='new')s.book='existing'}draw()})
}
const work=[
 ['overview','🔎',t('기억 개요','Memory overview'),t('저장된 기억과 분량 확인','Inspect memories and sizes')],
 ['nexus','🧹',t('Nexus 분석 및 정리','Nexus analysis and cleanup'),t('중복 및 충돌 정리','Clean up duplicates and conflicts')],
 ['retcon','🪄',t('기억 조작','Memory revision'),t('기존 설정 수정 및 새 사건 추가','Revise memories or add events')],
 ['scene','✂️',t('Scene 정비','Scene maintenance'),t('사건 병합, 분할, 줄이기','Merge, split or shorten scenes')],
 ['inject','🗂️',t('기억 주입 변경','Change memory injection'),t('역할별 및 개별 기억 주입 방식','Bulk or individual recall modes')],
 ['undo-collect','↩',t('마지막 수집 되돌리기','Undo latest collection'),t('최근 수집 및 Hide 복원','Restore the latest collection and Hide')],
 ['undo-work','↩',t('정비 변경 되돌리기','Undo workshop changes'),t('이전 정비 이력에서 복원','Restore a workshop history entry')],
 ['skip','📝',t('요약 건너뛸 구간 등록','Register ranges to skip'),t('이미 저장한 원문 범위 지정','Register source ranges already saved')]
];
function workshop(root){
 let s={screen:'home',stage:'input',request:'',sceneOp:'shorten',sceneChoice:'13',language:'original',c1:true,c2:true,c3:false,edit1:false,edit2:false,edit3:false,a1:'They never traveled together.',a2:'They celebrated a birthday together before their first date.',a3:'They made a promise to spend future birthdays together.',modeCore:'constant',modeCurrent:'constant',modeAnchor:'vector',modeScene:'constant',modeOld:'vector',skip:'0-18, 22-25',history:'1',notice:'',applied:0,sceneTotal:13};
 const cfg=()=>work.find(x=>x[0]===s.screen);
 const retconProposals=[
  ['c1','a1',t('기존 기억 수정','Revise existing memory'),t('Core / 여행에 대한 기억','Core / Travel memory'),'They traveled together last summer.','두 사람은 여행을 함께한 적이 없습니다.'],
  ['c2','a2',t('새 Scene 추가','Add a scene'),t('Scene / 첫 데이트 전 생일','Scene / Birthday before the first date'),'—','첫 데이트 전에 두 사람은 함께 생일을 보냈습니다.'],
  ['c3','a3',t('Nexus 갱신','Update Nexus'),t('Anchor / 약속','Anchor / Promise'),'They had not made this promise.','앞으로 생일을 함께 보내기로 약속했습니다.']
 ];
 const cleanupProposals=[
 ['c1','a1',t('중복 통합','Merge duplicate'),t('Core / 오랜 친구','Core / Longtime friends'),'Avery and the user are longtime friends. They have been friends for a long time.','두 사람은 오랜 친구입니다.'],
 ['c2','a2',t('현재 상태 갱신','Update continuity'),t('Current / 현재 관계','Current / Current relationship'),'They are still arguing, despite having reconciled.','두 사람은 최근 오해를 풀고 화해했습니다.'],
 ['c3','a3',t('Anchor로 이동','Move to Anchor'),t('Core / 생일 사건','Core / Birthday event'),'They once celebrated a birthday together.','함께 보낸 생일을 개별 장기 기억으로 보관합니다.']
 ];
 const sceneProposals=()=>s.sceneOp==='merge'?[
 ['c1','a1',t('사건 병합','Merge scenes'),t('Scene 12 + 13 / 다툼과 화해','Scene 12 + 13 / Argument and reconciliation'),'Scene 12: They argued. Scene 13: They reconciled.','Timeline: 3일차 / Scene: 두 사람은 다투었으나 오해를 풀었다. / Result: 솔직하게 이야기하기로 약속했다.']
 ]:s.sceneOp==='split'?[
 ['c1','a1',t('사건 분할','Split scene'),t('Scene '+s.sceneChoice+' / 첫 사건','Scene '+s.sceneChoice+' / First event'),'One combined event.','Timeline: 저녁 / Scene: 오해가 생겨 두 사람이 다투었다. / Result: 서로의 마음을 확인할 필요가 생겼다.'],
 ['c2','a2',t('새 Scene','New scene'),t('Scene / 이어진 사건','Scene / Following event'),'—','Timeline: 같은 날 밤 / Scene: 두 사람이 사과했다. / Result: 화해했다.']
 ]:[
 ['c1','a1',t('Scene 본문 줄이기','Shorten scene body'),t('Scene '+s.sceneChoice+' / 사건 정비','Scene '+s.sceneChoice+' / Maintenance'),'The two spent a long time discussing what happened, apologizing and explaining each misunderstanding.','두 사람은 서로의 오해를 설명하고 사과한 뒤 화해했다.']
 ];
 const proposals=()=>s.screen==='nexus'?cleanupProposals:s.screen==='scene'?sceneProposals():retconProposals;
 function review(){
  const proposed=proposals();let n=proposed.filter(([c])=>s[c]).length;
  return '<div class="mb-review-head"><strong>'+t('변경 제안','Proposed changes')+'</strong>'+btn('language',s.language==='original'?t('번역','Translation'):t('원문','Original'),'quiet')+'</div>'+check('all',t('모두 선택','Select all'),n===proposed.length)+proposed.map(([c,a,k,h,b,translation],i)=>'<div class="mb-proposal"><div class="mb-proposal-head">'+check(c,h,s[c])+'<span class="mb-role">'+e(k)+'</span></div><details class="mb-record"'+(i===0||s['edit'+(i+1)]?' open':'')+'><summary>'+t('변경 이유 / 이전 / 이후','Reason / Before / After')+'</summary><div class="mb-record-body"><small>'+t('변경 이유','Reason')+'</small><p>'+e(k)+'</p><small>'+t('이전','Before')+'</small><p>'+e(b)+'</p><small>'+t('이후','After')+'</small>'+(s['edit'+(i+1)]?area(a,s[a]):'<p>'+e(s.language==='translation'&&!s['changed'+a]?translation:s[a])+'</p>')+btn('edit:'+String(i+1),s['edit'+(i+1)]?t('편집 완료','Done editing'):t('편집','Edit'),'quiet')+'</div></details></div>').join('')+actions(btn('apply',t('선택한 변경 '+n+'개 적용','Apply '+n+' selected changes'),'primary',n===0),btn('home',t('취소','Cancel')));}
 function draw(){
  let body='';
  if(s.screen==='home'){body='<div class="mb-work-grid">'+work.map(([id,ic,n,d])=>'<button data-mb="open:'+id+'"><span>'+ic+'</span><span><strong>'+e(n)+'</strong><small>'+e(d)+'</small></span><span>›</span></button>').join('')+'</div>'+(s.notice?info(s.notice):'');}
  else if(s.screen==='overview'){body='<div class="mb-summary-strip"><span>Scene<strong>'+s.sceneTotal+'</strong></span><span>'+t('상시 Scene','Always-on')+'<strong>3</strong></span><span>Nexus<strong>4</strong></span></div>'+['Core Memory','Current Continuity','Anchor','NPC'].map((r,i)=>'<details class="mb-record"><summary><strong>'+r+'</strong><small>'+[420,275,181,96][i]+' '+t('단어','words')+'</small></summary><div class="mb-record-body">'+e([t('두 사람은 오랜 친구입니다.','They are longtime friends.'),t('최근 오해를 풀었습니다.','They recently reconciled.'),t('함께 보낸 생일을 기억합니다.','They remember a birthday together.'),t('Jamie는 도서관에서 일합니다.','Jamie works at the library.')][i])+'</div></details>').join('')+info(t('읽기 전용입니다.','Read-only.'));}
  else if(s.screen==='retcon'||s.screen==='nexus'||s.screen==='scene'){
   if(s.stage==='review')body=review();else if(s.screen==='retcon'){body=box(t('기억 조작 요청','Memory revision request'),area('request',s.request,t('예: 첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.','Example: Add a birthday memory before their first date.'))+'<div class="mb-example-buttons">'+btn('example:revise',t('설정 수정','Revise facts'),'quiet')+btn('example:add',t('사건 추가','Add an event'),'quiet')+btn('example:time',t('타임스킵','Time skip'),'quiet')+'</div>'+info(t('원래 채팅은 변경하지 않습니다. 미리보기는 고정된 예시 제안을 사용합니다.','The original chat is not changed. The preview uses fixed sample proposals.'))+actions(btn('analyze',t('기억 분석하기 (예시)','Analyze memories (example)'),'primary')))}
   else if(s.screen==='nexus'){body=box(t('Nexus 분석 및 정리','Nexus cleanup'),'<div class="mb-list-line"><span>Core Memory</span><small>420 '+t('단어','words')+'</small></div><div class="mb-list-line"><span>Current Continuity</span><small>275 '+t('단어','words')+'</small></div>'+info(t('활성 Nexus 기억의 중복과 충돌을 분석합니다. 채팅 원문은 보내지 않습니다.','Analyzes active Nexus records for duplicates and conflicts, without sending the chat source.'))+actions(btn('analyze',t('분석 예시 보기','View sample analysis'),'primary')))}
   else{body=box(t('Scene 정비','Scene maintenance'),row(t('작업','Operation'),sel('sceneOp',[['merge',t('Scene 병합','Merge scenes')],['split',t('Scene 분할','Split scene')],['shorten',t('사건 줄이기','Shorten scene')]],s.sceneOp))+row(t('대상 Scene (예시)','Target scene (example)'),sel('sceneChoice',[['13','Scene 13 / '+t('화해','Reconciliation')],['12','Scene 12 / '+t('다툼','Argument')]],s.sceneChoice))+info(t('선택한 사건에 대한 변경안을 검토한 뒤 적용합니다.','Review the proposed changes before applying them.'))+actions(btn('analyze',t('변경안 예시 보기','View sample proposal'),'primary')))}
  }
  else if(s.screen==='inject'){body=box('Nexus',row('Core Memory',sel('modeCore',modes,s.modeCore))+row('Current Continuity',sel('modeCurrent',modes,s.modeCurrent))+row('Anchor',sel('modeAnchor',modes,s.modeAnchor)))+box('Memory',row('Scene 13 / '+t('화해','Reconciliation'),sel('modeScene',modes,s.modeScene))+row('Scene 5 / '+t('첫 만남','First meeting'),sel('modeOld',modes,s.modeOld)))+info(t('기억 본문은 수정하지 않습니다. 직접 지정한 주입 방식이 우선합니다.','Memory contents are unchanged. Explicit recall choices take precedence.'))+actions(btn('apply-direct',t('선택한 변경 저장 (예시)','Save changes (example)'),'primary'));}
  else if(s.screen==='undo-collect'||s.screen==='undo-work'){body=box(t('복원 검토','Review restoration'),s.screen==='undo-work'?row(t('작업 이력 (예시)','History (example)'),sel('history',[['1',t('기억 조작 / 변경 2건','Memory revision / 2 changes')],['2',t('Scene 정비 / 변경 1건','Scene maintenance / 1 change')]],s.history)):'<div class="mb-list-line"><span>'+t('마지막 수집','Latest collection')+'</span><strong>Scene 13</strong></div>'+info(t('해당 수집으로 숨긴 메시지도 복원합니다.','Messages hidden by the collection are restored.')))+info(t('AI 요청 없이 복원합니다. 실제 환경에서는 이후 변경에 따라 제한될 수 있습니다.','Restores without an AI request. Later changes may restrict restoration in the actual extension.'))+actions(btn('restore',t('복원 (예시)','Restore (example)'),'primary'),btn('home',t('취소','Cancel')))}
  else if(s.screen==='skip'){body=box(t('이미 저장한 메시지 범위','Already saved message ranges'),row(t('범위','Ranges'),text('skip',s.skip,'0-18, 22-25'))+info(t('원문 범위를 등록해 중복 수집을 피합니다. 새 기억을 만들거나 Hide를 변경하지 않습니다.','Registers source ranges to avoid duplicate collection. Does not create memories or change Hide.'))+actions(btn('apply-direct',t('등록 (예시)','Register (example)'),'primary'),btn('home',t('취소','Cancel'))))}
  shell(root,s.screen==='home'?t('기억 정비소','Memory Workshop'):cfg()[2],body,s.screen!=='home')
 }
 function act(a){if(a.startsWith('open:')){s.screen=a.split(':')[1];s.stage='input';s.notice=''}else if(a==='home'){s.screen='home';s.stage='input'}else if(a.startsWith('example:')){s.request=({revise:t('두 사람은 함께 여행한 적 없다는 설정으로 바꿔줘.','Change the story so they have never traveled together.'),add:t('첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.','Add a birthday before their first date.'),time:t('앞으로 5년간의 중요한 기억을 추가해줘.','Add important memories for the next five years.')})[a.split(':')[1]]}else if(a==='analyze'){s.stage='review';s.language='original';s.c1=true;s.c2=proposals().length>1;s.c3=false;for(let i=1;i<=3;i++){s['edit'+i]=false;s['changeda'+i]=false;}if(s.screen==='nexus'){s.a1='They are longtime friends.';s.a2='They recently reconciled.';s.a3='Move the birthday event to Anchor.'}else if(s.screen==='scene'){s.a1=s.sceneOp==='merge'?'Timeline: Day 3 / Scene: They argued and reconciled. / Result: They agreed to talk openly.':s.sceneOp==='split'?'Timeline: Evening / Scene: A misunderstanding caused an argument. / Result: They need to talk.':'The two explained their misunderstanding, apologized and reconciled.';s.a2='Timeline: Later that night / Scene: Both apologized. / Result: They reconciled.'}else{s.a1='They never traveled together.';s.a2='They celebrated a birthday together before their first date.';s.a3='They made a promise to spend future birthdays together.'}}
 else if(a==='language')s.language=s.language==='original'?'translation':'original';else if(a.startsWith('edit:')){let n=a.split(':')[1];s['edit'+n]=!s['edit'+n];if(!s['edit'+n])s['changeda'+n]=true}
 else if(a==='apply'||a==='apply-direct'||a==='restore'){s.applied++;s.notice=a==='restore'?t('예시 복원 완료.','Sample restoration complete.'):t('선택한 예시 변경을 반영했습니다. 실제 기억은 변경되지 않습니다.','Sample changes applied. Actual memories are unchanged.');s.screen='home';s.stage='input'}draw()}
 root.addEventListener('change',ev=>{if(ev.target.dataset.mbf==='all'){s.c1=s.c2=s.c3=ev.target.checked}});
 bind(root,s,draw,act)
}
function stats(root){
 let s={view:'recent',cleared:false,confirm:false};
 function draw(){let body='<div class="mb-tabs">'+[['recent',t('최근 수집','Recent collections')],['usage',t('AI 사용량','AI usage')],['recovery',t('복구','Recovery')]].map(([id,n])=>'<button data-mb="tab:'+id+'" aria-pressed="'+(s.view===id)+'">'+e(n)+'</button>').join('')+'</div>';
 if(s.view==='recent')body=s.cleared?body+info(t('예시 통계가 없습니다.','No sample statistics.')):body+'<div class="mb-summary-strip"><span>'+t('저장 성공','Saved')+'<strong>3</strong></span><span>'+t('AI 요청','AI requests')+'<strong>4</strong></span><span>'+t('새 Scene','New scenes')+'<strong>4</strong></span></div>'+box(t('최근 수집 기록 (예시)','Recent collections (sample)'),[13,12,11].map((n,i)=>'<details class="mb-record"><summary><strong>Scene '+n+'</strong><small>'+t('저장 성공','Saved')+'</small></summary><div class="mb-record-body">'+t('소요 시간','Duration')+': '+[24,18,31][i]+'s<br>'+t('AI 요청','AI requests')+': '+(i===1?2:1)+'</div></details>').join(''));
 else if(s.view==='usage')body+=s.cleared?info(t('예시 통계가 없습니다.','No sample statistics.')):box(t('최근 수집 AI 사용량 (예시)','Sample collection AI usage'),'<div class="mb-summary-strip"><span>'+t('입력','Input')+'<strong>24,100</strong></span><span>'+t('출력','Output')+'<strong>1,560</strong></span><span>'+t('캐시','Cache')+'<strong>8,000</strong></span></div>'+info(t('캐시 토큰은 중복 합산하지 않습니다. 실제 비용은 공급자에 따라 다릅니다.','Cached tokens are not double-counted. Actual cost depends on the provider.')));
 else body+=box(t('저장 복구','Save recovery'),info(t('저장 성공 후 기록 또는 Hide 확인에 문제가 생긴 경우, 기억과 숨긴 메시지를 먼저 확인합니다.','If recording or Hide verification fails after a successful save, inspect the stored memories and hidden messages first.'))+btn('recover',t('복구 안내 확인 (예시)','Review recovery guidance (example)'),'primary'));
 if(s.view!=='recovery'&&!s.cleared)body+=actions(btn(s.confirm?'clear-confirm':'clear',s.confirm?t('예시 통계 삭제 확인','Confirm clearing sample stats'):t('로컬 통계 삭제 (예시)','Clear sample local stats'),'quiet'),...(s.confirm?[btn('cancel',t('취소','Cancel'))]:[]));
 shell(root,t('최근 수집 통계','Recent collection statistics'),body)}
 bind(root,s,draw,a=>{if(a.startsWith('tab:')){s.view=a.split(':')[1];s.confirm=false}else if(a==='clear')s.confirm=true;else if(a==='clear-confirm'){s.cleared=true;s.confirm=false}else if(a==='cancel')s.confirm=false;else if(a==='recover'){let x=root.querySelector('.mb-content');x.insertAdjacentHTML('beforeend',info(t('기억 정비소의 마지막 수집 되돌리기에서 중단된 복원을 다시 시도할 수 있습니다.','Retry an interrupted rollback in Memory Workshop.')));return}draw()})
}
document.querySelectorAll('[data-showcase^="memory-"]').forEach(root=>{const fn={'memory-collect':collection,'memory-side':side,'memory-npc':npc,'memory-workshop':workshop,'memory-stats':stats}[root.dataset.showcase];if(fn)fn(root)});
})();
