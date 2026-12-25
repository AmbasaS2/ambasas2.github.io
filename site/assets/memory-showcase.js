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
const companionRow=(n,label,checked,description)=>'<div class="mb-companion"><div class="mb-companion-line">'+check(n,label,checked)+'<button type="button" class="mb-companion-info" data-mb="companion-info:'+n+'" aria-label="'+e(label)+'" aria-expanded="false">ⓘ</button></div><p data-companion-help="'+n+'" hidden>'+e(description)+'</p></div>';
const box=(h,b)=>'<section class="mb-box"><h5>'+e(h)+'</h5>'+b+'</section>';
const info=s=>'<div class="mb-info">'+e(s)+'</div>';
const actions=(...xs)=>'<div class="mb-actions">'+xs.join('')+'</div>';
const modes=[['constant',t('🔵 상시','🔵 Always on')],['keyword',t('🟢 키워드','🟢 Keywords')],['vector',t('🔗 벡터','🔗 Vector')],['disabled',t('⊘ 미주입','⊘ No injection')]];
function shell(root,title,body,back=false){
 root.innerHTML='<div class="mb-frame"><div class="mb-header"><strong>'+e(title)+'</strong>'+(back?btn('home',t('← 뒤로','← Back'),'quiet'):'')+'</div><div class="mb-content">'+body+'</div></div>';
}
function bind(root,s,draw,act){
 root.addEventListener('click',ev=>{const b=ev.target.closest('[data-mb]');if(!b||b.disabled)return;if(b.dataset.mb.startsWith('launch:'))launch(root,b.dataset.mb.slice(7));else act(b.dataset.mb,ev)});
 root.addEventListener('input',ev=>{let x=ev.target,n=x.dataset.mbf;if(!n)return;if(x.type==='checkbox')s[n]=x.checked;else s[n]=x.value;});
 root.addEventListener('change',ev=>{let x=ev.target,n=x.dataset.mbf;if(!n)return;if(x.type==='checkbox')s[n]=x.checked;else s[n]=x.value;if(x.dataset.kind)rememberPick(root,x);if(x.dataset.mbf==='runPreset')return;if(x.tagName==='SELECT'||x.type==='checkbox')draw()});
 draw();
}

