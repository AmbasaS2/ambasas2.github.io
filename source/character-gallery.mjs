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
const pngDownload=f=>asset('downloads/'+f.replace(/\.webp$/,'.png'));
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
 return {...e,cardFile:assetDir+'/packs/'+e.release+'.zip',description:{en:coreEn,ko:coreKo},sheet:{en:sheet,ko:ko.sheet},greetings:{en:enGreetings,ko:ko.greetings},releaseMeta:e.releaseMeta||{en:meta(identityEn,'Age'),ko:meta(identityKo,'나이')}};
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
// Display the original metadata as independent, softly highlighted labels.
const splitLabels=value=>(Array.isArray(value)?value:[value]).flatMap(label=>String(label??'').split(/\s*·\s*/)).map(label=>label.trim()).filter(Boolean);
const keywordParts=(e,l)=>splitLabels(e.keywords?.[l]||[]);
const keywords=(e,l)=>keywordParts(e,l).join(' ');
const chips=(parts,extra='')=>parts.map(label=>'<span class="site-tag'+(extra?' '+extra:'')+'">'+esc(label)+'</span>').join(' ');
const sceneLabel=name=>{const [main,...rest]=splitLabels(name);return '<span class="character-scene-label">'+esc(main||'')+'</span>'+(rest.length?' '+chips(rest,'character-scene-keyword'):'');};
const tile=(e,l)=>'<a class="character-tile" href="'+link(e)+'">'+imageHtml(e.cover,title(e,l))+'<span class="character-tile-name">'+esc(title(e,l))+'</span>'+(keywords(e,l)?'<span class="character-tile-keywords">'+chips(keywordParts(e,l))+'</span>':'')+'</a>';
export function characterHome(l){
 const cards=data.homeCharacters.map(slug=>bySlug.get(slug));
 return '<section class="home-section character-home"><div class="section-heading"><h2>'+t(l,'캐릭터 시트','Characters')+'</h2><a class="section-more" href="'+link(characterSeries)+'">'+t(l,'전체 보기','View all')+' '+studioActionIcon('external','↗')+'</a></div><a class="series-link" href="'+link(characterSeries)+'">Harry Potter AU '+studioActionIcon('next','›')+'</a><div class="character-grid character-grid-home">'+cards.map(e=>tile(e,l)).join('')+'</div></section>';
}
export function characterIndex(l){
 return '<header class="character-heading"><h1>Harry Potter AU</h1></header><div class="character-grid">'+entries.filter(e=>!e.members).map(e=>tile(e,l)).join('')+'</div>'+(data.collections.length?'<section class="character-collections"><div class="section-heading"><h2>'+t(l,'컬렉션','Collections')+'</h2></div>'+data.collections.map(e=>'<a class="collection-link" href="'+link(e)+'">'+imageHtml(e.cover,title(e,l))+'<span>'+esc(title(e,l))+' <span class="chevron">›</span></span></a>').join('')+'</section>':'');
}
// Release fields are optional until a character is ready. Display only supplied text.
const cleanText=value=>typeof value==='string'&&value.trim()?value:'';
const proseTags=['p','h3','h4','h5','ul','ol','li','strong','em','blockquote','br','hr','code'];
const formatCopy=(value,sheet=false)=>sanitizeHtml(marked.parse(esc(sheet?value.replace(/^#{1,2} /gm,m=>m.startsWith('##')?'#### ':'### '):value)),{allowedTags:proseTags,allowedAttributes:{},disallowedTagsMode:'escape'});
// Render the existing Markdown as a dossier. Keep every heading, label and
// body in source order; only the layout of clearly structured identity rows changes.
const fieldPattern=/^(?:\*\*([^*:\n]+):\*\*|([^:\n]+):)\s*(.+)$/;
function formatIdentity(text){
 const lines=text.trim().split(/\r?\n/).filter(line=>line.trim());
 if(!lines.length||lines.some(line=>!/^[-*] /.test(line)))return '';
 const rows=[];
 for(const line of lines){
  const source=line.slice(2);
  const parts=source.split(' | ');
  // Only split pipes when every part is an actual labelled field.
  const fields=parts.every(part=>fieldPattern.test(part))?parts:[source];
  for(const part of fields){
   const m=part.match(fieldPattern);
   if(!m)return '';
   rows.push('<div class="character-identity-row"><dt>'+esc((m[1]||m[2]).trim())+'</dt><dd>'+formatCopy(m[3])+'</dd></div>');
  }
 }
 return '<dl class="character-identity">'+rows.join('')+'</dl>';
}
function formatSheetBody(text){
 // Lift short field labels out of continuous bullet text without rewriting it.
 return formatCopy(text.replace(/^(- )([^*:\n.!?]{1,38}):(?= )/gm,'$1**$2:**'),true);
}
function sheetSection(sheet,l){
 const normalized=sheet.replace(/\r\n/g,'\n');
 const heads=[...normalized.matchAll(/^(#{1,2})[ \t]+([^\n]+?)[ \t]*$/gm)];
 if(!heads.length)return '<section class="character-profile-section character-info"><div class="character-sheet-section character-copy">'+formatCopy(sheet,true)+'</div></section>';
 let group='',groupId='';
 const items=heads.map((m,i)=>{
  const title=m[2].trim(),major=m[1]==='#',id='character-sheet-section-'+i;
  const body=normalized.slice(m.index+m[0].length,heads[i+1]?.index??normalized.length).trim();
  if(major){group=title;groupId=id;}
  else if(/^(?:SHARED\b|공통\s)|^(?:WORLD NOTES|세계관 참고)$/i.test(title)){group='';groupId='';}
  return {title,major,id,body,group:major?'':group,groupId:major?'':groupId};
 });
 const preamble=normalized.slice(0,heads[0].index).trim();
 const nav='<details class="character-sheet-toc"><summary>'+studioActionIcon('list')+'<span class="character-sheet-toc-label">'+t(l,'목차','Contents')+'</span>'+studioActionIcon('next')+'</summary><ul>'+items.map(item=>'<li'+(item.major?' class="character-sheet-toc-major"':item.group?' class="character-sheet-toc-child"':'')+'><a href="#'+item.id+'"><span class="character-sheet-toc-label">'+esc(item.title)+'</span>'+studioActionIcon('next')+'</a></li>').join('')+'</ul></details>';
 const sections=items.map(item=>{
  const identity=/^(?:SHARED )?IDENTITY$|^(?:공통 )?신원$/i.test(item.title);
  const core=/^(?:CHARACTER CORE|캐릭터 핵심)$/i.test(item.title);
  const level=item.group?'h3':'h2';
  const content=identity?formatIdentity(item.body):'';
  const body=content||formatSheetBody(item.body);
  if(item.major)return '<section class="character-sheet-chapter" id="'+item.id+'" aria-labelledby="'+item.id+'-title"><h2 id="'+item.id+'-title">'+esc(item.title)+'</h2>'+(item.body?'<div class="character-copy">'+body+'</div>':'')+'</section>';
  return '<section class="character-sheet-section character-copy'+(identity?' character-sheet-identity':'')+(core?' character-sheet-core':'')+'" id="'+item.id+'" aria-labelledby="'+item.id+'-title"><'+level+' id="'+item.id+'-title">'+esc(item.title)+'</'+level+'>'+(item.body?body:'')+'</section>';
 }).join('');
 return '<section class="character-profile-section character-info">'+nav+(preamble?'<div class="character-sheet-section character-copy">'+formatCopy(preamble,true)+'</div>':'')+sections+'</section>';
}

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
 const titles=items.map((item,i)=>item.title||e.greetingKeywords?.[l]?.[i]||t(l,'그리팅 '+(i+1),'Greeting '+(i+1)));
 const tabs=items.length>1?'<div class="character-greeting-tabs" role="tablist" aria-orientation="vertical" aria-label="'+label+'">'+titles.map((name,i)=>'<button class="character-greeting-tab" type="button" id="greeting-tab-'+i+'" role="tab" aria-selected="'+(i===0)+'" aria-controls="greeting-panel-'+i+'" tabindex="'+(i===0?0:-1)+'" data-greeting-tab="'+i+'"><span class="character-scene-number">'+(i+1)+'.</span> <span class="character-scene-tab-title">'+sceneLabel(name)+'</span></button>').join('')+'</div>':'';
 const panels=items.map((item,i)=>'<div class="character-greeting-panel" id="greeting-panel-'+i+'"'+(items.length>1?' role="tabpanel" aria-labelledby="greeting-tab-'+i+'" tabindex="0"':'')+(i?' hidden':'')+'>'+(items.length===1&&(item.title||e.greetingKeywords?.[l]?.[i])?'<h3 class="character-scene-title">'+sceneLabel(item.title||e.greetingKeywords[l][i])+'</h3>':'')+'<div class="character-copy">'+formatGreeting(item.text)+'</div></div>').join('');
 const tags=keywords(e,l)?'<div class="character-profile-keywords">'+chips(keywordParts(e,l))+'</div>':'';
 return '<section class="character-profile-section character-greetings" data-character-greetings>'+tags+tabs+panels+'</section>';
}
function futureContent(e,l){
 const description=cleanText(e.description?.[l]),sheet=cleanText(e.sheet?.[l]),download=e.cardFile;
 const card=download&&/^[a-z0-9._/-]+\.(png|json|zip)$/i.test(download)&&!download.includes('..')?'<div class="character-release-download"><a class="primary character-download" href="../'+esc(download)+'" download>'+studioActionIcon('download')+' '+t(l,'캐릭터 ZIP 다운로드','Download character ZIP')+'</a><small class="character-download-meta">'+chips(l==='ko'?['영문 JSON','PNG 이미지 '+e.images.length+'장']:['English JSON',e.images.length+' PNG images'],'site-tag-neutral')+'</small></div>':'';
 const info=sheet?sheetSection(sheet,l):'';
 const greeting=greetingSection(e,l);
 if(!info||!greeting)return card+info+greeting;
 const labels=[t(l,'그리팅','Greetings')+' ('+greetingItems(e,l).length+')',t(l,'캐릭터 시트','Character sheet')];
 const tabs='<div class="character-profile-tabs" role="tablist" aria-label="'+t(l,'캐릭터 정보','Character information')+'">'+labels.map((label,i)=>'<button class="character-profile-tab" type="button" role="tab" id="profile-tab-'+i+'" aria-selected="'+(i===0)+'" aria-controls="profile-panel-'+i+'" tabindex="'+(i===0?0:-1)+'" data-profile-tab="'+i+'">'+label+'</button>').join('')+'</div>';
 const panels=[greeting,info].map((body,i)=>'<div class="character-profile-panel" id="profile-panel-'+i+'" role="tabpanel" aria-labelledby="profile-tab-'+i+'" tabindex="0"'+(i?' hidden':'')+'>'+body+'</div>').join('');
 return card+'<div data-character-profile-tabs>'+tabs+panels+'</div>';
}
function characterGallery(e,l){
 const count=e.images.length, label=t(l,'캐릭터 이미지','Character images');
 const imgs=e.images.map((a,i)=>'<figure class="character-image" data-gallery-slide="'+i+'"><a class="image-link" href="'+esc(asset(a.file))+'">'+imageHtml(a,title(e,l)+' '+(i+1),i===0?'eager':'lazy')+'</a><figcaption>'+(count>1?'<span class="character-image-count">'+(i+1)+' / '+count+'</span>':'')+'<a class="image-download" href="'+esc(pngDownload(a.file))+'" download>'+studioActionIcon('download')+' '+t(l,'PNG 다운로드','Download PNG')+'</a></figcaption></figure>').join('');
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
 const meta=splitLabels(e.releaseMeta?.[l]);
 const metadata=meta.length?'<div class="character-meta">'+chips(meta,'site-tag-neutral')+'</div>':'';
 return '<a class="character-back breadcrumb" href="'+link(characterSeries)+'">'+studioActionIcon('back')+' Harry Potter AU</a><div class="character-profile"><header class="character-heading"><h1>'+esc(title(e,l))+'</h1>'+metadata+collection+'</header>'+characterGallery(e,l)+'<div class="character-profile-content">'+futureContent(e,l)+members+'</div></div>';
}
export function characterSearch(e,l){return {slug:e.slug,title:title(e,l),description:e.description?.[l]||'',icon:'',headings:[],text:[title(e,l),e.en,e.ko,'Harry Potter AU',keywords(e,l),e.description?.[l],e.sheet?.[l],...greetingItems(e,l).flatMap(item=>[item.title,item.text])].filter(Boolean).join(' ')}}

