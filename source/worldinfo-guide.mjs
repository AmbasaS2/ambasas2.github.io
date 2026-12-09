// WorldInfo Info guide: preserve installation, quick start, integrations and credits.
export function worldinfoGuide($,l){
 const t=(a,b)=>l==='ko'?a:b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const h=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const quick=h(/간단 사용 설명|Quick start/i),manual=h(/사용 설명서|How to use/i),related=h(/함께 쓰면 좋은 확장|Works well with/i);
 if(!quick.length||!manual.length||!related.length)throw Error('WorldInfo guide boundaries missing: '+l);
 const top=q=>{while(q.parent().length&&q.parent()[0].type!=='root')q=q.parent();return q};
 const start=top(manual),end=top(related);
 if(start[0]===end[0])throw Error('WorldInfo guide boundaries overlap: '+l);
 const ex=(id,title,hint)=>'<section class="wi-doc-example" id="'+(id==='quick'?'preview-wii-reader':id==='insight'?'preview-wii-insight':'wii-'+id)+'">'+(title?'<h4>'+esc(title)+'</h4>':'')+'<p class="wi-doc-hint">'+esc(hint)+'</p><div data-wii-preview="'+id+'"></div></section>';
 const note=(...items)=>'<aside class="callout blue_bg wi-doc-notes">'+items.map(([a,b])=>'<div><strong>'+esc(a)+'</strong><p>'+esc(b)+'</p></div>').join('')+'</aside>';
 const sec=(title,body)=>'<section class="guide-section wi-doc-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
 $('.guide-showcase,.settings-fold').each((_,n)=>{const q=$(n);if(q.find('[data-complete^="wii-"],[data-settings="worldinfo-settings"],[data-showcase^="wii-"]').length)q.remove()});
 $('[data-demo="insertion"],.demo-reference').remove();
 start.before(ex('quick',t('책 버튼 열어보기','Open the book'),t('책 버튼을 눌러 로어 목록을 열고, 궁금한 제목을 눌러 보세요. 우클릭이나 길게 누르면 설정이 열립니다.','Press the book to open the list, then choose a title. Right-click or long-press for settings.')));
 for(let n=start.next();n.length&&n[0]!==end[0];){const next=n.next();n.remove();n=next}
 const body=
 sec(t('① 채팅 보내고 책 버튼 누르기','① Send a chat message and open the book'),
 ex('chat','',t('채팅을 보내고 왼쪽 아래 책 버튼의 숫자 배지를 확인하세요.','Send a message and check the badge on the bottom-left book.'))+
 note([t('배지 숫자','Badge count'),t('마지막 일반 RP의 실제 전송 요청에 주입된 것으로 확인한 항목 수입니다. 활성화만 확인된 항목은 포함하지 않습니다.','Counts entries verified in the last normal RP request, not entries that merely activated.')],[t('새로고침이나 채팅 변경 후','After reloading or switching chats'),t('일반 RP 답변을 한 번 생성하세요. 저장된 키워드 보고서는 /wi-report로 볼 수 있습니다.','Generate one normal RP reply. Saved keyword reports remain available through /wi-report.')])+
 ex('docked',t('챗탑바에 책 버튼 표시','Book button in Chat Top Bar'),t('채팅 제목 옆 책 버튼을 눌러 목록을 접고 펼치세요. 설정에서 챗탑바를 끄면 플로팅으로 돌아갑니다.','Press the book beside the chat title to expand or collapse it. Disable Chat Top Bar in settings to return to floating mode.'))+
 note([t('챗탑바 연동','Chat Top Bar'),t('메모리북 옆에 배치되며 없으면 채팅 제목 앞에 표시합니다. 호환 STLO의 챗탑바 바로가기는 숨겨집니다. 챗탑바가 없으면 이 옵션이 나오지 않습니다.','Placed next to Memory Books, or before the chat title if absent. Compatible STLO’s top-bar shortcut is hidden. The option is unavailable without Chat Top Bar.')]))+
 sec(t('② 궁금한 로어 제목 누르기','② Read a lore entry'),
 ex('reader',t('읽기 전용 열람창','Read-only viewer'),t('제임스의 로어를 열어 두었어요. 제목을 드래그하거나 닫고 다른 항목을 읽어 보세요.','James’s lore is open. Drag its title, close it, or read another entry.'))+
 note([t('읽기 전용','Read-only'),t('현재 저장된 원문 전체를 마크다운으로 표시합니다. Jev 부분 주입의 발췌 범위는 STLO 검색 결과에서 확인하세요. 열람창 위치는 PC와 모바일별로 기억합니다.','Displays the full stored entry as Markdown. For Jev partial insertion, check the excerpt in STLO. Viewer position is remembered separately on desktop and mobile.')])+
 ex('reasons',t('왜 발동했을까?','Why did it activate?'),t('목록의 벡터화 아이콘과 열람창의 실제 키워드 발동 이유를 비교하세요. 다른 로어도 열어 보세요.','Compare the stored vectorized icon with the actual keyword activation reason. Try the other entries too.'))+
 note([t('발동 방식과 실제 이유','Stored mode versus actual reason'),t('목록은 저장된 활성화 방식(상시, 일반 키워드, 벡터화 등)을, 열람창은 기록된 실제 발동 이유를 보여 줍니다. Jev로 주입 확인된 항목은 🔮로 표시합니다.','The list shows stored activation modes; the viewer shows recorded causes. Verified Jev entries use 🔮.')],[t('발동 근거','Activation evidence'),t('키워드, 보조 조건, 상시 주입, 벡터 검색, Sticky, 외부 활성화, @@activate, Jev, 원인 확인 불가를 구분합니다. 아웃렛 경유와 복수 이유도 표시할 수 있습니다.','Distinguishes keywords, secondary conditions, constant, vector, Sticky, external, @@activate, Jev and unknown. Outlet routes and multiple reasons may also appear.')],[t('📌 Sticky','📌 Sticky'),t('남은 고정 활성화 횟수입니다. 실제 주입까지 보장하지는 않습니다.','Remaining sticky activation count; it does not guarantee insertion.')])+
 ex('translation',t('저장 번역문과 독립 서재','Saved translations and independent library'),t('책 버튼 설정에서 원문 보기와 로어북 서가 연동을 바꾼 뒤 같은 항목을 다시 열어 보세요.','Change original text and library linking in book settings, then reopen the same entry.'))+
 note([t('저장 번역문','Saved translations'),t('로어북 매니저 원본·게으름뱅이 포크, 로어북 번역기에 저장된 번역을 읽습니다. 새 번역 요청이나 비용은 없으며 번역이 없거나 원문 변경으로 일치하지 않으면 원문을 표시합니다.','Reads saved translations from the original and Sloth Lorebook Manager or Lorebook Translator. No new translation request or cost; missing or stale translations fall back to the original.')],[t('독립 서재','Independent library'),t('호환 로어북 매니저 포크에서 해당 항목을 엽니다. 서재가 없거나 열기에 실패하면 기본 열람창으로 돌아갑니다. 서재에서는 서재 자체의 번역 표시 설정을 따릅니다.','Opens the entry in the compatible Sloth library. Falls back to the default reader if unavailable. The library follows its own translation setting.')]))+
 sec(t('③ 책 버튼의 설정 메뉴','③ Book-button settings'),
 ex('settings','',t('항목을 켜고 끈 뒤 책 버튼을 눌러 목록을 확인하세요. 우클릭(모바일 길게 누르기)으로 설정을 다시 엽니다.','Toggle settings, then press the book to inspect the list. Right-click or long-press to reopen settings.'))+
 note([t('기본값','Defaults'),t('로어북별 묶기, 주입 순서, 대화 메시지 위치 표시는 켜짐. 토큰 합계, 원문 보기, 서가 연동, 챗탑바, 드래그 허용은 꺼짐.','Grouping, injection order and chat message positions are on. Token total, original text, library link, Chat Top Bar and dragging are off.')],[t('책 버튼 위치','Book button position'),t('드래그 허용을 켜면 옮길 수 있습니다. /wi-position-reset으로 초기화하세요. 챗탑바에서는 드래그 옵션이 숨겨집니다.','Enable dragging to move the floating button. /wi-position-reset resets its position. Dragging is hidden in Chat Top Bar.')])+
 ex('order',t('주입 위치와 순서 확인','Inspect injection order'),t('로어북별 묶기를 끄고 주입 순서와 대화 메시지 위치를 켠 상태입니다. 메시지와 작가 노트 사이의 배치를 확인하세요.','Grouping is off; injection order and message positions are on. Inspect lore around messages and the Author’s Note.'))+
 note([t('토큰 합계','Token total'),t('답변 종료 후 목록을 열 때 주입 확인 로어만 추정합니다. 플로팅은 하단, 챗탑바는 상단에 표시합니다. 전체 프롬프트 합계나 공급자 청구 토큰이 아닙니다.','Estimates verified inserted lore when the list opens after generation. Bottom in floating mode, top in docked mode. Not the full prompt or billed tokens.')]))+
 sec(t('④ 로어 인사이트에서 실제 주입 확인','④ Inspect insertion in Lore Insight'),
 ex('insight','',t('로어북별·발동 방식별 토큰을 비교하고 밑줄이 있는 용어를 누르세요. 주입된 로어를 펼치면 항목별 근거가 나옵니다.','Compare books and reasons. Press underlined terms for definitions and expand inserted lore for evidence.'))+
 ex('excluded',t('왜 안 들어갔을까?','Why wasn’t it inserted?'),t('발동했지만 주입되지 않은 로어와 주입 여부 미확인 로어를 각각 펼쳐 근거를 확인하세요.','Expand verified omissions and unverified entries separately to inspect their evidence.'))+
 note([t('미주입과 미확인은 다릅니다','Omitted versus unverified'),t('주입 확인은 실제 요청 삽입을 확인한 경우, 미주입 확인은 제외 근거를 확인한 경우, 미확인은 판단 기록이 부족한 경우입니다. 처음부터 발동하지 않은 항목은 나오지 않습니다.','Verified insertion confirms insertion; verified omission confirms exclusion; unverified means insufficient evidence. Never-activated entries are absent.')],[t('Jev와 STLO','Jev and STLO'),t('기록이 제공되면 후보 경로, 선택 점수, 예산 통과 여부를 표시합니다. AI가 이유를 새로 만드는 기능이 아닙니다. STLO는 선별과 예산, 월드인포인포는 실제 주입과 발동 이유를 확인합니다.','When recorded, candidate route, score and budget acceptance appear. No reason is invented by AI. STLO shows selection and budget; WorldInfo Info verifies insertion and reasons.')],[t('토큰 계산 기준','Token estimates'),t('전송 직전 확인한 본문을 계측한 추정치입니다. 숨김 로어를 볼 권한이 없으면 전체 입력 비중을 계산하지 않습니다. 미계산은 0이 아니며 새 RP, 채팅 또는 토크나이저가 바뀌면 이전 계측과 섞이지 않습니다.','Estimates captured text before transmission. Input share is not calculated without permission to see hidden lore. Unmeasured is not zero; measurements do not mix across RP, chats or tokenizer changes.')]))+
 sec(t('⑤ 키워드와 재귀 발동 기록 확인하기','⑤ Keyword matches and recursion records'),
 ex('report','',t('입력창에 /wi-report를 보내거나 보고서를 펼쳐 키워드별 항목과 재귀 회차를 확인하세요.','Send /wi-report in the composer or expand the report to inspect entries by keyword and recursion round.'))+
 note([t('발동 일치 횟수','Recorded match count'),t('대화에 단어가 등장한 횟수가 아니라 기록된 발동 일치 횟수입니다. Jev는 키워드 빈도에 포함하지 않습니다. 재귀는 먼저 불러온 로어의 키워드가 다른 로어를 추가 발동하는 과정입니다.','Counts recorded activation matches, not word occurrences in chat. Jev is excluded from keyword frequency. Recursion occurs when one activated entry triggers another.')],[t('로그 자동 정리','Automatic report housekeeping'),t('정상 수집된 최신 보고서만 채팅에 최대 64KiB 저장합니다. 상한을 넘으면 현재 세션에서 전체 열람이 가능하며 수집이 불완전하면 기존 저장 보고서를 유지합니다.','Saves only the latest complete report, up to 64KiB per chat. Oversized reports remain readable in the current session; incomplete capture preserves the prior saved report.')])+
 ex('commands',t('기타 명령어','Other commands'),t('/wi-triggered는 마지막 표시 목록 JSON을, /wi-position-reset은 책 버튼 위치 초기화를 실행합니다.','/wi-triggered returns the last visible list as JSON; /wi-position-reset resets the book position.')))+
 sec(t('🐞 디버그 로그','🐞 Debug logs'),ex('debug','',t('책 버튼 설정 맨 아래의 디버그 로그 버튼을 눌러 열고 복사하세요.','Open Debug logs at the bottom of the book settings and copy the log.')));
 start.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+body);
 $('figure').has('img').remove();$('a.image-link').remove();
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('input,button,a,code').length)q.remove()});
 $.root().append('<link rel="stylesheet" href="../assets/worldinfo-guide-v1.css"><script defer src="../assets/worldinfo-guide-v1.js"></script>');
}
