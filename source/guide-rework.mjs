// Documentation-specific layout. No extension runtime, AI calls or data writes.
export function reworkGuide($,d,l){
 const t=(k,en)=>l==='ko'?k:en;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function add(match,id,title,desc){
  const h=$('h1,h2,h3,h4,p.subsection-label,p.callout-heading').filter((_,n)=>match.test($(n).text().trim())).first();
  if(!h.length)return false;
  let target=h;
  if(/간단 사용 설명|Quick start/i.test(h.text())){const n=h.next();if(n.is('aside,blockquote,p,ol,ul'))target=n;}
  target.after('<section class="guide-showcase" aria-label="'+esc(title)+'"><header class="showcase-title"><strong>'+esc(title)+'</strong><small>'+t('미리보기','Preview')+'</small></header><div data-showcase="'+id+'"></div><p class="showcase-note">'+esc(desc||t('예시 데이터로 작동합니다. 실리태번 설정과 기록은 변경되지 않습니다.','Uses sample data. SillyTavern settings and records remain unchanged.'))+'</p></section>');
  return true;
 }
 // No "view original illustration" accordions. Retain actual screenshots
 // when the new preview does not cover their function; remove redundant illustrations.
 $('.demo-reference').each((_,n)=>{
   const q=$(n),src=(q.find('img').first().attr('src')||'');
   const restore=d.slug==='phrase-desk'&&/phrase-desk-00[2]-|phrase-desk-01[35]-|n02-v1648|n13-v1648|n15-v1648/i.test(src)
     ||d.slug==='folio'&&/folio-009-|folio-010-|09-device-settings|10-common-settings/i.test(src)
     ||d.slug==='worldinfo-info'&&/worldinfo-info-004-|docked-settings/i.test(src)
     ||d.slug==='konggomul-talk'&&/n1[1-5]\.|017-|01[89]-|02[01]-|dock-settings/i.test(src)
     ||d.slug==='memory-books'&&/summary-presets|collection-ai|injection/i.test(src)
     ||d.slug==='map'&&/map-settings|guide-n02|map-002-|map-006-/i.test(src)
     ||d.slug==='lore-manager'&&/translation-settings|integrated-display/i.test(src);
   if(restore){q.children('summary').remove();q.replaceWith(q.contents());}else q.remove();
 });
 if(d.slug==='konggomul-talk'||d.slug==='map'){
  $('.settings-preview').remove();$('[data-demo="dock"]').remove();
  add(/간단 사용 설명|Quick start/i,d.slug==='map'?'map':'kong',d.slug==='map'?t('지도 열어보기','Open the map'):t('콩고물 톡 열어보기','Open Konggomul Talk'));
 }
 if(d.slug==='memory-books'){
  // Replace the shallow collection mockup with a complete sample workflow.
  $('[data-settings="memory-collect"]').remove();
  add(/^②\s*기억 수집하기|^②\s*Collect memories/i,'memory-collect',t('미니 메뉴와 기억 수집','Mini menu and collection'));
  add(/자동 수집 및 사이드 프롬프트|Automatic collection and Side Prompts/i,'memory-side',t('자동 수집 및 사이드 프롬프트','Automatic collection and Side Prompts'));
  add(/NPC 관리 \(선택\)|NPC management \(optional\)/i,'memory-npc',t('NPC 관리','NPC management'));
  add(/④.*기억 정비소|④.*Memory Workshop/i,'memory-workshop',t('기억 정비소','Memory Workshop'));
  add(/⑤.*수집 통계 및 복구|⑤.*Collection statistics and recovery/i,'memory-stats',t('최근 수집 통계','Recent collection statistics'));
  // Clear illustrative duplicates only after the replacement is attached.
  $('img').each((_,n)=>{
    const q=$(n),s=(q.attr('src')||'')+' '+(q.attr('alt')||'');
    if(!/memory-books-0(?:0[7-9]|1[0-9]|2[0-9]|30)-|(?:06-mini-menu|07-mini-menu-working|08-collection-dialog|09-range-dialog|10-collection-progress|11-collection-result|12-mini-side-prompts|14-side-prompt-draft|15-collection-start|16-npc-link|17-npc-workshop|18-workshop|19-memory-overview|20-memory-review|21-revision-menu|22-revision-input|23-revision-review|24-register-ranges|25-statistics|27-shorten-event|28-bulk-recall|29-individual-recall|30-undo-workshop)\.svg/i.test(s))return;
    const f=q.closest('figure');if(f.length)f.remove();else {let a=q.closest('a.image-link');if(a.length)a.remove();else q.remove();}
  });
 }
 // Keep the remaining settings examples compact and in-context instead of competing with the manual.
 $('.settings-preview').each((_,n)=>{
   let q=$(n),name=q.find('.settings-head strong').first().text().trim();
   if(q.parents('.settings-fold').length)return;
   q.wrap('<details class="settings-fold"></details>');
   const sum=$('<summary><span class="settings-fold-icon" aria-hidden="true">⚙</span><span class="settings-fold-title"></span><span class="settings-fold-label"></span></summary>');
   sum.find('.settings-fold-title').text(name);sum.find('.settings-fold-label').text(t('설정 미리보기','Try settings'));
   q.parent().prepend(sum);
 });
}
