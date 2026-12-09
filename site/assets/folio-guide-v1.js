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
const engChats=[['Common room fireplace','Library promise','Hogsmeade walk','After the full moon','First meeting','On the train','Late-night talk','A piece of chocolate'],['Forbidden corridor','Midnight escape','The Black family'],['Quidditch practice','Late dinner','Secret plan'],['Owl and camera','Web experiment','Transfer student'],['Potions class','Greenhouse letter'],['Astronomy tower','Secret letter'],['Garden','Night patrol'],['Common room talk','Hogsmeade'],['Rainy evening','Secondhand bookshop'],['Record shop','Weekend trip']];
const palettes=[['#c8b5a1','#6a735d','#e9c7a7','#755b47'],['#a8b8cc','#393b57','#edc6b2','#252534'],['#d5c39c','#834e42','#dcb28a','#322b28'],['#c0d5e7','#344e8a','#edcfb4','#674c36'],['#d4c0cb','#784f64','#f0c7af','#a34c36'],['#9eb8b2','#355b55','#e8c6b8','#292b35'],['#d7c2a3','#a16e3c','#ead2b5','#bf9863'],['#d0c1e0','#676c9a','#ad775c','#47313a']];
function portrait(i,quality='high'){
 const [bg,coat,skin,hair]=palettes[i%8],long=[1,4,6,7].includes(i%8),glasses=i%8===2||i%8===3;
 return '<svg viewBox="0 0 120 150" aria-hidden="true" preserveAspectRatio="xMidYMid slice" class="'+(quality==='low'?'fg-low':'')+'"><rect width="120" height="150" fill="'+bg+'"/><circle cx="90" cy="35" r="38" fill="#fff" opacity=".18"/><path d="M4 150V134Q18 99 60 96Q102 99 116 134V150" fill="'+coat+'"/>'+(long?'<path d="M23 54Q15 10 60 10Q107 10 97 58L104 110 78 107 40 108 16 112Z" fill="'+hair+'"/>':'')+'<path d="M46 81h28l5 20q-19 19-38 0z" fill="'+skin+'"/><path d="M30 50Q30 20 60 19Q91 20 90 55L85 83Q74 100 60 100Q40 96 34 80Z" fill="'+skin+'"/><path d="'+(i%8===2?'M30 59 20 38 33 34 29 20 47 24 53 9 66 20 83 12 85 25 101 29 90 61 82 43 72 37 60 43 48 33 39 48Z':long?'M30 65Q12 36 33 17Q48 1 73 12Q99 14 98 55L88 83 82 40Q65 39 56 26Q47 48 30 65Z':'M30 63Q15 30 43 15Q70 3 89 24Q105 44 89 65L82 46Q68 48 56 29Q45 49 30 63Z')+'" fill="'+hair+'"/><path d="M43 63h7m20 0h7" stroke="#4f3f3a" stroke-width="2" stroke-linecap="round"/>'+(glasses?'<g fill="none" stroke="#473e38" stroke-width="1.8"><circle cx="47" cy="64" r="10"/><circle cx="73" cy="64" r="10"/><path d="M57 64h6"/></g>':'')+'<path d="M55 81q5 3 10 0" fill="none" stroke="#9e7666" stroke-width="1.5"/>'+(i%8===0?'<path d="m77 47-8 17m-30 12 9 8" stroke="#b58e77" fill="none" stroke-width="1.2"/>':'')+'<path d="m41 100 19 18 19-18" fill="none" stroke="#fff" opacity=".7" stroke-width="2"/><path d="m57 113 3 5 3-5 5 22-8 8-8-8z" fill="'+(i%8===5?'#8aa99b':'#923f36')+'"/></svg>'
}
const defaultConfig=dev=>({cols:dev==='pc'?4:2,rows:4,style:'default',ratio:'portrait',font:100,corners:'round',view:'grid',memo:true,tags:true,resume:true,recent:false,chats:5,quality:'high'});
const sortOptions=[['recent',t('최근 대화순','Recent')],['az',t('이름 오름차순','Name A–Z')],['za',t('이름 내림차순','Name Z–A')],['size',t('대화량 많은 순','Chat size')],['random',t('랜덤','Random')]];
const chatSort=[['asc',t('오름차순','A–Z')],['desc',t('내림차순','Z–A')]];
function folio(root){
 const preset=root.dataset.folioPreview;
 const createChars=()=>cast.map(([en,ko,tags,mk,me,chats],i)=>({id:i,name:t(ko,en),en,tags,memo:t(mk,me),pin:i===0,size:[3200,4500,2100,1600,1100,2700,650,500,900,1300][i],chats:(document.documentElement.lang==='ko'?chats:engChats[i]).map((title,n)=>({id:n+1,title,pin:false,last:n===0})),last:cast.length-i}));
 let chars=createChars(),configs={pc:defaultConfig('pc'),mobile:defaultConfig('mobile')};
 const freshStyles=()=>({pc:{default:{cols:4},minimal:{cols:5},portrait:{cols:3}},mobile:{default:{cols:2},minimal:{cols:3},portrait:{cols:2}}});
 let stylePrefs=freshStyles();
 const keys=['cols','memo','tags','resume','recent'];
 const initialDevice=matchMedia('(max-width:760px)').matches?'mobile':'pc';
 const s={query:'',tags:[],sort:'recent',device:initialDevice,settings:false,settingOpen:initialDevice,commonOpen:true,enabled:true,drawer:null,chatQuery:'',chatSort:'asc',chatPage:0,editMemo:null,memoDraft:'',chatMenu:null,charMenu:null,rename:null,renameDraft:'',delete:null,notice:'',page:0,screen:'home',currentChat:null,info:false,cleanup:false,debug:false,recentSettings:false,recentA:8,recentB:8,savedA:8,savedB:8};
 const cfg=()=>configs[s.device],character=()=>chars.find(c=>c.id===s.drawer);
 const allTags=[...new Set(chars.flatMap(c=>c.tags))];
 const demoRows=()=>{configs.pc.rows=1;configs.mobile.rows=2};
 if(['home','filter','sort','memo','pin','appearance','font','settings','cleanup','debug','drawer','chat-actions'].includes(preset))demoRows();
 if(preset==='home')configs[s.device].view='grid';
 if(preset==='filter')s.tags=['Hogwarts'];
 if(preset==='sort')s.sort='az';
 if(['drawer','chat-actions','font'].includes(preset)){s.drawer=0;s.chatPage=0}
 if(preset==='chat-actions')s.chatMenu=1;
 if(preset==='memo'){s.editMemo=0;s.memoDraft=chars[0].memo}
 if(preset==='pin')s.charMenu=1;
 if(['settings','appearance','font','cleanup','debug'].includes(preset))s.settings=true;
 if(preset==='cleanup')s.settingOpen=null;
 if(preset==='debug')s.settingOpen=null;
 function setStyle(v){const c=cfg();if(c.style===v)return;stylePrefs[s.device][c.style]=Object.fromEntries(keys.map(k=>[k,c[k]]));const saved=stylePrefs[s.device][v];c.style=v;for(const k of keys)c[k]=saved[k]??(k==='recent'?false:true);s.page=0}
 function found(){return chars.filter(c=>(c.name+' '+c.en).toLowerCase().includes(s.query.toLowerCase())&&s.tags.every(tag=>c.tags.includes(tag))).sort((a,b)=>Number(b.pin)-Number(a.pin)||(s.sort==='az'?a.name.localeCompare(b.name):s.sort==='za'?b.name.localeCompare(a.name):s.sort==='size'?b.size-a.size:s.sort==='random'?(a.shuffle??a.id)-(b.shuffle??b.id):b.last-a.last))}
 function setNotice(v){s.notice=v}
 function openDrawer(id){s.drawer=id;s.chatPage=0;s.chatQuery='';s.chatMenu=null;s.rename=null;s.delete=null;s.screen='home'}
 function openChat(c,ch){if(!ch){openDrawer(c.id);return}c.chats.forEach(x=>x.last=x.id===ch.id);c.last=Date.now();s.currentChat={character:c.id,chat:ch.id};s.drawer=null;s.screen='chat';s.notice=''}
 function chatsFor(c){return c.chats.filter(x=>x.title.toLowerCase().includes(s.chatQuery.toLowerCase())).sort((a,b)=>Number(b.pin)-Number(a.pin)||(s.chatSort==='asc'?a.title.localeCompare(b.title):b.title.localeCompare(a.title)))}
 const pages=(prev,next,current,total)=>'<div class="fg-pages">'+B(prev,'‹','',current<=0)+'<small>'+(current+1)+' / '+total+'</small>'+B(next,'›','',current+1>=total)+'</div>';
 const infoText=t('Folio의 기기별 설정, 정렬, 고정과 메모만 정리합니다. 캐릭터, 채팅, 태그와 초상화는 그대로 남습니다.','Clears Folio device preferences, sorting, pins and notes. Characters, chats, tags and portraits remain.');
 function shelf(){
  const c=cfg(),all=found(),size=c.cols*c.rows,total=Math.max(1,Math.ceil(all.length/size));s.page=Math.min(s.page,total-1);
  const cs=all.slice(s.page*size,(s.page+1)*size);
  return '<div class="fo-grid '+e(c.view)+' '+e(c.style)+'" style="--fo-cols:'+c.cols+';--fo-font:'+c.font/100+';--fo-ratio:'+(c.ratio==='square'?'1/1':c.style==='minimal'?'4/5':'2/3')+';--fo-radius:'+(c.corners==='round'?'10px':'0px')+'">'+cs.map(x=>'<article class="fo-card '+(x.pin?'pinned':'')+'"><div class="fo-art"><button class="fo-portrait" data-cp="open:'+x.id+'" aria-label="'+e(x.name)+'">'+portrait(x.id,c.quality)+'<span class="fo-overlay-name">'+e(x.name)+'</span></button>'+(x.pin?'<span class="fg-pin-indicator" aria-label="'+t('고정됨','Pinned')+'">'+svg('pin')+'</span>':'')+I('char-menu:'+x.id,'more',t('캐릭터 메뉴','Character menu'))+'</div><div class="fo-meta"><button data-cp="open:'+x.id+'" class="fo-name">'+e(x.name)+'</button>'+(c.tags?chips(x.tags):'')+(c.memo?(s.editMemo===x.id?'<div class="fo-memo-edit"><textarea rows="2" maxlength="100" data-cpf="memoDraft" aria-label="'+t('메모','Note')+'">'+e(s.memoDraft)+'</textarea>'+B('memo-save:'+x.id,t('저장','Save'),'quiet')+B('memo-cancel',t('취소','Cancel'),'quiet')+'</div>':'<button class="fo-memo" data-cp="memo:'+x.id+'">'+e(x.memo||t('+ 메모','+ Note'))+'</button>'):'')+(c.resume?B('resume:'+x.id,t('→ 이어하기','→ Continue'),'quiet'):'')+'</div>'+(s.charMenu===x.id?'<div class="fg-card-menu">'+B('pin:'+x.id,x.pin?t('고정 해제','Unpin'):t('고정','Pin'))+'</div>':'')+'</article>').join('')+'</div>'+(!cs.length?empty(t('캐릭터가 없습니다.','No characters found.')):'')+'<div class="fg-shelf-footer"><small>'+all.length+' '+t('명','characters')+'</small>'+pages('prev','next',s.page,total)+'</div>'
 }
 function drawer(){
  const c=character();if(!c)return '';const cs=chatsFor(c),size=cfg().chats,total=Math.max(1,Math.ceil(cs.length/size));s.chatPage=Math.min(s.chatPage,total-1);
  return '<div class="fo-drawer" style="--fo-font:'+cfg().font/100+'"><div class="fo-drawer-head"><div class="fo-thumb">'+portrait(c.id,cfg().quality)+'</div><div><strong>'+e(c.name)+'</strong></div>'+B('resume:'+c.id,t('→ 이어하기','→ Continue'),'quiet')+I('close-drawer','close',t('닫기','Close'))+'</div><div class="fo-drawer-tools">'+search('chatQuery',s.chatQuery,t('채팅방 이름 검색','Search chat titles'))+S('chatSort',chatSort,s.chatSort)+'</div><div class="fo-chat-list">'+cs.slice(s.chatPage*size,(s.chatPage+1)*size).map(x=>'<div class="fo-chat-row '+(x.last?'last':'')+'" data-chat-id="'+x.id+'">'+(s.rename===x.id?T('renameDraft',s.renameDraft,t('새 채팅 제목','New title'))+B('rename-save:'+x.id,t('저장','Save'))+B('rename-cancel',t('취소','Cancel')):'<button class="fo-chat-open" data-cp="chat:'+x.id+'">'+(x.pin?'📌 ':'')+e(x.title)+(x.last?' '+svg('clock'):'')+'</button>'+I('rename:'+x.id,'edit',t('이름 변경','Rename'))+I('delete:'+x.id,'close',t('삭제','Delete'))+I('chat-menu:'+x.id,'more',t('채팅 작업','Chat actions')))+(s.chatMenu===x.id?'<div class="fo-chat-menu">'+B('chat-pin:'+x.id,x.pin?t('고정 해제','Unpin'):t('고정','Pin'))+B('rename:'+x.id,t('이름 변경','Rename'))+B('delete:'+x.id,t('삭제','Delete'),'danger')+'</div>':'')+(s.delete===x.id?'<div class="fg-confirm"><strong>'+t('이 채팅을 삭제할까요?','Delete this chat?')+'</strong>'+actions(B('delete-confirm:'+x.id,t('삭제','Delete'),'danger'),B('delete-cancel',t('취소','Cancel')) )+'</div>':'')+'</div>').join('')+(cs.length?'':empty(t('채팅방이 없습니다.','No chats found.')))+'</div><div class="fg-drawer-footer">'+pages('chat-prev','chat-next',s.chatPage,total)+B('new-chat',t('새 대화 시작','Start new chat'),'primary')+'</div></div>'
 }
 const collapse=(id,label,opened)=>B('tab:'+id,(opened?'▾ ':'▸ ')+label,'fg-collapse',false,'aria-expanded="'+opened+'"');
 function deviceFields(){
  const c=cfg();
  return '<div class="fo-settings-content">'+row(t('글씨 크기','Font size'),range('font',c.font,60,150,10,'%'))+row(t('카드 스타일','Card style'),S('style',[['default',t('기본','Basic')],['minimal',t('미니멀','Minimal')],['portrait',t('초상화','Portrait')]],c.style))+row(t('가로 개수','Columns'),range('cols',c.cols,s.device==='pc'?2:1,s.device==='pc'?7:5))+row(t('초상화 화질','Portrait quality'),S('quality',[['low',t('저화질 썸네일','Low quality thumbnail')],['high',t('고화질 원본','High quality original')]],c.quality))+row(t('초상화 비율','Portrait ratio'),S('ratio',[['portrait',t('세로형','Portrait')],['square',t('정사각형','Square')]],c.ratio))+row(t('세로 줄 수','Rows'),S('rows',Array.from({length:8},(_,i)=>[i+1,i+1]),c.rows))+row(t('모서리','Corners'),S('corners',[['round',t('라운드','Rounded')],['square',t('각지게','Square')]],c.corners))+row(t('페이지당 채팅 개수','Chats per page'),S('chats',[5,10,15,20].map(x=>[x,x]),c.chats))+'<div class="cp-check-grid">'+C('memo',t('메모 표시','Show notes'),c.memo)+C('tags',t('태그 표시','Show tags'),c.tags)+C('resume',t('이어하기 버튼 표시','Show Continue'),c.resume)+C('recent',t('최근 대화 캐릭터 표시','Show recent character'),c.recent)+'</div><small class="fg-capacity">'+t('한 페이지','Per page')+' '+c.cols+' × '+c.rows+' = '+c.cols*c.rows+' '+t('명','characters')+'</small></div>'
 }
 function settings(){return '<section class="fo-settings"><div class="fg-settings-title">'+t('확장 설정 → Folio','Extension settings → Folio')+'</div><div class="fg-setting-block">'+collapse('common',t('공통 설정','Common settings'),s.commonOpen)+(s.commonOpen?'<div class="fo-settings-content">'+C('enabled',t('Folio 활성화','Enable Folio'),s.enabled)+'<div class="fg-cleanup-row">'+B('cleanup',t('세팅 데이터 정리','Clear saved data'),'danger')+B('info','ⓘ','',false,'aria-label="'+t('정리 범위','Cleanup scope')+'"')+'</div>'+(s.info?note(infoText):'')+(s.cleanup?'<div class="fg-confirm"><strong>'+t('세팅 데이터를 정리할까요?','Clear Folio saved data?')+'</strong>'+note(infoText)+actions(B('cleanup-confirm',t('정리','Clear'),'danger'),B('cleanup-cancel',t('취소','Cancel')))+'</div>':'')+'</div>':'')+'</div>'+['pc','mobile'].map(dev=>'<div class="fg-setting-block">'+collapse(dev,dev==='pc'?'PC':t('모바일','Mobile'),s.settingOpen===dev)+(s.settingOpen===dev?deviceFields():'')+'</div>').join('')+'<div class="fg-debug-row">'+B('debug',t('🐞 디버그 로그','🐞 Debug logs'))+'</div>'+(s.debug?'<div class="fg-log"><strong>'+t('디버그 로그','Debug logs')+'</strong><pre>'+e(t('[Folio] 메인 화면 렌더링\n[Folio] 캐릭터 목록 확인\n[Folio] 채팅 제목 목록 열기','[Folio] Welcome screen rendered\n[Folio] Character list ready\n[Folio] Chat title list opened'))+'</pre>'+actions(B('copy-log',t('로그 복사','Copy logs')),B('debug',t('닫기','Close')) )+'</div>':'')+'</section>'}
 function recent(){return panel('Recent Chats','<div class="fg-recent-list">'+cast.slice(0,Math.min(s.savedA,4)).map((x,i)=>'<div class="cp-line"><strong>'+e(chars[i].name)+'</strong><small>'+e(chars[i].chats[0].title)+'</small></div>').join('')+'</div>'+(s.recentSettings?'<div class="fg-confirm"><strong>Recent Chats Settings</strong>'+row(t('표시할 최근 채팅 수','Number of recent chats'),'<input type="number" min="1" max="100" data-cpf="recentA" value="'+s.recentA+'">')+row(t('불러올 최근 채팅 수','Recent chats to load'),'<input type="number" min="1" max="100" data-cpf="recentB" value="'+s.recentB+'">')+actions(B('recent-save',t('저장','Save'),'primary'),B('recent-settings',t('취소','Cancel')))+'</div>':'')+(s.notice?note(s.notice):''),I('recent-settings','gear','Recent Chats Settings'),'fo-frame')}
 function chatScreen(){const c=chars.find(x=>x.id===s.currentChat?.character),ch=c?.chats.find(x=>x.id===s.currentChat?.chat);return '<section class="fg-chat-screen"><div class="fg-chat-title"><div class="fo-thumb">'+portrait(c.id,cfg().quality)+'</div><div><strong>'+e(c.name)+'</strong><small>'+e(ch?.title||'')+'</small></div>'+B('return-home',t('메인으로','Back to home'))+'</div><div class="fg-chat-message">'+e(t('어디까지 이야기했더라?','Where were we?'))+'</div></section>'}
 function draw(){
  const focused=document.activeElement?.closest?.('[data-cp]'),focus=focused&&root.contains(focused)?focused.dataset.cp:null;
  if(preset==='recent'){root.innerHTML=recent();return}
  const c=cfg();
  const tool='<div class="fo-toolbar">'+search('query',s.query,t('캐릭터 검색','Search characters'))+S('sort',sortOptions,s.sort)+I('reshuffle','sort',t('정렬 다시 적용','Apply sort again'))+I('view',c.view==='grid'?'list':'grid',t('그리드 / 목록 전환','Grid / list'))+'</div>';
  const tags='<div class="fo-tags">'+B('tag:all',t('전체','All'),'tag',false,'aria-pressed="'+(!s.tags.length)+'"')+allTags.map(x=>B('tag:'+x,x,'tag',false,'aria-pressed="'+s.tags.includes(x)+'"')).join('')+'</div>';
  const layout=s.enabled?(s.screen==='chat'?chatScreen():tool+tags+(c.recent?'<div class="cp-line"><strong>'+t('최근 대화 캐릭터','Recent character')+'</strong><small>'+e(chars.slice().sort((a,b)=>b.last-a.last)[0].name)+'</small></div>':'')+'<div class="fo-shelf">'+shelf()+'</div>'+(s.drawer!==null?drawer():'')):empty(t('Folio가 비활성화되었습니다.','Folio is disabled.'));
  root.innerHTML=panel('Folio',(s.settings?settings():'')+layout+(s.notice?'<p class="cp-notice" role="status">'+e(s.notice)+'</p>':''),I('settings','gear',t('확장 설정','Extension settings')),'fo-frame fg-frame');
  if(focus){const el=Array.from(root.querySelectorAll('[data-cp]')).find(x=>x.dataset.cp===focus&&!x.disabled);el?.focus({preventScroll:true})}
 }
 function renderShelf(){const el=root.querySelector('.fo-shelf');if(el)el.innerHTML=shelf();const cap=root.querySelector('.fg-capacity');if(cap)cap.textContent=t('한 페이지','Per page')+' '+cfg().cols+' × '+cfg().rows+' = '+cfg().cols*cfg().rows+' '+t('명','characters')}
 function renderDrawer(){const el=root.querySelector('.fo-drawer');if(!el)return;const temp=document.createElement('div');temp.innerHTML=drawer();for(const cl of ['.fo-chat-list','.fg-drawer-footer'])el.querySelector(cl).innerHTML=temp.querySelector(cl).innerHTML}
 function shuffle(){chars.forEach(c=>c.shuffle=Math.random());s.page=0}
 function reset(){
  for(const c of chars){c.memo='';c.pin=false;c.chats.forEach(x=>x.pin=false)}
  configs={pc:defaultConfig('pc'),mobile:defaultConfig('mobile')};stylePrefs=freshStyles();s.sort='recent';s.chatSort='asc';s.device=initialDevice;s.page=0;s.chatPage=0;s.cleanup=false;s.charMenu=null;s.editMemo=null;s.chatMenu=null;
 }
 async function act(a){
  const [k,v]=a.split(':'),id=Number(v),c=chars.find(x=>x.id===id),ch=character()?.chats.find(x=>x.id===id);s.notice='';
  if(k==='recent-settings')s.recentSettings=!s.recentSettings;
  else if(k==='recent-save'){s.savedA=Math.max(1,s.recentA);s.savedB=Math.max(1,s.recentB);s.recentSettings=false;setNotice(t('설정 저장 완료','Settings saved'))}
  else if(k==='settings')s.settings=!s.settings;
  else if(k==='tab'){if(v==='common')s.commonOpen=!s.commonOpen;else{s.settingOpen=s.settingOpen===v?null:v;s.device=v;s.page=0;s.chatPage=0}}
  else if(k==='tag'){s.tags=v==='all'?[]:s.tags.includes(v)?s.tags.filter(x=>x!==v):[...s.tags,v];s.page=0}
  else if(k==='view')cfg().view=cfg().view==='grid'?'list':'grid';
  else if(k==='reshuffle'){if(s.sort==='random')shuffle();else s.page=0}
  else if(k==='open'&&c)openDrawer(id);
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
  else if(k==='copy-log'){try{await navigator.clipboard.writeText(root.querySelector('.fg-log pre').textContent);setNotice(t('로그 복사 완료','Logs copied'))}catch{setNotice(t('로그를 선택해 복사하세요.','Select the logs to copy.'))}}
  else return;
  draw()
 }
 let suppressUntil=0,press=null;
 root.addEventListener('click',ev=>{const b=ev.target.closest('[data-cp]');if(!b||b.disabled)return;if(Date.now()<suppressUntil&&(b.dataset.cp.startsWith('open:')||b.dataset.cp.startsWith('chat:')))return;act(b.dataset.cp)});
 function context(ev){const p=ev.target.closest('.fo-portrait'),ch=ev.target.closest('.fo-chat-open');if(!p&&!ch)return;ev.preventDefault();act((p?'char-menu:':'chat-menu:')+(p||ch).dataset.cp.split(':')[1])}
 root.addEventListener('contextmenu',context);
 root.addEventListener('pointerdown',ev=>{if(ev.pointerType==='mouse')return;const p=ev.target.closest('.fo-portrait,.fo-chat-open');if(!p)return;const startX=ev.clientX,startY=ev.clientY;press={x:startX,y:startY,timer:setTimeout(()=>{suppressUntil=Date.now()+700;act((p.classList.contains('fo-portrait')?'char-menu:':'chat-menu:')+p.dataset.cp.split(':')[1]);press=null},550)}});
 const clearPress=()=>{if(press){clearTimeout(press.timer);press=null}};
 root.addEventListener('pointermove',ev=>{if(press&&Math.hypot(ev.clientX-press.x,ev.clientY-press.y)>10)clearPress()});
 root.addEventListener('pointerup',clearPress);root.addEventListener('pointercancel',clearPress);
 root.addEventListener('input',ev=>{const x=ev.target,n=x.dataset.cpf;if(!n)return;const v=x.value;if(n==='query'){s.query=v;s.page=0;renderShelf()}else if(n==='chatQuery'){s.chatQuery=v;s.chatPage=0;renderDrawer()}else if(n==='memoDraft'||n==='renameDraft')s[n]=v;else if(['recentA','recentB'].includes(n))s[n]=Number(v)||1;else if(x.type==='range'&&Object.hasOwn(cfg(),n)){cfg()[n]=Number(v);const o=root.querySelector('[data-cp-out="'+n+'"]');if(o)o.textContent=v+(n==='font'?'%':'');if(n==='cols')s.page=0;renderShelf();const drawer=root.querySelector('.fo-drawer');if(drawer)drawer.style.setProperty('--fo-font',cfg().font/100)}});
 root.addEventListener('change',ev=>{const x=ev.target,n=x.dataset.cpf;if(!n)return;const v=x.type==='checkbox'?x.checked:x.value;if(n==='sort'){s.sort=v;s.page=0;if(v==='random')shuffle();draw()}else if(n==='chatSort'){s.chatSort=v;s.chatPage=0;draw()}else if(n==='enabled'){s.enabled=v;draw()}else if(Object.hasOwn(cfg(),n)&&x.type!=='range'){if(n==='style')setStyle(v);else cfg()[n]=['rows','chats'].includes(n)?Number(v):v;if(n==='rows')s.page=0;if(n==='chats')s.chatPage=0;draw()}});
 draw()
}
document.querySelectorAll('[data-folio-preview]').forEach(folio);
})();
