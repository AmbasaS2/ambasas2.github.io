// Reading layer for the four-extension manual suite. This module never
// edits simulator markup/state or rewrites an existing explanation.
export const suiteSlugs=new Set(['sloth-guide','memory-books','lorebook-ordering','worldinfo-info','lore-manager']);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav={
 'sloth-guide':[
  ['sloth-install','⚙️','처음 설정하기','Set up once'],
  ['preview-sloth-workflow','🎮','평소 RP 사용법','Everyday RP'],
  ['sloth-revision','🪄','기억 바꾸기','Revise memories'],
  ['preview-sloth-metrics','📊','토큰 비교','Compare tokens']
 ],
 'memory-books':[
  ['preview-memory-settings','📚','처음 설정하기','Set up memory books'],
  ['preview-memory-prompts','✍️','프롬프트 관리','Prompt manager'],
  ['preview-memory-chat-settings','🌐','미리보기 번역','Preview translation'],
  ['preview-memory-mini','📥','기억 수집하기','Collect memories'],
  ['preview-memory-side','⏰','자동 수집','Automatic collection'],
  ['preview-memory-side-config','📔','사이드 프롬프트','Side Prompts'],
  ['preview-memory-workshop','🛠️','기억 정비소','Memory Workshop'],
  ['preview-memory-retcon','🪄','기억 조작','Memory revision'],
  ['preview-memory-stats','📊','수집 통계','Collection statistics']
 ],
 'lorebook-ordering':[
  ['stlo-budget','⚖️','예산 관리','Budget'],
  ['stlo-connection','🔮','Jev 연결·주입','Jev recall'],
  ['stlo-report-budget','📊','검색 결과 확인','Search results']
 ],
 'worldinfo-info':[
  ['wii-chat','📖','들어온 로어 확인','Inspect inserted lore'],
  ['wii-reasons','🔎','발동 이유 확인','Activation reasons'],
  ['wii-translation','🌐','번역·서재 연동','Translation and library'],
  ['wii-settings','⚙️','책 버튼 설정','Book settings'],
  ['preview-wii-insight','📊','로어 인사이트','Lore Insight'],
  ['wii-report','🧾','키워드 보고서','Keyword report']
 ],
 'lore-manager':[
  ['preview-library-theme','🎨','서재 테마 고르기','Choose a theme'],
  ['preview-library-shelf','📚','책 고르고 읽기','Open and read a book'],
  ['lm-card','📖','책별 읽기 방식','Reading formats'],
  ['lm-settings','⚙️','편집 화면 설정','Editor settings'],
  ['lm-translation','🌐','번역과 편집','Translation and editing'],
  ['lm-backup','💾','백업과 복구','Backup and recovery']
 ]
};
// Goal and result summaries are deliberately limited to the important
// workflows. Existing how-to text and examples stay in their original place.
const flows={
 'sloth-guide':[
  ['sloth-collect','지나간 사건을 기억에 남길 때','When you want to preserve past events','완료된 Scene은 Memory에, 현재 관계와 상태는 Nexus에 저장합니다.','Completed Scenes go into Memory; relationships and continuity go into Nexus.'],
  ['sloth-rp','저장한 기억을 다음 RP에서 불러올 때','When recalling memories in the next RP','Jev 사용 여부와 예산에 따라 아래 주입 확인 목록과 보고서가 바뀝니다.','The verified list and report below change according to Jev and the budget.'],
  ['sloth-verified','이번 답변에 어떤 기억이 들어갔는지 궁금할 때','When you want to see what entered the reply','발동 자체가 아니라 실제 주입이 확인된 로어를 읽습니다.','Read lore verified as inserted, not merely activated.'],
  ['sloth-library','이번 RP에 들어오지 않은 기억도 읽고 싶을 때','When you want to read even memories not recalled','서재의 저장 기록은 이번 RP의 주입 여부와 별개입니다.','Stored library records are independent of whether they entered this RP.']
 ],
 'memory-books':[
  ['preview-memory-settings','어떤 책에 기억을 저장할지 처음 정할 때','When choosing where to store memories','두 책이 연결되며, 없는 책은 첫 수집 저장 때 만들 수 있습니다.','Link two books; missing books can be created on the first saved collection.'],
  ['preview-memory-collect','지나간 사건을 기억으로 남기고 싶을 때','When preserving events that have happened','검토 후 저장하면 기억이 갱신됩니다. 취소하면 기억과 Hide는 그대로입니다.','Save after review to update memories. Cancel leaves memories and Hide unchanged.'],
  ['preview-memory-review','수집한 내용이 맞는지 저장 전에 확인할 때','When checking a collection before saving','Nexus와 Scene의 내용을 확인하고 저장하거나 취소합니다.','Review Nexus and Scene content, then save or cancel.'],
  ['preview-memory-workshop','쌓인 기억을 읽거나 정리하고 싶을 때','When inspecting or maintaining stored memories','필요한 작업만 골라 실행하고 변경안을 검토합니다.','Choose only the required operation and review its proposals.'],
  ['preview-memory-retcon','기존 설정이나 사건을 바꾸거나 시간을 건너뛸 때','When changing story facts, events or time','선택한 기억만 수정합니다. 채팅 원문은 그대로 남습니다.','Only selected memories change. The source chat stays intact.']
 ],
 'lorebook-ordering':[
  ['stlo-budget','로어북 때문에 RP 컨텍스트가 너무 커질 때','When lorebooks consume too much RP context','책마다 처리 우선순위와 최대 주입량을 정합니다. Jev 없이도 사용합니다.','Set processing priority and a cap per book, even without Jev.'],
  ['stlo-connection','장면에 어울리는 기억을 AI로 골라내고 싶을 때','When you want AI to select relevant memories','현재 캐릭터에서 Jev를 사용할지 정하고 연결을 설정합니다.','Choose whether Jev runs for this character and configure its connection.'],
  ['stlo-injection','Jev가 읽는 범위와 RP에 넣는 양을 조절할 때','When adjusting Jev review scope and injection','읽기 범위와 읽기 방식, 전문 기준 주입 예산을 따로 정합니다.','Set review scope, reading method and full-text injection budget separately.'],
  ['stlo-report-jev','저장한 기억이 왜 선택되거나 제외됐는지 궁금할 때','When investigating selected or rejected memories','판정 결과, 예산 사용량과 실제 발동 근거를 확인합니다.','Inspect decisions, budget usage and activation evidence.']
 ],
 'worldinfo-info':[
  ['wii-chat','RP 답변을 받고 어떤 로어가 들어갔는지 궁금할 때','When checking lore after an RP reply','책 버튼의 숫자는 실제 주입이 확인된 항목 수입니다.','The book badge counts verified inserted entries.'],
  ['wii-reasons','로어에 설정한 발동 방식과 실제 이유가 다른지 궁금할 때','When stored activation mode and actual reason may differ','제목을 열어 기록된 실제 발동 근거를 확인합니다.','Open a title to inspect the recorded activation cause.'],
  ['wii-translation','번역해 둔 기억을 읽거나 서재에서 열고 싶을 때','When reading saved translations or using the library','기존 번역을 읽는 데 새 번역 요청은 필요하지 않습니다.','Reading saved translations requires no new translation request.'],
  ['preview-wii-insight','이번 요청의 주입 결과를 자세히 확인할 때','When inspecting the latest request in detail','주입 확인, 미주입 확인, 미확인을 구분해서 읽습니다.','Distinguish verified insertion, verified omission and unverified entries.']
 ],
 'lore-manager':[
  ['preview-library-theme','독립 서재를 내 취향대로 꾸미고 싶을 때','When personalizing the independent library','테마를 바꾸어도 저장된 로어와 책별 읽기 방식은 유지됩니다.','Changing the theme preserves stored lore and reading formats.'],
  ['preview-library-shelf','저장한 기억과 세계관을 다시 읽고 싶을 때','When revisiting memories and world settings','책을 열어 읽고, 서가로 돌아와 이어 읽을 수 있습니다.','Open and read a book, then resume from the shelf.'],
  ['lm-translation','저장한 원문을 다른 언어로 읽고 싶을 때','When reading stored text in another language','원문 자동 반영을 끄면 번역을 고쳐도 원문과 호출 키워드는 유지됩니다.','With original sync off, translated edits leave original text and trigger keywords unchanged.'],
  ['lm-backup','책을 크게 수정하거나 버전을 교체하기 전','Before major edits or an update','원본 로어북과 번역 기록의 백업은 별도로 확인합니다.','Check backups of source lorebooks and translations separately.']
 ]
};
// Section-level subdivisions, never reordering any feature.
const subdivisions={
 'memory-books':[
  ['preview-memory-overview','01','기억 확인과 설정 정리','Inspect and clean facts'],
  ['preview-memory-retcon','02','이야기 설정 바꾸기','Revise the story'],
  ['preview-memory-scene-merge','03','Scene 정비','Scene maintenance'],
  ['preview-memory-inject','04','기억 주입 방식 변경','Change recall modes'],
  ['preview-memory-undo-collect','05','되돌리기와 수집 범위','Undo and collection ranges']
 ],
 'lore-manager':[
  ['lm-card','01','책의 기본 읽기 방식','Main reading formats'],
  ['lm-contents','02','목차와 메모리 열람','Contents and memory reading'],
  ['lm-reader','03','개별 기록 열람·수정','Read and edit entries'],
  ['lm-translation','01','번역 설정과 AI 작업','Translation and AI operations'],
  ['lm-integrated','02','통합 편집 화면','Integrated editor'],
  ['lm-tokens','03','저장 분량 확인','Stored token totals'],
  ['lm-backup','01','백업과 복원','Backup and restore'],
  ['lm-export','02','내보내기와 초기화','Export and reset']
 ]
};
// Only ancillary technical information is folded. Operational cautions,
// comparisons, request examples, defaults and restore warnings stay visible.
const technical={
 'memory-books':[
  ['preview-memory-prompts','.mb-note-group',3],
  ['preview-memory-stats','.mb-note-group',2]
 ],
 'lorebook-ordering':[
  ['stlo-adaptive','.sg-note-group',1],
  ['stlo-report-jev','.sg-note-group',2]
 ]
};
const sectionIntro={
 'memory-books':[
  ['처음 한 번만 설정하면 됩니다. 책과 모드를 정한 다음 수집에 사용할 AI를 설정하세요.','Set up once. Choose the books and mode, then the collection AI.'],
  ['저장할 기억의 형태와 나중에 불러오는 방식을 정합니다.','Choose how memories are written and recalled.'],
  ['평소에는 RP를 하다가 필요한 구간을 수집하고, 결과를 확인한 뒤 저장하면 됩니다.','During RP, collect the needed range, review the result and save.'],
  ['RP 도중 기억을 자동으로 수집하고 싶다면 사용하세요. 수동 수집만으로도 충분하면 끄고 사용해도 됩니다.','Enable this to collect memories automatically during RP. Leave it off if manual collection is enough.'],
  ['일기, 명대사 등 원하는 기록을 일반 기억 수집과 별도로 남깁니다. 자동 수집을 켜지 않아도 사용할 수 있습니다.','Keep diaries, memorable quotes and other records separately from ordinary memory collection. Side Prompts can run with automatic memory collection off.'],
  ['인물 정보가 많다면 별도 NPC 책을 연결하거나 정리합니다.','Connect or organize a separate NPC book when you have many character records.'],
  ['평소에는 열 필요가 없어요. 기억을 확인하거나 바꾸고 싶을 때 필요한 기능을 고르세요.','Open only when you need to inspect or change memories.'],
  ['고급 설정을 열면 별도 창이 뜹니다. AI 설정, 기억 관리, 표시 및 알림, 디버그 탭에서 원하는 항목을 찾으세요.','Advanced settings opens a separate window with AI, Memory, Display and Debug tabs.'],
  ['저장 결과, AI 사용량과 복구 상태를 확인합니다.','Inspect saved results, AI usage and recovery.']
 ],
 'lorebook-ordering':[], // the existing, approved native-tab introductions stay
 'worldinfo-info':[
  ['평소 RP 답변이 끝나면 책 버튼을 열어 실제 주입 확인 목록을 봅니다.','After a normal RP reply, open the book for the verified list.'],
  ['저장된 로어의 전문과 기록된 발동 이유를 읽습니다.','Read stored full text and recorded activation evidence.'],
  ['내가 보기 편한 위치와 목록 표시 방식만 바꾸면 됩니다.','Choose a convenient location and list display.'],
  ['단순 발동과 실제 주입은 다릅니다. 아래에서 세 가지 상태와 토큰을 확인하세요.','Activation and actual insertion are different. Inspect the three states and token totals below.'],
  ['키워드나 재귀 때문에 로어가 발동한 이유를 더 자세히 확인합니다.','Inspect recorded keyword and recursion matches.'],
  ['문제가 생겼을 때만 로그를 열어 복사하세요.','Open and copy logs only when troubleshooting.']
 ],
 'lore-manager':[
  ['서재의 모양부터 골라 보세요. 네 가지 테마에서 같은 책을 열 수 있습니다.','Choose the look first. All four themes can open the same books.'],
  ['테마를 골랐다면 책을 열고, 원하는 기록을 검색하거나 즐겨찾기합니다.','After choosing a theme, open a book, search or mark favorites.'],
  ['같은 책도 내용에 맞게 카드, 사건 기록, 백과사전, 인물록으로 읽을 수 있어요.','Read the same book in card, memory, encyclopedia or people format.'],
  ['독립 서재만 쓴다면 원래 편집 화면을 유지해도 됩니다.','Keep the native editor if you only want the independent library.'],
  ['읽기와 별개로 저장 번역, AI 수정, 일괄 편집을 관리합니다.','Manage saved translation, AI editing and bulk operations separately from reading.'],
  ['책을 수정하거나 업데이트하기 전에 어떤 기록을 백업할지 확인하세요.','Before editing or updating, check which records to back up.']
 ]
};
const exampleSelector='.mb-guide-example,.sg-example,.wi-doc-example,.lm-guide-example,.sl-example';
const panelSelector='[data-memory-preview],[data-stlo-preview],[data-wii-preview],iframe[data-lm-preview],iframe[data-sloth-lm],[data-sloth-library]';
const notesSelector='.mb-guide-notes,.sg-notes,.suite-guide-notes';
const sectionSelector={
 'memory-books':'.mb-manual-section',
 'lorebook-ordering':'.sg-tab-section',
 'worldinfo-info':'.wi-doc-section',
 'lore-manager':'.suite-guide-section',
 'sloth-guide':'.sl-section'
};
function foldGroup($,group,lang){
 const title=group.children('.mb-note-title,.sg-note-title').first();
 if(!title.length)return;
 const fold=$('<details class="suite-tech-detail"><summary></summary><div class="suite-tech-body"></div></details>');
 fold.find('summary').append(title.children().length?title.children():title.text());
 title.remove();
 fold.find('.suite-tech-body').append(group.contents());
 group.append(fold);
}
function makeThemeComparison($,lang){
 const ids=['mac','blackberry','ebook','antique'];
 const titles=lang==='ko'?['🍎 맥북','🌙 블랙베리','📖 E북','🕰️ 클래식']:['🍎 MacBook','🌙 BlackBerry','📖 E-book','🕰️ Classic'];
 const panes=ids.map(id=>$('iframe[data-lm-preview="'+id+'"]').closest('.lm-guide-example'));
 if(panes.some(x=>x.length!==1)||!panes.every(x=>x.parent()[0]===panes[0].parent()[0]))throw Error('Library theme comparison boundaries');
 for(let i=1;i<panes.length;i++)if(panes[i-1].next()[0]!==panes[i][0])throw Error('Theme previews no longer contiguous');
 const cmp=$('<div class="suite-theme-compare" data-suite-theme-compare></div>');
 const nav=$('<div class="suite-theme-tabs" role="tablist" aria-label="'+(lang==='ko'?'독립 서재 테마 비교':'Compare library themes')+'"></div>');
 const panesHost=$('<div class="suite-theme-panes"></div>');
 cmp.append(nav,panesHost);
 panes[0].before(cmp);
 ids.forEach((id,i)=>{
  const pane=panes[i],anchor=pane.attr('id');
  nav.append('<button type="button" role="tab" data-guide-theme="'+id+'" id="guide-theme-tab-'+id+'" aria-controls="'+escapeHtml(anchor)+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+escapeHtml(titles[i])+'</button>');
  pane.attr({'data-guide-theme-pane':id,role:'tabpanel','aria-labelledby':'guide-theme-tab-'+id});
  panesHost.append(pane);
 });
}
export function suiteReading($,slug,lang){
 if(!suiteSlugs.has(slug))return;
 const ko=lang==='ko',t=(a,b)=>ko?a:b,e=escapeHtml;
 const panels=()=>$(panelSelector).toArray().map(n=>$(n).attr('data-memory-preview')??$(n).attr('data-stlo-preview')??$(n).attr('data-wii-preview')??$(n).attr('data-lm-preview')??$(n).attr('data-sloth-lm')??'library');
 const beforePanels=panels();
 const noteSnapshot=$(notesSelector).toArray().map(n=>({n,text:$(n).text().replace(/\s+/g,'')}));
 $(exampleSelector).addClass('suite-reading-feature');
 $(notesSelector).addClass('suite-reading-notes');
 $(sectionSelector[slug]).addClass('suite-chapter');
 // Compact action navigation at the start of the guide, without replacing TOC.
 const links=nav[slug].map(([id,icon,k,en])=>{
  if(!$('[id="'+id+'"]').length)return null;
  return '<a href="#'+id+'"><span aria-hidden="true">'+icon+'</span><span>'+e(t(k,en))+'</span><span aria-hidden="true" class="suite-jump-arrow">›</span></a>';
 }).filter(Boolean);
 if(links.length<3)throw Error('Missing guide navigation targets '+slug);
 const jump='<nav class="suite-jump" aria-label="'+t('필요한 기능으로 바로가기','Jump to a task')+'"><strong>'+t('필요한 기능으로 바로가기','Jump to a task')+'</strong><div>'+links.join('')+'</div></nav>';
 if(slug==='sloth-guide')$('.sl-intro').after(jump);
 else $(exampleSelector).first().before(jump);
 const chapters=$(sectionSelector[slug]);
 const intros=sectionIntro[slug]||[];
 if(intros.length&&chapters.length!==intros.length)throw Error('Guide chapter count changed '+slug+': '+chapters.length);
 intros.forEach(([k,en],i)=>chapters.eq(i).children('h3').first().after('<p class="suite-chapter-intro">'+e(t(k,en))+'</p>'));
 // The integration guide already has an overview and a stateful daily demo.
 // Label the two phases without adding new interactions or preconditions.
 if(slug==='sloth-guide'){
  $('#sloth-install').before('<div class="suite-phase-note"><strong>'+t('설정은 처음 한 번','Set up only once')+'</strong><p>'+t('이미 설치하고 설정했다면 아래의 평소 RP 사용법으로 바로 이동하세요.','Already installed and configured? Jump straight to the everyday RP workflow.')+' <a href="#preview-sloth-workflow">'+t('RP 예시 보기','Open RP example')+' ›</a></p></div>');
  $('#sloth-collect-step').before('<div class="suite-phase-note"><strong>'+t('평소에는 이 순서','Everyday workflow')+'</strong><p>'+t('기억 수집 → 다음 RP → 실제 주입 확인 → 서재 열람. 원하는 단계부터 눌러도 됩니다.','Collect → next RP → inspect insertion → read in the library. Start at any step.')+'</p></div>');
 }
 for(const [id,k,en,rk,re] of flows[slug]||[]){
  const q=$('[id="'+id+'"]').filter(exampleSelector).first();
  if(!q.length)continue;
  const hint=q.children('.mb-guide-hint,.sg-hint,.suite-guide-hint').first();
  const panel=q.children(panelSelector).first();
  if(!hint.length||!panel.length)continue;
  q.addClass('suite-key-workflow');
  hint.before('<p class="suite-purpose">'+e(t(k,en))+'</p>');
  hint.addClass('suite-step-hint');
  panel.after('<div class="suite-outcome"><strong>'+t('결과','Result')+'</strong><span>'+e(t(rk,re))+'</span></div>');
 }
 for(const [id,num,k,en] of subdivisions[slug]||[]){
  const q=$('[id="'+id+'"]').filter(exampleSelector).first();
  if(q.length)q.before('<div class="suite-subsection" role="heading" aria-level="4"><span aria-hidden="true">'+e(num)+'</span><strong>'+e(t(k,en))+'</strong></div>');
 }
 for(const [id,selector,index] of technical[slug]||[]){
  const g=$('[id="'+id+'"]').find(selector).eq(index);
  if(g.length)foldGroup($,g,lang);
 }
 // Use actual evidence labels rather than color alone. Keep all text visible.
 if(slug==='worldinfo-info'||slug==='sloth-guide'){
  $('.suite-option').each((_,n)=>{
   const q=$(n),label=q.children('strong').first().text().trim();
   const state=/^(주입 확인|Verified insertion)$/i.test(label)?'yes':/^(미주입 확인|Verified omission)$/i.test(label)?'no':/^(주입 여부 미확인|Unverified insertion)$/i.test(label)?'unknown':'';
   if(state)q.attr('data-suite-evidence',state);
  });
 }
 if(slug==='lore-manager')makeThemeComparison($,lang);
 if(JSON.stringify(beforePanels)!==JSON.stringify(panels()))throw Error('Guide preview order changed '+slug);
 for(const {n,text} of noteSnapshot)if($(n).text().replace(/\s+/g,'')!==text)throw Error('Guide explanation changed '+slug);
 $.root().append('<link rel="stylesheet" href="../assets/suite-reading.css?v=panels490"><script defer src="../assets/suite-reading.js?v=reading1"></script>');
}
