// Editorial whitelist: screenshots are retained only for details not represented by the interactive examples.
// IDs refer to the original Notion order (ko) and the corresponding README asset name (en).
// Keep the archived source files and upstream READMEs unchanged.
const keep={
 'konggomul-talk':{ko:[6,9,10,13,16,17,20,21,22],en:/^(?:dock-collapsed|n03|n04|n07|n10|n11|n14|n15|n16)\.webp$/i},
 'map':{ko:[2,6,12,13,14,15,16,17,18,19],en:/^(?:map-guide-n02|mobile-map-settings|mobile-map-discover|mobile-map-discovery|map-guide-n1[3-8])\.webp$/i},
 'phrase-desk':{ko:[15,16,17],en:/^n1[567]-v1648\.svg$/i},
 'folio':{ko:[2,10],en:/^(?:02-recent-chats\.png|10-common-settings-v1622\.svg)$/i},
 'memory-books':{ko:[4,5,6],en:/^(?:04-collection-ai|26-summary-presets|05-injection)\.svg$/i},
 'lorebook-ordering':{ko:[1,5,12],en:/^(?:menu|always-on-budget|auto-threshold)\.svg$/i},
 'worldinfo-info':{ko:[],en:/^$/},
 'lore-manager':{ko:[21,22],en:/^(?:translation-settings|integrated-display)\.webp$/i},
 'sloth-guide':{ko:[],en:/^$/}
};
const originalLink=/^(?:원본\s*(?:설명\s*)?(?:이미지|화면)?\s*(?:보기|열기)|원래 설명 이미지 보기|전체\s*(?:화면|이미지)\s*보기|(?:view|open|see)\s+(?:the\s+)?(?:original(?:\s+(?:image|screen|illustration))?|full[- ](?:size|screen)(?:\s+image)?))\s*[↗→]?$/i;
function removeImage($,el){
 const q=$(el),f=q.closest('figure');
 if(f.length){f.remove();return;}
 const anchor=q.closest('a.image-link');if(anchor.length)anchor.remove();else q.remove();
}
function removeEmpty($){
 // Remove wrappers created solely for the removed screenshot or its redundant link.
 $('p,figcaption,figure').each((_,el)=>{
  const q=$(el);
  if(!q.text().trim()&&!q.find('img,svg,input,button,code,video,iframe').length)q.remove();
 });
}
function contextualLink($,l,match,slug,id,label){
 const h=$('h2,h3,h4').filter((_,n)=>match.test($(n).text().trim())).first();
 if(!h.length)return;
 const p=$('<p class="guide-practice-link"><a></a></p>');
 p.find('a').attr('href',slug+'.html#preview-'+id).text(label+' →');
 h.after(p);
}
export function pruneGuideImages($,d,l){
 const rule=keep[d.slug],t=(k,en)=>l==='ko'?k:en;
 const before=$('img').length;
 if(rule){
  $('img').each((_,n)=>{
   const src=$(n).attr('src')||'',name=src.split('/').pop()||'';
   // Only documentation illustrations. Leave logos, icons and dynamic preview artwork alone.
   if(!/\/assets\/(?:notion|github)\//.test(src))return;
   let retained=false;
   if(src.includes('/assets/notion/')){
    const match=name.match(new RegExp('^'+d.slug+'-(\\d{3})-'));
    retained=!!match&&rule.ko.includes(Number(match[1]));
   }else retained=rule.en.test(name.replace(/^\d{3}-/,''));
   if(!retained)removeImage($,n);
  });
 }
 $('a[href]').each((_,n)=>{
   const q=$(n);if(q.find('img').length)return;
   if(originalLink.test(q.text().trim()))q.remove();
 });
 // All previews have direct anchors. The integrated manual links to working controls,
 // not a second copy of their old screenshots.
 $('[data-complete],[data-showcase],[data-settings]').each((_,n)=>{
   const q=$(n),id=q.attr('data-complete')||q.attr('data-showcase')||q.attr('data-settings');
   const section=q.closest('.guide-showcase,.settings-fold');
   (section.length?section:q).attr('id','preview-'+id);
 });
 if(d.slug==='sloth-guide'){
   contextualLink($,l,/메모리북 설정하기|Choose two memory books/i,'memory-books','memory-settings',t('메모리북 설정 미리보기','Try Memory Books settings'));
   contextualLink($,l,/로어북 예산 설정하기|Set book budgets/i,'lorebook-ordering','stlo-budget',t('로어북 예산 조절','Try lorebook budgets'));
   contextualLink($,l,/Jev 연결하기|Want Jev/i,'lorebook-ordering','stlo-jev',t('Jev 설정 미리보기','Try Jev settings'));
   contextualLink($,l,/월드인포인포와 로어북 매니저 연동하기|Open the library from the book/i,'worldinfo-info','wii-reader',t('책 버튼과 서가 연동 체험','Try the book button and library link'));
   contextualLink($,l,/롤플하다 기억 수집하기|Save today's memory/i,'memory-books','memory-collect',t('기억 수집 미리보기','Try memory collection'));
   contextualLink($,l,/실제로 들어간 로어 확인하기|Did it really go in/i,'worldinfo-info','wii-insight',t('로어 인사이트 체험','Try Lore Insight'));
   contextualLink($,l,/궁금한 로어 제목 누르기|Read the memory, beautifully/i,'lore-manager','library-shelf',t('독립 서재 체험','Try the library'));
 }
 if(d.slug==='lore-manager'){
   // Former theme screenshot captions have no independent content after replacement.
   const exact=/^(?:서가 화면|책을 열었을 때|최소화 아이콘 이미지|Shelf screen|Bookshelf|When you open a book|When a book is open|Minimized icon images)$/i;
   const names=/^(?:🍎\s*맥북|🌙\s*블랙베리|📖\s*E북 서재|🕰️?\s*클래식 아카이브)$/;
   $('p,figcaption').each((_,n)=>{const q=$(n);if(exact.test(q.text().trim()))q.remove()});
   $('aside.callout').each((_,n)=>{const q=$(n);if(names.test(q.text().trim())&&!q.find('img,.guide-showcase').length)q.remove()});
 }
 removeEmpty($);
 // The remaining source captures are expandable, but there is no separate original-image button.
 const after=$('img').length;
 console.log('[guide-image-audit] '+l+'/'+d.slug+' '+before+' -> '+after+'; remaining: '+$('img').map((_,n)=>($(n).attr('src')||'').split('/').pop()).get().join(', '));
}