const preset=root=>root.dataset.memoryPreview||'';
const profiles=[['default',t('기본 연결 프로필','Default connection profile')],['remus','Claude - RP'],['memory','Gemini - Memory']];
const promptNames=[['default',t('디폴트 (분량 제한 없음)','Default (unlimited length)')],['dense',t('밀도형 (목표치 520단어)','Dense (520-word target)')],['compact',t('압축형 (목표치 320단어)','Compact (320-word target)')],['core',t('핵심형 (목표치 170단어)','Essential (170-word target)')]];
const value=(l,v)=>'<div class="mb-list-line"><span>'+e(l)+'</span><strong>'+e(v)+'</strong></div>';
const drawer=(title,body,open=false,status='')=>'<details class="mb-native-drawer"'+(open?' open':'')+'><summary><strong>'+e(title)+'</strong><small>'+e(status)+'</small><span class="mb-chevron">⌄</span></summary><div class="mb-native-inner">'+body+'</div></details>';
const help=body=>'<details class="mb-native-help"><summary aria-label="'+t('도움말','Help')+'">ⓘ</summary><p>'+e(body)+'</p></details>';
const tab=(a,l,active)=>'<button type="button" data-mb="'+e(a)+'" aria-pressed="'+String(active)+'">'+e(l)+'</button>';
const primary=(a,l,disabled=false)=>btn(a,l,'primary',disabled);
const save=()=>t('저장','Save'),cancel=()=>t('취소','Cancel'),close=()=>t('닫기','Close');
const actualTitle=t('게으름뱅이 메모리북','Memory Books (Sloth)');
const sceneRows=[
 {name:'001 - The red letter',ko:'001 - 붉은 편지',range:'#120–#130',en:'**Timeline:** 1977, October 15, evening.\n\n**Scene:** Remus found an unsigned red letter in the library and brought it to the common room. Sirius recognized the seal; they decided not to open it until the others returned.\n\n**Result:** The letter was kept in Remus’s bag.',kr:'**Timeline:** 1977년 10월 15일 저녁.\n\n**Scene:** 리무스는 도서관에서 서명 없는 붉은 편지를 발견해 휴게실로 가져왔다. 시리우스가 봉인을 알아보았고, 다른 친구들이 돌아올 때까지 열지 않기로 했다.\n\n**Result:** 편지는 리무스의 가방에 보관했다.'},
 {name:'002 - The promise',ko:'002 - 약속',range:'#131–#141',en:'**Timeline:** Later that evening.\n\n**Scene:** Remus and the others agreed that they would investigate the letter together. Remus apologized for keeping it secret.\n\n**Result:** They promised to share clues instead of acting alone.',kr:'**Timeline:** 같은 날 밤.\n\n**Scene:** 리무스와 친구들은 함께 편지를 조사하기로 했다. 리무스는 혼자 비밀로 하려던 일을 사과했다.\n\n**Result:** 혼자 행동하지 않고 단서를 공유하기로 약속했다.'}
];
const nexusRows=[
 {name:'Core Memory',ko:'Core Memory',en:'Remus and his friends trust each other. They agreed to share important clues before investigating a mystery.',kr:'리무스와 친구들은 서로를 신뢰한다. 수수께끼를 조사하기 전 중요한 단서를 공유하기로 약속했다.'},
 {name:'Current Continuity',ko:'Current Continuity',en:'An unopened red letter is in Remus’s bag. The group plans to investigate its seal.',kr:'개봉하지 않은 붉은 편지가 리무스의 가방에 있다. 일행은 봉인을 조사할 예정이다.'},
 {name:'Anchor — The first meeting',ko:'Anchor — 첫 만남',en:'They met in the Hogwarts library.',kr:'호그와트 도서관에서 처음 만났다.'},
 {name:'NPC — Sirius Black',ko:'NPC — 시리우스 블랙',en:'Sirius Black recognized the seal on the letter.',kr:'시리우스 블랙이 편지의 봉인을 알아보았다.'}
];
const markdown=s=>e(s).replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');
function memoryRecord(r,id,translated,open=false,extra=''){
 const lang=!!translated[id];return '<details class="mb-record mb-native-record" data-record="'+e(id)+'"'+(open?' open':'')+'><summary><span class="mb-record-name"><strong>'+e(lang?r.ko:r.name)+'</strong>'+(r.range?'<small>'+e(r.range)+'</small>':'')+'</span>'+btn('translate:'+id,lang?t('원문','Original'):t('번역','Translation'),'quiet')+'</summary><div class="mb-record-body">'+extra+'<p>'+markdown(lang?r.kr:r.en)+'</p></div></details>';
}
function collection(root){
 const flow=root.dataset.slothRole==='collect'?window.slothFlow:null;
 const p=preset(root), s={screen:p==='mini'?'home':p==='range'||p==='collect'?'setup':p==='review'?'review':p==='progress'?'progress':p==='start'?'start':p==='side-run'?'setup':p==='side-review'?'review':'home',kind:p==='range'?'range':p.startsWith('side-')?'side':'memory',menu:p!=='mini',range:'120-145',start:'120',from:'',request:'',saved:false,hide:true,sideDiary:true,sideQuotes:false,source:'chat',translated:{},open:{},status:'',draft:'I found a red letter with Sirius today. I am glad we agreed to share the truth.',draftKr:'오늘 시리우스와 함께 붉은 편지를 발견했다. 서로 진실을 공유하기로 약속해서 다행이다.',quote:'“We are in this together.”',confirm:false,closed:false};
 const homeMode=p==='quick';
 const config=()=>flow?.get().memory;
 const profileName=()=>profiles.find(x=>x[0]===(config()?.profile||'memory'))?.[1]||'Gemini - Memory';
 const promptName=()=>promptNames.find(x=>x[0]===(config()?.prompt||'default'))?.[1]||promptNames[0][1];
 const validBooks=()=>!config()||config().nexus==='none'||config().memory==='none'||config().nexus!==config().memory;
 const hideSpan=()=>!flow||config().hide?(flow&&Number(config().keep)>0?t('최근 '+config().keep+'개 유지','Keep '+config().keep+' recent messages'):savedSpan()):t('숨기지 않음','Do not hide');
 const title=()=>s.kind==='range'?t('구간 수집','Collect a range'):s.kind==='side'?t('사이드 프롬프트','Side Prompts'):t('기억 수집','Collect memories');
 const menu=[['memory','▣',t('기억 수집','Collect memories'),t('미수집 메시지에서 완결된 사건 찾기','Find completed events in uncollected messages')],['range','↔',t('구간 수집','Collect a range'),t('메시지 번호 또는 표시한 장면으로 선택','Choose message numbers or a marked scene')],['side','⟳',t('사이드 프롬프트','Side Prompts'),t('선택한 프롬프트만 실행','Run selected prompts only')],['start','⚑',t('수집 시작점 지정','Set collection start'),t('이전 메시지를 수집 범위에서 제외','Exclude earlier messages')],['clear','▱',t('수집 시작점 해제','Clear collection start'),t('수동 시작점만 해제','Clear the manual start only')]];
 const ranges=()=>{let m=s.range.trim().match(/^(\d+)\s*[-–—]\s*(\d+)$/);if(!m||+m[1]>+m[2]||+m[1]<120||+m[2]>145)return null;return [+m[1],+m[2]]};
 const count=()=>{let r=ranges();return r?r[1]-r[0]+1:0};
 const eligibleScenes=()=>{let r=ranges();if(!r)return [];return sceneRows.filter((_,i)=>i===0?r[0]<=120&&r[1]>=130:r[0]<=131&&r[1]>=141)};
 const savedMessages=()=>eligibleScenes().reduce((n,r)=>n+(r===sceneRows[0]?11:11),0);
 const remaining=()=>Math.max(0,count()-savedMessages());
 const savedSpan=()=>eligibleScenes().length===2?'#120–#141':eligibleScenes()[0]?.range||'—';
 const rangeLabel=()=>{let r=ranges();return r?'#'+r[0]+'–#'+r[1]:'—'};
 const input=()=>'<div class="mb-inputbar"><span class="mb-input-placeholder">'+t('메시지 입력…','Type a message…')+'</span>'+btn('menu','📕','quiet')+'<span>➤</span></div>';
 function mini(busy=false){
 return '<div class="mb-mini-wrap"><div class="mb-mini-native"><div class="mb-mini-head"><strong>'+t('메모리북','Memory Books')+'</strong><small>'+t('미수집 ','Uncollected ')+(s.saved?4:26)+t('개','')+'</small></div>'+(busy?'<div class="mb-progress"><div><strong>'+t('기억 작성 중','Writing memories')+'</strong><small>12s</small>'+btn('cancel','×','quiet')+'</div><progress max="100" value="58"></progress>'+btn('finish',t('수집 내용 확인','Review collected memories'),'quiet')+'</div>':menu.map(([id,icon,l,h])=>'<button type="button" class="mb-mini-item" data-mb="'+id+'"><span>'+icon+'</span><span><strong>'+e(l)+'</strong><small>'+e(h)+'</small></span></button>').join(''))+(s.from?'<small class="mb-mini-footer">'+t('수집 시작점: ','Collection start: ')+e(s.from)+t('번','')+'</small>':'')+'</div></div>';
 }
 function rememberOpen(){root.querySelectorAll('[data-record]').forEach(n=>s.open[n.dataset.record]=n.open)}
 function draw(){
  let body='',head=actualTitle;
  if(s.screen==='home'){
   if(homeMode){body='<div class="mb-mode-line"><strong>'+t('사용 모드','Usage mode')+'</strong><span>For 게으름뱅이</span></div><div class="mb-tabs">'+tab('menu','For 게으름뱅이',true)+tab('original',t('기존 메모리북','Original Memory Books'),false)+'</div>'+box(t('미수집 메시지','Uncollected messages'),'<div class="mb-reading"><small>'+(s.saved?'#142–#145':'#120–#145')+'</small><strong>'+(s.saved?4:26)+'</strong><span>'+t('개','messages')+'</span></div><small>'+t('캐릭터 공용 기억','Character-shared memory')+'</small>')+box(t('수동 수집','Manual collection'),actions(primary('memory',t('기억 수집','Collect memories')),btn('range',t('구간 수집','Collect a range')),btn('side',t('사이드 프롬프트','Side Prompts'))))+box(t('현재 기억','Current memories'),value('Nexus','Nexus - Remus')+value('Memory','Memory - Remus')+value(t('최근 저장','Last saved'),s.saved?'#141':'#119')+value(t('수집 AI','Collection AI'),'Gemini - Memory'))+drawer(t('로어북 준비','Lorebook setup'),value('Nexus','Nexus - Remus')+value('Memory','Memory - Remus'),false,t('2권 연결','2 books linked'))+drawer(t('수집 설정','Collection settings'),value(t('수집 AI','Collection AI'),'Gemini - Memory')+picker('summary'),false,'Gemini - Memory')+drawer(t('자동 수집','Automatic collection'),info(t('꺼짐','Off')),false,t('꺼짐','Off'))+drawer(t('사이드 프롬프트','Side Prompts'),actions(icon('launch:side','edit',kinds.side+' · '+manager),btn('side',t('사이드 프롬프트 실행','Run Side Prompts'))),false)+launchers();
   }else{body=(s.menu?mini():'')+input();head=t('채팅 입력창','Chat input')}
   if(s.status)body+=info(s.status);
  }else if(s.screen==='start'){
   head=t('수집 시작점 지정','Set collection start');
   body=info(t('이전 메시지를 수집 완료로 기록하거나 숨기지 않습니다.','Earlier messages are not marked collected or hidden.'))+row(t('시작 메시지 번호','Start message number'),number('start',s.start,0,145))+actions(primary('start-save',t('지정','Set')),btn('home',cancel()));
  }else if(s.screen==='setup'){
   head=title();
   if(s.kind==='side'){
    body=box(t('원문 범위','Source'),'<div class="mb-tabs">'+tab('source:chat',t('채팅 메시지 범위','Chat message range'),s.source==='chat')+tab('source:scene',t('저장된 Scene','Saved Scene'),s.source==='scene')+'</div>'+(s.source==='chat'?row(t('메시지 범위','Message range'),text('range',s.range)):row('Scene',sel('scene',[['1',sceneRows[0].name],['2',sceneRows[1].name]],s.scene||'1'))))+box(t('실행할 프롬프트','Prompts to run'),check('sideDiary','Diary',s.sideDiary)+check('sideQuotes','Memorable Quotes',s.sideQuotes))+actions(primary('review',t('실행','Run'),!s.sideDiary&&!s.sideQuotes),btn('home',cancel()));
   }else{
    body='<section class="mb-native-range"><div class="mb-range-head"><span><small>'+t('수집할 메시지','Messages to collect')+'</small><strong data-range-value>'+e(rangeLabel())+'</strong></span><span class="mb-role" data-range-count>'+count()+t('개',' messages')+'</span></div>'+(s.kind==='range'?row(t('메시지 범위','Message ranges'),text('range',s.range,'120-145'))+btn('marked',t('표시한 장면 사용','Use marked scene')+' #120–#145','quiet'):'')+'<small>'+t('이미 수집한 메시지는 제외되며, 미완결 사건은 원문에 남습니다. 긴 범위는 입력 한도에 걸리기 전부터 작게 나누어 수집합니다.','Collected messages are skipped; unfinished events stay in chat. Long source ranges are split into smaller windows before reaching the input limit.')+'</small></section>'+box('',value(t('대상 로어북','Save to'),'Nexus + Memory')+value(t('수집 AI','Collection AI'),profileName())+value(t('요약 프롬프트','Summary prompt'),promptName())+value(t('최대 응답 토큰','Max response tokens'),'20,000')+value('Hide',flow&&!config().hide?t('숨기지 않음','Do not hide'):t('저장한 메시지 모두 숨김','Hide all saved messages')))+row(t('이번 수집 요청 (선택)','One-time collection request (optional)'),area('request',s.request,t('붉은 편지에 관한 대사를 남겨 주세요.','Keep the dialogue about the red letter.')))+'<small>'+t('선택한 요약 프롬프트에 추가되며, 이번 수집에만 적용됩니다.','Added to the selected prompt for this collection only.')+'</small>'+(!validBooks()?info(t('Nexus와 Memory를 서로 다른 책으로 지정하세요.','Choose distinct Nexus and Memory books.')):'')+actions(primary('review',t('기억 수집','Collect memories'),!ranges()||!validBooks()),btn('home',cancel()));
   }
  }else if(s.screen==='progress'){head=t('채팅 입력창','Chat input');body=mini(true)+input();}
  else if(s.screen==='review'){
   if(s.kind==='side'){
    head=t('사이드 프롬프트 초안 확인','Review Side Prompt drafts');
    body=(s.sideDiary?box('Diary',check('sideDiary',t('저장','Save'),true)+actions(btn('translate:draft',s.translated.draft?t('원문','Original'):t('번역','Translation'),'quiet'))+area(s.translated.draft?'draftKr':'draft',s.translated.draft?s.draftKr:s.draft)+row(t('키워드','Keywords'),text('keywords',s.keywords||'red letter, Remus'))):'')+(s.sideQuotes?box('Memorable Quotes',check('sideQuotes',t('저장','Save'),true)+area('quote',s.quote)):'')+actions(primary('save',t('선택 저장','Save selected'),!s.sideDiary&&!s.sideQuotes),btn('cancel',cancel()));
   }else{
    head=t('수집 내용 확인','Review collected memories');
    const translated=s.translated.all;
    const record=(r,id,before='')=>'<details class="mb-record mb-native-record" data-record="'+id+'"'+(s.open[id]?' open':'')+'><summary><span class="mb-record-name"><strong>'+e(translated?r.ko:r.name)+'</strong>'+(r.range?'<small>'+e(r.range)+'</small>':'')+'</span></summary><div class="mb-record-body">'+before+'<p>'+markdown(translated?r.kr:r.en)+'</p></div></details>';
    body='<div class="mb-summary-strip"><span>'+t('새 Scene','New Scenes')+'<strong>'+eligibleScenes().length+'</strong></span><span>'+t('Nexus 추가·수정','Nexus changes')+'<strong>'+(eligibleScenes().length?1:0)+'</strong></span><span>'+t('이번 범위 미수집','Remaining in range')+'<strong>'+remaining()+'</strong></span></div>'+box(t('새로운 기억','New memories'),eligibleScenes().map((r,i)=>record(r,'scene'+i)).join(''))+(eligibleScenes().length?box(t('Nexus 추가·수정','Nexus changes'),record({...nexusRows[0],ko:'핵심 기억'},'core','<small>'+t('변경 전','Before')+'</small><p>'+e(translated?'리무스와 친구들은 서로를 신뢰한다.':'Remus and his friends trust each other.')+'</p><small>'+t('변경 후','After')+'</small>')):'')+box('',value(t('저장 예정 범위','Range to save'),savedSpan())+value(t('남은 메시지','Remaining messages'),String(remaining())))+actions(primary('save',save(),!eligibleScenes().length),btn('cancel',cancel()));
   }
  }else if(s.screen==='result'){head=t('수집 결과','Collection result');body=info(s.kind==='side'?t('사이드 프롬프트 저장 완료','Side Prompts saved'):t('새 Scene '+eligibleScenes().length+'개, Nexus 1개 저장 완료','Saved '+eligibleScenes().length+' new Scenes and 1 Nexus update'))+value(t('남은 메시지','Remaining messages'),s.kind==='side'?'26':String(remaining()))+actions(primary('home',close()));}
  else if(s.screen==='original'){head=t('기존 메모리북','Original Memory Books');body=box(t('구간 지정','Set range'),row(t('메시지 범위','Message range'),text('range',s.range)))+actions(btn('home',t('뒤로','Back')));}
  if(s.confirm)body+='<section class="mb-native-confirm" role="alertdialog"><strong>'+e(s.confirm==='clear'?t('수집 시작점을 해제하시겠습니까?','Clear collection start?'):s.kind==='side'?t('사이드 프롬프트 실행을 취소하시겠습니까?','Cancel Side Prompts?'):t('기억 수집을 취소하시겠습니까?','Cancel memory collection?'))+'</strong><p>'+t('저장된 기억과 채팅 원문은 그대로 유지됩니다.','Saved memories and chat source remain unchanged.')+'</p>'+actions(primary('confirm',t('확인','Confirm')),btn('dismiss',cancel()))+'</section>';
  shell(root,head,body,false);
  if(s.screen==='review'&&s.kind!=='side'){
   const bar=root.querySelector('.mb-header');
   bar.style.flexWrap='wrap';
   bar.insertAdjacentHTML('beforeend','<div class="mb-result-top" style="display:flex;align-items:center;gap:.5rem">'+(eligibleScenes().length?btn('translate-all',s.translated.all?t('원문 보기','View original'):t('전체 번역','Translate all'),'quiet'):'')+help(t('전체 번역으로 새 Scene과 Nexus 변경안을 함께 확인하세요. 저장하면 원문이 기록되고, 취소하면 이번 수집 결과를 버립니다.','Translate all previews new Scenes and Nexus changes together. Save keeps the original text. Cancel discards this collection.'))+'</div>');
  }
 }
 bind(root,s,draw,(a,ev)=>{
  if(a==='translate-all'){rememberOpen();s.translated.all=!s.translated.all}
  else if(a.startsWith('translate:')){ev.preventDefault();ev.stopPropagation();rememberOpen();let id=a.split(':')[1];s.translated[id]=!s.translated[id]}
  else if(a==='menu'){s.menu=!s.menu}
  else if(a==='original'){s.screen='original'}
  else if(a==='home'){s.screen='home';s.confirm=false;s.menu=true}
  else if(a==='cancel'){s.confirm='cancel'}
  else if(a==='dismiss'){s.confirm=false}
  else if(a==='confirm'){if(s.confirm==='clear'){s.from='';s.status=t('수집 시작점을 해제했습니다.','Collection start cleared.')}else{s.status=t('취소했습니다. 기억과 Hide는 변경되지 않았습니다.','Canceled. Memories and Hide remain unchanged.');s.screen='home'}s.confirm=false}
  else if(a==='clear'){s.confirm='clear'}
  else if(a==='start'){s.screen='start'}
  else if(a==='start-save'){if(!/^\d+$/.test(s.start)||+s.start>145)return;s.from=s.start;s.screen='home';s.status=t('수집 시작점을 지정했습니다.','Collection start set.')}
  else if(['memory','range','side'].includes(a)){s.kind=a;s.screen='setup';s.translated={};s.open={};s.status=''}
  else if(a==='marked'){s.range='120-145'}
  else if(a.startsWith('source:')){s.source=a.split(':')[1]}
  else if(a==='review'){if(s.kind!=='side'&&(!ranges()||!validBooks()))return;s.screen=s.kind==='side'?'review':'progress';s.translated={};s.open={}}
  else if(a==='finish'){s.screen='review'}
  else if(a==='save'){if(s.kind!=='side'){if(!eligibleScenes().length||!validBooks())return;s.saved=true;if(flow)flow.saveMemories({scenes:eligibleScenes(),core:nexusRows[0],range:savedSpan(),remaining:remaining(),count:savedMessages(),hidden:hideSpan()},root)}s.screen='result'}
  draw()
 });
 if(flow)window.addEventListener('sloth-demo-update',ev=>{if(ev.detail.kind==='memory-config'&&(s.screen==='setup'||s.screen==='review'))draw()});
 root.addEventListener('input',ev=>{if(ev.target.dataset.mbf==='range'){const v=root.querySelector('[data-range-value]'),n=root.querySelector('[data-range-count]'),b=root.querySelector('[data-mb="review"]');if(v)v.textContent=rangeLabel();if(n)n.textContent=count()+t('개',' messages');if(b&&s.kind!=='side')b.disabled=!ranges()||!validBooks()}});
}
const kinds={summary:t('요약','Summary'),side:t('사이드','Side'),compress:t('압축','Compress'),merge:t('병합','Merge'),split:t('분할','Split')};
const advanced={'advanced-ai':t('AI 설정','AI'),'chat-settings':t('기억 관리','Memory'),'mini-settings':t('표시 및 알림','Display'),debug:t('디버그','Debug')};
const manager=t('프롬프트 관리','Prompt manager'),advancedTitle=t('고급 설정','Advanced settings');
const tabs=(group,labels,active)=>'<div class="mb-tabs mb-demo-tabs">'+Object.entries(labels).map(([key,label])=>tab(group+':'+key,label,key===active)).join('')+'</div>';
const paths={expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',edit:'M15 5l4 4M4 20l4-1L21 6l-4-4L4 15z',save:'M3 3h14l4 4v14H3zM7 3v6h9V3M7 21v-8h10v8',copy:'M14 21H4V3h11l5 5v4M14 3v6h6m-5 9h7m-3.5-3.5v7',trash:'M3 6h18m-15 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',out:'M4 14v7h16v-7M12 16V3m-5 5 5-5 5 5',in:'M4 14v7h16v-7M12 3v13m-5-5 5 5 5-5',close:'M5 5l14 14M19 5 5 19'};
const icon=(a,g,l,disabled=false)=>'<button type="button" class="mb-tool" data-mb="'+a+'" title="'+e(l)+'" aria-label="'+e(l)+'"'+(disabled?' disabled':'')+'>'+(paths[g]?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[g]+'"/></svg>':g)+'</button>';
const launchers=(page='advanced-ai')=>'<div class="mb-launch">'+btn('launch:summary',manager)+btn('launch:'+page,advancedTitle)+'</div>';
const presetURL=new URL('memory-presets.mjs?v=109',document.currentScript.src||document.baseURI).href;
let library,serial=0;
const selected={summary:'default',side:'diary',compress:'default',merge:'default',split:'default'};
const runPicks=new WeakMap(),practice={};
const options=k=>library?library[k].map(x=>[x.id,x.name]):k==='summary'?promptNames:[['default',t('기본 프롬프트','Default prompt')]];
function picker(k,root){
 const op=!!root, label=op?kinds[k]+t(' · 이번 작업',' · This run'):t('요약 프롬프트','Summary prompt');
 return '<div class="mb-pick"><span>'+label+'</span>'+sel(op?'runPreset':'prompt',options(k),runPicks.get(root)?.[k]||selected[k]).replace('<select','<select data-kind="'+k+'" aria-label="'+label+'"')+icon('launch:'+k,op?'⚙':'edit',kinds[k]+' · '+manager)+'</div>';
}
function rememberPick(root,x){
 const k=x.dataset.kind;if(!k)return;
 if(x.dataset.mbf==='runPreset')runPicks.set(root,{...runPicks.get(root),[k]:x.value});
 else selected[k]=x.value;
}
function modal(host,title,type){
 const dlg=document.createElement('dialog');
 dlg.className='mb-float';dlg.dataset.float=type;dlg.setAttribute('aria-label',title);
 dlg.innerHTML='<div class="mb-float-head"><strong>'+e(title)+'</strong>'+icon('dismiss','close',close())+'</div><div class="mb-float-body" tabindex="-1"></div>';
 const body=dlg.lastElementChild,trigger=document.activeElement;
 for(const ev of ['click','input','change','cancel'])dlg.addEventListener(ev,x=>x.stopPropagation());
 dlg.oncancel=ev=>{ev.preventDefault();dlg.exit()};
 dlg.onclick=ev=>{if(ev.target.closest('[data-mb="dismiss"]'))dlg.exit()};
 dlg.exit=()=>dlg.close();
 dlg.onclose=()=>{dlg.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});dlg.afterClose?.()};
 host.append(dlg);dlg.showModal();body.focus({preventScroll:true});
 return {dlg,body};
}
function launch(host,start){
 const root=host.closest('[data-memory-preview]');
 if(!kinds[start]){
   const {dlg,body}=modal(root,advancedTitle,'advanced');
   settings(body,start);
   return;
 }
 const {dlg,body}=modal(root,manager,'manager');
 body.textContent=t('불러오는 중…','Loading…');
 import(presetURL).then(({default:data})=>{
  if(!dlg.open)return;
  if(!library){
   library={summary:promptNames.map(([id,name],i)=>({id,name:ko?'🦥 '+name:'🦥 '+['Default (no length limit)','Dense (target 520 words)','Compact (target 320 words)','Essential (target 170 words)'][i],text:data.summary[i]})),side:data.side.map((x,i)=>({...x,id:i?'quotes':'diary'}))};
   for(const [k,text] of Object.entries(data.scene))library[k]=[{id:'default',name:t('기본 프롬프트','Default prompt'),text}];
  }
  openEditor(root,dlg,body,start);
 }).catch(err=>{console.error(err);body.textContent=t('기본 프롬프트를 불러오지 못했습니다.','Could not load presets.')});
}
function openEditor(root,dlg,body,start){
 const oneRun=!!root.querySelector('[data-mbf="runPreset"]'),chosen={...selected,...(oneRun?runPicks.get(root):{})};
 let kind=start,record,draft;
 const formats={summary:'{"events":[{"title":"…","complete":true,"reason":"…","segments":[[1,2]],"timeline":"Unknown","scene":"…","result":"…","keywords":["…"]},{"title":"…","complete":false,"reason":"…","segments":[[2,3]]}],"edits":[{"uid":7,"content":"…"},{"action":"create","kind":"lt","title":"…","content":"…","keywords":["…"]}]}',compress:'{"scene":"…"}',merge:'{"title":"…","content":"…","keywords":["…"]}',split:'{"parts":[…]}'};
 const field=(id,v,rows,label,locked)=>'<textarea rows="'+rows+'" data-mbf="'+id+'" aria-label="'+e(label)+'" spellcheck="false"'+(locked?' readonly':'')+'>'+e(v)+'</textarea>';
 const instructions=t('작성 지침','Instructions'),response=t('응답 형식','Response format');
 function read(k){
  kind=k;record=library[k].find(x=>x.id===chosen[k])||library[k][0];chosen[k]=record.id;
  draft={text:record.text,format:record.format||''};draw();
 }
 function draw(){
  const locked=!record.custom;
  body.innerHTML=tabs('kind',kinds,kind)+'<div class="mb-pad"><div class="mb-toolrow"><strong>'+kinds[kind]+t(' 프롬프트',' prompt')+'</strong>'+
   icon('prompt-view','expand',t('전체 프롬프트 보기','View full prompt'))+icon('export','out',t('프롬프트 내보내기','Export prompt'))+icon('import','in',t('프롬프트 가져오기','Import prompt'))+icon('delete','trash',t('프롬프트 삭제','Delete prompt'),locked)+'</div>'+
   '<div class="mb-pick">'+sel('preset',options(kind),record.id).replace('<select','<select aria-label="'+kinds[kind]+'"')+icon('prompt-save','save',save(),locked)+icon('rename','edit',t('프롬프트 이름 변경','Rename prompt'),locked)+icon('prompt-copy','copy',t('새 프롬프트로 저장','Save as new prompt'))+'</div>'+
   field('instructions',draft.text,7,instructions,locked)+(kind==='side'?'<div class="mb-toolrow"><details class="mb-format"><summary>'+response+t(' (선택 사항)',' (optional)')+'</summary>'+field('format',draft.format,3,response,locked)+'</details>'+icon('format-view','expand',t('응답 형식 크게 보기','Expand response format'))+'</div>':'')+
   '<small role="status">'+(locked?t('기본 프롬프트 · 새 프롬프트로 저장한 뒤 수정하세요.','Built-in · Save a new copy to edit.'):t('연습용 사본 · 새로고침하면 초기화됩니다.','Practice copy · Resets on reload.'))+'</small></div>';
 }
 const status=msg=>body.querySelector('[role=status]').textContent=msg;
 function commit(){
   if(!draft.text.trim()){status(t('작성 지침을 입력하세요.','Enter instructions.'));return false}
   Object.assign(record,draft);status(t('체험용 사본을 저장했어요.','Practice copy saved.'));return true
 }
 function guard(next,closing=false){
   if(draft.text===record.text&&draft.format===(record.format||''))return next();
   const prompt=modal(dlg,t('변경사항을 저장할까요?','Save changes?'),'confirm');
   prompt.body.innerHTML=actions(primary('yes',closing?t('저장 후 닫기','Save and close'):t('저장 후 이동','Save and continue')),btn('no',closing?t('저장 없이 닫기','Discard and close'):t('저장 없이 이동','Discard changes')),btn('stay',t('계속 편집','Keep editing'),'quiet'));
   prompt.body.onclick=ev=>{const a=ev.target.closest('button')?.dataset.mb;if(!a)return;prompt.dlg.close();if(a==='no'||a==='yes'&&commit())next()};
 }
 dlg.exit=()=>guard(()=>dlg.close(),true);
 dlg.afterClose=()=>{
   if(oneRun)runPicks.set(root,{...runPicks.get(root),[start]:chosen[start]});
   else Object.assign(selected,chosen);
   document.querySelectorAll('[data-memory-preview] select[data-kind]').forEach(x=>{
     const owner=x.closest('[data-memory-preview]'),k=x.dataset.kind,run=x.dataset.mbf==='runPreset';
     const id=(run?runPicks.get(owner)?.[k]:null)||selected[k];
     x.innerHTML=options(k).map(([v,l])=>'<option value="'+e(v)+'">'+e(l)+'</option>').join('');
     x.value=library[k].some(v=>v.id===id)?id:'default';
     if(!run&&owner===root)x.dispatchEvent(new Event('change',{bubbles:true}));
   });
 };
 function expand(initial){
  const win=modal(dlg,record.name,'expanded'),state={...draft};
  const names={text:instructions,format:response,full:t('전체 프롬프트','Full prompt')};
  function show(v){
   const locked=!record.custom||v==='full'||v==='format'&&kind!=='side';
   const tokens=kind==='compress'?['{{keep_percent}}','{{target_chars}}']:['merge','split'].includes(kind)?['{{scene_count}}']:[];
   const format=kind==='side'?state.format:formats[kind],value=v==='full'?[state.text,format,kind==='summary'?'{{Message 1}}':'{{Scene}}'].join('\n\n'):v==='format'?format:state.text;
   win.body.innerHTML=tabs('view',names,v)+'<div class="mb-pad">'+(v==='text'&&tokens.length?actions(...tokens.map(x=>btn('token',x,'quiet',locked))):'')+
    field(v==='full'?'full':v==='text'?'largeText':'largeFormat',value,14,names[v],locked)+
    '<small>'+ (locked?t('읽기 전용 · 응답 구조와 전체 조합은 축약 예시입니다.','Read only · Example schema and composition are shortened.'):t('적용 후 원래 편집기에서 저장하세요.','Apply, then save in the editor.'))+'</small>'+
    actions(btn('studio-cancel',record.custom?cancel():close()),record.custom?primary('studio-apply',t('적용','Apply')):'')+'</div>';
   win.body.querySelector('textarea').oninput=ev=>{if(!locked)state[v]=ev.target.value};
  }
  win.body.onclick=ev=>{
   const b=ev.target.closest('button'),a=b?.dataset.mb;if(!a)return;
   if(a.startsWith('view:'))show(a.slice(5));
   if(a==='token'){const x=win.body.querySelector('textarea');x.setRangeText(b.textContent,x.selectionStart,x.selectionEnd,'end');state.text=x.value;x.focus()}
   if(a==='studio-cancel')win.dlg.close();
   if(a==='studio-apply'){draft=state;win.dlg.close();draw();if(initial==='format')body.querySelector('details').open=true}
  };show(initial);
 }
 function rename(copy,source=draft,name=record.name){
   const title=copy?t('새 프롬프트로 저장','Save as new prompt'):t('프롬프트 이름 변경','Rename prompt');
   const win=modal(dlg,title,'name');
   win.body.innerHTML='<form class="mb-pad"><input required maxlength="80" aria-label="'+title+'" value="'+e((name+(copy?t(' 사본',' copy'):'')).slice(0,80))+'">'+actions(btn('back',cancel()),'<button type="submit" class="mb-btn primary">'+save()+'</button>')+'</form>';
   const input=win.body.querySelector('input');input.select();
   win.body.querySelector('[data-mb="back"]').onclick=()=>win.dlg.close();
   win.body.querySelector('form').onsubmit=ev=>{ev.preventDefault();if(!input.value.trim())return;
    if(copy){const item={...source,id:'practice-'+(++serial),name:input.value.trim(),custom:true};library[kind].push(item);chosen[kind]=item.id;read(kind)}
    else{record.name=input.value.trim();draw()}win.dlg.close()};
 }
 const type=()=>({summary:'sloth-summary-prompt',side:'sloth-side-prompt'})[kind]||'sloth-scene-writing-v1';
 body.oninput=ev=>{const k=ev.target.dataset.mbf;if(record.custom&&['instructions','format'].includes(k))draft[k==='instructions'?'text':k]=ev.target.value};
 body.onchange=ev=>{if(ev.target.dataset.mbf==='preset'){const id=ev.target.value;ev.target.value=record.id;guard(()=>{chosen[kind]=id;read(kind)})}};
 body.onclick=ev=>{
  const a=ev.target.closest('button')?.dataset.mb;if(!a)return;
  if(a.startsWith('kind:')){const k=a.slice(5);if(k!==kind)guard(()=>read(k))}
  if(a==='prompt-view'||a==='format-view')expand(a==='prompt-view'?'text':'format');
  if(a==='prompt-copy')rename(true);
  if(a==='prompt-save'&&record.custom)commit();
  if(a==='rename'&&record.custom)rename(false);
  if(a==='delete'&&record.custom&&confirm(t('이 체험용 사본을 삭제할까요?','Delete this practice copy?'))){library[kind].splice(library[kind].indexOf(record),1);read(kind)}
  if(a==='export'){
    const data={format:type(),version:1,name:record.name,text:draft.text};
    if(kind==='side')data.responseFormat=draft.format;else if(kind!=='summary')data.kind=kind;
    const link=document.createElement('a');link.download='practice-'+kind+'.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  if(a==='import'){
    const file=document.createElement('input');file.type='file';file.accept='.json';
    file.onchange=async()=>{try{
      const f=file.files[0];if(!f||f.size>1000000)throw Error();
      const data=JSON.parse(await f.text());
      if(data.format!==type()||type()==='sloth-scene-writing-v1'&&data.kind!==kind||typeof data.text!=='string'||!data.text.trim()||typeof data.name!=='string')throw Error();
      guard(()=>rename(true,{text:data.text,format:kind==='side'&&typeof data.responseFormat==='string'?data.responseFormat:''},data.name));
    }catch{status(t('현재 탭과 호환되는 JSON 파일을 선택하세요.','Choose a compatible JSON file for this tab.'))}};file.click();
  }
 };
 read(kind);
}

