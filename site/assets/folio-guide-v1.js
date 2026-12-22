(()=>{
'use strict';
const {t,e,B,I,S,T,A,C,row,range,chips,panel,note,actions,empty,search,svg}=window.AmbasaPreview;
const cast=[
 ['Remus Lupin','리무스 루핀',['Hogwarts','Marauders','Slow Burn'],'늑대인간 AU','Werewolf AU',['기숙사 벽난로','도서관의 약속','호그스미드 산책','보름달 다음 날','첫 만남','기차에서','새벽의 대화','초콜릿 한 조각']],
 ['Sirius Black','시리우스 블랙',['Hogwarts','Marauders','Adventure'],'','',['금지된 복도','한밤중의 탈출','블랙 가문']],
 ['James Potter','제임스 포터',['Hogwarts','Marauders','Adventure'],'','',['퀴디치 연습','늦은 저녁','비밀 작전']],
 ['Peter Parker','피터 파커',['Hogwarts','Marauders','Crossover'],'거미줄은 마법이 아님','Webs are not magic',['부엉이와 카메라','거미줄 실험','전학생']],
 ['Lily Evans','릴리 에반스',['Hogwarts','Slow Burn'],'','',['마법약 수업','온실의 편지']],
 ['Regulus Black','레귤러스 블랙',['Hogwarts','Drama'],'','',['천문탑','비밀 편지']],
 ['Marlene McKinnon','말린 맥키넌',['Hogwarts','Adventure'],'','',['정원','새벽 순찰']],
 ['Mary Macdonald','메리 맥도널드',['Hogwarts','Friendship'],'','',['기숙사 대화','호그스미드']],
 ['Remus Lupin · Modern AU','리무스 루핀 (현대 AU)',['Modern AU','Slow Burn'],'서점 AU','Bookshop AU',['비 오는 저녁','헌책방']],
 ['Sirius Black · Modern AU','시리우스 블랙 (현대 AU)',['Modern AU','Drama'],'','',['레코드 숍','주말 여행']]
];
const sampleBodies={ '0:1':'A sealed letter lay beside the fireplace.', '0:2':'The library was quiet when the letter arrived.', '4:2':'She opened a letter in the greenhouse.', '5:2':'He tucked the letter into the book.', '1:1':'A letter was hidden in the corridor.', '2:1':'He found a letter beside his broom.', '3:1':'An owl delivered the letter.' };
const engChats=[['Common room fireplace','Library promise','Hogsmeade walk','After the full moon','First meeting','On the train','Late-night talk','A piece of chocolate'],['Forbidden corridor','Midnight escape','The Black family'],['Quidditch practice','Late dinner','Secret plan'],['Owl and camera','Web experiment','Transfer student'],['Potions class','Greenhouse letter'],['Astronomy tower','Secret letter'],['Garden','Night patrol'],['Common room talk','Hogsmeade'],['Rainy evening','Secondhand bookshop'],['Record shop','Weekend trip']];
const palettes=[['#c8b5a1','#6a735d','#e9c7a7','#755b47'],['#a8b8cc','#393b57','#edc6b2','#252534'],['#d5c39c','#834e42','#dcb28a','#322b28'],['#c0d5e7','#344e8a','#edcfb4','#674c36'],['#d4c0cb','#784f64','#f0c7af','#a34c36'],['#9eb8b2','#355b55','#e8c6b8','#292b35'],['#d7c2a3','#a16e3c','#ead2b5','#bf9863'],['#d0c1e0','#676c9a','#ad775c','#47313a']];
function portrait(i,quality='high'){
 const [bg,coat,skin,hair]=palettes[i%8],long=[1,4,6,7].includes(i%8),glasses=i%8===2||i%8===3;
 return '<svg viewBox="0 0 120 150" aria-hidden="true" preserveAspectRatio="xMidYMid slice" class="'+(quality==='low'?'fg-low':'')+'"><rect width="120" height="150" fill="'+bg+'"/><circle cx="90" cy="35" r="38" fill="#fff" opacity=".18"/><path d="M4 150V134Q18 99 60 96Q102 99 116 134V150" fill="'+coat+'"/>'+(long?'<path d="M23 54Q15 10 60 10Q107 10 97 58L104 110 78 107 40 108 16 112Z" fill="'+hair+'"/>':'')+'<path d="M46 81h28l5 20q-19 19-38 0z" fill="'+skin+'"/><path d="M30 50Q30 20 60 19Q91 20 90 55L85 83Q74 100 60 100Q40 96 34 80Z" fill="'+skin+'"/><path d="'+(i%8===2?'M30 59 20 38 33 34 29 20 47 24 53 9 66 20 83 12 85 25 101 29 90 61 82 43 72 37 60 43 48 33 39 48Z':long?'M30 65Q12 36 33 17Q48 1 73 12Q99 14 98 55L88 83 82 40Q65 39 56 26Q47 48 30 65Z':'M30 63Q15 30 43 15Q70 3 89 24Q105 44 89 65L82 46Q68 48 56 29Q45 49 30 63Z')+'" fill="'+hair+'"/><path d="M43 63h7m20 0h7" stroke="#4f3f3a" stroke-width="2" stroke-linecap="round"/>'+(glasses?'<g fill="none" stroke="#473e38" stroke-width="1.8"><circle cx="47" cy="64" r="10"/><circle cx="73" cy="64" r="10"/><path d="M57 64h6"/></g>':'')+'<path d="M55 81q5 3 10 0" fill="none" stroke="#9e7666" stroke-width="1.5"/>'+(i%8===0?'<path d="m77 47-8 17m-30 12 9 8" stroke="#b58e77" fill="none" stroke-width="1.2"/>':'')+'<path d="m41 100 19 18 19-18" fill="none" stroke="#fff" opacity=".7" stroke-width="2"/><path d="m57 113 3 5 3-5 5 22-8 8-8-8z" fill="'+(i%8===5?'#8aa99b':'#923f36')+'"/></svg>'
}
const glyph=(n)=>{const paths={book:'<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14"/>',down:'<path d="m5 9 7 7 7-7"/>',
 translate:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m5 15 3-8 3 8M6 12h4m4-3h5m-3-2v2m-2 3q2 4 5 5m-5 0q4-3 5-8"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5M4 12a8 8 0 0 1 14-5l2 5M20 12a8 8 0 0 1-14 5l-2-5"/>',
 check:'<path d="m5 12 4 4L19 6"/>',minus:'<path d="M5 12h14"/>',
 expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
 crown:'<path d="m3 6 5 4 4-6 4 6 5-4-3 13H6z"/>',
 users:'<circle cx="9" cy="7" r="3"/><path d="M2 20v-3c0-3 3-5 7-5s7 2 7 5v3zM16 5a3 3 0 0 1 0 6m2 2c3 1 4 3 4 7"/>',
 link:'<path d="m10 8 3-3a5 5 0 0 1 7 7l-3 3M14 16l-3 3a5 5 0 0 1-7-7l3-3m1 7 8-8"/>',
 chat:'<path d="M3 4h18v13H9l-6 4z"/>',
 power:'<path d="M12 2v9m5-6a8 8 0 1 1-10 0"/>',
 cog:'<path d="m9 3-1 3-3 1-2 4 2 2 1 4 3 1 1 3h4l1-3 3-1 1-4 2-2-2-4-3-1-1-3z"/><circle cx="12" cy="12" r="3"/>',
 tag:'<path d="M3 4h9l9 9-8 8-9-9V4z"/><circle cx="8" cy="8" r="1"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',desktop:'<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M12 17v4m-5 0h10"/>',mobile:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',play:'<path d="m8 4 12 8-12 8z" fill="currentColor"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9h.01"/>',bug:'<rect x="7" y="7" width="10" height="13" rx="5"/><path d="M12 7V4M4 9l3 2m10 0 3-2M4 14h3m10 0h3M4 19l3-2m10 0 3 2"/>'};return paths[n]?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>':svg(n)};
const nativeBtn=(a,cls,body,label='',extra='')=>'<button type="button" class="'+cls+'" data-cp="'+e(a)+'"'+(label?' aria-label="'+e(label)+'" title="'+e(label)+'"':'')+(extra?' '+extra:'')+'>'+body+'</button>';
const chevron='<span class="folio-chevron" aria-hidden="true"></span>';
const nativeSearch=(n,v,ph,cls,leading='')=>'<div class="'+cls+'-wrap">'+(leading||'<span class="'+cls+'-icon">'+glyph('search')+'</span>')+'<input type="search" class="'+cls+'" data-cpf="'+n+'" value="'+e(v)+'" placeholder="'+e(ph)+'" aria-label="'+e(ph)+'" autocomplete="off"></div>';
const menu=(items,cls='folio-menu-compact',role='menuitem')=>'<div class="folio-menu '+cls+'" role="menu">'+items.map(([a,label,selected])=>nativeBtn(a,'folio-menu-item'+(selected?' is-selected':''),e(label),'','role="'+role+'"'+(role==='menuitem'?'':' aria-checked="'+Boolean(selected)+'"'))).join('')+'</div>';
const defaultConfig=dev=>({cols:3,rows:2,style:'default',ratio:'portrait',font:100,corners:'round',view:'grid',memo:true,tags:true,resume:true,recent:false,chats:5,quality:'high'});
const sortOptions=[['recent',t('최근 대화순','Recent')],['az',t('이름 오름차순','Name A–Z')],['za',t('이름 내림차순','Name Z–A')],['size',t('대화량 많은 순','Chat size')],['random',t('랜덤','Random')]];
const DEFAULT_PEOPLE_STYLE = '';

const chatSort=[['asc',t('오름차순','A–Z')],['desc',t('내림차순','Z–A')]];
const chess=mode=>'<svg class="fg-chess" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">'+(mode==='persona'?'<path d="M5 2h3v4h2V2h4v4h2V2h3v8l-3 2v6l3 3v2H5v-2l3-3v-6l-3-2z"/>':'<path d="M9 2h4l2 3c5 2 6 6 5 11l-3 3h3v3H4v-3h3l1-4 5-4-3-1-4 2-3-3 4-5 2-1z"/><circle cx="10" cy="6" r=".8" fill="var(--SmartThemeBlurTintColor)"/>')+'</svg>';
const defaultTranslation=()=>({show:true,auto:false,forward:true,sync:false,source:'en',target:'ko',provider:'google',profile:'',tokens:8192,prompt:DEFAULT_PEOPLE_STYLE});
const languages=[['en','English'],['ko','한국어'],['ja','日本語'],['zh-CN','简体中文'],['zh-TW','繁體中文'],['es','Español'],['fr','Français'],['de','Deutsch'],['pt','Português'],['ru','Русский'],['id','Bahasa Indonesia'],['vi','Tiếng Việt'],['th','ไทย']];

function folio(root){
 const preset=root.dataset.folioPreview;
 const createChars=()=>cast.map(([en,ko,tags,mk,me,chats],i)=>({id:i,name:t(ko,en),en,tags,memo:t(mk,me),pin:i===0,size:[3200,4500,2100,1600,1100,2700,650,500,900,1300][i],chats:(document.documentElement.lang==='ko'?chats:engChats[i]).map((title,n)=>({id:n+1,title,pin:false,last:n===0})),last:cast.length-i}));
 const newSheet=(name,i,persona=false)=>({description:persona?'# Identity\nName: '+name+'\nA thoughtful student who enjoys books and quiet conversations.':'# Identity\nName: '+name+'\nA loyal friend with a dry sense of humor.\nEnjoys reading and quiet evenings.',first_mes:'The room was quiet. {{char}} looked up from the book and smiled.\n"Have a seat, {{user}}."',translated:{description:'# 신원\n이름: '+name+'\n'+(persona?'책과 조용한 대화를 좋아하는 사려 깊은 학생.':'충성심이 강하고 건조한 유머를 즐기는 친구.\n독서와 조용한 저녁을 좋아한다.'),first_mes:'방 안은 조용했다. {{char}}는 책에서 눈을 들어 미소 지었다.\n"앉아요, {{user}}."'},cache:{},pending:{},advanced:{},alternate:['"A good evening for a walk."'],world:'',extra:persona?[]:['Library','Hogsmeade','Marauders'],position:'0',depth:2,role:'0',links:persona?[0]:[],images:[i+4,i+6],representative:null,random:false});
 let chars=createChars().map(x=>({...x,sheet:newSheet(x.en,x.id)})),personas=[
  ['Winter','겨울',['Modern AU']],['Lyra','라이라',['Hogwarts']],['Catherine','캐서린',['Hogwarts','Slow Burn']]
 ].map(([en,ko,tags],i)=>({id:100+i,name:t(ko,en),en,tags,memo:'',pin:false,chats:[],last:0,size:0,sheet:newSheet(en,100+i,true)}));
 let configs={pc:defaultConfig('pc'),mobile:defaultConfig('mobile')};
 const freshStyles=()=>({pc:{default:{cols:3},minimal:{cols:3},portrait:{cols:3}},mobile:{default:{cols:3},minimal:{cols:3},portrait:{cols:3}}});
 let stylePrefs=freshStyles();
 const keys=['cols','memo','tags','resume','recent'];
 const initialDevice=matchMedia('(max-width:760px)').matches?'mobile':'pc';
 const s={query:'',globalSearch:false,globalQuery:'',globalSubmitted:'',globalMatches:[],globalPage:0,tags:[],sort:'recent',device:initialDevice,settings:false,settingOpen:initialDevice,commonOpen:true,enabled:true,drawer:null,chatQuery:'',chatSort:'asc',chatPage:0,editMemo:null,memoDraft:'',chatMenu:null,charMenu:null,rename:null,renameDraft:'',delete:null,notice:'',page:0,screen:'home',currentChat:null,info:false,cleanup:false,debug:false,filterMenu:'',chatSortMenu:false,enabledInfo:false};
 const cfg=()=>configs[s.device],character=()=>chars.find(c=>c.id===s.drawer);
 const allPeople=()=>[...chars,...personas];
 const shelfPeople=()=>s.mode==='persona'?personas:chars;
 const allTags=()=>[...new Set(shelfPeople().flatMap(c=>c.tags))];
 const currentSortOptions=()=>s.mode==='persona'?sortOptions.filter(([id])=>['az','za','random'].includes(id)):sortOptions;
 const modeState={char:{query:'',tags:[],sort:'recent',page:0},persona:{query:'',tags:[],sort:'az',page:0}};
 Object.assign(s,{mode:'char',sheetId:null,sheetTranslated:false,sheetMenu:false,sheetSub:'',nameEdit:false,tagEdit:false,tagDraft:'',activePersona:100,defaultPersona:100,translation:defaultTranslation(),translationOpen:false,bulkKind:null,bulkIds:[],bulkResult:'',translationHelp:false,promptHelp:false,linkQuery:'',linkPick:'',confirmPerson:false});
 const manager=()=>allPeople().find(x=>x.id===s.sheetId);
 const personIsPersona=x=>x.id>=100;
 const avatar=x=>x.sheet.representative??x.sheet.originalPortrait??x.id;
 function openManager(id){const x=allPeople().find(p=>p.id===id);if(!x)return;s.sheetId=id;if(s.translation.show&&s.translation.auto&&!x.sheet.cache.description)fillTranslation(x,'description');s.sheetTranslated=s.translation.show&&Boolean(x.sheet.cache.description);s.sheetMenu=false;s.sheetSub='';s.tagEdit=false;s.nameEdit=false;s.charMenu=null;s.drawer=null;s.filterMenu='';s.linkQuery='';s.linkPick='';s.confirmPerson=false;}
 function clearGlobalResults(){s.globalSubmitted='';s.globalMatches=[];s.globalPage=0;}
 function resetGlobalSearch(){s.globalSearch=false;s.globalQuery='';clearGlobalResults();}
 function changeMode(){resetGlobalSearch();modeState[s.mode]={query:s.query,tags:[...s.tags],sort:s.sort,page:s.page};s.mode=s.mode==='char'?'persona':'char';Object.assign(s,modeState[s.mode]);s.drawer=null;s.sheetId=null;s.charMenu=null;s.filterMenu='';s.editMemo=null;}

 const demoRows=()=>{configs.pc.rows=1;configs.mobile.rows=1};
 if(['home','filter','sort','memo','pin','appearance','font','settings','debug','drawer','chat-actions'].includes(preset))demoRows();
 if(preset==='home')configs[s.device].view='grid';
 if(preset==='filter'){s.tags=['Hogwarts'];s.filterMenu='tags'}
 if(preset==='sort'){s.sort='az';s.filterMenu='sort'}
 if(['drawer','chat-actions','font'].includes(preset)){s.drawer=0;s.chatPage=0}
 if(preset==='chat-actions')s.chatMenu=1;
 if(preset==='memo'){s.editMemo=0;s.memoDraft=chars[0].memo}
 if(preset==='pin')s.charMenu=1;
 if(preset==='character-manage'){demoRows();s.charMenu=0;}
 if(preset==='persona-manage'){demoRows();s.mode='persona';s.sort='az';}
 if(['settings','appearance','font','debug'].includes(preset))s.settings=true;
 if(preset==='settings'||preset==='debug')s.settingOpen=null;
 function setStyle(v){const c=cfg();if(c.style===v)return;stylePrefs[s.device][c.style]=Object.fromEntries(keys.map(k=>[k,c[k]]));const saved=stylePrefs[s.device][v];c.style=v;for(const k of keys)c[k]=saved[k]??(k==='recent'?false:true);s.page=0}
 function found(){return shelfPeople().filter(c=>(c.name+' '+c.en).toLowerCase().includes(s.query.toLowerCase())&&s.tags.every(tag=>c.tags.includes(tag))).sort((a,b)=>Number(b.pin)-Number(a.pin)||(s.sort==='az'?a.name.localeCompare(b.name):s.sort==='za'?b.name.localeCompare(a.name):s.sort==='size'?b.size-a.size:s.sort==='random'?(a.shuffle??a.id)-(b.shuffle??b.id):b.last-a.last))}
 function setNotice(v){s.notice=v}
 function openDrawer(id){s.drawer=id;s.chatPage=0;s.chatQuery='';s.chatMenu=null;s.rename=null;s.delete=null;s.screen='home';s.filterMenu='';s.chatSortMenu=false;s.charMenu=null}
 function openChat(c,ch){if(!ch){openDrawer(c.id);return}resetGlobalSearch();c.chats.forEach(x=>x.last=x.id===ch.id);c.last=Date.now();s.currentChat={character:c.id,chat:ch.id};s.drawer=null;s.screen='chat';s.notice=''}
 function chatsFor(c){return c.chats.filter(x=>x.title.toLowerCase().includes(s.chatQuery.toLowerCase())).sort((a,b)=>Number(b.pin)-Number(a.pin)||(s.chatSort==='asc'?a.title.localeCompare(b.title):b.title.localeCompare(a.title)))}
 const pages=(prev,next,current,total)=>'<nav class="folio-pager '+(prev==='chat-prev'?'folio-chat-pager':'folio-character-pager')+'"'+(total<=1?' hidden':'')+'>'+nativeBtn(prev,'folio-page-button','‹',t('이전 페이지','Previous page'),current<=0?'disabled':'')+'<span class="folio-page-status">'+(current+1)+' / '+total+'</span>'+nativeBtn(next,'folio-page-button','›',t('다음 페이지','Next page'),current+1>=total?'disabled':'')+'</nav>';
 const infoText=t('Folio의 기기별 설정, 정렬, 고정, 메모, 번역 설정과 전용 페르소나 태그를 정리합니다. 캐릭터, 채팅, 태그(실리태번 원본), 초상화와 별도 번역 파일은 그대로 남습니다.','Clears Folio preferences, sorting, pins, notes, translation preferences and persona tags. Characters, chats, native tags, portraits and separate translation files remain.');
 function globalResults(){
  if(!s.globalSubmitted)return '<section class="folio-global-chat-results"><div class="folio-state is-empty folio-global-chat-prompt">'+t('전체 채팅의 원문에서 단어 또는 문장을 찾습니다.','Find words or phrases in the original text of all chats.')+'<span class="folio-global-chat-prompt-detail">'+t('번역문은 검색 대상에 포함되지 않습니다.','Translations are not included in search.')+'</span></div></section>';
  const results=s.globalMatches,total=Math.max(1,Math.ceil(results.length/5));
  s.globalPage=Math.min(s.globalPage,total-1);
  const visible=results.slice(s.globalPage*5,(s.globalPage+1)*5);
  return '<section class="folio-global-chat-results" aria-live="polite">'+(results.length?'<p class="folio-global-chat-limit">'+t('최대 50개 결과','Up to 50 results')+'</p><div class="folio-global-chat-list">'+visible.map(({c,ch,body})=>nativeBtn('global-open:'+c.id+':'+ch.id,'folio-global-chat-row','<span class="folio-global-chat-owner"><span class="fg-search-fa" aria-hidden="true">&#xf007;</span> '+e(c.name)+'</span><strong class="folio-global-chat-title">'+e(ch.title)+'</strong>'+(body?'<span class="folio-global-chat-excerpt">'+e(body)+'</span>':''))).join('')+'</div>'+pages('global-prev','global-next',s.globalPage,total):'<p class="folio-state is-empty">'+t('일치하는 채팅이 없습니다.','No matching chats.')+'</p>')+'</section>';
 }
 function submitGlobalSearch(){
  if(!s.globalSearch||!s.globalQuery.trim())return;
  s.globalSubmitted=s.globalQuery.trim();s.globalPage=0;
  const terms=s.globalSubmitted.toLowerCase().split(/\s+/);
  s.globalMatches=chars.flatMap(c=>c.chats.map(ch=>({c,ch,body:sampleBodies[c.id+':'+ch.id]||''}))).filter(({ch,body})=>terms.every(term=>(ch.title+' '+body).toLowerCase().includes(term))).slice(0,50);
  renderShelf();
 }
 function shelf(){
  if(s.globalSearch&&s.mode==='char')return globalResults();
  const c=cfg(),all=found(),size=c.cols*c.rows,total=Math.max(1,Math.ceil(all.length/size));s.page=Math.min(s.page,total-1);
  const cs=all.slice(s.page*size,(s.page+1)*size);
  const card=x=>{const displayTags=[...(personIsPersona(x)&&s.activePersona===x.id?[t('사용 중','In use')]:[]),...(personIsPersona(x)&&s.defaultPersona===x.id?[t('기본 페르소나','Default persona')]:[]),...x.tags];return '<article class="folio-card" data-pinned="'+x.pin+'">'+
   nativeBtn('open:'+x.id,'folio-card-open','<span class="folio-portrait-wrap">'+portrait(avatar(x),c.quality).replace(/class="(fg-low)?"/,'class="folio-portrait is-loaded $1"')+'<span class="folio-portrait-name">'+e(x.name)+'</span></span>',x.name)+
   '<div class="folio-card-body"><div class="folio-card-meta"><div class="folio-name-line">'+nativeBtn('open:'+x.id,'folio-character-name',e(x.name),x.name)+(x.pin?'<span class="folio-pin-badge fg-pin-indicator" title="'+t('고정됨','Pinned')+'">'+glyph('pin')+'</span>':'')+(s.mode==='char'&&c.resume&&x.chats.some(y=>y.last)?nativeBtn('resume:'+x.id,'folio-resume','<span class="folio-resume-icon">'+glyph('arrow')+'</span>',t('이어하기','Continue')):'')+'</div>'+
   (displayTags.length&&(c.tags||personIsPersona(x))?'<ul class="folio-card-tags" title="'+e(displayTags.join(', '))+'">'+displayTags.slice(0,2).map(tag=>'<li class="folio-card-tag" title="'+e(tag)+'">'+e(tag)+'</li>').join('')+(displayTags.length>2?'<li class="folio-card-tag folio-card-tag-overflow" title="'+e(displayTags.slice(2).join(', '))+'">+'+(displayTags.length-2)+'</li>':'')+'</ul>':'')+
   '</div>'+(c.memo?nativeBtn('memo:'+x.id,'folio-memo-edit','<span class="folio-memo'+(x.memo?'':' folio-memo-placeholder')+'">'+e(x.memo||'…')+'</span>',t('메모 수정','Edit note')):'')+'</div>'+
   (s.charMenu===x.id?'<div class="fg-char-menu">'+menu([['pin:'+x.id,x.pin?t('고정 해제','Unpin'):t('고정','Pin'),x.pin],['manage:'+x.id,personIsPersona(x)?t('페르소나 관리','Persona management'):t('캐릭터 관리','Character management')],...(personIsPersona(x)?[['apply-persona:'+x.id,t('이 페르소나 사용','Use this persona')]]:[])])+'</div>':'')+'</article>';};
  return '<div class="folio-grid" role="list">'+(cs.length?cs.map(card).join(''):'<p class="folio-state is-empty">'+(s.mode==='persona'?t('페르소나가 없습니다.','No personas found.'):t('캐릭터가 없습니다.','No characters found.'))+'</p>')+'</div>'+pages('prev','next',s.page,total)
 }
 function drawer(){
  const c=character();if(!c)return '';const cs=chatsFor(c),size=cfg().chats,total=Math.max(1,Math.ceil(cs.length/size));s.chatPage=Math.min(s.chatPage,total-1);
  const item=x=>'<div class="folio-chat-item '+(x.last?'is-last':'')+'" data-chat-id="'+x.id+'">'+
   nativeBtn('chat:'+x.id,'folio-chat-row'+(x.pin?' is-pinned':''),(x.pin?'<span class="folio-chat-pinned-icon">'+glyph('pin')+'</span>':'')+'<span class="folio-chat-title">'+e(x.title)+'</span>'+(x.last?'<span class="folio-chat-last" title="'+t('마지막 채팅','Last chat')+'">'+glyph('clock')+'</span>':''),x.title)+
   nativeBtn('rename:'+x.id,'folio-chat-action folio-chat-rename',glyph('edit'),t('이름 변경','Rename'))+
   nativeBtn('delete:'+x.id,'folio-chat-action folio-chat-delete',glyph('trash'),t('삭제','Delete'))+
   nativeBtn('chat-menu:'+x.id,'folio-chat-action folio-chat-more',glyph('more'),t('채팅 작업','Chat actions'))+
   (s.chatMenu===x.id?'<div class="fg-chat-menu">'+menu([['chat-pin:'+x.id,x.pin?t('고정 해제','Unpin'):t('고정','Pin')],['rename:'+x.id,t('이름 변경','Rename')],['delete:'+x.id,t('삭제','Delete')]])+'</div>':'')+'</div>';
  const ren=c.chats.find(x=>x.id===s.rename),del=c.chats.find(x=>x.id===s.delete);
  const dialog=ren||del?'<div class="fg-dialog-layer"><section class="fg-native-dialog"><strong>'+e(ren?t('채팅 이름 변경','Rename chat'):t('채팅을 삭제할까요?','Delete this chat?'))+'</strong>'+(ren?'<input class="folio-memo-input" data-cpf="renameDraft" value="'+e(s.renameDraft)+'" aria-label="'+t('새 채팅 제목','New chat title')+'">':'<p>'+e(del.title)+'</p>')+'<div class="folio-memo-actions">'+nativeBtn(ren?'rename-cancel':'delete-cancel','folio-button',t('취소','Cancel'))+nativeBtn((ren?'rename-save:':'delete-confirm:')+(ren||del).id,'folio-button primary',ren?t('저장','Save'):t('삭제','Delete'))+'</div></section></div>':'';
  return '<div class="fg-drawer-host"><div class="folio-drawer fg-native-drawer" style="font-size:'+cfg().font+'%"><header class="folio-drawer-header folio-drawer-header-with-search"><div class="folio-drawer-character"><span class="folio-drawer-avatar">'+portrait(c.id,cfg().quality)+'</span><strong class="folio-drawer-title">'+e(c.name)+'</strong></div>'+nativeSearch('chatQuery',s.chatQuery,t('채팅방 이름 검색','Search chat titles'),'folio-chat-search')+'<div class="fg-drawer-sort-anchor">'+nativeBtn('chat-sort-menu','folio-drawer-sort-control',glyph('sort'),t('정렬','Sort'))+(s.chatSortMenu?menu(chatSort.map(([id,name])=>['chat-sort:'+id,name,s.chatSort===id]),'folio-menu-filter','menuitemradio'):'')+'</div>'+nativeBtn('close-drawer','folio-close',glyph('close'),t('닫기','Close'))+'</header><div class="folio-drawer-body"><div class="folio-chat-content"><div class="folio-chat-list">'+(cs.length?cs.slice(s.chatPage*size,(s.chatPage+1)*size).map(item).join(''):'<div class="folio-state is-empty">'+t('채팅방이 없습니다.','No chats found.')+'</div>')+'</div></div><footer class="folio-chat-footer">'+pages('chat-prev','chat-next',s.chatPage,total)+nativeBtn('new-chat','folio-button primary folio-start-chat',glyph('plus')+e(t('새 대화 시작','Start new chat')))+'</footer></div></div>'+dialog+'</div>'
 }
 const nativeSettingSelect=(n,options,value)=>S(n,options,value).replace('<select ','<select class="text_pole" ');
 const settingRow=(name,control,cls='folio-setting-row')=>'<label class="'+cls+'"><span class="folio-setting-label">'+e(name)+'</span>'+control+'</label>';
 const settingCheck=(n,label,value)=>'<label class="checkbox_label"><input type="checkbox" data-cpf="'+n+'"'+(value?' checked':'')+'><span>'+e(label)+'</span></label>';
 function deviceFields(){
  const c=cfg(),min=s.device==='pc'?2:1,max=s.device==='pc'?7:5;
  const font='<div class="folio-setting-row folio-range-setting"><div class="folio-range-title"><span class="folio-setting-label">'+t('글씨 크기','Font size')+'</span><output data-cp-out="font" class="folio-setting-value">'+c.font+'%</output></div><input type="range" class="neo-range-slider folio-setting-slider" data-cpf="font" min="60" max="150" step="10" value="'+c.font+'" aria-label="'+t('글씨 크기','Font size')+'"></div>';
  const style='<div class="folio-column-options">'+settingRow(t('카드 스타일','Card style'),nativeSettingSelect('style',[['default',t('기본','Basic')],['minimal',t('미니멀','Minimal')],['portrait',t('초상화','Portrait')]],c.style),'folio-column-option')+settingRow(t('가로','Columns'),nativeSettingSelect('cols',Array.from({length:max-min+1},(_,i)=>[i+min,(i+min)+t('개','')]),c.cols),'folio-column-option')+'</div>';
  const quality='<div class="folio-quality-options">'+settingRow(t('초상화 화질','Portrait quality'),nativeSettingSelect('quality',[['low',t('저화질 썸네일','Low quality thumbnail')],['high',t('고화질 원본','High quality original')]],c.quality))+settingRow(t('초상화 비율','Portrait ratio'),nativeSettingSelect('ratio',[['portrait',t(c.style==='minimal'?'세로형 (4:5)':'세로형 (2:3)',c.style==='minimal'?'Portrait (4:5)':'Portrait (2:3)')],['square',t('정사각형 (1:1)','Square (1:1)')]],c.ratio))+'</div>';
  const rows=settingRow(t('세로 줄 수','Rows'),nativeSettingSelect('rows',Array.from({length:8},(_,i)=>[i+1,(i+1)+t('줄','')]),c.rows));
  const corners=settingRow(t('모서리','Corners'),nativeSettingSelect('corners',[['square',t('각지게','Square')],['round',t('라운드','Rounded')]],c.corners));
  const chats=settingRow(t('페이지당 채팅 개수','Chats per page'),nativeSettingSelect('chats',[5,10,15,20].map(x=>[x,x+t('개','')]),c.chats));
  const toggles='<div class="folio-display-toggles">'+settingCheck('memo',t('메모 표시','Show notes'),c.memo)+settingCheck('tags',t('태그 표시','Show tags'),c.tags)+settingCheck('resume',t('이어하기 버튼 표시','Show Continue'),c.resume)+settingCheck('recent',t('최근 대화 캐릭터 표시','Show recent character'),c.recent)+'</div>';
  const fields=preset==='appearance'?style+quality+rows+toggles:preset==='font'?font+'<div class="folio-quality-options">'+corners+chats+'</div>':font+style+quality+'<div class="folio-quality-options">'+rows+corners+'</div>'+chats+toggles;
  return '<div class="folio-settings-callout-body">'+fields+'</div>';
 }
 const smallIcon=(action,iconName,label,extra='')=>nativeBtn(action,'fg-people-icon',glyph(iconName),label,extra);
 const fieldLabel=(key,options,value)=>settingRow(key,nativeSettingSelect(options[0],options[1],value),'folio-column-option');
 function bulkTranslationFields(){
  const people=s.bulkKind?allPeople().filter(x=>personIsPersona(x)===(s.bulkKind==='persona')):[];
  return '<div class="fg-setting-title"><strong>'+t('일괄 번역','Bulk translation')+'</strong></div><div class="folio-settings-actions">'+nativeBtn('bulk-open:char','menu_button',t('캐릭터','Characters'))+nativeBtn('bulk-open:persona','menu_button',t('페르소나','Personas'))+'</div>'+(s.bulkKind?'<div class="fg-translation-body"><div class="folio-settings-actions">'+nativeBtn('bulk-select-all','menu_button',t('전체 선택','Select all'))+nativeBtn('bulk-deselect','menu_button',t('선택 해제','Deselect all'))+'</div>'+people.map(x=>'<label class="checkbox_label"><input type="checkbox" data-cpf="bulk:'+x.id+'"'+(s.bulkIds.includes(x.id)?' checked':'')+'><span>'+e(x.name)+'</span></label>').join('')+'<div class="folio-settings-actions">'+nativeBtn('bulk-run:missing','menu_button',t('미번역 항목만 번역','Translate missing fields'),'',s.bulkIds.length?'':'disabled')+nativeBtn('bulk-run:all','menu_button',t('전체 재번역','Retranslate all'),'',s.bulkIds.length?'':'disabled')+nativeBtn('bulk-cancel','menu_button',t('취소','Cancel'))+'</div></div>':'')+(s.bulkResult?'<p class="folio-cleanup-help-text" role="status">'+e(s.bulkResult)+'</p>':'');
 }
 function translationFields(){
  const d=s.translation,help=(label,key,open,copy)=>'<div class="fg-setting-title"><strong>'+e(label)+'</strong>'+smallIcon(key,'info',label,'aria-expanded="'+open+'"')+'</div>'+(open?'<div class="folio-cleanup-help-text">'+e(copy).replaceAll('&lt;br&gt;','<br>')+'</div>':'');
  return '<details class="fg-translation-settings"'+(s.translationOpen?' open':'')+'><summary data-cp="translation-settings">'+glyph('translate')+'<strong>'+t('번역 설정','Translation settings')+'</strong><span class="folio-settings-chevron"></span></summary>'+(s.translationOpen?'<div class="fg-translation-body">'+help(t('자동 번역 및 원문 반영','Automatic translation and reflection'),'translation-help',s.translationHelp,t('저장된 번역문을 먼저 표시할 수 있습니다.<br>자동 번역을 꺼도 번역 버튼을 사용할 수 있습니다.<br>원문 변경 시 재번역을 켜면 바뀐 부분만 다시 번역합니다.<br>번역 수정 시 원문 자동 반영을 끄면 체크 표시로 직접 반영할 수 있습니다.','Show saved translations first.<br>Manual translation is available even when automatic translation is off.<br>Retranslate only the changed parts when editing the original.<br>When automatic updates are off, use the check mark to apply edits.'))+
   settingCheck('tr-show',t('번역문 기본 표시','Show translation by default'),d.show)+settingCheck('tr-auto',t('관리창 열 때 자동 번역','Translate missing text on open'),d.auto)+settingCheck('tr-forward',t('원문 변경 시 재번역','Retranslate when original changes'),d.forward)+settingCheck('tr-sync',t('번역 수정 시 원문 자동 반영','Apply translation edits to original automatically'),d.sync)+
   '<div class="folio-column-options">'+fieldLabel(t('원문 언어','Source language'),['tr-source',languages],d.source)+fieldLabel(t('번역 언어','Translation language'),['tr-target',languages],d.target)+'</div><div class="folio-column-options">'+fieldLabel(t('번역 방식','Translation provider'),['tr-provider',[['google',t('구글 번역','Google Translate')],['profile',t('AI 연결 프로필','AI connection profile')]]],d.provider)+(d.provider==='profile'?fieldLabel(t('AI 연결 프로필','AI connection profile'),['tr-profile',[['',t('연결 프로필 선택','Choose connection profile')],['translation','Translation model']]],d.profile):'')+'</div>'+
   (d.provider==='profile'?'<label class="fg-token-row"><span>'+t('AI 출력 토큰','AI output tokens')+'</span><input type="number" min="512" max="32000" step="512" data-cpf="tr-tokens" value="'+d.tokens+'"></label><div class="fg-setting-title"><strong>'+t('AI 번역 추가 지시 (선택)','Additional AI translation instructions (optional)')+'</strong>'+smallIcon('prompt-help','info',t('번역 프롬프트 안내','About translation prompt'))+smallIcon('prompt-reset','refresh',t('추가 지시 초기화','Clear additional instructions'))+'</div>'+(s.promptHelp?'<p class="folio-cleanup-help-text">'+t('문체와 용어에 대한 지침입니다. 형식 보호 규칙은 항상 적용됩니다.','Style and terminology instructions. Structure protection always applies.')+'</p>':'')+'<textarea data-cpf="tr-prompt" placeholder="'+t('문체, 고유명사 표기, 용어 통일 규칙 등','Style, name spelling, terminology…')+'" rows="4" aria-label="'+t('AI 번역 추가 지시 (선택)','Additional AI translation instructions (optional)')+'">'+e(d.prompt)+'</textarea>':'')+bulkTranslationFields()+'</div>':'')+'</details>';
 }
 function sheetField(x,key,label,rows,main=false){
  const sh=x.sheet,translated=s.sheetTranslated,has=Object.hasOwn(sh.cache,key);
  const value=translated&&has?sh.cache[key]:key.startsWith('alt-')?sh.alternate[Number(key.slice(4))]??'':sh[key]??sh.advanced[key]??'';
  return '<div class="fg-people-field"><div class="fg-field-head"><strong>'+glyph(key==='first_mes'?'chat':'list')+e(label)+'<small>'+(key==='description'?(personIsPersona(x)?'21':'32'):key==='first_mes'?'26':key.startsWith('alt-')?'8':'0')+'t</small></strong>'+(main?nativeBtn('sheet-translate','fg-people-action',glyph('translate')+e(translated?t('원문','Original'):t('번역','Translation'))):'')+(translated?smallIcon('sheet-retranslate:'+key,'refresh',has?t('재번역','Retranslate'):t('번역하기','Translate')):'')+(translated&&has?smallIcon('sheet-apply:'+key,'check',t('원문에 반영','Apply to original'),sh.pending[key]?'':'hidden style="display:none"'):'')+smallIcon('sheet-expand:'+key,'expand',t('크게 편집','Expand editor'))+'</div><textarea data-cpf="sheet-'+key+'" rows="'+rows+'"'+(translated&&!has?' readonly':'')+' aria-label="'+e(label)+'">'+e(value)+'</textarea></div>';
 }
 function fillTranslation(x,key){
  const sh=x.sheet;
  delete sh.pending[key];
  if(key.startsWith('alt-'))sh.cache[key]=t('"산책하기 좋은 저녁이군요."','"A good evening for a walk."');
  else sh.cache[key]=sh.translated[key]??sh[key]??sh.advanced[key]??'';
 }
 function peoplePanel(x){
  const sh=x.sheet,persona=personIsPersona(x),title=persona?t('페르소나 관리','Persona management'):t('캐릭터 관리','Character management');
  const menuItems=[['name-edit',t('이름 변경','Rename')],['portrait-change',t('사진 변경','Change portrait')],...(!persona?[['sheet-sub:advanced',t('고급 정의','Advanced definition')]]:[]),['sheet-sub:lore',t('로어북 연결','Lorebook connection')],...(!persona?[['sheet-sub:links',t('연결된 페르소나','Connected personas')],['sheet-sub:export',t('내보내기','Export')]]:[]),['person-copy',t('복사','Duplicate')],...(!persona?[['person-convert',t('페르소나로 변환','Convert to persona')]]:[]),['person-delete',t('삭제','Delete')]];
  const linked=persona?chars.filter(p=>sh.links.includes(p.id)):personas.filter(p=>p.sheet.links.includes(x.id));
  const position='<div class="fg-position"><strong>'+t('삽입 위치','Prompt position')+'</strong>'+nativeSettingSelect('sheet-position',[['0',t('기본 프롬프트','Default prompt')],['2',t('작가 노트 위','Above author’s note')],['3',t('작가 노트 아래','Below author’s note')],['4',t('지정한 깊이','At depth')],['9',t('삽입 안 함','Do not insert')]],sh.position)+'</div>'+(sh.position==='4'?'<div class="folio-column-options">'+settingRow(t('깊이','Depth'),'<input type="number" min="0" data-cpf="sheet-depth" value="'+sh.depth+'">','folio-column-option')+fieldLabel(t('역할','Role'),['sheet-role',[['0',t('시스템','System')],['1',t('사용자','User')],['2',t('어시스턴트','Assistant')]]],sh.role)+'</div>':'');
  const links='<div class="fg-field-head"><strong>'+glyph('link')+t('연결 설정','Connections')+'</strong>'+smallIcon('person-default','crown',t('기본 페르소나','Default persona'),'aria-pressed="'+(s.defaultPersona===x.id)+'"')+nativeBtn('sheet-sub:links','fg-people-action',glyph('users')+t('캐릭터 연결','Character connections')+' '+linked.length+' ›')+'</div><div class="fg-person-links">'+linked.map(p=>nativeBtn('sheet-sub:links','fg-person-link',portrait(avatar(p))+'<span>'+e(p.name)+'</span>')).join('')+'</div>';
  const head='<div class="fg-people-photo">'+portrait(avatar(x))+'</div><div class="fg-people-identity">'+(s.nameEdit?'<input data-cpf="sheet-name" aria-label="'+t('이름','Name')+'" value="'+e(x.name)+'">':nativeBtn('name-edit','fg-person-name',e(x.name),t('이름 변경','Rename')))+nativeBtn('sheet-sub:images','fg-people-action',glyph('image')+t('추가 이미지','Additional images')+' '+sh.images.length)+smallIcon('sheet-menu','cog',t('추가 설정','More settings'))+(s.sheetMenu?'<div class="fg-people-menu">'+menu(menuItems)+'</div>':'')+'</div>'+(persona&&s.activePersona===x.id?'<small>'+t('사용 중','In use')+'</small>':'');
  const tokens=persona?'':'<div class="fg-sheet-counts">'+t('캐릭터 시트 32t','Character sheet 32t')+'<span>'+t('그리팅 포함 58t','With greeting 58t')+'</span><span>'+t('대체 그리팅까지 포함 66t','Including alternate greetings 66t')+'</span></div>';
  const tags='<div class="fg-field-head"><strong>'+glyph('tag')+t('태그','Tags')+'</strong>'+smallIcon('sheet-tags',s.tagEdit?'minus':'plus',t('태그 추가','Add tag'))+'</div><div class="fg-tag-list">'+x.tags.map((tag,i)=>nativeBtn('tag-remove:'+i,'fg-people-action',e(tag)+' ×',t('태그 삭제','Remove tag')+': '+tag)).join('')+'</div>'+(s.tagEdit?'<div class="fg-tag-add">'+(persona?'<input data-cpf="tagDraft" placeholder="'+t('태그 입력 또는 선택','Enter or choose a tag')+'" value="'+e(s.tagDraft)+'">':nativeSettingSelect('tagDraft',[['',t('추가','Add')],...Array.from(new Set(chars.flatMap(p=>p.tags))).filter(tag=>!x.tags.includes(tag)).map(tag=>[tag,tag])],s.tagDraft))+smallIcon('tag-save','check',t('태그 추가','Add tag'))+'</div>':'');
  return '<section class="fg-people-panel"><header class="fg-people-header"><strong>'+title+'</strong>'+smallIcon('sheet-close','close',t('닫기','Close'))+'</header><div class="fg-people-body">'+head+tokens+loreEntry(sh)+tags+sheetField(x,'description',persona?t('페르소나 설명','Persona description'):t('캐릭터 설명','Character description'),7,true)+(persona?position+links:sheetField(x,'first_mes',t('첫 번째 메시지','First message'),5)+nativeBtn('sheet-sub:greetings','fg-people-action',t('대체 첫 번째 메시지','Alternate greetings')+' ('+sh.alternate.length+')'))+'</div><footer class="fg-people-footer"><span>'+t('저장됨','Saved')+'</span>'+nativeBtn('sheet-save','fg-people-action',glyph('check')+t('저장','Save'))+'</footer></section>';
 }
 const books=['Hogwarts','Modern AU','Library','Hogsmeade','Marauders','Diagon Alley','Quidditch','Herbology','Potions','Astronomy','Transfiguration','Charms'];
 const totalBooks=sh=>sh.extra.length+Number(Boolean(sh.world));
 const countBooks=sh=>t(totalBooks(sh)+'개',String(totalBooks(sh)));
 const loreTitle=t('로어북 연결','Lorebook connection'),extraTitle=t('추가 로어북','Additional lorebooks');
 const loreEntry=sh=>nativeBtn('sheet-sub:lore','fg-people-action fg-lore-entry',glyph('book')+'<span>'+t('연결된 로어북','Linked lorebooks')+'</span>'+countBooks(sh)+' ›');
 let picker='',selected=new Set();
 function loreOptions(sh,query){
  const options=books.filter(name=>name!==sh.world&&!sh.extra.includes(name)&&name.toLowerCase().includes(query.toLowerCase()));
  return options.map(name=>{
   const i=books.indexOf(name);
   return picker==='extra'?'<label><input type="checkbox" data-cpf="pickBook" value="'+i+'"'+(selected.has(name)?' checked':'')+'>'+e(name)+'</label>':nativeBtn('book-main:'+i,'fg-people-action',e(name));
  }).join('')||'<small>'+t('검색 결과 없음','No matches')+'</small>';
 }
 const addBooks=()=>glyph('plus')+t('추가','Add')+(selected.size?' ('+selected.size+')':'');
 function lorePicker(sh){
  const search=t('로어북 검색','Search lorebooks');
  return '<input data-cpf="findBook" type="search" placeholder="'+search+'" aria-label="'+search+'"><div class="fg-book-options">'+loreOptions(sh,'')+'</div>';
 }
 function lorePanel(sh,persona){
  const close=smallIcon('sheet-sub-close','close',t('닫기','Close'));
  const unlink=name=>smallIcon('book-unlink:'+books.indexOf(name),'close',t('연결 해제','Unlink')+' '+name);
  const main=persona?t('페르소나 로어북','Persona lorebook'):t('메인 로어북','Main lorebook');
  const heading=label=>'<div class="fg-field-head"><strong>'+glyph('book')+label+'</strong>';
  const row='<div class="fg-book-row">'+nativeBtn('book-toggle','fg-people-action',e(sh.world||t('연결 안 됨','Not linked'))+glyph('down'),'','aria-expanded="'+(picker==='main')+'"')+(sh.world?unlink(sh.world):'')+'</div>';
  const extra=persona?'':heading(extraTitle+' ('+sh.extra.length+')')+nativeBtn('book-extra','fg-people-action',glyph('plus')+t('추가','Add'))+'</div><div class="fg-book-list">'+(sh.extra.map(name=>'<div class="fg-book-row"><span>'+e(name)+'</span>'+unlink(name)+'</div>').join('')||'<small>'+t('추가 로어북 없음','No additional lorebooks')+'</small>')+'</div>';
  const overlay=picker==='extra'?'<div class="fg-book-overlay"><section role="dialog" aria-label="'+extraTitle+'" class="fg-people-panel"><header class="fg-people-header"><strong>'+extraTitle+'</strong>'+smallIcon('book-dismiss','close',t('닫기','Close'))+'</header><div class="fg-people-body">'+lorePicker(sh)+'</div><footer class="fg-people-footer"><span></span>'+nativeBtn('book-add','fg-people-action',addBooks(),'','disabled')+'</footer></section></div>':'';
  return '<section class="fg-people-panel fg-people-sub fg-lore"><header class="fg-people-header"><strong>'+loreTitle+'</strong>'+close+'</header><div class="fg-people-body">'+heading(main)+'</div>'+row+(picker==='main'?'<div class="fg-book-dropdown">'+lorePicker(sh)+'</div>':'')+extra+'</div><footer class="fg-people-footer"><span>'+t('자동 저장','Auto-save')+'</span><span role="status">'+t('총 ','Total ')+countBooks(sh)+'</span></footer>'+overlay+'</section>';
 }
 function personSub(x){
  const sh=x.sheet,key=s.sheetSub,persona=personIsPersona(x);let label='',content='';
  if(key==='images'){
   label=t('추가 이미지','Additional images');
   content='<div class="fg-field-head"><strong>'+t('대표 이미지','Representative image')+'</strong>'+nativeBtn('avatar-add','fg-people-action',glyph('plus')+t('이미지 추가','Add image'))+'</div><div class="fg-avatar-grid">'+[null,...sh.images].map((v,i)=>'<div>'+nativeBtn('avatar-select:'+(v??'original'),'fg-avatar-tile'+(sh.representative===v?' selected':''),portrait(v??sh.originalPortrait??x.id)+(sh.representative===v?'<span class="fg-avatar-star">★</span>':''),t('대표 이미지로 지정','Set representative image')+' '+(i+1))+'<div class="fg-avatar-caption"><span>'+e(i?t('추가 이미지','Additional image')+' '+i:t('원본 이미지','Original image'))+'</span>'+(i?smallIcon('avatar-delete:'+v,'trash',t('이미지 삭제','Delete image')):'')+'</div></div>').join('')+'</div>'+settingCheck('sheet-random',t('새 채팅마다 랜덤 이미지','Random image for new chats'),sh.random);
  }else if(key==='photo'){
   label=t('사진 변경','Change portrait');content='<div class="fg-avatar-grid">'+[x.id,x.id+1,x.id+2].map(v=>nativeBtn('photo-select:'+v,'fg-avatar-tile',portrait(v),t('사진 선택','Choose portrait'))).join('')+'</div>';
  }else if(key==='links'){
   label=persona?t('연결 설정','Connections'):t('연결된 페르소나','Connected personas');
   const pool=persona?chars:personas,linked=pool.filter(p=>persona?sh.links.includes(p.id):p.sheet.links.includes(x.id)),choices=pool.filter(p=>!linked.includes(p));
   content='<strong>'+t(persona?'연결된 캐릭터':'연결된 페르소나',persona?'Connected characters':'Connected personas')+'</strong>'+linked.map(p=>'<div class="fg-person-link-row">'+portrait(avatar(p))+'<span>'+e(p.name)+'</span>'+smallIcon('unlink-person:'+p.id,'close',t('연결 해제','Unlink'))+'</div>').join('')+'<input type="search" data-cpf="linkQuery" placeholder="'+t('검색','Search')+'" value="'+e(s.linkQuery)+'"><div class="fg-tag-add">'+nativeSettingSelect('linkPick',[['',t('연결할 인물 선택','Choose a person')],...choices.filter(p=>p.name.toLowerCase().includes(s.linkQuery.toLowerCase())).map(p=>[p.id,p.name])],s.linkPick)+nativeBtn('link-person','fg-people-action',t('연결','Connect'))+'</div>';
  }else if(key==='lore')return lorePanel(sh,persona);
  else if(key==='advanced'){label=t('고급 정의','Advanced definition');content=[['personality',t('성격','Personality')],['scenario',t('시나리오','Scenario')],['mes_example',t('대화 예시','Dialogue examples')],['system_prompt',t('시스템 프롬프트','System prompt')],['post_history_instructions',t('대화 기록 이후 지침','Post-history instructions')],['depth_prompt',t('캐릭터 깊이 프롬프트','Character depth prompt')]].map(([k,l])=>sheetField(x,k,l,3)).join('')+'<div class="folio-column-options">'+settingRow(t('깊이','Depth'),'<input type="number" min="0" data-cpf="sheet-depth" value="'+sh.depth+'">','folio-column-option')+fieldLabel(t('역할','Role'),['sheet-role',[['0',t('시스템','System')],['1',t('사용자','User')],['2',t('어시스턴트','Assistant')]]],sh.role)+'</div>';}
  else if(key==='greetings'){label=t('대체 첫 번째 메시지','Alternate greetings');content=sh.alternate.map((_,i)=>sheetField(x,'alt-'+i,t('첫 번째 메시지','First message')+' '+(i+2),4)).join('');}
  else if(key==='export'){label=t('내보내기','Export');content=nativeBtn('export-person:png','fg-people-action','PNG')+nativeBtn('export-person:json','fg-people-action','JSON');}
  else if(key==='delete'){label=t('삭제','Delete');content='<p>'+e(x.name)+' '+t('삭제할까요?','— delete?')+'</p>'+nativeBtn('person-delete-confirm','fg-people-action',t('삭제','Delete'));}
  else if(key.startsWith('expand-')){const field=key.slice(7);label=field==='description'?(persona?t('페르소나 설명','Persona description'):t('캐릭터 설명','Character description')):field==='first_mes'?t('첫 번째 메시지','First message'):t('크게 편집','Expand editor');content=sheetField(x,field,label,12);}
  if(!key)return '';
  return '<section class="fg-people-panel fg-people-sub'+(key==='advanced'?' fg-advanced':'')+'"><header class="fg-people-header"><strong>'+e(label)+'</strong>'+(['advanced','greetings'].includes(key)?nativeBtn('sheet-translate','fg-people-action',glyph('translate')+(s.sheetTranslated?t('원문','Original'):t('번역','Translation'))):'')+smallIcon('sheet-sub-close','close',t('닫기','Close'))+'</header><div class="fg-people-body">'+content+'</div><footer class="fg-people-footer"><span>'+t('저장됨','Saved')+'</span></footer></section>';
 }
 function settings(){
  const common=preset==='settings'?'<section class="folio-settings-callout" data-folio-common><div class="folio-settings-callout-heading">'+glyph('gear')+'<strong>'+t('공통 설정','Common settings')+'</strong>'+previewHelpButton('fo')+'</div><div class="folio-settings-callout-body">'+'<div class="fg-enabled-row"><label class="checkbox_label folio-enabled-setting">'+glyph('power')+'<span>'+t('Folio 활성화','Enable Folio')+'</span><input type="checkbox" data-cpf="enabled"'+(s.enabled?' checked':'')+'></label>'+nativeBtn('enabled-info','fg-info',glyph('info'),t('Folio 활성화 안내','About enabling Folio'),'aria-expanded="'+s.enabledInfo+'"')+'</div>'+(s.enabledInfo?'<p class="folio-cleanup-help-text">'+e(t("활성화하면 Recent Chats의 두 표시 개수가 1로 설정되고 기본 웰컴 패널이 숨겨집니다. 비활성화하면 다른 곳에서 변경하지 않은 기존 설정을 복원합니다.","Enabling Folio sets both Recent Chats limits to 1 and hides the native welcome panel. Disabling Folio restores the previous limits unless changed elsewhere."))+'</p>':'')+translationFields()+'<div class="folio-settings-actions">'+nativeBtn('cleanup','menu_button folio-data-cleanup-button',glyph('trash')+'<span>'+t('세팅 데이터 정리','Clear saved data')+'</span>')+'<div class="folio-cleanup-help">'+nativeBtn('info','fg-info',glyph('info'),t('정리 범위','Cleanup scope'))+'</div></div>'+(s.info?'<p class="folio-cleanup-help-text">'+e(infoText)+'</p>':'')+'</div></section>':'';
  const devices=preset==='debug'?'':['pc','mobile'].map(dev=>'<details class="folio-settings-callout folio-device-settings" data-folio-device="'+(dev==='pc'?'desktop':'mobile')+'"'+(s.settingOpen===dev?' open':'')+'><summary class="folio-settings-callout-heading" data-cp="tab:'+dev+'">'+glyph(dev==='pc'?'desktop':'mobile')+'<strong>'+(dev==='pc'?'PC':t('모바일','Mobile'))+'</strong><span class="folio-settings-chevron"></span></summary>'+(s.settingOpen===dev?deviceFields():'')+'</details>').join('');
  const debug=preset==='debug'?'<div class="fg-debug-row">'+nativeBtn('debug','menu_button',glyph('bug')+e(t('디버그 로그','Debug logs')))+'</div>':'';
  const confirm=s.cleanup?'<div class="fg-native-dialog"><strong>'+t('세팅 데이터를 정리할까요?','Clear Folio saved data?')+'</strong><p>'+e(infoText)+'</p><div class="folio-memo-actions">'+nativeBtn('cleanup-cancel','folio-button',t('취소','Cancel'))+nativeBtn('cleanup-confirm','folio-button primary',t('정리','Clear'))+'</div></div>':'';
  const log=s.debug?'<div class="fg-log fg-native-dialog"><strong>'+t('디버그 로그','Debug logs')+'</strong><pre>'+e(t('[Folio] 메인 화면 렌더링\n[Folio] 캐릭터 목록 확인\n[Folio] 채팅 제목 목록 열기','[Folio] Welcome screen rendered\n[Folio] Character list ready\n[Folio] Chat title list opened'))+'</pre><div class="folio-memo-actions">'+nativeBtn('copy-log','folio-button',t('로그 복사','Copy logs'))+nativeBtn('debug-close','folio-button',t('닫기','Close'))+'</div></div>':'';
  return '<section class="folio-settings fg-native-settings"><div class="inline-drawer-header"><b>Folio</b><span>⌄</span></div><div class="folio-settings-grid">'+common+devices+debug+'</div>'+confirm+log+'</section>';
 }

 function chatScreen(){const c=chars.find(x=>x.id===s.currentChat?.character),ch=c?.chats.find(x=>x.id===s.currentChat?.chat);return '<section class="fg-chat-screen"><div class="fg-chat-title"><div class="fo-thumb">'+portrait(c.id,cfg().quality)+'</div><div><strong>'+e(c.name)+'</strong><small>'+e(ch?.title||'')+'</small></div>'+B('return-home',t('메인으로','Back to home'))+'</div><div class="fg-chat-message">'+e(sampleBodies[c.id+':'+ch?.id]||t('어디까지 이야기했더라?','Where were we?'))+'</div></section>'}
 function draw(){
  const focused=document.activeElement?.closest?.('[data-cp]'),focus=focused&&root.contains(focused)?focused.dataset.cp:null;
  const scroll=s.sheetSub?0:root.querySelector('.fg-people-body')?.scrollTop??0;

  const c=cfg();
  const tagLabel=s.tags.length?s.tags.length===1?s.tags[0]:s.tags.length+t('개 태그',' tags'):t('태그','Tags');
  const sortLabel=currentSortOptions().find(([id])=>id===s.sort)?.[1]||currentSortOptions()[0][1];
  const isGlobal=s.mode==='char'&&s.globalSearch;
  const modes=s.mode==='char'?nativeBtn('search-mode:'+(isGlobal?'char':'chat'),'folio-search-mode','<span class="fg-search-fa" aria-hidden="true">'+(isGlobal?'&#xf086;':'&#xf007;')+'</span>',isGlobal?t('인물 검색으로 전환','Switch to character search'):t('채팅 검색으로 전환','Switch to chat search'),'aria-pressed="'+isGlobal+'"'):'';
  const globalField=nativeSearch('globalQuery',s.globalQuery,t('채팅 내용 검색','Search chat contents'),'folio-search',modes).replace('class="folio-search-wrap"','class="folio-search-wrap fg-global-field"')+nativeBtn('global-search-submit','folio-global-chat-submit',glyph('search'),t('검색','Search'),s.globalQuery.trim()?'':'disabled');
  const tool='<header class="folio-header"><h2 class="folio-title">'+nativeBtn('switch-mode','folio-mode-button',chess(s.mode),s.mode==='char'?t('페르소나 목록으로 전환','Switch to personas'):t('캐릭터 목록으로 전환','Switch to characters'))+'</h2><div class="folio-filter-controls">'+(isGlobal?globalField:nativeSearch('query',s.query,s.mode==='persona'?t('페르소나 검색','Search personas'):t('캐릭터 검색','Search characters'),'folio-search',modes)+
   '<div class="fg-filter-anchor">'+nativeBtn('filter-menu:tags','folio-tag-filter'+(s.tags.length?' is-filtered':''),glyph('tag')+'<span class="folio-tag-filter-label">'+e(tagLabel)+'</span>'+chevron,t('태그','Tags'),'aria-haspopup="menu" aria-expanded="'+(s.filterMenu==='tags')+'"')+(s.filterMenu==='tags'?menu([['tag:all',t('전체','All'),!s.tags.length],...allTags().map(x=>['tag:'+x,x,s.tags.includes(x)])],'folio-menu-filter','menuitemcheckbox'):'')+'</div>'+
   '<div class="fg-filter-anchor">'+nativeBtn('filter-menu:sort','folio-sort-control',glyph('sort')+'<span class="folio-sort-label">'+e(sortLabel)+'</span>'+chevron,t('캐릭터 정렬','Character sorting'),'aria-haspopup="menu" aria-expanded="'+(s.filterMenu==='sort')+'"')+(s.filterMenu==='sort'?menu(currentSortOptions().map(([id,n])=>['sort:'+id,n,s.sort===id]),'folio-menu-filter','menuitemradio'):'')+'</div>'+
   '<div class="folio-view-toggle" role="group">'+nativeBtn('view:grid','folio-view-button',glyph('grid'),t('그리드','Grid'),'aria-pressed="'+(c.view==='grid')+'"')+nativeBtn('view:list','folio-view-button',glyph('list'),t('목록','List'),'aria-pressed="'+(c.view==='list')+'"')+'</div>')+'</div></header>';
  const recentMarkup=c.recent&&s.mode==='char'&&!isGlobal?'<section class="folio-recent"><div class="folio-recent-title">'+glyph('clock')+e(t('최근 대화 캐릭터','Recent character'))+'</div><div class="folio-recent-track">'+chars.slice().filter(x=>x.chats.some(y=>y.last)).sort((a,b)=>b.last-a.last).slice(0,3).map(x=>nativeBtn('resume:'+x.id,'folio-recent-button',glyph('play')+e(x.name))).join('')+'</div></section>':'';
  const editor=allPeople().find(x=>x.id===s.editMemo);
  const memo=editor?'<div class="fg-dialog-layer"><section class="folio-drawer fg-memo-dialog"><header class="folio-drawer-header"><strong class="folio-drawer-title">'+e(editor.name)+' · '+t('메모','Note')+'</strong>'+nativeBtn('memo-cancel','folio-close',glyph('close'),t('닫기','Close'))+'</header><div class="folio-drawer-body folio-memo-body"><div class="folio-memo-editor"><textarea class="folio-memo-input" maxlength="100" data-cpf="memoDraft" aria-label="'+t('메모','Note')+'">'+e(s.memoDraft)+'</textarea><div class="folio-memo-actions">'+nativeBtn('memo-cancel','folio-button',t('취소','Cancel'))+nativeBtn('memo-save:'+editor.id,'folio-button primary',t('저장','Save'))+'</div></div></div></section></div>':'';
  const layout=s.enabled?(s.screen==='chat'?chatScreen():preset==='font'&&s.drawer!==null?drawer():'<div class="folio-shelf-controls">'+tool+recentMarkup+'</div><div class="fg-shelf">'+shelf()+'</div>'+(s.drawer!==null?drawer():'')+memo+(manager()?'<div class="fg-people-layer">'+(s.sheetSub?personSub(manager()):peoplePanel(manager()))+'</div>':'')):'<div class="folio-state">'+t('Folio가 비활성화되었습니다.','Folio is disabled.')+'</div>';
  root.innerHTML='<div class="fg-native-host fo-frame" data-corner-style="'+(c.corners==='square'?'sharp':'round')+'">'+(s.settings?settings():'')+(preset==='debug'?'':'<section class="fg-native-root folio-shell" data-card-style="'+(c.style==='default'?'basic':c.style)+'" data-view="'+c.view+'" data-portrait-ratio="'+c.ratio+'" data-corner-style="'+(c.corners==='square'?'sharp':'round')+'" style="--folio-columns:'+c.cols+';--folio-content-font-size:'+c.font+'%">'+layout+'</section>')+(s.notice?'<p class="fg-native-notice" role="status">'+e(s.notice)+'</p>':'')+'</div>';
  if(focus){const el=Array.from(root.querySelectorAll('[data-cp]')).find(x=>x.dataset.cp===focus&&!x.disabled);el?.focus({preventScroll:true})}
  const peopleBody=root.querySelector('.fg-people-body');if(peopleBody)peopleBody.scrollTop=scroll;
 }
 function renderShelf(){const el=root.querySelector('.fg-shelf');if(el)el.innerHTML=shelf()}
 function renderDrawer(){const el=root.querySelector('.fg-drawer-host');if(!el)return;const temp=document.createElement('div');temp.innerHTML=drawer();for(const cl of ['.folio-chat-list','.folio-chat-footer'])el.querySelector(cl).innerHTML=temp.querySelector(cl).innerHTML}
 function shuffle(){shelfPeople().forEach(c=>c.shuffle=Math.random());s.page=0}
 function reset(){
  resetGlobalSearch();
  for(const c of allPeople()){c.memo='';c.pin=false;c.chats.forEach(x=>x.pin=false);if(personIsPersona(c))c.tags=[]}s.translation=defaultTranslation();s.translationOpen=false;s.sheetId=null;
  configs={pc:defaultConfig('pc'),mobile:defaultConfig('mobile')};if(preset!=='quick')demoRows();stylePrefs=freshStyles();s.settingOpen=null;s.sort='recent';s.chatSort='asc';s.device=initialDevice;s.page=0;s.chatPage=0;s.cleanup=false;s.charMenu=null;s.editMemo=null;s.chatMenu=null;s.filterMenu='';s.chatSortMenu=false;
 }
 async function act(a){
  const [k,v]=a.split(':'),id=Number(v),c=allPeople().find(x=>x.id===id),ch=character()?.chats.find(x=>x.id===id);s.notice='';
   if(k==='global-search-submit'){submitGlobalSearch();return;}
   else if(k==='global-prev'||k==='global-next'){
    if(!s.globalSearch||!s.globalSubmitted)return;
    const last=Math.max(0,Math.ceil(s.globalMatches.length/5)-1);
    s.globalPage=Math.max(0,Math.min(last,s.globalPage+(k==='global-next'?1:-1)));renderShelf();return;
   }
   else if(k==='search-mode'){
    if(s.mode!=='char'||s.globalSearch===(v==='chat'))return;
    resetGlobalSearch();s.globalSearch=v==='chat';s.drawer=null;s.filterMenu='';s.charMenu=null;s.chatMenu=null;
   }
   else if(k==='global-open'){
    const hit=c?.chats.find(x=>x.id===Number(a.split(':')[2]));if(c&&hit)openChat(c,hit);
   }
   else if(k==='enabled-info')s.enabledInfo=!s.enabledInfo;

  else if(k==='settings')s.settings=!s.settings;
  else if(k==='tab'){if(v==='common')s.commonOpen=!s.commonOpen;else{s.settingOpen=s.settingOpen===v?null:v;s.device=v;s.page=0;s.chatPage=0}}
  else if(k==='filter-menu'){s.filterMenu=s.filterMenu===v?'':v}
  else if(k==='sort'){s.sort=v;s.page=0;s.filterMenu='';if(v==='random')shuffle()}
  else if(k==='chat-sort-menu')s.chatSortMenu=!s.chatSortMenu;
  else if(k==='chat-sort'){s.chatSort=v;s.chatPage=0;s.chatSortMenu=false}
  else if(k==='tag'){s.tags=v==='all'?[]:s.tags.includes(v)?s.tags.filter(x=>x!==v):[...s.tags,v];s.page=0}
  else if(k==='view')cfg().view=v|| (cfg().view==='grid'?'list':'grid');
  else if(k==='reshuffle'){if(s.sort==='random')shuffle();else s.page=0}
  else if(k==='switch-mode')changeMode();
  else if(k==='open'&&c){if(personIsPersona(c))openManager(id);else openDrawer(id);}
  else if(k==='manage'&&c)openManager(id);
  else if(k==='apply-persona'&&c){s.activePersona=id;s.charMenu=null;}
  else if(k==='bulk-open'){s.bulkKind=v;s.bulkIds=[];s.bulkResult=''}
  else if(k==='bulk-select-all')s.bulkIds=allPeople().filter(x=>personIsPersona(x)===(s.bulkKind==='persona')).map(x=>x.id);
  else if(k==='bulk-deselect')s.bulkIds=[];
  else if(k==='bulk-cancel'){s.bulkKind=null;s.bulkIds=[]}
  else if(k==='bulk-run'){let count=0;for(const x of allPeople().filter(x=>s.bulkIds.includes(x.id))){for(const key of ['description',...(!personIsPersona(x)?['first_mes']:[])]){const sh=x.sheet,has=Object.hasOwn(sh.cache,key);if(!sh.pending[key]&&(!has||v==='all')){fillTranslation(x,key);count++}}}s.bulkResult=t('번역 완료: '+count+'개 항목','Translated '+count+' fields');s.bulkKind=null;s.bulkIds=[]}
  else if(k==='translation-settings')s.translationOpen=!s.translationOpen;
  else if(k==='translation-help')s.translationHelp=!s.translationHelp;
  else if(k==='prompt-help')s.promptHelp=!s.promptHelp;
  else if(k==='prompt-reset')s.translation.prompt=DEFAULT_PEOPLE_STYLE;
  else if(k==='sheet-apply')setNotice(t('예시 화면에서는 원문을 바꾸거나 AI에 요청을 보내지 않습니다.','This preview does not edit the original or send an AI request.'));
  else if(k.startsWith('book-')&&manager()){
   const sh=manager().sheet,book=books[id],prior=picker;
   picker='';
   if(k==='book-toggle')picker=prior==='main'?'':'main';
   if(k==='book-extra'){selected.clear();picker='extra';}
   if(k==='book-main'&&book)sh.world=book;
   if(k==='book-add')sh.extra.push(...selected);
   if(k==='book-unlink'){
    if(sh.world===book)sh.world='';
    else sh.extra=sh.extra.filter(x=>x!==book);
   }
   draw();
   root.querySelector('[data-cpf="findBook"]')?.focus({preventScroll:true});
   return;
  }
  else if(manager()&&(['sheet-close','sheet-save','sheet-translate','sheet-retranslate','sheet-expand','sheet-menu','sheet-sub','sheet-sub-close','sheet-tags','name-edit','portrait-change','tag-save','tag-remove','person-default','person-copy','person-convert','person-delete','person-delete-confirm','link-person','unlink-person','avatar-select','avatar-add','avatar-delete','photo-select','export-person'].includes(k))){
   const x=manager(),sh=x.sheet;
   if(k==='sheet-close')s.sheetId=null;
   else if(k==='sheet-save')s.nameEdit=false;
   else if(k==='sheet-menu')s.sheetMenu=!s.sheetMenu;
   else if(k==='sheet-sub'){s.sheetSub=v;picker='';s.sheetMenu=false;s.linkQuery='';s.linkPick='';}
   else if(k==='sheet-sub-close')s.sheetSub='';
   else if(k==='sheet-expand')s.sheetSub='expand-'+v;
   else if(k==='sheet-translate'){s.sheetTranslated=!s.sheetTranslated;if(s.sheetTranslated){for(const key of Array.from(root.querySelectorAll('textarea[data-cpf^="sheet-"]'),el=>el.dataset.cpf.slice(6)))if(!Object.hasOwn(sh.cache,key))fillTranslation(x,key);}}
   else if(k==='sheet-retranslate')fillTranslation(x,v);
   else if(k==='sheet-tags')s.tagEdit=!s.tagEdit;
   else if(k==='name-edit'){s.nameEdit=true;s.sheetMenu=false;}
   else if(k==='portrait-change'){s.sheetMenu=false;s.sheetSub='photo';}
   else if(k==='tag-save'){const tag=s.tagDraft.trim();if(tag&&!x.tags.some(t=>t.toLowerCase()===tag.toLowerCase()))x.tags.push(tag);s.tagDraft='';}
   else if(k==='tag-remove')x.tags.splice(id,1);
   else if(k==='person-default')s.defaultPersona=s.defaultPersona===x.id?null:x.id;
   else if(k==='photo-select'){sh.originalPortrait=id;s.sheetSub='';}
   else if(k==='avatar-select')sh.representative=v==='original'?null:id;
   else if(k==='avatar-add')sh.images.push(Math.max(x.id+8,...sh.images)+1);
   else if(k==='avatar-delete'){sh.images=sh.images.filter(i=>i!==id);if(sh.representative===id)sh.representative=null;}
   else if(k==='link-person'&&s.linkPick){const other=allPeople().find(p=>p.id===Number(s.linkPick));if(other){const p=personIsPersona(x)?x:other,linkedId=personIsPersona(x)?other.id:x.id;if(!p.sheet.links.includes(linkedId))p.sheet.links.push(linkedId);}s.linkPick='';}
   else if(k==='unlink-person'){const other=allPeople().find(p=>p.id===id);if(other){const p=personIsPersona(x)?x:other,linkedId=personIsPersona(x)?other.id:x.id;p.sheet.links=p.sheet.links.filter(i=>i!==linkedId);}}
   else if(k==='person-copy'||k==='person-convert'){const target=k==='person-convert'||personIsPersona(x)?personas:chars,copy=structuredClone(x);copy.id=Math.max(target===personas?100:0,...target.map(p=>p.id))+1;copy.name+=' (copy)';copy.pin=false;copy.chats=[];target.push(copy);s.sheetMenu=false;}
   else if(k==='person-delete'){s.sheetSub='delete';s.sheetMenu=false;}
   else if(k==='person-delete-confirm'){const target=personIsPersona(x)?personas:chars;target.splice(target.indexOf(x),1);s.sheetId=null;s.sheetSub='';}
   else if(k==='export-person'){setNotice(t('내보내기 형식: ','Export format: ')+v.toUpperCase());s.sheetSub='';}
  }
  else if(k==='char-menu')s.charMenu=s.charMenu===id?null:id;
  else if(k==='pin'&&c){c.pin=!c.pin;s.charMenu=null;s.page=0}
  else if(k==='memo'&&c){s.editMemo=id;s.memoDraft=c.memo}
  else if(k==='memo-save'&&c){c.memo=s.memoDraft.slice(0,100);s.editMemo=null}
  else if(k==='memo-cancel')s.editMemo=null;
  else if(k==='resume'&&c)openChat(c,c.chats.find(x=>x.last));
  else if(k==='close-drawer')s.drawer=null;
  else if(k==='chat'&&ch)openChat(character(),ch);
  else if(k==='return-home'){s.screen='home';s.currentChat=null}
  else if(k==='chat-menu')s.chatMenu=s.chatMenu===id?null:id;
  else if(k==='chat-pin'&&ch){ch.pin=!ch.pin;s.chatMenu=null;s.chatPage=0}
  else if(k==='rename'&&ch){s.rename=id;s.renameDraft=ch.title;s.chatMenu=null}
  else if(k==='rename-save'&&ch){const n=s.renameDraft.trim();if(!n){setNotice(t('채팅 이름을 입력하세요.','Enter a chat title.'))}else if(character().chats.some(x=>x.id!==id&&x.title===n)){setNotice(t('같은 이름이 이미 있습니다.','That title already exists.'))}else{ch.title=n;s.rename=null;s.chatPage=0}}
  else if(k==='rename-cancel')s.rename=null;
  else if(k==='delete'){s.delete=id;s.chatMenu=null}
  else if(k==='delete-confirm'){const who=character();who.chats=who.chats.filter(x=>x.id!==id);s.delete=null}
  else if(k==='delete-cancel')s.delete=null;
  else if(k==='new-chat'){const who=character();const newId=Math.max(0,...who.chats.map(x=>x.id))+1;let title=t('새 대화','New chat')+' '+newId;while(who.chats.some(x=>x.title===title))title+='+';const newCh={id:newId,title,pin:false,last:true};who.chats.push(newCh);openChat(who,newCh)}
  else if(k==='prev')s.page=Math.max(0,s.page-1);
  else if(k==='next')s.page++;
  else if(k==='chat-prev')s.chatPage=Math.max(0,s.chatPage-1);
  else if(k==='chat-next')s.chatPage++;
  else if(k==='info')s.info=!s.info;
  else if(k==='cleanup')s.cleanup=true;
  else if(k==='cleanup-cancel')s.cleanup=false;
  else if(k==='cleanup-confirm'){reset();setNotice(t('Folio 세팅 데이터를 정리했습니다.','Folio saved data cleared.'))}
  else if(k==='debug')s.debug=!s.debug;
  else if(k==='debug-close')s.debug=false;
  else if(k==='copy-log'){try{await navigator.clipboard.writeText(root.querySelector('.fg-log pre').textContent);setNotice(t('로그 복사 완료','Logs copied'))}catch{setNotice(t('로그를 선택해 복사하세요.','Select the logs to copy.'))}}
  else return;
  draw()
 }
 let suppressUntil=0,press=null;
 root.addEventListener('click',ev=>{const b=ev.target.closest('[data-cp]');
  if(s.sheetSub==='lore'&&picker==='main'&&!b&&!ev.target.closest('.fg-book-dropdown')){act('book-dismiss');return;}
  if(s.sheetSub==='lore'&&picker==='extra'&&ev.target.classList.contains('fg-book-overlay')){act('book-dismiss');return;}
  if(!b||b.disabled){if(!ev.target.closest('.folio-menu')&&(s.filterMenu||s.charMenu!==null||s.chatMenu!==null||s.chatSortMenu)){s.filterMenu='';s.charMenu=null;s.chatMenu=null;s.chatSortMenu=false;draw()}return}if(b.tagName==='SUMMARY')ev.preventDefault();if(Date.now()<suppressUntil&&(b.dataset.cp.startsWith('open:')||b.dataset.cp.startsWith('chat:')))return;act(b.dataset.cp)});
 function context(ev){const p=ev.target.closest('.folio-card-open'),ch=ev.target.closest('.folio-chat-row');if(!p&&!ch)return;ev.preventDefault();act((p?'char-menu:':'chat-menu:')+(p||ch).dataset.cp.split(':')[1])}
 root.addEventListener('contextmenu',context);
 root.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.dataset.cpf==='globalQuery'&&!ev.isComposing){ev.preventDefault();submitGlobalSearch();return}if(ev.key==='Enter'&&ev.target.dataset.cpf==='tagDraft'){ev.preventDefault();act('tag-save');return}if(ev.key==='Escape'&&manager()){ev.preventDefault();act(s.sheetSub==='lore'&&picker?'book-dismiss':s.sheetSub?'sheet-sub-close':'sheet-close');return}if(ev.key==='Escape'&&(s.filterMenu||s.chatSortMenu||s.charMenu!==null||s.chatMenu!==null)){s.filterMenu='';s.chatSortMenu=false;s.charMenu=null;s.chatMenu=null;draw()}else if(ev.key==='ContextMenu'||(ev.shiftKey&&ev.key==='F10'))context(ev)});
 root.addEventListener('pointerdown',ev=>{if(ev.pointerType==='mouse')return;const p=ev.target.closest('.folio-card-open,.folio-chat-row');if(!p)return;const startX=ev.clientX,startY=ev.clientY;press={x:startX,y:startY,timer:setTimeout(()=>{suppressUntil=Date.now()+700;act((p.classList.contains('folio-card-open')?'char-menu:':'chat-menu:')+p.dataset.cp.split(':')[1]);press=null},550)}});
 const clearPress=()=>{if(press){clearTimeout(press.timer);press=null}};
 root.addEventListener('pointermove',ev=>{if(press&&Math.hypot(ev.clientX-press.x,ev.clientY-press.y)>10)clearPress()});
 root.addEventListener('pointerup',clearPress);root.addEventListener('pointercancel',clearPress);
 root.addEventListener('input',ev=>{const x=ev.target,n=x.dataset.cpf;if(!n)return;const v=x.value;if(n==='tr-prompt'){s.translation.prompt=v}
  else if(n==='findBook')root.querySelector('.fg-book-options').innerHTML=loreOptions(manager().sheet,v);
  else if(n==='pickBook'){
   const book=books[Number(v)];if(x.checked)selected.add(book);else selected.delete(book);
   const button=root.querySelector('[data-cp="book-add"]');button.disabled=!selected.size;button.innerHTML=addBooks();
  }
  else if(n==='tagDraft')s.tagDraft=v;
  else if(n==='linkQuery'){s.linkQuery=v;const picker=root.querySelector('[data-cpf="linkPick"]'),x=manager();if(picker&&x){const pool=personIsPersona(x)?chars:personas;const filtered=pool.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())&&!(personIsPersona(x)?x.sheet.links.includes(p.id):p.sheet.links.includes(x.id)));picker.innerHTML='<option value="">'+t('연결할 인물 선택','Choose a person')+'</option>'+filtered.map(p=>'<option value="'+p.id+'">'+e(p.name)+'</option>').join('');s.linkPick='';}}
  else if(n==='sheet-name'&&manager())manager().name=v;
  else if(n.startsWith('sheet-')&&x.tagName==='TEXTAREA'&&manager()){const key=n.slice(6),sh=manager().sheet;if(s.sheetTranslated){sh.cache[key]=v;sh.pending[key]=v!==sh.translated[key];const button=x.closest('.fg-people-field')?.querySelector('[data-cp^="sheet-apply:"]');if(button){button.hidden=!sh.pending[key];button.style.display=button.hidden?'none':'';}}else if(key.startsWith('alt-'))sh.alternate[Number(key.slice(4))]=v;else if(Object.hasOwn(sh,key))sh[key]=v;else sh.advanced[key]=v;}
  else if(n==='globalQuery'){s.globalQuery=v;root.querySelector('[data-cp="global-search-submit"]').disabled=!v.trim();if(s.globalSubmitted){clearGlobalResults();renderShelf()}}else if(n==='query'){s.query=v;s.page=0;renderShelf()}else if(n==='chatQuery'){s.chatQuery=v;s.chatPage=0;renderDrawer()}else if(n==='memoDraft'||n==='renameDraft')s[n]=v;else if(x.type==='range'&&Object.hasOwn(cfg(),n)){cfg()[n]=Number(v);const o=root.querySelector('[data-cp-out="'+n+'"]');if(o)o.textContent=v+(n==='font'?'%':'');if(n==='cols')s.page=0;renderShelf();const native=root.querySelector('.fg-native-root');if(native)native.style.setProperty('--folio-content-font-size',cfg().font+'%');const drawer=root.querySelector('.fg-native-drawer');if(drawer)drawer.style.fontSize=cfg().font+'%'}});
 root.addEventListener('change',ev=>{const x=ev.target,n=x.dataset.cpf;if(!n)return;const v=x.type==='checkbox'?x.checked:x.value;if(n.startsWith('bulk:')){const id=Number(n.slice(5));s.bulkIds=v?[...new Set([...s.bulkIds,id])]:s.bulkIds.filter(x=>x!==id);draw()}else if(n.startsWith('tr-')){const key=n.slice(3);s.translation[key]=key==='tokens'?Number(v):v;if(key!=='prompt')draw()}
  else if(n==='linkPick'||n==='tagDraft')s[n]=v;
  else if(n.startsWith('sheet-')&&manager()&&x.tagName!=='TEXTAREA'&&n!=='sheet-name'){const key=n.slice(6);manager().sheet[key]=key==='depth'?Number(v):v;if(key==='position')draw()}
  else if(n==='sort'){s.sort=v;s.page=0;if(v==='random')shuffle();draw()}else if(n==='chatSort'){s.chatSort=v;s.chatPage=0;draw()}else if(n==='enabled'){s.enabled=v;draw()}else if(Object.hasOwn(cfg(),n)&&x.type!=='range'){if(n==='style')setStyle(v);else cfg()[n]=['cols','rows','chats'].includes(n)?Number(v):v;if(n==='rows'||n==='cols')s.page=0;if(n==='chats')s.chatPage=0;draw()}});
 draw()
}
document.querySelectorAll('[data-folio-preview]').forEach(folio);
})();
