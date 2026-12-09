// Shared reading layer for the original four extensions.
// Keep the real contextual preview nodes and all existing explanatory text.
export const originalSlugs=['konggomul-talk','folio','map','phrase-desk'];
const config={
 'konggomul-talk':{
  example:'.kg-example',panel:'data-kong-preview',chapter:'.kg-guide-section',notes:'.kg-notes',hint:'.kg-instruction',prefix:'kong-',
  nav:[
   ['opening','💬','콩톡 열기','Open Konggomul Talk'],['roles','🏠','방과 역할','Rooms and roles'],['guest','🛎️','게스트톡','Guest Talk'],['group','👥','그룹톡','Group Talk'],['chat','✉️','대화와 수정','Chat and edit'],['context','🧠','참고할 맥락','Referenced context'],['appearance','🎨','화면 꾸미기','Appearance'],['backup','💾','저장과 백업','Storage and backup']
  ],
  chapters:[
   ['💬','저장된 방을 열고 플로팅과 도킹 중 편한 방식을 선택하세요.','Open a saved room and choose floating or docked layout.'],
   ['🏠','방마다 원하는 역할을 정해 대화할 수 있어요.','Choose a role for each separate room.'],
   ['🛎️','현재 RP 캐릭터가 아닌 상대와 따로 이야기할 때 사용합니다.','Invite a character other than the current RP partner.'],
   ['👥','여러 캐릭터와 함께 이야기할 때 사용합니다.','Bring several characters into a conversation.'],
   ['✉️','평소에는 메시지를 보내고 필요한 답변만 수정하면 됩니다.','Send messages normally and edit replies as needed.'],
   ['🧠','메인 RP와 콩톡방에서 읽을 맥락을 조절합니다.','Adjust how much main RP and room context to include.'],
   ['🎨','말투, 답변 길이, 언어와 화면을 설정합니다.','Customize voice, reply length, language and appearance.'],
   ['💾','기록을 백업하거나 정리할 때만 확인하세요.','Use these controls when backing up or clearing records.']
  ],
  flows:[
   ['opening','RP 도중 캐릭터와 따로 대화하고 싶을 때','When starting a separate conversation during RP','홈에서 저장된 방을 열거나 새 방을 만듭니다.','Open a saved room or create a new one from Home.'],
   ['dock','메인 RP를 보면서 콩톡을 사용하고 싶을 때','When using Kongtalk alongside the main RP','플로팅으로 바꿔도 마지막 도킹 위치는 기억합니다.','The last dock position survives a switch to floating.'],
   ['guest','다른 캐릭터에게 말을 걸고 싶을 때','When inviting a different character','초대한 캐릭터의 성격과 말투로 별도 대화를 진행합니다.','The invited character speaks in their own voice in a separate room.'],
   ['group','여러 친구와 단체 대화를 하고 싶을 때','When chatting with several friends','한 API 요청으로 참여자들의 발언을 만들어 순서대로 표시합니다.','One API request generates contributions for sequential display.'],
   ['message','답변을 수정하거나 다시 생성하고 싶을 때','When editing or regenerating replies','개인톡 AI 답변은 이전 버전을 보존하고 새 스와이프를 추가합니다.','Personal AI replies keep the previous version and add a swipe.'],
   ['context','RP 상황을 얼마나 참고할지 정할 때','When adjusting referenced context','최근 RP 범위와 현재 방의 기억 범위는 별개입니다.','Recent RP and room memory are separate ranges.']
  ],
  phases:[['context','⚙️','필요할 때 조절하는 설정','Settings to adjust when needed']]
 },
 'folio':{
  example:'.fg-example',panel:'data-folio-preview',chapter:'.fg-guide-section',notes:'.fg-notes',hint:'.fg-hint',prefix:'folio-',
  nav:[
   ['home','🗂️','메인 화면','Welcome screen'],['filter','🔍','캐릭터 찾기','Find characters'],['drawer','💬','채팅 열기','Open chats'],['memo','📝','메모와 고정','Notes and pins'],['character-manage','👤','캐릭터·페르소나 관리','Manage characters and personas'],['shared-management','🌐','시트 공통 기능','Shared sheet features'],['appearance','🎨','카드 꾸미기','Customize cards'],['settings','⚙️','공통·기기별 설정','Common and device settings'],['recent','⚡','Recent Chats 설정','Recent Chats settings']
  ],
  chapters:[
   ['🗂️','채팅을 선택하지 않은 메인 화면에서 캐릭터를 고릅니다.','Choose a character from the welcome screen.'],
   ['🔎','검색과 태그로 목록을 좁힌 뒤 원하는 방식으로 정렬합니다.','Narrow the list with search and tags, then sort it.'],
   ['💬','초상화를 눌러 캐릭터의 채팅 목록을 엽니다.','Open the selected character’s chat drawer.'],
   ['📝','자주 쓰는 인물을 고정하고 시트와 태그를 관리합니다.','Pin frequently used people and manage their sheets and tags.'],
   ['🧩','캐릭터 관리창과 페르소나 관리창 모두에서 원문·번역 전환과 멀티 아바타 연동을 사용할 수 있습니다. 멀티 아바타는 호환 확장을 설치한 경우에 이용할 수 있어요.','Both character and persona management support original/translation switching and Multi Avatar integration. Multi Avatar requires the compatible extension.'],
   ['🎨','PC와 모바일에 맞는 카드 모양과 글씨 크기를 정합니다.','Choose card layout and font size for each device.']
  ],
  flows:[
   ['home','실리태번을 열고 캐릭터를 바로 고르고 싶을 때','When choosing a character from the welcome screen','그리드와 목록을 바꾸고 페이지를 넘길 수 있어요.','Switch grid/list view and browse pages.'],
   ['filter','캐릭터가 많아 원하는 상대를 찾기 어려울 때','When finding a character in a large collection','선택한 태그를 모두 가진 캐릭터만 표시합니다.','Only characters with every selected tag appear.'],
   ['drawer','이전 채팅을 이어가거나 새 대화를 시작할 때','When resuming or starting a conversation','선택한 캐릭터의 채팅 제목만 검색하며, 고정 채팅이 먼저 나옵니다.','Search only that character’s titles; pinned chats appear first.'],
   ['memo','캐릭터 설정이나 AU를 구분하고 싶을 때','When distinguishing character settings or AUs','저장한 메모를 메인 화면 카드에서 읽습니다.','Read the saved note on the welcome-screen card.'],
   ['settings','PC와 모바일을 다르게 쓰고 싶을 때','When choosing different device layouts','기기별로 설정하며 세팅 데이터 정리는 공통 설정에만 있습니다.','Configure devices separately; clear saved data in Common settings only.']
  ],
  phases:[]
 },
 'map':{
  example:'.mg-example',panel:'data-map-preview',chapter:'.mg-guide-section',notes:'.mg-notes',hint:'.mg-hint',prefix:'map-',
  nav:[
   ['settings','⚙️','지도 설정','Map settings'],['board','🗺️','지도판 둘러보기','Explore the map'],['location','📍','장소·인물·퀘스트','Locations, people and quests'],['apply','📌','RP 반영하기','Apply to RP'],['discover','✨','새로운 발견','Discoveries'],['search-person','🔍','인물·장소 검색','Search people and places'],['notebook','📒','수첩과 추적','Notebook and tracking'],['recovery','↩️','갱신과 복구','Refresh and restore']
  ],
  chapters:[
   ['⚙️','지도 요청에 사용할 연결과 화면을 먼저 설정합니다.','Choose the map connection and appearance.'],
   ['🗺️','저장된 지도를 열거나 최근 RP를 바탕으로 새 지도를 생성합니다.','Reopen a saved map or generate one from recent RP.'],
   ['🧭','지도판에서 장소, 인물, 발견 표시를 확인합니다.','Inspect locations, people and discovery markers.'],
   ['📍','궁금한 장소나 인물, 퀘스트를 자세히 살펴봅니다.','Inspect details of locations, people and quests.'],
   ['📌','마음에 드는 정보만 RP에 반영하거나 수첩에 남깁니다.','Apply chosen information to RP or save it in the notebook.'],
   ['✨','주변에서 새로운 사건이나 장소를 찾고 싶을 때 사용합니다.','Explore when looking for new events and places.'],
   ['🔍','지도에 없는 인물이나 필요한 장소를 검색합니다.','Search for missing people or places.'],
   ['📒','저장한 기록을 읽거나 추적 중인 인물의 동선을 봅니다.','Revisit records and inspect tracked movements.'],
   ['↩️','RP가 진행된 후 지도를 갱신하거나 직전 지도를 복구합니다.','Update the map as RP progresses or restore the previous map.'],
   ['💡','생성한 정보 중 필요한 것만 RP에 활용하세요.','Use only the generated information you want in RP.']
  ],
  flows:[
   ['opening','RP 주변에서 무슨 일이 일어나는지 궁금할 때','When inspecting what is happening around the RP','기존 지도가 있으면 열고, 없을 때만 생성합니다.','Reopen an existing map; generate only when needed.'],
   ['board','현재 장소 주변을 둘러보고 싶을 때','When exploring the surroundings','다른 장소를 눌러도 RP의 현재 위치는 바뀌지 않습니다.','Selecting another place does not move the RP characters.'],
   ['person','인물의 위치와 이유가 궁금할 때','When checking a character’s whereabouts','인물의 상세 정보를 읽고 지도에 표시하거나 추적합니다.','Read details, show the character on the map or track them.'],
   ['apply','지도에서 찾은 정보를 다음 RP에 쓰고 싶을 때','When using discovered information in the next RP','직접 반영한 정보만 RP에 들어갑니다. 수첩에만 넣으면 기록만 남아요.','Only applied information enters RP; notebook-only items remain records.'],
   ['notebook','이전에 발견하고 저장한 정보를 다시 보고 싶을 때','When revisiting earlier discoveries','기록을 읽고 반영 방식을 바꾸거나 삭제합니다.','Read records, change application mode or delete them.'],
   ['recovery','갱신한 지도를 이전 상태로 되돌리고 싶을 때','When restoring an earlier map','직전 지도를 복구해도 수첩과 RP 반영 정보는 유지됩니다.','Restoring the previous map preserves notebook and applied information.']
  ],
  phases:[['board','🗺️','평소 지도 사용법','Everyday map use'],['notebook','📒','기록 관리','Manage records']]
 },
 'phrase-desk':{
  example:'.pg-example',panel:'data-phrase-preview',chapter:'.pg-section',notes:'.pg-notes',hint:'.pg-hint',prefix:'phrase-',
  nav:[
   ['presets','⚙️','번역 방식 설정','Translation setup'],['message','🌐','메시지 번역','Translate messages'],['composer','✍️','입력 번역과 교정','Composer translation'],['selection','🔖','표현 저장','Save expressions'],['notebook','📓','표현 노트','Phrase Notebook'],['recurring','🔍','반복 표현 찾기','Recurring expressions'],['quiz','📝','쪽지 시험','Vocabulary quiz'],['practice','💬','AI 답변 연습','AI answer practice'],['calendar','📅','학습 달력','Learning calendar']
  ],
  chapters:[
   ['⚙️','RP에 사용할 언어와 번역 방식을 고릅니다.','Choose the languages and translation workflow.'],
   ['🌐','번역 엔진과 자동으로 번역할 대상을 정합니다.','Choose the translation engine and automatic targets.'],
   ['📖','번역문만 보거나 원문과 함께 읽는 방식을 고릅니다.','Choose translation-only or bilingual display.'],
   ['💬','답변 옆 지구본으로 번역하고 원문으로 돌아갑니다.','Use the globe to translate replies or return to the original.'],
   ['🙈','뜻을 가리거나 주석을 열며 표현을 익힙니다.','Study with hidden meanings and numbered notes.'],
   ['✍️','직접 쓴 문장을 번역하거나 전송 전에 교정합니다.','Translate your input or correct it before sending.'],
   ['⚙️','기본 번역이 맞지 않을 때 프롬프트를 조절합니다.','Adjust prompts when the default translation does not suit you.'],
   ['📓','마음에 드는 표현을 저장하고 학습 자료를 관리합니다.','Save useful expressions and manage learning material.'],
   ['🔍','비어 있는 어휘 정보를 채우거나 반복 표현을 찾습니다.','Fill missing vocabulary details or find recurring phrases.'],
   ['📝','저장한 표현으로 시험을 풀어 봅니다.','Test recall using saved expressions.'],
   ['💬','배운 표현을 직접 써 보고 이전 학습 기록을 확인합니다.','Practice using expressions and review earlier study records.'],
   ['📅','시험과 연습 기록을 달력에서 확인합니다.','Inspect quiz and practice activity on the calendar.']
  ],
  flows:[
   ['presets','외국어 RP를 어떤 방식으로 읽을지 정할 때','When deciding how to read foreign-language RP','선택한 사용 방식에 따라 설정과 채팅 표시가 함께 바뀝니다.','The selected workflow updates settings and chat display together.'],
   ['message','답변의 뜻을 확인하거나 다시 원문으로 읽고 싶을 때','When checking the meaning of a reply','원문과 번역을 전환합니다. 재번역이 실패해도 기존 번역을 유지합니다.','Toggle original and translation; a failed retranslation keeps the previous one.'],
   ['correction','외국어 문장을 보내기 전에 다듬고 싶을 때','When polishing a sentence before sending','원문과 추천문 중 무엇을 보낼지 고르고 표현을 저장할 수도 있습니다.','Choose which version to send and optionally save the expression.'],
   ['selection','RP에서 마음에 드는 표현을 발견했을 때','When finding an expression worth remembering','원문 표현을 저장하거나 자세한 설명을 확인합니다.','Save the original expression or inspect its explanation.'],
   ['enrich','어휘 카드의 뜻이나 설명이 비어 있을 때','When vocabulary cards have missing information','빈 항목만 채우고 기존 뜻과 메모를 유지합니다.','Fill missing fields without replacing existing meanings or notes.'],
   ['quiz','모아둔 표현을 얼마나 기억하는지 시험하고 싶을 때','When testing recall of saved expressions','난이도에 맞춰 문제를 풀고 채점합니다. 모델 API는 사용하지 않습니다.','Answer and grade questions without model API calls.'],
   ['practice','배운 표현을 직접 문장에 써 보고 싶을 때','When practicing an expression in your own reply','질문에 답하고 목표 표현을 사용했는지 확인합니다.','Answer a question and check whether you used the target expression.']
  ],
  phases:[['presets','🌐','번역하기','Translation'],['selection','📓','표현을 모으고 학습하기','Collect and study expressions']]
 }
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function originalReading($,slug,lang){
 const c=config[slug];if(!c)return;
 const t=(a,b)=>lang==='ko'?a:b,example=id=>$('['+c.panel+'="'+id+'"]').closest(c.example);
 const panels=()=> $('['+c.panel+']').toArray().map(n=>$(n).attr(c.panel));
 const before=panels(),notes=$(c.notes).toArray().map(n=>({n,text:$(n).text().replace(/\s+/g,'')}));
 const examples=$(c.example),chapters=$(c.chapter);
 if(chapters.length!==c.chapters.length)throw Error(slug+' chapter count '+chapters.length);
 examples.addClass('suite-reading-feature');
 chapters.addClass('suite-chapter');
 $(c.notes).addClass('suite-reading-notes').children('div').filter((_,n)=>$(n).children('strong').length>0).addClass('suite-note-group');
 const links=c.nav.map(([id,icon,k,en])=>{
  const target=example(id).attr('id')||$(c.chapter).filter('[id="'+c.prefix+id+'"]').attr('id');if(!target)throw Error(slug+' missing '+id);
  return '<a href="#'+esc(target)+'"><span aria-hidden="true">'+icon+'</span><span>'+esc(t(k,en))+'</span><span aria-hidden="true" class="suite-jump-arrow">›</span></a>';
 });
 examples.first().before('<nav class="suite-jump" aria-label="'+t('필요한 기능으로 바로가기','Jump to a task')+'"><strong>'+t('필요한 기능으로 바로가기','Jump to a task')+'</strong><div>'+links.join('')+'</div></nav>');
 chapters.each((i,n)=>{
  const q=$(n),h=q.children('h3').first(),[icon,k,en]=c.chapters[i];
  if(!/\p{Extended_Pictographic}/u.test(h.text()))h.prepend('<span class="suite-chapter-icon" aria-hidden="true">'+icon+'</span> ');
  h.after('<p class="suite-chapter-intro">'+esc(t(k,en))+'</p>');
 });
 for(const [id,k,en,rk,re] of c.flows){
  const q=example(id),hint=q.children(c.hint).first(),panel=q.children('['+c.panel+']').first();
  if(q.length!==1||hint.length!==1||panel.length!==1)throw Error(slug+' missing workflow '+id);
  q.addClass('suite-key-workflow');
  hint.before('<p class="suite-purpose">'+esc(t(k,en))+'</p>').addClass('suite-step-hint');
  panel.after('<div class="suite-outcome"><strong>'+t('결과','Result')+'</strong><span>'+esc(t(rk,re))+'</span></div>');
 }
 for(const [id,icon,k,en] of c.phases){
  const q=example(id).closest(c.chapter);
  if(q.length)q.before('<div class="suite-original-phase" role="heading" aria-level="2">'+icon+' '+esc(t(k,en))+'</div>');
 }
 // Split only plain-text notes into short paragraphs; preserve inline
 // formatting and all cautions. No simulator markup is modified.
 $('.kg-notes>p,.kg-key-notes>div>p').each((_,n)=>{
  const p=$(n);if(p.children().length)return;
  const parts=p.text().split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u);
  if(parts.length>1)p.replaceWith(parts.map(x=>'<p>'+esc(x)+'</p>').join(''));
 });
 // The technical implementation discussion is optional reading. Keep
 // installation, limitations, warnings and every interactive feature visible.
 if(slug==='folio'){
  const title=$('h2').filter((_,n)=>/^(메인을 들어엎는데 로딩 구동|How does Folio keep the welcome screen lightweight)/.test($(n).text())).first(),note=title.next('.fg-notes');
  if(!title.length||!note.length)throw Error('Folio technical explanation missing');
  const box=$('<details class="suite-tech-detail suite-standalone-detail"><summary></summary><div class="suite-tech-body"></div></details>');
  box.children('summary').text(title.text());title.before(box);box.find('.suite-tech-body').append(note);title.remove();
 }
 if(JSON.stringify(panels())!==JSON.stringify(before))throw Error(slug+' preview order changed');
 for(const {n,text} of notes)if($(n).text().replace(/\s+/g,'')!==text)throw Error(slug+' explanation changed');
 $.root().append('<link rel="stylesheet" href="../assets/suite-reading.css?v=reading1"><link rel="stylesheet" href="../assets/original-reading.css?v=1">');
}
