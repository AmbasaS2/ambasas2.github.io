// Konggomul Talk documentation: shared interactive workspace, different starting states.
// Source: source/konggomul-talk.ko.md, .readme.md and the public extension's index.js.
// The archived guides and upstream extension are not changed.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function kongGuide($,l){
 const ko=l==='ko',t=(a,b)=>ko?a:b;
 // Preserve the installation, audience and quick-start sections in their existing form.
 const quick=$('h2,h3').filter((_,n)=>/간단 사용 설명|Quick start/i.test($(n).text())).first();
 const manual=$('h2,h3').filter((_,n)=>/사용 설명서|User guide|User manual/i.test($(n).text())).first();
 if(!quick.length||!manual.length)throw Error('Konggomul guide boundaries missing: '+l);
 // Remove only the promotional paragraph between the audience and quick-start.
 $('aside.callout,p').each((_,n)=>{
   const q=$(n),s=q.text().trim();
   if(/^(?:지금 대화 중인 캐릭터를 별도의 채팅방으로 데려오자|Bring (?:the|your) (?:current|RP)|Bring the character you are)/i.test(s)&&s.length<900)q.remove();
   else if(/^(?:캐릭터별로 여러 채팅방을 만들고|You can create (?:multiple|several) (?:chat )?rooms|Create multiple rooms per character|Konggomul Talk conversations are saved separately)/i.test(s)&&s.length<500)q.remove();
 });
 // More robust English boundary: preserve audience list, remove adjacent marketing prose only.
 if(!ko){
   let h=$('h2,h3').filter((_,n)=>/Who.*(?:use|for|help)|Who is this/i.test($(n).text())).first();
   if(h.length&&h.parent()[0]===quick.parent()[0]){
     let n=h.next(),seenList=false;
     while(n.length&&n[0]!==quick[0]){let next=n.next();if(n.is('ul,ol'))seenList=true;else if(seenList&&n.is('p,blockquote,aside'))n.remove();n=next;}
   }
 }
 const sample=(id,title,hint,extra='')=>'<section class="kg-example" id="kong-'+id+'">'+(title?'<header class="kg-example-head"><strong>'+esc(title)+'</strong></header>':'')+''+(hint?'<p class="kg-instruction">'+hint+'</p>':'')+'<div data-kong-preview="'+id+'"'+(id==='quick'?' data-showcase="kong"':'')+'></div>'+extra+'</section>';
 const p=s=>'<p>'+s+'</p>';
 const facts=items=>'<aside class="kg-notes">'+items.map(x=>'<p>'+x+'</p>').join('')+'</aside>';
 const notes=items=>'<aside class="kg-notes kg-key-notes">'+items.map(([a,b])=>'<div><strong>'+a+'</strong><p>'+b+'</p></div>').join('')+'</aside>';
 const section=(title,content)=>'<section class="guide-section kg-guide-section"><h3>'+title+'</h3>'+content+'</section>';
 const sub=(title,body)=>'<h4>'+title+'</h4>'+body;
 // Top preview remains in the quick-start location, but uses the same Remus sample engine.
 const quickDemo=$('[data-showcase="kong"]').closest('.guide-showcase');
 if(quickDemo.length)quickDemo.replaceWith(sample('quick',t('콩고물 톡 열어보기','Open Konggomul Talk'),t('저장된 방을 열거나 새로운 대화에서 역할을 선택합니다.','Open a saved room or choose a role in New conversation.')));
 else quick.after(sample('quick',t('콩고물 톡 열어보기','Open Konggomul Talk'),''));
 // Replace the manual below the heading, not the quick-start above it.
 // Both language sources have this heading at the root level; find the containing root node.
 let anchor=manual;
 while(anchor.parent().length&&anchor.parent()[0].type!=='root')anchor=anchor.parent();
 // The original manual heading can share a container with the first section; retain only a fresh heading.
 const body=
 section(t('1. 콩고물 톡 열기','1. Opening Konggomul Talk'),
   sample('opening','',t('확장 메뉴에서 콩고물 톡을 누르면 패널이 열립니다.','Choose Konggomul Talk from the extensions menu to open the panel.'))+
   facts([t('새로고침하면 마지막 방이 아닌 홈에서 시작합니다.','After refreshing, the panel opens at Home rather than the last room.'),t('방 이름과 참여 캐릭터 이름으로 검색합니다. 고정한 방은 가장 위에 표시됩니다.','Search by room or participant name. Pinned rooms appear first.')])+
   sub(t('플로팅과 도킹','Floating and docked layouts'),
     sample('dock','',t('확장 설정 → 콩고물 톡에서 모드와 도킹 위치를 선택합니다.','Under Extensions settings → Konggomul Talk, choose a mode and dock position.'))+
     notes([[t('플로팅','Floating'),t('상단바를 잡아 창을 옮기고 오른쪽 아래 모서리를 잡아 크기를 조절합니다.','Drag the header to move the window and its bottom-right corner to resize.')],[t('도킹','Docked'),t('실리태번 입력창 위나 아래에 고정합니다. 상단바의 빈 부분을 위로 끌면 펼쳐지고, 아래로 끌면 상단바만 남습니다.','Dock above or below the SillyTavern composer. Drag the empty header upward to expand it or down to leave just the header.')],[t('도킹 위치 기억','Remembered position'),t('플로팅으로 바꿔도 마지막 도킹 위치를 기억합니다. 실리태번의 채팅 높이를 따르며 키보드에 가려질 때만 일시적으로 제한합니다.','The last dock position survives a switch to floating. Docking respects the existing chat height and temporarily constrains it only when obstructed by the keyboard.')]]))+
   sub(t('상단바 버튼들','Header buttons'),
     sample('toolbar','',t('상단바와 방 제목 옆 버튼을 누르면 각각의 동작을 확인할 수 있습니다.\n확장 설정을 펼친 뒤 모드 선택 오른쪽의 물음표를 누르세요. 대화방 설정에서도 제목 옆 물음표로 사용 안내를 열 수 있습니다.','Press a header or room button to see what it does.\nExpand extension settings and select the question mark beside Display mode. In room settings, select the question mark beside the heading.'))+
     notes([[t('⌂ 홈','⌂ Home'),t('저장된 대화방 목록으로 돌아갑니다.','Return to saved conversations.')],[t('− 최소화','− Minimize'),t('작은 테마 아이콘으로 접습니다. 아이콘을 누르면 이전 방으로 돌아갑니다.','Collapse to the theme icon. Click it to restore the previous room.')],[t('⚙ 설정','⚙ Settings'),t('공통 설정과 모드별 고급 설정을 엽니다.','Open common and mode-specific advanced settings.')],[t('× 닫기','× Close'),t('패널과 최소화 아이콘을 모두 숨깁니다. 확장 메뉴에서 다시 엽니다.','Hide both the panel and its minimized icon. Reopen from Extensions.')],[t('⋯ 방 메뉴','⋯ Room menu'),t('플로팅에서는 새 방, 고정, 삭제 버튼을 펼칩니다. 방 제목을 누르면 목록을 엽니다.','In floating mode, expand New, Pin and Delete. Click the title for the room list.')],[t('☰ 도킹 메뉴','☰ Dock menu'),t('대화 중에는 방 목록, 홈에서는 검색창을 열고 닫습니다. ＋로 새 방을 만듭니다.','In a chat, open the room list; at Home, toggle search. Use ＋ for a new room.')]]))
 )+
 section(t('2. 방 만들고 역할 고르기','2. Create rooms and choose roles'),
   sample('roles',t('역할(모드) 한눈에 보기','Choose a conversation role'),t('원하는 모드를 고르면 리무스와의 대화가 시작됩니다. 게스트톡과 그룹톡은 캐릭터를 선택합니다.','Choose a role to start chatting with Remus. Guest Talk and Group Talk let you select characters.'))+
   facts([t('일반 콩톡방은 현재 RP 캐릭터별로, 게스트톡과 그룹톡은 각각 별도로 관리합니다. 방마다 역할과 이전 대화가 구분됩니다.','Ordinary rooms belong to the current RP character; guest and group rooms are stored separately. Each room retains its role and history.'),t('RP 어시는 요청했을 때 OOC를 작성합니다. 평행우주 AU는 원래 성격을 유지하고, 🙃 모드는 반대 성격으로 대화합니다.','RP Assistant writes OOC when asked. Parallel AU retains the original personality; 🙃 deliberately reverses it.')])+
   sub(t('대화방 이름 변경 및 관리','Rename and manage rooms'),
     sample('rooms','',t('방 이름을 우클릭하거나 길게 누릅니다. 이름 변경, 고정, 모드 변경, 삭제를 직접 체험합니다.','Right-click or long-press a room name. Try renaming, pinning, changing its role and deleting it.'))+
     facts([t('게스트톡과 그룹톡은 모드를 일반 콩톡으로 변경할 수 없습니다.','Guest and group rooms cannot be converted into ordinary Kongtalk modes.'),t('일반 콩톡방을 모두 삭제하면 빈 기본 방이 화면에만 나타납니다. 대화 전에는 별도 파일에 저장하지 않습니다.','Deleting all ordinary rooms leaves an empty default room on screen only, not a saved file until chatting.')]))
 )+
 section(t('2-1. 🛎️ 게스트톡','2-1. 🛎️ Guest Talk'),
   sample('guest',t('시리우스 초대하기','Invite Sirius'),t('최근 게스트에서 시리우스를 선택하거나 검색합니다. 모든 캐릭터 보기를 눌러 전체 목록도 확인할 수 있습니다.','Select Sirius from recent guests or search. Show all characters opens the full list.'))+
   facts([t('현재 RP 캐릭터가 아닌 게스트가 자신의 성격과 말투로 답합니다. 전해 들은 사건을 직접 겪었다고 말하거나 없는 인연을 만들지 않도록 구성했습니다.','The guest speaks in their own voice, not as the main RP character. The mode avoids treating second-hand events as personal experiences or inventing relationships.'),t('게스트와 모드는 방마다 고정됩니다. 다른 게스트는 새 방으로 초대합니다. 말투 메모는 게스트별로 유지됩니다.','The guest and role are fixed per room. Invite another guest in a new room. Voice notes stay with the guest.'),t('RP만 바꾸면 기존 방을 이어 쓸 수 있습니다. 페르소나가 바뀌면 새 방 또는 기존 방 계속 중 선택하며 이전 기록은 보존합니다.','Changing only the RP allows reuse of the room. When the persona changes, choose a new room or continue the existing one; past history remains.')])
 )+
 section(t('2-2. 👥 그룹톡','2-2. 👥 Group Talk'),
   sample('group',t('마루더즈(?) 단톡방 만들기','Create the Marauders (?) group'),t('방 이름을 정하고 캐릭터를 두 명 이상 선택합니다.','Name the room and select at least two characters.'))+
   sample('group-chat',t('그룹톡에서 대화하기','Chat with the group'),t('메시지를 보내거나 빈 입력창으로 전송합니다. 답변이 차례대로 나타나는 동안 모두 표시를 눌러 보십시오.','Send a message or submit an empty composer. Try Show all while replies are appearing.'))+
   facts([t('참여자 전체의 발언을 한 번의 API 요청으로 생성합니다. 기본 목표는 총 1,000토큰이며 모든 인물이 매번 답하는 것은 아닙니다.','All contributions are generated in one API request. The default target is 1,000 tokens total; not every character must speak each time.'),t('표시 중 빈 입력창 전송은 표시를 중지합니다. 새 메시지는 남은 발언을 취소하고 새 요청을 시작합니다. 개별 발언 수정은 가능하지만 그룹톡은 재생성을 지원하지 않습니다.','Empty Send stops the remaining display. A new message cancels the remaining contributions and starts a new request. Individual messages can be edited, but group regeneration is unavailable.')])+
   sub(t('참여자와 RP 연결','Participants and RP linking'),
     sample('group-manage','',t('⚙에서 참여자를 추가하거나 제외하고 RP를 연결·해제합니다.','Use Settings to add or remove participants and link or unlink the RP.'))+
     facts([t('참여자, 연결된 RP, 저장된 참고 맥락과 기록은 방마다 유지됩니다. RP나 페르소나가 바뀌면 이전 맥락 유지, 현재 RP 사용, RP 참고 해제 중 선택할 수 있습니다.','Participants, linked RP, stored context and history belong to each room. After an RP or persona change, choose saved context, the current RP, or no RP reference.'),t('열려 있지 않은 이전 RP는 마지막 저장된 참고 내용을 사용합니다. 그룹 고급 설정은 모든 그룹방에 공통이지만 다른 방의 기억은 섞이지 않습니다.','An earlier, unopened RP uses its saved context. Group advanced settings are shared, but histories from different rooms are not mixed.')]))
 )+
 section(t('3. 대화하기','3. Chatting'),
   sample('chat',t('리무스와 대화하기','Chat with Remus'),t('메시지를 보내거나 입력창을 비운 채 전송합니다. 메시지 메뉴는 우클릭하거나 길게 누르면 열립니다. OOC:를 붙여 장면 밖 설명을 요청할 수도 있습니다.','Send a message or an empty message, and right-click or long-press a message. Try a question starting with OOC:.'))+
   facts([t('Enter 전송은 기본 ON입니다. Shift+Enter는 줄바꿈이며, 공통 설정에서 해제하면 전송 버튼만 메시지를 보냅니다.','Send with Enter is on by default; Shift+Enter adds a line. Turn it off in Common settings to send only with the button.'),t('답변 생성 중 전송 버튼을 다시 누르면 생성이 중지됩니다. 빈 입력으로 보내면 직전 대화를 이어갑니다.','Press Send again during generation to stop. Empty input continues the previous conversation.')])+
   sub(t('메시지 수정과 스와이프','Editing and swipes'),
     sample('message','',t('마지막 리무스 답변의 메뉴가 열린 상태입니다. 복사, 답장, 수정, 다시 생성, 삭제를 시험해 보십시오.','The latest Remus reply menu is already open. Try Copy, Reply, Edit, Regenerate or Delete.'))+
     facts([t('개인톡 AI 답변을 수정하거나 재생성하면 기존 답변을 보존하고 새 스와이프를 추가합니다. 화살표로 선택한 버전이 이후 기록에 사용됩니다.','Editing or regenerating a personal AI reply preserves the original and adds a swipe. The selected variant is used in subsequent history.'),t('유저 메시지와 그룹톡 개별 발언은 직접 수정합니다. 시작·오류 메시지와 생성 중인 답변은 수정할 수 없습니다.','User messages and individual group contributions are edited directly. Opening and error messages, and messages during generation, cannot be edited.')]))
 )+
 section(t('4. 콩톡이 참고할 맥락 조절','4. Adjust referenced context'),
   sample('context',t('일반 대화 고급 설정','Personal Talk advanced settings'),t('최근 RP 메시지 수와 기억 범위, 프리셋·로어북·확장 메모리 포함 여부를 바꿉니다.','Adjust recent RP messages, room memory, and preset, lorebook and extension memory inclusion.'))+
   facts([t('<strong>항상 참고:</strong> 대화 상대의 캐릭터 카드, 유저·페르소나, 현재 방의 이전 대화, 말투 고정 메모.','<strong>Always included:</strong> partner character cards, user/persona, previous messages in the current room, and voice notes.'),t('<strong>최근 RP:</strong> 메인 RP에서 상황을 읽는 범위. <strong>콩톡 기억 범위:</strong> 현재 방의 이전 메시지 수.','<strong>Recent RP:</strong> main RP context window. <strong>Room memory:</strong> number of earlier messages from the current Kongtalk room.')])+
   sample('context-group',t('그룹톡 고급 설정','Group Talk advanced settings'),t('그룹톡 전체 목표 토큰과 기억 범위, 참고할 데이터를 별도로 설정합니다.','Set the shared token target, memory range and reference sources for Group Talk.'))+
   facts([t('그룹 목표 토큰은 100~8,000(기본 1,000), 기억 범위는 20~320개(기본 80개)입니다. 프리셋·최근 RP·로어북·확장 데이터 참고는 기본 OFF입니다.','Group target: 100–8,000 tokens (default 1,000); memory: 20–320 messages (default 80). Preset, recent RP, lorebooks and extension data start off.')])
 )+
 section(t('5. 그 외 기능','5. Other features'),
   sub(t('캐릭터와 답변','Characters and replies'),
     sample('reply-settings','',t('리무스의 말투 고정 메모, 답변 문장 수, 출력 언어와 연결 프로필을 변경합니다.','Change Remus’s voice note, reply length, output language and connection profile.'))+
     facts([t('말투 메모에는 모든 모드에서 지킬 말투, 금지 표현과 답변 성향을 적습니다. 일반 답변 문장 수는 자동, 1~3, 2~5, 6~10, 11~18 중 선택합니다.','Voice notes specify speech habits, prohibited phrases and reply preferences. Personal reply length offers Auto, 1–3, 2–5, 6–10 or 11–18 sentences.'),t('연결 프로필은 확장 설정에서 선택합니다. 비워두면 현재 메인 연결을 사용하며, 선택한 프로필이 삭제되면 자동 전환하지 않고 오류를 표시합니다.','Choose a connection profile in extension settings. Blank uses the main connection; a missing selected profile produces an error instead of switching automatically.')]))+
   sub(t('🎨 화면','🎨 Appearance'),
     sample('appearance','',t('테마, 닉네임, 글자 크기와 프로필 이미지 크기를 바꾸고 채팅으로 돌아가 확인합니다.','Change the theme, nickname, font size and avatar size, then return to chat.'))+
     facts([t('콩고물, 초코딸기, 메론소다, 심플 맥북, 커스텀의 다섯 테마를 제공합니다. 커스텀은 실리태번 테마 색을 따릅니다.','Five themes: Konggomul, Choco Strawberry, Melon Soda, Simple MacBook and Custom. Custom follows SillyTavern colors.'),t('닉네임은 최대 4글자, 프로필 크기는 18~48px(기본 26px)입니다. 스크롤바 꾸미기는 일부 모바일에서 적용되지 않을 수 있습니다.','Nicknames have up to four characters; avatars range from 18 to 48px (default 26). Styled scrollbars may not apply on mobile.')]))
 )+
 section(t('6. 저장 및 백업','6. Storage and backup'),
   p(t('대화는 서버의 별도 JSON 파일에 저장합니다. 일반 콩톡은 캐릭터별, 게스트톡·그룹톡은 각각 공용 파일이며 설정과 말투 메모는 확장 설정에 남습니다. 같은 서버와 계정으로 접속하면 기기 간 기록을 공유합니다.','Conversations are stored in separate server JSON files: one per character for ordinary rooms, shared files for guest and group rooms. Settings and voice notes remain in extension settings. The same server and account share history across devices.'))+
   sample('backup',t('고급 설정의 데이터 관리','Data management in advanced settings'),t('대상을 선택하고 내보내기, 가져오기, 초기화 또는 요청 맥락 확인 버튼을 누릅니다. 버튼마다 어떤 데이터에 영향을 주는지 표시합니다.','Choose a scope and try Export, Import, Reset or Request context preview. Each button explains its effect.'))+
   facts([t('가져오기는 선택 범위의 기존 데이터를 바꿀 수 있습니다. 실제 사용 전에는 내보내기로 백업합니다.','Import can replace data in the selected scope. Export a backup before importing.'),t('일반 콩톡은 메인 RP 채팅이 바뀌어도 같은 캐릭터의 방을 열 수 있습니다. 게스트톡과 그룹톡은 현재 RP 캐릭터가 바뀌어도 저장된 방을 사용할 수 있습니다.','Ordinary rooms remain accessible for the same character after changing chats. Guest and group rooms remain accessible across main RP changes.')])+
   sample('cleanup',t('확장 설정의 대화 데이터 정리','Conversation data cleanup in extension settings'),t('전체 초기화 또는 캐릭터별 초기화를 선택합니다. 확인 전 영향을 받는 범위와 주의사항을 볼 수 있습니다.','Choose all conversations or one character. Review the affected scope and warnings before confirming.'))+
   facts([t('대화 데이터 정리는 해당 서버 JSON을 삭제하며 새로운 초기화 백업을 만들지 않습니다. 메인 RP 채팅, 말투 메모, 테마, 연결 설정은 유지됩니다.','Cleanup deletes the affected server JSON files without creating a new reset backup. Main RP, voice notes, themes and connection settings stay intact.'),t('이전 버전 마이그레이션의 복구 백업은 보존합니다. 검증 실패 시 원본을 유지하고, 백업과 새 파일 검증 후에만 settings.json의 중복 기록을 정리합니다. 다른 기기에서는 정리 전에 닫거나 새로고침합니다.','Migration recovery backups are kept. Failed verification preserves the original; duplicate settings.json data is cleaned only after both backups and new files are verified. Close or refresh other devices before cleanup.'),t('🐞 오류가 생기면 확장 설정 맨 아래의 <strong>디버그 로그</strong> 버튼에서 로그를 복사해 제보합니다.','🐞 If an error occurs, open <strong>Debug logs</strong> at the bottom of extension settings, copy the log and report it.')])
 )+
 '<p>Copyright © 2026 AmbasaS2<br>Licensed under the GNU Affero General Public License v3.0.</p>';
 // Replace entire old manual range with the new semantic guide.
 anchor.nextAll().remove();
 anchor.replaceWith('<h2>'+t('📖 사용 설명서','📖 User guide')+'</h2>'+body);
 // No guide screenshots remain: all their instructional content is now represented by controls or concise notes.
 $('figure').has('img').remove();$('img').each((_,n)=>{const q=$(n),a=q.closest('a.image-link');if(a.length)a.remove();else q.remove();});
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('a,code,button,input').length)q.remove()});
}
