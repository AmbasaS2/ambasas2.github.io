/* Phrase Desk documentation simulator. UI layout follows upstream index.js (settings,
   composer, notebook, modal, prompt library). Each host owns only in-memory state. */
(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(a,b)=>ko?a:b,e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b=(id,label,cls='pd-lite-btn',disabled=false,extra='')=>'<button type="button" class="'+cls+'" data-pg="'+e(id)+'" '+(disabled?'disabled ':'')+extra+'>'+e(label)+'</button>';
const icon=(id,s,label,extra='',disabled=false)=>b(id,s,'pg-icon',disabled,'aria-label="'+e(label)+'" title="'+e(label)+'" '+extra);
const sel=(id,arr,v,disabled=false)=>'<select data-pgf="'+e(id)+'" '+(disabled?'disabled':'')+'>'+arr.map(([k,n])=>'<option value="'+e(k)+'" '+(String(k)===String(v)?'selected':'')+'>'+e(n)+'</option>').join('')+'</select>';
const inp=(id,v,ph='',type='text',extra='')=>'<input type="'+type+'" data-pgf="'+e(id)+'" value="'+e(v)+'" placeholder="'+e(ph)+'" aria-label="'+e(ph||id)+'" '+extra+'>';
const area=(id,v,ph='',ro=false)=>'<textarea data-pgf="'+e(id)+'" placeholder="'+e(ph)+'" aria-label="'+e(ph||id)+'" '+(ro?'readonly':'')+'>'+e(v)+'</textarea>';
const check=(id,label,on)=>'<label class="pd-checkline"><input type="checkbox" data-pgf="'+e(id)+'" '+(on?'checked':'')+'><span>'+e(label)+'</span></label>';
const field=(label,html)=>'<label class="pg-field"><span>'+e(label)+'</span>'+html+'</label>';
const two=(...x)=>'<div class="pd-setting-row pd-two">'+x.join('')+'</div>';
const actions=(...x)=>'<div class="pd-manage-buttons">'+x.join('')+'</div>';
const muted=s=>'<p class="pd-muted-line">'+String(s).split(/\n+/).map(e).join('<br>')+'</p>';
const status=s=>s?'<p role="status" class="pg-status">'+e(s)+'</p>':'';
const box=(title,text,cls='')=>'<div class="pd-correction-box '+cls+'"><small>'+e(title)+'</small><pre>'+e(text)+'</pre></div>';
const langs=[['en',t('영어','English')],['ko',t('한국어','Korean')],['fr',t('프랑스어','French')]];
const modes=[['ko',t('번역문만','Translation only')],['full',t('전체 원문·번역 병기','Full bilingual')],['dialogue',t('대사만 원문·번역 병기','Dialogue bilingual')]];
const groups=[['side_sentence',t('문장마다 (옆으로)','Sentence (side by side)')],['below_sentence',t('문장마다 (아래로)','Sentence (below)')],['by_line',t('줄마다 (줄바꿈 기준)','By line')],['by_paragraph',t('문단마다 (빈 줄 기준)','By paragraph')],['separate',t('번역문 위·원문 아래 (완전 분리)','Translation above, original below')]];
const levels=[['very_easy',t('초보','Beginner')],['easy',t('쉬움','Easy')],['normal',t('기본','Standard')],['hard',t('어려움','Hard')],['expert',t('고수','Expert')]];
const filters=[['all',t('전체','All')],['new',t('○ 새 표현','○ New')],['learning',t('◐ 외우는 중','◐ Learning')],['hard',t('◆ 어려움','◆ Difficult')],['known',t('● 외움','● Learned')],['favorite',t('★ 즐겨찾기','★ Favorites')]];
const counts=[5,10,15,20,30].map(n=>[n,t(n+'개',String(n))]);
const phrases=[
 ['Take it easy today','오늘은 좀 쉬어','Remus Lupin','“Take it easy today. You look exhausted.”','안심시키거나 휴식을 권하는 표현입니다.','Take a break','Ease up today'],
 ['I owe you one','신세 한 번 졌네','Sirius Black','“I owe you one, mate.”','도움을 받은 뒤 감사할 때 씁니다.','Thanks, I appreciate it','I’m in your debt'],
 ['Come to think of it','그러고 보니','James Potter','“Come to think of it, where’s my broom?”','새로 떠오른 생각을 꺼낼 때 씁니다.','Now that I think about it','Speaking of which'],
 ['Hold on a second','잠깐만 기다려','Peter Parker','“Hold on a second, my web shooter is stuck.”','잠시 기다려 달라고 할 때 씁니다.','Wait a moment','Hang on'],
 ['Make up for lost time','잃어버린 시간을 만회하다','Remus Lupin','“Let’s make up for lost time.”','시간이나 손실을 보충한다는 뜻입니다.','Catch up','Compensate for lost time'],
 ['Not a big deal','별일 아니야','Sirius Black','“It’s not a big deal.”','문제를 가볍게 넘길 때 쓰는 표현입니다.','No worries','Nothing serious']
];
const englishMeanings=['Take a rest today','I owe you a favor','Now that I think about it','Wait a moment','Compensate for lost time','Nothing serious'];
const makeNotes=()=>phrases.map((p,i)=>({id:i+1,text:p[0],meaning:t(p[1],englishMeanings[i]),source:p[2],context:p[3],translation:'',tag:'RP',memo:i===0?t('리무스가 다정하게 말할 때','Remus being reassuring'):'',status:i===1?'learning':i===2?'hard':i===4?'known':'new',fav:i===0,language:'en',target:ko?'ko':'en',explain:i===0?'':t(p[4],p[5]),grammar:'',alternatives:i===0?'':p[6],words:''}));
const stories=[
 {name:'Remus Lupin',initial:'R',lines:[['He leaned against the window and smiled.','그는 창가에 기대 미소를 지었다.','Il s’appuya contre la fenêtre et sourit.'],['The last of the sunlight caught his hair.','마지막 햇빛이 그의 머리카락에 내려앉았다.','Les derniers rayons du soleil éclairaient ses cheveux.'],['“Take it easy today. You look exhausted.”','“오늘은 좀 쉬어. 너 지쳐 보여.”','« Vas-y doucement aujourd’hui. Tu as l’air épuisé. »']],reason:['He wants to reassure his friend without making a fuss.','친구가 부담스럽지 않게 안심시키고 싶다.','Il veut rassurer son ami sans en faire trop.']},
 {name:'Remus Lupin',initial:'R',lines:[['He set his book aside.','그는 책을 옆에 내려놓았다.','Il posa son livre.'],['“I owe you one.”','“신세 한 번 졌네.”','« Je t’en dois une. »']],reason:['He remembers a favor.','그는 받은 도움을 떠올린다.','Il se souvient d’un service.']},
 {name:'Sirius Black',initial:'S',lines:[['Sirius laughed and opened the door.','시리우스가 웃으며 문을 열었다.','Sirius rit et ouvrit la porte.'],['“Not a big deal.”','“별일 아니야.”','« Ce n’est pas grave. »']],reason:['He plays it down.','그는 대수롭지 않게 넘긴다.','Il minimise la situation.']}
];
const idx=lang=>lang==='ko'?1:lang==='fr'?2:0;
const defaults={input:'Translate the user’s input into the study language. Preserve tone, formatting and intent.',output:'Translate the roleplay into the target language. Preserve narrative voice, dialogue and formatting.'};
const copy=o=>JSON.parse(JSON.stringify(o));
function mount(root){
 const preset=root.dataset.phrasePreview,now=new Date();
 const s={engine:'profile',profile:'main',auto:'off',mode:'full',group:'side_sentence',bracket:'square',study:'en',target:'auto',tokens:4096,advanced:false,basic:true,settingsOpen:true,blur:false,notes:false,aa:true,reasoning:false,reasonOpen:false,correction:false,translated:{},cached:{},reasonCache:{},swipe:0,rev:{},edits:{},reveals:{},foot:{},footList:false,selected:'',selectMenu:false,quickMenu:false,modal:'',notice:'',input:t('오늘은 좀 쉬어.','Prends un peu de repos aujourd’hui.'),inputOriginal:'',inputTranslated:false,sent:[],allOriginal:false,showNotebook:false,search:'',filter:'all',lang:'all',menu:false,allContext:false,context:{},more:{},notesData:makeNotes(),form:null,formId:null,font:13,level:'normal',quizLevel:'normal',count:10,quiz:[],qidx:0,picked:null,order:[],results:[],history:[],wrong:[],practiceHistory:[],year:now.getFullYear(),month:now.getMonth(),practiceNote:1,answer:'',practiceDone:false,promptLib:{input:{default:defaults.input},output:{default:defaults.output}},promptSelected:{input:'default',output:'default'},promptApplied:{input:'default',output:'default'},promptSaved:{input:defaults.input,output:defaults.output},promptDraft:{input:defaults.input,output:defaults.output},character:'',promptKind:'input',promptName:'',promptExpanded:'',promptHelp:{},pick:[false,false,false],recurringReady:false,backup:null,confirm:'',command:'/pd-translate-last',debug:false,reasonHelp:false,working:null};
 const target=()=>s.target==='auto'?(ko?'ko':'en'):s.target;
 // English guide uses French originals, so its translations are visibly distinct.
 const sourceIndex=()=>ko||target()!=='en'?0:2;
 const msgKey=(i)=>i===0?'r'+s.swipe:'s';
 const story=i=>stories[i===0?s.swipe:2];
 const activeNote=()=>s.notesData.find(n=>n.id===Number(s.practiceNote))||s.notesData[0];
 const say=(a,b)=>s.notice=t(a,b);
 const nextId=()=>Math.max(0,...s.notesData.map(n=>Number(n.id)||0))+1;
 const savedText=()=>s.selected||'Take it easy today';
 const sampleHist=()=>{s.history=[{id:1,time:now.toLocaleDateString(),correct:4,total:5,stage:'normal'}];s.wrong=[1];s.practiceHistory=[{id:2,time:now.toLocaleDateString(),target:'I owe you one',answer:'Thank you. I owe you one.',ok:true}]};
 const translationOn=(i=0)=>{const k=msgKey(i);if(s.edits[k]&&s.edits[k]!==story(i).lines.at(-1)[sourceIndex()]){say('수정한 원문에는 준비된 번역이 없습니다.','No translation is available for the edited source.');return false} s.cached[k]=true;s.translated[k]=true;if(s.reasoning)s.reasonCache[k]=true;return true};
 if(['quick','presets','settings','display','blur','footnotes','quickmenu','backup'].includes(preset))translationOn();
 if(preset==='blur'){s.blur=true;s.group='below_sentence'}
 if(preset==='footnotes'){s.notes=true;s.group='below_sentence'}
 if(preset==='correction'){s.input='I am agree with you.';s.correction=true}
 if(preset==='prompts'||preset==='debug'){s.advanced=true}
 if(preset==='selection'){s.selected='Take it easy today'}
 if(preset==='quickmenu')s.quickMenu=true;
 if(preset==='notebook')s.showNotebook=true;
 const standalone={ 'learning-settings':['open-manage',t('학습 설정 열기','Open learning settings')],enrich:['open-enrich',t('AI 어휘 교정 열기','Open vocabulary enrichment')],recurring:['open-recurring',t('반복 표현 찾기','Find recurring expressions')],quiz:['open-quiz',t('쪽지 시험 시작','Open quiz')],practice:['open-practice',t('AI 답변 연습','Open answer practice')],history:['open-history',t('이전 학습지 열기','Open study history')],calendar:['open-calendar',t('학습 달력 열기','Open calendar')],backup:['open-manage',t('학습 자료 관리','Manage learning data')],debug:['open-debug',t('디버그 로그 열기','Open debug logs')] };
 if(preset==='learning-settings'||preset==='backup')s.modal='manage';
 if(preset==='enrich')s.modal='enrich';
 if(preset==='recurring')s.modal='recurring';
 if(preset==='quiz')s.modal='quiz-setup';
 if(preset==='practice')s.modal='practice';
 if(preset==='history'){sampleHist();s.modal='history'}
 if(preset==='calendar'){sampleHist();s.modal='calendar'}
 if(preset==='debug')s.modal='debug';
 const levelLabel=v=>levels.find(x=>x[0]===v)?.[1]||v;
 const findNote=id=>s.notesData.find(n=>n.id===Number(id));
 const translatedLine=(text,id)=>'<button class="pg-meaning '+(s.blur&&!s.reveals[id]?'pg-blurred':'')+'" type="button" data-pg="reveal:'+e(id)+'" aria-label="'+e(t('뜻 표시 전환','Toggle meaning'))+'" aria-pressed="'+!!s.reveals[id]+'">'+e(text)+'</button>';
 function chatMessage(i=0){
  const st=story(i),k=msgKey(i),on=!!s.translated[k]&&!s.allOriginal;
  const lines=st.lines.map(x=>[x[sourceIndex()],x[idx(target())]]);
  if(s.edits[k])lines[lines.length-1][0]=s.edits[k];
  const renderOriginal=(txt,j)=>'<span class="pg-original" data-expression="'+(j===lines.length-1?'1':'0')+'">'+e(txt)+'</span>';
  let content='';
  if(!on)content=lines.map(([x],j)=>'<p>'+renderOriginal(x,j)+'</p>').join('');
  else if(s.mode==='ko')content=lines.map(([,y])=>'<p>'+e(y)+'</p>').join('');
  else if(s.mode==='full'&&s.group==='separate'&&!s.notes)content='<div class="pg-separate">'+lines.map(([,y],j)=>translatedLine(y,k+j)).join('')+'</div><hr>'+lines.map(([x],j)=>'<p>'+renderOriginal(x,j)+'</p>').join('');
  else content=lines.map(([x,y],j)=>{
   if(s.mode==='dialogue'&&j!==lines.length-1)return '<p>'+e(y)+'</p>';
   const brackets={square:['[',']'],curly:['{','}'],round:['(',')']}[s.bracket]||['[',']'];
   const pair=renderOriginal(x,j)+(s.notes?icon('foot:'+k+j,['¹','²','³'][j]||String(j+1),t('주석 보기','View note'),'aria-expanded="'+!!s.foot[k+j]+'"'):translatedLine(brackets[0]+y+brackets[1],k+j));
   return '<div class="pg-pair '+(s.mode==='full'&&s.group==='side_sentence'?'pg-side':'')+(s.group==='by_paragraph'?' pg-paragraph':s.group==='by_line'?' pg-line':'')+'">'+pair+(s.notes&&s.foot[k+j]?'<div class="pg-foot-popup">'+translatedLine(y,k+j)+'</div>':'')+'</div>';
  }).join('');
  if(on&&s.mode!=='ko'&&s.notes)content+='<div class="pg-foot-list">'+b('foot-list',(s.footList?'▾ ':'▸ ')+t('주석','Notes')+' ('+lines.length+')')+(s.footList?lines.map(([,y],j)=>'<div>'+['¹','²','³'][j]+' '+translatedLine(y,k+j)+'</div>').join(''):'')+'</div>';
  const reasoning=(preset==='reasoning'||s.reasoning)?'<div class="pg-reason">'+b('reason-open',(s.reasonOpen?'▾ ':'▸ ')+t('추론','Reasoning'),'pd-lite-btn')+(s.reasonOpen?'<p>'+e(s.reasonCache[k]&&on?st.reason[idx(target())]:st.reason[sourceIndex()])+'</p>':'')+'</div>':'';
  return '<div class="pg-message"><div class="pg-avatar">'+st.initial+'</div><div class="pg-msg-body"><div class="pg-msg-head"><strong>'+e(st.name)+'</strong><small>18:32</small><div class="pg-msg-tools">'+icon('edit-source:'+i,'✎',t('메시지 수정','Edit message'))+icon('globe:'+i,'🌐',t('번역 / 원문 전환 (길게: 재번역)','Translate / original (hold: retranslate)'), 'aria-pressed="'+on+'"')+'</div></div>'+reasoning+'<div class="pg-chat-text">'+content+'</div>'+(s.selected&&i===0&&(preset==='quick'||preset==='selection')?'<div class="pg-selection">'+icon('selection-aa','Aa',t('표현 작업','Expression actions'))+(s.selectMenu?'<div class="pd-menu">'+b('save-selection',t('표현 저장','Save expression'))+b('explain-selection',t('표현 알아보기','Learn about expression'))+'</div>':'')+'</div>':'')+(i===0&&['message','quick'].includes(preset)?'<div class="pg-swipe">'+icon('swipe-prev','‹',t('이전 응답','Previous swipe'))+'<small>'+(s.swipe+1)+' / 2</small>'+icon('swipe-next','›',t('다음 응답','Next swipe'))+'</div>':'')+'</div></div>';
 }
 function composer(){
  const menu=s.quickMenu&&s.aa?'<div class="pd-menu pg-quick-menu" role="group" aria-label="'+t('Phrase Desk 빠른 메뉴','Phrase Desk quick menu')+'">'+b('translate-all',t('전체 번역','Translate all'))+b('retranslate-all',t('전체 재번역','Retranslate all'))+b('translate-last',t('마지막 메시지 번역','Translate last message'))+'<div class="pg-quick-divider" aria-hidden="true"></div>'+b('save-selection',t('표현 저장','Save expression'),'pd-lite-btn',!s.selected)+b('open-recurring',t('반복 표현 찾기 (최근 10개)','Find repeated expressions (last 10)'))+'</div>':'';
  return '<div class="pg-composer-stack"><div class="pg-composer"><div class="pg-composer-actions">'+icon('input-globe','🌐',t('입력 번역 / 원문 토글','Translate input / original'))+(s.aa?'<div class="pg-aa-anchor">'+menu+icon('composer-aa','Aa',t('Phrase Desk 빠른 메뉴','Phrase Desk quick menu'),'aria-expanded="'+s.quickMenu+'"')+'</div>':'')+'</div>'+area('input',s.input,t('메시지 입력','Type a message'))+icon('send','➤',t('보내기','Send'))+'</div></div>'

 }

 function displayControls(){return '<div class="pd-two pg-three">'+field(t('채팅 번역','Chat translation'),sel('mode',modes,s.mode))+field(t('병기 번역 스타일','Bilingual style'),sel('group',groups,s.group,s.mode!=='full'))+field(t('병기 번역 괄호','Bilingual brackets'),sel('bracket',[['square',t('대괄호 [ ]','Square [ ]')],['curly',t('중괄호 { }','Curly { }')],['round',t('소괄호 ( )','Round ( )')]],s.bracket,s.mode==='ko'||(s.mode==='full'&&s.group==='separate')) )+'</div>'}
 const advancedChecks=()=>'<div class="pd-option-row">'+check('blur',t('병기 번역 뜻 블러 처리','Blur bilingual meanings'),s.blur)+check('notes',t('병기 번역을 주석으로 보기','Show bilingual translations as notes'),s.notes)+check('correction',t('보내기 전 입력 교정','Correct input before sending'),s.correction)+check('aa',t('입력창 Aa 버튼 표시','Show composer Aa'),s.aa)+'<div>'+check('reasoning',t('추론 블록 번역','Reasoning block translation'),s.reasoning)+icon('reason-help','ⓘ',t('추론 블록 번역 도움말','Reasoning translation help'))+(s.reasonHelp?muted(t('기본값은 꺼짐입니다.\n별도 번역 요청을 보낼 수 있습니다.','Off by default.\nMay require a separate translation request.')):'')+'</div></div>';
 function promptEditor(kind){
  const label=kind==='input'?t('입력 번역 프롬프트','Input translation prompt'):t('출력 번역 프롬프트','Output translation prompt'),v=s.promptSelected[kind],disabled=s.engine==='google';
  return '<div class="pd-setting-row pg-prompt"><div class="pd-preset-heading"><div><strong>'+label+'</strong>'+icon('prompt-help:'+kind,'ⓘ',t('도움말','Help'))+'</div><div class="pg-inline">'+icon('prompt-export:'+kind,'⇧',t('프롬프트 내보내기','Export prompt'),'',v==='default'||disabled)+icon('prompt-import:'+kind,'⇩',t('프롬프트 가져오기','Import prompt'),'',disabled)+icon('prompt-delete:'+kind,'▢',t('프롬프트 삭제','Delete prompt'),'',v==='default'||disabled)+'</div></div>'+(s.promptHelp[kind]?muted(t('기본은 읽기 전용입니다.\n새 프롬프트로 저장하고 편집한 뒤 디스켓을 눌러 적용하세요.','Default is read-only.\nSave as a new prompt, edit it, then save to apply.')):'')+'<div class="pd-preset-selection">'+sel('prompt-select:'+kind,Object.keys(s.promptLib[kind]).map(k=>[k,k==='default'?t('기본 프롬프트','Default prompt'):k]),v,disabled)+icon('prompt-save:'+kind,'💾',t('저장','Save'),'',disabled)+icon('prompt-rename:'+kind,'✎',t('프롬프트 이름 변경','Rename prompt'),'',disabled||v==='default')+icon('prompt-new:'+kind,'⊕',t('새 프롬프트로 저장','Save as new prompt'),'',disabled)+'</div>'+area('prompt-draft:'+kind,s.promptDraft[kind],label,disabled||v==='default')+'<div class="pg-inline pg-between"><small>'+e(s.promptDraft[kind]===s.promptSaved[kind]&&s.promptApplied[kind]===v?t('저장됨 ✓','Saved ✓'):t('저장하지 않은 변경','Unsaved selection or changes'))+'</small>'+icon('prompt-expand:'+kind,'↗',t('크게 보기','Expand editor'),'',disabled)+'</div></div>';
 }
 function settings(){
  return '<div class="pg-st-settings"><button class="pg-drawer" data-pg="settings-open" aria-expanded="'+s.settingsOpen+'"><b>Phrase Desk</b><span>'+(s.settingsOpen?'▾':'▸')+'</span></button>'+(s.settingsOpen?'<div class="pd-settings-inner"><div class="pg-settings-guide-header">'+'<button class="pg-drawer pg-subdrawer" data-pg="basic" aria-expanded="'+s.basic+'"><b>'+t('번역 설정','Translation settings')+'</b><span>'+(s.basic?'▾':'▸')+'</span></button>'+previewHelpButton('settings')+'</div>'+(s.basic?'<div class="pg-settings-content">'+field(t('번역 엔진','Translation engine'),sel('engine',[['profile',t('연결 프로필','Connection profile')],['google',t('구글 간편 번역','Quick Google Translation')]],s.engine))+two(field(t('연결 프로필','Connection profile'),sel('profile',[['main',t('메인 API','Main API')],['other','RP Translation']],s.profile,s.engine==='google')),field(t('자동 번역','Automatic translation'),sel('auto',[['off',t('꺼짐','Off')],['both',t('둘 다','Both')],['char',t('캐릭터만','Character only')],['user',t('유저만','User only')]],s.auto)))+displayControls()+two(field(t('학습 언어','Study language'),sel('study',langs,s.study)),field(t('번역 언어','Translation language'),sel('target',[['auto',t('실리태번 언어','SillyTavern language')],...langs],s.target)))+field(t('채팅 번역 최대 출력 토큰','Chat translation max output tokens'),inp('tokens',s.tokens,'','number','min="256" max="32768"'))+'</div>':'')+'<button class="pg-drawer pg-subdrawer" data-pg="advanced" aria-expanded="'+s.advanced+'"><b>'+t('고급 설정','Advanced settings')+'</b><span>'+(s.advanced?'▾':'▸')+'</span></button>'+(s.advanced?'<div class="pg-settings-content">'+advancedChecks()+promptEditor('input')+promptEditor('output')+field(t('현재 캐릭터 전용 프롬프트','Character-specific prompt')+' (Remus Lupin)',area('character',s.character,t('스펠링, 성별, 호칭, 말투 등','Names, gender, forms of address and tone'),s.engine==='google'))+'<small>'+t('자동 저장됨 ✓','Automatically saved ✓')+'</small>'+actions(b('clear-cache',t('이 채팅방 번역 캐시 삭제','Delete this chat’s translation cache')),b('open-debug',t('🐞 디버그 로그','🐞 Debug logs')))+'</div>':'')+'</div>':'')+'</div>';
 }
 const statusName=id=>filters.find(x=>x[0]===id)?.[1]||id;
 const visibleNotes=()=>s.notesData.filter(n=>(s.filter==='all'||s.filter==='favorite'&&n.fav||s.filter===n.status)&&(s.lang==='all'||s.lang===n.language)&&[n.text,n.meaning,n.tag,n.memo,n.source].join(' ').toLowerCase().includes(s.search.toLowerCase()));
 const noteActions=()=>'<div class="pd-notebook-menu-group"><b>'+t('표현 수집','Collect')+'</b>'+b('add-note',t('어휘 직접 추가','Add expression'))+b('open-enrich',t('AI 어휘 교정','AI vocabulary enrichment'))+b('open-recurring',t('반복 표현 찾기','Recurring expressions'))+'</div><div class="pd-notebook-menu-group"><b>'+t('학습','Study')+'</b>'+b('open-quiz',t('쪽지 시험','Vocabulary quiz'))+b('open-practice',t('AI 답변 연습','AI answer practice'))+b('open-history',t('이전 학습지','Study history'))+'</div>';
 function noteCard(n){return '<article class="pd-note" data-note-id="'+n.id+'"><div class="pd-top"><b>'+e(n.text)+'</b>'+icon('fav:'+n.id,n.fav?'★':'☆',t('즐겨찾기','Favorite'),'aria-pressed="'+n.fav+'"')+'</div><div class="pd-meaning">'+e(n.meaning||t('뜻 없음','No meaning'))+'</div><div class="pd-note-meta"><span class="pd-source">'+e(n.source)+'</span><span class="pd-tags">'+e(n.tag)+'</span></div><div class="pd-note-disclosures"><details '+(s.context[n.id]||s.allContext?'open':'')+' data-disclosure="context:'+n.id+'"><summary>'+t('문맥 보기','View context')+'</summary><div class="pd-context">'+e(n.context||'')+'<small>'+e(n.translation||'')+'</small></div></details><details '+(s.more[n.id]?'open':'')+' data-disclosure="more:'+n.id+'"><summary>'+t('더 알아보기','Learn more')+'</summary><div class="pd-context">'+[n.explain,n.grammar,n.alternatives,n.words,n.memo].filter(Boolean).map(x=>'<p>'+e(x)+'</p>').join('')+'</div></details></div><div class="pd-card-actions">'+sel('status:'+n.id,filters.slice(1,5),n.status)+'<div class="pd-card-tools">'+b('edit-note:'+n.id,t('수정','Edit'))+b('copy-note:'+n.id,t('복사','Copy'))+b('delete-note:'+n.id,t('삭제','Delete'))+'</div></div></article>'}
 function updateNoteList(){
  const list=root.querySelector('.pg-note-list');if(!list)return;const v=visibleNotes();list.innerHTML=v.map(noteCard).join('')||muted(t('검색 결과가 없습니다.','No matching expressions.'));root.querySelector('.pg-note-count').textContent=v.length+' / '+s.notesData.length;
  root.querySelectorAll('[data-filter-count]').forEach(n=>{const id=n.dataset.filterCount;n.textContent=s.notesData.filter(x=>id==='all'||id==='favorite'&&x.fav||x.status===id).length});
 }
 function notebook(){
  return '<div class="pd-popover pd-notebook"><header class="pd-head"><h2>Phrase Desk</h2><div class="pd-head-actions">'+icon('open-calendar','▦',t('학습 달력','Learning calendar'))+icon('open-manage','☷',t('설정','Settings'))+previewHelpButton('notes')+icon('close-notebook','×',t('닫기','Close'))+'</div></header><div class="pd-body"><aside class="pd-filterbar"><small>'+t('표현 상태','Expression status')+'</small>'+filters.map(([id,n])=>b('filter:'+id,n,'pg-filter',false,'aria-pressed="'+(s.filter===id)+'"') .replace('</button>','<span data-filter-count="'+id+'"></span></button>')).join('')+'</aside><div class="pg-notebook-main"><div class="pd-notebook-toolbar"><div class="pd-notebook-search"><label class="pd-notebook-search-field"><span>⌕</span>'+inp('search',s.search,t('표현·뜻·태그 검색','Search expressions, meanings, tags'),'search')+'</label><div class="pg-mobile-filter">'+sel('filter-mobile',filters,s.filter)+'</div>'+sel('lang',[['all',t('모든 언어','All languages')],...langs],s.lang)+'<div class="pd-notebook-menu-anchor">'+icon('menu','☰',t('표현 노트 메뉴','Notebook menu'),'aria-expanded="'+s.menu+'"')+'</div></div>'+(s.menu?'<div class="pd-menu pg-notebook-menu">'+noteActions()+'</div>':'')+'<div class="pd-notebook-results"><span class="pg-note-count"></span>'+b('all-context',s.allContext?t('문맥 모두 접기','Collapse contexts'):t('문맥 모두 펼치기','Expand contexts'))+'</div></div><div class="pg-note-list"></div></div></div></div>';
 }
 const formFields=()=>two(field(t('표현 언어','Expression language'),sel('form-language',langs,s.form.language)),field(t('뜻·해설 언어','Meaning/explanation language'),sel('form-target',langs,s.form.target)))+field(t('표현','Expression'),area('form-text',s.form.text))+field(t('뜻','Meaning'),inp('form-meaning',s.form.meaning))+field(t('문맥','Context'),area('form-context',s.form.context))+field(t('문맥 번역','Context translation'),area('form-translation',s.form.translation))+field(t('태그 쉼표로 구분','Tags separated by commas'),inp('form-tag',s.form.tag))+field(t('메모','Notes'),area('form-memo',s.form.memo))+(s.form.explain||s.formId!==null?'<details class="pg-details" open><summary>'+t('AI 해설 / 더 알아보기','AI explanation / Learn more')+'</summary>'+field(t('설명','Explanation'),area('form-explain',s.form.explain))+field(t('문법','Grammar'),area('form-grammar',s.form.grammar))+field(t('다른 표현','Alternatives'),area('form-alternatives',s.form.alternatives))+field(t('단어','Vocabulary'),area('form-words',s.form.words))+'</details>':'');
 function modal(title,body){return '<div class="pd-modal-backdrop"><div class="pd-modal" role="group" aria-label="'+e(title)+'">'+icon('close-modal','×',t('닫기','Close'))+'<h3>'+e(title)+'</h3>'+body+status(s.notice)+'</div></div>'}
 const manage=()=>'<div class="pd-manage-grid">'+field(t('앱 글씨 크기(px)','App font size (px)'),sel('font',[11,12,13,14,15,16,17,18].map(n=>[n,n]),s.font))+field(t('수집할 표현 수준','Expression level'),sel('level',levels,s.level))+field(t('쪽지 시험 단계','Quiz difficulty'),sel('quizLevel',levels,s.quizLevel))+field(t('쪽지 시험 개수','Quiz question count'),sel('count',counts,s.count))+'</div>'+actions(b('export-learning',t('노트 내보내기','Export notebook')),b('import-learning',t('노트 가져오기','Import notebook')),b('reset-learning',t('Phrase Desk 초기화','Reset Phrase Desk'),'pd-danger-btn'))+'<input type="file" accept=".json,application/json" data-pg-file="learning" hidden>';
 function blankForm(text='',explain=false){const n=s.notesData.find(n=>n.text===text);s.formId=null;s.form={text,meaning:explain?(n?.meaning||t('오늘은 좀 쉬어','Take a rest')):'',context:text?story(0).lines.map(x=>x[sourceIndex()]).join('\n'):'',translation:'',tag:'',memo:'',source:'Remus Lupin',language:s.study,target:target(),explain:explain?t('상대를 안심시키거나 휴식을 권하는 표현입니다.','Use this to reassure someone or suggest a rest.'):'',grammar:explain?'take + it + easy':'',alternatives:explain?'Take a break.':'',words:''};s.modal='note-form';s.selectMenu=false;s.quickMenu=false}
 function createQuestions(ids){
  let pool=s.notesData.filter(n=>n.text&&n.meaning&&(!ids||ids.includes(n.id)));
  const refs=s.notesData.filter(n=>n.meaning);
  if(s.quizLevel==='expert')pool=pool.filter(n=>{const z=n.text.split(/\s+/).length;return z>=4&&z<=8&&n.context.includes(n.text)||z>=4&&z<=8&&n.context.toLowerCase().includes(n.text.toLowerCase())});
  const n=Math.min(Number(s.count),pool.length);
  if(!n||refs.length<(s.quizLevel==='very_easy'?2:s.quizLevel==='easy'?3:4)&&!['expert'].includes(s.quizLevel)){say('문제를 만들 표현이나 선택지가 부족합니다.','Not enough expressions or answer choices.');return false}
  s.quiz=pool.slice(0,n).map((x,i)=>{
   const words=x.text.split(/\s+/),context=x.context||x.text;
   if(s.quizLevel==='expert'||s.quizLevel==='hard'&&i%2===1&&words.length>=3&&words.length<=6)return{nid:x.id,prompt:context.replace(new RegExp(x.text.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&'),'i'),'_____'),tokens:[...words.slice(1),words[0]],correct:x.text,hint:s.quizLevel==='hard'?x.meaning:'',kind:t('표현 순서','Word order')};
   const reverse=s.quizLevel!=='very_easy'&&i%3===1,cloze=['normal','hard'].includes(s.quizLevel)&&i%3===2&&context.toLowerCase().includes(x.text.toLowerCase());
   const count=s.quizLevel==='very_easy'?2:s.quizLevel==='easy'?3:4,correct=reverse||cloze?x.text:x.meaning,others=refs.filter(n=>n.id!==x.id).slice(0,count-1).map(n=>reverse||cloze?n.text:n.meaning);
   const pos=i%count,choices=[...others];choices.splice(pos,0,correct);
   return{nid:x.id,prompt:cloze?context.replace(new RegExp(x.text.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&'),'i'),'_____'):reverse?x.meaning:x.text,choices,correct,kind:cloze?t('문맥 적용','Context gap'):reverse?t('표현 회상','Expression recall'):t('뜻 이해','Meaning')};
  });s.qidx=0;s.picked=null;s.order=[];s.results=[];s.modal='quiz';return true
 }
 function quizBody(){
  const q=s.quiz[s.qidx];if(!q)return muted(t('문제가 없습니다.','No questions.'));
  const graded=s.picked!==null,correct=graded&&s.picked===q.correct;
  return '<div class="pd-quiz-type">'+e(levelLabel(s.quizLevel)+' · '+q.kind)+'</div><p class="pd-quiz-prompt">'+e(q.prompt)+'</p>'+(q.hint?muted(q.hint):'')+(q.choices?q.choices.map((x,i)=>b('answer:'+i,x,'pd-choice '+(graded?(x===q.correct?'ok':x===s.picked?'bad':''):''),graded)).join(''):muted(t('아래 단어를 눌러 순서를 완성하세요.','Choose words in order.'))+actions(...q.tokens.map((w,i)=>b('word:'+i,w,'pd-lite-btn',graded||s.order.includes(i))))+'<div class="pg-answer-line">'+e(s.order.map(i=>q.tokens[i]).join(' '))+'</div>'+actions(b('clear-order',t('처음부터','Reset'),'pd-lite-btn',graded),b('submit-order',t('정답 확인','Check answer'),'pd-primary',graded||s.order.length!==q.tokens.length)))+(graded?'<div class="pd-feedback '+(correct?'ok':'bad')+'"><b>'+t(correct?'정답입니다.':'오답입니다.',correct?'Correct.':'Incorrect.')+'</b><p>'+e(q.correct)+'</p></div>'+b('next-question',s.qidx+1===s.quiz.length?t('결과 보기','Results'):t('다음','Next'),'pd-primary'):'');
 }
 function practiceBody(){
  const n=activeNote();if(!n)return muted(t('저장된 표현이 필요합니다.','A saved expression is required.'));
  if(s.practiceDone){const used=s.answer.toLowerCase().includes(n.text.toLowerCase());return '<div class="pd-feedback '+(used?'ok':'bad')+'"><small>'+t('목표 표현 사용 여부','Target phrase usage')+'</small><b>'+t(used?'목표 표현을 사용했어요.':'목표 표현이 빠졌어요.',used?'Target phrase used.':'Target phrase missing.')+'</b><pre>'+e(n.context.replace(/[“”]/g,''))+'</pre>'+muted(t('목표 표현의 포함 여부만 확인합니다.','Checks whether the target phrase is present.'))+'</div>'+actions(b('retry-practice',t('같은 질문 다시 답하기','Answer the same question again')),b('open-history',t('이전 학습지','Study history')))}
  const questions=['What would you say to me if I looked exhausted?','What would you say after I helped you?','What did you suddenly remember?','What would you say if you needed another moment?','What would you say about the time we missed?','How would you reassure me about a small mistake?'];
  return field(t('목표 표현','Target expression'),sel('practiceNote',s.notesData.map(x=>[x.id,x.text]),n.id))+'<div class="pd-practice-card"><small>'+t('반드시 써볼 목표 표현','Target expression')+'</small><b>'+e(n.text)+'</b><em>'+e(n.meaning)+'</em></div><div class="pd-practice-question"><small>Remus Lupin'+t('의 질문','’s question')+'</small><p>'+e(questions[(n.id-1)%questions.length])+'</p></div>'+field(t('답변','Answer'),area('answer',s.answer,t('목표 표현을 넣어 한두 문장 답해보세요.','Use the target expression in one or two sentences.')))+actions(b('practice-submit',t('답변 교정','Review answer'),'pd-primary'));
 }
 function calendar(){const first=new Date(s.year,s.month,1).getDay(),total=new Date(s.year,s.month+1,0).getDate(),current=s.year===now.getFullYear()&&s.month===now.getMonth();return '<div class="pd-cal-head">'+b('month-prev',t('이전 달','Previous month'))+'<b>'+s.year+'. '+String(s.month+1).padStart(2,'0')+'</b>'+b('month-next',t('다음 달','Next month'))+'</div><div class="pd-cal-summary">'+t('쪽지 시험','Quizzes')+' '+(current?s.history.length:0)+' · '+t('AI 답변 연습','Answer practice')+' '+(current?s.practiceHistory.length:0)+'</div><div class="pd-cal-grid">'+(ko?['일','월','화','수','목','금','토']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']).map(x=>'<small>'+x+'</small>').join('')+Array.from({length:first},()=>'<div></div>').join('')+Array.from({length:total},(_,i)=>{const day=i+1,done=current&&day===now.getDate()&&(s.history.length+s.practiceHistory.length>0);return '<div class="pd-cal-cell '+(done?'done':'')+' '+(current&&day===now.getDate()?'today':'')+'"><b>'+day+'</b>'+(done?'<small>'+t('시험','Quiz')+' '+s.history.length+'<br>'+t('연습','Practice')+' '+s.practiceHistory.length+'</small>':'')+'</div>'}).join('')+'</div>'}
 function history(){return '<h4>'+t('오답노트','Mistakes')+'</h4>'+b('retry-wrongs',t('오답 표현 다시 풀기','Retry mistakes')+' ('+s.wrong.length+')','pd-primary',!s.wrong.length)+s.wrong.map(id=>'<div class="pg-history-row"><b>'+e(findNote(id)?.text)+'</b>'+b('delete-wrong:'+id,t('삭제','Delete'))+'</div>').join('')+'<h4>'+t('쪽지 시험 기록','Quiz history')+'</h4>'+(s.history.map(x=>'<details class="pg-details"><summary>'+e(x.time+' · '+x.correct+'/'+x.total)+'</summary><p>'+e(levelLabel(x.stage))+'</p>'+b('delete-history:'+x.id,t('시험 기록 삭제','Delete quiz record'))+'</details>').join('')||muted(t('기록이 없습니다.','No records.')))+'<h4>'+t('AI 답변 연습 기록','Answer practice history')+'</h4>'+(s.practiceHistory.map(x=>'<details class="pg-details"><summary>'+e(x.time+' · '+x.target)+'</summary><p>'+e(x.answer)+'</p>'+b('delete-practice:'+x.id,t('연습 기록 삭제','Delete practice record'))+'</details>').join('')||muted(t('기록이 없습니다.','No records.')))}
 const candidates=[['You have a point',t('일리가 있네','That is a fair point')],['Give me a break',t('좀 봐줘','Go easy on me')],['For what it’s worth',t('참고가 될지 모르겠지만','In case it helps')]];
 function modalBody(){
  switch(s.modal){
   case 'correction':return modal(t('보내기 전 입력 교정','Correct input before sending'),box(t('원문','Original'),s.input)+box(t('추천','Suggestion'),'I agree with you.','ok')+'<div class="pd-correction-notes"><small>'+t('간단 설명','Explanation')+'</small><p>'+t('agree는 일반 동사이므로 am이 필요하지 않습니다.','Agree is a verb, so am is unnecessary.')+'</p></div><div class="pd-correction-actions">'+b('correction-save',t('표현 저장','Save expression'))+b('send-original',t('원문 그대로 보내기','Send original'))+b('send-fixed',t('추천문으로 보내기','Send suggestion'),'pd-primary')+b('close-modal',t('취소','Cancel'))+'</div>');
   case 'note-form':return modal(s.formId===null?t('표현 저장','Save expression'):t('어휘 수정','Edit expression'),formFields()+actions(b('save-note',t('저장','Save'),'pd-primary')));
   case 'manage':return modal(t('Phrase Desk 설정','Phrase Desk settings'),manage());
   case 'enrich':{const n=s.notesData[0];return modal(t('AI 어휘 교정','AI vocabulary enrichment'),n?box(n.text,n.meaning+'\n'+n.memo)+box(t('설명','Explanation'),n.explain||t('아직 비어 있습니다.','Empty'))+box(t('다른 표현','Alternatives'),n.alternatives||t('아직 비어 있습니다.','Empty'))+actions(b('enrich-fill',t('빈 항목 채우기','Fill missing fields'),'pd-primary')):muted(t('저장된 표현 없음','No expressions')))}
   case 'recurring':return modal(t('반복 표현 찾기','Recurring expressions'),field(t('수집할 표현 수준','Expression level'),sel('level',levels,s.level))+actions(b('find-recurring',t('반복 표현 찾기 (최근 10개)','Find recurring expressions (last 10)'),'pd-primary'))+(s.recurringReady?'<div class="pd-repeat-list">'+candidates.map(([x,y],i)=>'<label class="pd-row pd-repeat-row"><input type="checkbox" data-pgf="pick:'+i+'" '+(s.pick[i]?'checked':'')+'><span><b>'+e(x)+'</b><em>'+e(y)+'</em></span></label>').join('')+'</div>'+actions(b('save-recurring',t('선택한 표현 저장','Save selected expressions'),'pd-primary',!s.pick.some(Boolean))):''));
   case 'quiz-setup':return modal(t('쪽지 시험 설정','Quiz settings'),field(t('쪽지 시험 단계','Quiz difficulty'),sel('quizLevel',levels,s.quizLevel))+field(t('쪽지 시험 개수','Quiz question count'),sel('count',counts,s.count))+muted(t('저장한 표현 수: ','Saved expressions: ')+s.notesData.length)+actions(b('start-quiz',t('시험 시작','Start quiz'),'pd-primary')));
   case 'quiz':return modal(t('쪽지 시험','Vocabulary quiz')+' '+(s.qidx+1)+'/'+s.quiz.length,quizBody());
   case 'quiz-done':return modal(t('쪽지 시험 결과','Quiz results'),'<div class="pg-score">'+s.results.filter(x=>x.ok).length+' / '+s.results.length+'</div>'+s.results.map(x=>'<div class="pg-history-row">'+e(findNote(x.nid)?.text)+' <b>'+(x.ok?'✓':'×')+'</b></div>').join('')+actions(b('open-quiz',t('다시 풀기','Try again')),b('open-history',t('이전 학습지','Study history'))));
   case 'practice':return modal(s.practiceDone?t('AI 답변 연습 결과','Answer practice results'):t('AI 답변 연습','AI answer practice'),practiceBody());
   case 'history':return modal(t('이전 학습지','Study history'),history());
   case 'calendar':return modal(t('학습 달력','Learning calendar'),calendar());
   case 'prompt-name':return modal(s.confirm==='rename'?t('프롬프트 이름 변경','Rename prompt'):t('새 프롬프트 이름','New prompt name'),field(t('이름','Name'),inp('promptName',s.promptName))+actions(b('confirm-prompt-name',t('저장하기','Save'),'pd-primary'),b('close-modal',t('취소','Cancel'))));
   case 'prompt-expanded':return modal(s.promptKind==='input'?t('입력 번역 프롬프트','Input translation prompt'):t('출력 번역 프롬프트','Output translation prompt'),area('prompt-draft:'+s.promptKind,s.promptDraft[s.promptKind],'',s.promptSelected[s.promptKind]==='default')+actions(b('close-modal',t('닫기','Close')),b('prompt-save:'+s.promptKind,t('💾 저장','💾 Save'),'pd-primary')));
   case 'prompt-import':return modal(t('프롬프트 가져오기','Import prompt'),'<input type="file" accept=".json,application/json" data-pg-file="prompt">');
   case 'edit-source':return modal(t('원문 수정','Edit original'),area('editText',s.editText)+actions(b('save-source',t('저장','Save'),'pd-primary'),b('close-modal',t('취소','Cancel'))));
   case 'confirm':return modal(t('확인','Confirm'),muted(s.confirm==='reset'?t('표현 노트, 시험, 오답, 연습 및 달력을 삭제합니다. 번역 설정과 캐시는 유지합니다.','Deletes learning records; translation settings and cache stay.'):s.confirm==='cache'?t('현재 채팅 모든 스와이프의 본문과 추론 번역을 삭제합니다.','Deletes body and reasoning translations for all current-chat swipes.'):t('선택한 항목을 삭제할까요?','Delete this item?'))+actions(b('confirm-delete',t('확인','Confirm'),'pd-primary'),b('close-modal',t('취소','Cancel'))));
   case 'debug':return modal(t('디버그 로그','Debug logs'),'<pre class="pg-debug">'+(s.debug?'':'[Phrase Desk] '+e(t('번역 엔진','Translation engine'))+': '+e(s.engine)+'\n[Phrase Desk] '+e(t('현재 캐릭터','Current character'))+': Remus Lupin\n[Phrase Desk] '+e(t('표현 노트','Notebook'))+': '+s.notesData.length)+'</pre>'+actions(b('copy-debug',t('로그 복사','Copy log')),b('clear-debug',t('로그 비우기','Clear log'))));
   default:return '';
  }
 }
 function draw(){
  const focused=root.contains(document.activeElement)?document.activeElement?.dataset?.pg:null;
  let body='';
  if(preset==='presets')body+=actions(b('preset:fast',t('빠르게 번역','Quick translation')),b('preset:voice',t('캐릭터 말투 살리기','Preserve character voice')),b('preset:study',t('원문과 함께 공부','Study bilingual')));
  if(['presets','settings','prompts'].includes(preset))body+=settings();
  if(preset==='display')body+='<div class="pg-st-settings">'+displayControls()+'</div>';
  if(preset==='reasoning')body+='<div class="pg-st-settings">'+check('reasoning',t('추론 블록 번역','Reasoning block translation'),s.reasoning)+'</div>';
  if(preset==='footnotes'||preset==='blur')body+='<div class="pg-st-settings">'+check('blur',t('병기 번역 뜻 블러 처리','Blur meanings'),s.blur)+check('notes',t('병기 번역을 주석으로 보기','Numbered notes'),s.notes)+'</div>';
  if(['quick','presets','settings','reasoning','display','message','commands','blur','footnotes','composer','correction','selection','quickmenu','backup'].includes(preset)){
   body+='<div class="pg-st-chat">'+chatMessage()+(['commands','quickmenu'].includes(preset)?chatMessage(1):'')+s.sent.map(x=>'<div class="pg-user-message"><b>'+t('유저','User')+'</b><p>'+e(x)+'</p></div>').join('')+(['quick','composer','correction','quickmenu'].includes(preset)?composer():'')+'</div>';
   if(preset==='commands')body+=actions(sel('command',[['/pd-translate-last','/pd-translate-last'],['/pd-translate-all','/pd-translate-all'],['/pd-translate-all force=true','/pd-translate-all force=true']],s.command),b('run-command','▶ '+t('실행','Run'),'pd-primary'));
   if(preset==='message')body+=muted(t('길게 누르거나 우클릭하면 재번역합니다.','Hold or right-click the globe to retranslate.'));
   if(['selection','quick','quickmenu'].includes(preset)&&!s.selected)body+=muted(t('원문을 드래그해 표현을 선택하세요.','Select an original phrase.'));
  }
  if(s.showNotebook&&!s.modal)body+=notebook();
  else if(!s.modal&&!s.quickMenu){
   if(standalone[preset])body+=actions(b(...standalone[preset]));
   else if(['quick','selection','notebook'].includes(preset))body+=actions(b('open-notebook',t('Phrase Desk 열기','Open Phrase Desk')));
  }
  if(s.modal)body+=modalBody();else body+=status(s.notice);
  root.innerHTML='<div class="pg-workspace" style="--pg-font:'+s.font+'px">'+body+'</div>';updateNoteList();
  if(focused){const next=Array.from(root.querySelectorAll('[data-pg]')).find(x=>x.dataset.pg===focused&&!x.disabled);next?.focus({preventScroll:true})}
 }
 function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function retranslate(i){const k=msgKey(i);if(s.working){clearTimeout(s.working.timer);s.working=null;say('재번역을 취소했습니다. 기존 번역은 유지됩니다.','Retranslation cancelled; previous translation retained.');draw();return}say('재번역 중… 지구본을 누르면 취소합니다.','Retranslating… press the globe to cancel.');s.working={timer:setTimeout(()=>{s.working=null;s.rev[k]=(s.rev[k]||0)+1;if(translationOn(i))say('원문부터 다시 번역했습니다.','Retranslated from the original.');draw()},750)};draw()}
 function setInputTranslation(force=false){if(s.inputTranslated&&!force){s.input=s.inputOriginal;s.inputTranslated=false;return}const original=s.inputTranslated?s.inputOriginal:s.input, map={'오늘은 좀 쉬어.':'Take it easy today.','나는 네 말에 동의해.':'I agree with you.','Prends un peu de repos aujourd’hui.':'Take it easy today.','Take it easy today.':s.study==='ko'?'오늘은 좀 쉬어.':s.study==='fr'?'Vas-y doucement aujourd’hui.':'Take it easy today.'};let val=map[original.trim()];if(s.study==='fr'&&val==='Take it easy today.')val='Vas-y doucement aujourd’hui.';if(s.study==='ko'&&val==='Take it easy today.')val='오늘은 좀 쉬어.';if(!val){say('다른 문장은 번역할 수 없습니다.','This sentence is not available for translation.');return}s.inputOriginal=original;s.input=val;s.inputTranslated=true}
 function send(text){if(text.trim())s.sent.push(text);s.input='';s.inputTranslated=false;s.modal='';s.quickMenu=false}
 function markQuestion(answer){if(s.picked!==null)return;const q=s.quiz[s.qidx];s.picked=answer;s.results.push({nid:q.nid,ok:answer===q.correct});if(answer!==q.correct&&!s.wrong.includes(q.nid))s.wrong.push(q.nid)}
 function choosePrompt(kind,name){s.promptSelected[kind]=name;s.promptDraft[kind]=s.promptLib[kind][name]}
 function act(action){
  const [a,v]=action.split(':');s.notice='';
  if(a==='settings-open')s.settingsOpen=!s.settingsOpen;
  else if(a==='basic')s.basic=!s.basic;
  else if(a==='advanced')s.advanced=!s.advanced;
  else if(a==='preset'){s.engine=v==='fast'?'google':'profile';s.auto=v==='fast'?'char':'off';s.mode=v==='fast'?'ko':v==='voice'?'dialogue':'full';s.blur=v!=='fast';translationOn()}
  else if(a==='globe'){if(s.working){clearTimeout(s.working.timer);s.working=null;say('재번역 취소. 기존 번역 유지.','Cancelled; previous translation retained.')}else{const k=msgKey(Number(v));if(!s.cached[k])translationOn(Number(v));else{s.translated[k]=!s.translated[k];if(s.reasoning&&!s.reasonCache[k])s.reasonCache[k]=true}}}
  else if(a==='retranslate'){retranslate(Number(v));return}
  else if(a==='reveal')s.reveals[v]=!s.reveals[v];
  else if(a==='foot')s.foot[v]=!s.foot[v];
  else if(a==='foot-list')s.footList=!s.footList;
  else if(a==='reason-open')s.reasonOpen=!s.reasonOpen;
  else if(a==='reason-help')s.reasonHelp=!s.reasonHelp;
  else if(a==='swipe-next'||a==='swipe-prev'){s.swipe=1-s.swipe;s.selected='';s.selectMenu=false}
  else if(a==='edit-source'){s.editIndex=Number(v);s.editText=s.edits[msgKey(s.editIndex)]||story(s.editIndex).lines.at(-1)[sourceIndex()];s.modal='edit-source'}
  else if(a==='save-source'){const k=msgKey(s.editIndex);s.edits[k]=s.editText;delete s.cached[k];delete s.translated[k];delete s.reasonCache[k];s.modal='';say('원문 수정으로 저장된 번역이 초기화되었습니다.','Editing the original cleared its translation.')}
  else if(a==='run-command'||['translate-all','retranslate-all','translate-last'].includes(a)){
   const command=a==='run-command'?s.command:a==='translate-last'?'/pd-translate-last':a==='retranslate-all'?'/pd-translate-all force=true':'/pd-translate-all';
   const available=['commands','quickmenu'].includes(preset)?[0,1]:[0];
   const last=command==='/pd-translate-last',force=command==='/pd-translate-all force=true';
   const targets=last?[available.at(-1)]:available;
   const refresh=force||(last&&!!s.cached[msgKey(targets[0])]);
   if(s.allOriginal){available.forEach(i=>s.translated[msgKey(i)]=false);s.allOriginal=false}
   s.quickMenu=false;
   let ok=true;
   for(const i of targets){const k=msgKey(i);if(!refresh&&s.translated[k])continue;if(translationOn(i)){if(refresh)s.rev[k]=(s.rev[k]||0)+1}else ok=false}
   if(ok)say(refresh?'원문부터 다시 번역했습니다.':last?'마지막 메시지를 번역했습니다.':'현재 화면의 메시지 번역을 완료했습니다.',refresh?'Retranslated from the original.':last?'Translated the last message.':'Translated the requested loaded messages.')
  }
  else if(a==='selection-aa')s.selectMenu=!s.selectMenu;
  else if(a==='save-selection')blankForm(savedText());
  else if(a==='explain-selection')blankForm(savedText(),true);
  else if(a==='input-globe')setInputTranslation();
  else if(a==='input-retranslate')setInputTranslation(true);
  else if(a==='composer-aa'){s.allOriginal=!s.allOriginal;s.quickMenu=false}
  else if(a==='quick-menu')s.quickMenu=!s.quickMenu;
  else if(a==='send'){if(s.correction&&s.input.trim()==='I am agree with you.')s.modal='correction';else if(s.input.trim())send(s.input)}
  else if(a==='correction-save'){if(!s.notesData.some(n=>n.text==='I agree with you.'))s.notesData.push({id:nextId(),text:'I agree with you.',meaning:t('동의해요','I agree'),context:s.input,translation:'',tag:'Correction',memo:'',source:'Remus Lupin',status:'new',fav:false,language:s.study,target:target(),explain:'Agree is a verb.',grammar:'agree with',alternatives:'',words:''});say('저장했습니다.','Saved.')}
  else if(a==='send-original')send(s.input);
  else if(a==='send-fixed')send('I agree with you.');
  else if(a==='open-notebook'){s.showNotebook=true;s.quickMenu=false;s.modal=''}
  else if(a==='close-notebook'){s.showNotebook=false;s.menu=false}
  else if(a==='menu')s.menu=!s.menu;
  else if(a==='filter')s.filter=v;
  else if(a==='all-context'){s.allContext=!s.allContext;s.context={}}
  else if(a==='fav'){const n=findNote(v);if(n)n.fav=!n.fav}
  else if(a==='add-note'){blankForm();s.menu=false}
  else if(a==='edit-note'){const n=findNote(v);if(n){s.form=copy(n);s.formId=n.id;s.modal='note-form'}}
  else if(a==='save-note'){if(!s.form.text.trim()){say('표현을 입력해주세요.','Enter an expression.')}else{if(s.formId===null)s.notesData.unshift({...s.form,id:nextId(),status:'new',fav:false});else Object.assign(findNote(s.formId),s.form);s.modal='';say('저장했습니다.','Saved.');s.selected='';s.showNotebook=true}}
  else if(a==='copy-note'){navigator.clipboard?.writeText(findNote(v)?.text||'').then(()=>{say('복사했습니다.','Copied.');draw()}).catch(()=>{});}
  else if(a==='delete-note'){s.confirm='note';s.deleteId=Number(v);s.modal='confirm'}
  else if(a==='open-manage'){s.modal='manage';s.menu=false;s.quickMenu=false}
  else if(a==='open-enrich'){s.modal='enrich';s.menu=false;s.quickMenu=false}
  else if(a==='enrich-fill'){let changed=0;s.notesData.slice(0,20).forEach((n,i)=>{if(!n.explain){n.explain=t(phrases[i%phrases.length][4],phrases[i%phrases.length][5]);changed++}if(!n.alternatives)n.alternatives=phrases[i%phrases.length][6];if(!n.grammar)n.grammar=t('문맥 속 표현','Phrase in context');if(!n.translation)n.translation=n.meaning});say(changed?'빈 학습 정보를 채웠습니다.':'모든 카드의 설명이 채워져 있습니다.',changed?'Filled missing study information.':'All explanations are already filled.')}
  else if(a==='open-recurring'){s.modal='recurring';s.menu=false;s.quickMenu=false}
  else if(a==='find-recurring'){s.recurringReady=true;s.pick=[false,false,false]}
  else if(a==='save-recurring'){candidates.forEach(([text,meaning],i)=>{if(s.pick[i]&&!s.notesData.some(x=>x.text===text))s.notesData.push({id:nextId(),text,meaning,context:text,translation:'',tag:'Recurring',memo:'',source:'Remus Lupin',status:'new',fav:false,language:s.study,target:target(),explain:'',grammar:'',alternatives:'',words:''})});s.recurringReady=false;s.modal='';s.showNotebook=true;say('선택한 표현을 저장했습니다.','Selected expressions saved.')}
  else if(a==='open-quiz'){s.modal='quiz-setup';s.menu=false;s.quickMenu=false}
  else if(a==='start-quiz')createQuestions();
  else if(a==='answer')markQuestion(s.quiz[s.qidx].choices[Number(v)]);
  else if(a==='word'){if(!s.order.includes(Number(v)))s.order.push(Number(v))}
  else if(a==='clear-order')s.order=[];
  else if(a==='submit-order')markQuestion(s.order.map(i=>s.quiz[s.qidx].tokens[i]).join(' '));
  else if(a==='next-question'){if(s.qidx+1===s.quiz.length){s.history.unshift({id:Date.now(),time:now.toLocaleDateString(),correct:s.results.filter(x=>x.ok).length,total:s.results.length,stage:s.quizLevel});s.modal='quiz-done'}else{s.qidx++;s.picked=null;s.order=[]}}
  else if(a==='open-practice'){s.modal='practice';s.practiceDone=false;s.answer='';s.menu=false;s.quickMenu=false}
  else if(a==='practice-submit'){if(!s.answer.trim())say('답변을 입력해주세요.','Enter an answer.');else{const n=activeNote();s.practiceDone=true;s.practiceHistory.unshift({id:Date.now(),time:now.toLocaleDateString(),target:n.text,answer:s.answer,ok:s.answer.toLowerCase().includes(n.text.toLowerCase())})}}
  else if(a==='retry-practice')s.practiceDone=false;
  else if(a==='open-history'){s.modal='history';s.menu=false;s.quickMenu=false}
  else if(a==='retry-wrongs')createQuestions(s.wrong);
  else if(a==='delete-wrong')s.wrong=s.wrong.filter(x=>x!==Number(v));
  else if(a==='delete-history')s.history=s.history.filter(x=>x.id!==Number(v));
  else if(a==='delete-practice')s.practiceHistory=s.practiceHistory.filter(x=>x.id!==Number(v));
  else if(a==='open-calendar'){s.modal='calendar';s.menu=false;s.quickMenu=false}
  else if(a==='month-prev'||a==='month-next'){const d=new Date(s.year,s.month+(a==='month-prev'?-1:1),1);s.year=d.getFullYear();s.month=d.getMonth()}
  else if(a==='prompt-help')s.promptHelp[v]=!s.promptHelp[v];
  else if(a==='prompt-new'||a==='prompt-rename'){s.promptKind=v;s.promptName=a==='prompt-rename'?s.promptSelected[v]:'';s.confirm=a==='prompt-rename'?'rename':'new';s.modal='prompt-name'}
  else if(a==='confirm-prompt-name'){const k=s.promptKind,n=s.promptName.trim();if(!n||n==='default'||Object.hasOwn(s.promptLib[k],n)){say('다른 이름을 입력해주세요.','Choose a different name.')}else{if(s.confirm==='rename'){const old=s.promptSelected[k];s.promptLib[k][n]=s.promptLib[k][old];delete s.promptLib[k][old];if(s.promptApplied[k]===old)s.promptApplied[k]=n}else{s.promptLib[k][n]=s.promptDraft[k];s.promptApplied[k]=n;s.promptSaved[k]=s.promptDraft[k]}choosePrompt(k,n);s.modal='';say('저장했습니다.','Saved.')}}
  else if(a==='prompt-save'){if(s.promptSelected[v]!=='default')s.promptLib[v][s.promptSelected[v]]=s.promptDraft[v];s.promptApplied[v]=s.promptSelected[v];s.promptSaved[v]=s.promptDraft[v];say('저장했습니다.','Saved.')}
  else if(a==='prompt-expand'){s.promptKind=v;s.modal='prompt-expanded'}
  else if(a==='prompt-export'){download('phrase-desk-'+v+'-prompt.json',{kind:v,name:s.promptSelected[v],prompt:s.promptLib[v][s.promptSelected[v]]});say('프롬프트를 내보냈습니다.','Prompt exported.')}
  else if(a==='prompt-import'){s.promptKind=v;s.modal='prompt-import'}
  else if(a==='prompt-delete'){s.promptKind=v;s.confirm='prompt';s.modal='confirm'}
  else if(a==='clear-cache'){s.confirm='cache';s.modal='confirm'}
  else if(a==='reset-learning'){s.confirm='reset';s.modal='confirm'}
  else if(a==='export-learning'){s.backup={notebook:copy(s.notesData),quizHistory:copy(s.history),wrong:copy(s.wrong),practiceHistory:copy(s.practiceHistory)};download('phrase-desk-learning-preview.json',s.backup);say('학습 자료를 내보냈습니다.','Learning data exported.')}
  else if(a==='import-learning'){root.querySelector('[data-pg-file="learning"]')?.click();return}
  else if(a==='confirm-delete'){if(s.confirm==='cache'){s.cached={};s.translated={};s.reasonCache={};s.modal='';say('채팅 번역 캐시 삭제 완료.','Chat translation cache cleared.')}else if(s.confirm==='reset'){s.notesData=[];s.history=[];s.wrong=[];s.practiceHistory=[];s.modal='manage';say('학습 자료 초기화 완료.','Learning data reset.')}else if(s.confirm==='note'){s.notesData=s.notesData.filter(n=>n.id!==s.deleteId);s.modal=''}else if(s.confirm==='prompt'){const k=s.promptKind;delete s.promptLib[k][s.promptSelected[k]];choosePrompt(k,'default');s.promptApplied[k]='default';s.promptSaved[k]=defaults[k];s.modal=''}s.confirm=''}
  else if(a==='open-debug'){s.modal='debug'}
  else if(a==='copy-debug'){navigator.clipboard?.writeText(root.querySelector('.pg-debug')?.textContent||'').then(()=>{say('로그 복사 완료','Log copied');draw()}).catch(()=>{})}
  else if(a==='clear-debug'){s.debug=true}
  else if(a==='close-modal'){s.modal='';s.confirm=''}
  else return;
  draw()
 }
 // Real short/long press behavior; right-click and Shift+Enter are keyboard/mouse alternatives.
 let hold=null,suppress=false;
 const longAction=action=>action.startsWith('globe:')?'retranslate:'+action.split(':')[1]:action==='input-globe'?'input-retranslate':action==='composer-aa'?'quick-menu':'';
 root.addEventListener('pointerdown',ev=>{suppress=false;const el=ev.target.closest('[data-pg]'),action=el&&longAction(el.dataset.pg);if(!action||ev.button!==0)return;hold=setTimeout(()=>{hold=null;suppress=true;act(action)},550)});
 const stop=()=>{if(hold!==null)clearTimeout(hold);hold=null};
 root.addEventListener('pointerup',stop);root.addEventListener('pointercancel',stop);root.addEventListener('pointerleave',stop);
 root.addEventListener('contextmenu',ev=>{const el=ev.target.closest('[data-pg]'),action=el&&longAction(el.dataset.pg);if(action){ev.preventDefault();stop();act(action)}});
 root.addEventListener('keydown',ev=>{const el=ev.target.closest('[data-pg]'),action=el&&longAction(el.dataset.pg);if(action&&ev.key==='Enter'&&ev.shiftKey){ev.preventDefault();act(action)}else if(ev.key==='Escape'&&s.modal)act('close-modal')});
 root.addEventListener('click',ev=>{const el=ev.target.closest('[data-pg]');if(el&&!el.disabled){if(suppress){suppress=false;return}act(el.dataset.pg)}else if(ev.target.closest('.pg-original[data-expression="1"]')&&['selection','quick','quickmenu'].includes(preset)&&!window.getSelection()?.toString().trim()){s.selected='Take it easy today';draw()}});
 root.addEventListener('pointerup',()=>{if(!['selection','quick','quickmenu'].includes(preset))return;const selection=window.getSelection();if(selection?.toString().trim()&&root.contains(selection.anchorNode)&&root.contains(selection.focusNode)&&selection.anchorNode.parentElement.closest('.pg-original')){s.selected=selection.toString().trim();s.selectMenu=false;draw()}});
 root.addEventListener('toggle',ev=>{const d=ev.target.dataset?.disclosure;if(d){const [k,id]=d.split(':');s[k][id]=ev.target.open}},true);
 root.addEventListener('input',ev=>{const k=ev.target.dataset.pgf;if(!k)return;const v=ev.target.value;if(k==='search'){s.search=v;updateNoteList()}else if(k.startsWith('form-'))s.form[k.slice(5)]=v;else if(k.startsWith('prompt-draft:')){const kind=k.split(':')[1];s.promptDraft[kind]=v;const small=ev.target.closest('.pg-prompt')?.querySelector('.pg-between small');if(small)small.textContent=t('저장하지 않은 변경','Unsaved changes')}else if(['input','answer','character','promptName','editText'].includes(k)){s[k]=v;if(k==='input')s.inputTranslated=false}});
 root.addEventListener('change',async ev=>{
  const file=ev.target.dataset.pgFile;
  if(file){try{const f=ev.target.files[0];if(!f)return;const data=JSON.parse(await f.text());if(file==='prompt'){if(data.kind!==s.promptKind||typeof data.name!=='string'||typeof data.prompt!=='string'||data.name==='default')throw Error();s.promptLib[s.promptKind][data.name]=data.prompt;choosePrompt(s.promptKind,data.name);s.modal='';say('프롬프트를 가져왔습니다. 디스켓으로 적용하세요.','Prompt imported. Save to apply.')}else{if(!Array.isArray(data.notebook)||data.notebook.some(n=>!n||typeof n.text!=='string'||!Number.isFinite(n.id)))throw Error();s.notesData=data.notebook.map(n=>({...n,fav:!!n.fav}));s.history=Array.isArray(data.quizHistory)?data.quizHistory:[];s.wrong=Array.isArray(data.wrong)?data.wrong:[];s.practiceHistory=Array.isArray(data.practiceHistory)?data.practiceHistory:[];say('학습 자료 가져오기 완료','Learning data imported.')}}catch{say('올바른 JSON 파일을 선택해주세요.','Choose a valid JSON file.')}draw();return}
  const k=ev.target.dataset.pgf;if(!k)return;const v=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;
  if(k.startsWith('status:')){const n=findNote(k.split(':')[1]);if(n)n.status=v}
  else if(k.startsWith('prompt-select:'))choosePrompt(k.split(':')[1],v);
  else if(k.startsWith('pick:'))s.pick[Number(k.split(':')[1])]=v;
  else if(k.startsWith('form-')){s.form[k.slice(5)]=v;return}
  else if(k==='filter-mobile')s.filter=v;
  else if(['search','input','answer','character','promptName','editText'].includes(k)||k.startsWith('prompt-draft:'))return;
  else if(k==='tokens')s.tokens=Math.max(256,Math.min(32768,Number(v)||4096));
  else if(k==='font'||k==='count'||k==='practiceNote'){s[k]=Number(v);if(k==='practiceNote'){s.answer='';s.practiceDone=false}}
  else s[k]=v;
  draw()
 });
 draw();
}
document.querySelectorAll('[data-phrase-preview]').forEach(mount);
})();
