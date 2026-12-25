import {memoryGuideDetails} from './memory-guide-details.mjs';
// Memory Books documentation only; contextual panels use the extension's actual workspace structure.
export function memoryGuide($,l){
 const t=(a,b)=>l==='ko'?a:b, esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const heading=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const top=q=>{while(q.parent().length&&q.parent()[0].type!=='root')q=q.parent();return q};
 const quick=top(heading(/간단 사용 설명|Quick start/i)), manual=top(heading(/사용 설명서|User guide/i)), related=top(heading(/함께 쓰면 좋은 확장|Works well with/i));
 if(!quick.length||!manual.length||!related.length||quick[0]===related[0]||!quick.nextAll().filter((_,n)=>n===related[0]).length)throw Error('Memory guide boundaries missing: '+l);
 const lines=s=>Array.isArray(s)?s:String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u);
 const blocks=s=>lines(s).map(p=>'<p>'+esc(p)+'</p>').join('');
 const panelIcons={"tutorial":"❔","quick":"📕","mode":"🔀","books":"📚","overview-books":"🧭","branch":"🌿","ai":"🤖","prompts":"✍️","injection":"🧲","mini":"📖","collect":"📥","range":"🗓️","progress":"⏳","review":"✅","start":"📍","auto":"⏰","side-config":"📔","side-run":"▶️","side-review":"📝","npc":"👥","npc-review":"🗂️","workshop":"🛠️","overview":"🔎","nexus":"🧹","retcon":"🪄","retcon-review":"🔍","scene-merge":"🔗","scene-split":"✂️","scene-shorten":"📏","inject":"🗂️","individual":"🎯","undo-collect":"↩️","undo-work":"↩️","skip":"📝","advanced-ai":"🤖","chat-settings":"💬","mini-settings":"🔔","stats":"📊","debug":"🐞"};
 const local=pair=>t(pair[0],pair[1]);
 const cleanTitle=s=>String(s).replace(/^(?:🔎|🧹|🪄|✂️|🗂️|↩️|📝|🐞)\s*/u,'');
 const inline=s=>esc(s).replace(/\/(?:nextmemory|scenememory|sideprompt|stmb-set-highest)(?:\s+(?:-?\d+(?:-\d+)?|none))?/g,x=>'<code>'+x+'</code>');
 const textBlocks=s=>lines(s).map(p=>'<p>'+inline(p)+'</p>').join('');
 const structured=id=>!memoryGuideDetails[id]?'':'<aside class="callout mb-guide-notes mb-structured-notes">'+memoryGuideDetails[id].map(g=>'<div class="mb-note-group"><div class="mb-note-title"><span aria-hidden="true">'+esc(g.icon)+'</span><strong>'+esc(local(g.title))+'</strong></div>'+g.rows.map(r=>r.kind==='option'?'<div class="mb-option"><strong class="mb-option-label">'+esc(local(r.label))+'</strong><div class="mb-option-text">'+textBlocks(local(r.body))+'</div></div>':r.kind==='quote'?'<blockquote class="mb-request-example"><p>'+inline(local(r.body))+'</p></blockquote>':'<div class="mb-note-paragraph">'+textBlocks(local(r.body))+'</div>').join('')+'</div>').join('')+'</aside>';
 const ex=(id,a,b,c,d,legacy='')=>'<section class="guide-showcase mb-guide-example" id="preview-'+(legacy||'memory-'+id)+'"><h4 class="mb-feature-heading"><span class="mb-feature-icon" aria-hidden="true">'+esc(panelIcons[id])+'</span><span>'+esc(cleanTitle(t(a,b)))+'</span></h4><p class="mb-guide-hint">'+esc(t(c,d))+'</p><div data-memory-preview="'+id+'"'+(legacy?' data-showcase="'+legacy+'"':'')+'></div>'+structured(id)+'</section>';
 const note=(...items)=>'<aside class="callout brown_bg mb-guide-notes">'+items.map(([a,b,c,d])=>'<div><strong>'+esc(t(a,b))+'</strong>'+blocks(t(c,d))+'</div>').join('')+'</aside>';
 const more=(a,b,body)=>'<details class="guide-toggle"><summary>'+esc(t(a,b))+'</summary><div class="toggle-content">'+body+'</div></details>';
 const sec=(a,b,body)=>'<section class="guide-section mb-manual-section"><h3>'+esc(t(a,b))+'</h3>'+body+'</section>';
 quick.nextUntil(related).remove();
 quick.after(note(['⚙️ 처음 한 번','⚙️ First setup','기억을 작성할 AI를 선택하고 원하는 분량의 요약 프롬프트를 선택하세요. 로어북을 미리 만들 필요는 없습니다. 첫 저장에서 준비됩니다.','Choose the collection AI and preferred summary length. No need to prepare lorebooks: the first save can create and link them.'],['📕 평소에는','📕 Day to day','RP → 입력창 옆 책 아이콘 → 기억 수집 → 결과 확인 후 저장 → 다시 RP!','RP, book icon beside the input, collect, review and save, then resume RP.'])+
 ex('tutorial','사용 안내','User guide','물음표를 눌러 해당 화면의 사용 안내를 여세요. 목차와 화살표로 페이지를 이동하고 연습용 예시를 체험할 수 있습니다.','Select the question mark to open the guide for that screen. Navigate using the contents and arrows, and try the practice examples.')+
 ex('quick','메모리북 열어보기','Open Memory Books','기억 수집을 눌러 리무스와 있었던 사건을 저장해 보세요.','Collect and save an event with Remus.','memory-collect')+
 '<h2>'+t('📖 사용 설명서','📖 User guide')+'</h2>'+
 sec('1. 📚 모드와 로어북 준비','1. 📚 Choose mode and lorebooks',
 ex('mode','사용 모드','Usage mode','상단 모드와 탭을 각각 바꿔 보세요. 두 모드의 공통 설정은 한쪽에서 변경하면 다른 쪽에도 적용됩니다.','Switch the mode and workspace tabs separately. Editing a shared setting in one mode also updates the other.')+
 ex('books','Nexus와 Memory 지정','Choose Nexus and Memory','로어북 준비에서 두 책을 지정하거나 미지정으로 바꿔 보세요.','Choose two books or leave them unassigned.','memory-settings')+
 ex('overview-books','두 책의 기억 읽기','Read the two books','코어, 현재 상태, 앵커, NPC와 Scene을 펼쳐 보세요.','Expand Core, Current, Anchor, NPC and Scenes.')+
 ex('branch','채팅별 로어북 / 분기','Chat-specific books / branching','고급 설정 → 기억 관리에서 채팅별 로어북 / 분기를 열어 공용 기억과 별도 지정을 비교하세요.','Open Advanced settings → Memory → Chat-specific books / branching to compare shared and separate books.'))+
 sec('2. ⚙️ 수집 AI와 기억 설정','2. ⚙️ Collection AI and memory settings',
 ex('ai','수집에 사용할 AI','Collection AI','RP와 별도의 연결 프로필을 선택하세요.','Select a connection profile separate from RP.')+
 ex('prompts','프롬프트 관리','Prompt manager','프롬프트 관리 → 사이드에서 파일에 +가 붙은 아이콘으로 새 사본을 만드세요. 응답 형식 옆 ⛶로 수정한 뒤 적용하고 디스크 아이콘으로 저장하세요. 다른 창에서 같은 항목을 바꿨다면 초안을 복사한 뒤 다시 여세요.','Open Prompt manager → Side. Use the file-plus icon to save a copy. Expand Response format, edit, apply and save with the disk icon. If another editor changed this prompt, copy your draft before reopening.')+
 ex('injection','주입 설정','Injection settings','역할 옆 아이콘으로 주입 방식을 선택하고 Nexus와 Memory의 삽입 위치를 따로 정하세요.','Choose recall beside each role and set separate insertion positions for Nexus and Memory.'))+
 sec('3. 📥 기억 수집하기','3. 📥 Collect memories',
 ex('mini','입력창의 미니 메뉴','Mini menu beside chat input','책 버튼을 눌러 다섯 가지 기능을 열어 보세요.','Click the book to reveal the five actions.')+
 ex('collect','기억 수집','Collect memories','수집 범위와 설정을 확인하고 시작하세요. 긴 채팅은 안전 한도에 맞춰 자동 분할됩니다.','Check the range and settings, then start. Long chats are automatically split to fit the safe input budget.')+
 ex('range','구간 수집','Collect a range','120-145처럼 번호를 입력하거나 표시한 장면을 사용하세요.','Enter a range such as 120-145 or use a marked scene.')+
 ex('progress','수집 중 미니 메뉴','Collection in progress','진행 상태를 확인하고 취소하거나 결과 창으로 이동하세요.','Inspect progress, cancel or open the result.')+
 ex('review','수집 내용 확인','Review collected memories','각 기억의 제목을 펼치고 번역 버튼을 누르세요. 저장과 취소도 해 볼 수 있어요.','Expand individual memories, toggle translation, save or cancel.')+
 ex('start','수집 시작점 지정 / 해제','Set / clear collection start','120번부터 시작하도록 지정하고 다시 해제해 보세요.','Set message 120 as the start, then clear it.')+
 more('⌨️ 명령어와 수집 AI가 읽는 범위','⌨️ Commands and collection context',
  '<div class="mb-command-list">'+[
   ['/sloth_mb-nextmemory',t('기억 수집','Collect memories')],['/sloth_mb-scenememory 120-145',t('120~145번 구간 수집','Collect messages 120–145')],['/sloth_mb-sideprompt 120-145',t('120~145번 사이드 프롬프트','Run Side Prompts for 120–145')],['/sloth_mb-set-highest 119',t('120번부터 수집','Start at message 120')],['/sloth_mb-set-highest -1',t('0번부터 수집','Start at message 0')],['/sloth_mb-set-highest none',t('수집 시작점 해제','Clear collection start')]
  ].map(([c,label])=>'<div><code>'+esc(c)+'</code><p>'+esc(label)+'</p></div>').join('')+'</div>'+
  '<strong>'+t('🤖 수집 AI가 읽는 것','🤖 What the collection AI reads')+'</strong>'+
  blocks(t(['기본적으로 구간당 AI 요청 한 번입니다.','미수집 원문, 대상 Nexus, 캐릭터 정보, 최근 완료 Scene 3개의 제목과 Result를 사용합니다.','보호 및 아카이브 항목은 제외합니다. 이전 Scene의 전문은 보내지 않아요.','안전 입력 한도를 넘는 일반 수집과 구간 수집은 AI 요청을 안전한 분량으로 자동 분할합니다. 이전 구간의 미완료 사건은 다음 구간에서 이어서 확인하며, 최종 검토 전에는 기억을 저장하거나 Hide하지 않습니다. 단일 메시지와 필수 배경도 한도에 맞지 않으면 안전하게 중단합니다.','일반 수집은 결과 검토 후 저장 또는 취소하는 방식이며, 별도 본문 편집 단계는 없습니다.'],['Normally one AI request per range.','Uses uncollected source, eligible Nexus, character information and titles/results of the latest three completed Scenes.','Excludes protected and archived records; does not send old Scene bodies.','If the safe input budget is exceeded, ordinary and range collection automatically split into smaller AI requests. Unfinished incidents carry forward to the next window; nothing is saved or hidden before final review. If even one message plus required context cannot fit, collection stops safely.','Ordinary collection has save/cancel review, not a separate body-edit stage.']))))+
 sec('4. ⏰ 자동 수집','4. ⏰ Automatic collection',
 ex('auto','자동 수집','Automatic collection','자동 수집을 켜고 토큰 또는 메시지 간격을 설정하세요.','Enable auto collection and set its interval.','memory-side'))+
 sec('5. 📔 사이드 프롬프트','5. 📔 Side Prompts',
 ex('side-config','사이드 프롬프트 설정','Side Prompt settings','Diary와 Memorable Quotes의 저장 책, 주입 방식과 실행 간격을 선택하세요.','Choose destination, recall and interval for Diary and Memorable Quotes.')+
 ex('side-run','사이드 프롬프트 단독 실행','Run Side Prompts separately','채팅 범위 또는 저장된 Scene을 골라 실행할 프롬프트를 선택하세요.','Choose a chat range or saved Scene and select prompts.')+
 ex('side-review','초안 편집 및 저장','Edit and save drafts','일기 초안을 읽고 번역·편집한 뒤 선택 저장하세요.','Read, translate, edit and save the selected diary draft.'))+
 sec('6. 👥 NPC 관리 (선택)','6. 👥 NPC management (optional)',
 ex('npc','NPC 로어북 연결','Connect an NPC lorebook','기존 책을 지정하고 자동 연동을 바꿔 보세요.','Choose an existing book and toggle auto-link.','memory-npc')+
 ex('npc-review','NPC 정리 및 저장','Organize NPC records','정비소에서 시리우스 기록을 선택하고 저장해 보세요.','Choose Sirius’s record in Workshop and save.'))+
 sec('7. 🛠️ 기억 정비소','7. 🛠️ Memory Workshop',
 ex('workshop','기억 정비소 열어보기','Open Memory Workshop','기능별 버튼을 눌러 작업 화면으로 이동하세요.','Choose a function to open its workspace.','memory-workshop')+
 ex('overview','🔎 기억 개요','🔎 Memory overview','역할별 기억과 분량을 펼쳐 읽어 보세요.','Expand records and inspect lengths.')+
 ex('nexus','🧹 Nexus 분석 및 정리','🧹 Nexus analysis and cleanup','분석을 누르고 중복과 충돌 제안을 선택하세요.','Analyze, then select duplicate/conflict proposals.')+
 ex('retcon','🪄 기억 조작','🪄 Memory revision','아래 설정 수정, 사건 추가, 타임스킵 버튼으로 요청을 입력하고 기억 분석하기를 누르세요.','Choose a fact revision, event insertion or time skip, then press Analyze memories.')+
 ex('retcon-review','변경안 검토와 편집','Review and edit changes','변경 전후를 펼치고 제안 번역으로 확인한 뒤 원하는 변경만 적용하세요.','Expand the changes, use Translate proposals and apply the changes you select.')+
 ex('scene-merge','✂️ Scene 병합','✂️ Merge scenes','자동 탐색으로 후보를 찾거나, 직접 선택으로 한 초안에 담을 Scene을 고르세요.','Discover candidates automatically or pick Scenes to draft one entry directly.')+
 ex('scene-split','Scene 분할','Split a scene','여러 사건이 섞인 Scene을 분리해 보세요.','Separate a Scene containing multiple events.')+
 ex('scene-shorten','사건 줄이기','Shorten a scene','긴 Scene을 골라 줄이는 제안을 검토하세요.','Choose a long Scene and inspect a shortening proposal.')+
 ex('inject','🗂️ 역할별 기억 주입 변경','🗂️ Bulk injection changes','역할 옆 주입 아이콘을 눌러 보세요.','Press the recall icon beside a role.')+
 ex('individual','개별 기억 주입 변경','Individual injection changes','개별 기억을 펼치고 더 보기, 전체 선택, 키워드 입력을 사용하세요.','Expand individual records, show more, select all and enter keywords.')+
 ex('undo-collect','↩️ 마지막 수집 되돌리기','↩️ Undo latest collection','복원할 수집과 Hide 범위를 확인하고 승인하거나 취소하세요.','Inspect the collection and hidden range, then restore or cancel.')+
 ex('undo-work','↩️ 정비 변경 되돌리기','↩️ Undo Workshop changes','작업 이력을 선택하고 복원할 내용을 확인하세요.','Choose a history entry and inspect restoration.')+
 ex('skip','📝 요약 건너뛸 구간 등록','📝 Register ranges to skip','이미 저장한 범위를 입력하거나 빈 칸으로 해제하세요.','Enter saved ranges or clear the field to unregister.')+
 more('기존 메모리북 기능을 사용하려면','Using original Memory Books','<p>'+t('기존 메모리북 모드에서 원본 기능을 사용할 수 있습니다.','Choose Original to access the original features.')+'</p><p><a href="https://github.com/AmbasaS2/sloth-memory-books/blob/main/Start_Here.md">'+t('원본 기능 전체 사용설명서','Original feature guide')+'</a></p>'))+
 sec('8. ⚙️ 고급 설정','8. ⚙️ Advanced settings',
 ex('advanced-ai','AI 설정','AI settings','요약 프롬프트 순서를 바꾸거나 검증, 번역, 정비소 AI와 요청 한도를 설정하세요. 순서 설정은 두 모드에 공통 적용됩니다.','Reorder prompt blocks or set verification, translation and Workshop AI and request limits. Prompt order is shared by both modes.')+
 ex('chat-settings','기억 관리','Memory','고급 설정 → 기억 관리에서 Google 미리보기와 로북매 자동 번역을 따로 켜 보세요. 분할 번역은 완료한 원문 수를 표시하고 보정할 때는 누락된 항목만 다시 시도합니다. 체험에서는 원문을 전송하지 않습니다.','In Advanced settings → Memory, toggle Google previews and Manager translation independently. Batch progress counts completed texts. Correction retries only missing items. The demo sends nothing.')+
 ex('mini-settings','표시 및 알림','Display','고급 설정 → 표시 및 알림에서 미니 메뉴 아이콘의 모양, 위치와 크기를 조절하세요.','Open Advanced settings → Display to change the mini menu icon, position and size.'))+
 sec('9. 📊 수집 통계와 복구','9. 📊 Collection statistics and recovery',
 ex('stats','최근 수집 통계','Recent collection statistics','수집 기록, AI 사용량, 복구를 확인하세요.','Inspect collection history, usage and recovery.','memory-stats')+
 ex('debug','🐞 디버그 로그','🐞 Debug logs','고급 설정 → 디버그의 로그 버튼을 눌러 복사하세요.','Open the log button under Advanced settings → Debug and copy logs.')));
 $('figure').has('img').remove();$('img').each((_,n)=>{const q=$(n),a=q.closest('a.image-link');a.length?a.remove():q.remove()});
 $('.showcase-note,.demo-reference').remove();
 $('p,figcaption').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('button,input,code,a').length)q.remove()});
}
