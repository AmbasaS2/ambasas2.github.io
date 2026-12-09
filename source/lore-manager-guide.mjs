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
 const frame=(id,k,en,hk,he,anchor='')=>'<section class="lm-guide-example" id="'+(anchor||'lm-'+id)+'" style="margin:18px 0 26px;min-width:0"><h4>'+esc(t(k,en))+'</h4><p>'+esc(t(hk,he))+'</p><iframe title="'+esc(t(k,en))+'" data-lm-preview="'+id+'" src="../assets/lore-manager-native/preview.html?v=dialog2&amp;lang='+l+'&amp;panel='+id+'" loading="lazy" style="display:block;width:100%;height:'+(['quick','shelf','search','tags','mac','ebook','antique','settings','translation','backup','restore','export','reset','integrated','bulk','bulk-edit','tokens'].includes(id)?'540':'610')+'px;border:1px solid var(--line);border-radius:12px;background:var(--surface);max-width:100%" referrerpolicy="no-referrer"></iframe></section>';
 const notes=(...items)=>'<aside class="callout blue_bg">'+items.map(([a,b,c,d])=>'<div style="margin:0 0 10px"><strong>'+esc(t(a,b))+'</strong><p style="margin:4px 0 0">'+esc(t(c,d))+'</p></div>').join('')+'</aside>';
 const sec=(a,b,body)=>'<section class="guide-section"><h3>'+esc(t(a,b))+'</h3>'+body+'</section>';
 $('[data-demo="library"],[data-settings^="library-"],[data-complete^="library-"]').each((_,el)=>{const q=$(el),w=q.closest('.guide-showcase,.settings-fold,.guide-demo');(w.length?w:q).remove()});
 $('p,aside.callout').each((_,el)=>{const q=$(el);if(/^(?:아래 체험창은 모두 예시 데이터|All interactive previews use sample data)/i.test(q.text().trim()))q.remove()});
 first.before(frame('quick','로어북 서재 열어보기','Open the lorebook library','확장 메뉴에서 로어북 매니저를 열고 책과 항목을 골라 보세요.','Open Lorebook Manager from Extensions, then choose a book and an entry.'));
 let cursor=first.next();while(cursor.length&&cursor[0]!==last[0]){const next=cursor.next();cursor.remove();cursor=next}
 first.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+
 sec('① 독립 서재와 편집 화면 설정','① Choose the library and editor mode',
 frame('settings','확장 관리 → 로어북 매니저','Extensions → Lorebook Manager','화면 모드를 선택하고 번역, 화면, 데이터 탭을 눌러 보세요.','Choose an editor mode and explore Translation, Display and Data.')+
 notes(['독립 서재','Standalone library','실리태번 기본 화면, 통합 화면, Foldy 연동 화면 모두 입력창 왼쪽 확장 메뉴에서 서재를 열 수 있습니다. 읽기만 한다면 기본 화면을 유지하세요.','The library opens from the chat extension menu in Native, Integrated and Foldy modes. Keep Native if you only want to read.']))+
 sec('② 서재 열고 책 고르기','② Open the library and choose a book',
 frame('shelf','서가','Bookshelf','책을 열어 항목을 읽고 서가로 돌아와 이어 읽기를 눌러 보세요.','Open a book, read an entry, return to the shelf and resume reading.','preview-library-shelf')+
 frame('search','서가에서 검색하기','Search across books','초콜릿, 시리우스, chocolate 등을 입력하고 Enter 또는 돋보기를 누르세요.','Type chocolate, Sirius or a Korean translation and press Enter or the magnifier.')+
 frame('book-search','책 안에서 검색하기','Search inside a book','Memory에서 검색 버튼을 눌러 편지나 letter를 찾아 보세요. Esc로 검색창을 닫습니다.','In Memory, open Search and find letter. Press Esc to close the field.')+
 frame('tags','태그와 즐겨찾기','Tags and favorites','책의 태그 패널에서 분류와 즐겨찾기를 지정하고 톱니바퀴에서 연결 책만 표시를 바꿔 보세요.','Set a book’s tags and favorites, then toggle linked books only in the gear settings.')+
 notes(['검색 범위','Search scope','서가 검색은 전체 책의 원문과 저장 번역을 최대 100개 항목까지 찾습니다. 책 안 검색은 현재 책만 대상으로 합니다. 입력만으로 검색하지 않습니다.','Shelf search matches originals and saved translations across all books, up to 100 entries. In-book search is limited to the current book. Typing alone does not search.'],['이어 읽기','Resume reading','책과 항목, 긴 본문의 읽던 위치를 기억합니다. 연결된 책이 하나도 없으면 전체를 표시합니다.','Remembers the book, entry and reading position. All books are shown when none are linked.']))+
 sec('③ 책마다 어울리는 읽기 방식 선택하기','③ Choose a reading format for each book',
 frame('card','🗂️ 카드파일','🗂️ Card file','Nexus의 관계나 설정 카드를 선택해 보세요.','Choose a relationship or rule card in Nexus.')+
 frame('timeline','📕 메모리 · 타임라인','📕 Memory: timeline','날짜와 제목을 훑어보고 전문 읽기와 전문 접기를 눌러 보세요.','Scan dates and titles, then expand and collapse the full record.')+
 frame('world','🌍 백과사전','🌍 Encyclopedia','호그와트의 장소를 목차에서 선택하고 목차를 접어 보세요.','Select a Hogwarts location and collapse the contents.')+
 frame('people','👥 인물록','👥 People','마루더즈의 인물 설정을 읽어 보세요. 피터는 파커입니다.','Read the Marauders’ profiles. Peter happens to be Parker.')+
 frame('contents','목차와 정렬','Contents and sorting','표시 개수 5/10/20, Order와 제목 정렬, 페이지 이동을 사용해 보세요.','Try page sizes 5/10/20, Order/title sorting and page navigation.')+
 notes(['읽기 방식','Reading formats','모든 책에서 네 가지 보기 방식을 선택할 수 있습니다. 정렬과 읽기 방식은 실제 순서값이나 주입 순서를 바꾸지 않습니다.','Any book can use all four formats. Display sorting and reading format do not change stored Order or injection order.'])+
 frame('continuous','연속 기록장','Continuous','사건의 본문 전문을 이어 읽습니다.','Read the full records continuously.')+
 frame('page','페이지 넘김','Page turn','이전·다음 버튼으로 기록을 넘겨 보세요.','Turn records with Previous and Next.')+
 notes(['메모리 보기','Memory views','타임라인은 인식 가능한 날짜를 표시하지만 날짜순으로 자동 정렬하지 않습니다. 타임라인과 연속 기록장은 목차 표시 개수와 정렬을 사용합니다.','Timeline displays recognized dates without automatically sorting by date. Timeline and Continuous follow contents size and sorting.'])+
 frame('reader','원문과 번역문 읽기/수정하기','Read and edit originals and translations','원문/번역을 전환하고 … 메뉴에서 수정, 번역, 로어북 바로가기, 참고 이미지를 눌러 보세요.','Switch original/translation, and explore Edit, Translate, Open lorebook and reference images in the … menu.','preview-library-reading')+
 notes(['로어북 바로가기','Open lorebook','월드 인포 편집기의 해당 항목을 엽니다. 보이지 않으면 원래 편집기의 검색 필터를 해제하세요. Foldy의 페이지 이동은 Foldy를 따릅니다.','Opens the matching World Info entry. Clear the native editor’s search filter if needed. Page navigation follows Foldy.']))+
 sec('④ 로어북 서재 꾸미기 로꾸!','④ Decorate your lore library!',
 frame('theme','테마 설정','Theme settings','톱니바퀴에서 테마를 바꾸고 책을 열어 보세요.','Switch themes in the gear settings and open a book.','preview-library-theme')+
 frame('mac','🍎 맥북','🍎 MacBook','Finder 폴더를 열어 보세요.','Open a Finder folder.')+
 frame('blackberry','🌙 블랙베리','🌙 BlackBerry','앱을 눌러 책을 열고 스크롤해 보세요.','Open an app to read a book and scroll.')+
 frame('ebook','📖 E북 서재','📖 E-book Library','표지를 우클릭하거나 길게 눌러 표지를 바꿀 수 있어요.','Right-click or long-press a cover to change it.')+
 frame('antique','🕰️ 클래식 아카이브','🕰️ Classic Archive','책등을 눌러 고전 서재에서 읽어 보세요.','Select a book spine in the classic archive.')+
 frame('window','내 화면에 맞게','Make it fit your screen','제목줄을 끌고 오른쪽 아래 모서리로 크기를 바꾸세요. −로 접고 작은 아이콘을 끌거나 눌러 복원합니다.','Drag the title bar and bottom-right corner. Minimize with −, drag the launcher, or click it to restore.')+
 notes(['최소화와 닫기','Minimize and close','−는 작은 버튼으로 접고, ×는 완전히 종료합니다. 같은 탭을 새로고침하면 열려 있던 서재는 작은 버튼으로 복원됩니다.','− collapses to a launcher; × closes completely. Reloading the same tab restores an open library as a launcher.'],['PC와 모바일','PC and mobile','760px 기준으로 직접 변경한 위치와 크기를 각각 기억합니다. 화면이나 키보드 때문에 자동 조정된 위치는 저장하지 않습니다. 블랙베리는 최대 350px입니다.','Manually changed position and size are remembered separately at the 760px breakpoint. Automatic viewport or keyboard adjustments are not stored. BlackBerry is capped at 350px.']))+
 sec('⑤ 번역, 일괄 편집, 토큰 통계','⑤ Translation, bulk editing and token statistics',
 frame('translation','번역 설정','Translation settings','언어, AI/구글 번역, 번역 대상과 자동 갱신 옵션을 바꿔 보세요. ⓘ는 도움말입니다.','Change languages, AI/Google engine, fields and automatic sync options. Tap ⓘ for help.')+
 notes(['원문과 번역은 별개','Original and translation are separate','번역 제목과 키워드는 읽기용입니다. 원문 자동 반영을 끄면 실제 원문과 호출 키워드는 유지됩니다. 원문 변경 시 재번역과 원문 자동 반영은 독립 서재에도 적용됩니다.','Translated titles and keys are for reading. With sync disabled, original content and trigger keywords remain unchanged. Retranslate and sync apply to the standalone library too.'],['AI 요청','AI requests','AI 수정과 키워드 추천에는 구글 번역 선택 시에도 AI 전용 프로필이 필요합니다. 자동 번역에 실패해도 직접 저장한 수정은 유지합니다.','AI editing and keyword suggestions require an AI profile even with Google Translate. Manually saved changes remain if automatic translation fails.'])+
 frame('ai-edit','AI 수정','AI editing','… 메뉴에서 수정한 뒤 AI 수정 버튼을 눌러 초안을 확인하고 저장해 보세요.','Choose Edit in the … menu, try AI editing, review the draft and save.')+
 frame('bulk','로어북 일괄 번역','Bulk lorebook translation','책과 범위를 선택하고 실행 또는 취소를 눌러 보세요.','Choose books and scope, then run or cancel.','preview-library-bulk')+
 notes(['일괄 번역','Bulk translation','미번역 또는 전체 항목을 선택합니다. 조건에 맞는 짧은 항목은 AI 일괄 번역에서 묶어 처리하며 비용은 제공자와 내용에 따라 달라집니다.','Choose untranslated or all entries. Eligible short entries can be batched by AI; costs depend on provider and content.'])+
 frame('integrated','통합 화면 표시 옵션','Integrated editor display options','발동 아이콘, 토큰 통계, 필터와 연결 책 표시를 바꿔 보세요.','Toggle activation icons, token statistics, filters and linked books.')+
 frame('bulk-edit','일괄 편집','Bulk edit','항목을 선택하고 위치, 깊이, 순서, 확률, 발동 방식을 변경해 보세요.','Select entries and change position, depth, Order, probability and activation.')+
 frame('tokens','토큰 통계','Token statistics','전체/상시/키워드/벡터화 토큰과 항목 수를 확인해 보세요.','Inspect stored tokens and entry counts by activation mode.')+
 notes(['토큰 통계의 범위','Token statistics scope','저장된 로어북의 분량을 표시합니다. 이번 답변에 실제 주입된 로어의 추정 토큰은 월드인포인포에서 확인하세요. 삭제 전 선택 범위를 확인하세요.','These are stored lorebook sizes, not verified tokens in the latest reply. Use WorldInfo Info for actual insertion evidence. Check the selection before deleting.']))+
 sec('⑥ 로어북과 번역 백업하기','⑥ Back up lorebooks and translations',
 frame('backup','데이터 → 백업','Data → Backup','현재 책을 백업하고 자동 백업을 켜거나 보관 기록을 선택하세요.','Back up the current book, toggle auto-backup and select a record.','preview-library-backup')+
 notes(['백업 보관','Backup retention','자동 백업은 기본 꺼짐. 책을 열 때, 수정 후 3분간 추가 수정이 없을 때 또는 30분 동안 계속 수정했을 때 저장합니다. 동일 내용은 중복하지 않고 브라우저 전체 책에서 최근 20개를 보관합니다.','Auto-backup is off by default. It runs on opening, after 3 minutes of inactivity or 30 minutes of continuous editing. Identical content is not duplicated; the browser keeps the latest 20 across all books.'])+
 frame('restore','복원하기','Restore','백업을 선택하고 현재 책 또는 새 이름의 책으로 복원해 보세요.','Choose a backup and restore to the current book or a new book.')+
 frame('export','원본 파일 내보내기','Export original files','여러 로어북을 선택하거나 모두 내보내세요.','Select multiple lorebooks or export all originals.')+
 notes(['원본과 번역 백업','Originals and translation backups','원본 JSON ZIP에는 번역 기록이 포함되지 않습니다. 번역은 서버 사용자 폴더의 lore-manager-translation-*.json, lore-manager-translation-index-v1.json 및 관련 보관/복구 파일에 저장됩니다.','Original JSON ZIPs do not include translations. Translation records live in the server user folder as lore-manager-translation-*.json, lore-manager-translation-index-v1.json and related archive/recovery files.'])+
 frame('reset','데이터 초기화와 디버그 로그','Reset data and debug logs','초기화 버튼을 눌러 삭제 범위를 확인하거나 디버그 로그를 열어 보세요.','Review what each reset clears or open Debug logs.')+
 notes(['초기화는 업데이트가 아닙니다','Reset is not an update','번역본 초기화는 번역 기록, 백업 초기화는 브라우저 보관본, 전체 초기화는 설정·번역·백업·캐시를 삭제합니다. 원문은 유지되지만 복구 기록이 사라질 수 있습니다.','Translation reset clears translations; backup reset clears browser backups; full reset clears settings, translations, backups and caches. Original lore remains, but recovery records may be lost.'],['🐞 디버그 로그','🐞 Debug logs','데이터 관리 맨 아래의 디버그 로그 버튼에서 로그를 복사해 제보하세요.','Open Debug logs at the bottom of Data and copy the log when reporting an issue.'],['성능','Performance','번역 기록은 별도 JSON에 저장하고 필요한 책과 페이지를 읽습니다. 기본 편집 화면은 조건에 맞는 최근 방문 페이지를 최대 두 개 재사용합니다. 실제 개선 폭은 기기마다 다릅니다.','Translations are stored separately and the library reads only needed books and pages. Native editor can reuse up to two eligible recent pages. Performance varies by device.']))+
 '<p><a href="https://github.com/AmbasaS2/lore-manager/tree/8251e3cf51eae71456f7d94df28fe6699199907d">'+t('서재 UI 원본 코드','Native library UI source')+'</a> / <a href="../assets/lore-manager-native/LICENSE">AGPL-3.0</a></p>');
 $('figure').has('img').remove();$('img').each((_,el)=>{const q=$(el),a=q.closest('a.image-link');(a.length?a:q).remove()});
}