function settings(root,initial=''){
 const flow=(initial?root.closest('[data-memory-preview]'):root).dataset.slothRole==='memory-config'?window.slothFlow:null;
 const p=initial?'advanced-ai':preset(root),s={mode:'sloth',tab:'sloth',nexus:'nexus',memory:'memory',linked:true,link:true,scope:'shared',branch:'copy',profile:'memory',verify:false,prompt:'default',nexusPosition:'0',memoryPosition:'0',orderType:'summary',orders:null,orderDraft:null,core:'constant',current:'constant',anchor:'keyword',npc:'keyword',older:'keyword',verifyAI:'default',translationAI:'default',workshopAI:'default',remember:false,max:20000,timeout:0,hide:true,keep:0,rollback:false,applyStloBudget:false,translateCollected:false,mini:true,icon:'📕',position:'left',size:14,reminder:false,interval:50,notice:'',log:false,help:'',tabBooks:'nexus',translated:{},open:{},individualCount:5,all:false,selected:{},keywords:{},individualModes:{},confirm:false};
 if(initial)Object.assign(s,practice,{notice:'',help:'',log:false});
 if(flow)Object.assign(s,flow.get().memory);
 if(!initial&&p==='prompts')s.prompt=selected.summary;
 const profile=(n)=>sel(n,profiles,s[n]);
 const bookOpts=(n)=>[['none',t('미지정','Unassigned')],['nexus','Nexus - Remus'],['memory','Memory - Remus'],...(!s.linked?[['world','Hogwarts']]:[])];
 const role=(label,k,locked=false)=>'<div class="mb-recall-row"><span>'+e(label)+'</span>'+(locked?'<span>🔵 '+t('상시','Always on')+'</span>':'<details class="mb-recall-picker"><summary>'+e((modes.find(m=>m[0]===s[k])||modes[2])[1])+' ⌄</summary><div>'+modes.filter(m=>k!=='older'||['keyword','vector'].includes(m[0])).map(([v,n])=>btn('recall:'+k+':'+v,n,'quiet')).join('')+'</div></details>')+'</div>';
 const positions=[['0',t('캐릭터 정의 앞','Before character definitions')],['1',t('캐릭터 정의 뒤','After character definitions')]];
 const injection=()=>box('Nexus',role('Core Memory','core')+role('Current Continuity','current')+role(t('앵커','Anchor'),'anchor')+(root.closest('.sl-example')?role(t('NPC / 인물 기억','NPC'),'npc'):'')+row(t('삽입 위치','Insertion position'),sel('nexusPosition',positions,s.nexusPosition)))+box('Memory',role(t('최근 Scene 3개','Latest 3 Scenes'),'recent',true)+role(t('이전 Scene','Older Scenes'),'older')+row(t('삽입 위치','Insertion position'),sel('memoryPosition',positions,s.memoryPosition)));
 const books=()=>row('Nexus',sel('nexus',bookOpts('nexus'),s.nexus))+row('Memory',sel('memory',bookOpts('memory'),s.memory))+check('linked',t('이 캐릭터와 연동된 로어북만 표시','Show only linked books'),s.linked)+check('link',t('캐릭터 로어북 자동 연동','Auto-link character lorebooks'),s.link)+(s.nexus==='none'||s.memory==='none'?info(t('첫 수집이 저장되면 부족한 로어북을 만들고 연결합니다.','Missing books are created and linked on first save.')):'')+(s.nexus!=='none'&&s.nexus===s.memory?info(t('Nexus와 Memory는 서로 다른 책을 지정하세요.','Choose different books for Nexus and Memory.')):'');
 const defaultOrders={summary:['instructions','additionalContext','previousMemories','sceneTranscript'],sidePrompt:['instructions','priorEntry','previousMemories','additionalContext','sceneText','responseFormat'],consolidation:['instructions','acceptedSummaries','previousSummary','sourceEntries']};
 const orderLabels={instructions:t('지시문','Instructions'),additionalContext:t('추가 컨텍스트','Additional context'),previousMemories:t('이전 기억','Previous memories'),sceneTranscript:t('수집할 대화','Scene transcript'),priorEntry:t('기존 항목','Prior entry'),sceneText:t('장면 본문','Scene text'),responseFormat:t('응답 형식','Response format'),acceptedSummaries:t('승인된 요약','Accepted summaries'),previousSummary:t('이전 요약','Previous summary'),sourceEntries:t('원본 항목','Source entries')};
 const orderEditor=()=>{const list=s.orderDraft[s.orderType];return box(t('요약 프롬프트 순서 설정','Prompt block order'),row(t('프롬프트 종류','Prompt type'),sel('orderType',[['summary',t('요약','Summary')],['sidePrompt',t('사이드 프롬프트','Side prompt')],['consolidation',t('기억 통합','Consolidation')]],s.orderType))+list.map((key,i)=>'<div class="mb-list-line"><span>'+e((i+1)+'. '+orderLabels[key])+'</span>'+actions(btn('order-move:'+i+':-1','↑','quiet',i===0),btn('order-move:'+i+':1','↓','quiet',i===list.length-1))+'</div>').join('')+actions(btn('order-reset',t('기본 순서','Default order'),'quiet'),btn('order-cancel',cancel(),'quiet'),primary('order-save',save()))+info(t('두 모드에 공통으로 적용됩니다.','Shared by both modes.')))};
 const advAI=()=>check('remember',t('이 채팅 수집 AI 별도 기억','Remember collection AI for this chat'),s.remember)+(s.remember?row(t('수집 AI','Collection AI'),profile('profile')):'')+row(t('요약 검증 AI','Summary verification AI'),profile('verifyAI'))+row(t('초안 번역 AI','Draft translation AI'),profile('translationAI'))+row(t('기억 정비소 AI','Memory Workshop AI'),profile('workshopAI'))+row(t('최대 응답 토큰','Max response tokens'),number('max',s.max,1))+row(t('AI 요청 타임아웃 (초)','AI request timeout (sec)'),number('timeout',s.timeout,0))+actions(btn('prompt-order',t('요약 프롬프트 순서 설정','Prompt block order')))+(s.help==='order'?orderEditor():'');
 const chatSettings=()=>check('link',t('캐릭터 로어북 자동 연동','Automatically link character lorebooks'),s.link)+check('rollback',t('메시지 삭제 시 자동 롤백','Automatic rollback on message deletion'),s.rollback)+companionRow('applyStloBudget',t('예산관리기 권장 설정 자동 적용','Apply recommended STLO settings automatically'),s.applyStloBudget,t('최초 수집 완료 후 메모리북 전용 로어북에 STLO 권장 설정을 적용합니다. 사용자가 직접 변경한 설정은 유지됩니다.','After the first collection, apply recommended STLO settings to dedicated Memory Books lorebooks. Your own settings are preserved.'))+companionRow('googlePreview',t('미리보기 Google 번역 사용','Use Google Translate for previews'),s.googlePreview,t('실제 확장에서 번역을 누르면 원문이 Google로 전송됩니다. 이 체험에서는 전송하지 않습니다.','In the extension, translating sends source text to Google. This demo sends nothing.'))+companionRow('translateCollected',t('수집된 기억 자동 번역 연동 (로북매)','Automatically translate collected memories'),s.translateCollected,t('저장 후 로어북 매니저에서 선택한 항목만 번역합니다. 원문과 번역 언어가 같으면 AI 미리보기를 재사용할 수 있습니다. Google 미리보기는 제외됩니다. 빠진 항목에는 추가 AI 요청이 발생할 수 있습니다.','After saving, Lorebook Manager translates only selected fields. It can reuse AI previews (never Google previews) when the source text and target language match. Missing fields may require additional AI requests.'))+info((s.googlePreview?t('Google 미리보기 · 원문 저장','Google preview · Save original'):t('AI 미리보기 · 원문 저장','AI preview · Save original'))+' · '+(s.translateCollected?t('로북매 설정에 따라 번역','Translate per Manager settings'):t('자동 번역 꺼짐','Auto-translation off')))+check('hide',t('/hide 처리','Hide after collection'),s.hide)+(s.hide?row(t('남길 최근 수집 메시지 수','Recent collected messages to keep'),number('keep',s.keep,0,50)):'');
 let page=initial==='branch'?'chat-settings':initial;
 const branch=()=>drawer(t('채팅별 로어북 / 분기','Chat-specific books / branching'),row(t('기억 사용 범위','Memory scope'),sel('scope',[['shared',t('캐릭터 공용 기억','Character-shared memories')],['separate',t('이 채팅에만 로어북 따로 지정','Use separate books for this chat')]],s.scope))+(s.scope==='separate'?books()+row(t('분기 채팅','Branch chat'),sel('branch',[['copy',t('원본 로어북 복사','Copy original books')],['empty',t('빈 로어북으로 시작','Start with empty books')]],s.branch))+help(t('원본 복사는 마지막 저장 시점이 일치할 때 가능합니다.','Copy requires matching last-save checkpoints.')):''),initial==='branch');
 function draw(){
  let body='',head=actualTitle;
  if(p==='mode'){
   body=row(t('사용 모드','Usage mode'),sel('mode',[['sloth','For 게으름뱅이'],['original',t('기존 메모리북','Original Memory Books')]],s.mode))+'<div class="mb-tabs">'+tab('tab:sloth','For 게으름뱅이',s.tab==='sloth')+tab('tab:original',t('기존 메모리북','Original Memory Books'),s.tab==='original')+'</div>'+(s.tab==='sloth'?box(t('미수집 메시지','Uncollected messages'),'<div class="mb-reading"><small>#120–#145</small><strong>26</strong><span>'+t('개','messages')+'</span></div>'+info(s.mode==='sloth'?t('캐릭터 공용 기억','Character-shared memory'):t('현재 사용 모드: 기존 메모리북','Active mode: Original Memory Books')))+drawer(t('로어북 준비','Lorebook setup'),books(),false,t('2권 연결','2 books linked')):box(t('기존 메모리북','Original Memory Books'),row(t('메시지 범위','Message range'),text('range',s.range||'120-145'))))+drawer(t('AI 설정','AI settings'),row(t('수집 AI','Collection AI'),profile('profile'))+row(t('최대 응답 토큰','Max response tokens'),number('max',s.max,1))+actions(btn('prompt-order',t('요약 프롬프트 순서 설정','Prompt block order')))+(s.help==='order'?orderEditor():''),true);
  }else if(p==='books'){body=drawer(t('로어북 준비','Lorebook setup'),books()+drawer(t('주입 설정','Injection settings'),injection()),true,s.nexus!=='none'&&s.memory!=='none'&&s.nexus!==s.memory?t('2권 연결','2 books linked'):'');}
  else if(p==='overview-books'){head=t('현재 기억','Current memories');body='<div class="mb-tabs">'+tab('books:nexus','🧭 Nexus',s.tabBooks==='nexus')+tab('books:memory','📕 Memory',s.tabBooks==='memory')+'</div>'+(s.tabBooks==='nexus'?nexusRows:sceneRows).map((r,i)=>memoryRecord(r,s.tabBooks+i,s.translated,s.open[s.tabBooks+i])).join('');}
  else if(p==='branch'){body=launchers('branch');}
  else if(p==='ai'){body=drawer(t('수집 설정','Collection settings'),row(t('수집에 사용할 AI','Memory collection AI'),profile('profile'))+check('verify',t('요약 검증 및 재시도','Review and retry summaries'),s.verify)+(s.verify?row(t('요약 검증 AI','Summary verification AI'),profile('verifyAI')):'')+info(s.verify?t('검증 요청이 최대 한 번 더 발생할 수 있습니다.','May make one extra review request.'):t('요약 검증 꺼짐','Summary verification off')),true,profiles.find(x=>x[0]===s.profile)?.[1]);}
  else if(p==='prompts'){body=picker('summary')+launchers();}
  else if(p==='injection'){body=drawer(t('로어북 준비','Lorebook setup'),drawer(t('주입 설정','Injection settings'),injection()+help(t('새로 만드는 항목에 적용됩니다. 기존 항목은 유지합니다.','Applies to new entries; preserves existing settings.')),true),true);}
  else if(!initial&&advanced[p])body=launchers(p);
  else if(initial){
   head=t('고급 설정','Advanced settings');
   body=tabs('advanced',advanced,page);
   if(page==='advanced-ai')body+=advAI();
   else if(page==='chat-settings')body+=chatSettings()+branch();
   else if(page==='mini-settings')body+=check('reminder',t('수집 알림','Collection reminders'),s.reminder)+(s.reminder?row(t('메시지 간격','Message interval'),number('interval',s.interval,1)):'')+ '<hr>' +check('mini',t('입력창에 표시','Show by chat input'),s.mini)+(s.mini?row(t('아이콘','Icon'),sel('icon',['📕','📖','🦥','🧠','📚','📝','🔖','⌛','💭','🧭','🪄','🗂️','🗝️','💡','⭐','🌙','🦉','🪶','✉️','🐾'].map(x=>[x,x]),s.icon))+row(t('위치','Position'),sel('position',[['left',t('왼쪽','Left')],['right',t('오른쪽','Right')]],s.position))+row(t('아이콘 크기','Icon size'),'<input type="range" min="10" max="28" data-mbf="size" value="'+e(s.size)+'">'):'')+'<div class="mb-inputbar">'+(s.mini&&s.position==='left'?'<span style="font-size:'+e(s.size)+'px">'+e(s.icon)+'</span>':'')+'<span class="mb-input-placeholder">'+t('메시지 입력…','Type a message…')+'</span>'+(s.mini&&s.position==='right'?'<span style="font-size:'+e(s.size)+'px">'+e(s.icon)+'</span>':'')+'<span>➤</span></div>';
   else body+=btn('debug',t('🐞 디버그 로그','🐞 Debug logs'))+(s.log?box(t('디버그 로그','Debug logs'),'<pre class="mb-native-log">[STMB] Collection prepared: 120–145\n[STMB] Review: 2 scenes, 1 Nexus update\n[STMB] Save verified</pre>'+actions(btn('copylog',t('로그 복사','Copy log')),btn('debug',close()))):'');}


  else if(p==='individual'){
   head=t('기억 주입 변경','Change memory injection');
   const names=['001 - The first meeting','002 - The library','003 - The map','004 - The first clue','005 - The letter','006 - The promise','007 - The common room','008 - The investigation'];
   body=drawer(t('역할별 일괄 변경','Bulk by role'),injection())+drawer(t('개별 기억','Individual memories'),box('Memory - Remus',check('all',t('전체 선택','Select all'),s.all)+value(t('선택','Selected'),String(Object.values(s.selected).filter(Boolean).length))+actions(...modes.map(([v,l])=>btn('bulk:'+v,l,'quiet')))+names.slice(0,s.individualCount).map((n,i)=>'<div class="mb-recall-entry">'+check('choose'+i,n,!!s.selected[i])+role('', 'entry'+i)+(s['entry'+i]==='keyword'?row(t('키워드','Keywords'),text('keyword'+i,s['keyword'+i]||'',t('쉼표로 구분','Separate by commas'))):'')+'</div>').join('')+actions(btn('more',t('더 보기 (+5)','Show more (+5)'),'quiet',s.individualCount>=names.length),btn('all-show',t('전체 보기','Show all'),'quiet',s.individualCount>=names.length))),true)+actions(primary('review-individual',t('변경 내용 검토','Review changes')))+(s.confirm?box(t('변경 내용 검토','Review changes'),info(t('선택한 항목의 주입 방식을 변경합니다.','Change recall for selected entries.'))+actions(primary('save-individual',save()),btn('cancel-individual',cancel()))):'');
  }

  if(s.notice)body+=info(s.notice);
  if(initial){root.innerHTML=body;Object.assign(practice,s);return}
  shell(root,head,body,false);
  const guideTopic=({injection:'mb-recall',auto:'mb-auto','side-config':'mb-auto',branch:'mb-links','chat-settings':'mb-links'})[preset(root)]||'mb-settings';
  root.querySelector('.mb-header')?.insertAdjacentHTML('beforeend',previewHelpButton(guideTopic));
 }
 root.addEventListener('change',ev=>{let k=ev.target.dataset.mbf;if(k==='all'){for(let i=0;i<8;i++)s.selected[i]=ev.target.checked}else if(k?.startsWith('choose')){s.selected[+k.slice(6)]=ev.target.checked;s.all=Object.values(s.selected).filter(Boolean).length===8}});
 bind(root,s,draw,(a,ev)=>{
  if(a.startsWith('companion-info:')){const key=a.split(':')[1],target=root.querySelector('[data-companion-help="'+key+'"]');target.hidden=!target.hidden;ev.target.closest('button').setAttribute('aria-expanded',String(!target.hidden));return}
  if(a.startsWith('tab:'))s.tab=a.split(':')[1];
  else if(a.startsWith('books:'))s.tabBooks=a.split(':')[1];
  else if(a.startsWith('translate:')){ev.preventDefault();ev.stopPropagation();root.querySelectorAll('[data-record]').forEach(n=>s.open[n.dataset.record]=n.open);let id=a.split(':')[1];s.translated[id]=!s.translated[id]}
  else if(a.startsWith('recall:')){let [,k,v]=a.split(':');s[k]=v;if(flow)flow.configureMemory({[k]:v},root);if(k.startsWith('entry'))s.selected[+k.slice(5)]=true}
  else if(a.startsWith('bulk:')){let v=a.split(':')[1];for(let i=0;i<8;i++)if(s.selected[i])s['entry'+i]=v}
  else if(a==='more')s.individualCount=Math.min(8,s.individualCount+5);
  else if(a==='all-show')s.individualCount=8;
  else if(a==='review-individual'){if(Object.keys(s.selected).some(i=>s.selected[i]&&s['entry'+i]==='keyword'&&!s['keyword'+i]?.trim()))s.notice=t('키워드를 입력하세요.','Enter keywords.');else{s.confirm=true;s.notice=''}}
  else if(a==='save-individual'){s.confirm=false;s.notice=t('주입 방식을 변경했습니다.','Injection settings updated.')}
  else if(a==='cancel-individual')s.confirm=false;
  else if(a==='prompt-order'){s.orderDraft=structuredClone(s.orders||defaultOrders);s.help='order'}
  else if(a.startsWith('order-move:')){const [,i,d]=a.split(':'),list=s.orderDraft[s.orderType],from=Number(i),to=from+Number(d);if(to>=0&&to<list.length)[list[from],list[to]]=[list[to],list[from]]}
  else if(a==='order-reset')s.orderDraft[s.orderType]=[...defaultOrders[s.orderType]];
  else if(a==='order-cancel'){s.orderDraft=null;s.help=''}
  else if(a==='order-save'){s.orders=s.orderDraft;s.orderDraft=null;s.help='';s.notice=t('프롬프트 순서를 저장했습니다.','Prompt order saved.')}

  else if(a.startsWith('advanced:')){page=a.split(':')[1];s.log=false;s.help='';s.notice=''}
  else if(a==='debug')s.log=!s.log;
  else if(a==='copylog'){navigator.clipboard?.writeText('[STMB] Collection prepared: 120–145\n[STMB] Review: 2 scenes, 1 Nexus update\n[STMB] Save verified').then(()=>{s.notice=t('로그를 복사했습니다.','Log copied.');draw()}).catch(()=>{s.notice=t('로그를 선택해서 복사하세요.','Select and copy the log.');draw()});return}
  draw()
 });
 if(initial)root.addEventListener('change',ev=>{Object.assign(practice,s);const k=ev.target.dataset.mbf;if(flow&&k)flow.configureMemory({[k]:s[k]},root.closest('[data-memory-preview]'))});
 if(flow&&!initial){root.addEventListener('change',ev=>{const k=ev.target.dataset.mbf;if(k)flow.configureMemory({[k]:s[k]},root)});window.addEventListener('sloth-demo-update',ev=>{if(ev.detail.kind==='memory-config'&&ev.detail.source!==root){Object.assign(s,flow.get().memory);draw()}})}
 root.addEventListener('input',ev=>{if(ev.target.dataset.mbf==='size'){const n=root.querySelector('.mb-inputbar span[style]');if(n)n.style.fontSize=ev.target.value+'px'}});
}
function side(root){
 const p=preset(root),s={tab:p==='side-config'?'side':'auto',auto:false,unit:'tokens',tokens:40000,messages:50,diary:false,quotes:false,diaryBook:'diary',quotesBook:'quotes',diaryMode:'disabled',quotesMode:'disabled',diaryInterval:0,quotesInterval:0,review:false,selectedDiary:true,selectedQuotes:false,preview:'I found a red letter with Sirius today.',quote:'“We are in this together.”',notice:'',open:{diary:true,quotes:false}};
 const card=(type,name)=>drawer(t('저장 및 실행 설정','Save and run settings'),row(t('저장할 로어북','Save to lorebook'),sel(type+'Book',[['diary','Diary - Remus'],['quotes','Memorable Quotes - Remus'],['new',t('첫 저장 시 로어북 생성','Create lorebook on first save')]],s[type+'Book']))+check(type,t('기억 수집 또는 설정한 트래커와 함께 실행','Include with memory collection or configured tracker'),s[type])+row(t('주입 방식','Injection mode'),'<div class="mb-icon-options">'+modes.map(([v,n])=>tab('mode:'+type+':'+v,n,s[type+'Mode']===v)).join('')+'</div>')+row(t('자동 갱신 메시지 간격','Auto-update message interval'),number(type+'Interval',s[type+'Interval'],0))+btn('reset:'+type,t('현재 메시지부터 다시 계산','Count again from current message'),'quiet',!s[type]),s.open[type],s[type+'Book']==='new'?t('첫 저장 시 생성','Create on first save'):(type==='diary'?'Diary - Remus':'Memorable Quotes - Remus'));
 function draw(){
  let body='<div class="mb-tabs">'+tab('tab:auto',t('자동 수집','Automatic collection'),s.tab==='auto')+tab('tab:side',t('사이드 프롬프트','Side Prompts'),s.tab==='side')+'</div>';
  if(s.tab==='auto')body+=drawer(t('자동 수집','Automatic collection'),check('auto',t('자동으로 기억 수집','Collect memories automatically'),s.auto)+(s.auto?row(t('수집 간격 기준','Interval unit'),sel('unit',[['tokens',t('토큰','Tokens')],['messages',t('메시지','Messages')]],s.unit))+row(t('수집 간격','Collect every'),number(s.unit,s[s.unit],1))+info(t('설정한 분량이 쌓이면 답변 종료 후 수집합니다.','Collect after a reply once the threshold is reached.')):info(t('꺼짐','Off'))),true,s.auto?t('켜짐','On'):t('꺼짐','Off'));
  else{body+=drawer(t('사이드 프롬프트','Side Prompts'),actions(icon('launch:side','edit',kinds.side+' · '+manager))+box('Diary',card('diary','Diary'))+box('Memorable Quotes',card('quotes','Memorable Quotes'))+actions(btn('run',t('사이드 프롬프트 실행','Run Side Prompts'),'primary')),true);
   if(s.review)body+=box(t('초안 확인','Review drafts'),check('selectedDiary','Diary',s.selectedDiary)+(s.selectedDiary?area('preview',s.preview):'')+check('selectedQuotes','Memorable Quotes',s.selectedQuotes)+(s.selectedQuotes?area('quote',s.quote):'')+actions(primary('save',t('선택 저장','Save selected'),!s.selectedDiary&&!s.selectedQuotes),btn('cancel',cancel())));
  }
  if(s.notice)body+=info(s.notice);
  shell(root,actualTitle,body);
 }
 bind(root,s,draw,a=>{if(a.startsWith('tab:'))s.tab=a.split(':')[1];else if(a.startsWith('mode:')){const [,k,v]=a.split(':');s[k+'Mode']=v;s.open[k]=true}else if(a.startsWith('reset:')){s.open[a.split(':')[1]]=true;s.notice=t('현재 메시지부터 간격을 다시 계산합니다.','Count the interval again from the current message.')}else if(a==='run'){s.review=true;s.notice='';s.selectedDiary=true;s.selectedQuotes=false}else if(a==='save'){s.review=false;s.notice=t('선택 저장 완료','Selected drafts saved')}else if(a==='cancel')s.review=false;draw()});
 root.addEventListener('toggle',ev=>{const ds=root.querySelectorAll('.mb-native-drawer .mb-native-drawer');const i=Array.from(ds).indexOf(ev.target);if(i>=0&&i<=1)s.open[i===0?'diary':'quotes']=ev.target.open},true);
}
function npc(root){
 let s={book:preset(root)==='npc-review'?'new':'none',autoLink:true,autoRun:false,mode:root.closest('.sl-example')?'vector':'keyword',name:'NPC - Remus',stage:preset(root)==='npc-review'?'review':'setup',selected:true,saved:false};
 function draw(){let body=box(t('NPC 관리 (선택)','NPC management (optional)'),row(t('NPC 로어북','NPC lorebook'),sel('book',[['none',t('미지정','Unassigned')],['existing','NPC - Remus'],['new',t('새 로어북 생성','Create a lorebook')]],s.book))+(s.book==='new'?row(t('새 책 이름','New book name'),text('name',s.name)):'')+check('autoLink',t('캐릭터 로어북 자동 연동','Auto-link character lorebook'),s.autoLink)+check('autoRun',t('NPC 기록 자동 갱신','Auto-update NPC records'),s.autoRun)+(s.book==='none'&&!root.closest('.sl-example')?'':row(t('주입 방식','Injection mode'),sel('mode',modes,s.mode)))+actions(btn('review',t('NPC 정리','Organize NPC records'),'primary',s.book==='none')));
 if(s.stage==='review')body+=box(t('인물별 기억 확인','Review individual NPC entries'),check('selected','Sirius Black',s.selected)+'<div class="mb-record-body"><p>'+t('시리우스 블랙은 리무스의 친구이며 붉은 편지의 봉인을 알아보았습니다.','Sirius Black is Remus’s friend and recognized the seal on the red letter.')+'</p><small>'+t('Nexus의 개별 NPC 기록에서 복사','Copy individual NPC record from Nexus')+'</small></div>'+actions(btn('save',t('선택 저장','Save selected'),'primary',!s.selected),btn('cancel',t('취소','Cancel'))));
 if(s.saved)body+=info(t('NPC 기록을 등록했습니다. 원본 기록은 유지됩니다.','NPC record registered. The original is retained.'));
 shell(root,t('NPC 관리','NPC management'),body)}
 bind(root,s,draw,a=>{if(a==='review')s.stage='review';else if(a==='cancel')s.stage='setup';else if(a==='save'){s.stage='setup';s.saved=true;if(s.book==='new')s.book='existing'}draw()})
}
const work=[
 ['overview','🔎',t('기억 개요','Memory overview'),t('저장된 기억과 분량 확인','Inspect memories and sizes')],
 ['nexus','🧹',t('Nexus 분석 및 정리','Nexus analysis and cleanup'),t('중복 및 충돌 정리','Clean up duplicates and conflicts')],
 ['retcon','🪄',t('기억 조작','Memory revision'),t('기존 설정 수정 및 새 사건 추가','Revise memories or add events')],
 ['held','📥',t('보류된 Nexus 제안','Held Nexus proposals'),t('보류한 변경 검토','Review held changes')],
 ['keys-generate','🔑',t('키워드 생성','Generate keywords'),''],
 ['keys-clean','🧹',t('키워드 청소','Clean up keywords'),''],
 ['keys-delete','🗑️',t('키워드 삭제','Delete keywords'),''],
 ['scene','✂️',t('Scene 정비','Scene maintenance'),t('사건 병합, 분할, 줄이기','Merge, split or shorten scenes')],
 ['inject','🗂️',t('기억 주입 변경','Change memory injection'),t('역할별 및 개별 기억 주입 방식','Bulk or individual recall modes')],
 ['undo-collect','↩',t('마지막 수집 되돌리기','Undo latest collection'),t('최근 수집 및 Hide 복원','Restore the latest collection and Hide')],
 ['undo-work','↩',t('정비 변경 되돌리기','Undo workshop changes'),t('이전 정비 이력에서 복원','Restore a workshop history entry')],
 ['skip','📝',t('요약 건너뛸 구간 등록','Register ranges to skip'),t('이미 저장한 원문 범위 지정','Register source ranges already saved')]
];
function tutorial(root){
 shell(root,actualTitle,info(t("우측 상단 물음표를 눌러 사용 안내를 열어 보세요. 목차와 페이지 이동, 연습용 예시를 사용할 수 있습니다.","Open the question mark in the upper right to explore the guide, navigation and practice examples.")));
 root.querySelector(".mb-header")?.insertAdjacentHTML("beforeend",previewHelpButton("mb-settings"));
}

