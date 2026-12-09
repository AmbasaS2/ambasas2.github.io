import {stloGuideCopy} from './stlo-guide-copy.mjs';
// STLO-only guide; contextual workspaces start with the corresponding native-style controls.
// Maintenance: this module is the canonical detailed manual. The local lorebook-ordering.ko.md
// and lorebook-ordering.readme.md are retained layout/image-manifest source snapshots, not live
// copies of the extension README. Do not replace them with the minimal README when updating it.
export function stloGuide($,l){
 const t=(a,b)=>l==='ko'?a:b,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const h=re=>$('h2,h3').filter((_,n)=>re.test($(n).text().trim())).first();
 const top=q=>{while(q.parent().length&&q.parent()[0].type!=='root')q=q.parent();return q};
 const manual=h(/사용 설명서|How to use/i),footer=h(/함께 쓰면 좋은 확장|Works well with/i);
 if(!manual.length||!footer.length)throw Error('STLO guide boundaries missing '+l);
 const a=top(manual),z=top(footer);if(a[0]===z[0])throw Error('STLO guide boundaries overlap');
 const panelIcons={"quick":"⚖️","budget":"🎚️","list":"📚","cap":"🧮","order":"🔢","protection":"🔵","book-jev":"🧠","vector":"🎯","group":"👥","connection":"🔌","injection":"📥","adaptive":"🔄","advanced":"⚙️","tendency":"🎁","partial":"✂️","prompts":"✍️","report-budget":"📊","report-jev":"🔎","debug":"🐞"};
 const structured=id=>!stloGuideCopy[id]?'':'<aside class="callout sg-notes sg-structured-notes">'+stloGuideCopy[id].map(([k,en,rows])=>'<div class="sg-note-group"><div class="sg-note-title"><strong>'+esc(t(k,en))+'</strong></div>'+rows.map(([lk,le,bk,be])=>lk?'<div class="sg-option"><strong class="sg-option-label">'+esc(t(lk,le))+'</strong><div class="sg-option-text">'+paragraphs(t(bk,be))+'</div></div>':'<div class="sg-note-paragraph">'+paragraphs(t(bk,be))+'</div>').join('')+'</div>').join('')+'</aside>';
 const ex=(id,title,ko,en)=>'<section class="sg-example" id="stlo-'+id+'">'+(id==='budget'?'<span id="preview-stlo-budget"></span>':id==='connection'?'<span id="preview-stlo-jev"></span>':'')+(title?'<h4 class="sg-feature-heading"><span class="sg-feature-icon" aria-hidden="true">'+esc(panelIcons[id])+'</span><span>'+esc(title.replace(/^🔵\s*/,''))+'</span></h4>':'')+'<p class="sg-hint">'+esc(t(ko,en))+'</p><div data-stlo-preview="'+id+'"></div>'+structured(id)+'</section>';
 const paragraphs=s=>(Array.isArray(s)?s:String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u)).map(x=>'<p>'+esc(x)+'</p>').join('');
 const notes=(...items)=>'<aside class="callout blue_bg sg-notes">'+items.map(([a,b])=>'<div><strong>'+esc(a)+'</strong>'+paragraphs(b)+'</div>').join('')+'</aside>';
 const sec=(title,body)=>'<section class="guide-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
 const tabSection=(id,title,intro,body)=>'<section class="guide-section sg-tab-section" data-stlo-guide-tab="'+id+'"><h3>'+esc(title)+'</h3><div class="sg-tab-intro">'+intro+'</div>'+body+'</section>';
 const detail=(title,body)=>'<details class="guide-toggle"><summary>'+esc(title)+'</summary><div class="toggle-content">'+body+'</div></details>';
 const p=(a,b)=>paragraphs(t(a,b));
 a.before(ex('quick',t('로어북 예산 관리기 열기','Open Lorebook Budget Management'),'확장 메뉴에서 관리기를 열고 세 탭을 살펴보세요.','Open the manager from Extensions and explore the three tabs.'));
 a.nextUntil(z).remove();
 a.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+
  tabSection('budget',t('1. ⚖️ 예산 관리','1. ⚖️ Budget'),p('어떤 로어북을 먼저 처리하고 얼마나 넣을지 정하는 탭입니다. Jev 없이도 예산 관리만 사용할 수 있어요.','Start in the Budget tab with total budget, book priorities and maximum injection. Budget management works without Jev.'),
 ex('budget',t('전체 예산과 우선 점수','Total budget and priority'),'맨 위에서 실리태번 공통 예산 비율과 상한을 조절하세요. 현재 컨텍스트와 전체 예산은 자동 환산됩니다. 책별 설정은 설정 저장을 누르세요.','Adjust the shared World Info percentage and cap at the top. The current context and total budget are calculated automatically. Save Settings applies per-book changes.')+
 ex('list',t('관리할 책 추가·제거','Manage the book list'),'책 추가, 모든 로어북 보기, 자물쇠와 ≡ 핸들을 사용해 보세요.','Try Add lorebook, Show all lorebooks, the lock and the reorder handle.')+
 ex('cap',t('책별 최대 주입량','Per-book maximum injection'),'단위를 바꾸면 현재 전체 예산이나 최대 컨텍스트를 기준으로 토큰 수가 환산됩니다.','Change the unit to convert tokens using the current total budget or context.')+
 '<h4 class="sg-subheading">'+t('⚙️ 로어북별 세부 설정','⚙️ Per-book advanced settings')+'</h4>'+p('Memory의 세부 설정을 펼치면 아래 순서로 다섯 영역이 나타납니다. 필요한 항목만 바꾸고 설정 저장을 누르세요.','Expand Memory’s advanced settings to find these five sections in order. Adjust only what you need and save.')+
 ex('order',t('순서 및 예산','Order and budget'),'세부 순서 조정을 켜고 숫자와 무작위 제외를 바꿔 보세요.','Enable fine order, change its value and try random trimming.')+
 ex('protection',t('🔵 상시 주입 항목 관리','🔵 Always-on entries'),'파란불 6,000토큰, 예산 5,000토큰일 때 네 방식의 차이를 확인하세요.','Compare the four policies with 6,000 always-on tokens and a 5,000-token budget.')+
 detail(t('💡 예산 정책에서 더 알아둘 점','💡 More about budget policies'),p('비율은 1~100%, 직접 토큰은 양의 정수입니다. Jev 책의 파란불도 Jev 총예산에 포함되며 Outlet은 제외됩니다. 기존 전역 보호를 상속하던 책은 우선 보호로 표시됩니다. 정책 변경 시 Sticky/Cooldown이 한 차례 재평가될 수 있습니다.','Percentages are 1–100%; token caps are positive integers. Jev book always-on entries count toward its total; Outlet does not. Old inherited protection appears as Protect. Policy changes may reevaluate Sticky/Cooldown once.'))+
 ex('book-jev',t('Jev 설정 (책별)','Jev settings (per book)'),'Memory만 Jev에서 제외하거나 읽기 방식을 바꿔 보세요.','Exclude only Memory or change its reading method.')+
 ex('vector',t('벡터 유사도 임계값','Vector similarity threshold'),'Memory의 임계값을 바꾸거나 비워서 실리태번 전체 설정을 사용하세요.','Change Memory’s threshold or leave it blank to inherit the global setting.')+
 ex('group',t('그룹 채팅 캐릭터별 설정','Group-chat character overrides'),'시리우스를 추가하고 우선 점수를 바꾼 뒤 발언 캐릭터를 선택하세요.','Add Sirius, set priority and choose the speaking character.'))+
  tabSection('jev',t('2. 🧠 Jev 호출 (선택 사항)','2. 🧠 Jev recall (optional)'),p('현재 장면에 맞는 기억을 골라 불러오고 싶다면 이 탭을 사용하세요. 처음에는 연결과 주입 예산만 설정하고 나머지는 기본값으로 두어도 됩니다.','After setting the budget, move to Jev recall. Enable it for the current character, configure the connection and injection, then advanced settings.'),
 ex('connection',t('현재 캐릭터에서 Jev 켜기','Enable Jev for the current character'),'리무스의 스위치를 켜고 연결 방식을 선택하세요.','Enable Remus and choose a connection method.')+
 detail(t('🔑 나노GPT 연결 프로필 준비','🔑 Prepare a NanoGPT profile'),p('구독은 API 키 Billing의 Subscription only와 Chat Completion → Custom (OpenAI-compatible)의 아래 주소를 사용합니다. 종량제는 https://api.nano-gpt.com/api/v1 및 잔액 결제 허용 키를 사용합니다. 내장 NanoGPT 프로필은 일반 API를 사용합니다.','For subscription use Subscription only in key Billing and the endpoint below in Chat Completion → Custom (OpenAI-compatible). Pay-as-you-go uses https://api.nano-gpt.com/api/v1 and a balance-enabled key. Native NanoGPT uses the regular API.')+'<pre><code>https://nano-gpt.com/api/subscription/v1</code></pre>')+
 ex('injection',t('Jev 주입 설정','Jev injection settings'),'전체 주입 예산, 검토 범위, 읽기 방식과 요청 방식을 바꿔 보세요.','Change injection budget, review scope, reading and request mode.')+
 ex('adaptive',t('검토 범위: 입력량에 따라 자동 전환','Review scope: adaptive switching'),'전환 기준과 예상 입력량을 조절해 전체 판정과 검색 후보 보강을 비교하세요.','Adjust the switching threshold and estimated input to compare full review and supplemented search.')+
 '<h4 class="sg-subheading">'+t('⚙️ Jev 고급 설정','⚙️ Advanced Jev settings')+'</h4>'+p('기본값으로 잘 작동한다면 바꾸지 않아도 됩니다. 아래에서는 각 옵션과 결과를 따로 비교합니다.','Keep the defaults if they work for you. The following examples compare individual options and their results.')+
 ex('advanced',t('최근 메시지 수와 읽기 제한','Recent messages and reading limits'),'최근 메시지 수, 글자 제한과 기본값 복원을 확인하세요.','Try recent-message count, character limits and Restore defaults.')+
 ex('tendency',t('판정 성향과 보너스','Selection tendency and Bonus'),'호그스미드에서 식당을 찾는 장면입니다. 엄격, 균형, 관대와 보너스를 바꿔 보세요.','Find a restaurant in Hogsmeade. Try Strict, Balanced, Generous and Bonus.')+
 ex('partial',t('부분 주입 (실험)','Partial injection (experimental)'),'부분 주입을 켜고 읽기 제한과 프롬프트 조건을 바꿔 전문 예산과 발췌 결과를 비교하세요.','Enable partial injection, change limits and prompt conditions, and compare full-text budget with excerpts.')+
 ex('prompts',t('판정 프롬프트','Selection prompts'),'프롬프트를 다른 이름으로 저장하고 내용을 수정하거나 삭제해 보세요.','Save a prompt under another name, edit it or delete it.')+
 detail(t('💡 특수 발동 규칙과 오류 처리','💡 Special activation and failures'),p('상시 주입, Outlet, 사이드 프롬프트, Sticky/Cooldown/Delay, 재귀 전용, 캐릭터·생성 유형 제한은 유지됩니다. 이전 재귀 효과가 최종 제외로 모두 취소되지는 않습니다. 토큰 계산 미리보기는 Jev를 호출하지 않습니다.','Always-on, Outlet, side prompts, Sticky/Cooldown/Delay, recursion-only and character/generation restrictions remain. Prior recursion effects are not necessarily undone by trimming. Token-count preview does not call Jev.')+p('후보가 많으면 배치로 나누고 실패한 배치만 재시도합니다. 공통 맥락이 너무 크면 읽기 범위를 줄이세요. 후보 0개도 정상일 수 있습니다. 답변 취소 또는 복구 불가 오류 시 RP도 생성하지 않으며 기존 키워드 방식으로 자동 대체하지 않습니다.','Large candidate sets are batched; only failed batches retry. Reduce reading scope if shared context is too large. Zero candidates can be normal. Cancellation or unrecoverable errors stop RP, without automatic native fallback.'))+
 notes([t('✅ 설정 마무리','✅ Finish setup'),t(['Jev 호출 탭의 설정 저장을 누르세요.','이제 RP를 진행하고 호출 결과가 궁금할 때만 검색 결과 탭을 열면 됩니다.'],['Press Save Settings in Jev recall.','Resume RP, then open Search results whenever you want to inspect a run.'])]))+
  tabSection('report',t('3. 📊 검색 결과 확인','3. 📊 Search results'),p('RP를 진행한 뒤, 어떤 로어가 발동하고 실제로 들어갔는지 궁금할 때 열어 보세요. Jev를 쓰지 않았다면 일반 예산 보고서, 사용했다면 Jev 검색 결과가 표시됩니다.','After RP, open Search results to inspect the latest run. Use the general budget report without Jev, or the Jev report when it was used.'),
 ex('report-budget',t('일반 예산 보고서','General budget report'),'책별 사용량과 최근 실행 기록을 펼쳐 보세요.','Expand per-book usage and recent runs.')+
 ex('report-jev',t('Jev 검색 결과','Jev search results'),'판정 단계, 사용량, 실제 주입 근거와 발동 기억을 펼쳐 보세요.','Expand decision stages, usage, inclusion evidence and activated lore.'))+
 sec(t('🐞 오류가 생겼다면','🐞 Troubleshooting'),ex('debug','','통합 설정창 오른쪽 아래 디버그 로그 버튼에서 로그를 열고 복사하세요.','Open and copy the log from the bottom-right Debug logs button.')));
 $('figure').has('img').remove();
 $('img').each((_,n)=>{const im=$(n),link=im.closest('a.image-link');if(link.length){const par=link.closest('p');if(par.length&&par.find('img').length===1)par.remove();else link.remove()}else im.remove()});
 $('.guide-showcase,.settings-fold,.demo-reference,[data-demo="budget"],[data-settings="stlo-settings"]').remove();
 $('p').each((_,n)=>{const x=$(n);if(!x.text().trim()&&!x.find('a,code,input,button').length)x.remove()});
}
