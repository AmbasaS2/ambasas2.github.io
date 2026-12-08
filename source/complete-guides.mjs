// Source-backed editorial additions. The guide text remains the authority.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function completeGuides($,d,l){
 const ko=l==='ko',t=(k,en)=>ko?k:en;
 const inserted=new Set();
 function add(match,id,title,desc){
  const h=$('h2,h3,h4,p.subsection-label,p.callout-heading').filter((_,n)=>match.test($(n).text().trim())).first();
  if(!h.length)return false;
  let at=h;
  if(/Quick start|간단 사용 설명/i.test(h.text())){const n=h.next();if(n.is('aside,blockquote,p,ol,ul'))at=n;}
  at.after('<section class="guide-showcase completed-showcase" aria-label="'+esc(title)+'"><header class="showcase-title"><strong>'+esc(title)+'</strong><small>'+t('직접 체험','Try it')+'</small></header><div data-complete="'+id+'"></div><p class="showcase-note">'+esc(desc||t('예시 데이터만 사용합니다. 실제 실리태번 설정이나 기록은 변경되지 않습니다.','Sample data only. No SillyTavern settings or records are changed.'))+'</p></section>');
  inserted.add(id);return true;
 }
 function removeImages(id,pattern){if(!inserted.has(id))return;
  $('img').each((_,n)=>{const q=$(n),src=q.attr('src')||'',alt=q.attr('alt')||'';if(!pattern.test(src+' '+alt))return;
   const fig=q.closest('figure');if(fig.length){fig.remove();return;}
   const a=q.closest('a.image-link');if(a.length){const p=a.closest('p');if(p.length&&p.find('img').length===1&&p.text().trim().length===0)p.remove();else a.remove();}else q.remove();
  });
 }
 function removeDemo(id){$('[data-demo="'+id+'"]').remove();}
 function removeSettings(id){const p=$('[data-settings="'+id+'"]');const fold=p.closest('.settings-fold');if(fold.length)fold.remove();else p.remove();}
 if(d.slug==='phrase-desk'){
  add(/메시지 번역하기|Translate messages/i,'pd-chat',t('채팅에서 번역하기','Translate in chat'),t('원문·번역 전환과 뜻 블러, 주석을 체험합니다. 번역은 미리 작성된 문장을 사용합니다.','Try original/translation switching, blurred meanings and notes with prepared translations.'));
  add(/입력창 번역과 교정|Composer translation and correction/i,'pd-composer',t('입력창 번역과 입력 교정','Composer translation and correction'),t('예시 문장의 교정 결과입니다. 실제 AI 요청은 없습니다.','Prepared correction examples. No AI calls.'));
  add(/표현 저장과 표현 노트|Saving expressions and using the Phrase Notebook/i,'pd-notebook',t('표현 노트','Phrase Notebook'));
  add(/AI 어휘 교정과 반복 표현 찾기|AI vocabulary enrichment and recurring expressions/i,'pd-vocabulary',t('어휘 교정 및 반복 표현 찾기','Vocabulary enrichment and recurring expressions'),t('미리 작성한 후보를 선택해 저장하는 예시입니다.','Select and save prepared candidates.'));
  add(/쪽지 시험과 AI 답변 연습|Vocabulary quizzes and AI answer practice/i,'pd-study',t('쪽지 시험 및 답변 연습','Vocabulary quiz and answer practice'),t('시험은 실제로 채점합니다. AI 답변 연습은 준비된 예시 질문과 해설만 표시합니다.','Quiz answers are graded locally. Writing practice displays prepared examples only.'));
  add(/학습 달력|Learning calendar/i,'pd-calendar',t('학습 달력','Learning calendar'));
  if(inserted.has('pd-chat')){removeDemo('study');removeImages('pd-chat',/phrase-desk-00[6-9]-|phrase-desk-01[01]-|(?:\d+-)?n(?:06|07|08|09|10|11)\.webp/i);}
  if(inserted.has('pd-composer')){removeSettings('phrase-correction');removeImages('pd-composer',/phrase-desk-01[24]-|(?:\d+-)?n(?:12|14)\.webp/i);}
  if(inserted.has('pd-notebook')){removeSettings('phrase-notebook');removeImages('pd-notebook',/phrase-desk-018-|phrase-desk-019-|n18\.webp|note-card-detail/i);}
  removeImages('pd-vocabulary',/phrase-desk-02[01]-|(?:\d+-)?n(?:19|20)\.webp/i);
  removeImages('pd-study',/phrase-desk-02[234]-|(?:\d+-)?n(?:21|22|23)\.webp/i);
  // Keep the user's distinctive calendar screenshot and its caption, plus actual Aa placement screenshots.
 }
 if(d.slug==='folio'){
  add(/간단 사용 설명|Quick start/i,'folio-shelf',t('Folio 캐릭터 서가','Folio character shelf'),t('가상 캐릭터로 검색, 태그, 정렬, 메모, 채팅 서랍과 기기별 배치를 체험합니다.','Try search, tags, sorting, notes, chat drawers and device layouts with fictional characters.'));
  if(inserted.has('folio-shelf')){removeDemo('folio-layout');removeSettings('folio-settings');removeImages('folio-shelf',/folio-00[3-8]-|03-list-view|04-character-sort|05-chat-drawer|06-chat-sort|07-chat-actions|08-portrait-and-memo/i);}
 }
 if(d.slug==='lorebook-ordering'){
  add(/로어북마다 예산 정하기|Set a budget for each lorebook/i,'stlo-budget',t('로어북 예산 관리기','Lorebook Budget Management'),t('책별 설정을 조작하는 예시입니다. 실제 주입 판정이나 AI 요청을 실행하지 않습니다.','Adjust per-book settings. No actual injection decisions or AI calls.'));
  add(/Jev 연결하기|Connect Jev/i,'stlo-jev',t('Jev 호출 설정','Jev recall settings'));
  add(/호출 결과 확인하기|Check recall results/i,'stlo-report',t('검색 결과','Search results'),t('Jev 판정, 예산 보고서와 실제 주입 근거의 차이를 보여주는 예시 기록입니다.','Prepared reports demonstrate the distinction between Jev decisions, budgets and verified insertion.'));
  add(/Jev 고급 설정과 실제 판정 방식|Advanced Jev settings and how decisions/i,'stlo-tendency',t('Jev 판정 성향과 보너스','Jev tendencies and bonus'),t('설명서에 나온 식당 장면을 기준으로 작성한 예시입니다. 실제 AI가 고르는 개수는 일정하지 않습니다.','Illustrates the restaurant scene in the manual; actual AI selection counts are not fixed.'));
  if(inserted.has('stlo-budget')){removeDemo('budget');removeSettings('stlo-settings');removeImages('stlo-budget',/lorebook-ordering-00[234]-|budget-manager|always-on-settings|budget-modes/i);}
  removeImages('stlo-jev',/lorebook-ordering-00[678]-|jev-settings|jev-connection-methods|bonus\.svg/i);
  removeImages('stlo-report',/lorebook-ordering-00[9]-|lorebook-ordering-010-|jev-report-mobile|budget-report-mobile/i);
 }
 if(d.slug==='worldinfo-info'){
  add(/간단 사용 설명|Quick start/i,'wii-reader',t('책 버튼과 로어 열람창','Book button and lore reader'),t('책 버튼을 누르고 항목을 열어 실제 발동 이유와 저장된 본문을 확인하는 예시입니다.','Open the book, inspect entries and their recorded activation reasons.'));
  add(/대체 뭐가 얼마나 들어갔지|So what actually went in/i,'wii-insight',t('로어 인사이트','Lore Insight'),t('예시 보고서입니다. 주입 확인, 미주입 확인, 주입 미확인을 분리합니다.','Sample report. Verified insertion, verified omission and unverified inclusion are distinct.'));
  if(inserted.has('wii-reader')){removeSettings('worldinfo-settings');removeImages('wii-reader',/worldinfo-info-00[235]-|docked-lore-mobile|lore-reader-mobile-wide|message-count-mobile-wide/i);}
  if(inserted.has('wii-insight')){removeDemo('insertion');removeImages('wii-insight',/worldinfo-info-006-|lore-insight-mobile-wide/i);}
 }
 if(d.slug==='lore-manager'){
  add(/서재 열고 책 고르기|Open the library and choose a book/i,'library-shelf',t('독립 서재','Lorebook library'),t('가상 로어북을 검색하고 책을 열어 읽기 방식과 서재 테마를 변경합니다.','Search sample lorebooks, open a book and switch reading modes and library themes.'));
  add(/책마다 어울리는 읽기 방식|Choose a reading format/i,'library-reading',t('원문과 번역문 열람 및 편집','Read and edit original / translated lore'));
  add(/번역, 일괄 편집, 토큰 통계|Translation, bulk editing and token statistics/i,'library-bulk',t('번역 및 일괄 편집','Translation and bulk editing'),t('변경은 예시 항목에만 적용합니다. AI 번역은 미리 작성한 번역을 사용합니다.','Changes apply only to sample entries. Translation uses prepared text.'));
  add(/로어북과 번역 백업하기|Back up lorebooks and translations/i,'library-backup',t('백업과 원본 내보내기','Backup and original export'));
  if(inserted.has('library-shelf')){removeDemo('library');removeImages('library-shelf',/lore-manager-00[12]-|shelf-mac\.webp|library-settings\.webp/i);}
  if(inserted.has('library-reading')){removeSettings('library-reading');removeImages('library-reading',/lore-manager-00[3-9]-|lore-manager-01[01]-|reading-general|memory-format|reading-world|reading-people|memory-timeline-detail|memory-continuous|memory-page|library-reader(?:-menu)?\.webp/i);}
  add(/로어북 서재 꾸미기|Decorate your lore library/i,'library-theme',t('서재 테마 선택','Choose the library theme'),t('테마를 바꾸고 책을 열거나 최소화해 각 테마의 화면을 비교합니다.','Switch themes, open books, and minimize the library to compare appearances.'));
  removeImages('library-backup',/lore-manager-023-|data-settings\.webp/i);
 }
 if(d.slug==='sloth-guide'){
  add(/평소 롤플할 때는 이렇게|Now go roleplay/i,'sloth-workflow',t('기억 수집부터 열람까지','From collection to reading'),t('같은 예시 사건으로 네 확장의 역할을 이어서 체험합니다. 모든 연동은 선택 사항입니다.','Follow one sample event through the four extensions. All integrations are optional.'));
  add(/각 확장에서 확인할 수 있는 토큰 정보|Which number should I look at/i,'sloth-metrics',t('네 종류의 토큰 수치','Four different token measures'),t('서로 다른 집계 범위를 보여주는 예시 수치입니다.','Illustrative counts with different measurement scopes.'));
  if(inserted.has('sloth-workflow'))removeDemo('workflow');
  removeImages('sloth-metrics',/sloth-guide-024-|ui-four-metrics/i);
 }
 // Remove empty image-only wrappers, not captions, setup instructions, or warning blocks.
 $('figure').each((_,n)=>{const q=$(n);if(!q.find('img').length&&!q.text().trim())q.remove()});
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('img,input,a,button,svg').length&&!q.closest('.settings-preview,.demo,.guide-showcase').length)q.remove()});
 // Collapse only technical detail already identified by the author as optional, and leave actual screenshots in the page.
 // Convert explicit in-guide step headings to a more legible outline while retaining IDs/content.
 $('section.guide-section').each((_,n)=>{const q=$(n);const h=q.children('h2,h3').first();if(h.length)q.addClass('structured-guide-section')});
}
