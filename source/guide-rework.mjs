// Documentation-specific layout. No extension runtime, AI calls or data writes.
export function reworkGuide($,d,l){
 const t=(k,en)=>l==='ko'?k:en;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function add(match,id,title,desc){
  const h=$('h1,h2,h3,h4,p.subsection-label,p.callout-heading').filter((_,n)=>match.test($(n).text().trim())).first();
  if(!h.length)return false;
  let target=h;
  if(/간단 사용 설명|Quick start/i.test(h.text())){const n=h.next();if(n.is('aside,blockquote,p,ol,ul'))target=n;}
  target.after('<section class="guide-showcase" aria-label="'+esc(title)+'"><header class="showcase-title"><h3>'+esc(title)+'</h3><small>'+t('미리보기','Preview')+'</small></header><div data-showcase="'+id+'"></div><p class="showcase-note">'+esc(desc||t('예시 데이터로 작동합니다. 실리태번 설정과 기록은 변경되지 않습니다.','Uses sample data. SillyTavern settings and records remain unchanged.'))+'</p></section>');
  return true;
 }
 // Remove reference accordions globally. Previously replaced illustrations are redundant.
 $('.demo-reference').remove();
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
    if(!/memory-books-0(?:0[7-9]|1[0-9]|2[0-9]|30)-|(?:06-mini-menu|07-mini-menu-working|08-collection|09-range|10-prepare|11-review|12-side|13-side|14-side|15-start|16-npc|17-npc|18-workshop|19-overview|20-nexus|21-retcon|22-retcon|23-retcon|24-scene|25-injection|26-injection|27-undo|28-skip|29-statistics)\.svg/i.test(s))return;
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
