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
 const sec=(title,body)=>'<section class="guide-section fg-guide-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
 $('aside.callout,p').each((_,n)=>{const q=$(n),s=q.text().trim();if(/^(?:메인을 플랫폼처럼 만들어버리자|Turn (?:your |the )?(?:welcome|main) screen into a platform|Let.s (?:turn|make) the welcome screen)/i.test(s)&&s.length<600)q.remove()});
 const top=$('[data-complete="folio-shelf"]').closest('.guide-showcase');
 const first=ex('quick',t('Folio 열어보기','Open Folio'),t('초상화나 이름을 눌러 채팅을 열고 검색, 태그, 보기 방식을 바꿔 보세요.','Choose a portrait or name, search, select tags and change the view.'));
 if(top.length)top.replaceWith(first);else quick.after(first);
 // Keep installation and quick start. Replace the old background and manual together.
 let anchor=heading(/Folio가 뭔가요|What is Folio/i);
 if(!anchor.length)anchor=heading(/선택: 메인 로딩|Optional: If the welcome/i);
 if(!anchor.length)anchor=manual;
 while(anchor.parent().length&&anchor.parent()[0].type!=='root')anchor=anchor.parent();
 const pre='<h2>'+t('선택: 메인 로딩이 느리다면','Optional: lighten Recent Chats')+'</h2>'+
 notes([t('Folio와 Recent Chats','Folio and Recent Chats'),t('Folio 자체가 실리태번의 로딩을 빠르게 하지는 않습니다. Recent Chats가 여러 채팅을 읽는 부담을 줄이고, 사라진 채팅 접근성을 Folio로 보완합니다. 이 설정 없이도 Folio는 사용할 수 있습니다.','Folio itself does not accelerate SillyTavern. Reduce the cost of Recent Chats and use Folio to access other chats. This setting is optional.')])+
 ex('recent',t('Recent Chats 설정','Recent Chats settings'),t('Recent Chats의 톱니바퀴를 누르고 두 숫자를 모두 1로 바꿔 저장해 보세요.','Open the Recent Chats gear, set both values to 1 and save.'));
 const body='<h2>'+t('📖 사용 설명서','📖 User guide')+'</h2>'+
 sec(t('1. 설치하면 메인 화면이 자동으로 바뀝니다','1. The welcome screen changes after installation'),
 ex('home','',t('정렬과 그리드·목록 버튼을 눌러 보세요. 페이지도 넘겨 볼 수 있어요.','Try sorting, grid/list view and paging.'))+
 notes([t('메인 화면','Welcome screen'),t('활성화된 Folio는 채팅을 선택하지 않은 메인에 표시됩니다. 태그는 실리태번에서 이미 붙인 태그를 사용합니다.','Enabled Folio appears when no chat is selected. It uses existing SillyTavern tags.')]))+
 sec(t('2. 캐릭터를 검색/태그/정렬로 찾습니다','2. Find characters with search, tags and sorting'),
 ex('filter',t('검색과 태그','Search and tags'),t('리무스 또는 Remus를 검색하거나 태그 메뉴를 열어 두 개 이상 선택하세요. 전체를 누르면 선택이 해제됩니다.','Search Remus, or choose multiple tags. All clears the selection.'))+
 ex('sort',t('캐릭터 정렬','Character sorting'),t('정렬 메뉴에서 방식을 바꾸거나 랜덤을 다시 골라 보세요.','Change the sort order or select Random again to reshuffle.'))+
 notes([t('검색과 태그','Search and tags'),t('선택한 태그를 모두 가진 캐릭터만 표시합니다. 같은 세션에서 채팅을 나와 메인으로 돌아오면 검색어, 태그와 페이지를 유지합니다.','Only characters with every selected tag appear. Search, tags and page survive a return from chat in the same session.')],[t('대화량과 랜덤','Chat size and random'),t('대화량은 실리태번 캐릭터 목록에 있는 chat size이며 채팅방 개수가 아닙니다. 랜덤 순서는 페이지 이동과 필터 변경에도 유지됩니다.','Chat size uses SillyTavern’s character metadata, not room counts. Random order survives paging and filtering.')]))+
 sec(t('3. 초상화를 누르면 채팅 서랍이 열립니다','3. Open the chat drawer'),
 ex('drawer',t('채팅 서랍','Chat drawer'),t('리무스의 채팅 서랍을 열어 두었어요. 제목 검색, 정렬, 페이지 이동, 채팅 제목과 새 대화 시작을 눌러 보세요.','Remus’s drawer is open. Try title search, sorting, pagination, a chat title and New chat.'))+
 notes([t('마지막 채팅','Last chat'),t('시계 아이콘과 옅은 테마색 배경으로 표시됩니다. 이어하기는 확인된 마지막 대화로 이동합니다. 마지막 채팅이 없다면 목록을 보여 줍니다.','A clock and tinted background indicate the last chat. Continue opens the verified last chat, or shows the list if none exists.')],[t('채팅 목록','Chat list'),t('선택한 캐릭터의 제목만 검색하며 본문은 읽지 않습니다. 고정한 채팅은 맨 위에 표시됩니다.','Search only titles for the chosen character. Chat contents are not read; pinned chats appear first.')])+
 ex('chat-actions',t('채팅방 고정, 이름 변경 및 삭제','Pin, rename and delete chats'),t('PC에서는 제목을 우클릭하거나 연필·휴지통을 누르세요. 모바일에서는 길게 누르거나 ⋯를 누릅니다.','Right-click a title or use its edit/delete controls on PC. On mobile, long-press or use ⋯.')))+
 sec(t('4. 메모를 남기고 자주 쓰는 캐릭터를 고정합니다','4. Leave notes and pin characters'),
 ex('memo',t('메모','Notes'),t('리무스 카드의 메모를 눌러 내용을 수정하고 저장해 보세요.','Edit and save the note on Remus’s card.'))+
 ex('pin',t('고정','Pin characters'),t('초상화를 우클릭하거나 길게 눌러 고정하세요. 검색 결과 안에서도 고정한 캐릭터가 먼저 표시됩니다.','Right-click or long-press a portrait. Pinned characters appear first within the filtered results.'))+
 notes([t('메모와 정보 영역','Notes and card information'),t('메모는 최대 100자이며 줄바꿈을 저장합니다. 기본·초상화형은 최대 두 줄, 미니멀·목록은 한 줄 표시합니다. 정보 영역과 태그 색은 실리태번 테마를 따릅니다.','Notes preserve line breaks, up to 100 characters. Basic and Portrait show up to two lines; Minimal and List show one. Card and tag colors follow the SillyTavern theme.')]))+
 sec(t('5. 확장 관리에서 화면을 조절합니다','5. Adjust the display in extension settings'),
 ex('settings',t('공통 설정과 PC / 모바일','Common, PC and mobile settings'),t('Folio 활성화를 끄거나 켜 보세요. PC와 모바일을 펼치면 전체 기기별 설정을 사용할 수 있습니다. 세팅 데이터 정리는 이 공통 설정에서만 합니다.','Toggle Folio or expand PC and Mobile for full device settings. Clear saved data is in these common settings.'))+
 '<span id="folio-cleanup"></span>'+
 notes([t('🧹 정리하는 것','🧹 Cleared'),t('세팅 데이터 정리는 기기·스타일별 배치와 보기, 화질, 글씨, 모서리, 정렬, 고정 목록과 메모를 기본 상태로 되돌립니다.','Clear saved data resets device/style layout and view, quality, font, corners, sorting, pins and notes.')],[t('📁 그대로 남는 것','📁 Kept'),t('캐릭터, 채팅, 태그와 초상화 등 실리태번 원본 데이터는 지우지 않습니다. 확장을 삭제하거나 재설치해도 Folio 설정은 남을 수 있습니다.','SillyTavern characters, chats, tags and portraits are not deleted. Folio settings may remain after uninstall or reinstall.')])+
 ex('appearance',t('카드 스타일과 초상화','Card style and portraits'),t('기본, 미니멀, 초상화형을 바꿔 보고 화질, 비율, 가로 개수, 세로 줄 수를 조절하세요.','Switch Basic, Minimal and Portrait; adjust quality, ratio, columns and rows.'))+
 notes([t('배치','Layout'),t('PC 2~7개, 모바일 1~5개까지 지정할 수 있습니다. 실제 확장의 추천 가로 개수는 기본 4/2, 미니멀 5/3, 초상화 3/2입니다. 설명서 체험창은 모두 3열로 시작합니다. 한 페이지의 캐릭터 수는 가로 개수 × 세로 줄 수입니다.','PC supports 2–7 columns, mobile 1–5. Recommended extension values (PC/mobile): Basic 4/2, Minimal 5/3, Portrait 3/2. Guide previews start with three columns. Page capacity is columns × rows.')],[t('스타일별 기억','Per-style preferences'),t('기기와 스타일마다 가로 개수, 메모, 태그, 이어하기와 최근 대화 캐릭터 표시를 기억합니다. 최근 대화 캐릭터는 기본적으로 꺼져 있습니다.','Columns, notes, tags, Continue and recent-character visibility are remembered per device and style. Recent character is off by default.')])+
 ex('font',t('글씨와 모서리','Font size and corners'),t('글씨 크기를 조절하고 모서리를 바꿔 보세요. 채팅 서랍과 메뉴에도 적용됩니다.','Change font size and corners. The changes also apply to the chat drawer and menus.'))+
 notes([t('글씨와 비율','Font and ratio'),t('글씨 크기는 기기별 60~150%, 기본 100%입니다. 세로형은 기본·초상화 2:3, 미니멀 4:5이며 정사각형은 1:1입니다. 제목과 확장 설정 자체의 크기는 유지됩니다.','Font size is 60–150% per device, default 100%. Portrait ratio is 2:3 for Basic and Portrait, 4:5 for Minimal; square is 1:1. The title and extension settings retain their own size.')],[t('채팅과 언어','Chats and language'),t('페이지당 채팅 개수는 5/10/15/20개로 고릅니다. 그리드·목록은 기기별로 기억하며 화면 언어는 실리태번을 따릅니다.','Choose 5/10/15/20 chats per page. Grid/list is remembered per device and the UI follows SillyTavern’s language.')])+
 ex('debug',t('디버그 로그','Debug logs'),t('확장 설정 맨 아래의 디버그 로그 버튼에서 오류 기록을 복사할 수 있어요.','Use Debug logs at the bottom of extension settings to copy error records.')))+
 '<h2>'+t('메인을 들어엎는데 로딩 구동을 어떻게 가볍게 유지할 수 있음?','How does Folio keep the welcome screen lightweight?')+'</h2>'+
 notes([t('메인 화면','Welcome screen'),t('이미 불러온 캐릭터와 태그 정보로 현재 페이지 카드만 만듭니다. 초상화는 화면 가까이에서 지연 로딩합니다. 채팅 목록 API나 JSONL은 읽지 않습니다.','Build only the current page from loaded characters and tags. Portraits load lazily; no chat list API or JSONL is read.')],[t('캐릭터를 눌렀을 때','Opening a character'),t('서랍과 이어하기는 해당 캐릭터의 경량 파일명 목록을 한 번 조회합니다. 다시 열거나 이름 변경·삭제 후 목록을 갱신하며 검색·정렬·페이지 이동에는 추가 요청이 없습니다.','Drawer and Continue request the character’s lightweight file list once. Reopen or rename/delete refreshes it; search, sorting and paging need no extra request.')],[t('저장하는 것','Saved'),t('메모, 고정, 정렬, 기기별 설정을 저장합니다. 검색어, 선택한 태그, 페이지, 파일명 목록, 이미지 사본, 채팅 JSONL은 저장하지 않습니다.','Saves notes, pins, sorting and device preferences, not queries, tags, page, file lists, image copies or JSONL.')])+
 '<h2>'+t('깔기 전에 읽어!','Read before installing!')+'</h2>'+
 notes([t('이미지 로딩','Image loading'),t('첫 구동은 이미지 캐시가 없으므로 느릴 수 있습니다. 기본은 고화질 원본입니다. 기기가 버거우면 저화질 썸네일이나 가로·세로 개수를 줄여 보세요.','First load may be slower without browser image cache. High-quality originals are the default; use thumbnails or fewer cards if rendering is heavy.')],[t('다른 메인 확장과 CSS','Other home extensions and CSS'),t('메인을 크게 바꾸는 확장이나 커스텀 CSS와 충돌할 수 있습니다. 비활성화 후 다시 열어 비교해 보세요.','Other welcome-screen extensions or custom CSS may conflict. Disable Folio and reopen to compare.')])+
 '<h2>'+t('앞으로도 구현되지 않을 기능','Features not planned')+'</h2>'+
 notes([t('채팅방 개수순 캐릭터 정렬 / 진짜 최근 채팅순 정렬','Sort characters by room count / sort rooms by actual recent activity'),t('모든 캐릭터의 채팅 목록이나 수정 시각을 읽어야 하므로 제외했습니다. 캐릭터 대화량 정렬과 채팅 제목 정렬은 가능합니다.','These require fetching room lists or modification times. Character chat-size and room-title sorting remain available.')],[t('캐릭터 정보·그리팅 먼저 열기 / 전체 채팅 일괄 검색','Character information before chats / global chat search'),t('캐릭터 탭을 사용하세요. Folio는 선택 캐릭터의 제목 검색을 지원합니다. 채팅 중심의 다른 메인 확장은 함께 사용하면 충돌할 수 있습니다.','Use the character tab for information. Folio searches titles within the selected character. Other chat-first welcome extensions may conflict.')])+
 '<h2>'+t('예상 Q&A','Anticipated Q&A')+'</h2>'+
 '<details class="fg-faq"><summary>'+t('Folio를 깔고 느려졌어요. 어떡하죠?','Folio feels slow. What should I do?')+'</summary><p>'+t('Folio를 비활성화하고 실리태번을 다시 열어 비교합니다. 이미지 렌더링 부담이 크다면 저화질 썸네일과 적은 카드 개수를 사용하세요. 캐릭터가 수천 개라면 검색 자체가 느릴 수도 있습니다.','Disable Folio and reopen to compare. Use thumbnails and fewer cards if rendering is heavy. Searching thousands of characters can also be slow.')+'</p></details>'+
 '<details class="fg-faq"><summary>'+t('특정 테마에서 깨져요. CSS로 바꿔도 되나요?','A theme looks broken. Can I customize the CSS?')+'</summary><p>'+t('기본 테마를 상속하며 커스텀 CSS는 자유롭게 바꿔도 됩니다. 다른 메인 화면 확장과 모든 CSS 조합까지 보장하지는 않습니다.','Folio inherits the base theme. Customize CSS freely, but not every combination of welcome-screen extensions and CSS is guaranteed.')+'</p></details>'+
 '<details class="fg-faq"><summary>'+t('최근 채팅 없이 Folio만 보이게 하고 싶어요.','How do I hide Recent Chats and keep only Folio?')+'</summary><p>'+t('Recent Chats 설정을 먼저 저장한 뒤 아래 CSS를 사용하세요.','Save Recent Chats settings first, then use this CSS.')+'</p><pre><code>#chat &gt; .welcomePanel {\n  display: none !important;\n}</code></pre></details>'+
 '<p>Copyright © 2026 AmbasaS2<br>Licensed under the GNU Affero General Public License v3.0.</p>';
 anchor.nextAll().remove();anchor.replaceWith(pre+body);
 $('figure').has('img').remove();$('img').each((_,n)=>{const q=$(n),a=q.closest('a.image-link');if(a.length)a.remove();else q.remove()});
 $('.demo-reference,.settings-fold,[data-demo="folio-layout"]').remove();
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('a,code,button,input').length)q.remove()});
}
