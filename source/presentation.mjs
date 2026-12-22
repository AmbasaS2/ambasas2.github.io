// Presentation-only transformations: source prose and original images are retained.
const tt=(l,k,e)=>l==='ko'?k:e;
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p=s=>'<p>'+e(s)+'</p>';
const original=(s)=>'<p class="demo-original">'+e(s)+'</p>';
function demo(l,id,title,tabs,description=''){
 const k=l==='ko';
 return '<section class="demo" data-demo="'+id+'" aria-label="'+e(title)+'"><div class="demo-head"><span>'+e(title)+'</span><small>'+tt(l,'직접 눌러 보세요','Try it out')+'</small></div><div class="demo-body">'+
 (tabs.length>1?'<div class="demo-tabs" role="tablist">'+tabs.map(([name],i)=>'<button type="button" class="demo-tab" id="demo-'+id+'-tab-'+i+'" role="tab" aria-controls="demo-'+id+'-panel-'+i+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+e(name)+'</button>').join('')+'</div>':'')+
 tabs.map(([name,html],i)=>'<div class="demo-panel" '+(tabs.length>1?'role="tabpanel" aria-labelledby="demo-'+id+'-tab-'+i+'" ':'')+'id="demo-'+id+'-panel-'+i+'"'+(i?' hidden':'')+'>'+html+'</div>').join('')+
 '<div class="demo-caption">'+e(description||tt(l,'설명용 예시입니다. 실제 확장 화면과 다를 수 있습니다.','Illustrative example. The actual extension interface may differ.'))+'</div></div></section>';
}
const card=(name,body)=>'<div class="demo-mini-card"><strong>'+e(name)+'</strong>'+p(body)+'</div>';
function place($,l,matcher,html,fold=null){
 let h=$('h1,h2,h3,h4').filter((_,el)=>matcher.test($(el).text().trim())).first();
 if(!h.length)return false;
 h.after(html);
 if(fold){
   $('img').each((_,el)=>{
     let img=$(el),src=img.attr('src')||'',alt=img.attr('alt')||'';
     if(!fold.test(src+' '+alt)||img.parents('.demo-reference').length)return;
     let target=img.closest('figure');if(!target.length){let parent=img.closest('p');target=parent.length&&parent.find('img').length===1&&parent.text().trim().length<200?parent:img.closest('a');}
     if(!target.length)return;
     target.wrap('<details class="demo-reference"></details>');target.before('<summary>'+tt(l,'원래 설명 이미지 보기','View original illustration')+'</summary>');
   })
 }
 return true;
}
function paragraphLayout($,l){
 // Split actual explicit line breaks; never rewrite source words.
 $('p').each((_,el)=>{
   const q=$(el);if(q.parents('pre,code,figure,figcaption,table,.demo').length||q.find('img,pre,table').length)return;
   const html=q.html()||'';
   if(q.children('br').length){
      const nodes=q.contents().toArray();let chunks=[],chunk='';
      for(const node of nodes){if(node.type==='tag'&&node.name==='br'){chunks.push(chunk);chunk=''}else chunk+=$.html(node)}
      chunks.push(chunk);chunks=chunks.map(s=>s.trim()).filter(Boolean);
      if(chunks.length>1){q.html(chunks.map(s=>'<span class="guide-line">'+s+'</span>').join(''));return}
   }
   if(l==='ko'&&q.children().length===0&&q.text().length>175){
     const text=q.text();const lines=text.split(/(?<=[.!?])\s+(?=[가-힣A-Za-z0-9(“"'🧭📕])/u);
     if(lines.length>=3){let out=[],part='';for(let sentence of lines){if(part&&part.length+sentence.length>125){out.push(part);part=''}part+=(part?' ':'')+sentence}if(part)out.push(part);if(out.length>1)q.replaceWith(out.map(s=>'<p class="doc-segment">'+e(s)+'</p>').join(''))}
   }
 });
}
export function enhanceGuide($,d,l){
 const t=(k,en)=>tt(l,k,en);
 // Editorial layout is applied after interactive examples are inserted.
 if(d.slug==='phrase-desk'){
   const koStory='그가 창가에 기대어 미소를 지었다.',enStory='He leaned against the window and smiled.',koLine='“오늘은 좀 쉬어.”',enLine='“Take it easy today.”';
   const msg=(mode)=>'<div class="demo-msg">'+(mode===1?p(enStory)+original(koStory):p(koStory))+(mode===0?p(koLine):p(enLine)+original(koLine))+'</div>';
   place($,l,/번역 표시 방식 고르기|Choose how translations are displayed/i,demo(l,'translation',t('번역 표시 방식','Translation display modes'),[[t('번역문만','Translation only'),msg(0)],[t('전체 병기','Full bilingual'),msg(1)],[t('대사만 병기','Dialogue bilingual'),msg(2)]],t('영한 번역 예시입니다. 실제 메시지는 지정한 언어로 표시됩니다.','English–Korean example. Actual messages use your selected languages.')),/phrase-desk-00[345]-|\/\d+-n0[345]\.webp|Translation only|Full bilingual|Dialogue bilingual/i);
   place($,l,/뜻 블러와 주석|blurred meanings and numbered notes/i,demo(l,'study',t('뜻 블러와 주석','Blurred meanings and notes'),[[t('뜻 블러','Blurred meaning'),'<div class="demo-msg">'+p('“Take it easy today.”')+'<button class="demo-reveal" type="button" aria-pressed="false"><span class="demo-meaning">“오늘은 좀 쉬어.”</span></button></div><div class="demo-caption">'+t('번역문을 누르면 뜻이 보입니다.','Tap the translation to reveal it.')+'</div>'],[t('주석','Numbered note'),'<div class="demo-msg">'+p('“Take it easy today.”')+'<details class="demo-note"><summary>¹ '+t('뜻 보기','View meaning')+'</summary>'+p('“오늘은 좀 쉬어.”')+'</details></div>']]),/phrase-desk-00[89]-|phrase-desk-01[01]-|\/\d+-n(?:08|09|10|11)\.webp|Blurred meanings/i);
 }
 if(d.slug==='sloth-guide'){
   const tabs=[
    [t('① 수집','① Collect'),card('📕 Memory Books',t('완료된 사건은 Memory, 현재 상태는 Nexus로 저장합니다.','Save completed events to Memory and the current state to Nexus.'))],
    [t('② 선별','② Select'),card('⚖️ STLO',t('로어북별 예산과 발동 조건에 따라 기억을 고릅니다. Jev는 선택 기능!','Select memories under book budgets and activation conditions. Jev is optional!'))],
    [t('③ 확인','③ Verify'),card('📚 World Info Info',t('이번 답변에 실제로 들어간 것으로 확인된 로어와 발동 이유를 봅니다.','Inspect lore verified as inserted and the recorded activation reasons.'))],
    [t('④ 열람','④ Read'),card('🦦 Lorebook Manager',t('저장된 기억을 서재에서 읽고, 검색하고, 번역을 확인합니다.','Read and search memories in the library and view saved translations.'))]
   ];
   const h=$('h1,h2').first();if(h.length)h.after(demo(l,'workflow',t('기억 4종, 어떻게 이어지나요?','How do the four extensions work together?'),tabs,t('필요한 확장만 설치하면 됩니다.','Install only the extensions you need.')));
   $('img').filter((_,el)=>/sloth-guide-001-|quickstart-and-integration-mobile/.test($(el).attr('src')||'')).each((_,el)=>{let z=$(el).closest('figure');if(!z.length)z=$(el).closest('a');if(z.length){z.wrap('<details class="demo-reference"></details>');z.before('<summary>'+t('원래 연동 그림 보기','View original workflow illustration')+'</summary>')}});
 }
 if(d.slug==='memory-books'){
   place($,l,/간단 사용 설명|Quick start/i,demo(l,'memory-books',t('기억은 두 권으로 나뉩니다','Memories in two books'),[[t('🧭 Nexus','🧭 Nexus'),card(t('지금 우리는 어떤 사이인가?','Who are we now?'),t('오늘 화해했다. 이제 중요한 결정을 함께하기로 약속했다.','They have reconciled and promised to make important decisions together.'))],[t('📕 Memory','📕 Memory'),'<div class="demo-pair">'+card(t('어제','Yesterday'),t('두 사람이 크게 다퉜다.','The two had a serious argument.'))+card(t('오늘','Today'),t('서로 사과하고 화해했다.','They apologized and reconciled.'))+'</div>']],t('같은 이야기의 현재 상태와 완료된 사건을 따로 저장하는 예시입니다.','A sample of keeping current continuity separate from completed events.')));
 }
 if(d.slug==='lorebook-ordering'){
   const b='<div class="demo-budget"><div class="demo-row"><span>'+t('👤 캐릭터 설정','👤 Character settings')+'</span><b>'+t('우선 점수 5','Priority 5')+'</b></div><div class="demo-row"><span>'+t('🌍 세계관','🌍 World lore')+'</span><b>'+t('우선 점수 4','Priority 4')+'</b></div><div class="demo-row"><span>'+t('📕 메모리북','📕 Memory Books')+'</span><b>'+t('우선 점수 3','Priority 3')+'</b></div><label for="demo-budget-cap">'+t('메모리북 최대 주입량','Memory Books maximum injection')+' <output for="demo-budget-cap">2,000</output> '+t('토큰','tokens')+'</label><input id="demo-budget-cap" type="range" min="0" max="8000" step="500" value="2000"><div class="demo-bar" aria-hidden="true"><span style="width:25%"></span></div>'+p(t('전체 예산 8,000토큰 중 메모리북이 사용할 수 있는 최대치입니다.','The cap is the maximum Memory Books may use out of the total 8,000 tokens.'))+'</div>';
   place($,l,/로어북마다 예산 정하기|Set a budget for each lorebook/i,demo(l,'budget',t('로어북 예산 예시','Book budget example'),[[t('예산 조절','Budget'),b]],t('슬라이더는 설명용입니다. 실제 주입량은 발동 조건과 예산에 따라 달라집니다.','Illustrates the cap only. Actual insertion depends on activation conditions and budgets.')));
 }
 if(d.slug==='konggomul-talk'){
   const rp='<div class="demo-rp">'+t('RP 본문','RP conversation')+'</div>',input='<div class="demo-composer">'+t('RP 입력창','RP composer')+'</div>',kong='<div class="demo-kong">🐕 '+t('콩고물 톡','Konggomul Talk')+'</div>';
   place($,l,/콩고물 톡 열기|Open Konggomul Talk/i,demo(l,'dock',t('콩톡 위치를 바꿔 보세요','Try the dock positions'),[[t('플로팅','Floating'),rp+input+'<div class="demo-kong demo-float">🐕 '+t('독립된 이동식 창','Floating panel')+'</div>'],[t('입력창 위','Above composer'),rp+kong+input],[t('입력창 아래','Below composer'),rp+input+kong]],t('위치만 보여주는 간단한 예시입니다. 실제 화면은 아래에서 확인하세요.','A simplified placement example. See actual screenshots below.')),/dock-above-home|dock-below-chat/i);
 }
 if(d.slug==='folio'){
   const people=['Avery','Jamie','Robin'].map(n=>'<div class="demo-person"><div class="demo-avatar">'+n[0]+'</div>'+n+'</div>').join('');
   place($,l,/설치하면 메인 화면이 자동으로|welcome screen changes automatically/i,demo(l,'folio-layout',t('캐릭터 목록 보기 방식','Character shelf layouts'),[[t('그리드','Grid'),'<div class="demo-shelf">'+people+'</div>'],[t('목록','List'),'<div class="demo-shelf list">'+people+'</div>']],t('가상의 캐릭터 목록입니다. 실제 캐릭터는 실리태번에 저장된 초상화로 표시됩니다.','Sample characters. Your actual shelf uses SillyTavern character portraits.')));
 }
 if(d.slug==='worldinfo-info'){
   place($,l,/대체 뭐가 얼마나 들어갔지|So what actually went in/i,demo(l,'insertion',t('로어 인사이트의 세 가지 상태','Three Lore Insight states'),[[t('주입 확인','Verified'),card('🔵 '+t('주입 확인','Verified insertion'),t('실제 요청에 들어간 것이 확인된 로어입니다.','The lore was verified in the actual request.'))],[t('미주입','Omitted'),card(t('미주입','Omitted'),t('발동 조건을 충족했지만 들어가지 않은 것으로 확인됐습니다.','Activation conditions were met, but omission was verified.'))],[t('미확인','Unverified'),card(t('미확인','Unverified'),t('실제 주입 여부를 확인할 근거가 부족합니다. 미주입이라는 뜻이 아닙니다.','There is not enough evidence. This does not mean the entry was omitted.'))]]));
 }
 if(d.slug==='lore-manager'){
   place($,l,/책마다 어울리는 읽기 방식|Choose a reading format/i,demo(l,'library',t('서재에서 읽는 방식','Reading formats'),[[t('카드파일','Card file'),'<div class="demo-pair">'+card(t('현재 관계','Current relationship'),t('서로 믿기 시작했다.','They have begun to trust each other.'))+card(t('주요 약속','Important promise'),t('중요한 결정은 함께 한다.','Make important decisions together.'))+'</div>'],[t('메모리','Memory'),card(t('어제 / 첫 다툼','Yesterday / First argument'),t('서로 오해했다.','They misunderstood each other.'))+card(t('오늘 / 화해','Today / Reconciliation'),t('서로 사과했다.','They apologized.'))],[t('백과사전','Encyclopedia'),card(t('마을 도서관','Village library'),t('마을 중앙에 있는 오래된 도서관.','An old library at the heart of the village.'))],[t('인물록','People'),card('Avery',t('도서관에서 일한다. 조용하고 책을 좋아한다.','Works at the library. Quiet and fond of books.'))]],t('읽기 형태를 보여주는 가상 로어입니다. 실제 서재의 디자인은 아래 이미지를 참고하세요.','Sample lore showing reading formats. Actual library screenshots remain below.')));
 }
}
