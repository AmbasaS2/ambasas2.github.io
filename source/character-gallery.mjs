// Character gallery data is independent of guide content and can be extended one card at a time.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {studioActionIcon} from './studio-icons.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const assetDir='assets/characters/harry-potter';
const data=JSON.parse(fs.readFileSync(path.join(root,'source/character-gallery.json'),'utf8'));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(l,k,e)=>l==='ko'?k:e;
// Names remain in English in both locales; retain Korean aliases for search.
const title=d=>d.en||d.ko;
const link=d=>d.slug+'.html';
const asset=f=>'../'+assetDir+'/'+f;
const entries=[...data.characters,...data.collections];
const bySlug=new Map(entries.map(e=>[e.slug,e]));
const imageHtml=(a,alt,loading='lazy')=>'<img src="'+esc(asset(a.file))+'" width="'+Number(a.width)+'" height="'+Number(a.height)+'" alt="'+esc(alt)+'" loading="'+loading+'" decoding="async">';
for(const e of entries){
 if(!/^character-[a-z0-9-]+$/.test(e.slug)||!e.images?.length)throw Error('Invalid character '+e.slug);
 for(const a of [...e.images,e.cover]){
  if(!/^[a-z0-9-]+\.webp$/.test(a.file)||!a.width||!a.height||!fs.existsSync(path.join(root,'site',assetDir,a.file)))throw Error('Missing character image '+a.file);
 }
}
export const characterSeries={...data.series,icon:'',group:'characters',koDesc:'',enDesc:''};
export const characterEntries=entries.map(e=>({...e,group:'characters',icon:'',koDesc:e.description?.ko||'',enDesc:e.description?.en||''}));
const tile=(e,l)=>'<a class="character-tile" href="'+link(e)+'">'+imageHtml(e.cover,title(e,l))+'<span class="character-tile-name">'+esc(title(e,l))+'</span></a>';
export function characterHome(l){
 const cards=[data.characters[0],data.characters[1],bySlug.get('character-draco-malfoy'),bySlug.get('character-denebola-malfoy')];
 return '<section class="home-section character-home"><div class="section-heading"><h2>'+t(l,'캐릭터 시트','Characters')+'</h2><a class="section-more" href="'+link(characterSeries)+'">'+t(l,'전체 보기','View all')+' '+studioActionIcon('external','↗')+'</a></div><a class="series-link" href="'+link(characterSeries)+'">Harry Potter AU '+studioActionIcon('next','›')+'</a><div class="character-grid character-grid-home">'+cards.map(e=>tile(e,l)).join('')+'</div></section>';
}
export function characterIndex(l){
 return '<header class="character-heading"><h1>Harry Potter AU</h1></header><div class="character-grid">'+data.characters.map(e=>tile(e,l)).join('')+'</div>'+(data.collections.length?'<section class="character-collections"><div class="section-heading"><h2>'+t(l,'컬렉션','Collections')+'</h2></div>'+data.collections.map(e=>'<a class="collection-link" href="'+link(e)+'">'+imageHtml(e.cover,title(e,l))+'<span>'+esc(title(e,l))+' <span class="chevron">›</span></span></a>').join('')+'</section>':'');
}
function futureContent(e,l){
 // Optional release fields; do not emit empty panels or download buttons.
 const description=e.description?.[l],sheet=e.sheet?.[l],greetings=e.greetings?.[l],download=e.cardFile;
 const details=(label,content)=>content?'<details class="character-text"><summary>'+label+'</summary><div>'+esc(content)+'</div></details>':'';
 return (description?'<p class="character-description">'+esc(description)+'</p>':'')+(download&&/^[a-z0-9._/-]+\.(png|json|zip)$/i.test(download)&&!download.includes('..')?'<a class="primary character-download" href="../'+esc(download)+'" download>'+t(l,'캐릭터 카드 다운로드','Download character card')+'</a>':'')+details(t(l,'캐릭터 시트','Character sheet'),sheet)+details(t(l,'그리팅','Greeting'),greetings);
}
export function characterPage(e,l){
 const members=e.members?.length?'<div class="collection-members">'+e.members.map(slug=>tile(bySlug.get(slug),l)).join('')+'</div>':'';
 const imgs=e.images.map((a,i)=>'<figure class="character-image"><a class="image-link" href="'+esc(asset(a.file))+'">'+imageHtml(a,title(e,l)+' '+(i+1),i<2?'eager':'lazy')+'</a><figcaption><a class="image-download" href="'+esc(asset(a.file))+'" download>'+t(l,'다운로드','Download')+' '+studioActionIcon('download','↓')+'</a></figcaption></figure>').join('');
 const collection=data.collections.filter(c=>c.members?.includes(e.slug)).map(c=>'<a class="related-collection" href="'+link(c)+'">'+esc(title(c,l))+' '+studioActionIcon('external')+'</a>').join('');
 return '<header class="character-heading"><a class="breadcrumb" href="'+link(characterSeries)+'">← Harry Potter AU</a><h1>'+esc(title(e,l))+'</h1>'+collection+'</header>'+futureContent(e,l)+members+'<div class="character-images">'+imgs+'</div>';
}
export function characterSearch(e,l){return {slug:e.slug,title:title(e,l),description:e.description?.[l]||'',icon:'',headings:[],text:[title(e,l),e.en,e.ko,'Harry Potter AU',e.description?.[l],e.sheet?.[l],e.greetings?.[l]].filter(Boolean).join(' ')}}
