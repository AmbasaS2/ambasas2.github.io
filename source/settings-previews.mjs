// Interactive, client-only documentation examples. No ST code, API keys or requests.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=(l,k,e)=>l==='ko'?k:e;
const row=(l,label,html,help='')=>'<div class="setting-row"><div class="setting-label">'+esc(label)+(help?'<small>'+esc(help)+'</small>':'')+'</div><div class="setting-control">'+html+'</div></div>';
const opt=(v,label)=>[v,label];
const select=(name,options,value)=>'<select data-field="'+esc(name)+'" aria-label="'+esc(name)+'">'+options.map(o=>{let [v,txt]=Array.isArray(o)?o:[o,o];return '<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(txt)+'</option>'}).join('')+'</select>';
const check=(name,value)=>'<label class="mini-switch"><input type="checkbox" data-field="'+esc(name)+'" aria-label="'+esc(name)+'"'+(value?' checked':'')+'><span aria-hidden="true"></span></label>';
const range=(name,min,max,step,value,unit='')=>'<div class="setting-range"><input type="range" data-field="'+esc(name)+'" aria-label="'+esc(name)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output data-range="'+esc(name)+'" data-unit="'+esc(unit)+'">'+value+esc(unit)+'</output></div>';
const number=(name,value,min=0,max=100000)=>'<input type="number" data-field="'+esc(name)+'" aria-label="'+esc(name)+'" min="'+min+'" max="'+max+'" value="'+value+'">';
const text=(name,value)=>'<input type="text" data-field="'+esc(name)+'" aria-label="'+esc(name)+'" value="'+esc(value)+'">';
const textarea=(name,value='')=>'<textarea data-field="'+esc(name)+'" aria-label="'+esc(name)+'" rows="2">'+esc(value)+'</textarea>';
const block=(title,content,open=true)=>'<details class="setting-block"'+(open?' open':'')+'><summary>'+esc(title)+'</summary><div class="setting-rows">'+content+'</div></details>';
const button=(action,label)=>'<button type="button" class="preview-button" data-preview-action="'+esc(action)+'">'+esc(label)+'</button>';
const state=(type)=>'<div class="preview-live" data-live="'+esc(type)+'" aria-live="polite"></div>';
const pair=(k,e)=>[k,e];
function panel(l,id,title,tabs,caption=''){
 const t=(k,en)=>bi(l,k,en);
 return '<section class="settings-preview" data-settings="'+esc(id)+'" aria-label="'+esc(title)+'"><header class="settings-head"><strong>'+esc(title)+'</strong><small>'+t('조작 가능한 미리보기','Interactive preview')+'</small></header><div class="settings-content">'+
 (tabs.length>1?'<div class="settings-tabs" role="tablist">'+tabs.map(([n],i)=>'<button type="button" role="tab" class="settings-tab" id="setting-'+id+'-tab-'+i+'" aria-controls="setting-'+id+'-panel-'+i+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+esc(n)+'</button>').join('')+'</div>':'')+
 tabs.map(([n,c],i)=>'<div class="settings-panel" id="setting-'+id+'-panel-'+i+'" '+(tabs.length>1?'role="tabpanel" aria-labelledby="setting-'+id+'-tab-'+i+'" ':'')+(i?'hidden':'')+'>'+c+'</div>').join('')+
 '<div class="settings-caption">'+esc(caption||t('설명서 기준으로 재현한 예시입니다. 사이트에서 설정을 변경해도 실리태번에는 반영되지 않으며 API 요청이 발생하지 않습니다.','A documentation preview. Changes here do not affect SillyTavern or make API requests.'))+'</div></div></section>';
}
function fold($,l,patterns){
 const t=(k,e)=>bi(l,k,e);
 const matches=$('img').filter((_,n)=>{const q=$(n);return patterns.some(p=>p.test((q.attr('src')||'')+' '+(q.attr('alt')||'')))&&!q.parents('.demo-reference,.settings-preview').length}).toArray();
 for(const node of matches){let im=$(node),target=im.closest('figure');if(!target.length){let p=im.closest('p');target=p.length&&p.find('img').length===1&&p.text().trim().length<260?p:im.closest('a')}if(!target.length)continue;target.wrap('<details class="demo-reference reference-replaced"></details>');target.before('<summary>'+t('실제 화면 / 원래 설명 이미지','Original screenshot / illustration')+'</summary>')}
}
function place($,l,matcher,html,patterns=[]){
 const h=$('h2,h3,h4').filter((_,n)=>matcher.test($(n).text().trim())).first();
 if(!h.length)return false;
 h.after(html);if(patterns.length)fold($,l,patterns);return true;
}
function afterLabel($,l,matcher,html,patterns=[]){
 const h=$('p,h3,h4').filter((_,n)=>matcher.test($(n).text().trim())).first();
 if(!h.length)return false;h.after(html);if(patterns.length)fold($,l,patterns);return true;
}
export function settingsPreviews($,d,l){
 const t=(k,en)=>bi(l,k,en), R=(label,html,help='')=>row(l,label,html,help);
 const O=(pairs)=>pairs.map(([v,k,en])=>[v,t(k,en)]);
 const S=(name,pairs,value)=>select(name,O(pairs),value),C=check,N=number,G=range;
 const engineOptions=[['profile','연결 프로필','Connection profile'],['google','구글 간편 번역','Quick Google Translation']];
 const displayOptions=[['translation','번역문만','Translation only'],['both','전체 원문과 번역 병기','Full bilingual'],['dialogue','대사만 원문과 번역 병기','Dialogue bilingual']];
 const language=[['auto','자동 (UI 언어)','Auto (UI language)'],['ko','한국어','Korean'],['en','영어','English'],['both','영한 병기','English + Korean']];
 const inject=[['constant','상시','Constant'],['vector','벡터','Vector'],['keyword','키워드','Keyword'],['none','미주입','Not injected']];
 const profile=()=>S('profile',[['main','메인 API / 예시 프로필','Main API / sample profile'],['other','별도 연결 프로필 (예시)','Separate profile (example)']],'main');
 const toggleRows=(items)=>items.map(([n,k,en,v])=>R(t(k,en),C(n,v))).join('');
 if(d.slug==='phrase-desk'){
  const core=block(t('번역 설정','Translation settings'),
    R(t('번역 엔진','Translation engine'),S('engine',engineOptions,'profile'))+
    R(t('연결 프로필','Connection profile'),profile())+
    R(t('자동 번역','Automatic translation'),S('automatic',[['off','꺼짐','Off'],['character','캐릭터만','Character only'],['user','유저만','User only'],['both','둘 다','Both']],'off'))+
    R(t('표시 방식','Display mode'),S('display',displayOptions,'translation'))+
    R(t('학습 언어','Study language'),S('study',[['en','영어','English'],['ko','한국어','Korean']],'en'))+
    R(t('번역 및 설명 언어','Translation and explanation language'),S('target',[['auto','실리태번 언어','SillyTavern language'],['ko','한국어','Korean'],['en','영어','English']],'auto'))+
    R(t('전체 병기 단위','Full bilingual grouping'),S('grouping',[['side','문장마다 옆으로','Sentence side by side'],['below','문장마다 아래로','Sentence below'],['line','줄마다','By line'],['paragraph','문단마다','By paragraph'],['whole','원문 통째로 분리','Full original separately']],'below')))+
    block(t('고급 설정','Advanced settings'),toggleRows([['blur','뜻 블러','Blur meanings',false],['notes','주석으로 보기','Numbered notes',false],['correction','입력 교정','Input correction',false],['aa','입력창 Aa 표시','Show composer Aa',true],['reasoning','추론 블록 번역','Reasoning block translation',false]])+
    R(t('입력 번역 프롬프트','Input translation prompt'),textarea('inputprompt'))+
    R(t('출력 번역 프롬프트','Output translation prompt'),textarea('outputprompt'))+
    R(t('캐릭터 전용 프롬프트','Character-specific prompt'),textarea('characterprompt')),false)+state('phrase');
  place($,l,/번역 엔진과 자동 번역 설정|Translation engine and automatic translation/i,panel(l,'phrase-settings',t('Phrase Desk 설정','Phrase Desk settings'),[[t('번역','Translation'),core]]),[/phrase-desk-002-|phrase-desk-013-|phrase-desk-015-|n02-v1648|n13-v1648|n15-v1648/i]);
  const correction='<div class="preview-sample"><strong>'+t('원문','Original')+'</strong><p>I am agree with you.</p><strong>'+t('추천문','Suggestion')+'</strong><p>I agree with you.</p><small>'+t('agree는 동사이므로 am을 사용하지 않습니다.','Agree is a verb, so am is unnecessary.')+'</small></div><div class="preview-actions">'+button('correction-original',t('원문 그대로 보내기','Send original'))+button('correction-suggested',t('추천문으로 보내기','Send suggestion'))+button('correction-save',t('표현 저장','Save expression'))+button('correction-cancel',t('취소','Cancel'))+'</div>'+state('correction');
  place($,l,/보내기 전 입력 교정|Correct input before sending/i,panel(l,'phrase-correction',t('입력 교정 결과','Input correction'),[[t('교정','Correction'),correction]]),[/phrase-desk-014-|n14\.(?:webp|svg)/i]);
  const notebook=R(t('학습 상태','Study status'),S('status',[['new','새 표현','New'],['learning','외우는 중','Learning'],['hard','어려움','Difficult'],['known','외움','Learned']],'new'))+R(t('표현','Expression'),text('expression','Take it easy'))+R(t('뜻','Meaning'),text('meaning',t('무리하지 마','Take a rest')))+state('notebook');
  place($,l,/^표현 노트$|^Phrase Notebook$/i,panel(l,'phrase-notebook',t('표현 노트 카드','Phrase Notebook card'),[[t('카드','Card'),notebook]]),[/phrase-desk-019-|note-card-detail/i]);
 }
 if(d.slug==='konggomul-talk'){
  const display=block(t('모드와 화면','Mode and appearance'),
    R(t('모드 선택','Panel mode'),S('dock',[['float','플로팅','Floating'],['left','도킹 (아이콘 왼쪽)','Docked (left icon)'],['right','도킹 (아이콘 오른쪽)','Docked (right icon)']],'float'))+
    R(t('도킹 위치','Dock position'),S('position',[['above','입력창 위','Above composer'],['below','입력창 아래','Below composer']],'above'))+
    R(t('테마','Theme'),S('theme',[['kong','콩고물','Konggomul'],['choco','초코딸기','Chocolate strawberry'],['melon','메론소다','Melon soda'],['mac','심플 맥북','Simple MacBook'],['custom','커스텀','Custom']],'kong'))+
    R(t('프로필 이미지 크기','Profile image size'),G('avatar',18,48,2,26,'px'))+
    R(t('Enter 키로 전송','Send with Enter'),C('enter',true)))+state('kong');
  const room=block(t('캐릭터와 답변','Character and replies'),R(t('대화 모드','Conversation mode'),S('role',[['kong','콩톡','Kongtalk'],['rp','RP 어시','RP assistant'],['guest','게스트톡','Guest Talk'],['au','평행우주 AU','Parallel AU'],['reverse','평행우주 AU 🙃','Reverse AU'],['group','그룹톡','Group Talk']],'kong'))+R(t('답변 문장 수','Reply length'),S('sentences',[['auto','자동','Auto'],['1-3','1~3문장','1–3 sentences'],['2-5','2~5문장','2–5 sentences'],['6-10','6~10문장','6–10 sentences'],['11-18','11~18문장','11–18 sentences']],'auto'))+R(t('출력 언어','Output language'),S('language',language,'auto'))+R(t('연결 프로필','Connection profile'),profile())+R(t('말투 고정 메모','Voice memo'),textarea('memo'))+R(t('그룹톡 목표 토큰','Group target tokens'),N('grouptokens',1000,1))+R(t('그룹톡 기억 범위','Group context messages'),N('groupmemory',80,0)))+state('kong-room');
  const context=block(t('참고 맥락','Referenced context'),toggleRows([['preset','현재 프리셋','Current preset',true],['lore','활성 로어북과 월드 인포','Active lorebooks and World Info',true],['memory','다른 확장의 메모리','Other extension memories',true],['rp','최근 메인 RP','Recent main RP',true]])+R(t('최근 RP 읽을 메시지 수 (예시)','Recent RP messages (example)'),N('rpcount',20))+R(t('콩톡 기억 범위 (예시)','Conversation memory range (example)'),N('memorycount',40)))+state('kong-context');
  if(place($,l,/콩고물 톡 열기|Open Konggomul Talk/i,panel(l,'kong-settings',t('콩고물 톡 설정','Konggomul Talk settings'),[[t('화면','Appearance'),display],[t('대화','Conversation'),room],[t('참고 맥락','Context'),context]]),[/konggomul-talk-00[3-8]-|konggomul-talk-017-|konggomul-talk-01[89]-|konggomul-talk-02[01]-|dock-settings|dock-above-home|dock-below-chat|dock-collapsed|dock-icon-left|dock-icon-right|n1[1-5]\.(?:webp|svg)/i]))$('[data-demo="dock"]').remove();
  const role=R(t('방의 역할','Room role'),S('role',[['kong','콩톡','Kongtalk'],['rp','RP 어시','RP assistant'],['guest','게스트톡','Guest Talk'],['au','평행우주 AU','Parallel AU'],['reverse','평행우주 AU 🙃','Reverse AU'],['group','그룹톡','Group Talk']],'kong'))+state('kong-room');
  place($,l,/방 만들고 역할 고르기|Create a room and choose a role/i,panel(l,'kong-rooms',t('새로운 대화','New conversation'),[[t('역할','Role'),role]]),[/konggomul-talk-011-|konggomul-talk-014-|konggomul-talk-015-|n0[589]\.(?:webp|svg)/i]);
 }
 if(d.slug==='map'){
  const settings=block(t('지도 설정','Map settings'),R(t('연결 프로필','Connection profile'),profile())+R(t('지도 테마','Map theme'),S('theme',[['marauders','Marauder’s Map','Marauder’s Map'],['shield','S.H.I.E.L.D.','S.H.I.E.L.D.'],['around','Around','Around']],'around'))+R(t('출력 모드','Output mode'),S('mode',[['normal','기본','Default'],['economy','절약','Economy']],'normal'))+R(t('지도 글씨 크기','Map font size'),G('font',10,24,1,13,'px')))+state('map');
  place($,l,/확장 관리에서 먼저 설정|Set up the extension first/i,panel(l,'map-settings',t('지도 확장 설정','Map extension settings'),[[t('설정','Settings'),settings]]),[/map-002-|map-006-|map-guide-n02|mobile-map-settings/i]);
  const apply=R(t('반영 방식','Apply mode'),S('apply',[['background','배경 반영','Background'],['character','캐릭터에게 반영','Character'],['user','유저에게 반영','User'],['notebook','수첩에만 수집','Notebook only'],['remove','반영 해제','Remove application']],'notebook'))+state('map-apply')+'<div class="preview-actions">'+button('apply',t('선택한 방식 반영','Apply selection'))+'</div>';
  place($,l,/반영할지, 수첩에만|Decide whether to apply information/i,panel(l,'map-apply',t('장소 정보 반영','Apply location information'),[[t('반영','Apply'),apply]]),[/map-009-|mobile-map-apply/i]);
 }
 if(d.slug==='folio'){
  const device=(mobile)=>block(t('화면 설정','Display settings'),R(t('글씨 크기','Font size'),G('font',60,150,10,100,'%'))+R(t('화질','Portrait quality'),S('quality',[['high','고화질 원본','High quality'],['low','저화질 썸네일','Thumbnail']],'high'))+R(t('초상화 비율','Portrait ratio'),S('ratio',[['portrait','세로형','Portrait'],['square','정사각형','Square']],'portrait'))+R(t('카드 스타일','Card style'),S('style',[['default','기본','Default'],['minimal','미니멀','Minimal'],['portrait','초상화','Portrait']],'default'))+R(t('가로 개수','Columns'),G('cols',mobile?1:2,mobile?5:7,1,mobile?2:4))+R(t('세로 줄 수','Rows'),G('rows',1,8,1,4))+R(t('모서리','Corners'),S('corners',[['round','라운드','Round'],['square','각지게','Square']],'round'))+R(t('페이지당 채팅 개수','Chats per page'),S('chats',[[5,'5개','5'],[10,'10개','10'],[15,'15개','15'],[20,'20개','20']],5))+toggleRows([['tags','태그 표시','Show tags',true],['memo','메모 표시','Show notes',true],['continue','이어하기 버튼','Continue button',true],['recent','최근 대화 캐릭터 표시','Show recent characters',false]]))+state('folio');
  const common=R(t('Folio 활성화','Enable Folio'),C('enabled',true))+state('folio-common');
  place($,l,/확장 관리에서 화면을 조절|Adjust the display in the extension settings/i,panel(l,'folio-settings',t('Folio 설정','Folio settings'),[[t('공통 설정','Common'),common],[t('PC','Desktop'),device(false)],[t('모바일','Mobile'),device(true)]]),[/folio-00[9]-|folio-010-|09-.*(?:settings|display)|10-.*(?:settings|display)/i]);
 }
 if(d.slug==='memory-books'){
  const books=block(t('로어북 준비','Lorebook setup'),R(t('사용 모드','Usage mode'),S('mode',[['sloth','For 게으름뱅이','For Sloth'],['original','기존 메모리북','Original Memory Books']],'sloth'))+R('Nexus',S('nexus',[['none','미지정 (첫 저장 시 생성)','Unassigned (create on first save)'],['sample','Nexus - Avery','Nexus - Avery']],'sample'))+R('Memory',S('memory',[['none','미지정 (첫 저장 시 생성)','Unassigned (create on first save)'],['sample','Memory - Avery','Memory - Avery']],'sample')))+block(t('주입 설정','Injection settings'),R('Core Memory',S('core',inject,'constant'))+R('Current Continuity',S('current',inject,'constant'))+R('Anchor',S('anchor',inject,'vector'))+R('NPC',S('npc',inject,'vector'))+R(t('이전 Scene','Older scenes'),S('older',inject.filter(x=>x[0]==='vector'||x[0]==='keyword'),'vector')))+state('memory');
  const auto=block(t('수집 설정','Collection settings'),R(t('수집에 사용할 AI','Collection AI'),profile())+R(t('자동 수집','Automatic collection'),C('auto',false))+R(t('수집 간격 기준','Interval unit'),S('unit',[['tokens','토큰','Tokens'],['messages','메시지','Messages']],'tokens'))+R(t('토큰 간격','Token interval'),N('tokens',50000,1))+R(t('메시지 간격','Message interval'),N('messages',50,1))+R(t('요약 검증','Summary verification'),C('verify',false))+R(t('/hide 처리','Hide collected messages'),C('hide',true))+R(t('남길 최근 수집 메시지 수','Recent collected messages to keep'),N('keep',0))+R(t('메시지 삭제 시 자동 롤백','Rollback on message deletion'),C('rollback',false)))+state('memory-auto');
  place($,l,/사용할 모드와 로어북 설정|Choose the usage mode and set up lorebooks/i,panel(l,'memory-settings',t('메모리북 설정','Memory Books settings'),[[t('로어북 준비','Lorebooks'),books],[t('수집 설정','Collection'),auto]]),[/memory-books-00[2346]-|02-mode\.svg|03-lorebooks\.svg|04-collection-ai\.svg|05-injection\.svg/i]);
  const collect=R(t('수집 기능','Collection action'),S('action',[['memory','기억 수집','Collect memories'],['range','구간 수집','Collect range'],['side','사이드 프롬프트','Side prompt']],'memory'))+R(t('메시지 범위 (예시)','Message range (example)'),text('range','120-145'))+R(t('이번 수집 요청','Request for this collection'),textarea('request'))+'<div class="preview-actions">'+button('collect',t('예시 수집 결과 보기','View sample result'))+'</div>'+state('memory-collect');
  place($,l,/^(?:②\s*기억 수집하기|②\s*Collect memories)/i,panel(l,'memory-collect',t('기억 수집','Collect memories'),[[t('수집','Collect'),collect]]),[/memory-books-00[789]-|memory-books-01[01]-|06-mini-menu|07-mini-menu-working/i]);
 }
 if(d.slug==='lorebook-ordering'){
  const budget=block(t('예산 관리','Budget management'),R(t('우선 점수','Priority'),G('priority',1,5,1,3))+R(t('최대 주입량 방식','Budget mode'),S('budgetmode',[['none','개별 제한 없음','No individual cap'],['percent','전체 로어북 예산의 %','% of World Info budget'],['context','최대 컨텍스트의 %','% of context'],['tokens','토큰','Tokens'],['ignore','예산 무시','Ignore budget']],'tokens'))+R(t('최대 주입량 (예시)','Maximum injection (example)'),N('cap',2000))+R(t('상시 주입 항목 관리','Always-on entry management'),S('protect',[['default','기본','Default'],['priority','우선 보호','Priority protection'],['guarantee','주입 보장','Guaranteed insertion'],['exclude','예산 제외','Budget exclusion']],'default'))+R(t('벡터 유사도 임계값 (예시)','Vector similarity threshold (example)'),G('threshold',0,1,.05,.5)))+state('stlo-budget');
  const jev=block(t('Jev 연결 및 주입 설정','Jev connection and injection'),R(t('현재 캐릭터 Jev','Jev for current character'),C('enabled',false))+R(t('연결 방식','Connection method'),S('connection',[['profile','연결 프로필','Connection profile'],['direct','TypeSafe 직접 연결','TypeSafe direct']],'profile'))+R(t('연결 프로필','Connection profile'),profile())+R(t('Jev 전체 주입 예산','Jev injection budget'),N('budget',10000,1))+R(t('최근 메시지 수','Recent messages'),N('recent',20,1))+R(t('검토 범위','Candidate scope'),S('scope',[['all','전체 로어북 항목','All lorebook entries'],['search','벡터 및 키워드 검색 후보','Vector/keyword candidates'],['auto','입력량에 따라 자동 전환','Auto by input size']],'all'))+R(t('읽기 방식','Reading method'),S('reading',[['full','전문 읽기','Full text'],['summary','요약 읽기','Summary'],['review','요약 선별 후 전문 검토','Summary then full review']],'full'))+R(t('판정 성향','Selection tendency'),S('tendency',[['strict','엄격','Strict'],['balanced','균형','Balanced'],['lenient','관대','Lenient']],'balanced'))+R(t('보너스','Bonus'),C('bonus',false))+R(t('부분 주입 (실험)','Partial injection (experimental)'),C('partial',false)))+state('stlo-jev');
  place($,l,/로어북마다 예산 정하기|Set a budget for each lorebook/i,panel(l,'stlo-settings',t('로어북 예산 관리기 설정','Lorebook Ordering settings'),[[t('예산 관리','Budget'),budget],[t('Jev 호출','Jev'),jev]]),[/lorebook-ordering-00[234678]-|lorebook-ordering-011-|budget-manager|always-on-settings|budget-modes|jev-settings|jev-connection-methods|bonus\.svg/i]);
 }
 if(d.slug==='worldinfo-info'){
  const w=block(t('책 버튼 설정','Book button settings'),toggleRows([['group','로어북별로 묶기','Group by lorebook',true],['order','주입 순서대로 표시','Show in injection order',true],['messages','대화 메시지 위치 표시','Show chat message positions',true],['tokens','주입 로어 토큰 합계 표시','Show injected lore tokens',false],['original','원문으로 보기','View original',false],['library','로북매 독립 서재 연동','Link Lorebook Library',false],['top','책 버튼을 챗탑바에 표시','Show book button in Chat Top Bar',false],['drag','책 버튼 드래그 허용','Allow dragging book button',false]]))+state('worldinfo');
  place($,l,/책 버튼의 설정 메뉴|Book-button settings/i,panel(l,'worldinfo-settings',t('월드인포인포 설정','World Info Info settings'),[[t('설정','Settings'),w]]),[/worldinfo-info-00[45]-|wii-docked-settings|wii-ui-message-count/i]);
 }
 if(d.slug==='lore-manager'){
  const display=block(t('화면 설정','Display settings'),R(t('편집 화면 모드','Editor mode'),S('mode',[['native','실리태번 기본 화면','Native SillyTavern'],['integrated','로어북 매니저 통합 화면','Integrated editor'],['foldy','Foldy 연동 화면','Foldy integration']],'native'))+R(t('서재 테마','Library theme'),S('theme',[['mac','맥북','MacBook'],['berry','블랙베리','BlackBerry'],['ebook','E북 서재','E-book library'],['classic','클래식 아카이브','Classic archive']],'mac'))+R(t('서가 표시 줄 수','Shelf rows'),G('rows',1,3,1,2))+R(t('최소화 버튼 크기 (단계)','Minimized icon size (steps)'),G('minsize',1,7,1,4))+R(t('현재 캐릭터 연결 책만 보기','Only connected books'),C('connected',false)))+state('library-display');
  const translation=block(t('번역 설정','Translation settings'),R(t('번역 엔진','Translation engine'),S('engine',engineOptions,'profile'))+R(t('연결 프로필','Connection profile'),profile())+R(t('원문 언어','Source language'),S('source',[['en','영어','English'],['ko','한국어','Korean']],'en'))+R(t('번역 언어','Target language'),S('target',[['ko','한국어','Korean'],['en','영어','English']],'ko'))+toggleRows([['body','본문 번역','Translate content',true],['title','제목 번역','Translate titles',false],['keyword','호출 키워드 번역','Translate trigger keywords',false],['auto','항목 열 때 자동 번역','Translate when opened',false],['retranslate','원문 변경 시 재번역','Retranslate when source changes',false],['sync','번역 수정 시 원문 자동 반영','Sync translation edits to original',false]]))+state('library-translation');
  const integration=block(t('통합 화면 표시 옵션','Integrated editor options'),toggleRows([['connected','선택 캐릭터의 로어북만 표시','Show connected books only',true],['icons','발동 방식 아이콘','Activation icons',true],['tokens','토큰 통계','Token statistics',false],['filters','항목 필터','Entry filter',true],['bulk','일괄 편집','Bulk editing',true]]))+state('library-integration');
  place($,l,/독립 서재만 쓸지|Choose whether to use only the library/i,panel(l,'library-settings',t('로어북 매니저 설정','Lorebook Manager settings'),[[t('화면','Display'),display],[t('번역','Translation'),translation],[t('통합 화면','Integrated editor'),integration]]),[/lore-manager-002-|lore-manager-021-|lore-manager-022-|library-settings|translation-settings|integrated-display/i]);
  const reading=R(t('메모리 보기 방식','Memory view'),S('reading',[['timeline','타임라인','Timeline'],['continuous','연속 기록장','Continuous'],['page','페이지 넘김','Page turn']],'timeline'))+state('library-reading')+'<div class="preview-actions">'+button('previous',t('이전','Previous'))+button('next',t('다음','Next'))+'</div>';
  place($,l,/책마다 어울리는 읽기 방식|Choose a reading format/i,panel(l,'library-reading',t('메모리 열람 방식','Memory reading modes'),[[t('열람','Reading'),reading]]),[/lore-manager-00[789]-|memory-timeline-detail|memory-continuous|memory-page/i]);
 }
 // Integrated guide keeps its cross-extension interactive workflow and links to full settings.
 if(d.slug==='sloth-guide'){
  const h=$('h2,h3').filter((_,n)=>/각 확장, 어떤 기능|Who does what/i.test($(n).text())).first();
  if(h.length){let links=[['memory-books','📕 Memory Books'],['lorebook-ordering','⚖️ STLO'],['worldinfo-info','📚 World Info Info'],['lore-manager','🦦 Lorebook Manager']];h.after('<div class="settings-links">'+links.map(([url,label])=>'<a href="'+url+'.html">'+esc(label)+'<small>'+t('설정 미리보기 포함','Settings preview included')+'</small></a>').join('')+'</div>')}
 }
}
