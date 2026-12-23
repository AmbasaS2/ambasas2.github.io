import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';
import * as cheerio from 'cheerio';
import sanitizeHtml from 'sanitize-html';
import {enhanceGuide} from './presentation.mjs';
import {editorialLayout} from './editorial.mjs';
import {settingsPreviews} from './settings-previews.mjs';
import {reworkGuide} from './guide-rework.mjs';
import {completeGuides} from './complete-guides.mjs';
import {pruneGuideImages} from './prune-guide-images.mjs';
import {kongGuide} from './kong-guide.mjs';
import {mapGuide} from './map-guide.mjs';
import {folioGuide} from './folio-guide.mjs';
import {guideTabs,guideUpdates,hasGuideUpdates} from './guide-updates.mjs';
import {memoryGuide} from './memory-guide.mjs';
import {phraseGuide} from './phrase-guide.mjs';
import {stloGuide} from './stlo-guide.mjs';
import {worldinfoGuide} from './worldinfo-guide.mjs';
import {slothGuide} from './sloth-guide.mjs';
import {suiteReading,suiteSlugs} from './suite-reading.mjs';
import {originalReading,originalSlugs} from './original-reading.mjs';
import {writeCharacterPacks} from './character-packs.mjs';
import {characterSeries,characterEntries,characterHome,characterIndex,characterPage,characterSearch} from './character-gallery.mjs';
import {studioIcon,studioActionIcon} from './studio-icons.mjs';
import {decorativeThemes,decorativeRender,decorativeGallery,decorativeCards} from './decorative-themes.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),src=path.join(root,'source'),site=path.join(root,'site');
await writeCharacterPacks(root,characterEntries);
const docs=[
['konggomul-talk','🐕','Konggomul Talk','콩고물 톡','캐릭터별 별도 대화방 및 그룹 채팅','Chat with your RP characters in separate rooms.','original'],
['map','🗺️','Map','지도','마법 지도, 위치 추적, 이벤트와 퀘스트.','Explore locations, people, events and quests.','original'],
['phrase-desk','🔤','Phrase Desk','프레이즈 데스크','채팅 번역, 표현 노트 및 언어 학습','Translate, collect phrases and practice languages.','original'],
['folio','🗂️','Folio','폴리오','캐릭터 초상화 중심의 시작 화면과 채팅 관리.','A character-first home screen and chat library.','original'],
['chat-kit','🔧','Chat Kit','Chat Kit','메시지 삭제, 하이드, 부분 수정 및 연결 관리','Contextual message editing, cleanup and connection controls.','original'],
['sloth-guide','🦥','Four Sloth extensions','기억 4종 연동 가이드','기억 수집부터 실제 주입 확인과 열람까지.','Collect, select, verify and read memories.','guide'],
['memory-books','📕','Memory Books (Sloth)','게으름뱅이 메모리북','Nexus와 Memory 기반 기억 수집 및 관리','Collect and manage memories in Nexus and Memory.','memory'],
['lorebook-ordering','⚖️','Lorebook Ordering (Sloth)','게으름뱅이 로어북 예산 관리기','로어북별 예산과 Jev의 AI 로어 선별.','Per-book token budgets and optional AI selection.','memory'],
['worldinfo-info','📚','World Info Info (Sloth)','게으름뱅이 월드인포인포','실제 주입 로어 및 발동 원인 확인','Inspect verified inserted lore and activation reasons.','memory'],
['lore-manager','🦦','Lorebook Manager (Sloth)','게으름뱅이 로어북 매니저','로어북 편집, 번역 및 독립 서재','Edit, translate and read lorebooks in your library.','memory'],
['iriver-theme','🎧','iRiver Theme','아이리버 테마','14가지 색상, 기본 대사와 형광펜 2종.','14 palettes, each with two dialogue styles.','theme']
].map(([slug,icon,en,ko,koDesc,enDesc,group])=>({slug,icon,en,ko,koDesc,enDesc,group,...JSON.parse(fs.readFileSync(path.join(src,slug+'.meta.json'),'utf8')),...JSON.parse(fs.readFileSync(path.join(src,slug+'.github.json'),'utf8'))}));
docs.push(...decorativeThemes);
const pageById=new Map(docs.map(d=>[d.id.replaceAll('-',''),d.slug]));
const textEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title=(d,l)=>d.group==='characters'?d.en:(l==='ko'?d.ko:d.en),desc=(d,l)=>l==='ko'?d.koDesc:d.enDesc;
const T=(l,a,b)=>l==='ko'?a:b;
const url=(slug,l)=>slug==='home'?'index.html':slug+'.html';
const rootHref=(slug,l)=>'../'+l+'/'+url(slug,l);
const images=new Map();const issues=[];const pages=[];const refs=[];
const known=Object.fromEntries(docs.map(d=>[d.slug,d]));
function internalNotion(h,l){let match=h.replaceAll('-','').match(/[a-f0-9]{32}/i);return match&&pageById.has(match[0])?rootHref(pageById.get(match[0]),l):h}
function notion(d){
 let md=fs.readFileSync(path.join(src,d.slug+'.ko.md'),'utf8');
 const markers=[];const block=h=>'\n\n<!--AMBI'+(markers.push(h)-1)+'-->\n\n';
 md=md.replace(/<image\b([^>]*?)\s*\/>|<image\b([^>]*?)>([\s\S]*?)<\/image>/g,(_,a,b,c)=>{
  const attrs=a||b||'',source=attrs.match(/source="([^"]+)"/)?.[1]||'',caption=(c||'').trim();
  const h='<figure class="guide-image"><a class="image-link" href="'+textEsc(source.startsWith('assets/')?'../'+source:source)+'"><img loading="lazy" decoding="async" src="'+textEsc(source.startsWith('assets/')?'../'+source:source)+'" alt="'+textEsc(caption.replace(/<[^>]*>/g,'')||d.ko+' 화면')+'"></a>'+(caption?'<figcaption>'+marked.parseInline(caption)+'</figcaption>':'')+'</figure>';return block(h);
 });
 md=md.replace(/<callout\b([^>]*)>/g,(_,a)=>block('<aside class="callout '+textEsc(a.match(/color="([^"]+)"/)?.[1]||'neutral')+'">')).replace(/<\/callout>/g,()=>block('</aside>'));
 md=md.replace(/<toggle\b[^>]*>\s*([^\n]+)\n?/g,(_,a)=>block('<details class="guide-toggle"><summary>'+marked.parseInline(a.trim())+'</summary><div class="toggle-content">')).replace(/<\/toggle>/g,()=>block('</div></details>'));
 md=md.replace(/<quote\b[^>]*>/g,()=>block('<blockquote>')).replace(/<\/quote>/g,()=>block('</blockquote>'));
 md=md.replace(/<mention\b[^>]*url="([^"]+)"[^>]*>([\s\S]*?)<\/mention>/g,(_,h,t)=>'<a href="'+textEsc(internalNotion(h,'ko'))+'">'+t+'</a>');
 md=md.replace(/<span\b[^>]*color="([^"]+)"[^>]*>/g,(_,color)=>'<span class="highlight '+textEsc(color)+'">').replace(/<p\s*\/>/g,'');
 md=md.replace(/<h([1-6])>\s*\n([\s\S]*?)\n<\/h\1>/g,(_,n,heading)=>'\n\n'+'#'.repeat(Number(n))+' '+heading.trim()+'\n\n');
 const h=marked.parse(md,{gfm:true,breaks:false});return h.replace(/<!--AMBI(\d+)-->/g,(_,i)=>markers[Number(i)]);
}
function english(d){
 let md=fs.readFileSync(path.join(src,d.slug+'.readme.md'),'utf8');
 let lines=md.split(/\r?\n/);
 let cut=lines.findIndex((x,i)=>i>0&&/^# (?:[^a-zA-Z0-9]*)(?:한국어|게으름뱅이|콩고물 톡|지도(?:\s|$)|Folio 폴리오|아이리버 테마|실리태번 로어북)/u.test(x));
 if(cut<0)throw Error('No language split: '+d.slug);
 let end=cut;while(end>0&&(/^\s*$/.test(lines[end-1])||/^<a\b[^>]*><\/a>$/.test(lines[end-1])||/^---+$/.test(lines[end-1])||/^## 한국어 안내/.test(lines[end-1])))end--;
 lines=lines.slice(0,end).filter(x=>!(/^\s*\[English\]\([^)]*\)\s*[|/]\s*\[한국어\]/.test(x)&&!x.includes('guide')));
 md=lines.join('\n');
 // First h1 repeats the site title; keep content headings.
 md=md.replace(/^# [^\n]+\n/m,'').replace(/^# English\s*$/m,'');
 return marked.parse(md,{gfm:true,breaks:false});
}
function safe(s){return sanitizeHtml(s,{allowedTags:[...new Set([...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','details','summary','aside','span','div','h1','h2','h3','h4','h5','h6','kbd','s','del','colgroup','col','input'])],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,'*':['class','id','title'],'a':['href','name','target','rel','class','id','download'],'img':['src','alt','width','height','loading','decoding','class'],'input':['type','checked','disabled'],'td':['colspan','rowspan'],'th':['colspan','rowspan']},allowedSchemes:['http','https','mailto'],allowProtocolRelative:false,disallowedTagsMode:'discard',nonTextTags:['script','style','textarea','option','iframe']})}
function imgPath(h,d){
 let source;
 if(/^https?:\/\//i.test(h)){
  if(h.startsWith('https://github.com/')){let m=h.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+?)(?:\?raw=true)?$/);if(m)source='https://raw.githubusercontent.com/'+m[1]+'/'+m[2]+'/'+m[3];}
  source=source||h;
 }else if(h.startsWith('../assets/'))return h;
 else if(h.startsWith('data:'))return h;
 else source=new URL(h,new URL(d.file,d.base)).href;
 if(d.group!=='theme')throw Error('Use a site asset for guide images: '+d.slug);
 const k=source.replace(/[?#].*$/,'');
 if(!images.has(k)){const base=decodeURIComponent(new URL(k).pathname.split('/').pop()).replace(/[^a-zA-Z0-9._-]/g,'_');images.set(k,'assets/github/'+String(images.size+1).padStart(3,'0')+'-'+base)}
 return '../'+images.get(k);
}
function rewrite(h,d,l){
 if(!h)return '';
 if(h.startsWith('#')){
  if(/korean|한국어|-%ED%95%9C%EA%B5%AD%EC%96%B4|^-?지도|^-?메모리북/i.test(decodeURIComponent(h)))return rootHref(d.slug,'ko');
  if(/english/i.test(h))return rootHref(d.slug,'en');
  return h;
 }
 if(h.startsWith('../'+l+'/')||h.startsWith('../ko/')||h.startsWith('../en/')||h.startsWith('../assets/'))return h;
 if(h.includes('four-extensions-guide.md')||h.includes('four-extensions-guide/'))return rootHref('sloth-guide',l);
 if(h.includes('notion.com/p/')||h.includes('notion.site/'))return internalNotion(h,l);
 if(/^https?:\/\//i.test(h)||h.startsWith('mailto:'))return h;
 if(/^(?:javascript|data):/i.test(h))return '';
 const relative=new URL(h,new URL(d.file,d.base));
 const p=relative.pathname.split('/').slice(4).join('/');
 if(/\.(?:png|jpe?g|webp|gif|svg)(?:$|[?#])/i.test(h))return imgPath(h,d);
 return 'https://github.com/AmbasaS2/'+d.repo+'/blob/'+d.branch+'/'+p+relative.hash;
}
function slugify(x){return x.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s+/g,'-').replace(/-+/g,'-')||'section'}
function compactIriverGuide($,d,l){
 const t=(a,b)=>T(l,a,b),base=d.base;
 // Keep the compact installation guide and source/license references.
 const content='<section class="ir-guide-install"><h2>'+t('테마 적용 방법','How to install')+'</h2><p>'+t('2000년대 MP3 플레이어처럼 작고 동글동글한 화면의 심플 테마입니다.','A rounded SillyTavern UI theme inspired by 2000s MP3 players.')+'</p><p>'+t('호환성 테스트 기준: SillyTavern 1.19.1 / 1.20.1','Compatibility tested on: SillyTavern 1.19.1 / 1.20.1')+'</p><ol class="step-list"><li>'+t('위에서 색상과 대사 스타일을 고르고 JSON을 다운로드합니다. 색상 ZIP은 기본 대사와 형광펜이 모두 들어 있습니다.','Choose a color and dialogue style above, then download the JSON. A color ZIP contains both styles.')+'</li><li>'+t('실리태번 사용자 설정 → UI 테마 → 테마 파일 가져오기로 이동합니다.','In SillyTavern, go to User Settings → UI Theme → Import a theme file.')+'</li><li>'+t('다운로드한 JSON을 선택합니다. 다른 색상이나 대사 스타일도 같은 방법으로 가져올 수 있습니다.','Select the downloaded JSON. Import other palettes or dialogue styles the same way.')+'</li></ol><p><a href="'+base+'downloads/iRiver_Theme_Complete.zip">'+t('전체 14색 / 28개 JSON 다운로드 (ZIP)','Download all 14 colors / 28 JSON files (ZIP)')+'</a></p><p>Copyright © 2026 AmbasaS2<br>Licensed under the GNU Affero General Public License v3.0. <a href="https://github.com/AmbasaS2/iriver-theme/blob/main/LICENSE">LICENSE</a><br><a href="https://github.com/SillyTavern/SillyTavern/tree/4ed13724115cd156200cf0ea9249828c5c0ed21f">SillyTavern 1.18.0 source</a> / <a href="https://github.com/AmbasaS2/ambasas2.github.io/tree/main/site/assets/iriver-native">Preview source</a> / <a href="https://fontawesome.com/license/free">Font Awesome Free</a> / <a href="https://github.com/AmbasaS2/sloth-chat-completion-tabs/blob/main/style.css">Chat Completion Tabs (Sloth) CSS (AGPL-3.0)</a></p></section>';
 $.root().html(content);
}

// Remove decorative middle-dot delimiters from the rendered guide copy, not the
// source Markdown, code, or simulated/native extension controls. Preserve IDs.
const displayGuideText=s=>String(s).replace(/[ \t]*·[ \t]*/g,', ');
function displayGuideDelimiters($){
 const excluded='pre,code,kbd,samp,script,style,textarea,svg,iframe,[data-kong-preview],[data-folio-preview],[data-map-preview],[data-phrase-preview],[data-memory-preview],[data-stlo-preview],[data-wii-preview],[data-sloth-library],[data-sloth-metrics],[data-flow-status],.sl-scenario,[data-showcase],[data-complete],[data-demo],[data-settings],.settings-preview,.demo,#iriver-preview,.ir-layout';
 function visit(node,blocked=false){
  if(!blocked&&node.type==='text'){node.data=displayGuideText(node.data);return;}
  const skip=blocked||((node.type==='tag'||node.type==='script'||node.type==='style')&&$(node).is(excluded));
  if(!skip)for(const child of node.children||[])visit(child,false);
 }
 visit($.root()[0]);
}
function render(d,l){
 if(d.decorative){
  const result=decorativeRender(d,l),$=cheerio.load(result.body,null,false);
  displayGuideDelimiters($);
  return {...result,body:$.html(),toc:result.toc.map(h=>({...h,name:displayGuideText(h.name)})),searchText:displayGuideText(result.searchText)};
 }
 const $=cheerio.load(safe(l==='ko'?notion(d):english(d)),null,false);
 // Fix relative paths and add interactive images.
 $('img').each((_,el)=>{let im=$(el),orig=im.attr('src');if(!orig)return;let newSrc=imgPath(orig,d);im.attr({src:newSrc,loading:'lazy',decoding:'async'});im.removeAttr('height');let w=Number(im.attr('width'));if(w>0)im.attr('data-original-width',String(w));im.removeAttr('width');if(!im.attr('alt'))im.attr('alt',title(d,l)+' '+T(l,'화면','screenshot'));let parent=im.parent();if(parent.is('a'))parent.attr('href',newSrc).addClass('image-link');else im.wrap('<a class="image-link" href="'+textEsc(newSrc)+'"></a>');refs.push({slug:d.slug,lang:l,path:newSrc})});
 $('a[href]').each((_,el)=>{let a=$(el);if(!a.hasClass('image-link'))a.attr('href',rewrite(a.attr('href'),d,l));});
 $('table').each((_,el)=>$(el).wrap('<div class="table-scroll" tabindex="0"></div>'));
 $('p').each((_,el)=>{let p=$(el);if(!p.text().trim()&&!p.find('img,a,code').length)p.remove()});
 // Flatten large gray callouts: use them as real sections, retain colored tips.
 $('aside.callout').each((_,el)=>{let a=$(el);if((a.hasClass('gray_bg')||a.hasClass('neutral'))&&a.children('h2,h3').length){a.replaceWith('<section class="guide-section">'+a.html()+'</section>')}});
 $('pre').each((_,el)=>$(el).wrap('<div class="code-wrap"></div>'));
 enhanceGuide($,d,l);
 settingsPreviews($,d,l);
 editorialLayout($,d,l);
 reworkGuide($,d,l);
 completeGuides($,d,l);
 if(d.slug==='konggomul-talk')kongGuide($,l);
 pruneGuideImages($,d,l);
 if(d.slug==='map')mapGuide($,l);
 if(d.slug==='folio')folioGuide($,l);
 if(d.slug==='memory-books')memoryGuide($,l);
 if(d.slug==='phrase-desk')phraseGuide($,l);
 if(d.slug==='lorebook-ordering')stloGuide($,l);
 if(d.slug==='worldinfo-info')worldinfoGuide($,l);
 if(d.slug==='sloth-guide')slothGuide($,l,known);
 if(d.slug==='iriver-theme')compactIriverGuide($,d,l);
 suiteReading($,d.slug,l);
 originalReading($,d.slug,l);
 if(d.slug==='chat-kit')$.root().prepend('<section class="chat-kit-web-panel" data-ck-guide><h2>'+T(l,'인터랙티브 사용 안내','Interactive guide')+'</h2><div id="ck-web-guide"></div></section>');
 const toc=[],seen=new Map();
 $('h1,h2,h3,h4').each((_,el)=>{let h=$(el),name=h.text().trim();if(!name)return;let k=slugify(name),n=seen.get(k)||0;seen.set(k,n+1);let id=n?k+'-'+(n+1):k;h.attr('id',id);if(!h.parents('details').length&&el.tagName!=='h4')toc.push({id,name,level:el.tagName});});
 displayGuideDelimiters($);
 const body=$.html();const searchText=$.root().text().replace(/\s+/g,' ').trim();
 return {body,toc:toc.map(h=>({...h,name:displayGuideText(h.name)})),searchText};
}
function shell({l,d,main,toc=[],home=false,wide=false,updates=false}){
 const other=l==='ko'?'en':'ko',slug=d?.slug||'home',pageSlug=updates?slug+'-updates':slug,name=d?title(d,l)+(updates?' '+T(l,'업데이트','Updates'):''):'Anon’s Share Channel';
 const fontControl='<div class="guide-font-control" id="guide-font-control"><button type="button" class="soft-key guide-font-key" id="guide-font-toggle" aria-controls="guide-font-panel" aria-expanded="false" aria-label="'+T(l,'사이트 글씨 크기','Site text size')+'" title="'+T(l,'글씨 크기 조절','Adjust text size')+'">Aa</button><div class="guide-font-panel" id="guide-font-panel" hidden><div class="guide-font-heading"><label for="guide-font-range">'+T(l,'글씨 크기','Text size')+'</label><output id="guide-font-value" for="guide-font-range" aria-live="polite">100%</output></div><div class="guide-font-slider"><button type="button" class="soft-key" id="guide-font-minus" aria-label="'+T(l,'글씨 작게','Decrease text size')+'">A−</button><input type="range" id="guide-font-range" min="80" max="150" step="10" value="100" aria-label="'+T(l,'사이트 글씨 크기','Site text size')+'" aria-valuetext="100%"><button type="button" class="soft-key" id="guide-font-plus" aria-label="'+T(l,'글씨 크게','Increase text size')+'">A+</button></div><div class="guide-font-bottom"><span>80–150%</span><button type="button" id="guide-font-reset" class="soft-key">'+T(l,'기본 크기','Reset size')+'</button></div></div></div>';
 const nav=(group,label)=>'<div class="nav-group"><div class="nav-label">'+label+'</div>'+docs.filter(x=>group.includes(x.group)).map(x=>'<a class="nav-link '+(d?.slug===x.slug?'active':'')+'" href="'+url(x.slug,l)+'" '+(d?.slug===x.slug?'aria-current="page"':'')+'><span class="nav-icon">'+studioIcon(x.slug,x.icon)+'</span><span>'+textEsc(title(x,l))+'</span></a>').join('')+'</div>';
 return '<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="description" content="'+textEsc(d?desc(d,l):T(l,'실리태번 확장, 테마와 캐릭터 시트','SillyTavern extensions, themes and characters'))+'"><title>'+textEsc(name+(home?'':' | Anon’s Share Channel'))+'</title><link rel="icon" href="../assets/ambasa-icon-v2.svg" type="image/svg+xml"><link rel="stylesheet" href="../assets/style.css?v=20261221-guide-updates"><link rel="stylesheet" href="../assets/site-theme.css?v=20261216-switch"><link rel="stylesheet" href="../assets/guide-font.css?v=20261218-sitewide"><link rel="stylesheet" href="../assets/showcase.css?v=map-focus1"><link rel="stylesheet" href="../assets/complete-showcase.css">'+(!updates&&d?.slug==='folio'?'<link rel="stylesheet" href="../assets/folio-guide-v1.css?v=search-modes">':'')+(!updates&&d?.slug==='konggomul-talk'?'<link rel="stylesheet" href="../assets/kong-guide.css">':'')+(d?.slug==='iriver-theme'||d?.decorative?'<link rel="stylesheet" href="../assets/iriver-preview.css?v=20261221-preview-start">':'')+(d?.decorative||home?'<link rel="stylesheet" href="../assets/decorative-guide.css?v=20261220-serif-all">':'')+'<script src="../assets/theme-init.js?v=20261221-preview-start"></script><script defer src="../assets/app.js?v=20261222-install"></script><script defer src="../assets/guide-font.js?v=20261218-sitewide"></script>'+(updates?'':'<script defer src="../assets/settings-preview.js"></script>')+''+(updates?'':'<script defer src="../assets/guide-showcase.js?v=map-focus1"></script>')+''+(!updates&&d?.slug==='konggomul-talk'?'<script defer src="../assets/kong-guide.js"></script>':'')+(!updates&&d?.slug==='sloth-guide'?'<script defer src="../assets/sloth-flow.js?v=suite8"></script>':'')+''+(updates?'':'<script defer src="../assets/memory-showcase.js?v=suite8"></script>')+''+(updates?'':'<script defer src="../assets/complete-showcase.js"></script>')+''+(!updates&&d?.slug==='folio'?'<script defer src="../assets/folio-guide-v1.js?v=search-modes"></script>':'')+''+(updates?'':'<script defer src="../assets/lore-showcase.js?v=20261222"></script>')+''+(!updates&&['lorebook-ordering','sloth-guide'].includes(d?.slug)?'<link rel="stylesheet" href="../assets/stlo-guide-v1.css?v=panel490"><script defer src="../assets/stlo-guide-v1.js?v=suite10"></script>':'')+(d?.slug==='iriver-theme'||d?.decorative?'<script defer src="../assets/theme-preview-viewport.js?v=20261221-preview-start"></script>':'')+(d?.slug==='iriver-theme'?'<script defer src="../assets/iriver-palettes-1.js"></script><script defer src="../assets/iriver-palettes-2.js"></script><script defer src="../assets/iriver-palettes-3.js?v=20261217-ir-menus"></script><script defer src="../assets/iriver-native/palette-icons.js?v=20261218-preset"></script><script defer src="../assets/iriver-preview.js?v=20261221-scrollbar-clip"></script>':'')+(d?.decorative?'<script defer src="../assets/decorative-guide.js?v=20261217-names"></script>':'')+'<link rel="stylesheet" href="../assets/studio.css?v=20261220-4">'+(d?.slug?.startsWith('character-')?'<link rel="stylesheet" href="../assets/character-profile.css?v=20261220-12"><script defer src="../assets/character-profile.js?v=20261220-4"></script>':'')+(d?.slug==='chat-kit'&&!updates?'<link rel="stylesheet" href="../assets/chat-kit-guide.css"><script type="module" src="../assets/chat-kit-guide.js"></script>':'')+'</head><body data-lang="'+l+'" data-page="'+pageSlug+'"><a href="#main" class="skip">'+T(l,'본문 바로가기','Skip to content')+'</a><header class="top"><div class="top-inner"><button class="soft-key menu-btn" id="menu" aria-controls="sidebar" aria-expanded="false" aria-label="'+T(l,'메뉴','Menu')+'">'+T(l,'메뉴','Menu')+'</button><a class="brand" href="index.html"><span class="brand-icon"><img src="../assets/ambasa-icon-v2.svg" alt=""></span><span><strong>Anon’s</strong><small>Share Channel</small></span></a><div class="top-tools"><button id="search-open" class="soft-key search-key" aria-label="'+T(l,'사이트 검색','Search site')+'"><span>'+T(l,'검색','Search')+'</span><kbd>/</kbd></button><a class="soft-key lang" href="'+rootHref(pageSlug,other)+'" hreflang="'+other+'" lang="'+other+'">'+T(l,'EN','한국어')+'</a>'+fontControl+'<button class="soft-key theme-key" id="theme" aria-label="'+T(l,'화면 테마 전환','Switch theme')+'" title="'+T(l,'화면 테마 전환','Switch appearance')+'">'+T(l,'다크','Dark')+'</button></div></div></header><div class="layout '+(home||wide?'home-layout':'')+'"><nav class="sidebar" id="sidebar" aria-label="'+T(l,'전체 메뉴','All guides')+'"><a href="index.html" class="nav-home '+(home?'active':'')+'"><span class="nav-home-art" aria-hidden="true"></span><span>'+T(l,'처음으로','Home')+'</span></a>'+nav(['original'],T(l,'확장 프로그램','Extensions'))+nav(['guide','memory'],T(l,'게으름뱅이 기억 4종','Sloth memory suite'))+nav(['theme'],T(l,'테마','Themes'))+'<div class="nav-group"><div class="nav-label">'+T(l,'캐릭터 시트','Characters')+'</div><a class="nav-link '+(slug===characterSeries.slug||d?.group==='characters'?'active':'')+'" href="'+url(characterSeries.slug,l)+'" '+(slug===characterSeries.slug?'aria-current="page"':'')+'><span class="nav-icon">'+studioIcon('characters','◫')+'</span><span>Harry Potter AU</span></a></div>'+'<div class="nav-group"><div class="nav-label">'+T(l,'페르소나 이미지','Persona Packs')+'</div><a class="nav-link" href="../persona/korean-hippie-perm/index.html"><span class="nav-icon">'+studioIcon('persona','▧')+'</span><span>'+T(l,'한국인 히피펌 페르소나','Korean Hippie Perm (Persona Pack)')+'</span></a></div><a class="nav-github" href="https://github.com/AmbasaS2">GitHub '+studioActionIcon('external','↗')+'</a></nav><main id="main">'+main+'</main>'+(home||wide?'':'<aside class="toc"><details open id="toc-details"><summary>'+T(l,'이 페이지에서','On this page')+'</summary><nav aria-label="'+T(l,'목차','Table of contents')+'">'+toc.map(h=>'<a class="'+h.level+'" href="#'+textEsc(h.id)+'">'+textEsc(h.name)+'</a>').join('')+'</nav></details><a class="back-top" href="#main">'+studioActionIcon('up')+' '+T(l,'맨 위로','Back to top')+'</a></aside>')+'</div><footer>Copyright © 2026 AmbasaS2 <span>/</span> <a href="https://github.com/AmbasaS2">GitHub</a></footer><dialog id="search-dialog" class="search-dialog"><form method="dialog" class="dialog-head"><strong>'+T(l,'사이트 검색','Search site')+'</strong><button aria-label="'+T(l,'닫기','Close')+'">×</button></form><input id="search-input" type="search" placeholder="'+T(l,'확장, 테마 또는 캐릭터 검색','Search extensions, themes or characters')+'" autocomplete="off"><div id="search-results" aria-live="polite"></div></dialog><dialog id="zoom-dialog" class="zoom-dialog"><div class="zoom-toolbar"><button id="zoom-minus" aria-label="Zoom out">−</button><button id="zoom-fit" aria-label="Fit image">100%</button><button id="zoom-plus" aria-label="Zoom in">+</button><form method="dialog"><button aria-label="'+T(l,'닫기','Close')+'">×</button></form></div><div id="zoom-scroll"><img id="zoom-image" alt=""></div><p id="zoom-caption"></p></dialog></body></html>';
}
function cards(l,group){return docs.filter(d=>d.group===group).map(d=>'<a class="project-card" href="'+url(d.slug,l)+'"><span class="project-icon">'+studioIcon(d.slug,d.icon)+'</span><div><h3>'+textEsc(title(d,l))+'</h3><p>'+textEsc(desc(d,l))+'</p></div><span class="chevron">›</span></a>').join('')}
function home(l){
 const guide=known['sloth-guide'],theme=known['iriver-theme'];
 return '<div class="intro"><h1>'+T(l,'익명이의 공유 채널','Anon’s Share Channel')+'</h1><p>'+T(l,'내가 맹근 것들을 공유합리다.','Sharing things I made.')+'</p></div><section class="home-section"><div class="section-heading"><h2>'+T(l,'확장 프로그램','Extensions')+'</h2></div><div class="project-grid">'+cards(l,'original')+'<div class="action-row" style="grid-column:1/-1"><a class="soft-key" href="https://github.com/AmbasaS2/sloth-copilot">ST Copilot (Sloth) '+studioActionIcon('external','↗')+'</a><a class="soft-key" href="https://github.com/AmbasaS2/sloth-chat-completion-tabs">Chat Completion Tabs (Sloth) '+studioActionIcon('external','↗')+'</a></div></div></section><section class="home-section"><div class="section-heading"><h2>'+T(l,'게으름뱅이 기억 4종','Sloth memory suite')+'</h2></div><a class="suite-banner" href="'+url(guide.slug,l)+'"><span class="suite-icon">'+studioIcon(guide.slug,guide.icon)+'</span><div><strong>'+textEsc(title(guide,l))+'</strong><p>'+textEsc(desc(guide,l))+'</p><div class="workflow-mini"><span>'+T(l,'수집','Collect')+'</span><b>→</b><span>'+T(l,'선별','Select')+'</span><b>→</b><span>'+T(l,'확인','Verify')+'</span><b>→</b><span>'+T(l,'열람','Read')+'</span></div></div><span class="chevron">›</span></a><div class="project-grid">'+cards(l,'memory')+'</div></section><section class="home-section"><div class="section-heading"><h2>'+T(l,'테마','Themes')+'</h2></div><a href="'+url(theme.slug,l)+'" class="theme-banner theme-index-card"><div class="palette-preview theme-card-preview"><div class="mini-device blueberry"><div>iRiver</div><div class="mini-screen"><span>Blueberry Cheesecake</span><i></i><i></i><i></i></div><div class="mini-keys">◀　●　▶</div></div><div class="mini-device raven"><div>iRiver</div><div class="mini-screen"><span>Ravenclaw</span><i></i><i></i><i></i></div><div class="mini-keys">◀　●　▶</div></div></div><div><h3>'+title(theme,l)+'</h3><p>'+desc(theme,l)+'</p><span class="inline-link">'+T(l,'테마 둘러보기','Explore theme')+' '+studioActionIcon('forward','→')+'</span></div></a>'+decorativeCards(l)+'</section>'+characterHome(l)+'<section class="home-section"><div class="section-heading"><h2>'+T(l,'페르소나 이미지','Persona Packs')+'</h2></div><a class="project-card" href="../persona/korean-hippie-perm/index.html"><img src="../persona/korean-hippie-perm/images/korean-hippie-perm-09.webp" alt="" style="width:72px;height:88px;object-fit:cover;border-radius:10px;flex:none"><div><h3>'+T(l,'한국인 히피펌 페르소나','Korean Hippie Perm (Persona Pack)')+'</h3><p>'+'<span class="site-tag site-tag-neutral">'+T(l,'이미지 12장','12 images')+'</span> <span class="site-tag site-tag-neutral">WEBP</span>'+'</p></div><span class="chevron">›</span></a></section>';
}
const themeNames=[['Plum_Milk','플럼 밀크','Plum Milk','light'],['Blueberry_Cheesecake','블루베리 치즈케이크','Blueberry Cheesecake','light'],['Fig_Campagne','피그 깜빠뉴','Fig Campagne','light'],['Finder_Blue','파인더 블루','Finder Blue','light'],['Fog_Gray','포그 그레이','Fog Gray','light'],['Pistachio_Cherry','피스타치오 체리','Pistachio Cherry','light'],['Redbean_Cream','단팥 크림','Redbean Cream','light'],['Light','라이트','Light','light'],['Dark','다크','Dark','dark'],['Riddle_Diary','리들 다이어리','Riddle Diary','dark'],['Gryffindor_Dark','그리핀도르','Gryffindor','dark'],['Slytherin_Dark','슬리데린','Slytherin','dark'],['Ravenclaw_Dark','래번클로','Ravenclaw','dark'],['Hufflepuff_Dark','후플푸프','Hufflepuff','dark']];
function themeGallery(l){
 const d=known['iriver-theme'],base=d.base;
 return '<section class="palette-gallery ir-gallery" aria-label="'+T(l,'아이리버 테마 체험','iRiver theme preview')+'" data-ir-base="'+textEsc(base)+'"><h2 id="palette-gallery">'+T(l,'테마 미리보기','Theme preview')+'</h2><div class="ir-layout"><div class="ir-picker"><div class="filter-row" role="group" aria-label="'+T(l,'색상 필터','Palette filter')+'"><button class="filter active" data-filter="all">'+T(l,'전체','All')+'</button><button class="filter" data-filter="light">'+T(l,'라이트','Light')+'</button><button class="filter" data-filter="dark">'+T(l,'다크','Dark')+'</button></div><div class="palette-grid ir-palette-grid">'+themeNames.map(([f,k,e,mode])=>'<button type="button" class="palette-card ir-swatch" data-palette="'+mode+'" data-ir-palette="'+f+'" data-ir-label="'+textEsc(T(l,k,e))+'" aria-pressed="false"><span class="ir-swatch-colors" aria-hidden="true"><i></i><i></i><i></i></span><strong>'+textEsc(T(l,k,e))+'</strong></button>').join('')+'</div></div><div class="ir-workbench"><div class="ir-selected"><strong id="ir-selected-name"></strong><span id="ir-selected-mode"></span></div><div class="ir-toolbar"><div class="ir-toggle" role="group" aria-label="'+T(l,'대사 스타일','Dialogue style')+'"><button type="button" data-ir-variant="highlighter" aria-pressed="true">'+T(l,'형광펜','Highlighter')+'</button><button type="button" data-ir-variant="default" aria-pressed="false">'+T(l,'기본 대사','Default Dialogue')+'</button></div><div class="ir-toolbar-actions"><div class="ir-toggle" role="group" aria-label="'+T(l,'기기 화면','Device viewport')+'"><button type="button" data-ir-device="mobile" aria-pressed="true">'+T(l,'모바일','Mobile')+'</button><button type="button" data-ir-device="desktop" aria-pressed="false">PC</button></div><button type="button" class="ir-close-tab" data-ir-close="1">'+T(l,'채팅으로','Back to chat')+'</button></div></div><div id="iriver-preview" class="ir-device mobile" aria-label="'+T(l,'실리태번 화면 체험','SillyTavern interface preview')+'"></div><div class="ir-downloads"><a class="primary" id="ir-json-download" href="../assets/iriver-native/themes/iRiver_Plum_Milk_Highlighter.json?v=20261221-scrollbar-clip" download="🥛 iRiver_Plum_Milk_Highlighter.json">'+T(l,'선택한 JSON 다운로드','Download selected JSON')+' ↓</a><a class="soft-key" id="ir-zip-download" href="'+base+'downloads/iRiver_Theme_Plum_Milk.zip">'+T(l,'기본 + 형광펜 ZIP','Both styles ZIP')+' ↓</a></div><p class="ir-preview-note">'+T(l,'최신 아이리버 v2.1.1 CSS와 실리태번 1.18.0 스타일 및 Font Awesome을 적용했습니다. 상단 탭을 다시 누르면 채팅으로 돌아갑니다. 설정 항목은 예시이며 실제 API와 확장은 실행하지 않습니다.','Uses the current iRiver v2.1.1 CSS, SillyTavern 1.18.0 styles and Font Awesome. Click the active top tab again to return to chat. Settings are representative; no API or extension runs.')+'</p></div></div></section>';
}
function article(d,l,r,updates=false){
 let repo='https://github.com/AmbasaS2/'+d.repo;
 const head='<div class="article-head"><a class="breadcrumb" href="index.html">'+T(l,'홈','Home')+'</a><span> / </span><span>'+T(l,d.group==='theme'?'테마':d.group==='original'?'확장 프로그램':'게으름뱅이 기억 4종',d.group==='theme'?'Themes':d.group==='original'?'Extensions':'Sloth memory suite')+'</span><div class="article-title"><span class="project-icon">'+studioIcon(d.slug,d.icon)+'</span><div><h1>'+textEsc(title(d,l))+'</h1><p>'+textEsc(desc(d,l))+'</p></div></div><div class="action-row"><a class="primary" href="'+repo+'">GitHub '+studioActionIcon('external','↗')+'</a>'+(d.decorative?'<a class="soft-key" href="#install">'+T(l,'버전별 다운로드','All downloads')+' '+studioActionIcon('download','↓')+'</a>':d.group==='theme'?'<a class="soft-key" href="'+d.base+'downloads/iRiver_Theme_Complete.zip">'+T(l,'전체 다운로드','Download all')+' '+studioActionIcon('download','↓')+'</a>':d.group==='guide'?'':'<button class="soft-key copy-install" data-copy="'+repo+'">'+T(l,'설치 주소 복사','Copy install URL')+'</button>')+(d.group==='memory'?'<a class="soft-key" href="sloth-guide.html">'+T(l,'4종 연동 가이드','Four-extension guide')+'</a>':'')+'</div></div>';
 return head+guideTabs(d.slug,l,updates)+(d.decorative?decorativeGallery(d,l):d.group==='theme'?themeGallery(l):'')+'<article class="doc'+(!updates&&(suiteSlugs.has(d.slug)||originalSlugs.includes(d.slug))?' suite-reading':updates?' guide-updates-doc':'')+'">'+r.body+'</article><div class="doc-end"><a href="index.html">'+studioActionIcon('back')+' '+T(l,'전체 목록','All guides')+'</a><a href="#main">'+studioActionIcon('up')+' '+T(l,'맨 위로','Back to top')+'</a></div>';
}
fs.mkdirSync(path.join(site,'assets'),{recursive:true});
for(const l of ['ko','en']){
 const folder=path.join(site,l);fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),shell({l,main:home(l),home:true}));
 const search=[];
 for(const [old,target] of [['nacre-light-theme','nacre-theme.html?mode=light'],['vitrail-dark-theme','vitrail-theme.html?mode=dark']]){
  fs.writeFileSync(path.join(folder,old+'.html'),'<!doctype html><html lang="'+l+'"><meta charset="utf-8"><script>location.replace("'+target+'"+location.hash)</script><meta http-equiv="refresh" content="0;url='+target+'"><a href="'+target+'">'+T(l,'테마 보기','View theme')+'</a></html>');
 }
 for(const d of docs){const r=render(d,l);if(d.group==='theme')r.toc.unshift({id:'palette-gallery',name:d.decorative?T(l,'테마 미리보기','Theme preview'):T(l,'색상 선택','Choose a palette'),level:'h2'});fs.writeFileSync(path.join(folder,url(d.slug,l)),shell({l,d,main:article(d,l,r),toc:r.toc}));search.push({slug:d.slug,title:title(d,l),description:desc(d,l),icon:d.icon,headings:r.toc,text:r.searchText});pages.push({slug:d.slug,lang:l,htmlChars:r.body.length,toc:r.toc.length});if(hasGuideUpdates(d.slug)){const update=guideUpdates(d,l,known);fs.writeFileSync(path.join(folder,url(d.slug+'-updates',l)),shell({l,d,main:article(d,l,update,true),toc:update.toc,updates:true}));}}
 fs.writeFileSync(path.join(folder,url(characterSeries.slug,l)),shell({l,d:characterSeries,main:characterIndex(l),wide:true}));
 search.push(characterSearch(characterSeries,l));
 const activeCharacterPages=new Set(characterEntries.map(d=>url(d.slug,l)));
 for(const file of fs.readdirSync(folder)){if(/^character-[a-z0-9-]+\.html$/.test(file)&&!activeCharacterPages.has(file))fs.unlinkSync(path.join(folder,file));}
 for(const d of characterEntries){fs.writeFileSync(path.join(folder,url(d.slug,l)),shell({l,d,main:characterPage(d,l),wide:true}));search.push(characterSearch(d,l));}
 fs.writeFileSync(path.join(folder,'search.json'),JSON.stringify(search));
}
fs.writeFileSync(path.join(site,'index.html'),'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Anon’s Share Channel</title><link rel="icon" href="assets/ambasa-icon-v2.svg" type="image/svg+xml"><script>let l;try{l=localStorage.getItem("ambasa-lang")}catch(e){};if(!l)l=navigator.language.toLowerCase().startsWith("ko")?"ko":"en";location.replace("./"+(l==="ko"?"ko":"en")+"/index.html"+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0; url=ko/index.html"></noscript></head><body><a href="ko/index.html">한국어</a> / <a href="en/index.html">English</a></body></html>');
fs.writeFileSync(path.join(site,'.nojekyll'),'');
fs.writeFileSync(path.join(root,'image-map.json'),JSON.stringify([...images.entries()],null,2));
fs.writeFileSync(path.join(root,'build-report.json'),JSON.stringify({pages,refs,images:images.size,issues},null,2));
console.log('Built '+pages.length+' guides + 2 home pages. '+images.size+' GitHub image paths, '+refs.length+' image references.');

