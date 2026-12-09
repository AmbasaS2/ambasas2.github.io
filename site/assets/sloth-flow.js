(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(a,b)=>ko?a:b,e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=x=>structuredClone(x),num=x=>Number(x).toLocaleString(ko?'ko-KR':'en-US'),dash='—';
const memoryDefaults={nexus:'nexus',memory:'memory',link:true,profile:'memory',prompt:'default',verify:false,core:'constant',current:'constant',anchor:'vector',npc:'vector',older:'vector',hide:true,keep:0};
const state={memory:{...memoryDefaults},books:null,jev:{on:false,budget:10000,scope:'all',reading:'full',tendency:'balanced'},wi:{group:true,order:true,messages:true,tokens:false,original:false,library:false,top:false,drag:false},saved:null,run:null,age:'older',nativeHit:false};
const get=()=>state;
const notify=(kind,source)=>{refresh();window.dispatchEvent(new CustomEvent('sloth-demo-update',{detail:{kind,source}}))};
const configureMemory=(patch,source)=>{for(const k of Object.keys(memoryDefaults))if(k in patch)state.memory[k]=patch[k];notify('memory-config',source)};
const setBooks=(books,source)=>{state.books=clone(books);notify('budget',source)};
const setJev=(jev,source)=>{state.jev=clone(jev);notify('jev',source)};
const setWi=(patch,source)=>{for(const k of Object.keys(state.wi))if(k in patch)state.wi[k]=patch[k];notify('wi',source)};
const makeRecord=(id,book,row,tokens,mode)=>({id,book,k:row.ko,en:row.name,kr:row.kr,body:row.en,mode,keys:id==='scene'?['promise','약속']:id==='letter'?['letter','편지']:[],tokens,reason:mode,evidence:'unknown'});
const saveMemories=(payload,source)=>{
 if(!payload.scenes.length)return;
 const incoming=payload.scenes.map(row=>makeRecord(row.name.includes('The promise')?'scene':'letter','Memory',row,row.name.includes('The promise')?420:300,state.memory.older));
 const old=state.saved?.records?.filter(x=>x.book==='Memory')||[];
 const byId=new Map(old.map(x=>[x.id,x]));incoming.forEach(r=>byId.set(r.id,r));
 const core=makeRecord('core','Nexus',payload.core,240,state.memory.core);
 state.saved={records:[core,...byId.values()],range:payload.range,remaining:payload.remaining,savedCount:payload.count,hidden:payload.hidden,input:24100,output:1560,requests:state.memory.verify?2:1};
 // Missing books are created on approved save; a previous RP snapshot is not retroactively changed.
 if(state.memory.nexus==='none')state.memory.nexus='nexus';
 if(state.memory.memory==='none')state.memory.memory='memory';
 notify('saved',source);
};
const maxFor=book=>{
 if(!book||book.mode==='none'||book.mode==='ignore')return 8000;
 return book.mode==='tokens'?Number(book.cap):Math.round((book.mode==='percent'?8000:32000)*Number(book.cap)/100);
};
function run(source){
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
  if((!protect&&(spent+charge>8000||used+charge>maxFor(b)))||jevSpent+jevCharge>Number(settings.budget||10000)){r.proof='budget';continue}
  spent+=charge;usage[r.book]=used+charge;jevSpent+=jevCharge;
  r.proof=r.fixtureProof||'yes';r.evidence=r.proof;
 }
 const activated=all.filter(r=>['yes','no','unknown'].includes(r.proof));
 const verified=activated.filter(r=>r.proof==='yes');
 state.run={jev:settings.on,settings,books:clone(books),candidates:all,activated,verified,omitted:activated.filter(r=>r.proof==='no'),unknown:activated.filter(r=>r.proof==='unknown'),budgetRejected:all.filter(r=>r.proof==='budget'),evaluated:candidates.filter(r=>r.eligible).length,selected:candidates.filter(r=>r.selected).length,within:candidates.filter(r=>r.selected&&['yes','no','unknown'].includes(r.proof)).length,usage,spent,jevSpent,actual:verified.reduce((sum,r)=>sum+r.tokens,0),estimatedInput:settings.on&&state.saved?18200:0,age:state.age};
 notify('run',source);return state.run;
}
function refresh(){
 document.querySelectorAll('[data-flow-status]').forEach(el=>{
  const kind=el.dataset.flowStatus,has=Boolean(state.saved),r=state.run;
  if(kind==='collection')el.innerHTML=has?'<strong>'+t('저장 완료','Saved')+'</strong><span>'+e(state.saved.records.filter(x=>x.book==='Memory').length+' '+t('개 Scene과 Nexus 갱신','Scenes and Nexus update'))+'</span>':'<strong>'+t('미수집','Not collected')+'</strong><span>'+t('아래 수집 결과를 저장하면 다음 단계에서 같은 기억을 사용합니다.','Save the collection below to use the same memories in the next step.')+'</span>';
  if(kind==='rp')el.innerHTML='<strong>'+t('다음 RP에 적용할 설정','Settings for the next RP')+'</strong><span>Jev '+(state.jev.on?'ON':'OFF')+' / Memory '+e(num(maxFor(state.books?.find(x=>x.id==='Memory')||{mode:'tokens',cap:2000})))+' t</span><span>'+(!has?t('먼저 위에서 기억을 수집해 보세요.','Collect memories above first.'):r?t('설정을 바꾼 뒤 다시 메시지를 보내면 새 결과를 확인할 수 있어요.','Send another message after changing settings to see a new result.'):t('아래 메시지를 보내면 다음 요청에서 어떤 기록이 들어가는지 확인할 수 있어요.','Send the message below to inspect the next request.'))+'</span>';
  if(kind==='result')el.innerHTML=r?'<strong>'+t('최근 RP','Latest RP')+'</strong><span>Jev '+(r.jev?'ON':'OFF')+' / '+r.verified.length+' '+t('개 주입 확인','verified entries')+'</span>':'<strong>'+t('아직 전송한 RP 없음','No RP sent yet')+'</strong><span>'+t('위 채팅에서 메시지를 보내세요.','Send a message in the chat above.')+'</span>';
 });
 const metrics=document.querySelector('[data-sloth-metrics]');
 if(metrics){
  const s=state.saved,r=state.run,stored=s?s.records.reduce((n,x)=>n+x.tokens,0):null;
  const rows=[
   [t('저장된 기억','Stored memory'),stored==null?dash:num(stored)+' t',t('메모리북 기억 개요 / 로어북 매니저 토큰 통계','Memory overview / library token statistics'),'#sloth-library'],
   [t('기억 수집 AI 입력 / 출력','Collection AI input / output'),s?num(s.input)+' / '+num(s.output)+' t':dash,t('메모리북 최근 수집 통계','Memory Books collection statistics'),'memory-books.html#preview-memory-stats'],
   [t('Jev AI 입력 / 전문 예산','Jev input / full-text budget'),r&&r.jev?num(r.estimatedInput)+' / '+num(r.jevSpent)+' t':dash,t('STLO 검색 결과','STLO search results'),'#sloth-stlo-report'],
   [t('실제 주입 확인 로어','Verified injected lore'),r?num(r.actual)+' t':dash,t('월드인포인포 로어 인사이트','WorldInfo Info Lore Insight'),'#sloth-insight']
  ];
  metrics.innerHTML='<div class="sl-metric-grid">'+rows.map(([title,value,where,url])=>'<div class="sl-metric"><strong>'+e(title)+'</strong><b>'+e(value)+'</b><a href="'+url+'">'+e(where)+' ↗</a></div>').join('')+'</div>';
 }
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
document.addEventListener('change',ev=>{const x=ev.target;if(x.dataset.flowField==='age'){state.age=x.value;notify('scenario',x)}else if(x.dataset.flowField==='native-hit'){state.nativeHit=x.checked;notify('scenario',x)}});
document.addEventListener('click',async ev=>{const copy=ev.target.closest('[data-flow-copy]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.flowCopy);copy.textContent=t('복사 완료','Copied')}catch{copy.textContent=t('주소를 직접 복사','Copy the URL manually')}return}const b=ev.target.closest('[data-flow-open-library]');if(!b)return;
 const root=b.closest('[data-sloth-library]'),records=(state.saved?.records||[]).map(r=>({book:r.book,title:r.en,translatedTitle:r.k,original:r.body,translation:r.kr,keys:r.keys,mode:r.mode}));
 if(!records.length)return;
 const frame=document.createElement('iframe');frame.className='lm-guide-frame lm-reader-frame sloth-library-frame';frame.title=t('독립 서재','Independent library');frame.style.height='640px';frame.src='../assets/lore-manager-native/preview.html?v=suite6&panel=suite&lang='+(ko?'ko':'en')+'&records='+encodeURIComponent(JSON.stringify(records));root.replaceChildren(frame);
});
window.slothFlow={get,configureMemory,setBooks,setJev,setWi,saveMemories,run,maxFor};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
})();
