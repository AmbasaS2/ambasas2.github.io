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
 const ex=(id,title,ko,en)=>'<section class="sg-example" id="stlo-'+id+'">'+(id==='budget'?'<span id="preview-stlo-budget"></span>':id==='connection'?'<span id="preview-stlo-jev"></span>':'')+(title?'<h4>'+esc(title)+'</h4>':'')+'<p class="sg-hint">'+esc(t(ko,en))+'</p><div data-stlo-preview="'+id+'"></div></section>';
 const notes=(...items)=>'<aside class="callout blue_bg sg-notes">'+items.map(([a,b])=>'<div><strong>'+esc(a)+'</strong><p>'+esc(b)+'</p></div>').join('')+'</aside>';
 const sec=(title,body)=>'<section class="guide-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
 const detail=(title,body)=>'<details class="guide-toggle"><summary>'+esc(title)+'</summary><div class="toggle-content">'+body+'</div></details>';
 const p=(a,b)=>'<p>'+esc(t(a,b))+'</p>';
 a.before(ex('quick',t('로어북 예산 관리기 열기','Open Lorebook Budget Management'),'확장 메뉴에서 관리기를 열고 세 탭을 살펴보세요.','Open the manager from Extensions and explore the three tabs.'));
 a.nextUntil(z).remove();
 a.replaceWith('<h2>'+t('📖 사용 설명서','📖 How to use')+'</h2>'+
 sec(t('1. 로어북마다 예산 정하기 (Jev 안 써도 됩니다!)','1. Set a budget for each lorebook (no Jev required!)'),
 ex('budget','','Memory의 최대 주입량과 우선 점수를 바꾼 뒤 설정 저장을 눌러 보세요.','Change Memory’s cap and priority, then save settings.')+
 notes([t('우선 점수','Priority'),t('5가 최고, 1이 최저, 기본은 3입니다. 높은 점수부터 처리합니다. 책별 최대치는 반드시 채울 양이 아닙니다.','5 is highest, 1 lowest, default 3. Higher scores process first. A per-book cap is not a guaranteed allocation.')])+
 ex('list',t('관리할 책 추가·제거','Manage the book list'),'책 추가, 모든 로어북 보기, 자물쇠와 ≡ 핸들을 사용해 보세요.','Try Add lorebook, Show all lorebooks, the lock and the reorder handle.')+
 notes([t('연결 책','Linked books'),t('캐릭터 또는 그룹 멤버의 연결 책은 자동 표시되며 제거할 수 없습니다. 추가 책의 X는 현재 캐릭터 또는 그룹의 관리 설정만 초기화합니다. 원본과 연결은 유지됩니다.','Linked books appear automatically and cannot be removed. X resets only the current character/group management settings for an added book, not its source or links.')],[t('목록 순서','Display order'),t('≡는 표시 순서만 바꿉니다. 실제 처리 순서는 우선 점수와 세부 순서로 조절합니다.','The handle changes display order only. Priority and fine order control processing.')])+
 ex('cap',t('책별 최대 주입량','Per-book maximum injection'),'단위를 바꾸면 전체 예산 8,000, 최대 컨텍스트 32,000 기준으로 토큰 수가 환산됩니다.','Change the unit to convert tokens using an 8,000 budget and 32,000 context.')+
 notes([t('예산 무시','Ignore budget'),t('책 전체를 월드 인포 및 책별 예산에서 제외합니다. 상시 주입 정책보다 우선하지만 원래 발동 조건과 Jev의 별도 예산은 유지됩니다.','Exempts the entire book from World Info and per-book budgets, overriding always-on policy. Native activation and Jev budget remain.')])+
 ex('protection',t('🔵 상시 주입 항목 관리','🔵 Always-on entries'),'파란불 6,000토큰, 예산 5,000토큰일 때 네 방식의 차이를 확인하세요.','Compare the four policies with 6,000 always-on tokens and a 5,000-token budget.')+
 notes([t('보호, 보장, 제외','Protect, guarantee, exempt'),t('우선 보호는 예산 안에서 먼저 고려, 주입 보장은 예산 부족에도 넣고 차감, 예산 제외는 넣되 차감하지 않습니다. 모델 한도와 Jev 예산은 별도입니다.','Protect first within budget; guarantee includes and charges even when short; exempt includes without charging. Model and Jev limits still apply.')])+
 detail(t('예산 정책에서 더 알아둘 점','More about budget policies'),p('비율은 1~100%, 직접 토큰은 양의 정수입니다. Jev 책의 파란불도 Jev 총예산에 포함되며 Outlet은 제외됩니다. 기존 전역 보호를 상속하던 책은 우선 보호로 표시됩니다. 정책 변경 시 Sticky/Cooldown이 한 차례 재평가될 수 있습니다.','Percentages are 1–100%; token caps are positive integers. Jev book always-on entries count toward its total; Outlet does not. Old inherited protection appears as Protect. Policy changes may reevaluate Sticky/Cooldown once.')))+
 sec(t('2. Jev 연결하기 (선택 사항)','2. Connect Jev (optional)'),
 ex('connection',t('현재 캐릭터에서 Jev 켜기','Enable Jev for the current character'),'리무스의 스위치를 켜고 연결 방식을 선택하세요.','Enable Remus and choose a connection method.')+
 notes([t('연결 방식','Connection'),t('나노GPT나 호환 TypeSafe Custom 프로필을 선택합니다. 직접 연결은 키 저장, 필요 시 연결 테스트, 설정 저장 순서입니다. 실제 키는 실리태번 키 저장소에 보관됩니다.','Choose a NanoGPT or compatible TypeSafe Custom profile. For direct, save the key, optionally test, then save settings. Real keys live in SillyTavern’s secret store.')],[t('캐릭터별 적용','Scope'),t('1:1은 캐릭터별 스위치, 그룹은 책별 Jev 설정입니다. 연결과 총예산, 고급 설정은 공통입니다.','1:1 uses per-character switches; groups use per-book settings. Connection, budget and advanced options are shared.')])+
 detail(t('나노GPT 연결 프로필 준비','Prepare a NanoGPT profile'),p('구독은 API 키 Billing의 Subscription only와 Chat Completion → Custom (OpenAI-compatible)의 아래 주소를 사용합니다. 종량제는 https://api.nano-gpt.com/api/v1 및 잔액 결제 허용 키를 사용합니다. 내장 NanoGPT 프로필은 일반 API를 사용합니다.','For subscription use Subscription only in key Billing and the endpoint below in Chat Completion → Custom (OpenAI-compatible). Pay-as-you-go uses https://api.nano-gpt.com/api/v1 and a balance-enabled key. Native NanoGPT uses the regular API.')+'<pre><code>https://nano-gpt.com/api/subscription/v1</code></pre>')+
 ex('injection',t('Jev 주입 설정','Jev injection settings'),'전체 주입 예산, 검토 범위, 읽기 방식과 요청 방식을 바꿔 보세요.','Change injection budget, review scope, reading and request mode.')+
 notes([t('주입 예산과 입력량','Injection vs input'),t('Jev 예산은 골라낸 로어의 전문 기준 최대 주입량입니다. AI가 읽는 양이나 요청 입력 상한과 다릅니다. 전체·책별·Jev 예산을 함께 적용합니다.','Jev budget caps selected full-text lore, not AI input size or request limits. Global, book and Jev budgets all apply.')])+
 ex('book-jev',t('특정 책의 Jev 설정','Per-book Jev settings'),'Memory만 Jev에서 제외하거나 읽기 방식을 바꿔 보세요.','Exclude only Memory or change its reading method.')+
 notes([t('책별 읽기','Per-book reading'),t('Jev 제외 책은 기존 키워드·벡터 호출을 유지합니다. 요약 읽기는 기존 Summary/Result가 없으면 전문을 읽습니다. 요약 선별 후 전문 검토는 요청이 늘 수 있습니다.','Excluded books retain native activation. Summary uses existing Summary/Result or full text. Summary then full review may add requests.')]))+
 sec(t('3. 다시 롤플! 궁금할 때 호출 결과 확인','3. Back to RP! Inspect recall results'),
 ex('report-jev',t('Jev 검색 결과','Jev search results'),'판정 단계, 사용량, 실제 주입 근거와 발동 기억을 펼쳐 보세요.','Expand decision stages, usage, inclusion evidence and activated lore.')+
 ex('report-budget',t('일반 예산 보고서','General budget report'),'책별 사용량과 최근 실행 기록을 펼쳐 보세요.','Expand per-book usage and recent runs.')+
 notes([t('세 가지 숫자','Three different quantities'),t('Jev AI 입력, 전문 기준 주입 예산, 실제 RP 주입 토큰은 서로 다릅니다. 미계측은 0이 아니고 캐시 토큰은 중복 더하지 않습니다. 보고서는 AI를 호출하지 않습니다.','AI input, full-text budget and actual RP tokens differ. Unmeasured is not zero; do not double-count cache tokens. Opening reports does not call AI.')],[t('월드인포인포 연동','WorldInfo Info'),t('책 버튼을 챗탑바에 두면 STLO 중복 바로가기만 사라집니다. 연동 시 중복 발동 목록과 실제 주입 상세는 기본 접힘입니다.','The top-bar book button hides only the duplicate STLO shortcut. Duplicate activation/inclusion details are collapsed when integrated.')]))+
 sec(t('4. 책마다 벡터 검색 민감도 조절','4. Per-book vector sensitivity'),
 ex('vector','','Memory의 임계값을 바꾸거나 비워서 실리태번 전체 설정을 사용하세요.','Change Memory’s threshold or leave it blank to inherit the global setting.')+
 notes([t('임계값','Threshold'),t('0~1, 낮을수록 폭넓게 높을수록 더 비슷한 내용만 검색합니다. 벡터 저장소가 필요합니다. 서로 다른 값은 검색을 나누되 전체 검색 개수 한도를 공유합니다.','0–1; lower is broader, higher more selective. Requires vector storage. Different thresholds split searches but share the overall result limit.')]))+
 sec(t('5. 순서 조정, 무작위 제외, 그룹 채팅','5. Order, random trimming and group chats'),
 ex('order',t('순서 및 예산','Order and budget'),'세부 순서 조정을 켜고 숫자와 무작위 제외를 바꿔 보세요.','Enable fine order, change its value and try random trimming.')+
 notes([t('세부 순서','Fine order'),t('-10,000~+10,000. 양수는 먼저, 음수는 나중입니다. 큰 값은 우선 점수 구간을 넘어갈 수 있습니다.','−10,000 to +10,000. Positive is earlier, negative later. Large values may cross priority bands.')],[t('무작위 제외','Random trim'),t('이미 발동한 일반 항목의 예산 처리 순서를 섞습니다. 보호 정책 또는 Jev 적용 책의 파란불과 Jev 선택 순서는 유지합니다. 기본 보호·Jev 미사용 책의 파란불은 무작위 대상이 될 수 있습니다.','Shuffles budget processing of activated native entries. Protected/Jev always-on entries and Jev selection order stay intact. Unprotected always-on entries in non-Jev books may be shuffled.')])+
 ex('group',t('그룹 채팅 캐릭터별 설정','Group-chat character overrides'),'시리우스를 추가하고 우선 점수를 바꾼 뒤 발언 캐릭터를 선택하세요.','Add Sirius, set priority and choose the speaking character.')+
 notes([t('발언 캐릭터 제한','Speaking restriction'),t('미지정 캐릭터는 책 기본값을 따릅니다. 지정 캐릭터만 사용을 켜면 다른 그룹 발언에서 제외됩니다. 1:1에는 일반 설정을 적용합니다.','Unspecified speakers inherit book defaults. Restricting to assigned speakers excludes the book on other group turns. 1:1 uses normal settings.')]))+
 sec(t('6. Jev 고급 설정과 판정 방식','6. Advanced Jev settings and decisions'),
 ex('tendency',t('판정 성향과 🎁 보너스','Selection tendency and 🎁 Bonus'),'호그스미드에서 식당을 찾는 장면입니다. 엄격, 균형, 관대와 보너스를 바꿔 보세요.','Find a restaurant in Hogsmeade. Try Strict, Balanced, Generous and Bonus.')+
 notes([t('보너스','Bonus'),t('지금 직접 관련 없어도 재미있을 로어를 고려합니다. 무작위나 고정 슬롯이 아니며 기존 예산을 따릅니다.','Considers distinctive lore even without direct relevance. Not random or a fixed slot; existing budgets still apply.')])+
 ex('advanced',t('기본 설정과 읽기 제한','Defaults and reading limits'),'최근 메시지 수, 글자 제한과 기본값 복원을 확인하세요.','Try recent-message count, character limits and Restore defaults.')+
 ex('prompts',t('판정 프롬프트','Selection prompts'),'프롬프트를 다른 이름으로 저장하고 내용을 수정하거나 삭제해 보세요.','Save a prompt under another name, edit it or delete it.')+
 ex('adaptive',t('로어북이 너무 커졌다면','When lorebooks grow large'),'전환 기준과 예상 입력량을 조절해 전체 판정과 검색 후보 보강을 비교하세요.','Adjust the switching threshold and estimated input to compare full review and supplemented search.')+
 notes([t('자동 전환','Adaptive review'),t('기본 56,000 추정 토큰 이하는 전체, 초과하면 검색 후보와 기억 단서를 보강합니다. 벡터 검색 불가 또는 적격 후보 없음이면 전체를 판정합니다. 단서 없는 긴 기억은 놓칠 수 있습니다.','Default 56,000 estimated tokens or less reviews all; above it, supplement search hits with cues. Unavailable vectors or no eligible hits fall back to all. Long memories without cues can be missed.')],[t('요청 방식','Request mode'),t('자동 분할은 56K 기준. TypeSafe 직접 연결의 단일 요청 우선은 필요 시 최대 230K 추정 토큰을 사용합니다. 나노GPT는 자동 분할만 사용합니다.','Splitting uses a 56K estimate. TypeSafe direct can prefer one request up to 230K estimated tokens. NanoGPT splits.')])+
 ex('partial',t('부분 주입 (실험)','Partial injection (experimental)'),'부분 주입을 켜고 읽기 제한과 프롬프트 조건을 바꿔 전문 예산과 발췌 결과를 비교하세요.','Enable partial injection, change limits and prompt conditions, and compare full-text budget with excerpts.')+
 notes([t('원문 보존','Preserve the source'),t('내장 프롬프트, 읽기 제한 없음, Timeline/Scene/Result 구조가 분명한 긴 적격 기억에 적용합니다. 불확실하면 전문 유지. 새 AI 요청이나 원문 수정은 없으며 발췌로 남은 예산도 재배정하지 않습니다.','Eligible long structured memories with built-in prompts and no reading limits qualify. Uncertainty keeps full text. No extra AI request or source edit; saved space is not reallocated.')])+
 detail(t('특수 발동 규칙과 오류 처리','Special activation and failures'),p('상시 주입, Outlet, 사이드 프롬프트, Sticky/Cooldown/Delay, 재귀 전용, 캐릭터·생성 유형 제한은 유지됩니다. 이전 재귀 효과가 최종 제외로 모두 취소되지는 않습니다. 토큰 계산 미리보기는 Jev를 호출하지 않습니다.','Always-on, Outlet, side prompts, Sticky/Cooldown/Delay, recursion-only and character/generation restrictions remain. Prior recursion effects are not necessarily undone by trimming. Token-count preview does not call Jev.')+p('후보가 많으면 배치로 나누고 실패한 배치만 재시도합니다. 공통 맥락이 너무 크면 읽기 범위를 줄이세요. 후보 0개도 정상일 수 있습니다. 답변 취소 또는 복구 불가 오류 시 RP도 생성하지 않으며 기존 키워드 방식으로 자동 대체하지 않습니다.','Large candidate sets are batched; only failed batches retry. Reduce reading scope if shared context is too large. Zero candidates can be normal. Cancellation or unrecoverable errors stop RP, without automatic native fallback.')))+
 sec(t('🐞 오류가 생겼다면','🐞 Troubleshooting'),ex('debug','','통합 설정창 오른쪽 아래 디버그 로그 버튼에서 로그를 열고 복사하세요.','Open and copy the log from the bottom-right Debug logs button.')));
 $('figure').has('img').remove();
 $('img').each((_,n)=>{const im=$(n),link=im.closest('a.image-link');if(link.length){const par=link.closest('p');if(par.length&&par.find('img').length===1)par.remove();else link.remove()}else im.remove()});
 $('.guide-showcase,.settings-fold,.demo-reference,[data-demo="budget"],[data-settings="stlo-settings"]').remove();
 $('p').each((_,n)=>{const x=$(n);if(!x.text().trim()&&!x.find('a,code,input,button').length)x.remove()});
}
