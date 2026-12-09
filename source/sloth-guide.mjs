// The integration guide is deliberately about the handoff between extensions.
// It reuses their existing contextual previews rather than a second generic mockup.
export function slothGuide($,l){
 const t=(k,en)=>l==='ko'?k:en;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const p=(k,en)=>'<p>'+esc(t(k,en))+'</p>';
 const a=(href,k,en)=>'<a href="'+esc(href)+'">'+esc(t(k,en))+' ↗</a>';
 const links={
  mb:'memory-books.html',st:'lorebook-ordering.html',wi:'worldinfo-info.html',lm:'lore-manager.html'
 };
 const manual=(key,anchor='')=>'<p class="sl-manual-link">'+a(links[key]+anchor,t(({mb:'메모리북',st:'STLO',wi:'월드인포인포',lm:'로어북 매니저'})[key],({mb:'Memory Books',st:'STLO',wi:'WorldInfo Info',lm:'Lorebook Manager'})[key])+' '+t('상세 설명서','full guide'),({mb:'Memory Books',st:'STLO',wi:'WorldInfo Info',lm:'Lorebook Manager'})[key]+' full guide')+'</p>';
 const blocks=s=>(Array.isArray(s)?s:[s]).map(v=>'<p>'+esc(v)+'</p>').join('');
 const note=(...items)=>'<aside class="callout suite-guide-notes">'+items.map(([k,en,bk,be])=>'<div class="suite-note-group"><strong>'+esc(t(k,en))+'</strong>'+blocks(t(bk,be))+'</div>').join('')+'</aside>';
 const opts=(k,en,rows)=>'<aside class="callout suite-guide-notes"><div class="suite-note-group"><strong>'+esc(t(k,en))+'</strong>'+rows.map(([rk,re,bk,be])=>'<div class="suite-option"><strong>'+esc(t(rk,re))+'</strong><div>'+blocks(t(bk,be))+'</div></div>').join('')+'</div></aside>';
 const details=(k,en,body)=>'<details class="guide-toggle sl-optional"><summary>'+esc(t(k,en))+'</summary><div class="toggle-content">'+body+'</div></details>';
 const sec=(id,k,en,body)=>'<section class="guide-section suite-guide-section sl-section" id="'+id+'"><h3>'+esc(t(k,en))+'</h3>'+body+'</section>';
 const features={mb:'🦥',st:'⚖️',wi:'🔖',lm:'🦦'};
 const names={mb:t('메모리북','Memory Books'),st:'STLO',wi:t('월드인포인포','WorldInfo Info'),lm:t('로어북 매니저','Lorebook Manager')};
 const attr={mb:'data-memory-preview',st:'data-stlo-preview',wi:'data-wii-preview'};
 const preview=(id,ext,preset,k,en,hk,he,role='')=>'<section class="sl-example" id="'+id+'"><div class="sl-feature-ext"><span aria-hidden="true">'+features[ext]+'</span>'+esc(names[ext])+'</div><h4 class="suite-feature-heading">'+esc(t(k,en))+'</h4><p class="suite-guide-hint">'+esc(t(hk,he))+'</p><div '+attr[ext]+'="'+preset+'"'+(role?' data-sloth-role="'+role+'"':'')+'></div></section>';
 const library=(id,preset,k,en,hk,he)=>'<section class="sl-example" id="'+id+'"><div class="sl-feature-ext">🦦 '+esc(names.lm)+'</div><h4 class="suite-feature-heading">'+esc(t(k,en))+'</h4><p class="suite-guide-hint">'+esc(t(hk,he))+'</p><iframe title="'+esc(t(k,en))+'" class="lm-guide-frame lm-reader-frame" data-sloth-lm="'+preset+'" src="../assets/lore-manager-native/preview.html?v=suite7&amp;lang='+l+'&amp;panel='+preset+'" loading="lazy" style="height:640px" referrerpolicy="no-referrer"></iframe></section>';
 const cards=[
 ['mb','SillyTavern-MemoryBooks','기억 수집이 귀찮다면','To save memories','완료된 사건과 현재 상태를 Nexus와 Memory에 나누어 저장합니다.','Saves completed events and continuity in Nexus and Memory.'],
 ['st','SillyTavern-LorebookOrdering','저장한 기억을 잘 불러오고 싶다면','To recall and budget memories','책별 우선순위와 예산을 관리하고, 선택 사항인 Jev로 필요한 로어를 골라 줍니다.','Manages book priorities and budgets, and optionally selects relevant lore with Jev.'],
 ['wi','SillyTavern-WorldInfoInfo','이번 답변에 무엇이 들어갔는지 궁금하다면','To check what actually went in','실제 요청에 주입된 로어와 발동 근거를 확인합니다.','Shows verified inserted lore and recorded activation evidence.'],
 ['lm','lore-manager','기억을 책처럼 읽고 싶다면','To read memories as books','독립 서재에서 저장된 로어를 읽고 검색하거나 번역, 수정합니다.','Read, search, translate and edit stored lore in the library.']
 ];
 const overview='<h2>'+t('🧩 어떤 확장을 쓰면 될까요?','🧩 Which extensions do you need?')+'</h2><div class="sl-role-grid">'+cards.map(([id,repo,k,en,bk,be])=>'<div class="sl-role-card"><strong>'+features[id]+' '+esc(names[id])+'</strong><b>'+esc(t(k,en))+'</b><p>'+esc(t(bk,be))+'</p><div class="sl-role-links">'+a(links[id], '사용 설명서','Guide')+'<a href="https://github.com/AmbasaS2/'+repo+'">GitHub ↗</a></div><div class="sl-install-url"><code>https://github.com/AmbasaS2/'+repo+'</code><button type="button" data-flow-copy="https://github.com/AmbasaS2/'+repo+'">'+t('주소 복사','Copy URL')+'</button></div></div>').join('')+'</div>';
 const setup='<h2>'+t('⚙️ 처음 한 번만 설정하기','⚙️ Set up once')+'</h2>'+
 sec('sloth-install','① 설치하기','① Install',
 p('실리태번 확장 설치 메뉴에서 사용할 확장의 GitHub 주소를 붙여넣고 설치한 뒤 새로고침하세요.','Paste each chosen GitHub URL into SillyTavern’s extension installer, install and reload.')+
 note(['⚠️ 원본과 포크는 동시에 켜지 마세요','⚠️ Do not enable upstream and fork together',['채팅, 설정, 로어북과 번역 기록은 먼저 백업하세요.','기존 로어북 매니저는 삭제 또는 초기화하지 말고 백업 후 코드만 교체하세요. 기존 확장을 삭제하면 번역문과 설정이 사라질 수 있습니다.'],['Back up chats, settings, lorebooks and translation records first.','For an existing Lorebook Manager installation, back up and replace only the code. Uninstalling or resetting may delete translations and settings.']]))+
 sec('sloth-memory-setup','② 🦥 기억을 저장할 책과 AI','② 🦥 Memory books and collection AI',
 p('1:1 캐릭터 채팅의 메모리북에서 For 게으름뱅이 모드를 선택합니다. 그룹 채팅은 기존 메모리북 모드를 사용해요.','Choose For Sloth in a one-to-one character chat. Group chats use Original Memory Books.')+
 preview('sloth-books','mb','books','로어북 준비','Lorebook setup','서로 다른 두 책을 선택하세요. 책이 없으면 미지정으로 두어도 됩니다.','Choose two different books. Leave either unassigned if it does not exist.','memory-config')+
 opts('📚 두 책을 왜 나눌까요?','📚 Why two books?',[
 ['🧭 Nexus','🧭 Nexus','지금 우리는 어떤 사이인가? 핵심 사실, 관계, 현재 상태, 장기 기억, NPC를 갱신합니다.','Who are we now? Updates facts, relationships, continuity, anchors and NPCs.'],
 ['📕 Memory','📕 Memory','어떻게 여기까지 왔나? 끝난 사건을 Scene 단위로 보존합니다.','How did we get here? Preserves completed events as Scenes.']])+
 preview('sloth-books-example','mb','overview-books','Nexus와 Memory 비교','Compare Nexus and Memory','같은 사건이라도 현재 관계와 지난 사건이 어떻게 다르게 저장되는지 펼쳐 보세요.','Expand the records to compare current continuity and completed events.')+
 preview('sloth-ai','mb','ai','수집에 사용할 AI','Collection AI','RP에 쓰는 모델과 다른 연결 프로필을 골라도 됩니다.','Choose a collection profile independently of the RP model.','memory-config')+
 preview('sloth-prompts','mb','prompts','요약 프롬프트','Summary prompt','원하는 Scene 분량을 선택하세요.','Choose the desired Scene length.','memory-config')+
 opts('✍️ 프리셋 선택','✍️ Summary presets',[
 ['디폴트','Default','분량 제한 없음. 처음에는 이대로 사용해 보세요.','No length limit. A good starting point.'],
 ['밀도형','Dense','목표 500단어, 최대 지침 550단어.','500-word target, guidance max 550.'],
 ['압축형','Compact','목표 300단어, 최대 지침 330단어.','300-word target, guidance max 330.'],
 ['핵심형','Essential','목표 150단어, 최대 지침 165단어.','150-word target, guidance max 165.']])+
 preview('sloth-injection','mb','injection','기억의 기본 주입 방식','Default memory recall','Core와 Current, Anchor, NPC 및 이전 Scene의 주입 방식을 확인하세요.','Inspect recall modes for Core, Current, Anchor, NPC and older Scenes.','memory-config')+
 opts('🧲 기본 주입 방식','🧲 Default recall',[
 ['Core / Current','Core / Current','기본 상시 주입. 현재 관계와 중요한 사실을 유지합니다.','Always-on by default, preserving facts and continuity.'],
 ['Anchor / NPC','Anchor / NPC','기본 벡터. 관련된 기억을 필요할 때 불러옵니다.','Vector by default, recalling relevant memories when needed.'],
 ['최근 Scene 3개','Latest three Scenes','기본 상시 주입. 이전 Scene은 벡터 또는 키워드로 전환합니다.','Always-on by default; older Scenes use vector or keyword recall.']])+
 note(['설정 적용','Applying settings',['새로 만드는 기억의 기본값입니다. 기존 항목을 바꾸려면 기억 정비소의 기억 주입 변경을 사용하세요.','정비소 또는 월드인포에서 직접 변경한 주입 방식은 자동 규칙보다 우선합니다.','벡터 호출에는 실리태번 벡터 저장소 설정이 필요합니다.'],['These are defaults for new entries. Use Workshop to change existing ones.','Manual recall settings take precedence over automation.','Vector recall requires SillyTavern’s vector storage.']])+
 details('💡 이미 기억이 있거나 여러 AU를 한다면','💡 Existing memories and separate AUs',
 preview('sloth-branch','mb','branch','채팅별 로어북과 분기','Chat-specific books and branching','이 채팅에만 로어북 따로 지정을 선택해 보세요.','Try separate lorebooks for this chat.')+
 note(['기존 기억과 분기','Existing memories and branches',['한 권만 있다면 부족한 책을 지정하거나 첫 저장 시 만듭니다.','분기는 공용 기억이 기본입니다. 마지막 저장 시점이 일치할 때 원본 복사, 완전히 다른 AU라면 빈 책을 선택하세요.','원본은 먼저 백업하고 실제 저장한 원문 범위만 등록합니다. 기존 STMB_start/end만으로 수집 완료나 Scene 회전을 보장하지 않습니다.'],['Create only the missing book on first save if needed.','Branches share books by default. Copy at a matching checkpoint or choose empty books for a new AU.','Back up the originals and register only verified saved ranges. Old STMB_start/end metadata is not sufficient proof.']])+
 preview('sloth-skip','mb','skip','기존 요약 범위 등록','Register ranges already summarized','0-18, 22-25처럼 실제 저장한 구간만 등록합니다.','Register only ranges already saved, such as 0-18, 22-25.'))+
 manual('mb','#preview-memory-settings'))+
 sec('sloth-budget-setup','③ ⚖️ 로어북 예산','③ ⚖️ Lorebook budgets',
 preview('sloth-budget','st','budget','예산 관리','Budget management','전체 로어북 예산 비율과 상한은 실리태번 공통 설정과 바로 연동됩니다. 책별 최대 주입량과 우선 점수는 설정 저장을 누르세요.','The global World Info budget percentage and cap sync immediately with SillyTavern. Use Save Settings for per-book limits and priorities.','budget')+
 opts('💡 전체 예산이 8,000토큰이라면','💡 Example: an 8,000-token budget',[
 ['Nexus','Nexus','우선 점수 5 / 전체 예산 공유','Priority 5 / shared total'],
 ['World','World','우선 점수 4 / 전체 예산 공유','Priority 4 / shared total'],
 ['Memory','Memory','우선 점수 3 / 최대 2,000토큰','Priority 3 / 2,000-token cap']])+
 note(['우선 점수와 최대 주입량','Priority and maximum injection',['5가 최고, 1이 최저, 기본 3입니다. 중요한 책을 먼저 고려합니다.','2,000토큰은 반드시 채울 양이 아니라 상한이에요. Jev를 꺼도 이 예산은 작동합니다.','현재 캐릭터 연결 책은 자동 표시됩니다. 다른 책이 필요하면 추가한 뒤 설정 저장을 누르세요.'],['5 is highest, 1 lowest, default 3. Higher priority processes first.','2,000 is a cap, not a guaranteed allocation. Budget management works without Jev.','Linked books appear automatically. Add other books if necessary and save.']])+
 details('💡 상시 주입과 책별 세부 설정','💡 Always-on policies and per-book settings',
 preview('sloth-protection','st','protection','상시 주입 항목 관리','Always-on policy','예산보다 파란불 분량이 클 때 네 가지 정책을 비교하세요.','Compare four policies when always-on lore exceeds the cap.')+
 opts('🔵 파란불을 어떻게 보호할까요?','🔵 Always-on policies',[
 ['기본','Default','별도 보호 없이 원래 발동 조건과 예산 적용.','Normal activation and budgets.'],
 ['우선 보호','Protect first','예산 안에서 가능한 파란불을 먼저 고려합니다.','Prioritizes always-on entries within budget.'],
 ['주입 보장','Guarantee','초과해도 파란불을 넣고 예산에서 차감합니다.','Includes always-on entries even over budget and charges them.'],
 ['예산 제외','Exempt','파란불을 넣되 예산에서 차감하지 않습니다.','Includes always-on entries without charging them.']])+
 note(['책별 예산과 검색','Per-book budgets and search',['개별 제한 없음, 전체 로어북 예산 비율, 최대 컨텍스트 비율, 직접 토큰, 예산 무시를 고를 수 있습니다.','책 전체 예산 무시는 일반 전체/책별 예산을 제외하지만 기존 발동 조건과 Jev 별도 예산은 유지합니다. 기존 예산 무시 항목도 유지됩니다. Jev 책의 파란불은 Jev 예산에 포함되고 Outlet은 제외됩니다.','벡터 임계값 0~1. 빈 칸은 공통 설정을 따릅니다. 검색 최대 개수를 공유하며 여러 임계값은 검색 비용을 늘릴 수 있어요.','세부 순서와 무작위 제외, 그룹의 발언 캐릭터별 설정도 지원합니다.'],['Choose no individual limit, lorebook percentage, context percentage, tokens or ignore budget.','Ignoring a book exempts global and book budgets, not native activation or the separate Jev budget. Existing ignored entries remain exceptions. Always-on entries count toward Jev; Outlet does not.','Vector threshold is 0–1; blank inherits global settings. Different thresholds share a result limit and can add search cost.','Fine order, random trimming and per-speaker group overrides are available.']]))+
 manual('st','#preview-stlo-budget'))+
 sec('sloth-jev-setup','④ 🔮 Jev 호출 (선택 사항)','④ 🔮 Jev recall (optional)',
 preview('sloth-jev','st','connection','Jev 연결 설정','Jev connection','현재 캐릭터의 스위치를 켜고 연결 방식을 선택한 뒤 저장하세요. 안 쓴다면 꺼 두면 됩니다.','Enable the character switch, choose a connection method and save. Leave off if not needed.','jev')+
 opts('🔌 두 가지 연결 방식','🔌 Connection options',[
 ['TypeSafe 직접 연결','TypeSafe direct','API 키 입력 → 키 저장 → 필요하면 연결 테스트 → 설정 저장. 별도 서버 플러그인은 필요 없습니다.','Enter API key, save, optionally test, then save settings. No separate server plugin required.'],
 ['나노GPT 연결 프로필','NanoGPT profile','호환 Custom 프로필을 선택합니다. 구독은 API 키 Billing에서 Subscription only를 사용하세요.','Choose a compatible Custom profile. For subscriptions, use Subscription only in key Billing.']])+
 details('🔑 나노GPT 프로필 주소','🔑 NanoGPT profile endpoints',
 '<p>Chat Completion → Custom (OpenAI-compatible)</p><div class="sl-endpoints"><div><strong>'+t('구독','Subscription')+'</strong><code>https://nano-gpt.com/api/subscription/v1</code></div><div><strong>'+t('종량제','Pay as you go')+'</strong><code>https://api.nano-gpt.com/api/v1</code></div></div>'+
 p('종량제는 잔액 결제를 허용하는 키가 필요합니다. 내장 NanoGPT 프로필은 일반 API를 사용합니다.','Pay-as-you-go requires a balance-enabled key. The native NanoGPT profile uses the regular API.'))+
 preview('sloth-jev-injection','st','injection','Jev 주입 설정','Jev injection settings','처음에는 전체 로어북 항목, 전문 읽기, 균형을 권장해요. 값을 바꾼 뒤 설정 저장을 누르세요.','Start with all entries, full text and balanced selection. Save changes.','jev')+
 note(['어디까지 적용될까요?','Settings scope',['1:1의 Jev ON/OFF는 캐릭터별, 연결·총예산·고급 설정은 공통입니다. 그룹 채팅은 책별로 설정합니다.','특정 책만 기존 호출 방식으로 쓰려면 예산 관리 → 해당 책의 세부 설정 → Jev 제외를 사용하세요.','Jev 주입 예산은 골라낸 전문의 최대 분량입니다. AI가 읽는 입력 토큰과 다릅니다. 전체 예산과 책별 예산도 적용합니다.'],['The one-to-one Jev switch is character-specific; connection, total budget and advanced settings are shared. Groups use per-book settings.','Exclude a specific book from Jev in its Budget advanced settings to preserve native activation.','The Jev injection budget caps selected full-text lore, not AI input. Global and book budgets still apply.']])+
 details('💡 비용이나 시간이 부담된다면','💡 If time or cost becomes an issue',
 preview('sloth-adaptive','st','adaptive','입력량에 따라 자동 전환','Adaptive review','기준과 예상 입력량을 바꿔 전체 판정과 검색 후보 보강을 비교하세요.','Compare full review and supplemented search at different thresholds.')+
 opts('🔍 검토 범위와 읽기 방식','🔍 Review scope and reading method',[
 ['전체 / 후보','All / candidates','전체는 모든 적격 로어, 후보는 기존 벡터·키워드 검색에 잡힌 로어를 판정합니다.','All reviews eligible lore; candidates reviews existing search hits.'],
 ['자동 전환','Adaptive','기본 56,000 추정 토큰 이하는 전체, 초과하면 검색 후보와 단서를 보강합니다. 벡터 검색 불가 또는 후보 없음이면 전체로 돌아갑니다.','At or below 56,000 estimated tokens, review all; above, supplement search hits. Fall back to all if no usable hits.'],
 ['전문 / 요약 / 2단계','Full / summary / two-stage','요약이 없으면 전문을 읽습니다. 요약 선별 후 전문 검토는 요청이 늘 수 있어요.','Read full text when no summary exists. Two-stage review may add requests.']])+
 preview('sloth-tendency','st','tendency','판정 성향과 보너스','Selection style and Bonus','엄격, 균형, 관대, 보너스의 차이를 비교하세요.','Compare Strict, Balanced, Generous and Bonus.')+
 note(['🎁 보너스','🎁 Bonus','기본 꺼짐. 지금 장면에 직접 관련이 없어도 불쑥 떠올리면 재미있을 기억이나 세계관을 고려합니다. 기존 예산은 그대로 적용합니다.','Off by default. Considers distinctive lore that may be fun to recall even without direct relevance, within the same budgets.'])+
 preview('sloth-partial','st','partial','부분 주입 (실험)','Partial injection (experimental)','전문 기준 예산과 실제 발췌 결과를 비교하세요.','Compare full-text budget and extracted passages.')+
 note(['고급 설정과 주의점','Advanced settings and caveats',['기본: 최근 메시지 20개(시스템 제외), 글자 제한 0, Jev 전체 주입 예산 10,000토큰, 균형 성향.','자동 분할 기준 56K 추정 토큰. TypeSafe 직접 연결의 단일 요청 우선은 최대 230K 추정 토큰을 사용할 수 있으며 나노GPT는 자동 분할을 사용합니다. 긴 입력은 속도와 정확도가 저하될 수 있습니다.','부분 주입은 기본 꺼짐. 내장 판정 프롬프트, 읽기 제한 없음, 구조가 분명한 긴 적격 기억에서만 원문 발췌를 검토합니다. 전문 예산과 발동·재귀 조건은 유지하고 남은 공간을 다른 로어에 배정하지 않습니다.','실패 배치만 재시도합니다. 복구 불가 또는 답변 취소 시 RP도 중단되며 기존 키워드 방식으로 자동 대체되지 않습니다.'],['Defaults: 20 recent messages excluding system, zero character limits, 10,000-token injection budget, Balanced.','Automatic splitting uses 56K estimated tokens. TypeSafe direct can prefer one request up to 230K; NanoGPT splits. Long inputs may reduce speed and accuracy.','Partial injection is off by default; eligible long structured entries with built-in prompts and no reading limits can use excerpts. Full-text budget, activation and recursion stay intact; no refilling saved space.','Only failed batches retry. Unrecoverable errors or cancellation stop RP, without native fallback.']]))+
 manual('st','#preview-stlo-jev'))+
 sec('sloth-view-setup','⑤ 🔖 열람 방식과 서재 연동','⑤ 🔖 Viewer and library integration',
 preview('sloth-wii-settings','wi','settings','책 버튼 설정','Book settings','원문 보기, 로어북 서가 연동, 챗탑바 표시를 선택해 보세요.','Try original text, library link and Chat Top Bar.','wi-config')+
 opts('📖 어떤 열람창을 쓸까요?','📖 Choose a reader',[
 ['연동 OFF (기본)','Link off (default)','월드인포인포 기본 열람창에서 실제 발동 이유와 저장 본문을 확인합니다.','The default WorldInfo Info viewer shows activation evidence and stored text.'],
 ['연동 ON','Link on','주입 확인 목록의 제목을 누르면 호환 로어북 매니저의 해당 기록이 열립니다. 실패하면 기본 열람창을 사용합니다.','The title opens the corresponding record in the compatible library, with the native viewer as fallback.'],
 ['챗탑바','Chat Top Bar','책 버튼을 메모리북 옆이나 채팅 제목 앞에 배치합니다. 호환 STLO의 챗탑바 바로가기만 숨겨집니다.','Places the book beside Memory Books or before the chat title, hiding only the compatible STLO top-bar shortcut.']])+
 library('sloth-library-theme','theme','서재 테마 고르기','Choose a library theme','톱니바퀴에서 테마를 고르고 책을 열어 보세요. 독립 서재는 기본 편집 화면에서도 사용할 수 있습니다.','Choose a theme in gear settings and open a book. The standalone library also works with the native editor.')+
 note(['🦦 독립 서재','🦦 Standalone library',['서재만 쓰려면 실리태번 기본 화면을 유지하세요. 편집과 번역을 한곳에서 하려면 통합 화면, Foldy 사용자는 Foldy 연동 화면을 선택합니다.','어느 화면에서든 독립 서재를 열 수 있어요. 실제 발동 이유가 궁금할 때는 서가 연동을 잠시 끄면 됩니다.'],['Keep the native editor for standalone reading. Choose Integrated for editing and translation together, or Foldy when using Foldy.','Every editor mode supports the standalone library. Turn library linking off to inspect recorded activation reasons.']])+
 manual('wi')+manual('lm'))+
 '<aside class="sl-ready"><strong>'+t('🦥 여기까지만 설정하면 됩니다!','🦥 That is all the setup you need!')+'</strong><p>'+t('평소에는 설정창 네 개를 돌아다닐 필요가 없어요. 그냥 RP를 하다가 기억을 모으고, 궁금할 때만 확인하세요.','There is no need to revisit four settings screens every turn. Roleplay, collect memories when needed, and inspect only when curious.')+'</p></aside>';
 const daily='<h2>'+t('🎮 평소 롤플할 때는 이렇게','🎮 Now go roleplay')+'</h2><span id="preview-sloth-workflow"></span>'+
 '<div class="sl-story"><strong>'+t('✉️ 이번 예시: 붉은 편지와 친구들의 약속','✉️ Example: the red letter and a promise')+'</strong><p>'+t('리무스와 친구들이 붉은 편지를 발견하고, 중요한 단서를 혼자 숨기지 않기로 약속했어요. 기억은 미리 준비해 두었으니 어느 단계부터 체험해도 됩니다.','Remus and his friends discovered a red letter and agreed not to hide important clues. The memories are ready, so try any step in any order.')+'</p><small>'+t('기억을 직접 수집해도 아래에 반영됩니다. 이 연동 예시에서는 Jev를 켜 두었어요. 실제 확장의 기본값은 꺼짐입니다.','Collect the memories yourself if you like; the results carry forward. Jev starts enabled for this guide example, though the extension defaults to off.')+'</small></div>'+
 sec('sloth-collect-step','① 🦥 롤플하다 기억 수집하기','① 🦥 Collect memories during RP',
 '<div class="sl-flow-status" data-flow-status="collection" aria-live="polite"></div>'+
 preview('sloth-collect','mb','mini','입력창의 메모리북 미니 메뉴','Memory Books mini menu','책 버튼 → 기억 수집 → 수집 내용 확인 → 저장. 두 Scene과 Nexus의 변화가 다음 단계에 반영됩니다.','Book button → Collect memories → Review collection → Save. The Scenes and Nexus update carry forward.','collect')+
 note(['📕 완료 사건은 Memory, 현재 상태는 Nexus','📕 Completed events to Memory, continuity to Nexus',['미수집 범위 120~145번에서 완료 사건 120~141번을 저장하는 예시입니다. 142~145번은 아직 끝나지 않았으므로 원문에 남습니다.','수집 AI, 프롬프트, 저장 대상과 Hide를 확인합니다. 이번 요청에만 적용할 지시도 추가할 수 있어요.','수집 결과를 펼쳐 번역으로 확인한 뒤 저장하거나 취소하세요. 취소하면 기억과 Hide는 그대로입니다.'],['In this example, completed events from messages 120–141 are saved out of 120–145. The unfinished 142–145 remain in chat.','Check AI, prompt, destination and Hide. A one-time instruction is optional.','Expand and translate results, then save or cancel. Cancellation changes neither memories nor Hide.']])+
 preview('sloth-range','mb','range','구간 수집','Collect a range','특정 메시지 번호나 표시한 장면만 수집해 보세요. 긴 범위는 안전 입력 한도에 맞춰 자동 분할하고 마지막에 검토합니다.','Try collecting a chosen range or marked scene. Long ranges are split to fit the safe input budget, then reviewed together.')+
 details('⚙️ Hide와 수집 시작점','⚙️ Hide and collection start',
 preview('sloth-hide','mb','chat-settings','채팅 및 기억 관리','Chat and memory management','Hide와 남길 최근 수집 메시지 수를 바꿔 보세요.','Adjust Hide and the number of recent collected messages retained.','memory-config')+
 preview('sloth-start','mb','start','수집 시작점 지정 / 해제','Set or clear the collection start','120번부터 수집하도록 지정해 보세요.','Try starting collection at message 120.')+
 note(['Hide는 채팅 삭제가 아닙니다','Hide does not delete chat',['기본 켜짐, 최근 수집 메시지 유지 기본 0개. 수동 및 자동 수집에서 검증된 저장 원문만 숨깁니다.','수집 시작점 지정은 이전 메시지를 수집 완료로 표시하거나 숨기지 않습니다. 이미 요약한 범위 등록과는 별개입니다.','요약 검증은 선택 사항이며 최대 한 번 더 AI를 요청할 수 있습니다. 저장 또는 Hide 경고가 뜨면 재수집 전에 실제 기억과 숨긴 원문을 확인하세요.'],['On by default, with zero recent collected messages retained. Manual and automatic collection hide only verified saved source.','Setting a start does not mark or hide earlier messages; registering previously summarized ranges is separate.','Optional verification may add one AI request. Check actual saved lore and hidden source before retrying after a warning.']])+
 '<div class="sl-command-list">'+[['/nextmemory',t('기억 수집','Collect memories')],['/scenememory 120-145',t('구간 수집','Collect a range')],['/sideprompt 120-145',t('사이드 프롬프트','Side Prompts')],['/stmb-set-highest 119',t('120번부터','Start at 120')],['/stmb-set-highest none',t('수동 시작점 해제','Clear start')]].map(([cmd,label])=>'<div><code>'+cmd+'</code><span>'+label+'</span></div>').join('')+'</div>')+
 details('⏰ 자동 수집, 일기, 명대사, NPC','⏰ Automatic collection, diaries, quotes and NPCs',
 preview('sloth-auto','mb','auto','자동 수집','Automatic collection','토큰 또는 메시지 간격을 선택해 보세요.','Try token or message intervals.')+
 preview('sloth-side','mb','side-run','사이드 프롬프트 단독 실행','Run Side Prompts separately','채팅 범위나 저장된 Scene을 고르고 일기, 명대사 초안을 확인하세요.','Choose chat messages or saved Scenes and inspect diary or quote drafts.')+
 preview('sloth-npc','mb','npc-review','NPC 정리','Organize NPC records','인물 기록을 별도 로어북으로 정리해 보세요.','Organize NPC records into a separate lorebook.')+
 note(['독립 실행 기능','Independent tasks',['자동 수집 기본 꺼짐, 50,000토큰 또는 50메시지 간격. 두 기억 책이 연결된 채팅에서 답변 후 실행합니다.','사이드 프롬프트는 기본 미주입. 단독 실행은 숨긴 메시지도 읽고 초안 편집, 승인 후 저장합니다. 트래커는 일반 자동 수집과 별도로 동작하며 그 자체로 Scene이나 Hide를 바꾸지 않습니다.','NPC 관리는 선택 사항입니다. 기존 NPC 책을 연결하거나 기억 정비소에서 정리합니다. 일반 수집으로 NPC 책을 자동 생성하지 않습니다.','수집, 검증, 정비소, 초안 번역 AI를 별도 지정할 수 있습니다. 번역 편집 시 변경 문단만 역번역합니다.'],['Automatic collection defaults off, with 50,000 tokens or 50 messages. Runs after replies when both books are linked.','Side Prompts default to no injection. Standalone runs may read hidden messages and save reviewed drafts. Their trackers are independent; they do not change Scene collection or Hide.','NPC management is optional: link an existing book or organize in Workshop. Ordinary collection does not create NPC books.','Collection, verification, Workshop and draft translation AI profiles can be separate. Only changed translated paragraphs are translated back.']]))+
 manual('mb','#preview-memory-collect'))+
 sec('sloth-next-rp','② ⚖️ 다음 RP에서 기억 불러오기','② ⚖️ Recall memories in the next RP',
 '<div class="sl-flow-status" data-flow-status="rp" aria-live="polite"></div>'+
 '<div class="sl-scenario"><label><input type="checkbox" data-flow-field="jev" checked> '+t('Jev 호출 사용','Use Jev recall')+'</label><label><span>'+t('기억이 저장된 시점','Age of the saved memory')+'</span><select data-flow-field="age"><option value="older">'+t('시간이 지난 이전 Scene','Older Scene')+'</option><option value="recent">'+t('최근 완료 Scene','Recent completed Scene')+'</option></select></label><label><input type="checkbox" data-flow-field="native-hit"> '+t('기존 벡터/키워드 검색에 약속이 잡힌 상황','Native search finds the promise')+'</label><div class="sl-scenario-links"><a href="#sloth-jev">'+t('Jev 설정 바꾸기','Change Jev settings')+' ↑</a><a href="#sloth-budget">'+t('Memory 예산 바꾸기','Change Memory cap')+' ↑</a></div></div>'+
 preview('sloth-rp','wi','chat','다시 평소처럼 채팅 보내기','Continue roleplay','그대로 메시지를 보내 보세요. 리무스의 답변과 주입 확인 로어가 바로 표시됩니다. 위쪽의 Jev 체크를 끄고 다시 보내면 차이를 비교할 수 있어요.','Send the prepared message to see Remus’s reply and the verified lore immediately. Uncheck Jev above and send again to compare.','rp')+
 opts('🔮 Jev를 켜거나 끄면','🔮 Compare Jev on and off',[
 ['Jev OFF','Jev OFF','기존 상시, 키워드, 벡터 호출로 필요한 로어가 발동합니다. 책별 예산은 유지됩니다.','Native always-on, keyword and vector activation applies. Book budgets remain.'],
 ['Jev ON','Jev ON','정확히 같은 키워드가 없어도 이전 약속이 도움이 되는지 판정합니다. 대상 범위와 예산, 책별 제외 설정에 따라 결과가 달라집니다.','Jev can select an old promise without an exact keyword, subject to scope, budget and book exclusions.']])+
 note(['직접 비교해 보세요','Try the comparison',['이전 Scene, 기존 검색 후보 없음 상태에서 Jev를 끄고 메시지를 보냅니다.','Jev 호출 사용을 다시 체크하고 같은 메시지를 보내세요.','Memory 최대 주입량을 100토큰으로 낮춰 저장한 뒤 다시 보내 보세요. 이 예시의 약속 전문은 420토큰이므로 예산에서 밀립니다.','최근 Scene이라면 기본 상시 주입입니다. 실제 주입 여부와 모델의 활용 여부는 별개예요.'],['With an older Scene and no native hit, send the message with Jev off.','Check Use Jev recall and send again.','Lower the Memory cap to 100 tokens, save and send again. The example promise is 420 tokens and is excluded by budget.','Recent Scenes default to always-on. Verified insertion does not guarantee the model uses the memory.']]))+
 sec('sloth-verify-step','③ 🔖 실제로 들어간 로어 확인하기','③ 🔖 Check actual insertion',
 '<div class="sl-flow-status" data-flow-status="result" aria-live="polite"></div>'+
 preview('sloth-verified','wi','reasons','책 버튼과 주입 확인 목록','Book button and verified list','위 RP에서 실제 주입으로 확인된 기록만 표시됩니다. 제목을 눌러 이유를 확인할 수 있어요.','Only records verified in the RP above appear. Open a title to inspect its reason.','verify')+
 note(['🔮 목록의 배지와 아이콘','🔮 Badge and icons',['숫자 배지는 마지막 일반 RP의 실제 주입 확인 항목 수입니다. 활성화만 된 항목은 포함하지 않습니다.','🔵 상시, 🟢 키워드, 벡터 등은 저장된 발동 방식이고 열람창에서는 실제 기록된 발동 이유를 표시합니다. Jev 주입 확인 항목은 🔮로 표시합니다.','새로고침 또는 채팅 변경 후에는 일반 RP 답변을 한 번 생성합니다.'],['The badge counts verified inserted entries from the last normal RP, not merely activated lore.','List icons show stored activation mode; the viewer shows recorded actual reasons. Verified Jev recall uses 🔮.','Generate a normal reply after reloading or changing chats.']])+
 preview('sloth-insight','wi','insight','로어 인사이트','Lore Insight','주입 확인, 미주입 확인, 주입 미확인과 토큰 수치를 펼쳐 비교하세요.','Compare verified insertion, omitted and unverified entries, and token estimates.','insight')+
 opts('🔍 세 가지 상태','🔍 Three distinct states',[
 ['주입 확인','Verified insertion','전송 직전 요청에서 실제 삽입을 확인한 항목입니다.','Verified in the outgoing request.'],
 ['미주입 확인','Verified omission','발동했으나 제외 근거가 확인된 항목입니다.','Activated but confirmed omitted.'],
 ['주입 여부 미확인','Unverified insertion','판단할 기록이 부족합니다. 빠졌다는 뜻이 아니에요. 처음부터 발동하지 않은 항목은 목록에 나타나지 않습니다.','Insufficient evidence, not proof of omission. Never-activated entries are not listed.']])+
 preview('sloth-stlo-report','st','report-jev','STLO 검색 결과','STLO search results','Jev 판정 단계와 책별 예산, 실제 발동 및 주입 여부를 확인하세요. Jev를 끄면 일반 예산 보고서가 표시됩니다.','Inspect Jev decisions, per-book budget, activation and inclusion. With Jev off, view the ordinary budget report.','report')+
 opts('⚖️ STLO와 월드인포인포의 차이','⚖️ STLO versus WorldInfo Info',[
 ['STLO','STLO','무엇을 판정하고 선택했는지, 예산 때문에 어떤 항목이 제외됐는지 확인합니다. Jev 없이도 책별 예산 보고서를 볼 수 있습니다.','Inspect review, selection and budget exclusions. Budget reports work without Jev.'],
 ['월드인포인포','WorldInfo Info','실제 요청에 무엇이 들어갔는지와 발동 근거를 확인합니다.','Inspect verified insertion and activation evidence.']])+
 note(['분명 저장했는데 안 들어왔다면?','If a stored memory is missing',['현재 채팅에 책이 연결되어 있나요?','로어가 활성화되어 있고 발동 조건에 맞나요?','전체, 책별, Jev 예산에서 밀렸나요? Jev 대상에서 제외하지 않았나요?','STLO의 판정과 예산 상세를 먼저 보고, 발동된 기록의 실제 주입은 로어 인사이트에서 확인하세요.'],['Is the book linked to the current chat?','Is the entry enabled and does it match its activation conditions?','Was it excluded by the global, book or Jev budget, or excluded from Jev?','Inspect STLO decisions and budgets, then Lore Insight for actual insertion evidence.']])+
 details('💡 주입 위치, 토큰 합계, 키워드와 재귀','💡 Insertion order, token totals, keywords and recursion',
 preview('sloth-order','wi','order','실제 주입 순서','Injection order','책별 묶기 OFF, 주입 순서와 메시지 위치 ON 상태를 확인하세요.','Inspect order with book grouping off and message positions on.')+
 preview('sloth-commands','wi','report','로어 호출 키워드 보고서','Keyword activation report','기록된 키워드 일치와 재귀 회차를 펼쳐 보세요.','Expand recorded keyword matches and recursion rounds.')+
 note(['명령어와 토큰','Commands and tokens',['/wi-report는 기록된 주입 확인 항목의 키워드 및 재귀 보고서입니다. 대화에 단어가 등장한 횟수가 아니며 Jev는 키워드 빈도에 포함하지 않습니다. 저장 보고서는 새로고침 후에도 열 수 있습니다.','/wi-triggered는 마지막 표시 목록 JSON을 반환합니다. /wi-position-reset은 책 버튼 위치를 초기화합니다.','토큰 합계는 플로팅 목록 하단, 챗탑바 상단에 표시할 수 있습니다. Sticky 숫자는 남은 활성 유지 횟수이며 주입 보장은 아닙니다.','호환 STLO와 월드인포인포는 동일 요청 근거와 동일 본문·토크나이저의 개별 계측을 공유합니다. 미계측은 0이 아니며 개별 합과 전체 본문의 계측은 다를 수 있습니다.'],['/wi-report shows recorded keyword and recursion matches for verified entries, not occurrences of words in chat. Jev is excluded from keyword frequency. Saved reports survive reload.','/wi-triggered returns the last visible list as JSON; /wi-position-reset resets the book position.','Token totals appear at the bottom of floating lists or top of docked lists. Sticky is remaining activation count, not guaranteed insertion.','Compatible STLO and WorldInfo Info share request evidence and individual measurements for the same text and tokenizer. Unmeasured is not zero; sums can differ from a joint count.']]))+
 manual('wi','#preview-wii-insight')+manual('st'))+
 sec('sloth-read-step','④ 🦦 궁금한 기억 읽기','④ 🦦 Read the memory',
 preview('sloth-read','wi','reader','주입 확인 로어 열기','Open a verified entry','제목을 눌러 기본 열람창에서 읽어 보세요. 책 버튼 우클릭 또는 길게 누르기로 서가 연동을 켜면 독립 서재에서 같은 기록이 열립니다.','Open a title in the default viewer. Right-click or long-press the book and enable library linking to open the same entry in the library.','read')+
 note(['📄 전문과 실제 발췌 범위','📄 Full stored text and actual excerpt',['기본 열람창은 저장된 전체 본문과 이번에 기록된 발동 이유를 보여 줍니다. Jev 부분 주입의 실제 발췌 여부는 STLO 보고서에서 확인하세요.','호환 확장의 유효한 저장 번역을 읽을 수 있으며 새 번역 요청은 없습니다. 원문 변경 또는 번역 없음이면 원문을 표시합니다.','서가 연동 시에는 서재 자체의 번역 표시 설정을 따릅니다.'],['The default viewer shows full stored text and recorded activation reasons. Check STLO for actual partial-injection excerpts.','Valid stored translations are reused without new translation requests. Missing or stale translations fall back to the original.','With library linking, the library’s own translation preference applies.']])+
 '<section class="sl-example" id="sloth-library"><div class="sl-feature-ext">🦦 '+t('로어북 매니저','Lorebook Manager')+'</div><h4 class="suite-feature-heading">'+t('저장한 기억을 독립 서재에서 읽기','Read saved memories in the independent library')+'</h4><p class="suite-guide-hint">'+t('주입되지 않은 기억도 서재에서 읽을 수 있어요. 미리 준비한 Nexus와 Memory를 열어 보세요. 수집 화면에서 저장하면 그 결과도 반영됩니다.','Read stored memories whether or not they were injected. Open the prepared Nexus and Memory; saving a collection updates these books too.')+'</p><div data-sloth-library></div></section>'+
 opts('📚 책마다 어울리는 읽기 방식','📚 Reading formats',[
 ['🧭 Nexus','🧭 Nexus','관계와 현재 상태는 카드파일이나 인물록.','Card file or People for relationships and continuity.'],
 ['📕 Memory','📕 Memory','사건은 타임라인, 연속 기록장, 페이지 넘김.','Timeline, continuous stream or page turn for events.'],
 ['🌍 World','🌍 World','세계관과 장소는 백과사전.','Encyclopedia for world facts and places.']])+
 note(['서재에서 할 수 있는 일','Library features',['제목, 키워드, 본문과 저장 번역 검색. 책 안에서만 검색하거나 태그, 즐겨찾기, 이어 읽기를 사용합니다.','… 메뉴에서 수정, 번역, 월드 인포 해당 항목 열기, 참고 이미지 추가. 통합 화면은 일괄 편집을 지원합니다.','번역 제목과 키워드는 읽기용입니다. 원문 자동 반영은 필요할 때만 켜세요. 읽기 방식과 표시 정렬은 실제 주입 순서를 변경하지 않습니다.'],['Search titles, keywords, text and saved translations. Search within a book, tag, favorite and resume reading.','The … menu supports editing, translation, opening World Info and reference images. Integrated editor supports bulk edit.','Translated titles and keys are for reading. Enable original sync only when needed. Reading format and display sort do not affect injection order.']])+
 manual('lm','#preview-library-shelf'))+
 '<aside class="sl-ready"><strong>'+t('🦥 다 읽었으면 다시 롤플!','🦥 Back to roleplay!')+'</strong><p>'+t('기억이 더 쌓이면 다시 수집하세요. 나머지 확장은 궁금할 때만 열어도 됩니다.','Collect again when memories accumulate. Open the other extensions only when needed.')+'</p></aside>';
 const maintenance='<h2>'+t('🛠️ 기억을 정리하거나 바꾸고 싶다면','🛠️ Maintain or revise memories')+'</h2>'+
 p('아래는 별도의 정비소 예시입니다. 메모리북 단독으로도 사용할 수 있으며 앞의 붉은 편지 예시 기록을 바꾸지는 않습니다.','These are separate Workshop examples. They work with Memory Books alone and do not modify the red-letter workflow above.')+
 sec('sloth-revision','🪄 기억 조작','🪄 Memory revision',
 preview('sloth-retcon','mb','retcon','이야기의 설정과 사건 바꾸기','Revise story facts and events','설정 수정, 사건 추가, 타임스킵 버튼을 눌러 서로 다른 변경안을 비교하세요.','Try fact revision, event insertion and time skip to inspect distinct proposals.')+
 opts('💡 요청 예시','💡 Request examples',[
 ['설정 수정','Revise facts','“두 사람이 지금까지 한 번도 함께 여행한 적 없는 설정으로 바꿔줘.”','“Change the story so the two have never traveled together.”'],
 ['사건 추가','Add an event','“첫 데이트 전에 함께 생일을 보낸 기억을 추가해줘.”','“Add a memory of celebrating a birthday together before their first date.”'],
 ['타임스킵','Time skip','“앞으로 5년간 두 사람이 연애를 이어가고, 각자의 직업을 갖고 동거를 시작한 기억을 만들어줘. 그 사이의 중요한 사건은 자연스럽게 구성해줘.”','“Create memories of the next five years: they continue dating, start their careers and move in together. Naturally fill in the important events in between.”']])+
 preview('sloth-retcon-review','mb','retcon-review','변경안 검토와 편집','Review and edit changes','변경 이유, 이전, 이후를 펼치고 번역이나 편집을 사용하세요. 선택한 변경만 적용합니다.','Expand reason, before and after, translate or edit, and apply only selected changes.')+
 opts('🔗 다른 확장에는 어떻게 반영되나요?','🔗 How do the other extensions follow changes?',[
 ['🦥 메모리북','🦥 Memory Books','승인한 변경과 새 기억을 실제 로어북에 저장합니다. 선택하지 않은 기억과 채팅 원문은 그대로입니다.','Saves approved revisions and new memories. Unselected memories and chat source stay intact.'],
 ['⚖️ STLO / Jev','⚖️ STLO / Jev','다음 RP 요청부터 현재 저장된 기억을 발동 조건과 예산에 따라 선택합니다.','Uses current stored memories on subsequent RP requests, subject to conditions and budgets.'],
 ['🔖 월드인포인포','🔖 WorldInfo Info','다음 요청에 수정된 기억이 실제로 주입됐는지 확인합니다.','Verifies whether revised memories actually appear in the next request.'],
 ['🦦 로어북 매니저','🦦 Lorebook Manager','바뀐 본문을 서재에서 읽습니다. 기존 번역이 현재 원문과 일치하는지 확인하세요.','Reads the changed lore. Check whether stored translations match the current original.']])+
 note(['⏩ 타임스킵 이후','⏩ After a time skip','같은 로어북을 연결한 새 채팅에서 이어가세요.','Continue in a new chat linked to the same lorebooks.'])+
 details('🧹 정리와 되돌리기','🧹 Cleanup and undo',
 preview('sloth-workshop','mb','workshop','기억 정비소','Memory Workshop','기능을 선택하고 실제 정비소 화면의 변경안을 확인하세요.','Choose a function and inspect its Workshop proposal.')+
 opts('필요할 때만 사용하세요','Use as needed',[
 ['기억 개요','Overview','저장된 기억과 분량 확인.','Inspect stored memories and lengths.'],
 ['Nexus 분석 및 정리','Nexus cleanup','중복 또는 충돌하는 설정을 정리합니다.','Clean duplicate or conflicting facts.'],
 ['Scene 정비','Scene maintenance','사건 병합, 분할, 줄이기.','Merge, split or shorten scenes.'],
 ['주입 변경','Recall changes','저장된 기억의 발동 방식을 바꿉니다.','Change how saved memories activate.'],
 ['되돌리기','Undo','마지막 수집 또는 정비 변경 이력을 복원합니다.','Restore the latest collection or a Workshop change.']])+
 preview('sloth-undo','mb','undo-work','정비 변경 되돌리기','Undo Workshop changes','이력을 선택해 복원할 내용을 확인하세요.','Select a history entry and inspect restoration.')+
 note(['복원할 때','Restoration','AI 호출은 없습니다. 이후 로어북이 변경되었다면 복원이 제한될 수 있으므로 원본 백업도 유지하세요.','No AI call. Later changes can restrict restoration, so keep original backups.']))+
 manual('mb','#preview-memory-workshop'));
 const metrics='<h2>'+t('🧮 각 확장에서 확인할 수 있는 토큰','🧮 Which token number should I look at?')+'</h2><section class="sl-section" id="preview-sloth-metrics">'+
 p('같은 기억을 사용하더라도 확장마다 세는 대상이 달라요. 아래 예시 숫자를 보고 궁금한 항목의 통계 화면을 열어 보세요.','Each extension counts something different, even for the same memories. Compare these example values and open the matching statistics.')+'<div data-sloth-metrics></div>'+
 note(['💡 숫자가 왜 다를까요?','💡 Why are the numbers different?',['저장한 기억 전부를 매번 RP에 넣지는 않아요. 그래서 저장량과 실제 주입량은 다릅니다.','수집이나 Jev 판정에 사용하는 AI는 대화와 설정도 읽기 때문에, AI 입력량은 기억의 크기보다 클 수 있어요.','토큰은 예시 추정량입니다. 실제 비용은 사용하는 모델과 공급자의 요금에 따라 달라집니다.'],['Not every stored memory is injected in every RP turn, so storage and insertion totals differ.','Collection and Jev also read chat and settings, so AI input may exceed the stored memory size.','These are illustrative token estimates. Actual costs depend on the model and provider.']])+
 preview('sloth-stats','mb','stats','기억 수집 통계','Collection statistics','AI 사용량 탭에서 위 수집 예시의 입력과 출력을 확인하세요. 최근 수집 탭도 열 수 있어요.','Inspect input and output for the collection above. You can also open the recent collections tab.','stats')+
 library('sloth-stored-tokens','tokens','저장된 로어북 토큰 통계','Stored lorebook token statistics','Memory를 선택하면 720토큰, Nexus는 240토큰입니다. 책을 바꿔 비교해 보세요. 직접 수집하면 저장 결과에 맞게 바뀝니다.','In the prepared example, Memory contains 720 tokens and Nexus 240. Switch books to compare; a saved collection updates the values.')+
 details('💡 어떤 기능에서 AI 비용이 발생하나요?','💡 Which operations incur AI usage?',
 opts('AI 요청이 발생하는 기능','AI requests',[
 ['메모리북','Memory Books','기억 수집·검증, 사이드 프롬프트와 트래커, AI 정비·조작·NPC 분석, 초안 번역.','Collection and verification, Side Prompts and trackers, AI maintenance/revision/NPC analysis, draft translation.'],
 ['STLO','STLO','선택 사항인 Jev 호출. 기본 예산 관리와 보고서 열람에는 별도 AI 요청이 없습니다.','Optional Jev recall. Basic budgeting and report viewing do not call AI.'],
 ['로어북 매니저','Lorebook Manager','새 AI 번역, AI 수정, 키워드 추천. 구글 번역은 별도 제공자이며 기존 벡터 제공자 사용량도 별도입니다.','New AI translations, AI edits and keyword suggestions. Google translation and existing vector usage are separate providers.'],
 ['월드인포인포 / 읽기','WorldInfo Info / reading','주입 확인, 통계, 서재와 저장 번역 열람은 별도 AI 요청 없이 작동합니다.','Inspection, statistics, library and stored translations do not require new AI requests.']])+
 p('AI 요청 시 채팅과 로어가 해당 제공자에게 전달될 수 있습니다.','AI requests can transmit chat and lore to the chosen provider.'))+
 details('💾 백업과 버전 교체','💾 Backup and updates',
 library('sloth-backup','backup','로어북 백업','Lorebook backup','지금 백업과 자동 백업, 백업 목록을 확인하세요.','Inspect manual backup, automatic backup and the backup list.')+
 note(['무엇을 보존해야 할까요?','What to preserve',['두 기억 책, 채팅, 설정과 사용자별 번역 기록을 백업합니다. 원본 로어북 ZIP과 번역 포함 백업은 별개예요.','번역 기록은 서버 사용자별 user/files/의 lore-manager-translation-*.json, lore-manager-translation-index-v1.json 및 관련 보관·복구 파일에 저장됩니다.','숨긴 메시지는 모드 변경으로 자동 복원되지 않습니다. 복구 이력은 전체 백업을 대신하지 않아요.','업데이트를 위해 번역본, 백업 또는 전체 데이터 초기화 버튼을 누르지 마세요.'],['Back up both memory books, chats, settings and user translation files. Original JSON ZIPs differ from translation-inclusive backups.','Translations live in user/files/ on the server as lore-manager-translation-*.json, lore-manager-translation-index-v1.json and related archive/recovery files.','Changing modes does not restore hidden messages. Undo history is not a full backup.','Do not use translation, backup or full reset as an update step.']]))+'</section>';
 const attribution='<h2>'+t('📋 원작 및 라이선스','📋 Upstream and licenses')+'</h2><div class="sl-credit-list">'+[
 ['🦥 '+names.mb,[['https://github.com/aikohanasaki/SillyTavern-MemoryBooks','원작','Upstream'],['https://github.com/AmbasaS2/SillyTavern-MemoryBooks','포크','Fork'],['https://github.com/AmbasaS2/SillyTavern-MemoryBooks/blob/main/LICENSE','AGPL-3.0','AGPL-3.0'],['https://github.com/AmbasaS2/SillyTavern-MemoryBooks/blob/main/Start_Here.md','원본 시작 안내','Original start guide'],['https://www.hanasaki.ai/ref/stmemory.html','실리태번 기억 방식','SillyTavern memory reference']]],
 ['⚖️ STLO',[['https://github.com/aikohanasaki/SillyTavern-LorebookOrdering','원작','Upstream'],['https://github.com/AmbasaS2/SillyTavern-LorebookOrdering','포크','Fork'],['https://github.com/AmbasaS2/SillyTavern-LorebookOrdering/blob/main/LICENSE','AGPL-3.0','AGPL-3.0']]],
 ['🔖 '+names.wi,[['https://github.com/LenAnderson/SillyTavern-WorldInfoInfo','원작','Upstream'],['https://github.com/aikohanasaki/SillyTavern-WorldInfoInfo','기반 포크','Base fork'],['https://github.com/AmbasaS2/SillyTavern-WorldInfoInfo','포크','Fork'],['https://github.com/AmbasaS2/SillyTavern-WorldInfoInfo/blob/master/LICENSE','AGPL-3.0','AGPL-3.0']]],
 ['🦦 '+names.lm,[['https://github.com/foreverharibo-boop/lore-manager','원작','Upstream'],['https://github.com/AmbasaS2/lore-manager','포크','Fork'],['https://github.com/AmbasaS2/lore-manager/blob/main/docs/UPSTREAM_README.md','원본 README','Upstream README'],['https://github.com/AmbasaS2/lore-manager/blob/main/LICENSE','AGPL-3.0-only','AGPL-3.0-only'],['https://github.com/AmbasaS2/lore-manager/blob/main/NOTICE','NOTICE','NOTICE']]]
 ].map(([title,ls])=>'<div><strong>'+esc(title)+'</strong><div>'+ls.map(([url,k,en])=>a(url,k,en)).join('')+'</div></div>').join('')+'</div>'+
 details('연동 테스트 기록','Integration test record',p('2026-12-08 기준 메모리북 .98 / STLO .37 / 월드인포인포 .38 / 로어북 매니저 .143 조합에서 계약 테스트 6개와 서재 연결 테스트 5개가 통과했습니다. 실제 사용자의 설치 환경이나 실시간 AI 공급자까지 검증한 것은 아닙니다.','On 2026-12-08, Memory Books .98 / STLO .37 / WorldInfo Info .38 / Lorebook Manager .143 passed six contract tests and five library-link tests. This was not a full test of every user installation or live AI provider.')+'<p>'+a('https://github.com/AmbasaS2/SillyTavern-MemoryBooks/actions/runs/48013052269','4종 연동 계약 테스트','Four-extension contract test')+'</p>')+
 '<p>Copyright © 2026 AmbasaS2. Licensed under the GNU Affero General Public License v3.0.</p>';
 const intro='<div class="sl-intro"><strong>'+t('네 개 다 깔아야 하나요? 아니요!','Do you need all four? No!')+'</strong><p>'+t('필요한 것만 골라 쓰세요. 이미 만든 로어북도 그대로 사용할 수 있습니다.','Use only the extensions you need. Keep your existing lorebooks.')+'</p><div class="sl-flow-nav">'+[
  ['#sloth-collect',features.mb,t('수집','Collect')],['#sloth-next-rp',features.st,t('선별·예산','Select and budget')],['#sloth-verify-step',features.wi,t('실제 주입 확인','Verify insertion')],['#sloth-read-step',features.lm,t('열람','Read')]
 ].map(([href,i,label])=>'<a href="'+href+'"><span>'+i+'</span>'+esc(label)+'</a>').join('')+'</div><p>'+t('네 가지를 함께 쓰더라도 처음 한 번 설정하면 평소처럼 RP하면 됩니다. 모든 연동은 선택 사항이에요.','Even with all four, set up once and roleplay normally. Every integration is optional.')+'</p></div>';
 $.root().empty().append(intro+overview+setup+daily+maintenance+metrics+attribution);
 $.root().append('<link rel="stylesheet" href="../assets/library-guide-layout.css?v=layout4"><link rel="stylesheet" href="../assets/worldinfo-guide-v1.css?v=layout4"><link rel="stylesheet" href="../assets/sloth-guide.css?v=suite7"><script defer src="../assets/worldinfo-guide-v1.js?v=suite7"></script>');
}