function workshop(root){
 const manual=!root.closest('.sl-example');
 let s={screen:({overview:'overview',nexus:'nexus',retcon:'retcon','retcon-review':'retcon','scene-merge':'scene','scene-split':'scene','scene-shorten':'scene',inject:'inject','undo-collect':'undo-collect','undo-work':'undo-work',skip:'skip'})[preset(root)]||'home',stage:preset(root)==='retcon-review'?'review':'input',request:'',sceneOp:preset(root)==='scene-merge'?'merge':preset(root)==='scene-split'?'split':'shorten',sceneChoice:'13',shortPicked:false,lengthToKeep:'55',voice:true,relationships:true,recallCues:true,keepDetails:'',mergeMode:'',mergeScope:[12,13],mergePicked:[],mergeAvailable:[0,1],mergeChosen:0,language:'original',c1:true,c2:true,c3:false,edit1:false,edit2:false,edit3:false,a1:'They never traveled together.',a2:'They celebrated a birthday together before their first date.',a3:'They made a promise to spend future birthdays together.',modeCore:'constant',modeCurrent:'constant',modeAnchor:'vector',modeNpc:'vector',modeScene:'constant',modePromise:'constant',modeOld:'vector',recallReview:false,skip:'0-18, 22-25',history:'1',notice:'',applied:0,sceneTotal:13,heldPending:true,heldTarget:'',heldTitle:'',heldBody:'They agreed to share their worries honestly.',keyMode:'auto',keyAI:false,keyCore:true,keyCurrent:true,keyAnchor:true,keyNPC:true,keyScene:true};
 const cfg=()=>work.find(x=>x[0]===s.screen);
 const keywordRows=[
  {id:'scene13',kind:'Scene',title:'Scene 013 / Reconciliation',keys:[],secondary:[],suggest:['reconciliation','honesty','apology'],translated:['화해','솔직함','사과']},
  {id:'scene12',kind:'Scene',title:'Scene 012 / Argument',keys:['argument','argument','','misunderstanding'],secondary:['letter'],suggest:['argument','misunderstanding'],translated:['다툼','오해']},
  {id:'anchor',kind:'Anchor',title:'Anchor / Birthday',keys:['birthday','cake'],secondary:[],suggest:['birthday','cake','first date'],translated:['생일','케이크','첫 데이트']}
 ];
 const kinds=[['Core','Core Memory'],['Current','Current Continuity'],['Anchor','Anchor'],['NPC','NPC'],['Scene','Scene']];
 const keyRows=()=>keywordRows.filter(r=>s['key'+r.kind]&&(s.screen==='keys-generate'&&s.keyMode==='auto'?!r.keys.some(Boolean):s.screen==='keys-generate'||r.keys.some(Boolean)||r.secondary.length));
 const chosenKeys=()=>keyRows().filter(r=>s['pick'+r.id]);
 const cleanupKeys=r=>[...new Set(r.keys.map(k=>k.trim()).filter(Boolean))];
 const toggleLang=(translated,action='language')=>'<button type="button" class="mb-btn quiet" data-mb="'+action+'" aria-pressed="'+translated+'" aria-label="'+e(translated?t('원문 보기','View original'):t('제안 번역','Translate proposals'))+'" title="'+e(translated?t('원문 보기','View original'):t('제안 번역','Translate proposals'))+'">' + (manual?'<span class="mb-language-icon" aria-hidden="true">&#xf1ab;</span>':'<span aria-hidden="true">文/A</span>') + '</button>';
 const readonlyNote=()=>info(t('번역은 열람용입니다. 원문으로 돌아가 수정하세요.','Translations are read-only. Switch to the original to edit.'));
 const paragraphs=v=>String(v??'').split(/\n+/).filter(Boolean).map(line=>'<p>'+e(line)+'</p>').join('');
 function initKeys(){s.keyMode='auto';s.keyAI=false;s.language='original';s.keyError='';for(const [id] of kinds)s['key'+id]=true;for(const r of keywordRows)s['pick'+r.id]=false;}
 function keywordView(){
  const generate=s.screen==='keys-generate',clean=s.screen==='keys-clean',del=s.screen==='keys-delete',translated=s.language==='translation',rows=keyRows(),picked=chosenKeys();
  if(s.stage==='input')return box(cfg()[2],(generate?row(t('선택 방식','Selection method'),sel('keyMode',[['auto',t('자동 탐색','Automatic discovery')],['manual',t('직접 선택','Manual selection')]],s.keyMode)):'')+(clean?check('keyAI',t('AI 검토','AI review'),s.keyAI):'')+kinds.map(([id,label])=>check('key'+id,label,s['key'+id])).join('')+info(generate?t('자동 탐색은 기본 키워드가 없는 기억만 고릅니다.','Automatic discovery selects memories without primary keywords.'):clean?t('기본 청소는 빈값과 중복을 정리합니다. AI 검토는 표현의 의미도 확인합니다.','Basic cleanup removes empty values and duplicates. AI review also checks relevance.'):t('키워드를 삭제할 기억 종류를 고르세요.','Choose the memory types whose keywords you want to remove.'))+actions(primary('keys-list',t('다음','Next'),!rows.length),btn('home',cancel())));
  if(s.stage==='scope')return box(t('대상 기억 선택','Select memories'),rows.map(r=>check('pick'+r.id,r.title,s['pick'+r.id])).join('')+actions(primary('keys-review',t('변경 검토','Review changes'),!picked.length),btn('home',cancel())));
  return '<div class="mb-review-head"><strong>'+e(t('변경 제안','Proposed changes'))+'</strong>'+(del?'':toggleLang(translated,'keys-language'))+'</div>'+(!del&&translated?readonlyNote():'')+picked.map(r=>{
   const before=r.keys.filter(Boolean).join(', ')||t('없음','None');
   let content=value(t('기본 키워드','Primary keywords'),before)+value(t('보조 키워드','Secondary keywords'),r.secondary.join(', ')||t('없음','None'));
   if(del){
    content+=r.keys.map((k,i)=>k?check('del'+r.id+i,k,s['del'+r.id+i]):'').join('')+r.secondary.map((k,i)=>check('sec'+r.id+i,t('보조: ','Secondary: ')+k,s['sec'+r.id+i])).join('');
    if(r.keys.some(Boolean)&&r.keys.every((k,i)=>!k||s['del'+r.id+i]))content+=info(t('기본 키워드가 모두 없어지면 키워드 호출이 되지 않을 수 있습니다.','Removing every primary keyword may prevent keyword recall.'));
    if(r.secondary.some((k,i)=>s['sec'+r.id+i]))content+=info(t('보조 키워드를 삭제하면 발동 조건이 바뀔 수 있습니다.','Removing secondary keywords may change activation conditions.'));
   }else{
    const proposal=s['new'+r.id];
    content+=row(t('변경 후','After'),translated?'<div class="mb-record-body">'+paragraphs(proposal===s['draft'+r.id]?(ko?r.translated.join('\n'):proposal):proposal)+'</div>':area('new'+r.id,proposal))+info(t('한 줄에 하나씩 입력하세요.','Enter one keyword per line.'));
   }
   return '<article class="mb-proposal">'+check('approve'+r.id,r.title,s['approve'+r.id])+content+'</article>';
  }).join('')+(s.keyError?info(s.keyError):'')+actions(primary('keys-apply',t('선택한 변경 적용','Apply selected changes'),!picked.some(r=>s['approve'+r.id])),btn('home',cancel()));
 }
 function heldView(){
  const translated=s.language==='translation',target=s.heldTarget;
  const bodyText=translated&&ko&&s.heldBody==='They agreed to share their worries honestly.'?'두 사람은 서로의 걱정을 솔직하게 나누기로 했다.':s.heldBody;
  if(s.stage==='input'&&manual)return '<div class="mb-review-head"><strong>'+t('보류된 Nexus 제안','Held Nexus proposals')+'</strong>'+toggleLang(translated,'held-language')+'</div><label class="mb-check"><input type="radio" checked>'+e(translated&&ko?'약속':'Promise')+'</label>'+info(t('대상을 찾을 수 없거나 명확하지 않습니다.','The target is missing or ambiguous.'))+'<details class="mb-record"><summary>'+t('변경 후','After')+'</summary><div class="mb-record-body">'+paragraphs(bodyText)+'</div></details>'+actions(primary('held-review',t('변경 검토','Review changes')),btn('home',cancel()));
  if(s.stage==='input')return box(t('보류된 Nexus 제안','Held Nexus proposals'),'<div class="mb-proposal"><strong>Core / '+e(t('약속','Promise'))+'</strong><p>'+e(t('수정 대상이 확인되지 않은 제안입니다.','The target of this update could not be resolved.'))+'</p><details class="mb-record"><summary>'+e(t('제안 본문','Proposal body'))+'</summary><div class="mb-record-body">'+paragraphs(s.heldBody)+'</div></details></div>'+actions(primary('held-review',t('검토','Review')),btn('home',cancel())));
  const opts=[['',t('대상 선택','Choose target')],['existing','Core Memory / UID 12'],['core',t('새 항목 / Core Memory','New entry / Core Memory')],['current',t('새 항목 / Current Continuity','New entry / Current Continuity')],['anchor',t('새 항목 / Anchor','New entry / Anchor')],['discard',manual?t('이 제안만 삭제','Discard this proposal only'):t('제안 폐기','Discard proposal')]];
  return '<div class="mb-review-head"><strong>'+e(t('보류 제안 검토','Review held proposal'))+'</strong>'+toggleLang(translated,'held-language')+'</div>'+row(t('저장 대상','Save target'),sel('heldTarget',opts,target))+(target==='discard'?info(t('제안만 폐기합니다. 기존 기억은 변경하지 않습니다.','Only the proposal is discarded. Existing memories stay unchanged.')):(target==='anchor'?row(t('제목','Title'),translated?'<span>'+e(s.heldTitle)+'</span>':text('heldTitle',s.heldTitle)):'')+(target==='existing'?box(t(manual?'변경 전':'이전','Before'),paragraphs(translated&&ko?'두 사람은 서로를 믿는다.':'They trust each other.')):'')+box(t('변경 후','After'),translated?paragraphs(bodyText):area('heldBody',s.heldBody)))+(translated?readonlyNote():'')+(s.heldError?info(s.heldError):'')+actions(primary('held-save',!manual&&target==='discard'?t('폐기','Discard'):save(),!target),btn('home',cancel()));
 }
 const requestExamples={
  revise:t('두 사람이 지금까지 한 번도 함께 여행한 적 없는 설정으로 바꿔줘.','Change the story so the two have never traveled together.'),
  add:t('첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.','Add a memory of celebrating a birthday together before their first date.'),
  time:t('앞으로 5년간 두 사람이 연애를 이어가고, 각자의 직업을 갖고 동거를 시작한 기억을 만들어줘. 그 사이의 중요한 사건은 자연스럽게 구성해줘.','Create memories of the next five years: they continue dating, start their careers and move in together. Naturally fill in the important events in between.')
 };
 // Each example is an independent canon change. Never return an unrelated edit from another case.
 // Tuple: checkbox, text field, action label, record title, original before, translated after,
 // original after, translated before, localized reason.
 const retconCases={
  revise:[
   ['c1','a1',t('기존 기억 수정','Revise existing memory'),t('Core / 여행에 대한 기억','Core / Travel memory'),'Remus and the user have traveled together.','리무스와 유저는 함께 여행한 적이 없다.','Remus and the user have never traveled together.','리무스와 유저는 함께 여행한 적이 있다.',t('여행 경험을 새로운 설정과 일치시킵니다.','Align the travel experience with the revised canon.')],
   ['c2','a2',t('사건 제거','Remove event'),t('Scene / 여름 여행','Scene / Summer trip'),'Timeline: Last summer.\nScene: They spent a weekend traveling together.\nResult: They returned home.','(해당 사건 제거)','(Remove this event)','Timeline: 지난 여름.\nScene: 둘은 주말 동안 함께 여행했다.\nResult: 집으로 돌아왔다.',t('여행 자체가 없던 일이 되었으므로 이 사건을 제거하는 제안입니다.','The trip is invalidated by the requested canon, so propose removing this event.')],
   ['c3','a3',t('앵커 수정','Revise Anchor'),t('Anchor / 여행 계획','Anchor / Travel plans'),'They want to revisit a place they traveled to together.','두 사람은 언젠가 함께 첫 여행을 가고 싶어 한다.','They hope to take their first trip together someday.','둘은 함께 여행했던 곳을 다시 방문하고 싶어 한다.',t('과거 여행을 전제로 한 장기 기억도 함께 검토합니다.','Review the Anchor that presupposes a past trip.')]
  ],
  add:[
   ['c1','a1',t('새 Scene 추가','Add a scene'),t('Scene / 첫 데이트 전 생일','Scene / Birthday before the first date'),'—','Timeline: 첫 데이트 전.\nScene: 리무스와 유저는 생일을 함께 보냈다. 둘은 케이크를 나눠 먹으며 오랫동안 이야기를 나눴다.\nResult: 서로에 대한 마음을 더 분명히 느꼈다.','Timeline: Before their first date.\nScene: Remus and the user celebrated a birthday together, shared cake and talked for hours.\nResult: They became more aware of their feelings for each other.','—',t('첫 데이트보다 앞선 순서에 완료 사건을 추가합니다.','Insert the completed event before the first date.')],
   ['c2','a2',t('기존 기억 수정','Revise existing memory'),t('Scene / 첫 데이트','Scene / First date'),'Timeline: Their first date.\nScene: They went out together, nervous about their first special occasion.\nResult: They began dating.','Timeline: 첫 데이트.\nScene: 이전에 함께 생일을 보냈던 두 사람은 긴장하면서도 즐거운 첫 데이트를 했다.\nResult: 연애를 시작했다.','Timeline: Their first date.\nScene: Having celebrated a birthday together before, they enjoyed their first date despite their nerves.\nResult: They began dating.','Timeline: 첫 데이트.\nScene: 첫 특별한 외출에 긴장했다.\nResult: 연애를 시작했다.',t('기존 데이트 기록의 선후 관계를 새 사건에 맞춥니다.','Align the existing date with the newly inserted event.')],
   ['c3','a3',t('Nexus 갱신','Update Nexus'),t('Anchor / 함께 보낸 생일','Anchor / Birthday memory'),'—','첫 데이트 전 함께 생일을 보낸 일을 특별한 추억으로 기억한다.','They remember the birthday they shared before their first date as a special occasion.','—',t('나중에 다시 호출할 수 있도록 개별 추억을 앵커로 남깁니다.','Keep an individual Anchor for later recall.')]
  ],
  time:[
   ['c1','a1',t('새 Scene 추가','Add a scene'),t('Scene / 1년 후, 첫 직장','Scene / Year 1, first jobs'),'—','Timeline: 1년 후.\nScene: 두 사람은 각자의 첫 직장을 구하고 바쁜 일상 속에서도 매주 함께 시간을 보냈다.\nResult: 연애와 일을 조율하는 방법을 찾았다.','Timeline: Year 1.\nScene: They started their first jobs and set aside time together each week.\nResult: They learned to balance work and their relationship.','—',t('타임스킵 사이에 완료된 중요한 사건을 추가합니다.','Add a consequential completed event during the time skip.')],
   ['c2','a2',t('새 Scene 추가','Add a scene'),t('Scene / 4년 후, 동거','Scene / Year 4, moving in'),'—','Timeline: 4년 후.\nScene: 두 사람은 함께 살 집을 구하고 짐을 옮겼다. 생활비와 집안일을 나누는 방법을 합의했다.\nResult: 동거를 시작했다.','Timeline: Year 4.\nScene: They found a home, moved in and agreed how to share expenses and chores.\nResult: They began living together.','—',t('요청한 동거의 시작을 별도 사건으로 기록합니다.','Record the requested move as a distinct event.')],
   ['c3','a3',t('현재 상태 갱신','Update continuity'),t('Current / 5년 후','Current / Five years later'),'They are at the beginning of their relationship.','두 사람은 5년째 연애 중이며 각자의 직업을 갖고 함께 살고 있다.','They have been dating for five years, have their own careers and live together.','두 사람은 연애를 막 시작했다.',t('다음 RP가 시작될 시점의 관계와 생활 상태를 갱신합니다.','Update the relationship and living situation for the next RP.')]
  ]
 };
 s.retconMode='add';
 const retconProposals=()=>retconCases[s.retconMode]||retconCases.add;
 function resetRetcon(){
  const rows=retconProposals();
  for(const [,a,,,,translated,original] of rows){s[a]=original;s['tr_'+a]=translated}
  s.c1=true;s.c2=true;s.c3=s.retconMode==='time';
  s.language='original';
 }
 if(preset(root)==='retcon-review'){s.request=requestExamples.add;resetRetcon()}
 const cleanupProposals=[
 ['c1','a1',t('중복 통합','Merge duplicate'),t('Core / 오랜 친구','Core / Longtime friends'),'Remus and the user are longtime friends. They have been friends for a long time.','두 사람은 오랜 친구입니다.'],
 ['c2','a2',t('현재 상태 갱신','Update continuity'),t('Current / 현재 관계','Current / Current relationship'),'They are still arguing, despite having reconciled.','두 사람은 최근 오해를 풀고 화해했습니다.'],
 ['c3','a3',t('Anchor로 이동','Move to Anchor'),t('Core / 생일 사건','Core / Birthday event'),'They once celebrated a birthday together.','함께 보낸 생일을 개별 장기 기억으로 보관합니다.']
 ];
 const example=(kr,en)=>!manual||s.language==='translation'?t(kr,en):t(en,kr);
 const mergeSources={
  11:{title:['오해의 시작','The misunderstanding'],reason:['이후 다툼의 원인이 되는 오해가 생깁니다.','A misunderstanding sets up the argument.'],body:['두 사람은 서로의 말을 오해했다.','The two misunderstood each other.']},
  12:{title:['다툼','Argument'],reason:['오해로 인해 두 사람이 다툽니다.','The misunderstanding leads to an argument.'],body:['두 사람은 오해 때문에 다투었다.','They argued because of a misunderstanding.']},
  13:{title:['화해','Reconciliation'],reason:['앞선 다툼을 해결하고 화해합니다.','They resolve the argument and reconcile.'],body:['두 사람은 사과하고 솔직하게 이야기하기로 약속했다.','They apologized and agreed to talk openly.']}
 };
 const mergeGroups=[
  {title:['다툼과 화해','Argument and reconciliation'],ids:[12,13],reason:['다툼과 화해는 같은 갈등의 발생과 해결을 담고 있습니다.','The argument and reconciliation describe the start and resolution of the same conflict.']},
  {title:['오해부터 화해까지','From misunderstanding to reconciliation'],ids:[11,12,13],reason:['오해에서 시작해 다툼과 화해로 이어지는 하나의 사건으로 볼 수 있습니다.','The misunderstanding, argument and reconciliation form one connected incident.']}
 ];
 const mergedIds=()=>s.mergeMode==='manual'?s.mergeScope:mergeGroups[s.mergeChosen].ids;
 const mergedDraft=(ids,translated=false)=>{
  const pieces={11:['The two misunderstood each other.','두 사람은 서로의 말을 오해했다.'],12:['Their disagreement escalated into an argument.','오해가 다툼으로 이어졌다.'],13:['They apologized and talked through their feelings.','두 사람은 사과하고 서로의 마음을 이야기했다.']};
  const result=ids.includes(13)?['They agreed to speak honestly.','솔직하게 이야기하기로 약속했다.']:['The misunderstanding remained unresolved.','오해가 풀리지 않은 채 남았다.'];
  const lang=translated&&ko?1:0;
  return 'Timeline: '+(lang?'3일차':'Day 3')+'\n\nScene:\n'+ids.map(id=>pieces[id][lang]).join('\n\n')+'\n\nResult: '+result[lang];
 };
 const mergeCaption=g=>'Scene '+g.ids.map(id=>String(id).padStart(3,'0')).join(', ')+' / '+t('기억 '+g.ids.length+'개',g.ids.length+' memories');
 const mergeConflict=(i,picked)=>picked.some(j=>j!==i&&mergeGroups[j].ids.some(id=>mergeGroups[i].ids.includes(id)));
 const mergeScopeOptions=()=>[11,12,13].map(id=>'<label class="mb-check"><input type="checkbox" data-merge-scope="'+id+'"'+(s.mergeScope.includes(id)?' checked':'')+'><span>Scene '+String(id).padStart(3,'0')+' / '+e(t(...mergeSources[id].title))+'</span></label>').join('');
 function updateMergeChoices(){
  root.querySelectorAll('[data-merge-choice]').forEach(el=>{const i=Number(el.dataset.mergeChoice);el.checked=s.mergePicked.includes(i);el.disabled=!el.checked&&mergeConflict(i,s.mergePicked);el.closest('.mb-proposal').querySelector('[data-merge-overlap]').hidden=!el.disabled});
  const n=s.mergePicked.length,note=root.querySelector('[data-merge-note]'),ok=root.querySelector('[data-mb="merge-review"]');
  if(note)note.textContent=t(n+'개 선택','Selected: '+n);
  if(ok){ok.disabled=!n;ok.textContent=t('선택 항목 검토','Review selected')+' ('+n+')'}
 }
 function mergeCandidates(){
  const n=s.mergePicked.length;
  return '<div class="mb-review-head"><div class="mb-companion-line"><strong>'+t('병합 후보','Merge candidates')+'</strong><button type="button" class="mb-companion-info" data-mb="merge-help" aria-expanded="false" aria-label="'+t('도움말','Help')+'">ⓘ</button></div>'+(manual?toggleLang(s.language==='translation','merge-language'):'')+'</div><p data-merge-help hidden>'+t('같은 Scene이 포함된 후보는 함께 선택할 수 없습니다. 전체 선택은 겹치지 않는 후보만 선택합니다.','Candidates sharing a Scene cannot be selected together. Select all chooses non-overlapping groups.')+'</p><p>'+e(t('기억 '+(s.mergeMode==='manual'?s.mergeScope.length:3)+'개 분석 완료 / 병합 후보 '+s.mergeAvailable.length+'개','Analyzed '+(s.mergeMode==='manual'?s.mergeScope.length:3)+' memories / '+s.mergeAvailable.length+' candidates'))+'</p>'+actions(btn('merge-all',t('전체 선택','Select all')),btn('merge-none',t('선택 해제','Clear selection')))+'<small data-merge-note role="status">'+t(n+'개 선택','Selected: '+n)+'</small>'+s.mergeAvailable.map(i=>{
   const g=mergeGroups[i],blocked=mergeConflict(i,s.mergePicked);
   return '<article class="mb-proposal"><label class="mb-check"><input type="checkbox" data-merge-choice="'+i+'"'+(s.mergePicked.includes(i)?' checked':'')+(blocked?' disabled':'')+'><strong>'+e(example(...g.title))+'</strong></label><small>'+e(mergeCaption(g))+'</small><small class="mb-merge-overlap" data-merge-overlap'+(blocked?'':' hidden')+'>'+t('선택한 후보와 같은 Scene이 포함되어 있습니다.','Shares a Scene with your selection.')+'</small><p>'+e(example(...g.reason))+'</p><details class="mb-record" data-merge-detail="'+i+'"><summary>'+t('병합 대상 및 판단 근거','Scenes and supporting evidence')+'</summary></details></article>';
  }).join('')+actions(primary('merge-review',t('선택 항목 검토','Review selected')+' ('+n+')',!n),btn('home',cancel()));
 }
 function startMergeCandidates(){s.language='original';s.mergeAvailable=[0,1].filter(i=>s.mergeMode!=='manual'||mergeGroups[i].ids.every(id=>s.mergeScope.includes(id)));s.mergePicked=[];s.stage='candidates'}
 function mergeStart(){
  if(s.stage==='scope')return box(t('병합할 Scene 선택','Select Scenes to merge'),mergeScopeOptions()+actions(primary('merge-scan',t('변경 검토','Review changes'),s.mergeScope.length<2),btn('home',cancel())));
  return box(t('Scene 병합','Merge scenes'),'<p>'+t('같은 사건의 후보를 찾거나 서로 다른 사건도 직접 선택해 합칠 수 있습니다.','Discover Scenes from one incident or manually combine separate events.')+'</p>'+['auto','manual'].map(mode=>'<label class="mb-check"><input type="radio" name="mb-merge-mode-'+e(preset(root))+'" data-merge-mode="'+mode+'"'+(s.mergeMode===mode?' checked':'')+'><span>'+e(mode==='auto'?t('자동 탐색','Automatic discovery'):t('직접 선택','Select Scenes manually'))+'</span></label>').join('')+(s.mergeMode==='auto'?info(t('분석할 기억 3개 / 예상 AI 요청 1회','3 memories to analyze / 1 estimated AI request')):'')+actions(primary('merge-next',t('다음','Next'),!s.mergeMode),btn('home',cancel())));
 }
 const shorter=()=>manual&&s.screen==='scene'&&s.sceneOp==='shorten';
 const shortSample=(amount,translated=false)=>{
  const bodies={
   original:['At the gate they talked at length about the misunderstanding. They listened to each other and apologized.','두 사람은 대문 앞에서 오해에 관해 한참 이야기했다. 서로의 이야기를 듣고 사과했다.'],
   75:['At the gate they discussed the misunderstanding, listened to each other and apologized.','두 사람은 대문 앞에서 오해에 관해 이야기하고 서로의 말을 들은 뒤 사과했다.'],
   55:['At the gate they cleared up the misunderstanding and apologized.','두 사람은 대문 앞에서 오해를 풀고 사과했다.'],
   35:['They exchanged apologies at the gate.','대문 앞에서 서로 사과했다.']
  };
  const local=ko&&translated;
  return 'Timeline: '+(local?'3일차':'Day 3')+'\n\nScene:\n'+bodies[amount][Number(local)]+'\n\nResult: '+(local?'두 사람은 화해했다.':'They reconciled.');
 };
 const shortenForm=()=>box(t('사건 줄이기','Shorten scene'),
  check('shortPicked','Scene 013 / '+t('화해','Reconciliation'),s.shortPicked)+
  '<details class="mb-record"><summary>'+t('본문','Body')+'</summary>'+paragraphs(shortSample('original'))+'</details>'+
  row(t('남길 분량','Length to keep'),sel('lengthToKeep',['75','55','35'].map(v=>[v,v+'%']),s.lengthToKeep))+
  box(t('더 챙겨서 남길 내용','Give extra priority to'),
   check('voice',t('캐릭터다운 대사와 유머','Distinctive dialogue and humor'),s.voice)+
   check('relationships',t('관계 변화와 감정','Relationships and emotions'),s.relationships)+
   check('recallCues',t('물건, 장소, 다시 떠올릴 단서','Objects, places and recall cues'),s.recallCues))+
  row(t('특히 살릴 내용 (선택)','Details to keep (optional)'),area('keepDetails',s.keepDetails))+
  actions(primary('analyze',t('짧은 초안 만들기','Make a shorter draft'),!s.shortPicked),btn('home',cancel())));
 const sceneProposals=()=>s.sceneOp==='merge'?[
 ['c1','a1',t('사건 병합','Merge scenes'),s.mergeMode==='manual'?s.mergeScope.map(id=>String(id).padStart(3,'0')).join(', '):t(...mergeGroups[s.mergeChosen].title),(s.mergeMode==='manual'?s.mergeScope:mergeGroups[s.mergeChosen].ids).map(id=>'Scene '+id+': '+(manual?mergeSources[id].body[1]:t(...mergeSources[id].body))).join('\n'),mergedDraft(mergedIds(),true),null,mergedIds().map(id=>'Scene '+id+': '+t(...mergeSources[id].body)).join('\n')]
 ]:s.sceneOp==='split'?[
 ['c1','a1',t('사건 분할','Split scene'),t('Scene '+s.sceneChoice+' / 첫 사건','Scene '+s.sceneChoice+' / First event'),'One combined event.','Timeline: 저녁 / Scene: 오해가 생겨 두 사람이 다투었다. / Result: 서로의 마음을 확인할 필요가 생겼다.'],
 ['c2','a2',t('새 Scene','New scene'),t('Scene / 이어진 사건','Scene / Following event'),'—','Timeline: 같은 날 밤 / Scene: 두 사람이 사과했다. / Result: 화해했다.']
 ]:[
 shorter()?['c1','a1',t('사건 줄이기','Shorten scene'),'Scene 013 / '+t('화해','Reconciliation'),shortSample('original'),shortSample(s.lengthToKeep,true),null,shortSample('original',true)]:
 ['c1','a1',t('Scene 본문 줄이기','Shorten scene body'),t('Scene '+s.sceneChoice+' / 사건 정비','Scene '+s.sceneChoice+' / Maintenance'),'The two spent a long time discussing what happened, apologizing and explaining each misunderstanding.','두 사람은 서로의 오해를 설명하고 사과한 뒤 화해했다.']
 ];
 const proposals=()=>s.screen==='nexus'?cleanupProposals:s.screen==='scene'?sceneProposals():retconProposals();
 function review(){
  const proposed=proposals(),n=proposed.filter(([c])=>s[c]).length,isRetcon=s.screen==='retcon',translated=s.language==='translation';
  const request=isRetcon?box(t('기억 조작 요청','Memory revision request'),'<p class="mb-request-text">'+e(s.request)+'</p>'):'';
  return request+'<div class="mb-review-head"><strong>'+t('변경 제안','Proposed changes')+'</strong>'+toggleLang(translated)+'</div>'+(translated?readonlyNote():'')+
   check('all',t('모두 선택','Select all'),n===proposed.length)+proposed.map(([c,a,k,h,b,tr,original,bTr,reason],i)=>{
    const key=a,after=translated&&ko&&!s['changed'+a]?(isRetcon?s['tr_'+a]:tr):s[a];
    return '<div class="mb-proposal"><div class="mb-proposal-head">'+check(c,h,s[c])+'<span class="mb-role">'+e(k)+'</span></div><details class="mb-record"'+(i===0||s['edit'+(i+1)]?' open':'')+'><summary>'+t('변경 이유 / 이전 / 이후','Reason / Before / After')+'</summary><div class="mb-record-body"><small>'+t('변경 이유','Reason')+'</small><p>'+e(reason||k)+'</p><small>'+t('이전','Before')+'</small><p>'+e(translated&&ko&&bTr?bTr:b)+'</p><small>'+t('이후','After')+'</small>'+(!translated&&s['edit'+(i+1)]?area(key,s[a]):paragraphs(after))+(!translated?btn('edit:'+String(i+1),s['edit'+(i+1)]?t('편집 완료','Done editing'):t('편집','Edit'),'quiet'):'')+'</div></details></div>'
   }).join('')+actions(btn('apply',t('선택한 변경 '+n+'개 적용','Apply '+n+' selected changes'),'primary',n===0),btn('home',t('취소','Cancel')));
 }
 function draw(){
  let body='';
  if(s.screen==='home'){const item=id=>{const x=work.find(y=>y[0]===id);return '<button type="button" class="mb-work-row" data-mb="open:'+id+'"><span>'+e(x[1])+'</span><strong>'+e(x[2])+'</strong><span>›</span></button>'};body='<div class="mb-work-grid mb-work-native">'+box(t('기억 개요','Memory overview'),item('overview')+value('Nexus + Memory','Scene '+s.sceneTotal+' / '+t('상시 주입 3개','3 always-on')))+box(t('기억 편집','Memory editing'),item('nexus')+item('retcon')+(s.heldPending?item('held'):''))+box(t('키워드 정비','Keyword maintenance'),item('keys-generate')+item('keys-clean')+item('keys-delete'))+box(t('Scene 정비','Scene maintenance'),'<button class="mb-work-row" data-mb="scene:merge"><span>⇄</span><strong>'+t('Scene 병합','Merge scenes')+'</strong><span>›</span></button><button class="mb-work-row" data-mb="scene:split"><span>✂</span><strong>'+t('Scene 분할','Split scenes')+'</strong><span>›</span></button><button class="mb-work-row" data-mb="scene:shorten"><span>≡</span><strong>'+t('사건 줄이기','Shorten scene')+'</strong><span>›</span></button>')+box(t('로어북 관리','Lorebook management'),item('inject')+item('skip')+'<button class="mb-work-row" data-mb="npc"><span>♙</span><strong>'+t('NPC 정리','Organize NPCs')+'</strong><span>›</span></button>')+box(t('기록 및 복구','History and recovery'),item('undo-collect')+item('undo-work')+'<button class="mb-work-row" data-mb="stats"><span>▤</span><strong>'+t('수집 통계','Collection statistics')+'</strong><span>›</span></button>')+'</div>'+(s.notice?info(s.notice):'');}
  else if(s.screen==='overview'){body='<div class="mb-summary-strip"><span>Scene<strong>'+s.sceneTotal+'</strong></span><span>'+t('상시 Scene','Always-on')+'<strong>3</strong></span><span>Nexus<strong>4</strong></span></div>'+['Core Memory','Current Continuity','Anchor','NPC'].map((r,i)=>'<details class="mb-record"><summary><strong>'+r+'</strong><small>'+[420,275,181,96][i]+' '+t('단어','words')+'</small></summary><div class="mb-record-body">'+e([t('두 사람은 오랜 친구입니다.','They are longtime friends.'),t('최근 오해를 풀었습니다.','They recently reconciled.'),t('함께 보낸 생일을 기억합니다.','They remember a birthday together.'),t('시리우스 블랙은 붉은 편지의 봉인을 알아보았습니다.','Sirius Black recognized the seal on the red letter.')][i])+'</div></details>').join('')+info(t('읽기 전용입니다.','Read-only.'));}
  else if(s.screen.startsWith('keys-'))body=keywordView();
  else if(s.screen==='held')body=heldView();
  else if(s.screen==='retcon'||s.screen==='nexus'||s.screen==='scene'){
   if(s.stage==='review')body=review();else if(s.screen==='scene'&&s.sceneOp==='merge'){body=s.stage==='candidates'?mergeCandidates():mergeStart()}else if(s.screen==='retcon'){body=box(t('기억 조작 요청','Memory revision request'),area('request',s.request,t('예: 첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.','Example: Add a birthday memory before their first date.'))+'<div class="mb-example-buttons">'+[['revise',t('설정 수정','Revise facts')],['add',t('사건 추가','Add an event')],['time',t('타임스킵','Time skip')]].map(([id,label])=>'<button type="button" class="mb-btn quiet" data-mb="example:'+id+'" aria-pressed="'+(s.request===requestExamples[id])+'">'+e(label)+'</button>').join('')+'</div>'+info(t('원래 채팅은 변경하지 않습니다.','The original chat is not changed.'))+(s.notice?info(s.notice):'')+actions(btn('analyze',t('기억 분석하기','Analyze memories'),'primary')))}
   else if(s.screen==='nexus'){body=box(t('Nexus 분석 및 정리','Nexus cleanup'),'<div class="mb-list-line"><span>Core Memory</span><small>420 '+t('단어','words')+'</small></div><div class="mb-list-line"><span>Current Continuity</span><small>275 '+t('단어','words')+'</small></div>'+info(t('활성 Nexus 기억의 중복과 충돌을 분석합니다. 채팅 원문은 보내지 않습니다.','Analyzes active Nexus records for duplicates and conflicts, without sending the chat source.'))+actions(btn('analyze',t('분석 예시 보기','Analyze'),'primary')))}
   else if(shorter())body=shortenForm();
   else{body=box(t('Scene 정비','Scene maintenance'),row(t('작업','Operation'),sel('sceneOp',[['merge',t('Scene 병합','Merge scenes')],['split',t('Scene 분할','Split scene')],['shorten',t('사건 줄이기','Shorten scene')]],s.sceneOp))+row(t('대상 Scene','Target scene'),sel('sceneChoice',[['13','Scene 13 / '+t('화해','Reconciliation')],['12','Scene 12 / '+t('다툼','Argument')]],s.sceneChoice))+info(t('저장된 Scene을 기준으로 정비합니다. 원본 채팅은 필요하지 않습니다. 변경안을 확인하고 저장하면 Scene 번호도 다시 정리합니다.','Maintain saved Scenes without the original chat. Review the proposed changes; Scene numbers are compacted after saving.'))+actions(btn('analyze',t('변경안 예시 보기','Review proposal'),'primary')))}
  }
  else if(s.screen==='inject'){
   const recall=(label,key,options=modes)=>'<div class="mb-recall-row"><span>'+e(label)+'</span><details class="mb-recall-picker"><summary>'+e((modes.find(x=>x[0]===s[key])||modes[2])[1])+' ⌄</summary><div>'+options.map(([v,n])=>btn('recall:'+key+':'+v,n,'quiet')).join('')+'</div></details></div>';
   body=drawer(t('역할별 일괄 변경','Bulk by role'),box('Nexus - Remus',recall('Core Memory','modeCore')+recall('Current Continuity','modeCurrent')+recall(t('앵커','Anchor'),'modeAnchor')+recall(t('NPC / 인물 기억','NPC'),'modeNpc'))+box('Memory - Remus',recall(t('이전 Scene','Older Scenes'),'modeOld')),true)+drawer(t('개별 기억','Individual memories'),box('Memory - Remus',recall('001 - The red letter','modeScene')+recall('002 - The promise','modePromise')),false)+info(t('최근 Scene 3개는 기본 상시 주입입니다. 기존 본문과 신규 항목 설정은 유지합니다.','The latest 3 scenes default to always-on. Existing text and new-entry defaults are preserved.'))+actions(primary('recall-review',t('변경 내용 검토','Review changes')))+(s.recallReview?box(t('변경 내용 검토','Review changes'),value('Core Memory',modes.find(x=>x[0]===s.modeCore)?.[1])+value('Current Continuity',modes.find(x=>x[0]===s.modeCurrent)?.[1])+actions(primary('apply-direct',save()),btn('recall-cancel',cancel()))):'');
  }
  else if(s.screen==='undo-collect'||s.screen==='undo-work'){body=box(t('복원 검토','Review restoration'),s.screen==='undo-work'?row(t('작업 이력','History'),sel('history',[['1',t('기억 조작 / 변경 2건','Memory revision / 2 changes')],['2',t('Scene 정비 / 변경 1건','Scene maintenance / 1 change')]],s.history)):'<div class="mb-list-line"><span>'+t('마지막 수집','Latest collection')+'</span><strong>Scene 13</strong></div>'+info(t('해당 수집으로 숨긴 메시지도 복원합니다.','Messages hidden by the collection are restored.')))+info(t('AI 요청 없이 복원합니다. 실제 환경에서는 이후 변경에 따라 제한될 수 있습니다.','Restores without an AI request. Later changes may restrict restoration in the actual extension.'))+actions(btn('restore',t('복원','Restore'),'primary'),btn('home',t('취소','Cancel')))}
  else if(s.screen==='npc'){body=box(t('NPC 정리','Organize NPCs'),check('c1','Sirius Black',s.c1)+row(t('저장 로어북','Save to'),sel('npcBook',[['existing','NPC - Remus'],['new',t('새 로어북 생성','Create lorebook')]],s.npcBook||'existing'))+actions(primary('apply-direct',t('선택 저장','Save selected'),!s.c1)))}else if(s.screen==='stats'){body=box(t('최근 수집 통계','Recent collection statistics'),value(t('저장 성공','Saved'),'3')+value(t('AI 요청','AI requests'),'4')+value(t('새 Scene','New scenes'),'4'))}else if(s.screen==='skip'){body=box(t('이미 저장한 메시지 범위','Already saved message ranges'),row(t('범위','Ranges'),text('skip',s.skip,'0-18, 22-25'))+info(t('원문 범위를 등록해 중복 수집을 피합니다. 새 기억을 만들거나 Hide를 변경하지 않습니다.','Registers source ranges to avoid duplicate collection. Does not create memories or change Hide.'))+actions(btn('apply-direct',t('등록','Register'),'primary'),btn('home',t('취소','Cancel'))))}
  if(s.screen==='home')body=help(t("Scene 압축·병합·분할, Nexus 중복·충돌 정리, 사건 수정, 기억 용량 확인, 지원되는 변경 되돌리기를 할 수 있습니다. 기존 압축·통합 기능을 대신하는 게으름뱅이 모드의 정비 기능입니다.","Shorten, merge and split Scenes; resolve duplicate or conflicting Nexus memories, revise events, check memory size and undo supported changes. This is Sloth mode’s alternative to the original compression and consolidation workflow."))+body;
  if(s.screen==='scene'&&s.stage==='input')body=picker(s.sceneOp==='shorten'?'compress':s.sceneOp,root)+body;
  shell(root,s.screen==='home'?t('기억 정비소','Memory Workshop'):(cfg()?.[2]|| (s.screen==='npc'?t('NPC 정리','Organize NPCs'):t('최근 수집 통계','Recent collection statistics'))),body,s.screen!=='home');
  if(s.screen==='home')root.querySelector('.mb-header').insertAdjacentHTML('beforeend',previewHelpButton('mb'));
 }
 function act(a){

  if(a==='merge-help'){const target=root.querySelector('[data-merge-help]');target.hidden=!target.hidden;root.querySelector('[data-mb="merge-help"]').setAttribute('aria-expanded',String(!target.hidden));return}
 else if(a==='merge-all'||a==='merge-none'){s.mergePicked=[];if(a==='merge-all')for(const i of s.mergeAvailable)if(!mergeConflict(i,s.mergePicked))s.mergePicked.push(i);updateMergeChoices();return}
 else if(a==='merge-language'){
  const opened=[...root.querySelectorAll('[data-merge-detail][open],[data-merge-body][open]')].map(d=>d.dataset.mergeDetail!==undefined?'[data-merge-detail="'+d.dataset.mergeDetail+'"]':'[data-merge-body="'+d.dataset.mergeBody+'"]');
  s.language=s.language==='original'?'translation':'original';draw();
  for(const selector of opened){const d=root.querySelector(selector);if(d){d.open=true;fillMergeDetail(d)}}
  return
 }
 else if(a==='merge-next'){if(s.mergeMode==='manual')s.stage='scope';else startMergeCandidates()}
 else if(a==='merge-scan'){if(s.mergeScope.length<2)return;s.mergeScope.sort((a,b)=>a-b);s.stage='review';s.c1=true;s.c2=s.c3=false;s.language='original';s.edit1=false;s.changeda1=false;s.a1=mergedDraft(mergedIds())}
 else if(a==='merge-review'){if(!s.mergePicked.length)return;s.mergeChosen=s.mergePicked[0];s.stage='review';s.c1=true;s.c2=s.c3=false;s.language='original';s.edit1=false;s.changeda1=false;s.a1=mergedDraft(mergedIds())}
 else if(a.startsWith('recall:')){const [,key,mode]=a.split(':');s[key]=mode;s.recallReview=false}else if(a==='recall-review'){s.recallReview=true}else if(a==='recall-cancel'){s.recallReview=false}else if(a.startsWith('scene:')){s.screen='scene';s.stage='input';s.sceneOp=a.split(':')[1];s.language='original';s.mergeMode='';s.mergePicked=[];s.notice=''}else if(a==='npc'||a==='stats'){s.screen=a}else if(a.startsWith('open:')){s.screen=a.split(':')[1];s.stage='input';s.notice='';s.language='original';if(s.screen.startsWith('keys-'))initKeys();if(s.screen==='held'){s.heldTarget='';s.heldError=''}}
 else if(a==='keys-list'){for(const r of keyRows())s['pick'+r.id]=s.screen==='keys-generate'&&s.keyMode==='auto';s.stage='scope'}
 else if(a==='keys-review'){for(const r of chosenKeys()){s['approve'+r.id]=true;const draft=(s.screen==='keys-clean'&&!s.keyAI?cleanupKeys(r):r.suggest).join('\n');s['draft'+r.id]=s['new'+r.id]=draft;r.keys.forEach((k,i)=>s['del'+r.id+i]=!!k);r.secondary.forEach((k,i)=>s['sec'+r.id+i]=false)}s.stage='review'}
 else if(a==='keys-language'||a==='held-language'){s.language=s.language==='original'?'translation':'original'}
 else if(a==='keys-apply'){const selected=chosenKeys().filter(r=>s['approve'+r.id]);if(!selected.length)return;if(s.screen!=='keys-delete'&&selected.some(r=>s.screen==='keys-generate'&&s['new'+r.id].split(/\n/).filter(k=>k.trim()).length>6)){s.keyError=t('생성할 기본 키워드는 최대 6개입니다.','Generate no more than six primary keywords.');draw();return}for(const r of selected){if(s.screen==='keys-delete'){r.keys=r.keys.filter((k,i)=>!s['del'+r.id+i]);r.secondary=r.secondary.filter((k,i)=>!s['sec'+r.id+i])}else{r.keys=s['new'+r.id].split(/\n/).map(k=>k.trim()).filter(Boolean)}}s.notice=t('선택한 키워드 변경을 적용했습니다.','Selected keyword changes applied.');s.screen='home';s.stage='input'}
 else if(a==='held-review'){s.stage='review';s.language='original'}
 else if(a==='held-save'){if(!s.heldTarget)return;if(manual&&s.heldTarget==='core'){s.heldError=t('Core 또는 Current Continuity가 이미 있습니다.','Core or Current Continuity already exists.');draw();return}if(s.heldTarget!=='discard'&&(!s.heldBody.trim()||s.heldTarget==='anchor'&&!s.heldTitle.trim())){s.heldError=t('제목과 본문을 확인하세요.','Check the title and body.');draw();return}s.heldPending=false;s.notice=s.heldTarget==='discard'?t('보류 제안을 폐기했습니다.','Held proposal discarded.'):t('보류 제안을 저장했습니다.','Held proposal saved.');s.screen='home';s.stage='input'}else if(a==='home'){s.screen='home';s.stage='input'}else if(a.startsWith('example:')){s.retconMode=a.split(':')[1];s.request=requestExamples[s.retconMode];s.notice=''}else if(a==='analyze'){if(s.screen==='retcon'){const match=Object.keys(requestExamples).find(id=>s.request.trim()===requestExamples[id]);if(!match){s.notice=t('위의 요청 예시를 선택해 각 변경안을 비교해 보세요.','Choose a request example to compare its proposals.');draw();return}s.retconMode=match} s.stage='review';s.language='original';s.c1=true;s.c2=proposals().length>1;s.c3=false;for(let i=1;i<=3;i++){s['edit'+i]=false;s['changeda'+i]=false;}if(s.screen==='nexus'){s.a1='They are longtime friends.';s.a2='They recently reconciled.';s.a3='Move the birthday event to Anchor.'}else if(s.screen==='scene'){s.a1=shorter()?shortSample(s.lengthToKeep):s.sceneOp==='merge'?'Timeline: Day 3 / Scene: They argued and reconciled. / Result: They agreed to talk openly.':s.sceneOp==='split'?'Timeline: Evening / Scene: A misunderstanding caused an argument. / Result: They need to talk.':'The two explained their misunderstanding, apologized and reconciled.';s.a2='Timeline: Later that night / Scene: Both apologized. / Result: They reconciled.'}else{resetRetcon()}}
 else if(a==='language'){for(let i=1;i<=3;i++){if(s['edit'+i])s['changeda'+i]=true;s['edit'+i]=false}s.language=s.language==='original'?'translation':'original'}else if(a.startsWith('edit:')){if(s.language==='translation')return;let n=a.split(':')[1];s['edit'+n]=!s['edit'+n];if(!s['edit'+n])s['changeda'+n]=true}
 else if(a==='apply'||a==='apply-direct'||a==='restore'){s.applied++;s.notice=a==='restore'?t('복원 완료.','Restoration complete.'):t('선택한 변경을 반영했습니다. 실제 기억은 변경되지 않습니다.','Changes applied.');s.screen='home';s.stage='input'}draw()}
 root.addEventListener('change',ev=>{const el=ev.target;
  if(manual&&el.dataset.mbf==='heldTarget'){s.language='original';s.heldError=''}
  if(el.dataset.mergeMode){s.mergeMode=el.dataset.mergeMode;draw();return}
  if(el.dataset.mergeScope){const id=Number(el.dataset.mergeScope);s.mergeScope=s.mergeScope.filter(x=>x!==id);if(el.checked)s.mergeScope.push(id);root.querySelector('[data-mb="merge-scan"]').disabled=s.mergeScope.length<2;return}
  if(el.dataset.mergeChoice!==undefined){const i=Number(el.dataset.mergeChoice);s.mergePicked=s.mergePicked.filter(x=>x!==i);if(el.checked&&!mergeConflict(i,s.mergePicked))s.mergePicked.push(i);updateMergeChoices();return}
  if(el.dataset.mbf==='all'){s.c1=s.c2=s.c3=el.checked}
 });
 function fillMergeDetail(el){if(!el.open||el.dataset.loaded==='1')return;
  if(el.dataset.mergeDetail!==undefined){const g=mergeGroups[Number(el.dataset.mergeDetail)];el.insertAdjacentHTML('beforeend','<div class="mb-record-body">'+g.ids.map(id=>'<section class="mb-merge-source"><strong>Scene '+String(id).padStart(3,'0')+' / '+e(example(...mergeSources[id].title))+'</strong><p>'+e(example(...mergeSources[id].reason))+'</p><details data-merge-body="'+id+'"><summary>'+t('본문','Body')+'</summary></details></section>').join('')+'</div>');el.dataset.loaded='1'}
  else if(el.dataset.mergeBody!==undefined){el.insertAdjacentHTML('beforeend','<p>'+e(example(...mergeSources[Number(el.dataset.mergeBody)].body))+'</p>');el.dataset.loaded='1'}
 }
 root.addEventListener('toggle',ev=>fillMergeDetail(ev.target),true);
 bind(root,s,draw,act)
}
function stats(root){
 const flow=root.dataset.slothRole==='stats'?window.slothFlow:null;
 let s={view:flow?'usage':'recent',cleared:false,confirm:false};
 const count=n=>Number(n).toLocaleString(ko?'ko-KR':'en-US');
 function draw(){let body='<div class="mb-tabs">'+[['recent',t('최근 수집','Recent collections')],['usage',t('AI 사용량','AI usage')],['recovery',t('복구','Recovery')]].map(([id,n])=>'<button data-mb="tab:'+id+'" aria-pressed="'+(s.view===id)+'">'+e(n)+'</button>').join('')+'</div>';
 if(flow&&s.view==='recent'&&!s.cleared){const saved=flow.get().saved;body+='<div class="mb-summary-strip"><span>'+t('저장 성공','Saved')+'<strong>1</strong></span><span>'+t('AI 요청','AI requests')+'<strong>'+saved.requests+'</strong></span><span>'+t('새 Scene','New scenes')+'<strong>'+saved.records.filter(x=>x.book==='Memory').length+'</strong></span></div>'+box(t('최근 수집 기록','Recent collections'),value(t('저장 범위','Saved range'),saved.range)+value(t('남은 메시지','Remaining messages'),saved.remaining)+value(t('AI 요청','AI requests'),saved.requests));}
 else if(s.view==='recent')body=s.cleared?body+info(t('통계가 없습니다.','No statistics.')):body+'<div class="mb-summary-strip"><span>'+t('저장 성공','Saved')+'<strong>3</strong></span><span>'+t('AI 요청','AI requests')+'<strong>4</strong></span><span>'+t('새 Scene','New scenes')+'<strong>4</strong></span></div>'+box(t('최근 수집 기록','Recent collections'),[13,12,11].map((n,i)=>'<details class="mb-record"><summary><strong>Scene '+n+'</strong><small>'+t('저장 성공','Saved')+'</small></summary><div class="mb-record-body">'+t('소요 시간','Duration')+': '+[24,18,31][i]+'s<br>'+t('AI 요청','AI requests')+': '+(i===1?2:1)+'</div></details>').join(''));
 else if(s.view==='usage')body+=s.cleared?info(t('통계가 없습니다.','No statistics.')):box(t('최근 수집 AI 사용량','Collection AI usage'),'<div class="mb-summary-strip"><span>'+t('입력','Input')+'<strong>'+count(flow?.get().saved?.input??24100)+'</strong></span><span>'+t('출력','Output')+'<strong>'+count(flow?.get().saved?.output??1560)+'</strong></span><span>'+t('캐시','Cache')+'<strong>8,000</strong></span></div>'+info(t('캐시 토큰은 중복 합산하지 않습니다. 실제 비용은 공급자에 따라 다릅니다.','Cached tokens are not double-counted. Actual cost depends on the provider.')));
 else body+=box(t('저장 복구','Save recovery'),info(t('저장 성공 후 기록 또는 Hide 확인에 문제가 생긴 경우, 기억과 숨긴 메시지를 먼저 확인합니다.','If recording or Hide verification fails after a successful save, inspect the stored memories and hidden messages first.'))+btn('recover',t('복구 안내 확인','Review recovery guidance'),'primary'));
 if(s.view!=='recovery'&&!s.cleared)body+=actions(btn(s.confirm?'clear-confirm':'clear',s.confirm?t('통계 삭제 확인','Confirm clearing stats'):t('로컬 통계 삭제','Clear local stats'),'quiet'),...(s.confirm?[btn('cancel',t('취소','Cancel'))]:[]));
 shell(root,t('최근 수집 통계','Recent collection statistics'),body)}
 bind(root,s,draw,a=>{if(a.startsWith('tab:')){s.view=a.split(':')[1];s.confirm=false}else if(a==='clear')s.confirm=true;else if(a==='clear-confirm'){s.cleared=true;s.confirm=false}else if(a==='cancel')s.confirm=false;else if(a==='recover'){let x=root.querySelector('.mb-content');x.insertAdjacentHTML('beforeend',info(t('기억 정비소의 마지막 수집 되돌리기에서 중단된 복원을 다시 시도할 수 있습니다.','Retry an interrupted rollback in Memory Workshop.')));return}draw()})
 if(flow)window.addEventListener('sloth-demo-update',ev=>{if(ev.detail.kind==='saved'){s.cleared=false;draw()}});
}

if(window.slothFlow)window.slothFlow.prepareExample(sceneRows,nexusRows[0]);
const roots=document.querySelectorAll('[data-memory-preview]');
if(roots.length){const link=document.createElement('link');link.rel='stylesheet';link.href='../assets/memory-guide-v1.css?v=modal110a';document.head.append(link)}
for(const root of roots){
 const p=preset(root);
 const fn=p==='tutorial'?tutorial:['quick','mini','collect','range','progress','review','start','side-run','side-review'].includes(p)?collection:['auto','side-config'].includes(p)?side:['npc','npc-review'].includes(p)?npc:['workshop','overview','nexus','retcon','retcon-review','scene-merge','scene-split','scene-shorten','inject','undo-collect','undo-work','skip'].includes(p)?workshop:p==='stats'?stats:settings;
 fn(root);
}
document.querySelectorAll('[data-showcase^="memory-"]:not([data-memory-preview])').forEach(root=>{const fn={'memory-collect':collection,'memory-side':side,'memory-npc':npc,'memory-workshop':workshop,'memory-stats':stats}[root.dataset.showcase];if(fn)fn(root)});
})();
