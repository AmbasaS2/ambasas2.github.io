(()=>{
'use strict';
// Website-only reconstruction of the STLO .38 settings UI. No network or storage.
const ko=document.documentElement.lang==='ko',t=(a,b)=>ko?a:b;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=v=>Number(v).toLocaleString(ko?'ko-KR':'en-US');
const options=(arr,v)=>arr.map(([id,label])=>'<option value="'+e(id)+'"'+(String(id)===String(v)?' selected':'')+'>'+e(label)+'</option>').join('');
const btn=(a,label,cls='',disabled=false,extra='')=>'<button type="button" class="sg-btn '+cls+'" data-st="'+e(a)+'"'+(disabled?' disabled':'')+(extra?' '+extra:'')+'>'+e(label)+'</button>';
const sel=(id,arr,v,label)=>'<select data-sf="'+e(id)+'" aria-label="'+e(label||id)+'">'+options(arr,v)+'</select>';
const input=(id,v,label,min=0,max=100000000,step=1,ph='')=>'<input type="number" data-sf="'+e(id)+'" aria-label="'+e(label)+'" value="'+e(v)+'" min="'+min+'" max="'+max+'" step="'+step+'" placeholder="'+e(ph)+'">';
const text=(id,v,label,ph='')=>'<input type="text" data-sf="'+e(id)+'" aria-label="'+e(label)+'" value="'+e(v)+'" placeholder="'+e(ph)+'">';
const check=(id,label,v,sw=false,disabled=false)=>'<label class="'+(sw?'sg-switch':'sg-check')+'"><input type="checkbox" data-sf="'+e(id)+'" aria-label="'+e(label)+'"'+(sw?' role="switch"':'')+(v?' checked':'')+(disabled?' disabled':'')+'><span>'+e(label)+'</span></label>';
const field=(label,control,help='')=>'<label class="sg-field"><span>'+e(label)+'</span>'+control+(help?'<small>'+e(help)+'</small>':'')+'</label>';
const info=msg=>'<details class="sg-info"><summary aria-label="'+e(t('도움말','Help'))+'">i</summary><div>'+e(msg)+'</div></details>';
const radio=(prefix,id,arr,v)=>'<fieldset class="sg-radio">'+arr.map(([k,label,desc])=>'<label><input type="radio" name="'+e(prefix+'-'+id)+'" data-sf="'+e(id)+'" value="'+e(k)+'"'+(k===v?' checked':'')+'><span>'+e(label)+(desc?'<small>'+e(desc)+'</small>':'')+'</span></label>').join('')+'</fieldset>';
const box=(title,body,cls='')=>'<section class="sg-callout '+cls+'"><div class="sg-callout-title">'+e(title)+'</div>'+body+'</section>';
const disclosure=(id,title,body,open,sub='')=>'<details class="sg-disclosure" data-fold="'+e(id)+'"'+(open?' open':'')+'><summary>'+e(title)+(sub?'<small>'+e(sub)+'</small>':'')+'</summary><div class="sg-fold-body">'+body+'</div></details>';
const actions=(...b)=>'<div class="sg-actions">'+b.join('')+'</div>';
const status=s=>'<p class="sg-status" role="status">'+e(s||'')+'</p>';
const stat=(label,v)=>'<div class="sg-stat"><small>'+e(label)+'</small><strong>'+e(v)+'</strong></div>';
const stats=(...s)=>'<div class="sg-stats">'+s.join('')+'</div>';
const bar=(v,max)=>'<div class="sg-bar" aria-hidden="true"><i style="width:'+Math.max(0,Math.min(100,100*v/Math.max(1,max)))+'%"></i></div>';
const modes=[['none',t('개별 제한 없음','No individual limit')],['percent',t('전체 로어북 예산에서 n%','Lorebook budget %')],['context',t('최대 컨텍스트에서 n%','Max context %')],['tokens',t('토큰','Tokens')],['ignore',t('예산 무시','Ignore budget')]];
const policies=[['normal',t('기본 (별도 보호 없음)','Default (no extra protection)')],['protect',t('🔵 상시 주입 항목 우선 보호','🔵 Protect first')],['guarantee',t('🔵 상시 주입 항목 주입 보장','🔵 Guarantee injection')],['exempt',t('🔵 상시 주입 항목 예산 제외','🔵 Exclude from budget')]];
const readModes=[['full',t('전문 읽기','Full text')],['summary',t('요약 읽기','Summary')],['review',t('요약 선별 후 전문 검토','Summary then full review')]];
const scopes=[['all',t('전체 로어북 항목','All entries'),t('모든 적격 로어를 판정합니다. (기본값)','Review every eligible entry. (Default)')],['filtered',t('벡터 및 키워드 검색 후보','Vector and keyword search candidates'),t('기존 검색에 걸린 로어를 판정합니다.','Review native search hits.')],['adaptive',t('입력량에 따라 자동 전환','Switch by input size'),t('입력량에 따라 전체 판정과 후보 보강을 전환합니다.','Switch between full review and supplemented hits.')]];
const tendencies=[['strict',t('◎ 엄격','◎ Strict')],['cautious',t('◈ 신중','◈ Cautious')],['balanced',t('⚖ 균형','⚖ Balanced')],['generous',t('✦ 관대','✦ Generous')]];
const characters=[['remus',t('리무스 루핀','Remus Lupin')],['sirius',t('시리우스 블랙','Sirius Black')],['james',t('제임스 포터','James Potter')],['peter',t('피터 파커','Peter Parker')]];
const charName=id=>characters.find(x=>x[0]===id)?.[1]||id;
const lore=[
 {id:'core',book:'Nexus',title:t('리무스의 핵심 기억','Remus’s core memories'),body:t('리무스는 친구들이 중요한 일을 숨기지 않기를 바란다. 초콜릿은 긴 하루를 견디게 해 주는 작은 위안이다.','Remus wants his friends not to hide important things. Chocolate is a small comfort after a long day.'),tokens:240,why:t('상시 주입','Always-on'),proof:'yes'},
 {id:'promise',book:'Memory',title:t('벽난로 앞의 약속','Promise by the fireplace'),body:t('Timeline: 첫눈이 오던 저녁\nScene: 시리우스와 리무스는 휴게실의 벽난로 앞에서 이야기를 나눴다. 다시는 중요한 결정을 혼자 내리지 않기로 했다.\nResult: 서로에게 먼저 이야기하기로 약속했다.','Timeline: First snow\nScene: Sirius and Remus talked by the fireplace and agreed not to make important decisions alone.\nResult: They promised to talk first.'),tokens:420,why:'Jev',proof:'yes'},
 {id:'inn',book:'World',title:t('세 빗자루의 영업 관습','Three Broomsticks customs'),body:t('저녁에는 버터맥주와 따뜻한 식사를 주문할 수 있다. 학생들은 정해진 통금 전에 돌아가야 한다.','Butterbeer and warm meals are served in the evening. Students must return before curfew.'),tokens:180,why:'Jev',proof:'yes'},
 {id:'peter',book:'NPC',title:t('피터 파커의 카메라','Peter Parker’s camera'),body:t('피터는 카메라를 들고 다니며 부엉이에게 거미줄을 설명하려다 실패했다.','Peter carries a camera and once failed to explain web fluid to an owl.'),tokens:110,why:'Jev',proof:'unknown'},
 {id:'pitch',book:'World',title:t('퀴디치 경기장 규칙','Quidditch pitch rules'),body:t('연습 시간에는 관중석 출입이 제한된다.','The stands are restricted during practice.'),tokens:260,why:'Jev',proof:'no'}
];
const baseBook=(id,linked=true)=>({id,linked,priority:3,mode:'none',cap:500,values:{tokens:500,percent:25,context:25},protect:'normal',orderOn:false,order:0,groupOnly:false,random:false,exclude:false,reading:'inherit',threshold:'',only:false,overrides:[]});
const freshBooks=()=>[Object.assign(baseBook('Nexus'),{priority:5}),Object.assign(baseBook('World'),{priority:4}),Object.assign(baseBook('Memory'),{mode:'tokens',cap:2000,values:{tokens:2000,percent:25,context:25}})];
const baseJev=()=>({on:false,connection:'profile',profile:'',keySaved:false,budget:10000,scope:'all',threshold:56000,reading:'full',request:'split',recent:20,messageLimit:0,loreLimit:0,tendency:'balanced',bonus:false,partial:false,prompt:'builtin',custom:[],promptName:'',promptBody:'',estimated:72000,vectors:true,hits:true,structured:true,confident:true});
function mount(root,index){
 const preset=root.dataset.stloPreview,prefix='sg-'+index;
 const flow=root.dataset.slothRole?window.slothFlow:null;
 const linkedReport=Boolean(flow&&root.dataset.slothRole==='report');
 const full=preset==='quick',managerGuide=!root.closest('.sl-example');
 function headerTools(){
  const label=t('디버그 로그','Debug logs');
  const wand=btn('recommend',t('권장 설정','Recommended settings'),'sg-wand');
  const debug=btn('debug','','sg-bug',false,'aria-label="'+label+'" title="'+label+'"');
  return '<div class="sg-tools">'+(s.tab==='report'||preset==='debug'?'':wand)+debug+'</div>';
 }
 const bookFocus={cap:'cap',protection:'protection','book-jev':'jev',vector:'vector',order:'order',group:'group'}[preset];
 const jevFocus=['connection','injection','advanced','tendency','prompts','adaptive','partial'].includes(preset)?preset:'';
 const title={
 budget:t('예산 관리','Budget'),list:t('예산 관리 / 로어북 목록','Budget / Lorebook list'),cap:t('Memory / 최대 주입량','Memory / Maximum injection'),
 protection:t('Memory / 상시 주입 항목 관리','Memory / Always-on entries'),'book-jev':t('Memory / Jev 설정','Memory / Jev settings'),
 vector:t('Memory / 벡터 유사도 임계값','Memory / Vector threshold'),order:t('Memory / 순서 및 예산','Memory / Order and budget'),group:t('Memory / 그룹 채팅 캐릭터별 설정','Memory / Group overrides'),
 connection:t('Jev 호출 / 연결 설정','Jev recall / Connection'),injection:t('Jev 호출 / 주입 설정','Jev recall / Injection'),advanced:t('Jev 호출 / 고급 설정','Jev recall / Advanced'),
 tendency:t('Jev 고급 설정 / 판정 성향','Advanced Jev / Selection style'),prompts:t('Jev 고급 설정 / 판정 프롬프트','Advanced Jev / Selection prompt'),
 adaptive:t('Jev 주입 설정 / 검토 범위','Jev injection / Review scope'),partial:t('Jev 고급 설정 / 부분 주입','Advanced Jev / Partial injection'),
 'report-jev':t('검색 결과','Search results'),'report-budget':t('검색 결과','Search results'),debug:t('로어북 예산 관리기','Lorebook Budget Management')
 }[preset];
 let books=freshBooks(),jev=baseJev(),savedBooks=JSON.stringify(books),savedJev=JSON.stringify(jev);
 const s={globalPercent:25,globalCap:0,tab:'budget',menu:preset==='quick',closed:false,open:new Set(),all:false,add:'NPC',notice:'',debug:false,report:preset==='report-budget'?'budget':'jev',entry:'',speaker:'remus',drag:'',confirm:'',promptAction:'',promptImportError:'',groupEdit:false};
 if(['connection','injection','advanced','tendency','prompts','adaptive','partial'].includes(preset))s.tab='jev';
 if(preset.startsWith('report-'))s.tab='report';
 if(['protection','book-jev','vector','order','group'].includes(preset))s.open.add('book:Memory');
 if(preset==='group'){s.open.add('group:Memory');s.groupEdit=true}
 if(preset==='connection')s.open.add('connection');
 if(['injection','adaptive'].includes(preset))s.open.add('injection');
 if(['advanced','tendency','prompts','partial'].includes(preset))s.open.add('advanced');
 if(preset==='prompts')s.open.add('prompts');
 if(preset==='adaptive')jev.scope='adaptive';
 if(jevFocus&&jevFocus!=='connection')jev.on=true;
 if(preset==='report-jev')s.open.add('recall');
 if(preset==='report-budget')s.open.add('usage:Memory');
 if(preset==='list')books.push(baseBook('NPC',false));
 if(preset==='protection'){books[2].cap=5000;books[2].values.tokens=5000}
 if(flow){s.globalPercent=flow.get().globalPercent??25;s.globalCap=flow.get().globalCap??0;books=flow.get().books?structuredClone(flow.get().books):books;jev={...baseJev(),...structuredClone(flow.get().jev)};if(linkedReport)s.open.delete('recall')}
 savedBooks=JSON.stringify(books);savedJev=JSON.stringify(jev);
 let savedPercent=s.globalPercent,savedCap=s.globalCap;
 const budgetDirty=()=>s.globalPercent!==savedPercent||s.globalCap!==savedCap||JSON.stringify(books)!==savedBooks;
 const jevDirty=()=>JSON.stringify(jev)!==savedJev;
 const hasDraft=()=>budgetDirty()||jevDirty();
 function saveDrafts(){
  if(full?budgetDirty():s.tab==='budget'||s.recommendedDraft){savedBooks=JSON.stringify(books);savedPercent=s.globalPercent;savedCap=s.globalCap;if(flow){flow.setGlobalBudget(s.globalPercent,s.globalCap,root);flow.setBooks(books,root)}}
  if(full?jevDirty():s.tab==='jev'||s.recommendedDraft){savedJev=JSON.stringify(jev);if(flow)flow.setJev(jev,root)}
  s.recommendedDraft=false;s.notice=t('설정 저장 완료','Settings saved');
 }
 const total=()=>Math.min(Math.round(32000*s.globalPercent/100),s.globalCap>0?s.globalCap:Infinity);
 const cap=b=>b.mode==='none'||b.mode==='ignore'?null:b.mode==='tokens'?Number(b.cap):Math.floor((b.mode==='percent'?total():32000)*Number(b.cap)/100);
 const labelMode=id=>modes.find(x=>x[0]===id)?.[1]||id;
 const fold=(id,title,body,sub='')=>disclosure(id,title,body,s.open.has(id),sub);
 const bfield=(b,k)=>'b:'+b.id+':'+k;
 const jfield=k=>'j:'+k;
 const checkB=(b,k,l,disabled=false)=>check(bfield(b,k),l,b[k],false,disabled);
 const checkJ=(k,l,sw=false)=>check(jfield(k),l,jev[k],sw);
 const jradio=(k,arr)=>radio(prefix,jfield(k),arr,jev[k]);
 const priorityHelp=t('숫자가 클수록 먼저 처리합니다. 5 최고, 1 최저, 기본 3.','Higher scores process first: 5 highest, 1 lowest, default 3.');
 const limitHelp=t('책별 최대 사용량입니다. 미리 확보되는 예산은 아니며, 남은 예산은 다른 책과 공유합니다. 전체 로어북 예산 %는 위의 전체 예산을 기준으로 계산합니다.','A book can use up to this limit; it is not a reserved share. Unused budget is shared. Lorebook budget % uses the total budget shown above.');
 function groupBody(b){
  const choicesFor=o=>characters.filter(([id])=>id===o.id||!b.overrides.some(x=>x.id===id));
  return checkB(b,'only',t('지정한 캐릭터가 말할 때만 사용','Only use when an assigned character speaks'))+
   b.overrides.map((o,i)=>'<div class="sg-group-card"><div class="sg-between">'+sel(bfield(b,'groupId:'+i),choicesFor(o),o.id,t('캐릭터','Character'))+btn('group-remove:'+b.id+':'+i,'×','icon',false,'aria-label="'+t('캐릭터 제거','Remove character')+'"')+'</div>'+
   field(t('우선 점수','Priority score'),sel(bfield(b,'groupPriority:'+i),[1,2,3,4,5].map(x=>[x,String(x)]),o.priority,t('우선 점수','Priority')))+
   check(bfield(b,'groupOn:'+i),t('세부 순서 조정','Order adjustment'),o.on)+(o.on?field(t('세부 순서값','Fine order'),input(bfield(b,'groupOrder:'+i),o.order,t('세부 순서값','Fine order'),-10000,10000)):'' )+'</div>').join('')+
   btn('group-add:'+b.id,t('＋ 캐릭터 추가','＋ Add character'),'',b.overrides.length>=characters.length);
 }
 function advancedBook(b){
  const order=box(t('↕ 순서 및 예산','↕ Order and budget'),
    checkB(b,'orderOn',t('세부 순서 조정 사용','Enable order adjustment'))+(b.orderOn?field(t('세부 순서값','Fine order'),input(bfield(b,'order'),b.order,t('세부 순서값','Fine order'),-10000,10000))+checkB(b,'groupOnly',t('그룹 채팅에만 적용','Group chats only')):'')+
    checkB(b,'random',t('예산 초과 시 항목을 무작위로 제외','Randomly exclude over-budget entries'),b.mode==='none'));
  const protection=box(t('🛡 상시 주입 항목 관리','🛡 Always-on entries'),radio(prefix,bfield(b,'protect'),policies,b.protect),'blue');
  const bookJev=box(t('◉ Jev 설정','◉ Jev settings'),checkB(b,'exclude',t('이 로어북을 Jev에서 제외','Exclude this lorebook from Jev'))+radio(prefix,bfield(b,'reading'),[['inherit',t('공통 설정 따르기','Inherit shared settings')],...readModes],b.reading)+(preset==='book-jev'?checkB(b,'groupJev',t('그룹 채팅에서 이 책에 Jev 사용','Use Jev for this book in groups')):''));
  const vector=box(t('⌕ 벡터 유사도 임계값','⌕ Vector similarity threshold'),input(bfield(b,'threshold'),b.threshold,t('벡터 유사도 임계값','Vector threshold'),0,1,.01,t('빈 칸은 전체 설정 사용','Blank inherits global setting')));
  const group=fold('group:'+b.id,t('👥 그룹 채팅 캐릭터별 설정','👥 Group chat overrides'),groupBody(b));
  if(bookFocus==='protection')return protection;
  if(bookFocus==='jev')return bookJev;
  if(bookFocus==='vector')return vector;
  if(bookFocus==='order')return order;
  if(bookFocus==='group')return group;
  if(bookFocus==='cap')return '';
  return order+protection+bookJev+vector+group;
 }
 function bookCard(b){
  const limited=!['none','ignore'].includes(b.mode),k=b.id;
  return '<article class="sg-book" data-book="'+e(k)+'"><div class="sg-book-row"><div class="sg-book-heading"><button type="button" class="sg-handle" draggable="true" data-drag="'+e(k)+'" data-st="reorder:'+e(k)+'" title="'+e(t('목록 순서 이동','Move display order'))+'" aria-label="'+e(t('목록 순서 이동','Move display order'))+'">≡</button><strong>'+e(k)+'</strong></div><div class="sg-priority"><div class="sg-book-label">'+t('우선 점수','Priority score')+info(priorityHelp)+'</div>'+input(bfield(b,'priority'),b.priority,t('우선 점수','Priority score'),1,5)+'</div><div class="sg-budget-unit"><div class="sg-book-label">'+t('최대 주입량','Maximum injection')+info(limitHelp)+'</div><div class="sg-unit-row">'+(limited?input(bfield(b,'cap'),b.cap,t('최대 주입량','Maximum injection'),1,b.mode==='tokens'?100000000:100):'')+sel(bfield(b,'mode'),modes,b.mode,t('예산 단위','Budget unit'))+'</div><small class="sg-conversion" data-conversion="'+e(k)+'">'+e(limited?n(cap(b))+' '+t('토큰','tokens'):b.mode==='ignore'?t('전체 예산에서 제외','Exempt from global budget'):t('전체 예산 공유','Shares total budget'))+'</small></div>'+btn('remove:'+k,b.linked?'🔒':'×','icon',b.linked,'aria-label="'+e(b.linked?t('연결된 책','Linked book'):t('추가 책 제거','Remove added book'))+'"')+'</div><div class="sg-book-footer">'+fold('book:'+k,t('세부 설정','Advanced settings'),advancedBook(b))+'<small>'+e(b.linked?t('연결된 로어북','Linked lorebook'):t('추가한 로어북','Added lorebook'))+'</small></div></article>';
 }
 function recommendation(){
  const pair=books.filter(b=>b.linked&&["Nexus","Memory"].includes(b.id));
  return !s.withoutSloth&&pair.length===2?{percent:20,limit:22000,roles:pair}:{percent:10,limit:10000,roles:[]};
 }
 const recommendedPriority=b=>b.id==='Nexus'?4:2;
 function recommended(){
  if(!s.recommend)return "";
  const {percent,limit,roles}=recommendation(),target=Math.min(Math.round(32000*percent/100),limit);
  const change=(a,b)=>String(a)===String(b)?String(b):String(a)+" → "+String(b);
  const line=(l,v)=>'<div class="sg-between"><span>'+e(l)+'</span><strong>'+e(v)+'</strong></div>';
  const option=(l,v)=>'<div><small>'+e(l)+'</small><strong>'+e(v)+'</strong></div>';
  const none=t("제한 없음","No limit");
  const limits=jev.messageLimit||jev.loreLimit?[jev.messageLimit,jev.loreLimit].map(v=>v?n(v):none).join(" / "):none;
  const reading=readModes.find(([id])=>id===jev.reading)?.[1]||jev.reading,scope=scopes.find(([id])=>id===jev.scope)?.[1]||jev.scope;
  const selection=jev.prompt==='builtin'?(tendencies.find(([id])=>id===jev.tendency)?.[1]||jev.tendency):t("사용자 프롬프트","Custom prompt");
  const help=t("Jev가 메시지와 로어를 글자 수 제한 없이 읽습니다. 기본 균형 프롬프트로 변경하며, 저장한 사용자 프롬프트와 연결·사용 여부는 유지합니다.\n\n책별 예산은 최대 허용량입니다. 남은 전체 예산은 다른 로어북에서도 쓸 수 있습니다. 기존 예산 무시·상시 주입 보호 설정은 유지합니다.\n\nNexus와 Memory가 모두 연결되면 20%, 최대 22,000토큰, 우선 점수 Nexus 4와 Memory 2를 권장합니다. 그 외에는 10%, 최대 10,000토큰이며 개별 예산은 유지됩니다.","Jev reads messages and lore without character limits. The built-in Balanced prompt is selected; saved custom prompts, connection and on/off settings are kept.\n\nA book can use up to its cap; unused total budget is available to other books. Existing protection and budget exemptions stay.\n\nBoth books linked: 20% up to 22,000 tokens, priority scores Nexus 4 and Memory 2. Otherwise use 10% up to 10,000 and keep individual budgets.");
  return '<section class="sg-callout sg-recommend-panel"><div class="sg-recommend-heading"><strong>'+(managerGuide?t("권장 설정","Recommended settings"):t("권장 설정 미리보기","Recommended settings preview"))+'</strong>'+info(help)+'</div><small>'+t("적용 후 설정 저장을 눌러 주세요.","After applying, press Save Settings.")+'</small>'+check("withoutSloth",t("연습: 게으름뱅이 메모리북 미사용","Practice: without Sloth Memory Books"),!!s.withoutSloth)+
   '<div class="sg-recommend-section">'+t("예산 관리","Budget")+'</div>'+line(t("컨텍스트 %","Context %"),change(s.globalPercent+"%",percent+"%"))+line(t("예산 상한","Budget cap"),change(n(s.globalCap),n(limit)))+line(t("전체 로어북 예산","Total lorebook budget"),change(n(total()),n(target)))+
   roles.map(b=>line(b.id,change(b.mode==='none'?t("개별 제한 없음","No individual limit"):b.mode==='ignore'?t("예산 무시","Ignore budget"):n(cap(b)), "6,000")+" · "+t("우선 점수","Priority score")+" "+change(b.priority,recommendedPriority(b)))).join("")+
   '<div class="sg-recommend-section">'+t("Jev 호출","Jev recall")+'</div>'+line(t("Jev 전체 예산","Total Jev budget"),change(n(jev.budget),n(target)))+
   '<div class="sg-recommend-options">'+option(t("기본 판정 성향","Selection style"),change(selection,t("⚖ 균형","⚖ Balanced")))+option(t("보너스","Bonus"),change(jev.bonus?"ON":"OFF","ON"))+
   option(t("검토 범위","Review scope"),change(scope,t("전체 로어북 항목","All entries")))+option(t("읽기 방식","Reading method"),change(reading,t("전문 읽기","Full text")))+option(t("읽기 글자 수 제한","Reading character limits"),change(limits,none))+option(t("부분 주입 (실험)","Partial injection"),change(jev.partial?"ON":"OFF","OFF"))+'</div><small>'+t("다른 로어북 설정은 그대로 유지됩니다.","Other lorebook settings stay unchanged.")+'</small>'+
   actions(btn("recommend-cancel",t("취소","Cancel")),btn("recommend-apply",t("권장 설정 적용","Apply recommendations"),"primary"))+'</section>';
 }
 function budget(){
  const available=['NPC','Quidditch','Hogsmeade','Weave'].filter((id,i)=>!books.some(b=>b.id===id)&&(s.all||i<2));
  if(!available.includes(s.add))s.add=available[0]||'';
  return '<div class="sg-callout sg-global-budget"><div class="sg-between"><span>'+t('현재 RP 최대 컨텍스트','Current RP context')+'</span><strong>32,000 '+t('토큰','tokens')+'</strong></div><div class="sg-pair">'+field(t('컨텍스트 %','Context %'),input('globalPercent',s.globalPercent,t('컨텍스트 %','Context %'),1,100))+field(t('예산 한도 (토큰)','Budget cap (tokens)'),input('globalCap',s.globalCap,t('예산 한도','Budget cap'),0,65536))+'</div></div><div class="sg-total"><span>'+t('전체 로어북 예산','Total lorebook budget')+'</span><strong data-global-total>'+n(total())+' '+t('토큰','tokens')+'</strong>'+info(t('최대 컨텍스트 × 컨텍스트 %. 예산 한도가 이보다 작으면 한도를 적용합니다. 0은 토큰 한도만 없다는 뜻입니다.\n\n설정 저장을 누르면 실리태번의 월드 인포 설정에 반영됩니다. 최대 컨텍스트는 현재 RP 프리셋을 따릅니다.','Max context × context %. A lower nonzero token cap takes precedence. A cap of 0 removes only the token cap.\n\nSave Settings applies changes to SillyTavern’s World Info settings. Max context follows the current RP preset.'))+'</div>'+(!managerGuide&&!bookFocus&&(preset==='budget'||full)?(s.recommend?recommended():actions(btn("recommend",t("권장 설정","Recommended settings")),info(t("개발자가 장기 RP에 권장하는 설정입니다. 적용 후 자유롭게 변경할 수 있습니다.","Developer-recommended settings for long-term RP. You can change them freely after applying.")))):'')+'<div class="sg-list-head"><span>'+t('로어북','Lorebook')+'</span><span>'+t('우선 점수','Priority score')+' '+info(priorityHelp)+'</span><span>'+t('최대 주입량','Maximum injection')+' '+info(limitHelp)+'</span></div>'+(bookFocus&&bookFocus!=='order'?books.filter(b=>b.id==='Memory'):books).map(bookCard).join('')+
  '<div class="sg-filter-help">'+check('all',t('모든 로어북 보기','Show all lorebooks'),s.all)+info(t('모든 로어북 보기를 켜면 추가 목록에 다른 책도 표시됩니다. 로어북을 활성화하는 기능은 아닙니다.','Show all lorebooks expands the add list only. It does not activate them.'))+'</div>'+
  '<div class="sg-add-row">'+sel('add',available.length?available.map(id=>[id,id]):[['',t('추가할 책 없음','No available books')]],s.add,t('로어북 선택','Choose lorebook'))+btn('add',t('＋ 로어북 추가','＋ Add lorebook'),'',!s.add)+'</div>'+actions(btn('save',t('설정 저장','Save Settings'),'primary'));
 }
 function promptPanel(){
  const selected=jev.custom.find(x=>x.id===jev.prompt);
  const initial=t('현재 장면에서 구체적인 도움이 되는 로어를 선택합니다.','Select lore with concrete value for the current scene.');
  const current=selected?.body||initial;
  return field(t('프롬프트 선택','Choose a prompt'),sel(jfield('prompt'),[['builtin',t('기본 프롬프트','Default prompt')],...jev.custom.map(x=>[x.id,x.name])],jev.prompt,t('프롬프트 선택','Choose prompt')))+
  actions(btn('prompt-expand','↗ '+t('전체 보기','Expand')),btn('prompt-save-as','＋ '+t('다른 이름으로 저장','Save as')),btn('prompt-rename',t('이름 변경','Rename'),'',!selected),btn('prompt-delete','× '+t('삭제','Delete'),'',!selected),btn('prompt-export','↓ '+t('내보내기','Export')),btn('prompt-import','↑ '+t('가져오기','Import')))+
  '<textarea data-sf="j:promptBody" aria-label="'+e(t('Jev 판정 프롬프트','Jev prompt'))+'" rows="'+(s.open.has('prompt-expand')?8:4)+'">'+e(jev.promptBody||current)+'</textarea>'+
  (s.promptAction==='save-as'||s.promptAction==='rename'?field(t('프롬프트 이름','Prompt name'),text('j:promptName',jev.promptName,t('프롬프트 이름','Prompt name')))+actions(btn('prompt-confirm',t('저장','Save'),'primary'),btn('prompt-cancel',t('취소','Cancel'))):'')+
  (s.promptAction==='delete'?status(t('이 프롬프트를 삭제할까요?','Delete this prompt?'))+actions(btn('prompt-confirm',t('삭제','Delete')),btn('prompt-cancel',t('취소','Cancel'))):'')+
  (s.promptAction==='import'?'<input type="file" data-sf="prompt-file" accept=".json,application/json" aria-label="'+t('프롬프트 JSON','Prompt JSON')+'">':'')+
  (selected?actions(btn('prompt-save',t('저장','Save'),'primary')):'');
 }
 function jevTab(){
  const direct=jev.connection==='direct';
  const conn=field(t('연결 방식','Connection method'),sel('j:connection',[['profile',t('연결 프로필','Connection profile')],['direct',t('TypeSafe 직접 연결','TypeSafe direct')]],jev.connection,t('연결 방식','Connection method')))+(direct?
   field(t('TypeSafe API 키','TypeSafe API key'),'<input type="password" disabled value="'+(jev.keySaved?'demo-key':'')+'" placeholder="'+e(t('키 저장 버튼으로 확인','Try the Save key button'))+'" aria-label="'+e(t('TypeSafe API 키','TypeSafe API key'))+'">')+actions(btn('key-save',t('키 저장','Save key')),btn('key-test',t('직접 연결 테스트','Test direct connection'),'',!jev.keySaved))+(jev.keySaved?status(t('키 저장됨','Key saved')):''):
   field(t('Jev 연결 프로필','Jev connection profile'),sel('j:profile',[['',t('프로필 선택','Select a profile')],['nano','NanoGPT Subscription'],['pay','NanoGPT Pay-as-you-go'],['typesafe','TypeSafe Custom']],jev.profile,t('연결 프로필','Connection profile'))));
  const injection='<div class="sg-between"><span>'+t('전체 로어북 예산','Total lorebook budget')+'</span><strong>'+n(total())+' '+t('토큰','tokens')+'</strong></div>'+field(t('Jev 전체 주입 예산 (토큰)','Total Jev injection budget (tokens)'),input('j:budget',jev.budget,t('Jev 전체 주입 예산','Total Jev budget'),1),t('상시 주입을 포함한 최대 주입량입니다.','Maximum injected lore, including always-on entries.'))+
   '<strong class="sg-label">'+t('Jev 검토 범위','Jev review scope')+'</strong>'+jradio('scope',scopes)+(jev.scope==='adaptive'?field(t('자동 전환 기준 (예상 입력 토큰)','Switching threshold (estimated input tokens)'),input('j:threshold',jev.threshold,t('자동 전환 기준','Switching threshold'),1)):'')+
   '<strong class="sg-label">'+t('읽기 방식','Reading method')+'</strong>'+jradio('reading',readModes)+
   '<strong class="sg-label">'+t('요청 방식','Request mode')+'</strong>'+jradio('request',direct?[['split',t('자동 분할 (기본값)','Automatic splitting (default)'),t('56K 추정 토큰 기준','56K estimated tokens')],['single',t('단일 요청 우선','Prefer single request'),t('필요 시 최대 230K 추정 토큰','Up to 230K estimated tokens when needed')]]:[['split',t('자동 분할 (기본값)','Automatic splitting (default)')]])+(!direct?'<small>'+t('단일 요청 우선은 TypeSafe 직접 연결에서만 사용할 수 있습니다.','Single-request preference is available only through TypeSafe direct.')+'</small>':'');
  const advanced= '<div class="sg-pair">'+field(t('최근 메시지 수','Recent messages'),input('j:recent',jev.recent,t('최근 메시지 수','Recent messages'),1,100))+field(t('기본 판정 성향','Default selection style'),sel('j:tendency',tendencies,jev.tendency,t('기본 판정 성향','Default selection style')))+'</div>'+
   '<small class="sg-tendency-brief">'+e({strict:t('다음 답변이나 설정 유지에 꼭 필요한 로어만 선택합니다.','Select only essential lore.'),cautious:t('꼭 필요한 로어와 바로 다음 답변에 직접 도움이 되는 로어를 선택합니다.','Select essential lore and lore that directly improves the next reply.'),balanced:t('현재 장면에 구체적으로 도움이 되는 로어를 선택합니다.','Select lore with concrete value now.'),generous:t('자연스럽게 이어질 장면도 고려합니다.','Also consider a natural continuation.')}[jev.tendency])+'</small>'+
   '<div class="sg-switch-row"><div><strong>🎁 '+t('보너스','Bonus')+'</strong><small>'+t('불쑥 떠올리면 재미있는 로어도 고려합니다.','Consider distinctive lore that would be fun to recall.')+'</small></div>'+checkJ('bonus',t('보너스','Bonus'),true)+'</div>'+
   '<div class="sg-switch-row"><div><strong>'+t('부분 주입 (실험)','Partial injection (experimental)')+'</strong><small>'+t('이번 답변에 필요한 원문 문단을 골라 주입합니다.','Inject the original paragraphs needed for this reply.')+'</small></div>'+checkJ('partial',t('부분 주입','Partial injection'),true)+'</div>'+
   box(t('읽기 제한','Reading limits'),'<div class="sg-pair">'+field(t('메시지 글자 제한','Message character limit'),input('j:messageLimit',jev.messageLimit,t('메시지 글자 제한','Message character limit'),0,20000))+field(t('로어 글자 제한','Lore character limit'),input('j:loreLimit',jev.loreLimit,t('로어 글자 제한','Lore character limit'),0,20000))+'</div><small>'+t('0은 원문 전체를 읽습니다.','0 reads the full original.')+'</small>')+
   fold('prompts',t('Jev 판정 프롬프트','Jev selection prompt'),promptPanel())+actions(btn('reset-jev',t('기본값 복원','Restore defaults')));
  return '<div class="sg-character"><div class="sg-filter-help"><strong>'+t('Jev 사용','Use Jev')+'</strong>'+info(t('모든 1:1 채팅에 적용되며 현재 채팅에만 연결된 로어북도 검토합니다. Jev 제외 로어북은 기존 발동 방식을 유지합니다. 그룹 채팅은 책별 설정을 따릅니다.','Applies to all one-to-one chats, including books linked only to the current chat. Excluded books keep native activation. Group chats use book settings.'))+'</div>'+checkJ('on',t('Jev 사용','Use Jev'),true)+'</div>'+
   fold('connection',t('🔗 Jev 연결 설정','🔗 Jev connection settings'),conn,t('공통 설정','Shared settings'))+
   fold('injection',t('☷ Jev 주입 설정','☷ Jev injection settings'),injection,t('공통 설정','Shared settings'))+
   fold('advanced',t('⚙ Jev 고급 설정','⚙ Advanced Jev settings'),advanced)+actions(btn('save',t('설정 저장','Save Settings'),'primary'));
 }
 function linkedReportBody(){
  const r=flow.get().run;
  if(!r)return '<div class="sg-report-top"><strong>'+t('검색 결과','Search results')+'</strong></div>'+status(t('위의 채팅에서 메시지를 보내면 여기에 최근 결과가 표시됩니다.','Send the RP message above to populate the latest report.'));
  const labels={yes:t('주입 확인','Verified'),no:t('미주입 확인','Omitted'),unknown:t('미확인','Unverified'),budget:t('예산 제외','Budget excluded'),'not-activated':t('미발동','Not activated')};
  const list=r.activated.map(x=>'<div class="sg-entry"><button data-st="entry:'+e(x.id)+'" type="button"><strong>'+e(t(x.k,x.en))+'</strong><small>'+e(x.book)+' / '+e(x.reason==='jev'?'Jev':x.mode)+' / '+n(x.tokens)+' t</small></button><span class="sg-proof '+e(x.proof)+'">'+e(labels[x.proof])+'</span></div>').join('');
  const selected=r.candidates.find(x=>x.id===s.entry);
  let body='<div class="sg-report-top"><strong>'+t(r.jev?'Jev 검색 결과':'로어북 예산 보고서',r.jev?'Jev search results':'Lorebook budget report')+'</strong>'+btn('report-refresh','↻','icon')+'</div>';
  if(r.jev)body+=box(t('기억 검색 결과','Recall results'),stats(stat(t('판정 완료','Evaluated'),r.evaluated),stat(t('Jev 선택','Selected'),r.selected),stat(t('예산 내 선택','Within budget'),r.within),stat(t('실제 발동','Activated'),r.activated.length)))+box(t('Jev 주입 예산 사용량','Jev injection budget usage'),'<div class="sg-between"><strong>'+n(r.jevSpent)+' / '+n(r.settings.budget)+' t</strong></div>'+bar(r.jevSpent,r.settings.budget))+fold('ai',t('Jev AI 사용량','Jev AI usage'),stats(stat(t('입력','Input'),n(r.estimatedInput)),stat(t('요청','Requests'),r.estimatedInput?1:0)));
  else body+=stats(stat(t('전체 발동','Activated'),r.activated.length),stat(t('예산 초과 제외','Excluded by budget'),r.budgetRejected.length));
  body+=r.books.map(b=>fold('usage:'+b.id,b.id+' '+n(r.usage[b.id]||0)+' / '+n(flow.maxFor(b))+' t',bar(r.usage[b.id]||0,flow.maxFor(b))+stats(stat(t('전문 기준 한도','Full-text cap'),n(flow.maxFor(b))),stat(t('사용량','Used'),n(r.usage[b.id]||0)+' t')))).join('');
  body+=fold('recall',t('실제 주입 여부 / 발동한 기억','Actual inclusion / activated lore'),list||(status(t('발동한 로어 없음','No activated lore'))));
  if(selected)body+=box(t(selected.k,selected.en),'<pre class="sg-reader">'+e(t(selected.kr,selected.body))+'</pre>'+actions(btn('entry-close',t('닫기','Close'))));
  body+=fold('decision',t('판정 및 예산 상세','Decision and budget details'),r.candidates.map(x=>'<div class="sg-entry"><strong>'+e(t(x.k,x.en))+'</strong><span class="sg-proof">'+e(labels[x.proof])+'</span></div>').join(''));
  return body;
 }
 function report(){
  if(linkedReport)return linkedReportBody();
  const actualLabels={yes:t('주입 확인','Verified'),no:t('미주입 확인','Omitted'),unknown:t('미확인','Unverified')};
  const list=lore.map(x=>'<div class="sg-entry"><button data-st="entry:'+x.id+'" type="button"><strong>'+e(x.title)+'</strong><small>'+e(x.book)+' / '+e(x.why)+' / '+n(x.tokens)+' t</small></button><span class="sg-proof '+x.proof+'">'+e(actualLabels[x.proof])+'</span></div>').join('');
  const selected=lore.find(x=>x.id===s.entry);
  const reader=selected?box(selected.title,'<pre class="sg-reader">'+e(selected.body)+'</pre>'+actions(btn('entry-close',t('닫기','Close')))):'';
  const recent=fold('runs',t('최근 실행 비교','Recent run comparison'),'<div class="sg-run"><strong>18:30</strong><span>'+t('완료','Completed')+' · 2,400 t</span></div><div class="sg-run"><strong>18:24</strong><span>'+t('완료','Completed')+' · 2,180 t</span></div><div class="sg-run"><strong>18:20</strong><span>'+t('취소','Cancelled')+'</span></div>');
  let body='<div class="sg-report-top"><strong>'+t(s.report==='jev'?'Jev 검색 결과':'로어북 예산 보고서',s.report==='jev'?'Jev search results':'Lorebook budget report')+'</strong>'+btn('report-refresh','↻','icon',false,'aria-label="'+t('보고서 새로고침','Refresh report')+'"')+'</div>';
  if(s.report==='jev')body+=box(t('기억 검색 결과','Recall results'),stats(stat(t('판정 완료','Evaluated'),24),stat(t('Jev 선택','Selected'),8),stat(t('예산 내 선택','Within budget'),5),stat(t('실제 발동','Activated'),4)))+
   box(t('Jev 주입 예산 사용량','Jev injection budget usage'),'<div class="sg-between"><strong>2,400 / 10,000 t</strong><small>24%</small></div>'+bar(2400,10000)+'<small>'+t('전문 기준 추정량','Full-text estimate')+'</small>')+
   fold('ai',t('Jev AI 사용량','Jev AI usage'),stats(stat(t('입력','Input'),'18,200'),stat(t('출력','Output'),'940'),stat(t('요청','Requests'),'1'),stat(t('소요 시간','Elapsed'),'4.2 s'))+'<small>'+t('공급자 보고값 / 캐시 읽기 1,200 t 포함','Provider-reported / includes 1,200 t cache read')+'</small>')+
   fold('recall',t('실제 주입 여부 / 발동한 기억','Actual inclusion / activated lore'),list+reader)+fold('decision',t('판정 및 예산 상세','Decision and budget details'),stats(stat(t('판정 대상','Candidates'),24),stat(t('예산 제외','Excluded by budget'),3),stat(t('미판정','Unevaluated'),0)))+recent;
  else body+=stats(stat(t('전체 발동','Activated'),12),stat(t('예산 초과 제외','Excluded by budget'),3))+
   [['Nexus',1200,8000,2,0],['World',1400,8000,1,3],['Memory',1600,2000,2,4],['NPC',0,8000,0,0]].map(([book,v,m,always,extra])=>fold('usage:'+book,book+'  '+n(v)+' / '+(book==='Memory'?n(m):t('전체 예산','Total budget')),bar(v,m)+stats(stat(t('전문 기준 한도','Full-text cap'),book==='Memory'?n(m):t('개별 제한 없음','No individual cap')),stat(t('사용량','Used'),n(v)+' t'),stat(t('상시 발동','Always-on'),always),stat(t('추가 발동','Additional'),extra)))).join('')+recent;
  return body;
 }
 function companion(){
  const wrap=(title,body)=>'<div class="sg-comparison"><div class="sg-comparison-head">'+e(title)+'</div>'+body+'</div>';
  if(preset==='protection'){
   const p=books.find(b=>b.id==='Memory')?.protect||'normal',m=books.find(b=>b.id==='Memory')?.mode;
   const book=books.find(b=>b.id==='Memory'),available=Math.min(total(),cap(book)??total()),units=Math.floor(available/1000),blue=p==='guarantee'||p==='exempt'||m==='ignore'?6000:p==='protect'?Math.min(6000,units*1000):Math.min(6000,Math.ceil(units*.6)*1000);
   const general=p==='exempt'||m==='ignore'?Math.min(5000,units*1000):Math.max(0,Math.min(5000,units*1000-blue));
   const charged=m==='ignore'?0:p==='exempt'?general:blue+general;
   return wrap(t('보호 방식별 예산 비교 (Jev 미사용)','Budget comparison without Jev'),stats(stat(t('파란불 주입','Always-on inserted'),n(blue)+' t'),stat(t('일반 로어 주입','Other lore inserted'),n(general)+' t'),stat(t('예산 차감','Budget charged'),n(charged)+' t'))+'<div class="sg-comparison-bars"><div class="sg-between"><small>'+t('파란불','Always-on')+'</small><strong>'+n(blue)+' t</strong></div>'+bar(blue,11000)+'<div class="sg-between"><small>'+t('일반 로어','Other lore')+'</small><strong>'+n(general)+' t</strong></div><div class="sg-green">'+bar(general,11000)+'</div></div><small>'+t('1,000토큰씩 발동한 항목을 가정합니다. 모델 및 Jev 한도는 별도입니다.','Assumes activated entries in 1,000-token units. Model and Jev limits are separate.')+'</small>');
  }
  if(preset==='vector'){
   const v=books.find(b=>b.id==='Memory')?.threshold,threshold=v===''?.5:Number(v);
   const candidates=[['벽난로 앞의 약속','Promise by the fireplace',.89],['퀴디치 연습','Quidditch practice',.67],['부엉이 탑의 소포','Owlery parcel',.42]];
   return wrap(t('유사도 점수 비교','Similarity comparison'),'<small>'+t('전체 설정값','Global setting')+' 0.50 / '+t('적용 임계값','Active threshold')+' '+threshold.toFixed(2)+'</small>'+candidates.map(([a,b,score])=>'<div class="sg-entry"><span>'+e(t(a,b))+'</span><strong>'+score.toFixed(2)+'</strong><span class="sg-proof '+(score>=threshold?'yes':'no')+'">'+t(score>=threshold?'통과':'제외',score>=threshold?'Pass':'Exclude')+'</span></div>').join(''));
  }
  if(preset==='group'){
   const b=books.find(x=>x.id==='Memory');if(!b)return '';const o=b.overrides.find(x=>x.id===s.speaker);
   return wrap(t('그룹 발언에 따른 적용','Applied to group speaker'),field(t('이번 발언 캐릭터','Speaking character'),sel('speaker',characters,s.speaker,t('발언 캐릭터','Speaking character')))+status(!o&&b.only?t('이 발언에서는 Memory 제외','Memory excluded for this turn'):t('적용 우선 점수: ','Applied priority: ')+(o?.priority??b.priority)));
  }
  if(preset==='order'){
   const order=books.slice().sort((a,b)=>(b.priority*10000+(b.orderOn&&!b.groupOnly?b.order:0))-(a.priority*10000+(a.orderOn&&!a.groupOnly?a.order:0)));
   return wrap(t('처리 순서 비교 (1:1 채팅)','Processing order comparison (1:1)'),order.map((b,i)=>'<div class="sg-entry"><strong>'+(i+1)+'. '+e(b.id)+'</strong><small>'+t('우선 점수','Priority')+' '+b.priority+(b.orderOn&&!b.groupOnly?' / '+b.order:'')+'</small></div>').join('')+'<small>'+t('다른 발동 조건과 Jev 선별 결과는 고려하지 않은 순서 비교입니다.','Compares ordering only, not other activation or Jev decisions.')+'</small>');
  }
  if(preset==='tendency'){
   const rank={strict:0,cautious:1,balanced:2,generous:3};
   const rows=[[t('세 빗자루 출입 규칙','Three Broomsticks entry rules'),0],[t('동행인이 피하는 음식','Food the companion avoids'),1],[t('버터맥주 메뉴와 영업 관습','Butterbeer menu and customs'),2],[t('식사 후 들를 인근 상점','Nearby shops after dinner'),3],[t('피터의 거미줄 농담','Peter’s web-fluid joke'),4]];
   return wrap(t('장면: 호그스미드에서 식당 찾기','Scene: finding a restaurant in Hogsmeade'),rows.map(([label,r])=>{let yes=r===4?jev.bonus:r<=rank[jev.tendency];return '<div class="sg-entry"><strong>'+e(label)+'</strong><span class="sg-proof '+(yes?'yes':'no')+'">'+t(yes?'고려':'제외',yes?'Consider':'Exclude')+'</span></div>'}).join('')+'<small>'+t('판정 성향 차이를 설명한 비교입니다. 실제 선택 수는 고정되지 않습니다.','Illustrates tendencies, not a fixed AI selection count.')+'</small>');
  }
  if(preset==='adaptive'){
   const all=jev.scope==='all'||jev.scope==='adaptive'&&(jev.estimated<=jev.threshold||!jev.vectors||!jev.hits);
   return wrap(t('검토 범위 비교','Review-scope comparison'),field(t('예상 입력량','Estimated input'),input('j:estimated',jev.estimated,t('예상 입력량','Estimated input'),1))+checkJ('vectors',t('벡터 검색 가능','Vectors available'))+checkJ('hits',t('적격 검색 후보 있음','Eligible search hits'))+status(all?t('전체 적격 항목 판정','Review all eligible entries'):jev.scope==='adaptive'?t('검색 후보 + 기억 단서 보강','Search hits + additional memory cues'):t('기존 검색 후보만 판정','Review search hits only')));
  }
  if(preset==='partial'){
   const eligible=jev.partial&&jev.messageLimit===0&&jev.loreLimit===0&&jev.prompt==='builtin'&&jev.structured&&jev.confident;
   return wrap(t('부분 주입 비교','Partial injection comparison'),checkJ('structured',t('빈 줄로 나뉜 본문 문단이 두 개 이상','At least two body paragraphs separated by blank lines'))+checkJ('confident',t('발췌 확률 0.85 이상','Excerpt probability of at least 0.85'))+stats(stat(t('원문 기준 예산','Full-text budget'),'1,200 t'),stat(t('주입 본문','Inserted text'),eligible?t('필요한 원문 문단','Relevant paragraphs'):t('원문 전체','Full original')))+'<pre class="sg-reader">'+e(eligible?t('Timeline: 첫눈이 오던 저녁\nScene:\n벽난로 앞에서 시리우스와 리무스가 오랫동안 대화했다.\n\n[…]\n\n두 사람은 중요한 결정을 혼자 내리지 않기로 했다.\n\nResult: 서로에게 먼저 이야기하기로 약속했다.','Timeline: First snow\nScene:\nSirius and Remus talked by the fire.\n\n[…]\n\nThey agreed not to make important decisions alone.\n\nResult: They promised to talk first.'):t('Timeline: 첫눈이 오던 저녁\nScene:\n벽난로 앞에서 시리우스와 리무스가 오랫동안 대화했다.\n\n시리우스는 장작을 더 가져왔다.\n\n두 사람은 중요한 결정을 혼자 내리지 않기로 했다.\n\nResult: 서로에게 먼저 이야기하기로 약속했다.','Timeline: First snow\nScene:\nSirius and Remus talked by the fire.\n\nSirius fetched more firewood.\n\nThey agreed not to make important decisions alone.\n\nResult: They promised to talk first.'))+'</pre><small>'+t('전문 기준 1,200토큰은 그대로 차감하며, 남은 공간에 추가 로어를 넣지 않습니다.','Full-text charge remains 1,200 tokens. No additional lore fills the saved space.')+'</small>');
  }
  return '';
 }
 function render(){
  const f=document.activeElement,focus=f&&root.contains(f)?{a:f.dataset.st,n:f.dataset.sf,value:f.type==='radio'?f.value:null}:null;
  const previousScroll=root.querySelector('.sg-view')?.scrollTop||0;const before=focus?f.getBoundingClientRect():null;
  const active=s.menu||s.closed?'<div class="sg-extension-menu"><small>'+t('확장 메뉴','Extensions')+'</small>'+btn('open','⚖ '+t('로어북 예산 관리기','Lorebook Budget Management'),'menu')+'</div>':
  '<div class="sg-window"><header class="sg-title">'+t('🦥 로어북 예산 관리기','🦥 Lorebook Budget Management')+'</header><div class="sg-tabs" role="tablist">'+[['budget',t('예산 관리','Budget')],['jev',t('Jev 호출','Jev recall')],['report',t('검색 결과','Search results')]].map(([id,l])=>btn('tab:'+id,l,'tab',false,'role="tab" aria-selected="'+(s.tab===id)+'"')).join('')+'</div><div class="sg-view" role="tabpanel">'+(s.tab==='budget'?budget():s.tab==='jev'?jevTab():report())+(s.notice?status(s.notice):'')+'</div><footer class="sg-footer">'+btn('close',t('닫기','Close'))+'</footer>'+(s.confirm?'<div class="sg-close-backdrop"><div class="sg-confirm sg-close-prompt" role="dialog" aria-label="'+e(t('저장되지 않은 변경 사항이 있습니다.','There are unsaved changes.'))+'"><strong>'+t('저장되지 않은 변경 사항이 있습니다.','There are unsaved changes.')+'</strong><p>'+t('변경 사항을 저장하시겠습니까?','Would you like to save your changes?')+'</p><div class="sg-close-actions">'+btn('close-save',t('저장 후 닫기','Save and close'),'primary')+btn('close-confirm',t('저장 없이 닫기','Close without saving'))+btn('close-cancel',t('계속 편집','Keep editing'),'sg-close-keep')+'</div></div></div>':'')+(s.debug?'<div class="sg-debug"><div class="sg-between"><strong>'+t('디버그 로그','Debug logs')+'</strong>'+btn('debug-dismiss','×','icon')+'</div><pre>[STLO] Budget manager opened\n[STLO] 3 linked lorebooks\n[STLO] Settings saved</pre>'+actions(btn('log-copy',t('복사','Copy')),btn('debug-close',t('닫기','Close')))+'</div>':'')+'</div>';
  root.innerHTML=active;
  const win=root.querySelector('.sg-window'),view=root.querySelector('.sg-view');
  if(win&&view&&!full){
   win.classList.add('sg-focused');if(!managerGuide||!['budget','debug'].includes(preset))win.querySelector('.sg-title').textContent=title;
   win.querySelector('.sg-tabs')?.remove();win.querySelector('.sg-footer')?.remove();view.removeAttribute('role');
   if(bookFocus){
    if(bookFocus!=='cap')view.querySelector('.sg-total')?.remove();
    view.querySelector('[data-sf="all"]')?.closest('label')?.remove();view.querySelector('.sg-add-row')?.remove();
    if(bookFocus==='cap')view.querySelector('.sg-book-footer details')?.remove();
   }
   if(jevFocus){
    if(jevFocus!=='connection')view.querySelector('.sg-character')?.remove();
    for(const key of ['connection','injection','advanced']){
     const keep=jevFocus==='connection'?'connection':['injection','adaptive'].includes(jevFocus)?'injection':'advanced';
     if(key!==keep)view.querySelector('details[data-fold="'+key+'"]')?.remove();
    }
    const advanced=view.querySelector('details[data-fold="advanced"] .sg-fold-body');
    if(advanced&&['advanced','tendency','prompts','partial'].includes(jevFocus)){
     if(jevFocus==='advanced'){
      const recent=advanced.querySelector('[data-sf="j:recent"]')?.closest('.sg-field');
      const limits=advanced.querySelector('[data-sf="j:loreLimit"]')?.closest('.sg-callout');
      const reset=advanced.querySelector('[data-st="reset-jev"]')?.closest('.sg-actions');
      advanced.replaceChildren(...[recent,limits,reset].filter(Boolean));
     }else if(jevFocus==='tendency'){
      const row=advanced.querySelector('[data-sf="j:tendency"]')?.closest('.sg-field');
      const brief=advanced.querySelector('.sg-tendency-brief'),bonus=advanced.querySelector('[data-sf="j:bonus"]')?.closest('.sg-switch-row');
      advanced.replaceChildren(...[row,brief,bonus].filter(Boolean));
     }else if(jevFocus==='prompts'){
      const prompt=advanced.querySelector('details[data-fold="prompts"]');advanced.replaceChildren(...[prompt].filter(Boolean));
     }else{
      const partial=advanced.querySelector('[data-sf="j:partial"]')?.closest('.sg-switch-row');
      const limits=advanced.querySelector('[data-sf="j:loreLimit"]')?.closest('.sg-callout'),prompt=advanced.querySelector('details[data-fold="prompts"]');
      advanced.replaceChildren(...[partial,limits,prompt].filter(Boolean));
     }
    }
    if(jevFocus==='adaptive'){
     const inj=view.querySelector('details[data-fold="injection"] .sg-fold-body');
     const label=inj?.querySelector('.sg-label'),scope=inj?.querySelector('[data-sf="j:scope"]')?.closest('fieldset'),threshold=inj?.querySelector('[data-sf="j:threshold"]')?.closest('.sg-field');
     if(inj)inj.replaceChildren(...[label,scope,threshold].filter(Boolean));
    }
   }
   if(preset==='debug'&&managerGuide)view.hidden=true;
   else if(preset==='debug')view.innerHTML='<div class="sg-debug-launch">'+btn('debug',t('🐞 디버그 로그','🐞 Debug logs'),'debug')+'</div>';
  }
  if(view&&!s.menu&&!s.closed){
   if(managerGuide&&(full||preset==='budget'||preset==='debug')){
    const heading=win.querySelector('.sg-title');
    heading.innerHTML='<div class="sg-title-group"><span>'+e(heading.textContent)+'</span>'+previewHelpButton(s.tab)+'</div>'+headerTools();
    heading.classList.add('sg-manager-heading');
    if(s.recommend)view.insertAdjacentHTML('afterbegin',recommended());
   }
   const c=companion();
   if(c){const save=view.querySelector('[data-st="save"]')?.closest('.sg-actions');if(save)save.insertAdjacentHTML('beforebegin',c);else view.insertAdjacentHTML('beforeend',c)}
   const save=view.querySelector('[data-st="save"]')?.closest('.sg-actions'),msg=view.querySelector(':scope > .sg-status');
   if(save){save.classList.add('sg-save-row');if(msg)save.insertAdjacentElement('beforebegin',msg)}
   if(full&&win){
    win.classList.add('sg-interactive');
    const footer=win.querySelector('.sg-footer');
    const saveButton=save?.querySelector('[data-st="save"]');
    if(footer&&saveButton){footer.prepend(saveButton);save.remove();}
    else if(footer)footer.insertAdjacentHTML('afterbegin',btn('save',t('설정 저장','Save Settings'),'primary'));
   }
  }
  if(view)view.scrollTop=managerGuide&&s.recommend?0:previousScroll;
  if(s.confirm&&win){
   for(const child of win.children)if(!child.classList.contains('sg-close-backdrop'))child.inert=true;
   win.querySelector('[data-st="close-cancel"]')?.focus({preventScroll:true});
   return;
  }
  if(focus){const next=[...root.querySelectorAll('[data-st],[data-sf]')].find(x=>!x.disabled&&(focus.a&&x.dataset.st===focus.a||focus.n&&x.dataset.sf===focus.n&&(focus.value===null||x.value===focus.value)));if(next){next.focus({preventScroll:true});const after=next.getBoundingClientRect();if(before&&before.bottom>=0&&before.top<=innerHeight&&Math.abs(after.top-before.top)>2)window.scrollBy({top:after.top-before.top,behavior:'instant'})}}
 }
 function updateBook(b,k,v){
  if(k==='mode'){if(b.values[b.mode]!==undefined)b.values[b.mode]=b.cap;b.mode=v;if(b.values[v]!==undefined)b.cap=b.values[v]}
  else if(k==='cap'){b.cap=v;if(b.values[b.mode]!==undefined)b.values[b.mode]=v}
  else if(k.startsWith('group')&&k.includes(':')){const [key,i]=k.split(':'),o=b.overrides[Number(i)];if(!o)return;o[{groupId:'id',groupPriority:'priority',groupOn:'on',groupOrder:'order'}[key]]=v;}
  else b[k]=v;
 }
 function clamp(x){if(x.type!=='number')return x.value;if(x.value===''&&x.dataset.sf.endsWith(':threshold')&&x.dataset.sf.startsWith('b:'))return '';let v=Number(x.value);return Math.min(x.max===''?Infinity:Number(x.max),Math.max(x.min===''?-Infinity:Number(x.min),Number.isFinite(v)?v:0))}
 function change(x,live){
  const f=x.dataset.sf;if(!f||x.type==='file')return;
  if(x.type==='radio'&&!x.checked)return;
  const val=x.type==='checkbox'?x.checked:x.type==='number'?clamp(x):x.value;
  if(f.startsWith('b:')){const [,id,...parts]=f.split(':'),b=books.find(x=>x.id===id),k=parts.join(':');if(!b)return;updateBook(b,k,val)}
  else if(f.startsWith('j:')){let k=f.slice(2);jev[k]=val;if(k==='connection'&&val!=='direct')jev.request='split';if(k==='prompt'){jev.promptBody=jev.custom.find(p=>p.id===val)?.body||'';}if(k==='tendency'){jev.prompt='builtin';jev.promptBody='';}}
  else s[f]=val;
  if(f==='globalPercent'||f==='globalCap'){
   const out=root.querySelector('[data-global-total]');if(out)out.textContent=n(total())+' '+t('토큰','tokens');
   for(const b of books){const c=root.querySelector('[data-conversion="'+b.id+'"]');if(c&&b.mode==='percent')c.textContent=n(cap(b))+' '+t('토큰','tokens')}
   // Global values remain drafts until Save Settings.
  }
  if(!live&&x.type==='number'&&String(val)!==x.value)x.value=val;
  if(live||x.type==='number'||x.type==='text'||x.tagName==='TEXTAREA'){
   if(f.startsWith('b:')&&f.endsWith(':cap')){const b=books.find(b=>b.id===f.split(':')[1]),out=root.querySelector('[data-conversion="'+b.id+'"]');if(out)out.textContent=n(cap(b))+' '+t('토큰','tokens')}
   if(['protection','order','vector','group','adaptive','partial'].includes(preset)&&root.querySelector('.sg-comparison')&&f!=='speaker'){const a=root.querySelector('.sg-comparison');if(f==='j:estimated'){const d=document.createElement('div');d.innerHTML=companion();a.querySelector('.sg-status').textContent=d.querySelector('.sg-status').textContent}else a.outerHTML=companion()}
   return;
  }
  render();
 }
 function move(id,to){let i=books.findIndex(x=>x.id===id),j=books.findIndex(x=>x.id===to);if(i>=0&&j>=0&&i!==j){let [b]=books.splice(i,1);books.splice(j,0,b)}}
 root.addEventListener('toggle',ev=>{const x=ev.target;if(!x.isConnected||!root.contains(x)||!x.dataset?.fold)return;if(x.open)s.open.add(x.dataset.fold);else s.open.delete(x.dataset.fold)},true);
 root.addEventListener('input',ev=>{if(ev.target.matches('input[type=number],input[type=text],textarea'))change(ev.target,true)});
 root.addEventListener('change',async ev=>{
  const x=ev.target;
  if(x.dataset.sf==='prompt-file'){try{let data=JSON.parse(await x.files[0].text());if(typeof data.name!=='string'||typeof data.prompt!=='string'||!data.name.trim()||!data.prompt.trim())throw Error();let id='custom-'+Date.now();jev.custom.push({id,name:data.name.slice(0,80),body:data.prompt});jev.prompt=id;jev.promptBody=data.prompt;s.promptAction='';s.notice=t('프롬프트를 가져왔습니다.','Prompt imported.')}catch{s.notice=t('Jev 프롬프트 JSON 파일을 확인하세요.','Check the Jev prompt JSON file.')}render();return}
  change(x,false)
 });
 root.addEventListener('dragstart',ev=>{let x=ev.target.closest('[data-drag]');if(!x)return;s.drag=x.dataset.drag;ev.dataTransfer.setData('text/plain',s.drag);ev.dataTransfer.effectAllowed='move'});
 root.addEventListener('dragover',ev=>{if(s.drag&&ev.target.closest('[data-book]'))ev.preventDefault()});
 root.addEventListener('drop',ev=>{const to=ev.target.closest('[data-book]')?.dataset.book;if(s.drag&&to){ev.preventDefault();move(s.drag,to);s.drag='';render()}});
 root.addEventListener('dragend',()=>s.drag='');
 root.addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-st]');if(!b||b.disabled)return;const [a,id,i]=b.dataset.st.split(':');s.notice='';
  if(a==='open'){s.menu=false;s.closed=false}
  else if(a==='tab'){s.recommend=false;s.tab=id;if(id==='report')s.report=jev.on?'jev':preset==='report-jev'?'jev':'budget'}
  else if(a==='close'){if(hasDraft())s.confirm='close';else s.closed=true}
  else if(a==='close-save'){saveDrafts();s.recommend=false;s.closed=true;s.confirm=''}
  else if(a==='close-confirm'){books=JSON.parse(savedBooks);jev=JSON.parse(savedJev);s.globalPercent=savedPercent;s.globalCap=savedCap;s.recommendedDraft=false;s.recommend=false;s.closed=true;s.confirm=''}
  else if(a==='close-cancel')s.confirm='';
  else if(a==='add'&&s.add&&!books.some(b=>b.id===s.add)){books.push(baseBook(s.add,false));s.notice=t('로어북 추가됨','Lorebook added')}
  else if(a==='remove'){books=books.filter(b=>b.id!==id||b.linked);s.notice=t('추가 책의 관리 설정을 초기화했습니다.','Added book management reset.')}
  else if(a==='reorder'){const k=books.findIndex(b=>b.id===id);move(id,books[k===0?books.length-1:k-1].id)}
  else if(a==='recommend'){if(hasDraft())s.notice=t('기존 편집 내용을 먼저 저장하거나 취소하세요.','Save or discard existing edits first.');else s.recommend=true}
   else if(a==='recommend-cancel')s.recommend=false
   else if(a==='recommend-apply'){const {percent,limit,roles}=recommendation();s.globalPercent=percent;s.globalCap=limit;for(const b of roles){b.priority=recommendedPriority(b);b.mode='tokens';b.cap=6000;b.values.tokens=6000;}Object.assign(jev,{budget:total(),scope:'all',reading:'full',tendency:'balanced',bonus:true,partial:false,prompt:'builtin',promptBody:'',messageLimit:0,loreLimit:0});s.recommend=false;s.recommendedDraft=true;s.notice=t('권장값이 준비되었습니다. 설정 저장을 눌러 적용하세요.','Recommendations prepared. Press Save Settings to apply.')}
   else if(a==='save')saveDrafts();
  else if(a==='group-add'){const book=books.find(x=>x.id===id),next=characters.find(([k])=>!book.overrides.some(x=>x.id===k));if(next)book.overrides.push({id:next[0],priority:book.priority,on:false,order:0})}
  else if(a==='group-remove')books.find(b=>b.id===id).overrides.splice(Number(i),1);
  else if(a==='key-save'){jev.keySaved=true;s.notice=t('키 저장됨','Key saved')}
  else if(a==='key-test'){s.notice=t('연결 테스트 결과: 연결 가능 (연습)','Connection test result: ready (practice)')}
  else if(a==='reset-jev'){const old=jev;jev={...baseJev(),on:old.on,connection:old.connection,profile:old.profile,keySaved:old.keySaved,custom:old.custom};s.notice=t('기본값 복원','Defaults restored')}
  else if(a==='entry')s.entry=id;
  else if(a==='entry-close')s.entry='';
  else if(a==='report-refresh')s.notice=t('최근 보고서를 다시 표시했습니다.','Latest report refreshed.');
  else if(a==='debug')s.debug=!s.debug;
  else if(a==='debug-close'||a==='debug-dismiss')s.debug=false;
  else if(a==='log-copy'){try{await navigator.clipboard.writeText(root.querySelector('.sg-debug pre').textContent);s.notice=t('로그 복사 완료','Log copied')}catch{s.notice=t('로그를 선택하여 복사하세요.','Select the log to copy.')}}
  else if(a==='prompt-expand'){if(s.open.has('prompt-expand'))s.open.delete('prompt-expand');else s.open.add('prompt-expand')}
  else if(a==='prompt-save-as'||a==='prompt-rename'||a==='prompt-delete'||a==='prompt-import'){s.promptAction=a.slice(7);jev.promptName=a==='prompt-rename'?(jev.custom.find(x=>x.id===jev.prompt)?.name||''):'';}
  else if(a==='prompt-cancel')s.promptAction='';
  else if(a==='prompt-confirm'){
   if(s.promptAction==='delete'){jev.custom=jev.custom.filter(x=>x.id!==jev.prompt);jev.prompt='builtin';jev.promptBody='';s.promptAction=''}
   else{const name=jev.promptName.trim(),body=jev.promptBody.trim()||t('현재 장면에서 구체적인 도움이 되는 로어를 선택합니다.','Select lore with concrete value for the current scene.');if(!name||name.length>80||jev.custom.some(x=>x.name===name&&(s.promptAction!=='rename'||x.id!==jev.prompt))){s.notice=t('중복되지 않는 80자 이하의 이름을 입력하세요.','Enter a unique name up to 80 characters.')}else{if(s.promptAction==='rename')jev.custom.find(x=>x.id===jev.prompt).name=name;else{const pid='custom-'+Date.now();jev.custom.push({id:pid,name,body});jev.prompt=pid;jev.promptBody=body}s.promptAction='';s.notice=t('프롬프트 저장 완료','Prompt saved')}}
  }
  else if(a==='prompt-save'){let p=jev.custom.find(x=>x.id===jev.prompt);if(p&&jev.promptBody.trim()){p.body=jev.promptBody;s.notice=t('프롬프트 저장 완료','Prompt saved')}}
  else if(a==='prompt-export'){let p=jev.custom.find(x=>x.id===jev.prompt),blob=new Blob([JSON.stringify({name:p?.name||'Default',prompt:jev.promptBody||p?.body||'Select lore with concrete value for the current scene.'},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='jev-prompt.json';link.click();URL.revokeObjectURL(url)}
  else return;
  render();
  if(a==='close-cancel')root.querySelector('[data-st="close"]')?.focus({preventScroll:true});
 });
 root.addEventListener('keydown',ev=>{
  if(s.confirm&&ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();s.confirm='';render();root.querySelector('[data-st="close"]')?.focus({preventScroll:true});}
 });
 if(flow)window.addEventListener('sloth-demo-update',ev=>{if(ev.detail.source===root)return;if(ev.detail.kind==='run'&&linkedReport){s.entry='';render()}else if(ev.detail.kind==='global-budget'){s.globalPercent=flow.get().globalPercent;s.globalCap=flow.get().globalCap;savedPercent=s.globalPercent;savedCap=s.globalCap;render()}else if(ev.detail.kind==='budget'&&s.tab==='budget'){books=structuredClone(flow.get().books);savedBooks=JSON.stringify(books);render()}else if(ev.detail.kind==='jev'&&JSON.stringify(jev)===savedJev){jev={...baseJev(),...structuredClone(flow.get().jev)};savedJev=JSON.stringify(jev);if(s.tab==='jev'||s.recommend)render()}});
 render();
}
document.querySelectorAll('[data-stlo-preview]').forEach(mount);
})();
