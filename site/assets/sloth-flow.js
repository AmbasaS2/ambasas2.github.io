(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(a,b)=>ko?a:b,e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=x=>structuredClone(x),num=x=>Number(x).toLocaleString(ko?'ko-KR':'en-US'),dash='—';
const memoryDefaults={nexus:'nexus',memory:'memory',link:true,profile:'memory',prompt:'default',verify:false,core:'constant',current:'constant',anchor:'vector',npc:'vector',older:'vector',hide:true,keep:0,applyStloBudget:false,translateCollected:false};
const state={globalPercent:25,globalCap:0,memory:{...memoryDefaults},books:null,jev:{on:true,connection:'profile',profile:'nano',budget:10000,scope:'all',reading:'full',tendency:'balanced'},wi:{group:true,order:true,messages:true,tokens:false,splitDateTitle:false,closeOutside:true,original:false,library:false,top:false,drag:false},saved:null,run:null,age:'older',nativeHit:false};
const get=()=>state;
const notify=(kind,source)=>{refresh();window.dispatchEvent(new CustomEvent('sloth-demo-update',{detail:{kind,source}}))};
const configureMemory=(patch,source)=>{for(const k of Object.keys(memoryDefaults))if(k in patch)state.memory[k]=patch[k];notify('memory-config',source)};
const totalBudget=()=>Math.min(Math.round(32000*state.globalPercent/100),state.globalCap>0?state.globalCap:Infinity);
const setGlobalBudget=(percent,cap,source)=>{state.globalPercent=percent;state.globalCap=cap;notify('global-budget',source)};
const setBooks=(books,source)=>{state.books=clone(books);notify('budget',source)};
const setJev=(jev,source)=>{state.jev=clone(jev);notify('jev',source)};
const setWi=(patch,source)=>{for(const k of Object.keys(state.wi))if(k in patch)state.wi[k]=patch[k];notify('wi',source)};
const makeRecord=(id,book,row,tokens,mode)=>({id,book,k:row.ko,en:row.name,kr:row.kr,body:row.en,mode,keys:id==='scene'?['promise','약속']:id==='letter'?['letter','편지']:[],tokens,reason:mode,evidence:'unknown'});
const saveMemories=(payload,source,example=false)=>{
 if(!payload.scenes.length)return;
 const incoming=payload.scenes.map(row=>makeRecord(row.name.includes('The promise')?'scene':'letter','Memory',row,row.name.includes('The promise')?420:300,state.memory.older));
 const old=state.saved&&!state.saved.example?state.saved.records.filter(x=>x.book==='Memory'):[];
 const byId=new Map(old.map(x=>[x.id,x]));incoming.forEach(r=>byId.set(r.id,r));
 const core=makeRecord('core','Nexus',payload.core,240,state.memory.core);
 state.saved={example,records:[core,...byId.values()],range:payload.range,remaining:payload.remaining,savedCount:payload.count,hidden:payload.hidden,input:24100,output:1560,requests:state.memory.verify?2:1};
 // Missing books are created on approved save; a previous RP snapshot is not retroactively changed.
 if(state.memory.nexus==='none')state.memory.nexus='nexus';
 if(state.memory.memory==='none')state.memory.memory='memory';
 notify('saved',source);
};
const maxFor=book=>{
 if(!book||book.mode==='none'||book.mode==='ignore')return totalBudget();
 return book.mode==='tokens'?Number(book.cap):Math.floor((book.mode==='percent'?totalBudget():32000)*Number(book.cap)/100);
};
function run(source,example=false){
 const settings=clone(state.jev),books=state.books||[{id:'Nexus',priority:5,mode:'none'},{id:'World',priority:4,mode:'none'},{id:'Memory',priority:3,mode:'tokens',cap:2000}];
 const bookMap=new Map(books.map(b=>[b.id,b]));
 const stored=(state.saved?.records||[]).map(clone);
 const candidates=stored.map(r=>{
  const book=bookMap.get(r.book)||{id:r.book,priority:3,mode:'none'};
  const mode=r.book==='Memory'?(state.age==='recent'?'constant':r.mode):r.mode;
  const native=mode==='constant'||(['vector','keyword'].includes(mode)&&state.nativeHit&&r.id==='scene');
  const viaJev=settings.on&&!book.exclude&&mode!=='disabled'&&mode!=='constant'&&(settings.scope!=='filtered'||native);
  const jevSelected=viaJev&&r.id==='scene';
  return {...r,mode,reason:jevSelected?'jev':mode,eligible:viaJev,selected:jevSelected,requested:mode!=='disabled'&&(native||jevSelected),proof:'not-activated',priority:book.priority||3,bookInfo:book};
 });
 // Two independent, already-activated background records illustrate capture states.
 const background=state.saved?[
  {id:'omitted',book:'World',k:'금서 구역 출입 규칙',en:'Restricted Section rules',kr:'금서 구역은 허가 없이 들어갈 수 없다.',body:'The Restricted Section requires permission.',mode:'constant',reason:'constant',keys:[],tokens:90,requested:true,eligible:false,selected:false,proof:'not-activated',priority:4,bookInfo:bookMap.get('World')||{id:'World',mode:'none'},fixtureProof:'no'},
  {id:'unknown',book:'World',k:'호그와트의 옛 비밀 통로',en:'An old Hogwarts passage',kr:'성 안에는 오래된 비밀 통로가 있다.',body:'An old secret passage exists in the castle.',mode:'vector',reason:'vector',keys:[],tokens:70,requested:true,eligible:false,selected:false,proof:'not-activated',priority:4,bookInfo:bookMap.get('World')||{id:'World',mode:'none'},fixtureProof:'unknown'}
 ]:[];
 const all=[...candidates,...background].sort((a,b)=>b.priority-a.priority||Number(b.mode==='constant')-Number(a.mode==='constant'));
 let spent=0,jevSpent=0;const usage={};
 for(const r of all){
  if(!r.requested)continue;
  const b=r.bookInfo,ignore=b.mode==='ignore',protect=r.mode==='constant'&&b.protect==='guarantee',exempt=r.mode==='constant'&&b.protect==='exempt',charge=ignore||exempt?0:r.tokens;
  const jevCharge=settings.on&&!b.exclude?r.tokens:0;
  const used=usage[r.book]||0;
  if((!protect&&(spent+charge>totalBudget()||used+charge>maxFor(b)))||jevSpent+jevCharge>Number(settings.budget||10000)){r.proof='budget';continue}
  spent+=charge;usage[r.book]=used+charge;jevSpent+=jevCharge;
  r.proof=r.fixtureProof||'yes';r.evidence=r.proof;
 }
 const activated=all.filter(r=>['yes','no','unknown'].includes(r.proof));
 const verified=activated.filter(r=>r.proof==='yes');
 state.run={example,jev:settings.on,settings,books:clone(books),candidates:all,activated,verified,omitted:activated.filter(r=>r.proof==='no'),unknown:activated.filter(r=>r.proof==='unknown'),budgetRejected:all.filter(r=>r.proof==='budget'),evaluated:candidates.filter(r=>r.eligible).length,selected:candidates.filter(r=>r.selected).length,within:candidates.filter(r=>r.selected&&['yes','no','unknown'].includes(r.proof)).length,usage,spent,jevSpent,actual:verified.reduce((sum,r)=>sum+r.tokens,0),estimatedInput:settings.on&&state.saved?18200:0,age:state.age};
 notify('run',source);return state.run;
}
function prepareExample(scenes,core){
 if(state.saved)return;
 // Seed the example, not a claim that a visitor already clicked Save.
 saveMemories({scenes,core,range:'#120–#141',remaining:4,count:22,hidden:'#120–#141'},null,true);
 run(null,true);
}
function refresh(){
 document.querySelectorAll('[data-flow-status]').forEach(el=>{
  const kind=el.dataset.flowStatus,has=Boolean(state.saved),r=state.run;
  if(kind==='collection')el.innerHTML=has&&!state.saved.example?'<strong>'+t('저장 완료','Saved')+'</strong><span>'+e(state.saved.records.filter(x=>x.book==='Memory').length+' '+t('개 Scene과 Nexus 갱신','Scenes and Nexus update'))+'</span>':'<strong>'+t('수집해 보기','Try collecting')+'</strong><span>'+t('다른 체험창에는 기억을 미리 준비해 두었어요. 아래에서 직접 수집하고 저장해도 됩니다.','Memories are ready in the other panels. You can also collect and save them yourself below.')+'</span>';
  if(kind==='rp')el.innerHTML='<strong>'+t('다음 RP에 적용할 설정','Settings for the next RP')+'</strong><span>Jev '+(state.jev.on?'ON':'OFF')+' / Memory '+e(num(maxFor(state.books?.find(x=>x.id==='Memory')||{mode:'tokens',cap:2000})))+' t</span><span>'+(!has?t('먼저 위에서 기억을 수집해 보세요.','Collect memories above first.'):r?t('설정에 따라 어떤 기억이 들어가는지 아래 메시지를 보내 확인하세요.','Send the message below to compare recall under the selected settings.'):t('아래 메시지를 보내면 다음 요청에서 어떤 기록이 들어가는지 확인할 수 있어요.','Send the message below to inspect the next request.'))+'</span>';
  if(kind==='result')el.innerHTML=r?'<strong>'+t(r.example?'미리 준비한 RP 예시':'방금 전송한 RP 예시',r.example?'Prepared RP example':'Latest RP example')+'</strong><span>Jev '+(r.jev?'ON':'OFF')+' / '+r.verified.length+' '+t('개 주입 확인','verified entries')+'</span>':'<strong>'+t('아직 전송한 RP 없음','No RP sent yet')+'</strong><span>'+t('위 채팅에서 메시지를 보내세요.','Send a message in the chat above.')+'</span>';
 });
 const metrics=document.querySelector('[data-sloth-metrics]');
 if(metrics&&state.saved&&state.run){
  const s=state.saved,r=state.run,stored=s.records.reduce((n,x)=>n+x.tokens,0),nexus=s.records.filter(x=>x.book==='Nexus').reduce((n,x)=>n+x.tokens,0),memory=stored-nexus;
  const token=v=>num(v)+' '+t('토큰','tokens');
  const line=(label,value)=>'<div class="sl-metric-line"><span>'+e(label)+'</span><b>'+e(value)+'</b></div>';
  const card=(id,ext,question,lines,desc,where,url)=>'<div class="sl-metric" data-metric="'+id+'"><small>'+e(ext)+'</small><strong>'+e(question)+'</strong><div class="sl-metric-values">'+lines+'</div><p>'+e(desc)+'</p><a href="'+url+'">'+e(where)+' ↓</a></div>';
  metrics.innerHTML='<div class="sl-metric-context"><span>'+t(r.example?'미리 준비한 예시 수치':'최근 체험 결과',r.example?'Prepared example values':'Latest demo results')+'</span><span>Jev '+(r.jev?'ON':'OFF')+'</span></div><div class="sl-metric-grid">'+
  card('stored',t('🦥 메모리북 / 🦦 로어북 매니저','🦥 Memory Books / 🦦 Lorebook Manager'),t('지금까지 저장한 기억의 분량은?','How much memory is stored?'),line(t('두 책 합계','Both books'),token(stored))+line('Nexus',token(nexus))+line('Memory',token(memory)),t('로어북에 저장된 본문 전체의 양이에요. 아직 호출하지 않은 기억도 포함합니다.','The full text stored in both books, including entries that were not recalled.'),t('저장된 책의 토큰 통계','Stored book statistics'),'#sloth-stored-tokens')+
  card('collection',t('🦥 메모리북','🦥 Memory Books'),t('기억 수집에 AI를 얼마나 썼을까?','How much AI usage did collection take?'),line(t('입력','Input'),token(s.input))+line(t('출력','Output'),token(s.output)),t('수집 AI가 읽은 대화·설정과 생성한 요약의 분량입니다. 저장된 기억 크기와는 달라요.','What the collection AI reads and generates, not the size of the saved memories.'),t('최근 수집 통계','Recent collection statistics'),'#sloth-stats')+
  card('jev','⚖️ STLO',t('Jev는 얼마나 읽고 골랐을까?','How much did Jev read and select?'),r.jev?line(t('판정 AI 입력','AI input'),token(r.estimatedInput))+line(t('주입 예산 사용 / 한도','Budget used / limit'),num(r.jevSpent)+' / '+token(r.settings.budget)):line(t('Jev 호출','Jev recall'),t('꺼짐','Off')),t('판정에 읽은 양과 선택한 기억의 전문 기준 예산은 서로 달라요.','AI input and the full-text recall budget measure different quantities.'),t('검색 결과','Search results'),'#sloth-stlo-report')+
  card('actual',t('🔖 월드인포인포','🔖 World Info Info'),t('이번 RP에 실제로 들어간 기억은?','How much lore actually entered this RP?'),line(t('주입 확인 로어','Verified lore'),token(r.actual))+line(t('주입 확인 항목','Verified entries'),r.verified.length+' '+t('개','entries')),t('이번 전송 요청에서 삽입이 확인된 로어만 셉니다. 미주입과 미확인 항목은 포함하지 않아요.','Counts only lore verified in the latest request, excluding omitted and unverified entries.'),t('로어 인사이트','Lore Insight'),'#sloth-insight')+
  '</div>';
 }
 const tokenFrame=document.querySelector('[data-sloth-lm="tokens"]');
 if(tokenFrame&&state.saved){
  const rows=state.saved.records.map(r=>({book:r.book,title:r.en,translatedTitle:r.k,original:r.body,translation:r.kr,keys:r.keys,mode:r.mode,tokens:r.tokens}));
  const key=JSON.stringify(rows);
  if(tokenFrame.dataset.recordsKey!==key){tokenFrame.dataset.recordsKey=key;tokenFrame.src='../assets/lore-manager-native/preview.html?v=suite7&panel=suite-tokens&lang='+(ko?'ko':'en')+'&records='+encodeURIComponent(key)}
 }
 document.querySelectorAll('[data-flow-field="jev"]').forEach(x=>x.checked=state.jev.on);
 const lib=document.querySelector('[data-sloth-library]');
 if(lib){
  const records=state.saved?.records||[];
  const key=JSON.stringify(records.map(r=>[r.id,r.body,r.kr,r.mode]));
  if(lib.dataset.recordsKey!==key){
   lib.dataset.recordsKey=key;
   lib.innerHTML=records.length?'<div class="sl-library-entry"><button type="button" data-flow-open-library>🦦 '+t('독립 서재 열기','Open the independent library')+'</button><span>'+t('주입되지 않은 기억도 읽을 수 있어요.','You can read memories even when they were not injected.')+'</span></div>':'<div class="sl-library-entry"><a href="#sloth-collect">'+t('먼저 기억 수집하기','Collect memories first')+' ↑</a></div>';
  }
 }
}
document.addEventListener('change',ev=>{const x=ev.target;if(x.dataset.flowField==='age'){state.age=x.value;notify('scenario',x)}else if(x.dataset.flowField==='native-hit'){state.nativeHit=x.checked;notify('scenario',x)}else if(x.dataset.flowField==='jev'){setJev({...state.jev,on:x.checked},x)}});
document.addEventListener('click',async ev=>{const copy=ev.target.closest('[data-flow-copy]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.flowCopy);copy.textContent=t('복사 완료','Copied')}catch{copy.textContent=t('주소를 직접 복사','Copy the URL manually')}return}const b=ev.target.closest('[data-flow-open-library]');if(!b)return;
 const root=b.closest('[data-sloth-library]'),records=(state.saved?.records||[]).map(r=>({book:r.book,title:r.en,translatedTitle:r.k,original:r.body,translation:r.kr,keys:r.keys,mode:r.mode}));
 if(!records.length)return;
 const frame=document.createElement('iframe');frame.className='lm-guide-frame lm-reader-frame sloth-library-frame';frame.title=t('독립 서재','Independent library');frame.style.height='640px';frame.src='../assets/lore-manager-native/preview.html?v=suite7&panel=suite&lang='+(ko?'ko':'en')+'&records='+encodeURIComponent(JSON.stringify(records));root.replaceChildren(frame);
});
window.slothFlow={get,configureMemory,setGlobalBudget,setBooks,setJev,setWi,saveMemories,run,maxFor,prepareExample};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
})();
