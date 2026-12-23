(()=>{'use strict';
const ko=document.documentElement.lang==='ko',t=(a,b)=>ko?a:b;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const texts={
 constant:t('상시 주입','Always active'),keyword:t('키워드 일치','Keyword match'),jev:t('Jev 기억 호출','Jev recall'),vector:t('벡터 검색','Vector search'),sticky:t('Sticky 유지','Sticky continuation'),external:t('외부 활성화','External activation'),decorator:t('@@activate 지시','@@activate directive'),unknown:t('발동 원인 확인 불가','Unknown activation cause')
};
const why={
 constant:t('상시 주입 설정에 따라 발동된 로어입니다.','Activated by its constant setting.'),
 keyword:t('설정된 키워드가 검색 대상 내용과 일치했습니다.','A configured keyword matched the scanned content.'),
 jev:t('Jev가 이번 답변에 필요한 기억으로 선택한 로어입니다.','Jev selected this memory for the reply.'),
 vector:t('벡터 검색에서 관련 내용으로 선택되었습니다.','Selected by vector search.'),
 sticky:t('앞서 발동된 로어가 고정 활성화를 유지하고 있습니다.','An earlier activation remains sticky.'),
 external:t('다른 확장 또는 실리태번 이벤트로 활성화되었습니다.','Activated by an external extension or SillyTavern event.'),
 decorator:t('@@activate 지시에 따라 활성화되었습니다.','Activated by an @@activate directive.'),
 unknown:t('구체적인 발동 이유가 기록되지 않았습니다.','The exact activation cause was not recorded.')
};
const icons={constant:'🔵',keyword:'🟢',vector:'🔗',sticky:'📌',jev:'🔮',external:'↗',decorator:'@',unknown:'?'};
const entries=[
 ['core','Nexus','마루더즈의 약속','The Marauders’ pact','constant','constant',[],49,'yes','리무스, 시리우스, 제임스, 피터는 서로의 비밀을 지켜 주기로 약속했다.','Remus, Sirius, James and Peter have sworn to keep each other’s secrets.'],
 ['scene','Memory','012 - 2032/04/08 | 도서관에서의 화해','012 - 2032/04/08 | Reconciliation in the library','vector','jev',[],96,'yes','제임스는 도서관에서 리무스에게 사과했다.\n\n시리우스는 빌린 책을 서가에 돌려놓았다.\n\n친구들은 다음 보름달 계획을 함께 세우기로 했다.','James apologized to Remus in the library.\n\nSirius returned a book to the shelf.\n\nThe friends agreed to plan for the next full moon together.'],
 ['james','Characters','제임스 포터','James Potter','keyword','keyword',['James','제임스'],61,'yes','퀴디치와 장난을 좋아하지만 친구들에게는 충실하다. 시리우스와 늘 새로운 장난을 계획한다.','He loves Quidditch and mischief, but is loyal to his friends. He is always planning a new prank with Sirius.'],
 ['library','Hogwarts','금서 구역','Restricted Section','vector','keyword',['library','도서관'],75,'yes','도서관 뒤편의 금서 구역. 허가 없이는 출입할 수 없으며 밤에는 사서의 감시를 피해야 한다.','The Restricted Section lies behind the library. Entry requires permission, and after dark students must evade the librarian.'],
 ['sirius','Characters','시리우스 블랙','Sirius Black','keyword','sticky',[],63,'yes','리무스와 함께 비밀 통로를 찾고 있다. 아직 제임스에게는 말하지 않았다.','He is looking for a secret passage with Remus and has not told James yet.'],
 ['outlet','Hogwarts','마루더즈 지도','The Marauder’s Map','constant','constant',[],44,'yes','지도는 호그와트 안의 사람과 비밀 통로를 보여 준다.','The map reveals people and hidden passages within Hogwarts.'],
 ['peter','Characters','피터 파커','Peter Parker','vector','vector',[],53,'yes','피터는 거미줄 발사기와 카메라를 들고 호그와트에 적응하는 중이다.','Peter is adjusting to Hogwarts with his camera and web shooters.'],
 ['external','Memory','리무스의 비밀','Remus’s secret','keyword','external',[],39,'yes','친구들은 보름달 밤에 리무스를 혼자 두지 않기로 했다.','The friends decided not to leave Remus alone on the full moon.'],
 ['decorator','Hogwarts','비밀 통로','Secret passage','keyword','decorator',[],32,'yes','일곱 번째 층의 숨겨진 통로가 열린다.','A hidden passage opens on the seventh floor.'],
 ['unknownCause','Memory','첫 번째 장난','The first prank','keyword','unknown',[],34,'yes','친구들이 함께 저지른 첫 장난의 기억.','A memory of the friends’ first prank together.'],
 ['omitted','Hogwarts','호그스미드 방문 일정','Hogsmeade schedule','keyword','keyword',['Hogsmeade'],null,'no','토요일에 호그스미드로 출발한다.','They leave for Hogsmeade on Saturday.'],
 ['unknown','Memory','처음 만난 날','The first meeting','vector','vector',[],null,'unknown','친구들은 기차에서 처음 만났다.','The friends first met on the train.'],
 ['variable','Hogwarts','야간 통행 허용','Night access flag','constant','constant',[],null,'variable','1','1']
].map(([id,book,k,en,mode,reason,keys,tokens,evidence,kr,body],i)=>({id,book,k,en,mode,reason,keys,tokens,evidence,kr,body,i}));
const main=entries.slice(0,6), all=entries.slice(0,10);
const find=id=>entries.find(x=>x.id===id)||entries[2];
const settingRows=[
 ['group','▤',t('로어북별로 묶기','Group by lorebook')],
 ['order','≡',t('주입 순서대로 표시','Show in injection order')],
 ['messages','☏',t('대화 메시지 위치 표시','Show chat message positions')],
 ['tokens','▦',t('주입 로어 토큰 합계 표시','Show injected lore token total')],
 ['splitDateTitle','▤',t('날짜와 제목 분리','Split date and title')],
 ['closeOutside','↖',t('바깥을 누르면 닫기','Close when clicking outside')],
 ['original','文',t('원문으로 보기','View original text')],
 ['library','▱',t('로북매 독립 서재 연동','Link Lorebook Library')],
 ['top','▣',t('책 버튼을 챗탑바에 표시','Show book in Chat Top Bar')],
 ['drag','✥',t('책 버튼 드래그 허용','Allow dragging the book button')]
];
const bookSvg='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 2h15a2 2 0 0 1 2 2v16H6a3 3 0 0 1-3-3V4a2 2 0 0 1 1-2zm2 16a1 1 0 0 0 0 2h13v-2H6zm7-13a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 1.4c.5.5.9 1.5 1.1 2.6h-2.2c.2-1.1.6-2.1 1.1-2.6zM9.5 9a3.6 3.6 0 0 1 1.8-2.2c-.2.7-.4 1.5-.5 2.2zm0 1.4h1.3c.1.8.3 1.6.5 2.3a3.6 3.6 0 0 1-1.8-2.3zm3.5 3.2c-.5-.5-.9-1.5-1.1-2.6h2.2c-.2 1.1-.6 2.1-1.1 2.6zm1.7-.9c.2-.7.4-1.5.5-2.3h1.3a3.6 3.6 0 0 1-1.8 2.3zm.5-3.7c-.1-.7-.3-1.5-.5-2.2A3.6 3.6 0 0 1 16.5 9z" fill-rule="evenodd"/></svg>';
const btn=(id,label,cls='',more='')=>'<button type="button" class="'+cls+'" data-wi="'+e(id)+'" '+more+'>'+e(label)+'</button>';
const bar=(n)=>'<div class="stwii--insight-bar" aria-hidden="true"><div class="stwii--insight-bar-fill" style="width:'+Math.max(0,Math.min(n,100))+'%"></div></div>';
const term=(label,help,icon=false)=>'<button type="button" class="stwii--insight-term'+(icon?' stwii--insight-reason-icon':'')+'" data-wi-term="'+e(help)+'" aria-expanded="false">'+e(label)+'</button>';
let activePreview=null;
document.addEventListener('click',ev=>{
 if(activePreview&&!activePreview.root.contains(ev.target))activePreview.dismiss();
},true);
function mount(root){
 const preset=root.dataset.wiiPreview;
 const flow=root.dataset.slothRole?window.slothFlow:null,flowRole=root.dataset.slothRole;
 const latest=()=>flow?.get().run;
 const find=id=>flow?(latest()?.activated.find(x=>x.id===id)||latest()?.candidates.find(x=>x.id===id)):entries.find(x=>x.id===id)||entries[2];
 const contextual=!['quick','chat','docked'].includes(preset);
 const s={group:true,order:true,messages:true,tokens:false,splitDateTitle:false,closeOutside:true,original:false,library:false,top:false,drag:false,hasTop:true,libraryAvailable:true,screen:'closed',entry:'james',count:preset==='chat'?0:main.length,extra:preset==='reasons',input:'',messagesList:[],output:'',notice:'',pos:null,prev:'list',log:'',generating:false};
 if(s.extra)s.count=all.length;
 if(['docked','order','reasons'].includes(preset))s.screen='list';
 if(preset==='docked'){s.top=true;s.tokens=true}
 if(preset==='order')s.group=false;
 if(preset==='reader'){s.screen='reader';s.entry='scene'}
 if(preset==='reasons')s.entry='library';
 if(['translation','settings'].includes(preset))s.screen='settings';
 if(preset==='debug')s.screen='debug';
 if(['insight','excluded'].includes(preset))s.screen='insight';
 if(preset==='report'){s.screen='report';s.input='/sloth-wi-report'}
 if(preset==='commands'){s.screen='commands';s.input='/sloth-wi-position-reset';s.drag=true;s.pos={left:52,bottom:48}}
 if(flow){Object.assign(s,flow.get().wi);s.count=latest()?.verified.length||0;if(flowRole==='verify'||flowRole==='read')s.screen='list';if(flowRole==='rp')s.input=t('왜 또 나한테 숨겼어?','Why did you hide it from me again?');}
 const visible=()=>flow?(latest()?.verified||[]):s.count?(s.extra?all:main):[];
 const omitted=()=>flow?(latest()?.omitted||[]):[find('omitted')];
 const unknown=()=>flow?(latest()?.unknown||[]):[find('unknown')];
 const variables=()=>flow?[]:[find('variable')];
 const title=x=>s.original?x.en:t(x.k,x.en);
 const total=()=>visible().reduce((a,x)=>a+(x.tokens||0),0);
 const token=n=>n==null?t('미계산','Unmeasured'):n.toLocaleString()+' '+t('토큰','tokens');
 const badge=()=>'<button type="button" data-wi="book" class="stwii--trigger'+(s.top?' stwii--trigger-docked':'')+'" data-stwii--badge-count="'+s.count+'" title="'+e(t('책 버튼 (우클릭: 설정)','Book (right-click: settings)'))+'" aria-label="'+e(t('책 버튼','Book button'))+'" aria-haspopup="true" aria-expanded="'+(s.screen==='list'||s.screen==='settings')+'"'+(!s.top&&s.pos?' style="left:'+s.pos.left+'px;bottom:'+s.pos.bottom+'px"':'')+'>'+bookSvg+'</button>';
 function listTitle(label){
  const parts=/^(\s*\d+\s*[-–—]\s*\d{4}[-/.]\d{1,2}[-/.]\d{1,2}(?:\s*[-–—~〜]\s*(?:(?:\d{4}[-/.])?\d{1,2}[-/.])?\d{1,2})?)(\s*[|｜]\s*)(\S[\s\S]*)$/u.exec(label);
  return parts?'<span class="stwii--date-meta">'+e(parts[1])+'</span><span class="stwii--date-separator">'+e(parts[2])+'</span><span class="stwii--date-name">'+e(parts[3])+'</span>':e(label);
 }
 function item(x,docked){
  let dot=docked&&['keyword','constant'].includes(x.mode)&&x.reason!=='jev';
  let mark=x.reason==='jev'?'🔮':icons[x.mode];
  return '<button type="button" class="stwii--entry stwii--actionable wii-lore-row" data-wi="entry:'+x.id+'" title="'+e(title(x))+'"><span class="stwii--strategy'+(dot?' stwii--dock-dot stwii--dock-dot-'+(x.mode==='keyword'?'normal':'constant'):'')+'">'+mark+'</span><span class="stwii--title">'+listTitle(title(x))+(!s.group&&!docked?' <small class="stwii--title-meta">'+e(x.book)+'</small>':'')+'</span>'+(x.reason==='sticky'?'<span class="stwii--sticky" title="'+t('앞으로 3회 더 고정 활성화','3 more sticky activations')+'">📌 3</span>':'')+'</button>';
 }
 const panelPos=(config=false)=>!s.top&&s.pos?' style="left:min('+s.pos.left+'px,max(8px,calc(100% - '+(config?248:253)+'px)));bottom:min('+(s.pos.bottom+41)+'px,calc(100% - '+(config?355:285)+'px))"':'';
 const tokenFooter=()=>'<div class="stwii--token-total"><span>'+t('주입 로어 토큰 합계','Injected lore token total')+'</span><strong class="stwii--token-total-value">'+(s.generating?t('미계산','Unmeasured'):token(total()))+'</strong></div>';
 const messageMarker=()=>'<div class="stwii--entry stwii--messages"><span class="stwii--dock-message-label">'+t('☏ 대화 메시지','☏ Chat messages')+'</span><span class="stwii--strategy">'+t('3개','3')+'</span><span class="stwii--title"><span class="stwii--first">'+t('제임스, 도서관에 갈래?','James, shall we go to the library?')+'</span><span class="stwii--sep">…</span><span class="stwii--last">'+t('좋아. 시리우스도 데려가자.','Sure. Let’s bring Sirius too.')+'</span></span></div>';
 const author=()=>'<div class="stwii--entry stwii--note"><span class="stwii--strategy">▤</span><span class="stwii--title">'+t('작가 노트','Author’s Note')+'</span></div>';
 function list(docked){
  let xs=visible().slice(),body='';
  if(!s.order)xs.sort((a,b)=>title(a).localeCompare(title(b)));
  if(s.group&&!docked){
   const groups=new Map;xs.forEach(x=>{if(!groups.has(x.book))groups.set(x.book,[]);groups.get(x.book).push(x)});
   for(const [book,items] of groups)body+='<div class="stwii--world">'+e(book)+'</div>'+items.map(x=>item(x,false)).join('');
  }else if(docked){
   for(let i=0;i<xs.length;){
    if(s.order&&s.messages&&i===2)body+=messageMarker();
    if(s.order&&s.messages&&i===4)body+=author();
    const first=xs[i],group=[first];let j=i+1;
    while(j<xs.length&&xs[j].book===first.book&&(!s.order||!s.messages||![2,4].includes(j)))group.push(xs[j++]);
    body+='<div class="stwii--dock-lore-card"><div class="stwii--dock-lore-heading"><span>'+e(first.book)+'</span><span class="stwii--dock-count">'+group.length+'</span></div>'+group.map(x=>item(x,true)).join('')+'</div>';i=j;
   }
  }else xs.forEach((x,i)=>{if(s.order&&s.messages&&i===2)body+=messageMarker();if(s.order&&s.messages&&i===4)body+=author();body+=item(x,false)});
  if(!xs.length)body='<div class="stwii--entry">'+t('주입 확인 로어가 없습니다.','No verified inserted lore.')+'</div>';
  return '<div class="stwii--panel stwii--list-panel stwii--isActive'+(docked?' stwii--list-docked':'')+(s.splitDateTitle?' stwii--split-date-title':'')+'"'+(docked?'':panelPos())+'>'+(docked?'<div class="stwii--dock-header"><strong>'+t('주입 확인 로어','Verified inserted lore')+' ('+s.count+')</strong>'+(s.tokens?tokenFooter():'')+'</div>':'')+body+(!docked&&s.tokens?tokenFooter():'')+'</div>';
 }
 function config(){
  return '<div class="stwii--panel stwii--config-panel stwii--isActive"'+panelPos(true)+'><div class="stwii--config-heading">'+t('게으름뱅이 월드인포인포 설정','World Info Info (Sloth) settings')+'</div>'+settingRows.filter(([id])=>!(id==='drag'&&s.top)&&!(id==='top'&&!s.hasTop)).map(([id,icon,name])=>'<label class="stwii--configRow"><i aria-hidden="true">'+icon+'</i><div>'+e(name)+'</div><input type="checkbox" role="switch" data-wi-field="'+id+'"'+(s[id]?' checked':'')+'></label>').join('')+btn('insight','▥ '+t('로어 인사이트 보기','View Lore Insight'),'stwii--insight-button')+previewHelpButton('wi',true,'stwii--insight-button')+btn('debug','🐞 '+t('디버그 로그','Debug logs'),'stwii--insight-button')+'</div>';
 }
 function bodyForText(text){return String(text??'').split(/\r?\n[ \t]*\r?\n+/).map(p=>'<p>'+e(p)+'</p>').join('');}
 function bodyFor(x,original){
  return bodyForText(original?x.body:t(x.kr,x.body));
 }
 function linkedReader(x){
  const record={book:x.book,title:x.en,translatedTitle:x.k,original:x.body,translation:x.kr,keys:x.keys,mode:x.mode};
  const src='../assets/lore-manager-native/preview.html?v=suite7&panel=linked&lang='+(ko?'ko':'en')+'&record='+encodeURIComponent(JSON.stringify(record));
  return '<div class="wi-linked-library"><div class="wi-linked-heading"><span class="wi-library-crumb">'+t('독립 서재','Independent library')+' › '+e(x.book)+'</span>'+btn('close-reader',t('닫기','Close'),'wi-menu-button')+'</div><iframe title="'+e(t('로어북 매니저의 독립 서재','Lorebook Manager library'))+'" class="wi-library-frame" src="'+e(src)+'"></iframe></div>';
 }
 function reader(){
  const x=find(s.entry),original=s.original;
  if(!x)return '<div class="wi-context-reopen">'+btn('book-open',t('로어 목록 열기','Open lore list'),'wi-menu-button')+'</div>';
  if(s.screen==='library')return linkedReader(x);
  const partial=!flow&&x.id==='scene'&&x.reason==='jev';
  const label=t('로북매 독립 서재에서 이 항목 열기','Open this entry in Lorebook Manager’s standalone library');
  const library=s.libraryAvailable?'<button type="button" class="stwii--reader-close wi-open-library" data-wi="open-library" title="'+e(label)+'" aria-label="'+e(label)+'"><svg class="fa-solid fa-book-open" width="16" height="16" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true"><path d="M1 1Q5 0 9 2V15Q5 13 1 14ZM11 2Q15 0 19 1V14Q15 13 11 15Z"/></svg></button>':'';
  const activation=x.reason==='jev'?'<span>🔮 '+t('Jev 기억 호출','Jev memory recall')+(partial?' · 0.87 · '+t('부분 주입','Partial injection'):'')+'</span>'+(partial?btn('injected',s.injected?t('원문 전체','Full entry'):t('실제 주입 내용','Injected text'),'wi-reader-switch'):''):'';
  const reason=icons[x.reason]+' '+texts[x.reason]+(x.keys.length?' ('+x.keys.join(', ')+')':'')+(x.id==='outlet'?' + '+t('아웃렛 경유','Via outlet'):'')+(x.id==='james'?' / '+t('보조 조건: 친구','Secondary condition: friend'):'');
  const mode={constant:t('상시 활성화','Constant'),keyword:t('일반 키워드','Normal'),vector:t('벡터화','Vectorized')}[x.mode];
  return '<div class="stwii--reader-overlay wi-reader-layer" data-wi-backdrop="reader"><section class="stwii--reader-dialog" role="dialog" aria-label="'+e(t('로어 항목','Lore entry'))+'"'+'><div class="stwii--reader-header"'+'><div class="stwii--reader-title">'+e(original?x.en:t(x.k,x.en))+'</div>'+library+btn('close-reader','×','stwii--reader-close','aria-label="'+t('닫기','Close')+'"')+'</div><div class="stwii--reader-activation wii-activation">'+(activation||'<div><strong>'+t('설정','Mode')+'</strong> '+e(mode)+'</div><div><strong>'+t('실제 발동','Actual activation')+'</strong> '+e(reason)+'</div>')+'</div><div class="stwii--reader-body mes_text" tabindex="0">'+(partial&&s.injected?bodyForText([x.body.split('\n\n')[0],'[…]',x.body.split('\n\n')[2]].join('\n\n')):bodyFor(x,original))+'</div></section></div>';
 }
 function groupSection(label,fn){
  let groups=new Map();visible().forEach(x=>{let k=fn(x);let v=groups.get(k)||[];v.push(x);groups.set(k,v)});
  return '<section class="stwii--insight-section"><h4>'+e(label)+'</h4>'+[...groups].map(([k,xs])=>{let n=xs.reduce((a,x)=>a+x.tokens,0);return '<div class="stwii--insight-line"><span>'+e(k)+'</span><small>'+xs.length+t('개',' entries')+'</small><strong>'+e(token(n))+'</strong></div>'+bar(total()?100*n/total():0)}).join('')+'</section>';
 }
 function evidenceRow(x){
  const verified=x.evidence==='yes',omitted=x.evidence==='no',variable=x.evidence==='variable';
  const evidence=verified?t('주입 확인','Verified insertion'):omitted?t('프리셋에서 제외','Excluded by preset'):variable?t('변수 참조 확인','Variable reference confirmed'):t('확인 정보 부족','Insufficient evidence');
  const explain=verified?t('해당 로어북 항목이 실제 전송 요청에 삽입된 것을 확인했습니다.','Verified the lorebook entry in the outgoing request.'):omitted?t('해당 로어의 삽입 구역이 프롬프트 프리셋에서 비활성화되어 있습니다.','The insertion section is disabled in the prompt preset.'):variable?t('아웃렛 값이 변수 설정에 사용된 것을 확인했습니다. 본문의 직접 주입 여부는 별도로 확인해야 합니다.','The outlet value was used to set a variable. Direct insertion of the text must be verified separately.'):t('주입 여부를 판단할 수 있는 요청 정보가 부족합니다. 빠졌다는 뜻이 아닙니다.','Insufficient request evidence. This does not mean omitted.');
  return '<div class="stwii--insight-entry"><div class="stwii--insight-entry-copy"><strong class="stwii--insight-entry-heading">'+term(icons[x.reason],why[x.reason],true)+'<span class="stwii--insight-entry-name">'+e(title(x))+'</span></strong><small class="stwii--insight-entry-meta">'+e(x.book)+'</small><div class="stwii--insight-terms">'+term(texts[x.reason],why[x.reason])+term(evidence,explain)+(x.keys.length?'<small>'+e(x.keys.join(', '))+'</small>':'')+(x.id==='outlet'?term(t('아웃렛 경유','Via outlet'),t('아웃렛 매크로를 통해 삽입됩니다.','Inserted through an outlet macro.')):'')+(x.reason==='jev'?term(t('제목·키워드 단서','Title/keyword anchors'),t('Jev가 최근 대화와 제목·키워드의 일치 단서를 바탕으로 후보에 포함했습니다.','Jev included the candidate using recent chat and title/keyword anchors.'))+term(t('선택 점수 0.87','Score 0.87'),t('Jev가 반환한 선택 점수입니다.','Selection score returned by Jev.'))+term(t('예산 통과','Budget accepted'),t('선택된 로어가 설정된 예산을 통과했습니다.','The selected entry passed its budget.')):'')+'</div><p class="stwii--insight-term-help" hidden></p></div>'+(verified?'<span class="stwii--insight-entry-tokens">'+e(token(x.tokens))+'</span>':'')+'</div>';
 }
 function evidenceDetails(label,xs,open,id){
  return '<details class="stwii--insight-section stwii--insight-details" data-wi-evidence="'+id+'" '+(open?'open':'')+'><summary>'+e(label)+' ('+xs.length+')</summary>'+xs.map(evidenceRow).join('')+'</details>';
 }
 function insight(){
  if(flow&&!latest())return '<div class="stwii--reader-overlay"><section class="stwii--reader-dialog"><div class="stwii--reader-header"><strong>'+t('로어 인사이트','Lore Insight')+'</strong></div><p>'+t('위 채팅에서 RP 메시지를 보내면 주입 확인 결과가 표시됩니다.','Send an RP message above to populate insertion evidence.')+'</p></section></div>';
  let ratio=total()/4000*100;
  return '<div class="stwii--reader-overlay"><section class="stwii--reader-dialog stwii--insight-dialog" role="dialog" aria-label="'+t('로어 인사이트','Lore Insight')+'"><div class="stwii--reader-header stwii--insight-header"><strong class="stwii--insight-title">'+t('로어 인사이트','Lore Insight')+'</strong>'+btn('close-insight','×','stwii--reader-close','aria-label="'+t('닫기','Close')+'"')+'</div><div class="stwii--insight-body"><details class="stwii--insight-help"><summary>'+t('통계 확인 기준','Statistics criteria')+'</summary><p class="stwii--insight-note">'+t('확인 기준 · 전송 직전 요청','Evidence · request immediately before transmission')+'</p><p class="stwii--insight-note">'+t('주입이 확인된 로어만 통계에 포함합니다. 토큰은 추정값입니다.','Only verified lore is counted; tokens are estimates.')+'</p></details><div class="stwii--insight-report"><div class="stwii--insight-grid"><div class="stwii--insight-card"><small>'+t('주입 확인 로어','Verified inserted lore')+'</small><strong>'+s.count+t('개',' entries')+'</strong></div><div class="stwii--insight-card"><small>'+t('주입 확인 로어 토큰 추정량','Verified lore token estimate')+'</small><strong>'+e(token(total()))+'</strong></div></div><p class="stwii--insight-note">'+t('미주입 '+omitted().length+'개 / 주입 미확인 '+unknown().length+'개',omitted().length+' omitted / '+unknown().length+' unverified')+'</p><div class="stwii--insight-card"><small>'+t('전체 입력 대비 확인된 로어 비중','Verified lore share of input')+'</small><strong>~'+ratio.toFixed(1)+'%</strong>'+bar(ratio)+'</div>'+groupSection(t('로어북별','By lorebook'),x=>x.book)+groupSection(t('발동 방식별','By activation reason'),x=>icons[x.reason]+' '+texts[x.reason])+evidenceDetails(t('주입된 로어','Inserted lore'),visible(),preset==='insight','yes')+evidenceDetails(t('발동했지만 주입되지 않은 로어','Activated but omitted lore'),omitted(),preset==='excluded','no')+(variables().length?evidenceDetails(t('변수 참조 확인','Variable reference confirmed'),variables(),preset==='excluded','variable'):'')+evidenceDetails(t('주입 여부 미확인','Unverified insertion'),unknown(),preset==='excluded','unknown')+'</div><small class="stwii--insight-status">'+t('토큰 추정 완료','Token estimation complete')+'</small></div></section></div>';
 }
 function report(){
  if(flow)return '<div class="stwii--reader-overlay"><section class="stwii--reader-dialog"><div class="stwii--reader-header"><strong>'+t('로어 호출 키워드 보고서','Lore activation keyword report')+'</strong>'+btn('close-report','×','stwii--reader-close')+'</div><div class="stwii-report-container">'+(visible().filter(x=>x.reason==='keyword').map(x=>'<p>'+e(t(x.k,x.en))+' / '+e(x.keys.join(', '))+'</p>').join('')||'<p>'+t('기록된 키워드 일치 없음','No recorded keyword matches')+'</p>')+'<p>'+t('Jev는 키워드 빈도에 포함되지 않습니다.','Jev is not included in keyword frequency.')+'</p></div></section></div>';
  const kw=flow?visible().filter(x=>x.reason==='keyword').flatMap(x=>x.keys.map(k=>[k,x])):[['James',find('james')],['library',find('library')]];
  return '<div class="stwii--reader-overlay"><section class="stwii--reader-dialog" role="dialog" aria-label="'+t('로어 호출 키워드 보고서','Lore activation keyword report')+'"><div class="stwii--reader-header stwii--insight-header"><strong class="stwii-report-title">'+t('로어 호출 키워드 보고서','Lore activation keyword report')+'</strong>'+btn('close-report','×','stwii--reader-close','aria-label="'+t('닫기','Close')+'"')+'</div><div class="stwii-report-container"><div class="stwii-report-summary">'+t('주입된 로어 '+s.count+'개 · 기록된 키워드 2종',s.count+' inserted lore · 2 recorded keywords')+'</div><details class="stwii-report-drawer" open><summary>'+t('호출 키워드 빈도','Keyword frequency')+'</summary><table class="stwii-report-table"><thead><tr><th>'+t('키워드','Keyword')+'</th><th class="stwii-report-table-count">'+t('발생 횟수','Hits')+'</th><th>'+t('로어 항목','Lore entries')+'</th></tr></thead><tbody>'+kw.map(([k,x])=>'<tr><td>'+k+'</td><td class="stwii-report-table-count">1</td><td><details class="stwii-report-drawer"><summary>'+t('1개 항목','1 entry')+'</summary><ul><li>'+e(x.book+' / '+title(x))+'</li></ul></details></td></tr>').join('')+'</tbody></table></details>'+[1,2].map((n,i)=>'<details class="stwii-report-drawer" '+(i===0?'open':'')+'><summary>'+t('재귀 '+n+'회차: '+(i===0?'2':'1')+'개','Recursion round '+n+': '+(i===0?'2':'1'))+'</summary><ul>'+(i===0?[find('core'),find('james')]:[find('library')]).map(x=>'<li>'+e(x.book+' / '+title(x))+' '+e(x.keys.length?'('+x.keys[0]+')':t('(강제 활성화)','(forced activation)'))+'</li>').join('')+'</ul></details>').join('')+'</div></section></div>';
 }
 const debug=()=>'<div class="stwii--reader-overlay"><section class="stwii--reader-dialog wi-debug" role="dialog"><div class="stwii--reader-header stwii--insight-header"><strong>'+t('디버그 로그','Debug logs')+'</strong>'+btn('close-debug','×','stwii--reader-close')+'</div><pre>World Info Info (Sloth) 1.7.1-ambasa.45\n[worldinfo] capture: request\n[worldinfo] verified: '+s.count+'\n[worldinfo] excluded: 1\n[worldinfo] unresolved: 1\n[worldinfo] token summary: '+total()+'</pre>'+btn('copy-log',t('로그 복사','Copy log'),'wi-menu-button')+(s.notice?'<small role="status">'+e(s.notice)+'</small>':'')+'</section></div>';
 function chat(){
  const dock=s.top&&s.screen==='list';
  if(flowRole==='rp'){
   const msg=(user,body)=>'<div class="wi-msg '+(user?'user':'')+'"><div class="wi-avatar">'+(user?t('나','You'):'R')+'</div><div><strong>'+e(user?t('나','You'):t('리무스 루핀','Remus Lupin'))+'</strong><p>'+e(body)+'</p></div></div>';
   return '<div class="wi-chat"><div class="wi-topbar"><span class="wi-icon" aria-hidden="true">☰</span>'+(s.top?badge():'')+'<strong>'+t('리무스 루핀','Remus Lupin')+'</strong><span aria-hidden="true">⚙</span></div>'+(dock?list(true):'')+'<div class="wi-messages">'+msg(false,t('리무스는 또 혼자 편지의 단서를 조사하려다 멈칫했다.','Remus hesitated as he was about to investigate the letter alone again.'))+s.messagesList.slice(-4).map(m=>msg(m.user,m.text)).join('')+'</div><form class="wi-composer"><input data-wi-field="input" aria-label="'+t('채팅 입력','Chat input')+'" value="'+e(s.input)+'" placeholder="'+t('왜 또 나한테 숨겼어?','Why did you hide it from me again?')+'"><button type="submit" aria-label="'+t('전송','Send')+'">➤</button></form>'+(!s.top?badge():'')+(!s.top&&s.screen==='list'?'<div class="sl-rp-inserted">'+list(false)+'</div>':'')+(s.screen==='settings'?config():'')+(s.screen==='reader'?reader():'')+'</div>';
  }
  return '<div class="wi-chat"><div class="wi-topbar"><span class="wi-icon" aria-hidden="true">☰</span>'+(s.top?'<span aria-hidden="true">▣</span>'+badge():'')+'<strong>'+t('제임스 포터','James Potter')+'</strong><span aria-hidden="true">⚙</span></div>'+(dock?list(true):'')+'<div class="wi-messages"><div class="wi-msg user"><div class="wi-avatar">'+t('나','You')+'</div><div><strong>'+t('나','You')+'</strong><p>'+t('제임스, 도서관에 갈래? 시리우스가 찾던 책을 확인하자.','James, shall we go to the library? Let’s check the book Sirius was looking for.')+'</p></div></div><div class="wi-msg"><div class="wi-avatar">J</div><div><strong>'+t('제임스 포터','James Potter')+'</strong><p>'+t('“좋아! 리무스한테도 말하자. 피터는 또 부엉이한테 거미줄을 설명하고 있겠지?”','“Sure! Let’s tell Remus. Peter’s probably explaining webs to an owl again.”')+'</p></div></div>'+s.messagesList.map(m=>'<div class="wi-msg '+(m.user?'user':'')+'"><div class="wi-avatar">'+(m.user?t('나','You'):'J')+'</div><div><strong>'+e(m.user?t('나','You'):t('제임스 포터','James Potter'))+'</strong><p>'+e(m.text)+'</p></div></div>').join('')+'</div><form class="wi-composer"><input data-wi-field="input" aria-label="'+t('채팅 입력','Chat input')+'" value="'+e(s.input)+'" placeholder="'+t('메시지를 입력하세요','Type a message')+'"><button type="submit" aria-label="'+t('전송','Send')+'">➤</button></form>'+(!s.top?badge():'')+(!s.top&&s.screen==='list'?list(false):'')+(s.screen==='settings'?config():'')+(['reader','library'].includes(s.screen)?reader():'')+'</div>';
 }
 function commandsPanel(){
  const onlyReport=preset==='report';
  return '<div class="wi-context-toolbar"><strong>'+t('채팅 명령어','Chat commands')+'</strong></div><form class="wi-composer"><input data-wi-field="input" aria-label="'+t('채팅 입력','Chat input')+'" value="'+e(s.input)+'" placeholder="/sloth-wi-report"><button type="submit" aria-label="'+t('전송','Send')+'">➤</button></form><div class="wi-command-shortcuts">'+(onlyReport?['/sloth-wi-report']:['/sloth-wi-report','/sloth-wi-triggered','/sloth-wi-position-reset']).map(k=>btn('command:'+k,k,'wi-menu-button')).join('')+'</div>';
 }
 function contextBody(){
  if(s.screen==='reader'||s.screen==='library')return reader();
  if(s.screen==='insight')return insight();
  if(s.screen==='report')return report();
  if(s.screen==='debug')return debug();
  if(preset==='commands'||preset==='report')return commandsPanel();
  return '<div class="wi-context-toolbar">'+badge()+'<strong>'+t('주입 확인 로어','Verified inserted lore')+'</strong></div><div class="wi-context-body">'+(s.screen==='settings'?config():s.screen==='list'?list(s.top):'<div class="wi-context-reopen">'+btn('book-open',t('로어 목록 열기','Open lore list'),'wi-menu-button')+btn('settings-open',t('책 버튼 설정','Book settings'),'wi-menu-button')+'</div>')+'</div>';
 }
 function draw(){
  const standalone=contextual||['insight','report','debug','library'].includes(s.screen);
  const focused=document.activeElement,field=root.contains(focused)?focused?.dataset?.wiField:null;
  root.innerHTML='<div class="wi-native'+(standalone?' wi-context':'')+'">'+(standalone?contextBody():chat())+(s.output?'<pre class="wi-output" role="status">'+e(s.output)+'</pre>':'')+'</div>';
  if(field)root.querySelector('[data-wi-field="'+field+'"]')?.focus({preventScroll:true});
 }
 function command(value){
  const v=value.trim();
  if(v==='/sloth-wi-report'){s.screen='report';s.output=''}
  else if(v==='/sloth-wi-triggered'){s.output=JSON.stringify(visible().map(x=>({world:x.book,title:x.en,activation:x.reason})),null,2);if(contextual&&preset==='commands')s.screen='commands'}
  else if(v==='/sloth-wi-position-reset'){s.pos=null;s.output=t('책 버튼 위치를 초기화했습니다.','Book position reset.');if(contextual&&preset==='commands')s.screen='commands'}
  else if(v){s.messagesList.push({user:true,text:v});if(flowRole==='rp'){const r=flow.run(root);s.count=r.verified.length;s.messagesList.push({user:false,text:r.verified.some(x=>x.id==='scene')?t('리무스가 잠시 멈췄다. “맞아, 단서를 숨기지 않겠다고 약속했지. 미안해. 같이 확인하자.”','Remus paused. “Right, I promised not to hide any clues. Sorry. Let’s look together.”'):t('리무스가 잠시 말을 멈췄다. “미안해. 설명할게.”','Remus paused. “Sorry. Let me explain.”')})}else{s.messagesList.push({user:false,text:t('“그러자. 지도도 가져갈게!” 제임스가 씩 웃었다.','“Let’s do it. I’ll bring the map!” James grinned.')});s.count=s.extra?all.length:main.length}s.output='';s.screen='closed'}
  s.input='';
  if(flowRole==='rp'&&v&&!v.startsWith('/'))s.screen='list';
 }
 root.addEventListener('submit',ev=>{if(!ev.target.matches('.wi-composer'))return;ev.preventDefault();command(s.input||(flowRole==='rp'?t('왜 또 나한테 숨겼어?','Why did you hide it from me again?'):t('도서관으로 가자.','Let’s go to the library.')));draw()});
 root.addEventListener('input',ev=>{if(ev.target.dataset.wiField==='input')s.input=ev.target.value});
 root.addEventListener('change',ev=>{const k=ev.target.dataset.wiField;if(!settingRows.some(x=>x[0]===k))return;s[k]=ev.target.checked;if(k==='top')s.screen='closed';if(flow)flow.setWi({[k]:s[k]},root);draw()});
 let suppress=false,hold=null,drag=null;
 const dismiss=()=>{
  if(!s.closeOutside||!['list','settings'].includes(s.screen))return false;
  s.screen='closed';
  // Keep the clicked chat control in the DOM so a composer submit or input
  // focus can complete normally after the list is dismissed.
  if(root.querySelector('.wi-chat')){
   (root.querySelector('.sl-rp-inserted')||root.querySelector('.stwii--list-panel'))?.remove();
   root.querySelector('.stwii--config-panel')?.remove();
   root.querySelector('[data-wi="book"]')?.setAttribute('aria-expanded','false');
  }else draw();
  return true;
 };
 const activate=()=>{activePreview={root,dismiss}};
 const settings=()=>{s.screen='settings';activate();draw()};
 root.addEventListener('contextmenu',ev=>{if(ev.target.closest('[data-wi="book"]')){ev.preventDefault();clearTimeout(hold);if(!suppress)settings()}});
 root.addEventListener('pointerdown',ev=>{
  const book=ev.target.closest('[data-wi="book"]');
  if(book&&ev.button===0){suppress=false;hold=setTimeout(()=>{suppress=true;settings()},550);if(s.drag&&!s.top&&book.closest('.wi-chat')){const chatBox=book.closest('.wi-chat').getBoundingClientRect(),r=book.getBoundingClientRect();drag={el:book,kind:'book',x:ev.clientX,y:ev.clientY,left:r.left-chatBox.left,bottom:chatBox.bottom-r.bottom,maxX:Math.max(0,chatBox.width-r.width),maxY:Math.max(0,chatBox.height-r.height)};book.setPointerCapture(ev.pointerId)}}
 });
 root.addEventListener('pointermove',ev=>{if(!drag)return;let dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(Math.hypot(dx,dy)<5&&!drag.moved)return;clearTimeout(hold);drag.moved=true;suppress=true;s.pos={left:Math.min(drag.maxX,Math.max(0,drag.left+dx)),bottom:Math.min(drag.maxY,Math.max(0,drag.bottom-dy))};drag.el.style.left=s.pos.left+'px';drag.el.style.bottom=s.pos.bottom+'px'});
 ['pointerup','pointercancel','pointerleave'].forEach(k=>root.addEventListener(k,()=>{clearTimeout(hold);drag=null}));
 root.addEventListener('keydown',ev=>{if(ev.target.closest('[data-wi="book"]')&&(ev.key==='ContextMenu'||(ev.shiftKey&&ev.key==='F10'))){ev.preventDefault();settings()}else if(ev.key==='Escape'&&s.screen!=='closed'){s.screen='closed';draw()}});
 root.addEventListener('click',async ev=>{
  const termButton=ev.target.closest('[data-wi-term]');
  if(termButton){const row=termButton.closest('.stwii--insight-entry-copy'),help=row.querySelector('.stwii--insight-term-help'),isOpen=termButton.getAttribute('aria-expanded')==='true';row.querySelectorAll('[data-wi-term]').forEach(b=>b.setAttribute('aria-expanded','false'));help.hidden=isOpen;if(!isOpen){termButton.setAttribute('aria-expanded','true');help.textContent=termButton.dataset.wiTerm}return}
  const b=ev.target.closest('[data-wi]');
  if(!b){
   if(!ev.target.closest('.stwii--config-panel,.stwii--list-panel')&&dismiss())return;
   if(ev.target.matches('[data-wi-backdrop]')){s.screen='list';draw()}return;
  }
  let [id,v]=b.dataset.wi.split(':');
  if(id==='book'){activate();if(suppress){suppress=false;return}if(s.screen==='settings'){s.screen='list'}else s.screen=s.screen==='list'?'closed':'list'}
  else if(id==='book-open'){s.screen='list';activate()}
  else if(id==='settings-open'){s.screen='settings';activate()}
  else if(id==='entry'){s.entry=v;s.injected=false;s.screen=s.library&&s.libraryAvailable?'library':'reader'}
  else if(id==='injected')s.injected=!s.injected;
  else if(id==='open-library'&&s.libraryAvailable)s.screen='library';
  else if(id==='close-reader')s.screen='list';
  else if(id==='insight')s.screen='insight';
  else if(id==='close-insight')s.screen=contextual?'settings':'closed';
  else if(id==='close-report')s.screen=contextual?'commands':'closed';
  else if(id==='debug'){s.screen='debug';s.notice=''}
  else if(id==='close-debug')s.screen='settings';
  else if(id==='command')command(v);
  else if(id==='copy-log'){try{await navigator.clipboard.writeText(root.querySelector('.wi-debug pre').textContent);s.notice=t('복사 완료','Copied')}catch{s.notice=t('로그를 선택해 복사하세요.','Select and copy the log.')} }
  else return;
  draw();
 });
 if(flow)window.addEventListener('sloth-demo-update',ev=>{if(ev.detail.source===root)return;if(ev.detail.kind==='run'){s.count=latest()?.verified.length||0;s.output='';if(flowRole==='verify'||flowRole==='read')s.screen='list';if(flowRole==='insight')s.screen='insight';draw()}else if(ev.detail.kind==='wi'){Object.assign(s,flow.get().wi);draw()}});
 draw();
}
function init(){document.querySelectorAll('[data-wii-preview]').forEach(mount)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
