import fs from 'node:fs';

const history=JSON.parse(fs.readFileSync(new URL('./guide-updates.json',import.meta.url),'utf8'));
const suite=['memory-books','lorebook-ordering','worldinfo-info','lore-manager'];
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=(l,ko,en)=>l==='ko'?ko:en;
export const hasGuideUpdates=slug=>slug==='sloth-guide'||Object.hasOwn(history,slug);
export function guideTabs(slug,l,updates=false){
 if(!hasGuideUpdates(slug))return '';
 const link=(href,name,active)=>'<a href="'+esc(href)+'"'+(active?' aria-current="page"':'')+'>'+esc(name)+'</a>';
 return '<nav class="guide-page-tabs" aria-label="'+label(l,'설명서 메뉴','Guide navigation')+'">'+link(slug+'.html',label(l,'사용 설명서','User guide'),!updates)+link(slug+'-updates.html',label(l,'업데이트','Updates'),updates)+'</nav>';
}
export function guideUpdates(d,l,known){
 const heading=label(l,'업데이트','Updates');
 const h='<h2 id="updates">'+heading+'</h2>';
 if(d.slug==='sloth-guide'){
  return {toc:[{id:'updates',name:heading,level:'h2'}],body:h+'<ul class="guide-suite-updates">'+suite.map(slug=>{
   const guide=known[slug], entry=history[slug][0];
   return '<li><a href="'+slug+'-updates.html">'+esc(l==='ko'?guide.ko:guide.en)+'</a><span>'+esc(entry.version)+'</span></li>';
  }).join('')+'</ul>'};
 }
 const entries=history[d.slug];
 if(!entries?.length)throw Error('Missing guide updates: '+d.slug);
 const body=h+entries.map((entry,i)=>'<section class="guide-update-entry" id="update-'+i+'"><h3>'+esc(entry.version)+'</h3><time datetime="'+esc(entry.date)+'">'+esc(entry.date.replaceAll('-','.'))+'</time><ul>'+entry.notes.map(note=>'<li>'+esc(note[l==='ko'?0:1])+'</li>').join('')+'</ul></section>').join('')+
 '<p class="guide-update-source"><a href="https://github.com/AmbasaS2/'+esc(d.repo)+'/commits/'+esc(d.branch)+'">'+label(l,'변경 기록 (GitHub)','Commit history (GitHub)')+'</a></p>';
 return {body,toc:[{id:'updates',name:heading,level:'h2'},...entries.map((entry,i)=>({id:'update-'+i,name:entry.version,level:'h3'}))]};
}
