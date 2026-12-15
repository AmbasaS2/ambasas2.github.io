// Bilingual documentation, with the upstream reader embedded in isolated frames.
export function loreManagerGuide($,l){
 const t=(a,b)=>l==='ko'?a:b;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const head=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const manual=head(/^(?:📖\s*)?(?:사용 설명서|How to use)$/i),related=head(/함께 쓰면 좋은 확장|Works well with/i);
 if(!manual.length||!related.length)throw Error('Lore Manager guide boundaries missing: '+l);
 function top(q){while(q.parent().length&&q.parent()[0].type!=='root')q=q.parent();return q}
 const first=top(manual),last=top(related);
 if(first[0]===last[0])throw Error('Lore Manager guide boundaries overlap');
 const icons={quick:'🦦',settings:'⚙️',shelf:'📚',search:'🔍','book-search':'🔎',tags:'🏷️',card:'🗂️',timeline:'📕',world:'🌍',people:'👥',contents:'📑',continuous:'📖',page:'📄',reader:'📝',theme:'🎨',mac:'🍎',blackberry:'🌙',ebook:'📖',antique:'🕰️',window:'↔️',translation:'🌐','ai-edit':'✍️',bulk:'📚',integrated:'⚙️','bulk-edit':'☑️',tokens:'📊',backup:'💾',restore:'↩️',export:'📦',reset:'🐞'};
 const frame=(id,k,en,hk,he,anchor='')=>{
  const wide=['quick','window','settings','translation','bulk','integrated','bulk-edit','tokens','backup','restore','export','reset'].includes(id);
  const title=t(k,en).replace(/^(?:🗂️|📕|🌍|👥|🍎|🌙|📖|🕰️)\s*/u,'');
  const height=id==='quick'?290:wide&&id!=='window'?540:640;
  return '<section class="lm-guide-example" id="'+(anchor||'lm-'+id)+'"><h4 class="suite-feature-heading"><span aria-hidden="true">'+icons[id]+'</span><span>'+esc(title)+'</span></h4><p class="suite-guide-hint">'+esc(t(hk,he)).replace(/\n/g,'<br>')+'</p><iframe title="'+esc(title)+'" data-lm-preview="'+id+'" src="../assets/lore-manager-native/preview.html?v=reader153&amp;lang='+l+'&amp;panel='+id+'" loading="lazy" class="lm-guide-frame '+(wide?'lm-wide':'lm-reader-frame')+(id==='blackberry'?' lm-narrow':'')+'" style="height:'+height+'px" referrerpolicy="no-referrer"></iframe></section>';
 };
 const paragraphs=s=>(Array.isArray(s)?s:String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u)).map(x=>'<p>'+esc(x)+'</p>').join('');
 const notes=(...items)=>'<aside class="callout suite-guide-notes">'+items.map(([a,b,c,d])=>'<div class="suite-note-group"><strong>'+esc(t(a,b))+'</strong>'+paragraphs(t(c,d))+'</div>').join('')+'</aside>';
 const options=(a,b,rows)=>'<aside class="callout suite-guide-notes"><div class="suite-note-group"><strong>'+esc(t(a,b))+'</strong>'+rows.map(([k,en,x,y])=>'<div class="suite-option"><strong>'+esc(t(k,en))+'</strong><div>'+paragraphs(t(x,y))+'</div></div>').join('')+'</div></aside>';
 const sec=(a,b,body)=>'<section class="guide-section suite-guide-section"><h3>'+esc(t(a,b))+'</h3>'+body+'</section>';
 $('[data-demo="library"],[data-settings^="library-"],[data-complete^="library-"]').each((_,el)=>{const q=$(el),w=q.closest('.guide-showcase,.settings-fold,.guide-demo');(w.length?w:q).remove()});
 $('p,aside.callout').each((_,el)=>{const q=$(el);if(/^(?:아래 체험창은 모두 예시 데이터|All interactive previews use sample data)/i.test(q.text().trim()))q.remove()});
 first.before(frame('quick','로어북 서재 열어보기','Open the lorebook library','입력창 왼쪽 주사위 버튼에서 로어북 매니저를 열어 보세요. 서재가 열리면 톱니바퀴에서 마음에 드는 테마를 선택할 수 있어요.','Open Lorebook Manager from the dice button beside the chat input. Once the library opens, use the gear settings to choose your favorite theme.'));
 let cursor=first.next();while(cursor.length&&cursor[0]!==last[0]){const next=cursor.next();cursor.remove();cursor=next}
 first.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+
 sec('① 🎨 취향에 맞는 서재 테마 고르기','① 🎨 Choose your library theme',
 frame('theme','테마 설정','Theme settings','톱니바퀴에서 테마와 글씨 크기를 조절하고 책을 열어 보세요.','Adjust the theme and text size in the gear settings, then open a book.','preview-library-theme')+
 notes(['🎨 테마와 읽기 방식은 별개예요','🎨 Theme and reading format are separate','서재의 톱니바퀴를 눌러 네 가지 테마 중 마음에 드는 것을 고르세요. 어떤 테마에서도 카드파일, 메모리, 백과사전, 인물록을 모두 사용할 수 있어요.','Open the gear settings and choose one of the four themes. Card file, Memory, Encyclopedia and People are available in every theme.'])+
 frame('mac','🍎 맥북','🍎 MacBook','Finder 폴더를 열어 보세요.','Open a Finder folder.')+
 frame('blackberry','🌙 블랙베리','🌙 BlackBerry','앱을 눌러 책을 열고 스크롤해 보세요.','Open an app to read a book and scroll.')+
 frame('ebook','📖 E북 서재','📖 E-book Library','표지를 우클릭하거나 길게 눌러 표지를 바꿀 수 있어요.','Right-click or long-press a cover to change it.')+
 frame('antique','🕰️ 클래식 아카이브','🕰️ Classic Archive','책등을 눌러 고전 서재에서 읽어 보세요.','Select a book spine in the classic archive.')+
 frame('window','내 화면에 맞게','Make it fit your screen','제목줄을 끌어 이동하고 오른쪽 아래 모서리로 크기를 바꾸세요. 블랙베리는 상단 베젤도 잡을 수 있어요. −로 접고 작은 아이콘을 끌거나 눌러 복원합니다.','Drag the title bar to move the window or the bottom-right corner to resize it. On BlackBerry, you can also drag the top bezel. Minimize with −, drag the launcher, or click it to restore.')+
 notes(['최소화와 닫기','Minimize and close','−는 작은 버튼으로 접고, ×는 완전히 종료합니다. 같은 탭을 새로고침하면 열려 있던 서재는 작은 버튼으로 복원됩니다.','− collapses to a launcher; × closes completely. Reloading the same tab restores an open library as a launcher.'],['PC와 모바일','PC and mobile','760px 기준으로 직접 변경한 위치와 크기를 각각 기억합니다. 화면이나 키보드 때문에 자동 조정된 위치는 저장하지 않습니다. 블랙베리는 최대 350px입니다.','Manually changed position and size are remembered separately at the 760px breakpoint. Automatic viewport or keyboard adjustments are not stored. BlackBerry is capped at 350px.']))+
 sec('② 📚 서재 열고 책 고르기','② 📚 Open the library and choose a book',
 frame('shelf','서가','Bookshelf','책을 열고 제목 옆 아이콘을 눌러 상시, 키워드, 벡터, 주입 안 함 중 하나를 선택하세요.\n실제 서재에서는 선택한 항목에 바로 저장됩니다.','Open a book and select the icon beside a title to choose Always on, Keywords, Vector or No injection.\nThe library saves the change to that entry immediately.','preview-library-shelf')+
 frame('search','서가에서 검색하기','Search across books','초콜릿, 시리우스, chocolate 등을 입력하고 Enter 또는 돋보기를 누르세요.','Type chocolate, Sirius or a Korean translation and press Enter or the magnifier.')+
 frame('book-search','책 안에서 검색하기','Search inside a book','Memory의 검색창에 편지나 letter를 입력하고 Enter 또는 돋보기를 누르세요.','Type letter in Memory and press Enter or the magnifier.')+
 frame('tags','태그와 즐겨찾기','Tags and favorites','책 제목 옆 태그를 눌러 분류를 지정하고 저장하세요.\n관리에서 공용 태그의 이름과 순서를 변경하거나 삭제할 수 있어요. 즐겨찾기는 제목 옆 별로 지정합니다.','Choose tags beside the book title and select Save.\nUse Manage to rename, reorder or delete shared tags. Select the star beside the title to mark a favorite.')+
 notes(['검색 범위','Search scope','서가 검색은 전체 책의 원문과 저장 번역을 최대 100개 항목까지 찾습니다. 책 안 검색은 현재 책만 대상으로 합니다. 입력만으로 검색하지 않습니다.','Shelf search matches originals and saved translations across all books, up to 100 entries. In-book search is limited to the current book. Typing alone does not search.'],['서가 필터','Shelf filters',['전체와 현재 캐릭터 중 범위를 선택하세요. 태그 선택은 기본적으로 태그 제한 없이 표시하며, 미분류나 원하는 태그를 고를 수 있습니다.','별을 누르면 즐겨찾기만 표시되고 다시 누르면 이전 범위로 돌아갑니다.'],['Choose All or Current character. Tag selection applies no tag filter by default; choose Untagged or a saved tag.','Select the star to show favorites only; select it again to return to the previous scope.']],['로어북 관리','Manage books',['책을 우클릭하거나 길게 누르면 이름 변경과 로어북 삭제 메뉴가 열립니다. E북 테마에서는 표지 설정도 선택할 수 있어요.','로어북을 삭제하면 연결된 번역 기록도 삭제됩니다. 공유 중인 이미지와 공용 태그는 유지됩니다.'],['Right-click or long-press a book to rename or delete it. The E-book theme also offers cover settings.','Deleting a book removes its linked translations. Shared images and tags remain.']],['이어 읽기','Resume reading','책과 항목, 긴 본문의 읽던 위치를 기억합니다. 연결된 책이 하나도 없으면 전체를 표시합니다.','Remembers the book, entry and reading position. All books are shown when none are linked.']))+
 sec('③ 📖 책마다 어울리는 읽기 방식 선택하기','③ 📖 Choose a reading format for each book',
 frame('card','🗂️ 카드파일','🗂️ Card file','Nexus의 관계나 설정 카드를 선택해 보세요.','Choose a relationship or rule card in Nexus.')+
 frame('timeline','📕 메모리 · 타임라인','📕 Memory: timeline','날짜와 제목을 훑어보고 전문 읽기와 전문 접기를 눌러 보세요.','Scan dates and titles, then expand and collapse the full record.')+
 frame('world','🌍 백과사전','🌍 Encyclopedia','호그와트의 장소를 목차에서 선택하고 목차를 접어 보세요.','Select a Hogwarts location and collapse the contents.')+
 frame('people','👥 인물록','👥 People','인물 이름을 눌러 프로필을 읽어 보세요.','Select a character to read their profile.')+
 options('📖 보기 방식은 책마다 바꿀 수 있어요','📖 Choose a format for each book',[
 ['카드파일','Card file','Nexus처럼 관계와 설정을 짧은 카드로 읽기 좋아요.','Useful for concise relationships and facts in Nexus.'],
 ['메모리','Memory','완료 사건을 타임라인, 연속 기록장, 페이지 넘김으로 읽습니다.','Read completed scenes as a timeline, continuous stream or pages.'],
 ['백과사전','Encyclopedia','장소와 세계관을 목차에서 찾아 읽습니다.','Navigate places and world settings through contents.'],
 ['인물록','People','인물별 프로필과 관계를 읽습니다.','Read character profiles and relationships.']])+
 frame('contents','목차와 정렬','Contents and sorting','표시 개수 5/10/20, Order와 제목 정렬, 페이지 이동을 사용해 보세요.','Try page sizes 5/10/20, Order/title sorting and page navigation.')+
 notes(['읽기 방식','Reading formats','모든 책에서 네 가지 보기 방식을 선택할 수 있습니다. 정렬과 읽기 방식은 실제 순서값이나 주입 순서를 바꾸지 않습니다. 목차와 카드의 짧은 발췌는 구조 태그와 매크로를 제외한 읽기용 표시입니다.','Any book can use all four formats. Display sorting and reading format do not change stored Order or injection order. Short contents and card excerpts omit structural tags and macros for reading.'])+
 frame('continuous','연속 기록장','Continuous','사건의 본문 전문을 이어 읽습니다.','Read the full records continuously.')+
 frame('page','페이지 넘김','Page turn','이전·다음 버튼으로 기록을 넘겨 보세요.','Turn records with Previous and Next.')+
 notes(['메모리 보기','Memory views','타임라인은 인식 가능한 날짜를 표시하지만 날짜순으로 자동 정렬하지 않습니다. 타임라인과 연속 기록장은 목차 표시 개수와 정렬을 사용합니다.','Timeline displays recognized dates without automatically sorting by date. Timeline and Continuous follow contents size and sorting.'])+
 frame('reader','원문과 번역문 읽기/수정하기','Read and edit originals and translations','원문과 번역을 전환하거나 제목을 눌러 수정해 보세요.\n더보기 메뉴에서 본문 수정, AI 번역, 로어북 바로가기, 참고 이미지 추가 또는 항목 삭제를 선택할 수 있어요.','Switch between the original and translation, or select the title to edit it.\nThe more menu offers Edit, AI Translate, Open lorebook, Add reference image and Delete entry.','preview-library-reading')+
 notes(['로어북 바로가기','Open lorebook','월드 인포 편집기의 해당 항목을 엽니다. 보이지 않으면 원래 편집기의 검색 필터를 해제하세요. Foldy의 페이지 이동은 Foldy를 따릅니다.','Opens the matching World Info entry. Clear the native editor’s search filter if needed. Page navigation follows Foldy.'],['이미지와 항목 삭제','Images and entry deletion',['참고 이미지가 있으면 이미지 교체 또는 이미지 삭제를 선택할 수 있습니다. 다른 항목에서 공유 중인 이미지나 확장에서 업로드하지 않은 파일은 유지됩니다.','항목 삭제는 해당 항목의 원문과 번역 기록을 함께 삭제합니다. 확인창에서 대상을 확인하세요.'],['Use Replace image or Delete image when a reference image is attached. Shared images and files not uploaded by the extension are retained.','Delete entry removes that entry’s original and translation record. Check the target in the confirmation dialog.']]))+
 sec('④ ⚙️ 편집 화면 설정','④ ⚙️ Choose your editor mode',
 frame('settings','확장 관리 → 로어북 매니저','Extensions → Lorebook Manager','화면 모드를 선택하고 번역, 화면, 데이터 탭을 눌러 보세요.\n확장 설정을 펼친 뒤 번역, 화면, 데이터 탭 오른쪽의 물음표를 누르면 사용 안내가 열립니다.\n서재에서는 톱니바퀴를 누른 뒤 물음표를 선택하세요.','Choose an editor mode and explore Translation, Display and Data.\nExpand extension settings and select the question mark to the right of the Translation, Display and Data tabs to open the user guide.\nIn the library, open the gear menu and select the question mark.')+
 options('⚙️ 어떤 화면을 선택할까요?','⚙️ Which editor mode?',[
 ['실리태번 기본 화면','Native SillyTavern','원래 편집창은 유지하고 독립 서재만 별도로 사용합니다.','Keeps the original editor and opens the independent library separately.'],
 ['로어북 매니저 통합 화면','Integrated editor','편집, 번역과 일괄 편집을 한 화면에서 사용합니다.','Combines editing, translation and bulk editing.'],
 ['Foldy 연동 화면','Foldy integration','Foldy를 함께 사용하는 경우 선택합니다.','Choose when using Foldy.']])+
 notes(['독립 서재','Standalone library','실리태번 기본 화면, 통합 화면, Foldy 연동 화면 모두 입력창 왼쪽 확장 메뉴에서 서재를 열 수 있습니다. 읽기만 한다면 기본 화면을 유지하세요.','The library opens from the chat extension menu in Native, Integrated and Foldy modes. Keep Native if you only want to read.']))+
 sec('⑤ 🌐 번역, 일괄 편집, 토큰 통계','⑤ 🌐 Translation, bulk editing and token statistics',
 frame('translation','번역 설정','Translation settings','언어, AI/구글 번역, 번역 대상과 자동 갱신 옵션을 바꿔 보세요. ⓘ는 도움말입니다.','Change languages, AI/Google engine, fields and automatic sync options. Tap ⓘ for help.')+
 notes(['원문과 번역은 별개','Original and translation are separate','번역 제목과 키워드는 읽기용입니다. 원문 자동 반영을 끄면 실제 원문과 호출 키워드는 유지됩니다. 원문 변경 시 재번역과 원문 자동 반영은 독립 서재에도 적용됩니다.','Translated titles and keys are for reading. With sync disabled, original content and trigger keywords remain unchanged. Retranslate and sync apply to the standalone library too.'],['AI 요청','AI requests','AI 수정과 키워드 추천에는 구글 번역 선택 시에도 AI 전용 프로필이 필요합니다. 자동 번역에 실패해도 직접 저장한 수정은 유지합니다.','AI editing and keyword suggestions require an AI profile even with Google Translate. Manually saved changes remain if automatic translation fails.'])+
 notes(['메모리북 자동 번역','Automatic translation from Memory Books','메모리북 고급 설정의 채팅 및 기억 관리에서 수집된 기억 자동 번역을 켜면 새로 저장하거나 변경한 기억이 현재 로어북 매니저의 번역 설정으로 번역됩니다. 기본값은 꺼짐이며 추가 AI 사용량이 발생할 수 있습니다.','Enable Automatically translate collected memories in Memory Books under Advanced settings, Chat and memory management. Newly saved or changed memories use the current Lorebook Manager translation settings. Off by default; additional AI usage may apply.'])+'<p><a href="memory-books.html#preview-memory-chat-settings">'+t('메모리북에서 설정해 보기','Try the Memory Books setting')+'</a></p>'+
 options('🌐 자동 번역과 원문 반영','🌐 Automatic translation and original sync',[
 ['항목 열 때 자동 번역','Translate missing on open','읽고 있는 항목에 번역이 없을 때 번역합니다.','Translate an entry that has no saved translation when opened.'],
 ['원문 변경 시 재번역','Retranslate on source change','원문을 수정하고 저장할 때 번역도 갱신합니다. 자동 번역 요청이 생길 수 있어요.','Updates translation when original content changes; may trigger a translation request.'],
 ['번역 수정 시 원문 자동 반영','Sync translated edits','번역을 고칠 때 실제 원문까지 바꾸고 싶은 경우에만 켜세요.','Enable only when translated edits should change the source.']])+
 frame('ai-edit','AI 수정','AI editing','수정 화면에서 AI 수정 버튼을 눌러 초안을 확인하고 저장해 보세요.','In the editor, try AI editing, review the draft and save.')+
 frame('bulk','로어북 일괄 번역','Bulk lorebook translation','책과 범위를 선택하고 실행 또는 취소를 눌러 보세요.','Choose books and scope, then run or cancel.','preview-library-bulk')+
 notes(['일괄 번역','Bulk translation','미번역 또는 전체 항목을 선택합니다. 조건에 맞는 짧은 항목은 AI 일괄 번역에서 묶어 처리하며 비용은 제공자와 내용에 따라 달라집니다.','Choose untranslated or all entries. Eligible short entries can be batched by AI; costs depend on provider and content.'])+
 frame('integrated','통합 화면 표시 옵션','Integrated editor display options','발동 아이콘, 토큰 통계, 필터와 연결 책 표시를 바꿔 보세요.','Toggle activation icons, token statistics, filters and linked books.')+
 frame('bulk-edit','일괄 편집','Bulk edit','항목을 선택하고 위치, 깊이, 순서, 확률, 발동 방식을 변경해 보세요.','Select entries and change position, depth, Order, probability and activation.')+
 frame('tokens','토큰 통계','Token statistics','전체/상시/키워드/벡터화 토큰과 항목 수를 확인해 보세요.','Inspect stored tokens and entry counts by activation mode.')+
 notes(['토큰 통계의 범위','Token statistics scope','저장된 로어북의 분량을 표시합니다. 이번 답변에 실제 주입된 로어의 추정 토큰은 월드인포인포에서 확인하세요. 삭제 전 선택 범위를 확인하세요.','These are stored lorebook sizes, not verified tokens in the latest reply. Use WorldInfo Info for actual insertion evidence. Check the selection before deleting.']))+
 sec('⑥ 💾 로어북과 번역 백업하기','⑥ 💾 Back up lorebooks and translations',
 frame('backup','데이터 → 백업','Data → Backup','현재 책을 백업하고 자동 백업을 켜거나 보관 기록을 선택하세요.','Back up the current book, toggle auto-backup and select a record.','preview-library-backup')+
 notes(['백업 보관','Backup retention','자동 백업은 기본 꺼짐. 책을 열 때, 수정 후 3분간 추가 수정이 없을 때 또는 30분 동안 계속 수정했을 때 저장합니다. 동일 내용은 중복하지 않고 브라우저 전체 책에서 최근 20개를 보관합니다. 원문 전체 교체 전 마지막 항목 원문은 별도로 1개만 보관합니다. 항목 원문 복원은 다른 항목이나 번역문을 변경하지 않습니다.','Auto-backup is off by default. It runs on opening, after 3 minutes of inactivity or 30 minutes of continuous editing. Identical content is not duplicated; the browser keeps the latest 20 across all books. It also keeps one separate backup of the latest entry source before full replacement. Restoring that source leaves other entries and translations unchanged.'])+
 frame('restore','복원하기','Restore','전체 백업은 현재 책이나 새 책으로 복원합니다. 최근 원문 교체 백업에서는 항목 원문만 복원해 보세요.','Restore a full backup to the current or a new book. Try restoring only the entry source from the latest source replacement backup.')+
 frame('export','원본 파일 내보내기','Export original files','여러 로어북을 선택하거나 모두 내보내세요.','Select multiple lorebooks or export all originals.')+
 notes(['원본과 번역 백업','Originals and translation backups','원본 JSON ZIP에는 번역 기록이 포함되지 않습니다. 번역은 서버 사용자 폴더의 lore-manager-translation-*.json, lore-manager-translation-index-v1.json 및 관련 보관/복구 파일에 저장됩니다.','Original JSON ZIPs do not include translations. Translation records live in the server user folder as lore-manager-translation-*.json, lore-manager-translation-index-v1.json and related archive/recovery files.'])+
 frame('reset','데이터 초기화와 디버그 로그','Reset data and debug logs','초기화 버튼을 눌러 삭제 범위를 확인하거나 디버그 로그를 열어 보세요.','Review what each reset clears or open Debug logs.')+
 notes(['초기화는 업데이트가 아닙니다','Reset is not an update','번역본 초기화는 번역 기록, 백업 초기화는 브라우저 보관본, 전체 초기화는 설정·번역·백업·캐시를 삭제합니다. 원문은 유지되지만 복구 기록이 사라질 수 있습니다.','Translation reset clears translations; backup reset clears browser backups; full reset clears settings, translations, backups and caches. Original lore remains, but recovery records may be lost.'],['🐞 디버그 로그','🐞 Debug logs','데이터 관리 맨 아래의 디버그 로그 버튼에서 로그를 복사해 제보하세요.','Open Debug logs at the bottom of Data and copy the log when reporting an issue.'],['성능','Performance','번역 기록은 별도 JSON에 저장하고 필요한 책과 페이지를 읽습니다. 기본 편집 화면은 조건에 맞는 최근 방문 페이지를 최대 두 개 재사용합니다. 실제 개선 폭은 기기마다 다릅니다.','Translations are stored separately and the library reads only needed books and pages. Native editor can reuse up to two eligible recent pages. Performance varies by device.']))+
 '<p><a href="https://github.com/AmbasaS2/lore-manager/tree/95e0992f5d5dd193e53e1fb41b8f85b35fb1db5f">'+t('서재 UI 원본 코드','Native library UI source')+'</a> / <a href="../assets/lore-manager-native/LICENSE">AGPL-3.0</a></p>');
 $.root().append('<link rel="stylesheet" href="../assets/library-guide-layout.css?v=layout4">');
 $('figure').has('img').remove();$('img').each((_,el)=>{const q=$(el),a=q.closest('a.image-link');(a.length?a:q).remove()});
}
