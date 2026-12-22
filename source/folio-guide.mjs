// Folio documentation: real controls with independent starting states.
export function folioGuide($,l){
 const ko=l==='ko',t=(a,b)=>ko?a:b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const heading=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const quick=heading(/간단 사용 설명|Quick start/i);
 const manual=heading(/사용 설명서|User guide/i);
 if(!quick.length||!manual.length)throw Error('Folio guide boundaries missing: '+l);
 const ex=(id,title,hint)=>'<section class="fg-example" id="'+(id==='quick'?'preview-folio-shelf':'folio-'+id)+'">'+(title?'<h4>'+esc(title)+'</h4>':'')+'<p class="fg-hint">'+esc(hint)+'</p><div data-folio-preview="'+id+'"></div></section>';
 const paragraphs=s=>String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u).map(line=>'<p>'+esc(line)+'</p>').join('');
 const notes=(...items)=>'<aside class="callout brown_bg fg-notes">'+items.map(([a,b])=>'<div><strong>'+esc(a)+'</strong>'+paragraphs(b)+'</div>').join('')+'</aside>';
 const managementNotes=(...groups)=>'<aside class="callout brown_bg fg-notes fg-management-notes">'+groups.map(([heading,rows])=>'<div><strong>'+esc(heading)+'</strong>'+rows.map(([label,description])=>'<div class="suite-option"><strong>'+esc(label)+'</strong><div>'+paragraphs(description)+'</div></div>').join('')+'</div>').join('')+'</aside>';
 const sec=(title,body,id='')=>'<section class="guide-section fg-guide-section"'+(id?' id="'+esc(id)+'"':'')+'><h3>'+esc(title)+'</h3>'+body+'</section>';
 $('aside.callout,p').each((_,n)=>{const q=$(n),s=q.text().trim();if(/^(?:메인을 플랫폼처럼 만들어버리자|Turn (?:your |the )?(?:welcome|main) screen into a platform|Let.s (?:turn|make) the welcome screen)/i.test(s)&&s.length<600)q.remove()});
 const top=$('[data-complete="folio-shelf"]').closest('.guide-showcase');
 const first=ex('quick',t('Folio 열어보기','Open Folio'),t('초상화나 이름으로 채팅을 열어 보세요. 왼쪽 위 체스 아이콘으로 캐릭터와 페르소나 목록을 전환할 수 있습니다.','Choose a portrait or name to open chats. Use the chess icon at the top left to switch between characters and personas.'));
 if(top.length)top.replaceWith(first);else quick.after(first);
 // Keep installation and quick start. Replace the old background and manual together.
 let anchor=heading(/Folio가 뭔가요|What is Folio/i);
 if(!anchor.length)anchor=heading(/선택: 메인 로딩|Optional: If the welcome/i);
 if(!anchor.length)anchor=manual;
 while(anchor.parent().length&&anchor.parent()[0].type!=='root')anchor=anchor.parent();
 const pre='<h2>'+t('Folio 활성화 시 자동 적용되는 설정','What Folio changes when enabled')+'</h2>'+notes([t('Folio와 Recent Chats','Folio and Recent Chats'),t("Folio를 활성화하면 Recent Chats의 두 표시 개수가 자동으로 1이 되고 기본 웰컴 패널이 숨겨집니다. 비활성화하면 다른 곳에서 변경하지 않은 기존 설정을 복원합니다. 별도의 설정이나 사용자 정의 CSS는 필요하지 않습니다. 기본 Recent Chats의 로딩 부담을 줄이는 기능이며, 다른 원인의 로딩 속도를 개선하지는 않습니다.","Enabling Folio automatically sets both Recent Chats limits to 1 and hides the native welcome panel. Disabling Folio restores the previous limits unless changed elsewhere. No separate settings or custom CSS are needed. This reduces native Recent Chats loading, not other sources of slow loading.")],[t('기존 사용자 정의 CSS','Previously added custom CSS'),t("예전에 기본 웰컴 패널을 숨기려고 사용자 정의 CSS에 추가한 규칙이 있다면 그 규칙만 제거하세요. 그래야 Folio를 비활성화했을 때 기본 패널이 다시 표시됩니다.","If you previously added a custom CSS rule to hide the native welcome panel, remove only that rule so the panel can reappear when Folio is disabled.")]);
 const body='<h2>'+t('📖 사용 설명서','📖 User guide')+'</h2>'+
 sec(t('1. 설치하면 메인 화면이 자동으로 바뀝니다','1. The welcome screen changes after installation'),
 ex('home','',t('왼쪽 위 나이트를 누르면 페르소나 목록으로, 룩을 누르면 캐릭터 목록으로 돌아옵니다. 정렬, 그리드·목록과 페이지 이동도 사용해 보세요.','Click the knight to switch to personas and the rook to return to characters. Try sorting, grid/list view and paging.'))+
 notes([t('메인 화면','Welcome screen'),t('활성화된 Folio는 채팅을 선택하지 않은 메인에 표시됩니다. 캐릭터와 페르소나의 검색어, 태그 필터, 페이지, 정렬과 고정 목록은 따로 관리합니다. 화면 배치는 기기별 설정을 함께 사용합니다.','Enabled Folio appears when no chat is selected. Characters and personas have separate searches, tag filters, pages, sorting and pins, with shared device layout preferences.')]))+
 sec(t('2. 캐릭터를 검색/태그/정렬로 찾습니다','2. Find characters with search, tags and sorting'),
 ex('filter',t('검색과 태그','Search and tags'),t('검색창의 인물 아이콘을 누르면 채팅 검색으로 전환됩니다(실리태번 1.20 이상). 인물 검색은 리무스 또는 Remus, 채팅 검색은 Letter로 체험해 보세요.','Click the person icon in the search field to switch to chat search (SillyTavern 1.20+). Try Remus for person search and Letter for chat search.'))+
 ex('sort',t('캐릭터 정렬','Character sorting'),t('정렬 메뉴에서 방식을 바꾸거나 랜덤을 다시 골라 보세요.','Change the sort order or select Random again to reshuffle.'))+
 notes([t('검색과 태그','Search and tags'),t('선택한 태그를 모두 가진 인물만 표시합니다. 캐릭터는 실리태번의 태그를, 페르소나는 Folio에서 관리하는 전용 태그를 사용합니다. 같은 세션에서 채팅을 나와 메인으로 돌아오면 검색어, 태그와 페이지를 유지합니다.','Only people with every selected tag appear. Characters use SillyTavern tags; personas use separate Folio tags. Search, tags and page survive a return from chat in the same session.')],[t('대화량과 랜덤','Chat size and random'),t('대화량은 실리태번 캐릭터 목록에 있는 chat size이며 채팅방 개수가 아닙니다. 랜덤 순서는 페이지 이동과 필터 변경에도 유지됩니다.','Chat size uses SillyTavern’s character metadata, not room counts. Random order survives paging and filtering.')]))+
 sec(t('3. 초상화를 누르면 채팅 서랍이 열립니다','3. Open the chat drawer'),
 ex('drawer',t('채팅 서랍','Chat drawer'),t('리무스의 채팅 서랍을 열어 두었어요. 제목 검색, 정렬, 페이지 이동, 채팅 제목과 새 대화 시작을 눌러 보세요.','Remus’s drawer is open. Try title search, sorting, pagination, a chat title and New chat.'))+
 notes([t('마지막 채팅','Last chat'),t('시계 아이콘과 옅은 테마색 배경으로 표시됩니다. 이어하기는 확인된 마지막 대화로 이동합니다. 마지막 채팅이 없다면 목록을 보여 줍니다.','A clock and tinted background indicate the last chat. Continue opens the verified last chat, or shows the list if none exists.')],[t('채팅 목록','Chat list'),t('선택한 캐릭터의 제목만 검색하며 본문은 읽지 않습니다. 고정한 채팅은 맨 위에 표시됩니다.','Search only titles for the chosen character. Chat contents are not read; pinned chats appear first.')])+
 ex('chat-actions',t('채팅방 고정, 이름 변경 및 삭제','Pin, rename and delete chats'),t('PC에서는 제목을 우클릭하거나 연필·휴지통을 누르세요. 모바일에서는 길게 누르거나 ⋯를 누릅니다.','Right-click a title or use its edit/delete controls on PC. On mobile, long-press or use ⋯.')))+
 sec(t('4. 메모와 고정, 캐릭터·페르소나 관리','4. Notes, pins and character/persona management'),
 ex('memo',t('메모','Notes'),t('리무스 카드의 메모를 눌러 내용을 수정하고 저장해 보세요.','Edit and save the note on Remus’s card.'))+
 ex('pin',t('고정','Pin characters'),t('초상화를 우클릭하거나 길게 눌러 고정 또는 관리 메뉴를 열어 보세요. 검색 결과 안에서도 고정한 인물이 먼저 표시됩니다.','Right-click or long-press a portrait to pin or manage it. Pinned people appear first within the filtered results.'))+
 notes([t('메모와 정보 영역','Notes and card information'),t('메모는 최대 100자이며 줄바꿈을 저장합니다. 기본·초상화형은 최대 두 줄, 미니멀·목록은 한 줄 표시합니다. 정보 영역과 태그 색은 실리태번 테마를 따릅니다.','Notes preserve line breaks, up to 100 characters. Basic and Portrait show up to two lines; Minimal and List show one. Card and tag colors follow the SillyTavern theme.')])+
 ex('character-manage',t('캐릭터 관리','Character management'),t('초상화를 우클릭하거나 길게 눌러 캐릭터 관리를 엽니다. 연결된 로어북을 눌러 메인 로어북을 선택하거나 추가 로어북을 연결해 보세요.','Right-click or long-press a portrait and choose Character management. Open Linked lorebooks to try selecting a main lorebook or adding others.'))+
 notes([t('캐릭터 시트','Character sheet'),t('캐릭터 설명과 첫 번째 메시지, 대체 첫 번째 메시지를 읽고 수정할 수 있습니다. 이름을 눌러 편집하고 + 버튼으로 태그를 관리하세요. 톱니바퀴에서 사진 변경, 고급 정의, 로어북 연결, 연결된 페르소나, 내보내기, 복사, 페르소나로 변환, 삭제를 선택할 수 있습니다.','Read and edit the description, first message and alternate greetings. Select the name to edit it or use + to manage tags. The gear menu includes portrait replacement, advanced definition, lorebook and persona connections, export, duplicate, convert to persona and delete.')],
 [t('연결된 로어북','Linked lorebooks'),t('메인 로어북 아래에서 현재 이름이나 연결 안 됨을 눌러 검색하세요. 추가 로어북은 추가를 눌러 여러 개를 한 번에 선택할 수 있습니다. 메인이 비어 있어도 추가 로어북은 그대로 연결됩니다. 시트에는 두 목록을 합한 개수가 표시됩니다. 변경 사항은 자동으로 저장되며 X를 누르면 연결만 해제됩니다.','Select the current name or Not linked under Main lorebook to search. Under Additional lorebooks, select Add to choose several at once. Additional lorebooks stay linked even when the main slot is empty. The sheet shows the combined count. Changes save automatically. The X removes only the link.')])+
 ex('persona-manage',t('페르소나 관리','Persona management'),t('룩 아이콘이 표시된 페르소나 목록입니다. 초상화를 눌러 설명을 읽거나 태그를 만들고, 캐릭터 연결을 열어 보세요.','This is the persona shelf, marked by a rook. Open a portrait to read its description, create tags or manage character connections.'))+
 managementNotes(
  [t("👤 페르소나 시트","👤 Persona sheet"),[
   [t("관리창 열기","Open management"),t("초상화나 이름을 누르면 바로 열립니다.","Click a portrait or name to open management directly.")],
   [t("기본 정보","Profile"),t("이름, 사진, 설명과 삽입 위치를 수정합니다.","Edit the name, portrait, description and prompt position.")],
   [t("태그","Tags"),t("+를 눌러 새 태그를 입력하거나 기존 태그를 선택하세요.","Use + to enter a new tag or choose an existing one.")],
   [t("연결 설정","Connections"),t("기본 페르소나를 지정하거나 캐릭터와 연결합니다. 연결된 로어북을 눌러 페르소나에 사용할 책 하나를 선택하세요.","Set the default persona or connect it to characters. Open Linked lorebooks to choose one book for the persona.")],
   [t("현재 페르소나로 사용","Activate persona"),t("카드를 우클릭하거나 길게 누른 뒤 선택하세요.","Use the card’s right-click or long-press menu.")],
   [t("채팅 고정","Chat lock"),t("채팅 안에서 설정합니다.","Set this within the chat.")]
  ]]
 ))+
 sec(t('5. 캐릭터·페르소나 공통 기능','5. Shared character and persona features'),
 managementNotes(
  [t("🌐 원문과 번역","🌐 Original and translation"),[
   [t("번역","Translation"),t("저장된 번역문을 표시합니다. 없으면 번역을 요청합니다.","Shows a saved translation or requests one if missing.")],
   [t("재번역","Retranslate"),t("해당 항목만 다시 번역합니다.","Requests a new translation for that field only.")],
   [t("전체화면","Expand"),t("전체화면 아이콘을 누르면 크게 편집할 수 있습니다.","Use the Expand icon to edit in a larger window.")],
   [t("자동 원문 반영 ON","Original sync ON"),t("번역문에서 바꾼 부분만 원문에 반영합니다. 수정할 위치가 불분명하면 번역문만 저장합니다.","Only the edited passage is applied to the original. If Folio cannot identify the passage, it saves just the translation.")],
   [t("자동 원문 반영 OFF","Original sync OFF"),t("번역문만 저장합니다. 원문에도 적용하려면 해당 항목의 체크 표시를 누르세요.","Only the translation is saved. Select the check mark beside the field to apply the edit to the original.")]
  ]],
  [t("🖼️ 멀티 아바타 연동","🖼️ Multi Avatar integration"),[
   [t("추가 이미지","Additional images"),t("멀티 아바타 v1.4.0 이상(공개 API v1 지원)이 설치되어 있으면 버튼이 나타납니다.","The button appears when compatible Multi Avatar 1.4.0 or later with public API v1 is installed.")],
   [t("대표 이미지와 관리","Representative image and management"),t("원본과 추가 이미지 중 대표 이미지를 고르고, 이미지를 추가하거나 삭제합니다.","Choose a representative image from the original and additional images, and add or delete images.")],
   [t("새 채팅 랜덤","Random for new chats"),t("새 채팅에 랜덤 이미지를 사용할 수 있습니다. 채팅방별 이미지는 채팅 화면에서 설정하세요.","Enable random images for new chats. Set per-chat images within the chat.")],
   [t("이미지 저장 및 크롭","Storage and cropping"),t("멀티 아바타가 담당하며 변경 사항은 두 확장의 목록에 반영됩니다.","Multi Avatar handles storage and cropping; changes appear in both extensions’ lists.")]
  ]]
 ),'folio-shared-management')+
 sec(t('6. 확장 관리에서 화면을 조절합니다','6. Adjust the display in extension settings'),
 ex('settings',t('공통 설정과 PC / 모바일','Common, PC and mobile settings'),t('Folio 활성화 옆의 i를 눌러 자동 적용되는 설정을 확인하세요. PC와 모바일을 펼치면 기기별 설정이 열립니다. 세팅 데이터 정리는 공통 설정에 있습니다.\n폴리오 설정에서 물음표를 누르면 캐릭터와 채팅을 찾는 방법을 볼 수 있습니다.','Use the info icon beside Enable Folio to check the automatic settings. Expand PC or Mobile for device settings. Clear saved data is in Common settings.\nSelect the question mark in Folio settings for help finding characters and chats.'))+
 notes([t('번역 설정','Translation settings'),t('처음에는 번역문 기본 표시와 원문 변경 시 재번역이 켜져 있습니다. 관리창 열 때 자동 번역과 번역 수정 시 원문 자동 반영은 꺼져 있습니다. 자동 번역을 꺼도 번역 버튼을 사용할 수 있습니다.','Show translation by default and Retranslate when original changes are on by default. Automatic translation on open and automatic updates to the original are off. You can still select Translation manually.')],
 [t('번역 방식','Translation provider'),t('원문 언어와 번역 언어를 고른 뒤 구글 번역이나 AI 연결 프로필을 선택하세요. AI 번역 추가 지시는 비워 두어도 됩니다. 원하는 문체나 고유명사 표기가 있을 때만 입력하세요. 번역이 중간에 끊기면 받은 부분까지 표시됩니다. 해당 항목의 재번역 버튼으로 다시 요청할 수 있습니다.','Choose the source and target languages, then Google Translate or an AI connection profile. Leave additional AI instructions blank unless you want a specific style or spelling. If a translation stops partway through, Folio shows the text it received. Use Retranslate on that field to try again.')],
 [t('일괄 번역','Bulk translation'),t('캐릭터나 페르소나를 여러 개 선택해 미번역 항목만 번역하거나 전체 재번역할 수 있습니다. 원문에 아직 반영하지 않은 수정본은 유지됩니다. 번역문은 사용자별 서버 파일에 저장됩니다.','Select several characters or personas to translate missing fields or retranslate all fields. Edits awaiting application to the original are preserved. Translations are stored in per-user files on the server.')])+
 '<span id="folio-cleanup"></span>'+
 notes([t('🧹 정리하는 것','🧹 Cleared'),t('세팅 데이터 정리는 기기·스타일별 배치와 보기, 화질, 글씨, 모서리, 정렬, 고정 목록, 메모, 번역 설정과 Folio 전용 페르소나 태그를 기본 상태로 되돌립니다.','Clear saved data resets device/style layout and view, quality, font, corners, sorting, pins, notes, translation preferences and Folio persona tags.')],[t('📁 그대로 남는 것','📁 Kept'),t('캐릭터, 채팅, 실리태번 원본 태그와 초상화, 별도로 저장한 번역 파일 및 멀티 아바타 이미지는 지우지 않습니다. 확장을 삭제하거나 재설치해도 Folio 설정은 남을 수 있습니다.','SillyTavern characters, chats, native tags and portraits, separate translation files and Multi Avatar images are not deleted. Folio settings may remain after uninstall or reinstall.')])+
 ex('appearance',t('카드 스타일과 초상화','Card style and portraits'),t('기본, 미니멀, 초상화형을 바꿔 보고 화질, 비율, 가로 개수, 세로 줄 수를 조절하세요.','Switch Basic, Minimal and Portrait; adjust quality, ratio, columns and rows.'))+
 notes([t('배치','Layout'),t('PC 2~7개, 모바일 1~5개까지 지정할 수 있습니다. 실제 확장의 추천 가로 개수는 기본 4/2, 미니멀 5/3, 초상화 3/2입니다. 설명서 체험창은 모두 3열로 시작합니다. 한 페이지의 캐릭터 수는 가로 개수 × 세로 줄 수입니다.','PC supports 2–7 columns, mobile 1–5. Recommended extension values (PC/mobile): Basic 4/2, Minimal 5/3, Portrait 3/2. Guide previews start with three columns. Page capacity is columns × rows.')],[t('스타일별 기억','Per-style preferences'),t('기기와 스타일마다 가로 개수, 메모, 태그, 이어하기와 최근 대화 캐릭터 표시를 기억합니다. 최근 대화 캐릭터는 기본적으로 꺼져 있습니다.','Columns, notes, tags, Continue and recent-character visibility are remembered per device and style. Recent character is off by default.')])+
 ex('font',t('글씨와 모서리','Font size and corners'),t('글씨 크기를 조절하고 모서리를 바꿔 보세요. 채팅 서랍과 메뉴에도 적용됩니다.','Change font size and corners. The changes also apply to the chat drawer and menus.'))+
 notes([t('글씨와 비율','Font and ratio'),t('글씨 크기는 기기별 60~150%, 기본 100%입니다. 세로형은 기본·초상화 2:3, 미니멀 4:5이며 정사각형은 1:1입니다. 제목과 확장 설정 자체의 크기는 유지됩니다.','Font size is 60–150% per device, default 100%. Portrait ratio is 2:3 for Basic and Portrait, 4:5 for Minimal; square is 1:1. The title and extension settings retain their own size.')],[t('채팅과 언어','Chats and language'),t('페이지당 채팅 개수는 5/10/15/20개로 고릅니다. 그리드·목록은 기기별로 기억하며 화면 언어는 실리태번을 따릅니다.','Choose 5/10/15/20 chats per page. Grid/list is remembered per device and the UI follows SillyTavern’s language.')])+
 ex('debug',t('디버그 로그','Debug logs'),t('확장 설정 맨 아래의 디버그 로그 버튼에서 오류 기록을 복사할 수 있어요.','Use Debug logs at the bottom of extension settings to copy error records.')))+
 '<h2>'+t('메인을 들어엎는데 로딩 구동을 어떻게 가볍게 유지할 수 있음?','How does Folio keep the welcome screen lightweight?')+'</h2>'+
 notes([t('메인 화면','Welcome screen'),t('이미 불러온 캐릭터·페르소나 정보와 태그로 현재 페이지 카드만 만듭니다. 초상화는 화면 가까이에서 지연 로딩합니다. 멀티 아바타 연동도 표시할 대표 이미지만 조회합니다. 첫 화면에서는 채팅 목록 API나 JSONL을 읽지 않습니다. 전체 채팅 검색은 사용자가 검색을 실행할 때만 실리태번 공식 API를 호출하며, 별도 검색 파일은 만들지 않습니다.','Build only the current page from loaded character/persona metadata and tags. Portraits load lazily; Multi Avatar resolves only the displayed representative portraits. No chat list API or JSONL is read at initial welcome-screen load. All-chat search calls the native API only on explicit submission and creates no separate search files.')],[t('캐릭터를 눌렀을 때','Opening a character'),t('서랍과 이어하기는 해당 캐릭터의 경량 파일명 목록을 한 번 조회합니다. 다시 열거나 이름 변경·삭제 후 목록을 갱신하며 검색·정렬·페이지 이동에는 추가 요청이 없습니다.','Drawer and Continue request the character’s lightweight file list once. Reopen or rename/delete refreshes it; search, sorting and paging need no extra request.')],[t('저장하는 것','Saved'),t('메모, 고정, 정렬, 페르소나 태그와 기기별 설정을 저장합니다. 관리창에서 번역하거나 일괄 번역한 내용은 별도 파일에 저장합니다. 검색어, 선택한 태그 필터, 페이지, 파일명 목록, 이미지 사본, 채팅 JSONL은 저장하지 않습니다.','Saves notes, pins, sorting, persona tags and device preferences. Individual and bulk translations are saved separately. It does not store search queries, active tag filters, pages, file lists, image copies or JSONL.')])+
 '<h2>'+t('깔기 전에 읽어!','Read before installing!')+'</h2>'+
 notes([t('이미지 로딩','Image loading'),t('첫 구동은 이미지 캐시가 없으므로 느릴 수 있습니다. 기본은 고화질 원본입니다. 기기가 버거우면 저화질 썸네일이나 가로·세로 개수를 줄여 보세요.','First load may be slower without browser image cache. High-quality originals are the default; use thumbnails or fewer cards if rendering is heavy.')],[t('다른 메인 확장과 CSS','Other home extensions and CSS'),t('메인을 크게 바꾸는 확장이나 커스텀 CSS와 충돌할 수 있습니다. 비활성화 후 다시 열어 비교해 보세요.','Other welcome-screen extensions or custom CSS may conflict. Disable Folio and reopen to compare.')])+
 '<h2>'+t('앞으로도 구현되지 않을 기능','Features not planned')+'</h2>'+
 notes([t('채팅방 개수순 캐릭터 정렬 / 진짜 최근 채팅순 정렬','Sort characters by room count / sort rooms by actual recent activity'),t('모든 캐릭터의 채팅 목록이나 수정 시각을 읽어야 하므로 제외했습니다. 캐릭터 대화량 정렬과 채팅 제목 정렬은 가능합니다.','These require fetching room lists or modification times. Character chat-size and room-title sorting remain available.')])+
 '<h2>'+t('예상 Q&A','Anticipated Q&A')+'</h2>'+
 '<details class="fg-faq"><summary>'+t('1. Folio를 깔고 느려졌어요. 어떡하죠?','1. Folio feels slow. What should I do?')+'</summary><p>'+t('뻥치지 마!<br>는 장난이고 Folio를 비활성화한 뒤 실리태번을 다시 열었을 때 속도가 확연히 빨라지는지 확인해 주세요.','No way!<br>Just kidding. Disable Folio and reopen SillyTavern to check whether it becomes noticeably faster.')+'</p><p>'+t('실제로 빨라진다면 이미지 렌더링을 기기가 버거워하고 있을 가능성이 있습니다. 초상화 화질을 저화질로 내리고, 가로 개수나 세로 줄 수를 줄여 주세요.','If it does, your device may be struggling to render the images. Use low-quality thumbnails or fewer columns and rows.')+'</p><p>'+t('캐릭터가 수천 개에 가까울 경우에는 검색이나 태그 필터를 사용할 때 잠시 버벅거릴 수도 있습니다.','If you have thousands of characters, searches and tag filters may briefly slow down.')+'</p><p>'+t('요약: 원래 실리태번이 느렸거나, 원본 초상화 로딩이 부담스럽거나, 캐릭터가 너무 많아서 검색할 때 잠시 버벅거리는 것일 수 있습니다.','In short, SillyTavern may already have been slow, original portraits may be expensive to load, or a large character collection may briefly slow down searching.')+'</p></details>'+
 '<details class="fg-faq"><summary>'+t('특정 테마에서 깨져요. CSS로 바꿔도 되나요?','A theme looks broken. Can I customize the CSS?')+'</summary><p>'+t('기본 테마를 상속하며 커스텀 CSS는 자유롭게 바꿔도 됩니다. 다른 메인 화면 확장과 모든 CSS 조합까지 보장하지는 않습니다.','Folio inherits the base theme. Customize CSS freely, but not every combination of welcome-screen extensions and CSS is guaranteed.')+'</p></details>'+

 '<p>Copyright © 2026 AmbasaS2<br>Licensed under the GNU Affero General Public License v3.0.</p>';
 anchor.nextAll().remove();anchor.replaceWith(pre+body);
 $('figure').has('img').remove();$('img').each((_,n)=>{const q=$(n),a=q.closest('a.image-link');if(a.length)a.remove();else q.remove()});
 $('.demo-reference,.settings-fold,[data-demo="folio-layout"]').remove();
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('a,code,button,input').length)q.remove()});
}
