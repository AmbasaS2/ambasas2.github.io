// World Info Info guide: preserve installation, quick start, integrations and credits.
export function worldinfoGuide($,l){
 const t=(a,b)=>l==='ko'?a:b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const h=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const quick=h(/간단 사용 설명|Quick start/i),manual=h(/사용 설명서|How to use/i),related=h(/함께 쓰면 좋은 확장|Works well with/i);
 if(!quick.length||!manual.length||!related.length)throw Error('WorldInfo guide boundaries missing: '+l);
 const top=q=>{while(q.parent().length&&q.parent()[0].type!=='root')q=q.parent();return q};
 const start=top(manual),end=top(related);
 if(start[0]===end[0])throw Error('WorldInfo guide boundaries overlap: '+l);
 const icons={quick:'📖',chat:'💬',docked:'📌',reader:'📄',reasons:'🔎',translation:'🌐',settings:'⚙️',order:'🔢',insight:'📊',excluded:'🔍',report:'🧾',commands:'⌨️',debug:'🐞'};
 const defaultTitle={chat:t('채팅 보내기','Send a message'),settings:t('책 버튼 설정','Book settings'),insight:t('로어 인사이트','Lore Insight'),report:t('키워드 보고서','Keyword report'),debug:t('디버그 로그 열기','Open debug logs')};
 const ex=(id,title,hint)=>'<section class="wi-doc-example" id="'+(id==='quick'?'preview-wii-reader':id==='insight'?'preview-wii-insight':'wii-'+id)+'"><h4 class="suite-feature-heading"><span aria-hidden="true">'+icons[id]+'</span><span>'+esc(title||defaultTitle[id])+'</span></h4><p class="suite-guide-hint">'+esc(hint)+'</p><div data-wii-preview="'+id+'"></div></section>';
 const paragraphs=s=>(Array.isArray(s)?s:String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u)).map(x=>'<p>'+esc(x)+'</p>').join('');
 const note=(...items)=>'<aside class="callout suite-guide-notes">'+items.map(([a,b])=>'<div class="suite-note-group"><strong>'+esc(a)+'</strong>'+paragraphs(b)+'</div>').join('')+'</aside>';
 const options=(title,rows)=>'<aside class="callout suite-guide-notes"><div class="suite-note-group"><strong>'+esc(title)+'</strong>'+rows.map(([k,v])=>'<div class="suite-option"><strong>'+esc(k)+'</strong><div>'+paragraphs(v)+'</div></div>').join('')+'</div></aside>';
 const sec=(title,body)=>'<section class="guide-section wi-doc-section suite-guide-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
 $('.guide-showcase,.settings-fold').each((_,n)=>{const q=$(n);if(q.find('[data-complete^="wii-"],[data-settings="worldinfo-settings"],[data-showcase^="wii-"]').length)q.remove()});
 $('[data-demo="insertion"],.demo-reference').remove();
 start.before(ex('quick',t('책 버튼 열어보기','Open the book'),t('책 버튼을 눌러 로어 목록을 열고, 궁금한 제목을 눌러 보세요. 우클릭이나 길게 누르면 설정이 열립니다.','Press the book to open the list, then choose a title. Right-click or long-press for settings.')));
 for(let n=start.next();n.length&&n[0]!==end[0];){const next=n.next();n.remove();n=next}
 const body=
 sec(t('① 💬 채팅 보내고 책 버튼 누르기','① 💬 Send a chat message and open the book'),
 ex('chat','',t('채팅을 보내고 왼쪽 아래 책 버튼의 숫자 배지를 확인하세요.','Send a message and check the badge on the bottom-left book.'))+
 note([t('배지 숫자','Badge count'),t('마지막 일반 RP의 실제 전송 요청에 주입된 것으로 확인한 항목 수입니다. 활성화만 확인된 항목은 포함하지 않습니다.','Counts entries verified in the last normal RP request, not entries that merely activated.')],[t('새로고침이나 채팅 변경 후','After reloading or switching chats'),t('일반 RP 답변을 한 번 생성하세요. 저장된 키워드 보고서는 /sloth-wi-report로 볼 수 있습니다.','Generate one normal RP reply. Saved keyword reports remain available through /sloth-wi-report.')])+
 ex('docked',t('챗탑바에 책 버튼 표시','Book button in Chat Top Bar'),t('채팅 제목 옆 책 버튼을 눌러 목록을 접고 펼치세요. 설정에서 챗탑바를 끄면 플로팅으로 돌아갑니다.','Press the book beside the chat title to expand or collapse it. Disable Chat Top Bar in settings to return to floating mode.'))+
 note([t('챗탑바 연동','Chat Top Bar'),t('메모리북 옆에 배치되며 없으면 채팅 제목 앞에 표시합니다. 호환 STLO의 챗탑바 바로가기는 숨겨집니다. 챗탑바가 없으면 이 옵션이 나오지 않습니다.','Placed next to Memory Books, or before the chat title if absent. Compatible STLO’s top-bar shortcut is hidden. The option is unavailable without Chat Top Bar.')]))+
 sec(t('② 📄 궁금한 로어 읽기','② 📄 Read a lore entry'),
 ex('reader',t('읽기 전용 열람창','Read-only viewer'),t('부분 주입된 기억을 열어 두었어요. 실제 주입 내용 버튼을 누르고 원문 전체로 돌아가 보세요.','A partially injected memory is open. Select Injected text, then return to Full entry.'))+
 note([t('읽기 전용','Read-only'),t('현재 저장된 원문 전체를 마크다운으로 표시합니다. 부분 주입된 항목은 실제 주입 내용과 원문 전체를 전환할 수 있습니다. 호환 로북매가 연결된 경우에만 책 아이콘으로 같은 항목을 독립 서재에서 열 수 있습니다. 열람창은 채팅 영역 가운데에 표시되며 짧은 로어는 본문 분량에 맞춰 열립니다.','Displays the full stored entry as Markdown. Switch between Injected text and Full entry for partial injections. The book icon appears when a compatible Lorebook Manager is connected and opens the same entry in the standalone library. The viewer opens at the center of the chat area. Short entries use only the space they need.')])+
 ex('reasons',t('왜 발동했을까?','Why did it activate?'),t('목록의 벡터화 아이콘과 열람창의 실제 키워드 발동 이유를 비교하세요. 다른 로어도 열어 보세요.','Compare the stored vectorized icon with the actual keyword activation reason. Try the other entries too.'))+
 note([t('발동 방식과 실제 이유','Stored mode versus actual reason'),t('목록은 저장된 활성화 방식(상시, 일반 키워드, 벡터화 등)을, 열람창은 기록된 실제 발동 이유를 보여 줍니다. Jev로 주입 확인된 항목은 🔮로 표시합니다.','The list shows stored activation modes; the viewer shows recorded causes. Verified Jev entries use 🔮.')],[t('발동 근거','Activation evidence'),t('키워드, 보조 조건, 상시 주입, 벡터 검색, Sticky, 외부 활성화, @@activate, Jev, 원인 확인 불가를 구분합니다. 아웃렛 경유와 복수 이유도 표시할 수 있습니다.','Distinguishes keywords, secondary conditions, constant, vector, Sticky, external, @@activate, Jev and unknown. Outlet routes and multiple reasons may also appear.')],[t('📌 Sticky','📌 Sticky'),t('남은 고정 활성화 횟수입니다. 실제 주입까지 보장하지는 않습니다.','Remaining sticky activation count; it does not guarantee insertion.')])+
 options(t('💡 발동 이유별로 읽어 보세요','💡 Interpret activation reasons'),[
 [t('🔵 상시 주입','🔵 Always active'),t('상시 활성화 설정으로 발동한 항목입니다.','Activated by its constant setting.')],
 [t('🟢 키워드 일치','🟢 Keyword match'),t('검색 대상 내용에서 기본 키워드가 일치했습니다. 기록된 보조 조건이 있다면 함께 표시합니다.','A configured keyword matched scanned content. Recorded secondary conditions are shown when available.')],
 [t('🔗 벡터 검색','🔗 Vector search'),t('벡터 검색으로 관련 기억을 선택한 경우입니다.','The entry was selected by vector search.')],
 [t('📌 Sticky','📌 Sticky'),t('이전 발동이 유지되고 있습니다. 숫자는 남은 유지 횟수이며 실제 주입을 보장하지는 않습니다.','Earlier activation remains sticky. The number is remaining activations, not a guarantee of insertion.')],
 [t('🔮 Jev','🔮 Jev'),t('Jev가 선택한 것으로 확인된 기억입니다.','Verified as selected by Jev.')],
 [t('외부 / 지시 / 미확인','External / directive / unknown'),t('외부 확장, @@activate 지시 또는 원인을 확인할 수 없는 경우도 구분합니다.','Distinguishes external activation, @@activate directives and unknown causes.')]
 ])+
 ex('translation',t('저장 번역문과 독립 서재','Saved translations and independent library'),t('책 버튼 설정에서 원문 보기와 로북매 독립 서재 연동을 바꾼 뒤 같은 항목을 다시 열어 보세요.','Change original text and library linking in book settings, then reopen the same entry.'))+
 note([t('저장 번역문','Saved translations'),t('로어북 매니저 원본, 게으름뱅이 포크와 로어북 번역기에 저장된 번역을 읽습니다. 저장 번역이 확인되기 전에는 원문 제목을 먼저 표시합니다. 새 번역 요청은 하지 않으며 번역이 없거나 원문과 일치하지 않으면 원문을 표시합니다.','Reads saved translations from the original Lorebook Manager, the Sloth fork and Lorebook Translator. Original titles appear until a saved translation is available. No new translation request is made. Missing or stale translations fall back to the original.')],[t('독립 서재','Independent library'),t('호환 로어북 매니저의 독립 서재에서 해당 항목을 엽니다. 서재가 없거나 열기에 실패하면 기본 열람창으로 돌아갑니다. 서재에서는 서재 자체의 번역 표시 설정을 따릅니다.','Opens the entry in the compatible Sloth library. Falls back to the default reader if unavailable. The library follows its own translation setting.')]))+
 sec(t('③ ⚙️ 책 버튼 설정','③ ⚙️ Book-button settings'),
 ex('settings','',t('확장 설정과 책 버튼 메뉴에서 같은 옵션을 사용할 수 있습니다. 날짜와 제목 분리를 켜고 책 버튼을 눌러 목록을 확인하세요.\n책 버튼을 우클릭하거나 길게 누르면 설정이 다시 열립니다.\n빠른 안내에서 주입 목록과 인사이트를 읽는 방법을 확인하세요.','The extension drawer and book menu share the same options. Enable Split date and title, then press the book to inspect the list.\nRight-click or hold the book button to reopen settings.\nChoose Quick guide for help reading the injection list and Insights.'))+
 options(t('⚙️ 설정마다 무엇이 달라지나요?','⚙️ What does each setting change?'),[
 [t('로어북별로 묶기 (기본 켜짐)','Group by lorebook (on)'),t('책별로 제목을 모아 보여 줍니다. 끄면 주입 위치와 순서를 확인하기 편합니다.','Groups titles by book; turn off to inspect injection order.')],
 [t('주입 순서대로 표시 (켜짐)','Show injection order (on)'),t('실제 기록된 주입 순서를 표시합니다.','Shows the recorded insertion order.')],
 [t('대화 메시지 위치 표시 (켜짐)','Show chat positions (on)'),t('대화 메시지와 작가 노트의 위치를 구분합니다.','Distinguishes chat messages and Author’s Note.')],
 [t('주입 로어 토큰 합계 (꺼짐)','Token total (off)'),t('주입 확인 로어의 추정 토큰을 표시합니다.','Displays estimated verified lore tokens.')],
 [t('날짜와 제목 분리 (꺼짐)','Split date and title (off)'),t('번호와 날짜가 있는 제목을 기본 한 줄로 표시합니다. 켜면 날짜가 제목 위에 표시됩니다. PC와 모바일, 플로팅과 챗탑바에 모두 적용됩니다.','Numbered date titles use one line by default. Enable to put the date above the title in both floating and docked lists, on desktop and mobile.')],
 [t('바깥을 누르면 닫기 (켜짐)','Close when clicking outside (on)'),t('주입 목록과 설정 메뉴 바깥을 누르면 닫힙니다. 로어 상세 열람창에는 적용되지 않습니다.','Tapping outside closes the injection list and book settings, not the lore detail reader.')],
 [t('원문으로 보기 (꺼짐)','Original text (off)'),t('저장 번역이 있어도 원문을 표시합니다.','Displays originals even when saved translations exist.')],
 [t('로북매 독립 서재 연동 (꺼짐)','Library link (off)'),t('호환 로어북 매니저의 독립 서재에서 해당 항목을 엽니다.','Opens the matching entry in the compatible library.')],
 [t('챗탑바 표시 (꺼짐)','Chat Top Bar (off)'),t('책 버튼을 채팅 상단으로 옮깁니다.','Moves the book button into the chat top bar.')],
 [t('드래그 허용 (꺼짐)','Allow dragging (off)'),t('플로팅 책 버튼을 옮길 수 있습니다. 챗탑바에서는 숨겨지며 /sloth-wi-position-reset으로 위치를 초기화합니다.','Moves the floating book button. Hidden in Chat Top Bar; reset with /sloth-wi-position-reset.')]
 ])+
 ex('order',t('주입 위치와 순서 확인','Inspect injection order'),t('로어북별 묶기를 끄고 주입 순서와 대화 메시지 위치를 켠 상태입니다. 메시지와 작가 노트 사이의 배치를 확인하세요.','Grouping is off; injection order and message positions are on. Inspect lore around messages and the Author’s Note.'))+
 note([t('토큰 합계','Token total'),t('답변 종료 후 목록을 열 때 주입 확인 로어만 추정합니다. 플로팅은 하단, 챗탑바는 상단에 표시합니다. 전체 프롬프트 합계나 공급자 청구 토큰이 아닙니다.','Estimates verified inserted lore when the list opens after generation. Bottom in floating mode, top in docked mode. Not the full prompt or billed tokens.')]))+
 sec(t('④ 📊 로어 인사이트','④ 📊 Lore Insight'),
 ex('insight','',t('로어북별·발동 방식별 토큰을 비교하고 밑줄이 있는 용어를 누르세요. 주입된 로어를 펼치면 항목별 근거가 나옵니다.','Compare books and reasons. Press underlined terms for definitions and expand inserted lore for evidence.'))+
 options(t('📊 숫자를 읽는 순서','📊 Read the metrics'),[
 [t('주입 확인 로어','Verified inserted lore'),t('실제로 전송 요청에 삽입됐다고 확인한 항목 수입니다.','Number of entries verified in the outgoing request.')],
 [t('토큰 추정량','Token estimate'),t('확인된 본문을 토크나이저로 계산한 값입니다.','Estimated from the verified inserted text.')],
 [t('로어북별 / 발동 방식별','By book / reason'),t('어떤 책에서 얼마나 불러왔고 무엇 때문에 발동했는지 비교합니다.','Compare recalled lore by book and activation reason.')]
 ])+
 ex('excluded',t('왜 안 들어갔을까?','Why wasn’t it inserted?'),t('미주입, 변수 참조, 주입 여부 미확인 항목을 펼쳐 근거를 확인하세요.','Expand omissions, variable references and unverified entries to inspect their evidence.'))+
 options(t('🔍 주입과 변수 참조','🔍 Insertion and variable reference'),[
 [t('주입 확인','Verified insertion'),t('실제 전송 요청에 들어간 것을 확인했습니다.','Confirmed in the outgoing request.')],
 [t('미주입 확인','Verified omission'),t('발동했지만 제외된 근거를 확인한 경우입니다.','Activated but confirmed excluded.')],
 [t('변수 참조 확인','Variable reference confirmed'),t('아웃렛 값이 변수 설정에 쓰인 경우입니다. 본문 주입이나 주입 토큰으로 집계하지 않습니다.','An outlet value was used to set a variable. It is not counted as inserted text or inserted tokens.')],
 [t('주입 여부 미확인','Unverified insertion'),t('판단할 기록이 부족합니다. 빠졌다는 뜻이 아니에요. 처음부터 발동하지 않은 항목은 나오지 않습니다.','Insufficient evidence, not proof of omission. Never-activated entries are absent.')]
 ])+note([t('Jev와 STLO','Jev and STLO'),t('기록이 제공되면 후보 경로, 선택 점수, 예산 통과 여부를 표시합니다. AI가 이유를 새로 만드는 기능이 아닙니다. STLO는 선별과 예산, 월드인포인포는 실제 주입과 발동 이유를 확인합니다.','When recorded, candidate route, score and budget acceptance appear. No reason is invented by AI. STLO shows selection and budget; World Info Info verifies insertion and reasons.')],[t('토큰 계산 기준','Token estimates'),t('전송 직전 확인한 본문을 계측한 추정치입니다. 숨김 로어를 볼 권한이 없으면 전체 입력 비중을 계산하지 않습니다. 미계산은 0이 아니며 새 RP, 채팅 또는 토크나이저가 바뀌면 이전 계측과 섞이지 않습니다.','Estimates captured text before transmission. Input share is not calculated without permission to see hidden lore. Unmeasured is not zero; measurements do not mix across RP, chats or tokenizer changes.')]))+
 sec(t('⑤ 🧾 키워드와 재귀 발동 기록','⑤ 🧾 Keyword matches and recursion records'),
 ex('report','',t('입력창에 /sloth-wi-report를 입력하면 열리는 보고서입니다. 키워드별 항목과 재귀 회차를 펼쳐 보세요.','This report opens with /sloth-wi-report. Expand entries by keyword and recursion round.'))+
 note([t('발동 일치 횟수','Recorded match count'),t('대화에 단어가 등장한 횟수가 아니라 기록된 발동 일치 횟수입니다. Jev는 키워드 빈도에 포함하지 않습니다. 재귀는 먼저 불러온 로어의 키워드가 다른 로어를 추가 발동하는 과정입니다.','Counts recorded activation matches, not word occurrences in chat. Jev is excluded from keyword frequency. Recursion occurs when one activated entry triggers another.')],[t('로그 자동 정리','Automatic report housekeeping'),t('정상 수집된 최신 보고서만 채팅에 최대 64KiB 저장합니다. 상한을 넘으면 현재 세션에서 전체 열람이 가능하며 수집이 불완전하면 기존 저장 보고서를 유지합니다.','Saves only the latest complete report, up to 64KiB per chat. Oversized reports remain readable in the current session; incomplete capture preserves the prior saved report.')])+
 ex('commands',t('기타 명령어','Other commands'),t('/sloth-wi-triggered는 마지막 표시 목록 JSON을, /sloth-wi-position-reset은 책 버튼 위치 초기화를 실행합니다.','/sloth-wi-triggered returns the last visible list as JSON; /sloth-wi-position-reset resets the book position.')))+
 sec(t('🐞 디버그 로그','🐞 Debug logs'),ex('debug','',t('책 버튼 설정 맨 아래에서 열리는 디버그 로그입니다. 로그 복사를 눌러 보세요.','This is the log opened from the bottom of book settings. Try Copy log.')));
 start.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+body);
 $('figure').has('img').remove();$('a.image-link').remove();
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('input,button,a,code').length)q.remove()});
 $.root().append('<link rel="stylesheet" href="../assets/worldinfo-guide-v1.css?v=date-dismiss1"><link rel="stylesheet" href="../assets/library-guide-layout.css?v=layout4"><script defer src="../assets/worldinfo-guide-v1.js?v=date-dismiss1"></script>');
}
