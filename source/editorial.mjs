// Editorial layout. Preserve source facts, original screenshots, links and anchors.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const endings={
 '가능해요':'가능합니다','갱신돼요':'갱신됩니다','검토하세요':'검토합니다','고르세요':'고릅니다','괜찮아요':'괜찮습니다','교체하세요':'교체합니다','구분해요':'구분합니다','궁금한가요':'궁금합니까','그대로예요':'그대로입니다','기능이에요':'기능입니다','깨져요':'깨집니다','나와요':'나옵니다','남겨요':'남깁니다','넓혀요':'넓힙니다','넣나요':'넣습니까','누르세요':'누릅니다','느려졌어요':'느려졌습니다','달라요':'다릅니다','돼요':'됩니다','되나요':'됩니까','될까요':'될까요','두세요':'둡니다','등록하세요':'등록합니다','로어예요':'로어입니다','롤플하세요':'롤플합니다','마세요':'마십시오','만드세요':'만듭니다','많아요':'많습니다','말해요':'말합니다','맞나요':'맞습니까','뭔가요':'무엇입니까','밀렸나요':'밀렸습니까','바꾸세요':'바꿉니다','변경하세요':'변경합니다','별개예요':'별개입니다','별도예요':'별도입니다','보강하나요':'보강합니까','보내세요':'보냅니다','보세요':'봅니다','보존하세요':'보존합니다','복원해요':'복원합니다','사라져요':'사라집니다','사라지나요':'사라집니까','사용하세요':'사용합니다','사용해요':'사용합니다','생성하세요':'생성합니다','선택하세요':'선택합니다','설정하세요':'설정합니다','수정하세요':'수정합니다','숫자예요':'숫자입니다','승인하세요':'승인합니다','시도하세요':'시도합니다','시작하나요':'시작합니까','시작하세요':'시작합니다','실행하세요':'실행합니다','싶나요':'싶습니까','싶어요':'싶습니다','쓰세요':'씁니다','아니에요':'아닙니다','아니요':'아닙니다','않아요':'않습니다','않았나요':'않았습니까','없어요':'없습니다','연결됐나요':'연결됐습니까','연동되나요':'연동됩니까','요청하세요':'요청합니다','유지돼요':'유지됩니다','이어가세요':'이어갑니다','이용하세요':'이용합니다','읽어요':'읽습니다','입력하세요':'입력합니다','있나요':'있습니까','있어요':'있습니다','작동해요':'작동합니다','저장하세요':'저장합니다','적용되나요':'적용됩니까','적용받아요':'적용받습니다','적용하세요':'적용합니다','적용해요':'적용합니다','주세요':'주십시오','지정하세요':'지정합니다','진행되나요':'진행됩니까','참고하세요':'참고합니다','체크하세요':'체크합니다','최대치예요':'최대치입니다','추가하세요':'추가합니다','켜세요':'켭니다','펼치세요':'펼칩니다','표시돼요':'표시됩니다','표시해요':'표시합니다','피하세요':'피합니다','하나요':'합니까','하세요':'합니다','해당돼요':'해당됩니다','해제하세요':'해제합니다','확인하세요':'확인합니다','있죠':'있습니다','예시예요':'예시입니다','기본이에요':'기본입니다','됩니다요':'됩니다','보여요':'보입니다'
};
const endKeys=Object.keys(endings).sort((a,b)=>b.length-a.length);
const endRE=new RegExp('('+endKeys.join('|')+')(?=[.!?~…！。？]|\\s*$)','g');
export function formalize($,root=$.root()){
  function walk(node){if(node.type==='text'){node.data=node.data.replace(endRE,m=>endings[m]);return}if(node.type==='tag'&&['pre','code','kbd','script','style','textarea','input'].includes(node.name))return;if(node.type==='tag'&&$(node).is('.demo-msg,.demo-meaning,.demo-original,.sample-dialogue'))return;for(const c of node.children||[])walk(c)}
  for(const n of root.toArray())walk(n);
}
function hasImage($,node){return $(node).is('figure,img,.demo,.settings-preview,.demo-reference')||$(node).find('img,.demo,.settings-preview').length>0}
function heading($,parent,match){return $(parent).find('h2,h3,h4').filter((_,el)=>match.test($(el).text().trim())).first()}
function headingParagraph($,node){
  if(!$(node).is('p'))return false;
  const p=$(node),children=p.contents().toArray(),b=children.findIndex(n=>n.type==='tag'&&['b','strong'].includes(n.name));
  if(b<0)return false;
  const before=children.slice(0,b).map(n=>n.type==='text'?n.data:'x').join('').trim();
  const after=children.slice(b+1).map(n=>n.type==='text'?n.data:'x').join('').trim();
  const txt=p.text().trim();
  return !/[A-Za-z0-9가-힣]/.test(before)&&!after&&txt.length<=78&&!/[.!。]$/.test(txt);
}
function engineCompare($,l){
  let h=$('h4').filter((_,el)=>/^(?:번역 엔진|Translation engine)$/i.test($(el).text().trim())).first();
  if(!h.length)return;
  const next=h.nextUntil('h2,h3,h4').toArray();
  const starts=next.map((n,i)=>headingParagraph($,n)?i:-1).filter(i=>i>=0);
  if(starts.length!==2)return;
  const grid=$('<div class="comparison-grid engine-comparison"></div>');
  starts.forEach((start,i)=>{
    const nodes=next.slice(start,starts[i+1]??next.length);
    const name=$(nodes[0]).text().trim();
    const card=$('<section class="comparison-card"><h5>'+esc(name)+'</h5><div class="comparison-main"></div></section>');
    const body=card.children('.comparison-main');
    const prose=nodes.slice(1);
    const first=prose[0];if(first)body.append($(first).clone());
    const strengths=prose.find(n=>/^(?:장점|Pros)\s*:/i.test($(n).text().trim()));
    if(strengths){
      const bits=$(strengths).html().split(/<br\s*\/?>/i);
      const pros=[],cons=[];let target=pros;for(let bit of bits){if(/^(?:단점|Cons)\s*:/i.test(bit.trim()))target=cons;target.push(bit.replace(/^\s*(?:장점|단점|Pros|Cons)\s*:\s*/i,''))}
      const box=$('<dl class="pros-cons"></dl>');
      if(pros.length)box.append('<div><dt>'+ (l==='ko'?'장점':'Pros')+'</dt><dd>'+pros.join('<br>')+'</dd></div>');
      if(cons.length)box.append('<div><dt>'+ (l==='ko'?'단점':'Cons')+'</dt><dd>'+cons.join('<br>')+'</dd></div>');
      body.append(box);
    }
    const more=prose.filter(n=>n!==first&&n!==strengths);
    if(more.length){const details=$('<details class="editorial-detail"><summary>'+(l==='ko'?'번역 처리 방식':'Translation internals')+'</summary><div class="detail-body"></div></details>');more.forEach(n=>details.children('.detail-body').append($(n).clone()));card.append(details)}
    grid.append(card);
  });
  h.after(grid);next.forEach(n=>$(n).remove());
}
function listLayout($){
  $('article,body'); // Cheerio fragment root; no runtime effects.
  $('ul').each((_,el)=>{
    let list=$(el);if(list.parents('.demo,.settings-preview,.editorial-detail,.comparison-card,table,figcaption').length)return;
    let items=list.children('li').toArray();if(items.length<2||items.length>16)return;
    const parts=[];
    for(const li of items){const q=$(li),nodes=q.contents().toArray();let idx=nodes.findIndex(n=>n.type==='tag'&&['b','strong'].includes(n.name));
      if(idx<0)return;
      let prefix=nodes.slice(0,idx).map(n=>n.type==='text'?n.data:n.name==='input'?'':'x').join('').trim();
      if(/[A-Za-z0-9가-힣]/.test(prefix)||prefix.length>15)return;
      let end=idx+1;
      while(end<nodes.length&&nodes[end].type==='tag'&&['b','strong'].includes(nodes[end].name))end++;
      let label=nodes.slice(0,end).filter(n=>n.name!=='input').map(n=>$.html(n)).join('').trim();
      if($('<span>'+label+'</span>').text().length>85)return;
      let rest=nodes.slice(end).map(n=>$.html(n)).join('').replace(/^\s*(?:<br\s*\/?>|:|：)\s*/i,'').trim();
      if(!rest)return;
      parts.push({li,label,rest});
    }
    if(parts.length!==items.length)return;
    list.addClass('feature-list');
    const length=parts.map(p=>$('<span>'+p.rest+'</span>').text().length);
    if(items.length<=8&&Math.max(...length)<155)list.addClass('feature-grid');
    for(const {li,label,rest} of parts)$(li).html('<div class="feature-name">'+label+'</div><div class="feature-description">'+rest+'</div>');
  });
  $('ol').each((_,el)=>{const q=$(el);if(q.children('li').length>=2&&!q.parents('.demo,.settings-preview,table').length)q.addClass('step-list')});
}
function pathLayout($){
  $('p').each((_,el)=>{
    const p=$(el);if(p.parents('.demo,.settings-preview,.comparison-card,figure,table,pre').length||p.find('img,input,a,code').length)return;
    let nodes=p.contents().toArray(),first=[];
    for(const n of nodes){if(n.type==='tag'&&n.name==='br')break;first.push(n)}
    const text=first.map(n=>$(n).text()||n.data||'').join('').trim();
    if((text.match(/→/g)||[]).length<2||text.length>165||/[.!?。]/.test(text)||text.includes('http'))return;
    const parts=text.split('→').map(s=>s.trim()).filter(Boolean);
    if(parts.some(x=>x.length>75))return;
    const rest=nodes.slice(first.length).map(n=>$.html(n)).join('').replace(/^\s*<br\s*\/?>/i,'').trim();
    const path='<div class="path-steps" aria-label="'+esc(text)+'">'+parts.map((x,i)=>'<span class="path-step">'+esc(x)+'</span>'+(i<parts.length-1?'<span class="path-arrow" aria-hidden="true">›</span>':'')).join('')+'</div>';
    p.replaceWith(path+(rest?'<p>'+rest+'</p>':''));
  });
}
function subsectionLabels($){
  $('p').each((_,n)=>{let q=$(n);if(q.parents('.demo,.settings-preview,.comparison-card,table,figure,.demo-reference').length||!headingParagraph($,n))return;
    let next=q.next();if(!next.length||next.is('h1,h2,h3,h4,hr'))return;
    if(q.is(':first-child')&&q.parent().is('aside,blockquote')){q.addClass('callout-heading');return;}
    if(q.parent().is('aside')&&q.parent().children('p').length<=2){q.addClass('callout-heading');return}
    q.addClass('subsection-label');
  });
}
function compactLongParagraphs($,l){
  $('p').each((_,n)=>{const q=$(n);if(q.parents('pre,code,figure,figcaption,table,.demo,.settings-preview,.comparison-card,.demo-reference').length||q.find('img').length||q.children().length)return;const s=q.text().trim();if(s.length<(l==='ko'?185:320))return;
    const parts=s.split(/(?<=[.!?])\s+(?=[가-힣A-Z0-9(“"'])/u);if(parts.length<3)return;
    const groups=[];let buf='';const limit=l==='ko'?140:230;
    for(const sentence of parts){if(buf&&buf.length+sentence.length>limit){groups.push(buf);buf=''}buf+=(buf?' ':'')+sentence}
    if(buf)groups.push(buf);if(groups.length>1)q.replaceWith(groups.map(x=>'<p class="doc-segment">'+esc(x)+'</p>').join(''));
  });
}
function optionalDetails($,l){
  // Only clearly technical subtopics; keep section headings, warnings and all source material.
  const words=l==='ko'?/^(?:로그 자동 정리 기능|보고서에서 확인하는 것|Folio 저장 데이터를 완전히 정리하려면|메인을 들어엎는데 로딩 구동을 어떻게 가볍게 유지할 수 있음\?|기타 명령어 및 보고서 참고 사항)$/i:/^(?:Automatic log housekeeping|Other commands and report notes|How can Folio overhaul the welcome screen and still keep loading lightweight\?)$/i;
  $('h2,h3,h4').each((_,el)=>{
    const h=$(el);if(!words.test(h.text().trim())||h.parents('details').length)return;
    let level=Number(el.name[1]),next=[];
    for(let n=h.next();n.length;n=n.next()){if(/^h[1-6]$/.test(n[0].name)&&Number(n[0].name[1])<=level||n.is('hr,section.guide-section'))break;next.push(n)}
    if(next.length<2||next.some(n=>hasImage($,n[0])||n.find('details').length))return;
    if(next.reduce((s,n)=>s+n.text().length,0)<350)return;
    const detail=$('<details class="editorial-detail"><summary>'+(l==='ko'?'상세 내용':'Details')+'</summary><div class="detail-body"></div></details>');
    h.after(detail);next.forEach(n=>detail.children('.detail-body').append(n));
  });
}
export function editorialLayout($,d,l){
  if(l==='ko')formalize($);
  if(d.slug==='phrase-desk')engineCompare($,l);
  listLayout($);pathLayout($);subsectionLabels($);compactLongParagraphs($,l);optionalDetails($,l);
}
