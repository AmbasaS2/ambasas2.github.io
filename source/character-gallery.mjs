// Character gallery data is independent of guide content and can be extended one card at a time.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {studioActionIcon} from './studio-icons.mjs';
import {marked} from 'marked';
import sanitizeHtml from 'sanitize-html';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const assetDir='assets/characters/harry-potter';
const data=JSON.parse(fs.readFileSync(path.join(root,'source/character-gallery.json'),'utf8'));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(l,k,e)=>l==='ko'?k:e;
// Names remain in English in both locales; retain Korean aliases for search.
const title=d=>d.en||d.ko;
const link=d=>d.slug+'.html';
const asset=f=>'../'+assetDir+'/'+f;
// Released cards retain their untouched original JSON for downloads; the Korean
// screen text is independent, so language switching never changes the imported card.
const section=(s,heading)=>s.split(new RegExp('^## '+heading+'\\s*$','m'))[1]?.split(/^## /m)[0].trim()||'';
function prepareRelease(e){
 if(!e.release)return e;
 if(!/^[A-Za-z0-9_]+$/.test(e.release))throw Error('Invalid card release '+e.release);
 const read=dir=>JSON.parse(fs.readFileSync(path.join(root,'source',dir,e.release+'.json'),'utf8'));
 const card=read('character-cards').data,ko=read('character-translations');
 const sheet=card.description||'',enGreetings=[card.first_mes,...(card.alternate_greetings||[])].filter(x=>typeof x==='string'&&x.trim());
 if(!sheet||!ko.sheet||ko.greetings.length!==enGreetings.length||ko.greetings.some(x=>!x.trim()))throw Error('Incomplete localized card '+e.release);
 const coreEn=section(sheet,'CHARACTER CORE'),coreKo=section(ko.sheet,'캐릭터 핵심');
 const identityEn=section(sheet,'IDENTITY'),identityKo=section(ko.sheet,'신원');
 const meta=(identity,label)=>identity.split('\n').find(line=>line.startsWith('- '+label+':'))?.slice(label.length+3).trim().split(' | ').map(x=>x.replace(/^(?:Year|House|학년|기숙사):\s*/, '')).join(' · ')||'';
 return {...e,cardFile:assetDir+'/packs/'+e.release+'.zip',description:{en:coreEn,ko:coreKo},sheet:{en:sheet,ko:ko.sheet},greetings:{en:enGreetings,ko:ko.greetings},releaseMeta:{en:meta(identityEn,'Age'),ko:meta(identityKo,'나이')}};
}
const entries=[...data.characters,...data.collections].map(prepareRelease);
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
// Release fields are optional until a character is ready. Display only supplied text.
const cleanText=value=>typeof value==='string'&&value.trim()?value:'';
const proseTags=['p','h3','h4','h5','ul','ol','li','strong','em','blockquote','br','hr','code'];
const formatCopy=(value,sheet=false)=>sanitizeHtml(marked.parse(esc(sheet?value.replace(/^## /gm,'### '):value)),{allowedTags:proseTags,allowedAttributes:{},disallowedTagsMode:'escape'});
// Source cards are never rewritten for presentation. Double-quoted speech is
// highlighted, standalone italic thoughts are tinted, and the date stays quiet.
function formatGreeting(value){
 let html=marked.parse(esc(value));
 html=html.replace(/<p><em>([^\n]*?)<\/em><\/p>/g,(whole,body,offset)=>{
  const date=offset===0&&/\b\d{4}\b|\d{4}년/.test(body);
  return '<p><em class="'+(date?'character-dateline':'character-thought')+'">'+body+'</em></p>';
 });
 html=html.replace(/&quot;(?:(?!&quot;)[^\n])*?&quot;|“[^”\n]+”/g,dialogue=>'<mark class="character-dialogue">'+dialogue+'</mark>');
 return sanitizeHtml(html,{allowedTags:[...proseTags,'mark'],allowedAttributes:{em:['class'],mark:['class']},allowedClasses:{em:['character-dateline','character-thought'],mark:['character-dialogue']},disallowedTagsMode:'escape'});
}

function greetingItems(e,l){
 const raw=e.greetings?.[l];
 return (Array.isArray(raw)?raw:[raw]).map(item=>typeof item==='string'?{text:cleanText(item),title:''}:{text:cleanText(item?.text),title:cleanText(item?.title)}).filter(item=>item.text);
}
function greetingSection(e,l){
 const items=greetingItems(e,l);
 if(!items.length)return '';
 const label=t(l,'그리팅','Greetings');
 const titles=items.map((item,i)=>item.title||t(l,'그리팅 '+(i+1),'Greeting '+(i+1)));
 const tabs=items.length>1?'<div class="character-greeting-tabs" role="tablist" aria-label="'+label+'">'+titles.map((name,i)=>'<button class="character-greeting-tab" type="button" id="greeting-tab-'+i+'" role="tab" aria-selected="'+(i===0)+'" aria-controls="greeting-panel-'+i+'" tabindex="'+(i===0?0:-1)+'" data-greeting-tab="'+i+'">'+esc(name)+'</button>').join('')+'</div>':'';
 const panels=items.map((item,i)=>'<div class="character-greeting-panel" id="greeting-panel-'+i+'"'+(items.length>1?' role="tabpanel" aria-labelledby="greeting-tab-'+i+'" tabindex="0"':'')+(i?' hidden':'')+'>'+(items.length===1&&item.title?'<h3>'+esc(item.title)+'</h3>':'')+'<div class="character-copy">'+formatGreeting(item.text)+'</div></div>').join('');
 return '<section class="character-profile-section character-greetings" data-character-greetings><h2>'+label+'</h2>'+tabs+panels+'</section>';
}
function futureContent(e,l){
 const description=cleanText(e.description?.[l]),sheet=cleanText(e.sheet?.[l]),download=e.cardFile;
 const meta=cleanText(e.releaseMeta?.[l]);
 const intro=description||meta?'<section class="character-intro">'+(meta?'<p class="character-meta">'+esc(meta)+'</p>':'')+(description?'<div class="character-description">'+formatCopy(description)+'</div>':'')+'</section>':'';
 const card=download&&/^[a-z0-9._/-]+\.(png|json|zip)$/i.test(download)&&!download.includes('..')?'<div class="character-release-download"><a class="primary character-download" href="../'+esc(download)+'" download>'+studioActionIcon('download')+' '+t(l,'캐릭터 ZIP 다운로드','Download character ZIP')+'</a><small>'+t(l,'영문 JSON · 원본 이미지 '+e.images.length+'장','English JSON · '+e.images.length+' original images')+'</small></div>':'';
 const info=sheet?'<details class="character-profile-section character-info"><summary><span>'+t(l,'캐릭터 시트','Character sheet')+'</span>'+studioActionIcon('next')+'</summary><div class="character-sheet-callout character-copy">'+formatCopy(sheet,true)+'</div></details>':'';
 return intro+card+greetingSection(e,l)+info;
}
function characterGallery(e,l){
 const count=e.images.length, label=t(l,'캐릭터 이미지','Character images');
 const imgs=e.images.map((a,i)=>'<figure class="character-image" data-gallery-slide="'+i+'"><a class="image-link" href="'+esc(asset(a.file))+'">'+imageHtml(a,title(e,l)+' '+(i+1),i===0?'eager':'lazy')+'</a><figcaption>'+(count>1?'<span class="character-image-count">'+(i+1)+' / '+count+'</span>':'')+'<a class="image-download" href="'+esc(asset(a.file))+'" download>'+studioActionIcon('download')+' '+t(l,'원본 다운로드','Download original')+'</a></figcaption></figure>').join('');
 const arrows=count>1?'<div class="character-gallery-arrows"><button type="button" class="character-gallery-arrow" data-gallery-prev aria-label="'+t(l,'이전 이미지','Previous image')+'" disabled>'+studioActionIcon('previous')+'</button><button type="button" class="character-gallery-arrow" data-gallery-next aria-label="'+t(l,'다음 이미지','Next image')+'">'+studioActionIcon('next')+'</button></div>':'';
 const thumbs=count>1?'<div class="character-gallery-thumbnails" data-gallery-thumbnails role="group" aria-label="'+t(l,'이미지 선택','Choose image')+'">'+e.images.map((a,i)=>{
  // Lightweight previews for current images; future additions still work before a preview is generated.
  const preview=fs.existsSync(path.join(root,'site',assetDir,'previews',a.file))?'previews/'+a.file:a.file;
  return '<button type="button" class="character-gallery-thumb" data-gallery-thumb="'+i+'" aria-label="'+t(l,(i+1)+'번 이미지 보기','View image '+(i+1))+'" aria-pressed="'+(i===0)+'"><img src="'+esc(asset(preview))+'" alt="" loading="lazy" decoding="async" width="'+Number(a.width)+'" height="'+Number(a.height)+'"></button>';
 }).join('')+'</div>':'';
 const a=e.images[0];
 return '<div class="character-gallery" data-character-gallery data-active-index="0" role="region" aria-label="'+label+'" style="--gallery-ratio:'+Number(a.width)+' / '+Number(a.height)+'"><div class="character-gallery-window"><div class="character-images" data-gallery-track'+(count>1?' tabindex="0"':'')+'>'+imgs+'</div>'+arrows+'</div>'+thumbs+(count>1?'<span class="character-gallery-live" aria-live="polite" aria-atomic="true" data-gallery-live>1 / '+count+'</span>':'')+'</div>';
}
export function characterPage(e,l){
 const members=e.members?.length?'<div class="collection-members">'+e.members.map(slug=>tile(bySlug.get(slug),l)).join('')+'</div>':'';
 const collection=data.collections.filter(c=>c.members?.includes(e.slug)).map(c=>'<a class="related-collection" href="'+link(c)+'">'+esc(title(c,l))+' '+studioActionIcon('external')+'</a>').join('');
 return '<a class="character-back breadcrumb" href="'+link(characterSeries)+'">'+studioActionIcon('back')+' Harry Potter AU</a><div class="character-profile"><header class="character-heading"><h1>'+esc(title(e,l))+'</h1>'+collection+'</header>'+characterGallery(e,l)+'<div class="character-profile-content">'+futureContent(e,l)+members+'</div></div>';
}
export function characterSearch(e,l){return {slug:e.slug,title:title(e,l),description:e.description?.[l]||'',icon:'',headings:[],text:[title(e,l),e.en,e.ko,'Harry Potter AU',e.description?.[l],e.sheet?.[l],...greetingItems(e,l).flatMap(item=>[item.title,item.text])].filter(Boolean).join(' ')}}
