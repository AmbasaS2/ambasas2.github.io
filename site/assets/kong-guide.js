(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(k,en)=>ko?k:en;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa={home:0xf015,minus:0xf068,gear:0xf013,close:0xf00d,plus:0xf067,menu:0xf0c9,more:0xf141,pin:0xf08d,trash:0xf2ed,back:0xf060,chev:0xf054,search:0xf002,edit:0xf303,copy:0xf0c5,reply:0xf3e5,refresh:0xf2f9,book:0xf02d,stop:0xf04d,broom:0xf51a,bug:0xf188,check:0xf00c,upload:0xf093,download:0xf019};
const ico=n=>'<span class="kg-fa" aria-hidden="true">'+String.fromCodePoint(fa[n]||fa.more)+'</span>';
const ib=(a,n,label,extra='')=>'<button type="button" class="kg-icon" data-sc="'+E(a)+'" title="'+E(label)+'" aria-label="'+E(label)+'" '+extra+'>'+ico(n)+'</button>';
const B=(a,label,cls='',disabled=false,extra='')=>'<button type="button" class="kg-key '+cls+'" data-sc="'+E(a)+'"'+(disabled?' disabled':'')+' '+extra+'>'+E(label)+'</button>';
const S=(n,opts,v)=>'<select data-sc-field="'+E(n)+'" aria-label="'+E(n)+'">'+opts.map(([key,label])=>'<option value="'+E(key)+'"'+(String(v)===String(key)?' selected':'')+'>'+E(label)+'</option>').join('')+'</select>';
const C=(n,label,v)=>'<label class="kg-check"><input type="checkbox" data-sc-field="'+E(n)+'"'+(v?' checked':'')+'><span>'+E(label)+'</span></label>';
const T=(n,v,ph='',type='text',extra='')=>'<input type="'+type+'" data-sc-field="'+E(n)+'" value="'+E(v)+'" placeholder="'+E(ph)+'" aria-label="'+E(ph||n)+'" '+extra+'>';
const A=(n,v,ph='',rows=3)=>'<textarea rows="'+rows+'" data-sc-field="'+E(n)+'" placeholder="'+E(ph)+'" aria-label="'+E(ph||n)+'">'+E(v)+'</textarea>';
const N=(n,v,min,max,step=1)=>T(n,v,'','number','min="'+min+'" max="'+max+'" step="'+step+'"');
const row=(l,c)=>'<label class="kg-field"><span>'+E(l)+'</span>'+c+'</label>';
const title=s=>'<div class="kg-label">'+E(s)+'</div>';
const buttons=(...xs)=>'<div class="kg-buttons">'+xs.join('')+'</div>';
const empty=s=>'<p class="kg-empty">'+E(s)+'</p>';
const people={
 remus:{name:t('리무스 루핀','Remus Lupin'),short:t('리무스','Remus'),initial:'R',color:'#a08a6b',hair:'#6b5847'},
 sirius:{name:t('시리우스 블랙','Sirius Black'),short:t('시리우스','Sirius'),initial:'S',color:'#8c94a6',hair:'#36343d'},
 james:{name:t('제임스 포터','James Potter'),short:t('제임스','James'),initial:'J',color:'#a3a479',hair:'#403933'},
 peter:{name:t('피터 파커','Peter Parker'),short:t('피터 파커','Peter Parker'),initial:'P',color:'#a97878',hair:'#634c3f'}
};
const ids=Object.keys(people),person=id=>people[id]||people.remus;
const themes=[['konggomul','🐕','🐶',t('콩고물','Konggomul')],['chocoStrawberry','🍫','🍓',t('초코딸기','Choco Strawberry')],['melonSoda','🍈','🥤',t('메론소다','Melon Soda')],['blackWhite','⌘','▶',t('심플 맥북','Simple MacBook')],['custom','🧸','➤',t('커스텀','Custom')]];
const modes=[
 ['kongtalk','💬',t('콩톡','Kongtalk'),t('현재 RP 캐릭터와 본편 밖 잡담','Chat with the current RP character outside the story')],
 ['guestOoc','🛎️',t('게스트톡','Guest Talk'),t('다른 캐릭터를 따로 초대','Invite another character for a separate chat')],
 ['groupTalk','👥',t('그룹톡','Group Talk'),t('여러 캐릭터와 단체 대화','Chat with several characters in one room')],
 ['rpAssistant','🧭',t('RP 어시','RP Assistant'),t('감정선과 다음 RP 전개 상의','Discuss the scene and next RP direction')],
 ['parallelClassic','🎬',t('평행우주 AU','Parallel Universe AU'),t('같은 성격의 현대 AU와 RP 감상','Watch the RP with a modern AU of the same personality')],
 ['parallel','🙃',t('평행우주 AU 🙃','Reverse Parallel AU'),t('반대 성격의 현대 AU와 RP 감상','Watch the RP with an opposite-personality AU')]
];
const mode=k=>modes.find(x=>x[0]===k)||modes[0];
const gname=t('마루더즈(?)','Marauders (?)');
const L=(k,en)=>({ko:k,en});
const message=(who,text,opts={})=>({who,versions:[typeof text==='string'?L(text,text):text],index:0,...opts});
function initialMessages(k,who='remus',members=ids){
 if(k==='groupTalk')return [
  message('me',L('모두 모였어? 우리 마루더즈잖아.','Everyone here? We are the Marauders, after all.')),
  ...members.map(n=>message(n,({
   remus:L('제발 오늘은 누가 다치지만 않으면 좋겠는데.','I would appreciate it if nobody got injured today.'),
   sirius:L('무슨 재미로 사냐, 무니. 피터는 또 어디 갔어?','Where is the fun in that, Moony? Where is Peter, anyway?'),
   james:L('잠깐. 방금 피터가 벽을 타고 올라갔는데?','Hold on. Did Peter just climb the wall?'),
   peter:L('저기요, 저도 피터긴 한데... 파커입니다. 거미한테 물렸고요.','Hi. I am Peter, but... Parker. Bitten by a spider and all.')
  })[n]))
 ];
 if(k==='guestOoc')return [message(who,L(who==='sirius'?'무니가 또 혼자 심각한 표정을 짓고 있나? 말해 봐.':'무슨 일이 있었어? 네 얘기부터 들어 볼게.',who==='sirius'?'Is Moony being terribly serious again? Go on, then.':'What happened? Tell me your side first.'))];
 if(k==='rpAssistant')return [message('me',L('다음 장면은 어떻게 이어가면 좋을까?','How should we continue the next scene?')),message('remus',L('지금 감정선이라면 대답을 재촉하지 않는 편이 자연스럽겠어. 차를 건네면서 잠깐 침묵을 두면 어떨까?','Given the mood, I would not rush the answer. Perhaps offer a cup of tea and leave a little silence.'))];
 if(k==='parallelClassic')return [message('remus',L('잠깐, 나 저기서 정말 저런 말을 한다고? 현대판인 내가 봐도 좀 민망한데.','Wait, I actually say that in the story? Even modern-day me is a little embarrassed.')),message('me',L('지금 장면 보는 중이야.','We are watching the scene.')),message('remus',L('다음 회차 보기 전에 차부터 만들자.','Let us make tea before the next episode.'))];
 if(k==='parallel')return [message('remus',L('아, 저 답답한 나 자신 좀 봐. 그냥 문 박차고 들어가서 하고 싶은 말 다 하면 되지!','Look at that painfully cautious version of me. Just burst in and say everything!')),message('me',L('리무스 맞아?','Are you really Remus?')),message('remus',L('평행우주의 리무스. 참을성은 품절됐어.','Parallel-universe Remus. Patience is out of stock.'))];
 return [message('me',L('오늘 좀 피곤했어.','I am rather tired today.')),message('remus',L('그럼 오늘은 아무것도 증명하려고 하지 마. 차라도 마시자. 초콜릿도 조금 남았어.','Then do not try to prove anything today. Have some tea. I still have a little chocolate.'))];
}
function seedRooms(){return [
 {id:1,title:t('리무스와 잡담','Chat with Remus'),mode:'kongtalk',members:['remus'],pin:true,last:6,msg:initialMessages('kongtalk')},
 {id:2,title:t('다음 장면 상의','Next scene'),mode:'rpAssistant',members:['remus'],pin:false,last:5,msg:initialMessages('rpAssistant')},
 {id:3,title:t('시리우스에게 상담','A word with Sirius'),mode:'guestOoc',members:['sirius'],pin:false,last:4,msg:initialMessages('guestOoc','sirius')},
 {id:4,title:gname,mode:'groupTalk',members:ids.slice(),pin:false,last:3,msg:initialMessages('groupTalk'),rp:'current'},
 {id:5,title:t('현대 AU 같이 보기','Watching the modern AU'),mode:'parallelClassic',members:['remus'],pin:false,last:2,msg:initialMessages('parallelClassic')},
 {id:6,title:t('참을성 품절 AU','Patience out of stock AU'),mode:'parallel',members:['remus'],pin:false,last:1,msg:initialMessages('parallel')}
]}
const defaults=()=>({theme:'konggomul',lang:'ko',font:12,avatar:26,nickname:'me',scrollbar:true,enter:true,sentences:'auto',maxTokens:1000,recent:10,memory:20,preset:true,lore:true,extension:true,groupTokens:1000,groupMemory:80,groupPreset:false,groupRP:false,groupLore:false,groupExtension:false,profile:'',dock:'floating',position:'above'});
function preview(root){
 const id=root.dataset.kongPreview;
 const s={...defaults(),rooms:seedRooms(),active:1,next:7,tick:7,screen:'home',prior:'home',setting:'common',menu:'',target:1,msgTarget:1,search:'',guestSearch:'',allGuests:false,groupSearch:'',groupName:gname,members:[],editingGroup:false,draft:'',quote:null,notice:'',modal:null,advanced:'personal',scope:'character',cleanupChar:'remus',barOnly:false,collapsed:false,closed:false,roombar:false,roomList:false,dockSearch:false,width:375,height:280,x:0,y:0,dockHeight:250,voice:{remus:'',sirius:''},pending:[],generating:false,timer:null,logs:[]};
 if(!ko)s.lang='en';
 const conf={opening:{closed:true},dock:{screen:'home',dock:'left'},toolbar:{screen:'chat'},roles:{screen:'picker'},rooms:{screen:'home',menu:'room'},guest:{screen:'guest'},group:{screen:'group'},'group-chat':{active:4,screen:'chat'},'group-manage':{active:4,screen:'settings',setting:'manage'},chat:{screen:'chat'},message:{screen:'chat',menu:'message'},context:{screen:'settings',setting:'personal'},'context-group':{active:4,screen:'settings',setting:'group'},'reply-settings':{screen:'settings',setting:'reply'},appearance:{screen:'settings',setting:'common'},backup:{screen:'settings',setting:'data'},cleanup:{screen:'global'}};
 Object.assign(s,conf[id]||{});
 s.openSections=new Set();
 if(s.screen==='settings')s.prior='chat';
 const room=()=>s.rooms.find(r=>r.id===s.active)||s.rooms[0];
 const th=()=>themes.find(x=>x[0]===s.theme)||themes[0];
 const labelRoom=r=>r.title||mode(r.mode)[2],currentPerson=()=>room()?.mode==='guestOoc'?room().members[0]:'remus';
 const say=(k,en)=>{s.notice=t(k,en);s.logs.push(s.notice);if(s.logs.length>40)s.logs.shift()};
 const str=(v)=>{if(typeof v==='string')return v;if(s.lang==='bilingual')return v.en+'\n'+v.ko;return s.lang==='en'||s.lang==='auto'&&!ko?v.en:v.ko};
 const msgText=m=>str(m.versions[m.index]||m.versions[0]);
 const avatar=(who)=>{let p=person(who);return '<span class="kg-avatar" style="--kg-avatar:'+s.avatar+'px;--person-color:'+p.color+';--person-hair:'+p.hair+'" title="'+E(p.name)+'"><svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="10" fill="'+p.color+'"/><path d="M0 48q3-15 24-15t24 15" fill="#e1d8cb"/><ellipse cx="24" cy="21" rx="10" ry="13" fill="#e8cbb7"/><path d="M13 24Q7 2 24 3Q43 3 35 26L31 12L24 9L17 16Z" fill="'+p.hair+'"/><path d="M18 21h3m6 0h3" stroke="#58473f" stroke-width="1.5" stroke-linecap="round"/><path d="M20 28q4 2 8 0" fill="none" stroke="#9e7267" stroke-width="1"/></svg></span>'};
 const searchBox=(n,v,ph)=>'<div class="kg-search">'+ico('search')+T(n,v,ph,'search')+B('clear:'+n,'×','bare',false,'aria-label="'+t('검색 지우기','Clear search')+'"')+'</div>';
 const noticeBox=()=>'<div class="kg-feedback" role="status" aria-live="polite"'+(s.notice?'':' hidden')+'>'+E(s.notice)+'</div>';
 const menuBtns=(items)=>'<div class="kg-context-menu" role="group">'+items.map(([a,n,l,disabled])=>'<button type="button" data-sc="'+E(a)+'"'+(disabled?' disabled':'')+(n==='trash'?' class="danger"':'')+'>'+ico(n)+'<span>'+E(l)+'</span></button>').join('')+'</div>';
 function roomMenu(r){if(!r)return '';return menuBtns([
  ['room-pin:'+r.id,'pin',r.pin?t('고정 해제','Unpin'):t('고정','Pin')],
  ['rename:'+r.id,'edit',t('이름 변경','Rename')],
  ...(!['guestOoc','groupTalk'].includes(r.mode)?[['change-mode:'+r.id,'gear',t('모드 변경','Change mode')]]:[]),
  ['room-delete:'+r.id,'trash',t('방 삭제','Delete room')]
 ])}
 function messageMenu(r,i){const m=r?.msg[i];if(!m)return '';const canEdit=!m.start&&!s.generating,canRegen=r.mode!=='groupTalk'&&m.who!=='me'&&i===r.msg.findLastIndex(x=>x.who!=='me')&&!s.generating&&!m.start;
  return menuBtns([['msg-copy:'+i,'copy',t('복사','Copy')],['msg-edit:'+i,'edit',t('수정','Edit'),!canEdit],['msg-reply:'+i,'reply',t('답장','Reply')],...(canRegen?[['msg-regen:'+i,'refresh',t('다시 생성','Regenerate')]]:[]),['msg-delete:'+i,'trash',t('삭제','Delete'),!!m.start||s.generating]])}
 function filteredRooms(){let q=s.search.toLowerCase();return s.rooms.filter(r=>(r.title+' '+r.members.map(n=>person(n).name+' '+n).join(' ')).toLowerCase().includes(q)).sort((a,b)=>Number(b.pin)-Number(a.pin)||b.last-a.last)}
 function homeList(){return filteredRooms().map(r=>'<div class="kg-room-wrap"><button type="button" class="kg-room" data-sc="room:'+r.id+'" data-room-menu="'+r.id+'"><span class="kg-room-glyph">'+(r.mode==='groupTalk'?'👥':r.mode==='guestOoc'?'💬':'🐕')+'</span><span class="kg-room-copy"><strong>'+E(labelRoom(r))+'</strong><small>'+E(mode(r.mode)[2]+' / '+r.members.map(n=>person(n).short).join(', '))+'</small><span>'+E(r.msg.length?msgText(r.msg[r.msg.length-1]).slice(0,78):t('아직 대화가 없습니다.','No messages yet.'))+'</span></span>'+(r.pin?'<span>📌</span>':'')+'</button>'+((s.menu==='room'&&s.target===r.id)?roomMenu(r):'')+'</div>').join('')||empty(t('검색 결과가 없습니다.','No rooms found.'))}
 function home(){return (s.dock==='floating'?B('new','＋ '+t('새로운 대화','New conversation'),'kg-new'):'')+title(t('대화 목록','Conversations'))+((s.dock==='floating'||s.dockSearch)?searchBox('search',s.search,t('방 이름, 캐릭터 검색','Search rooms or characters')):'')+'<div class="kg-room-list">'+homeList()+'</div>'}
 function picker(){let items=s.editingMode?modes.filter(m=>!['guestOoc','groupTalk'].includes(m[0])):modes;
  return '<div class="kg-picker-heading">'+ib('home','back',t('홈','Home'))+'<div><strong>'+E(s.editingMode?t('모드 변경','Change mode'):t('새로운 대화','New conversation'))+'</strong><small>'+t('대화방의 역할을 선택합니다.','Choose a role for the room.')+'</small></div></div>'+[['general',t('일반 대화','General conversation'),items.slice(0,s.editingMode?1:3)],['rp',t('RP 관련','RP-related'),items.slice(s.editingMode?1:3)]].map(([_,l,list])=>title(l)+'<div class="kg-mode-list">'+list.map(([k,ic,n,d])=>'<button type="button" class="kg-mode-card" data-sc="mode:'+k+'"><span class="kg-mode-icon">'+ic+'</span><span><strong>'+E(n)+'</strong><small>'+E(d)+'</small></span>'+ico('chev')+'</button>').join('')+'</div>').join('')}
 function matching(q){q=q.trim().toLowerCase();return ids.filter(n=>(person(n).name+' '+n+' '+(n==='peter'?'피터 파커 Peter Parker':n)).toLowerCase().includes(q))}
 function guestList(){let a=s.allGuests||s.guestSearch?matching(s.guestSearch):['sirius','james','peter'];return a.map(n=>'<button type="button" class="kg-person-option" data-sc="guest:'+n+'">'+avatar(n)+'<strong>'+E(person(n).name)+'</strong>'+ico('chev')+'</button>').join('')||empty(t('검색 결과가 없습니다.','No characters found.'))}
 function guest(){return title(t('게스트 캐릭터 선택','Choose a guest'))+searchBox('guestSearch',s.guestSearch,t('캐릭터 검색','Search characters'))+'<small class="kg-small">'+(s.allGuests||s.guestSearch?t('모든 캐릭터','All characters'):t('최근 선택한 게스트 (최대 5명)','Recent guests (up to 5)'))+'</small><div class="kg-guest-list">'+guestList()+'</div>'+buttons(B('guest-all',s.allGuests?t('최근 게스트 보기','Show recent guests'):t('모든 캐릭터 보기','Show all characters')),B('picker-back',t('뒤로','Back')))}
 function groupList(){return matching(s.groupSearch).map(n=>'<label class="kg-group-person"><input type="checkbox" data-member="'+n+'"'+(s.members.includes(n)?' checked':'')+'>'+avatar(n)+'<span>'+E(person(n).name)+'</span>'+(n==='remus'?'<small>'+t('현재 RP','Current RP')+'</small>':'')+'</label>').join('')||empty(t('검색 결과가 없습니다.','No characters found.'))}
 function group(){return title(s.editingGroup?t('참여 캐릭터 변경','Edit participants'):t('그룹톡 만들기','Create Group Talk'))+(!s.editingGroup?row(t('방 이름','Room name'),T('groupName',s.groupName,t('방 이름','Room name'))):'')+searchBox('groupSearch',s.groupSearch,t('캐릭터 검색','Search characters'))+'<small class="kg-member-count">'+s.members.length+' '+t('명 선택 / 최소 2명','selected / at least 2')+'</small><div class="kg-group-list">'+groupList()+'</div>'+buttons(B('picker-back',t('취소','Cancel')),B('create-group',s.editingGroup?t('참여자 저장','Save participants'):t('그룹톡 만들기','Create group'),'primary',s.members.length<2))}
 function messageHtml(r,m,i){let isUser=m.who==='me',nm=isUser?s.nickname||'me':person(m.who).short;
  return '<div class="kg-message '+(isUser?'user':'character')+'"><div class="kg-msg-line">'+(!isUser?avatar(m.who):'')+'<div class="kg-message-main"><small>'+E(nm)+'</small><div tabindex="0" role="button" aria-label="'+E(t('메시지 메뉴 열기: ','Open message menu: ')+nm)+'" class="kg-bubble" data-message-menu="'+i+'">'+E(msgText(m))+'</div>'+(m.versions.length>1?'<div class="kg-swipe">'+B('swipe-prev:'+i,'‹','bare',m.index===0)+'<span>'+(m.index+1)+'/'+m.versions.length+'</span>'+B('swipe-next:'+i,'›','bare',m.index===m.versions.length-1)+'</div>':'')+'</div></div>'+(s.menu==='message'&&s.msgTarget===i?messageMenu(r,i):'')+'</div>'}
 function chatContent(){let r=room();if(!r)return home();
  return (s.dock==='floating'?'<div class="kg-roombar"><button type="button" class="kg-room-title" data-sc="room-list" data-room-menu="'+r.id+'">'+E(labelRoom(r))+'</button>'+(s.roombar?ib('new','plus',t('새 대화','New conversation'))+ib('room-pin:'+r.id,'pin',t('방 고정','Pin room'),'aria-pressed="'+r.pin+'"')+ib('room-delete:'+r.id,'trash',t('방 삭제','Delete room')):'')+ib('roombar','more',t('방 메뉴','Room menu'),'aria-expanded="'+s.roombar+'"')+'</div>':'')+
   (s.roomList?'<div class="kg-inline-rooms">'+homeList()+'</div>':'')+
   (s.menu==='room'&&s.target===r.id&&!s.roomList?roomMenu(r):'')+
   '<div class="kg-messages kt-messages" style="--kg-font:'+s.font+'px">'+r.msg.map((m,i)=>messageHtml(r,m,i)).join('')+(s.generating?'<div class="kg-typing"><span></span><span></span><span></span><small>'+t(r.mode==='groupTalk'?'발언 표시 중':'답변 생성 중',r.mode==='groupTalk'?'Displaying replies':'Generating reply')+'</small></div>':'')+'</div>';
 }
 function composer(){let r=room(),gen=s.generating,group=r.mode==='groupTalk';return '<div class="kg-composer">'+(s.quote!==null?'<div class="kg-quote">'+E(t('답장: ','Reply: ')+s.quote)+B('quote-clear','×','bare')+'</div>':'')+'<form class="kt-composer kg-input-row">'+A('draft',s.draft,t('메시지 입력…','Type a message…'),1)+(gen&&group?B('show-all',t('모두 표시','Show all'),'small'):'')+'<button type="submit" class="kg-send" aria-label="'+E(gen?t('중지 / 전송','Stop / Send'):t('전송','Send'))+'" title="'+E(gen?t('중지','Stop'):t('전송','Send'))+'">'+(gen?ico('stop'):th()[2])+'</button></form></div>'}
 function settingsTabs(){return '<div class="kg-settings-tabs">'+[['common',t('공통 설정','Common')],['personal',t('일반 대화','Personal')],['group',t('그룹톡','Group')],['data',t('데이터 관리','Data')],...(room()?.mode==='groupTalk'?[['manage',t('이 그룹톡방 관리','This group')]]:[])].map(([k,n])=>B('settings-tab:'+k,n,'tab',false,'aria-pressed="'+(s.setting===k||s.setting==='reply'&&k==='personal')+'"')).join('')+'</div>'}
 function range(n,v,min,max,unit=''){return '<div class="kg-range"><input type="range" data-sc-field="'+n+'" min="'+min+'" max="'+max+'" value="'+v+'" aria-label="'+n+'"><output data-sc-out="'+n+'">'+v+unit+'</output></div>'}
 const themePicker=()=>'<div class="kg-theme-grid">'+themes.map(([k,ic,send,n])=>B('theme:'+k,n,'theme-choice',false,'aria-pressed="'+(s.theme===k)+'"')).join('')+'</div>';
 function common(){return title(t('테마','Theme'))+themePicker()+row(t('출력 언어','Output language'),S('lang',[['auto',t('자동 (UI 언어)','Auto (UI language)')],['ko','한국어'],['en','English'],['bilingual',t('영한 병기','English + Korean')]],s.lang))+row(t('유저 콩톡 닉네임','User nickname'),T('nickname',s.nickname,'me','text','maxlength="16"'))+row(t('채팅창 글자 크기','Chat font size'),N('font',s.font,10,24))+row(t('프로필 이미지 크기','Speaker avatar size'),range('avatar',s.avatar,18,48,'px'))+C('scrollbar',t('스크롤바 꾸미기 (PC)','Style scrollbar (PC)'),s.scrollbar)+C('enter',t('Enter 키로 전송','Send with Enter'),s.enter)+(id==='appearance'?'<div class="kg-live-appearance">'+title(t('변경된 채팅 화면','Live chat appearance'))+initialMessages('kongtalk').map((m,i)=>messageHtml({mode:'kongtalk',msg:[]},m,i)).join('')+'</div>':'')}
 function personal(){return title(t('일반 대화 고급 설정','Personal Talk advanced settings'))+row(t('답변 문장 수','Reply sentence count'),S('sentences',[['auto',t('자동','Auto')],['1-3','1~3'],['2-5','2~5'],['6-10','6~10'],['11-18','11~18']],s.sentences))+row(t('최대 토큰','Maximum tokens'),N('maxTokens',s.maxTokens,100,8000,50))+row(t('최근 RP 읽을 메시지 수','Recent RP messages'),N('recent',s.recent,0,100))+row(t('콩톡 기억 범위','Kongtalk memory range'),N('memory',s.memory,5,80))+C('preset',t('현재 프리셋 포함','Include current preset'),s.preset)+C('lore',t('로어북과 월드 인포 참고','Reference lorebooks and World Info'),s.lore)+C('extension',t('다른 확장의 메모리 참고','Reference extension memory'),s.extension)+title(t('캐릭터 말투 고정 메모','Character voice note'))+A('voice',s.voice[currentPerson()]||'',t('예: 과장 없이 차분하게 말하기','Example: calm, understated speech'),3)+B('context-preview',t('요청 맥락 미리보기','Preview request context'),'wide')}
 function groupSettings(){return title(t('그룹톡 고급 설정','Group Talk advanced settings'))+row(t('답변 목표 토큰','Target tokens'),N('groupTokens',s.groupTokens,100,8000,100))+row(t('기억 범위','Memory range'),N('groupMemory',s.groupMemory,20,320))+C('groupPreset',t('프리셋 포함','Include preset'),s.groupPreset)+C('groupRP',t('최근 RP 참고','Reference recent RP'),s.groupRP)+C('groupLore',t('로어북 참고','Reference lorebooks'),s.groupLore)+C('groupExtension',t('확장 데이터 참고','Reference extension data'),s.groupExtension)+B('context-preview',t('요청 맥락 미리보기','Preview request context'),'wide')}
 function manage(){let r=room();return title(t('이 그룹톡방 관리','Manage this group'))+'<div class="kg-participants">'+r.members.map(n=>'<div>'+avatar(n)+'<small>'+E(person(n).short)+'</small></div>').join('')+'</div>'+B('edit-members',t('참여 캐릭터 변경','Edit participants'),'wide')+'<div class="kg-rp-state">'+t('RP 연결: ','RP link: ')+E(r.rp==='none'?t('연결 해제','Unlinked'):r.rp==='saved'?t('저장한 참고 맥락','Saved context'):t('현재 RP / 리무스','Current RP / Remus'))+'</div>'+buttons(B('link-rp',t('현재 RP 연결','Link current RP')),B('unlink-rp',t('연결 해제','Unlink')))+B('rp-change',t('RP / 페르소나 변경 시 예시','Example after RP / persona change'),'wide')}
 function profileField(){return row(t('연결 프로필','Connection profile'),S('profile',[['',t('현재 메인 연결','Current main connection')],['example',t('콩톡 전용 (예시)','Kongtalk profile (sample)')],['missing',t('삭제된 프로필 (예시)','Deleted profile (sample)')]],s.profile))}
 function dataSettings(){return title(t('데이터 관리 고급 설정','Data management'))+B('context-preview',t('요청 맥락 미리보기','Preview request context'),'wide')+row(t('관리 대상','Scope'),S('scope',[['character',t('현재 RP 캐릭터 / 리무스','Current RP character / Remus')],['guest',t('게스트톡 전체','All Guest Talk')],['group',t('그룹톡 전체','All Group Talk')]],s.scope))+buttons(B('data:export',t('내보내기','Export')),B('data:import',t('가져오기','Import')),B('data:reset',t('초기화','Reset'),'danger'))}
 function settings(){
  const label=(k,en)=>title(t(k,en));
  const advanced=(key,heading,content)=>'<details class="kg-advanced" data-advanced="'+key+'"'+(s.openSections?.has(key)?' open':'')+'><summary>'+E(heading)+'</summary><div class="kg-advanced-inner">'+content+'</div></details>';
  const wrap=(body)=>'<div class="kg-settings-heading">'+th()[1]+' '+t('콩고물 톡 설정','Konggomul Talk settings')+previewHelpButton('kt')+'</div>'+body+buttons(B('back-settings',t('대화로 돌아가기','Return to conversation'),'primary'));
  if(id==='appearance')return wrap(label('공통 설정','Common settings')+common());
  if(id==='context')return wrap(personal());
  if(id==='context-group')return wrap(groupSettings());
  if(id==='group-manage')return wrap(manage());
  if(id==='backup')return wrap(dataSettings());
  if(id==='reply-settings')return wrap(row(t('출력 언어','Output language'),S('lang',[['auto',t('자동 (UI 언어)','Auto (UI language)')],['ko','한국어'],['en','English'],['bilingual',t('영한 병기','English + Korean')]],s.lang))+personal()+'<div class="kg-global-profile">'+label('확장 설정','Extension settings')+profileField()+'</div>');
  return wrap(label('공통 설정','Common settings')+common()+advanced('personal',t('일반 대화 고급 설정','Personal Talk advanced settings'),personal())+advanced('group',t('그룹톡 고급 설정','Group Talk advanced settings'),groupSettings())+(room()?.mode==='groupTalk'?manage():'')+advanced('data',t('데이터 관리 고급 설정','Data management'),dataSettings()));
 }
 function globalSettings(){
  const modeFields='<div class="kg-field"><div class="ag-preview-settings-heading"><span>'+E(t('모드 선택','Display mode'))+'</span>'+previewHelpButton('kt-settings')+'</div>'+S('dock',[['floating',t('플로팅 모드','Floating')],['left',t('도킹 모드 (아이콘 왼쪽)','Docked (icon left)')],['right',t('도킹 모드 (아이콘 오른쪽)','Docked (icon right)')]],s.dock)+'</div>'+(s.dock!=='floating'?row(t('도킹 위치','Dock position'),S('position',[['above',t('입력창 위','Above input')],['below',t('입력창 아래','Below input')]],s.position)):'');
  const dataButtons='<div class="kg-global-data">'+B('cleanup-menu',t('대화 데이터 정리','Conversation data cleanup'),'wide')+B('debug',t('디버그 로그','Debug logs'),'wide')+'</div>';
  return '<div class="kg-global-settings"><div class="ag-preview-settings-heading"><strong>🐕 '+t('콩고물 톡','Konggomul Talk')+'</strong>'+(id==='cleanup'?previewHelpButton('kt-settings'):'')+'</div>'+(id==='dock'?modeFields:id==='cleanup'?dataButtons:modeFields+profileField()+dataButtons)+(s.screen==='global'&&id!=='cleanup'?buttons(B('open-panel',t('콩톡 열기','Open Kongtalk'),'primary')):'')+'</div>';
 }
 function modalContent(){let m=s.modal;if(!m)return '';let text='',body='',actions='';
  if(m.type==='rename'){text=t('대화방 이름 변경','Rename room');body=row(t('새 이름','New name'),T('modalName',m.value));actions=buttons(B('modal-cancel',t('취소','Cancel')),B('modal-confirm',t('저장','Save'),'primary'))}
  else if(m.type==='edit'){text=t('메시지 수정','Edit message');body=A('modalText',m.value,t('메시지','Message'),4);actions=buttons(B('modal-cancel',t('취소','Cancel')),B('modal-confirm',t('저장','Save'),'primary'))}
  else if(m.type==='room-delete'||m.type==='msg-delete'){text=m.type==='room-delete'?t('대화방 삭제','Delete room'):t('메시지 삭제','Delete message');body='<p>'+t('이 예시 기록을 삭제합니까?','Delete this sample record?')+'</p>';actions=buttons(B('modal-cancel',t('취소','Cancel')),B('modal-confirm',t('삭제','Delete'),'danger'))}
  else if(m.type==='context'){text=t('요청 맥락 미리보기','Request context preview');let group=room().mode==='groupTalk';let list=group?['groupPreset','groupRP','groupLore','groupExtension']:['preset','lore','extension'];let names={preset:t('현재 프리셋','Current preset'),lore:t('로어북 / 월드 인포','Lorebooks / World Info'),extension:t('확장 메모리','Extension memory'),groupPreset:t('현재 프리셋','Current preset'),groupRP:t('최근 RP','Recent RP'),groupLore:t('로어북','Lorebooks'),groupExtension:t('확장 데이터','Extension data')};body='<div class="kg-context-preview">'+[t('캐릭터 카드: ','Character cards: ')+room().members.map(n=>person(n).short).join(', '),t('유저 / 페르소나','User / persona'),t('현재 방 기억: ','Room history: ')+(group?s.groupMemory:s.memory)+t('개',' messages'),t('캐릭터 말투 메모','Voice notes'),...(!group?[t('최근 RP: ','Recent RP: ')+s.recent+t('개',' messages')]:[]),...list.map(n=>(s[n]?'✓ ':'– ')+names[n])].map(v=>'<div>'+E(v)+'</div>').join('')+'</div>';actions=buttons(B('modal-cancel',t('닫기','Close')))}
  else if(m.type==='data'){let scope=scopeName();text=({export:t('내보내기','Export'),import:t('가져오기','Import'),reset:t('초기화','Reset')})[m.action];body='<p><strong>'+E(scope)+'</strong></p><p>'+E(m.action==='export'?t('선택 범위의 대화 데이터를 JSON 백업으로 내보냅니다. 이 체험에서는 실제 파일을 만들지 않습니다.','Exports selected conversation data to a JSON backup. This preview creates no real file.'):m.action==='import'?t('JSON 가져오기는 선택 범위의 기존 기록을 바꿀 수 있습니다. 먼저 내보내기로 백업하십시오.','Importing JSON can replace the selected records. Back them up first.'):t('선택 범위의 대화 기록을 초기화합니다. 실제 데이터 대신 예시 방만 초기화합니다.','Resets conversation records in this scope. Only sample rooms are reset here.'))+'</p>';actions=buttons(B('modal-cancel',t('닫기','Close')),B('modal-confirm',m.action==='export'?t('확인','OK'):m.action==='import'?t('예시 가져오기','Import sample'):t('예시 초기화','Reset sample'),m.action==='reset'?'danger':'primary'))}
  else if(m.type==='cleanup'){text=t('대화 데이터 정리','Conversation data cleanup');body='<p>'+t('대화 기록의 서버 JSON을 삭제하는 기능입니다. 메인 RP, 말투 메모, 테마와 연결 설정은 유지됩니다.','Deletes conversation JSON files. Main RP, voice notes, themes and connection settings are retained.')+'</p>'+B('cleanup:all',t('전체 데이터 초기화','Reset all conversation data'),'wide')+B('cleanup:character',t('캐릭터별 대화 초기화','Reset a character’s ordinary rooms'),'wide');actions=buttons(B('modal-cancel',t('취소','Cancel')))}
  else if(m.type==='cleanup-confirm'){text=t('삭제 범위 확인','Review deletion scope');body=(m.scope==='character'?row(t('캐릭터 선택','Select character'),S('cleanupChar',ids.map(n=>[n,person(n).name]),s.cleanupChar)):'<p><strong>'+t('일반 콩톡, 게스트톡, 그룹톡 전체','All ordinary, guest and group chats')+'</strong></p>')+'<p class="kg-warning">'+t('새 초기화 백업은 생성되지 않습니다. 실제 사용 전에 데이터를 백업하고 다른 기기에서 접속 중인 화면을 닫거나 새로고침합니다.','No new reset backup is created. Back up first and close or refresh other connected devices.')+'</p>';actions=buttons(B('modal-cancel',t('취소','Cancel')),B('modal-confirm',t('예시 기록 삭제','Delete sample records'),'danger'))}
  else if(m.type==='rp-change'){text=t('참고 맥락 선택','Choose reference context');body='<p>'+t('RP 또는 페르소나가 변경되었습니다. 기존 방 기록은 유지됩니다.','The RP or persona has changed. Existing room history stays intact.')+'</p>'+B('rp-choice:saved',t('이전에 저장한 맥락 유지','Keep saved context'),'wide')+B('rp-choice:current',t('현재 RP와 페르소나 사용','Use current RP and persona'),'wide')+B('rp-choice:none',t('RP 참고 해제','Disable RP reference'),'wide');actions=buttons(B('modal-cancel',t('취소','Cancel')))}
  else if(m.type==='debug'){text=t('디버그 로그','Debug logs');body='<pre class="kg-debug">'+E(s.logs.length?s.logs.slice(-12).join('\n'):t('기록이 없습니다.','No records.'))+'</pre>';actions=buttons(B('debug-copy',t('예시 로그 복사','Copy sample log')),B('modal-cancel',t('닫기','Close')))}
  return '<div class="kg-modal" role="dialog" aria-modal="false" aria-label="'+E(text)+'"><div class="kg-modal-heading"><strong>'+E(text)+'</strong>'+ib('modal-cancel','close',t('닫기','Close'))+'</div><div class="kg-modal-body">'+body+actions+'</div></div>';
 }
 function header(){
  let r=room(),dock=s.dock!=='floating';
  let name=s.screen==='home'?t('홈','Home'):s.screen==='settings'?t('설정','Settings'):s.screen==='chat'?mode(r.mode)[2]:s.screen==='global'?t('확장 설정','Extension settings'):t('새로운 대화','New conversation');
  let who=r.mode==='groupTalk'?r.members.map(n=>person(n).short).join(', '):person(r.members[0]).name;
  return '<div class="kt-header kg-header" data-drag-header><div class="kg-head-copy"><strong>'+th()[1]+' '+t('콩톡','Kongtalk')+'</strong>'+(dock?ib('dock-menu','menu',t('방 목록 / 검색','Rooms / search')):'')+(dock&&s.screen==='chat'?'<button class="kg-dock-title" data-sc="dock-menu" data-room-menu="'+r.id+'">'+E(labelRoom(r))+'</button>':'')+(!dock?'<small>'+E(s.screen==='home'?person('remus').name+' / '+name:who+' / '+name)+'</small>':'')+'</div><div class="kg-tools">'+(dock?ib('new','plus',t('새 대화','New conversation')):ib('home','home',t('홈','Home')))+(dock?ib('settings','gear',t('설정','Settings'))+ib('min','minus',t('최소화','Minimize')):ib('min','minus',t('최소화','Minimize'))+ib('settings','gear',t('설정','Settings')))+ib('close','close',t('닫기','Close'))+'</div></div>';
 }
 function panel(){
  if(s.closed)return '';
  if(s.collapsed)return '<button class="kg-launcher" data-sc="min" data-drag-mini style="'+(s.dock==='floating'?'transform:translate('+s.x+'px,'+s.y+'px)':'')+'" aria-label="'+t('콩톡 복원','Restore Kongtalk')+'">'+th()[1]+'</button>';
  let content=s.screen==='home'?home():s.screen==='picker'?picker():s.screen==='guest'?guest():s.screen==='group'?group():s.screen==='settings'?settings():s.screen==='global'?globalSettings():chatContent();
  const chat=s.screen==='chat',docked=s.dock!=='floating';
  return '<div class="kt-frame kg-frame" data-screen="'+E(s.screen)+'" data-kt-theme="'+s.theme+'" style="--kg-width:'+s.width+'px;--kg-height:'+s.height+'px;--kg-dock-height:'+s.dockHeight+'px;--kg-x:'+s.x+'px;--kg-y:'+s.y+'px">'+header()+(!s.barOnly?'<div class="kt-content kg-content '+(chat?'chat':'')+' '+(s.screen==='settings'?'settings':'')+'">'+content+'</div>'+(chat?composer():''):'')+(!docked?'<div class="kg-resize" data-resize aria-label="'+t('패널 크기 조절','Resize panel')+'"></div>':'')+'</div>';
 }
 function rpInput(restore){return '<div class="kg-rp-input"><button type="button" class="kg-rp-menu" data-sc="extension-menu" aria-label="'+t('확장 메뉴','Extensions menu')+'">'+ico('menu')+'</button>'+(restore&&s.dock==='left'?panel():'')+'<textarea rows="1" aria-label="'+t('메인 채팅 메시지','Main chat message')+'" placeholder="'+t('메시지를 입력합니다...','Type a message...')+'"></textarea>'+(restore&&s.dock==='right'?panel():'')+'<span class="kg-rp-send" aria-hidden="true">▶</span></div>'}
 function openControl(){return '<div class="kg-open-control">'+B('open-panel','🐕 '+t('콩고물 톡','Konggomul Talk'),'primary')+'</div>'}
 function stage(){
  if(s.closed&&s.dock==='floating')return '<div class="kg-stage kg-closed-control">'+openControl()+'</div>';
  const isDock=s.dock!=='floating',restore=s.collapsed&&isDock&&!s.closed;
  const story='<div class="kg-rp"><div class="kg-rp-speaker">'+avatar('remus')+'<strong>'+E(person('remus').name)+'</strong></div><p><em>'+t('리무스는 읽던 책을 덮고 차를 한 모금 마셨다.','Remus closed his book and took a sip of tea.')+'</em></p><p>'+t('“오늘은 무슨 이야기를 하고 싶어?”','“What would you like to talk about today?”')+'</p></div>';
  const extMenu=s.menu==='extension'?'<div class="kg-extension-menu">'+B('open-panel','🐕 '+t('콩고물 톡','Konggomul Talk'),'wide')+'</div>':'';
  let f=restore?'':panel();
  return '<div class="kg-stage '+(isDock?'docked':'floating')+' '+(s.closed?'closed':'')+' '+(s.scrollbar?'fixed-scrollbar':'')+'">'+(isDock?'<div class="kg-rp-host">'+story+(s.position==='above'?f+rpInput(restore):rpInput(restore)+f)+'</div>':f)+extMenu+'</div>';
 }
 function draw({scroll=false}={}){
  const prev=root.querySelector('.kg-messages'),scrollTop=prev?.scrollTop||0,prevFrame=root.querySelector('.kg-frame'),prevContent=root.querySelector('.kg-content'),same=prevFrame?.dataset.screen===s.screen,contentTop=same?prevContent?.scrollTop||0:0;
  const focused=document.activeElement,focusField=root.contains(focused)&&focused.matches('textarea,input:not([type=checkbox],[type=range])')?focused.dataset.scField:null,caret=focusField?focused.selectionStart:null;
  const wasModal=!!root.querySelector('.kg-modal');
 root.querySelectorAll('details[data-advanced]').forEach(d=>{if(d.open)s.openSections.add(d.dataset.advanced);else s.openSections.delete(d.dataset.advanced)});
  const showGlobal=id==='dock'||id==='cleanup'||s.screen==='global';
  root.innerHTML='<div class="kg-workspace">'+(showGlobal?globalSettings():'')+noticeBox()+(s.screen==='global'?'':stage())+(s.modal?'<div class="kg-modal-wrap">'+modalContent()+'</div>':'')+'</div>';
  if(id==='dock')root.querySelector('.kg-stage')?.classList.add('kg-dock-demo');
  const content=root.querySelector('.kg-content');if(content&&same)content.scrollTop=contentTop;
  const msgs=root.querySelector('.kg-messages');if(msgs)msgs.scrollTop=scroll?msgs.scrollHeight:scrollTop;
  if(s.modal&&!wasModal){const dialog=root.querySelector('.kg-modal');dialog?.scrollIntoView({block:'nearest'});dialog?.querySelector('input[type=text],textarea')?.focus({preventScroll:true})}
  else if(focusField&&same&&!s.modal){const input=root.querySelector('[data-sc-field="'+focusField+'"]');if(input){input.focus({preventScroll:true});try{if(caret!==null)input.setSelectionRange(caret,caret)}catch{}}}
 }
 function create(k,members=['remus'],nm=''){
  if(s.editingMode){let r=s.rooms.find(x=>x.id===s.target);if(r){r.mode=k;s.active=r.id;s.editingMode=false;s.screen='chat';say('이 방의 모드를 변경했습니다. 이전 기록은 유지합니다.','Changed the room role. Existing history is retained.');draw({scroll:true});return}}
  let r={id:s.next++,title:nm|| (k==='guestOoc'?person(members[0]).short+' / '+mode(k)[2]:mode(k)[2]),mode:k,members:[...members],pin:false,last:++s.tick,msg:initialMessages(k,members[0],members),rp:'current'};
  s.rooms.unshift(r);s.active=r.id;s.screen='chat';s.menu='';s.draft='';s.quote=null;s.roombar=false;s.roomList=false;s.editingMode=false;s.editingGroup=false;
  say(k==='guestOoc'?t('게스트 '+person(members[0]).short+'의 1:1 방을 열었습니다.','Opened a private room with '+person(members[0]).short+'.'):t(mode(k)[2]+' 방을 만들었습니다.','Created a '+mode(k)[2]+' room.'),k==='guestOoc'?'Opened a private guest room.':'Created a '+mode(k)[2]+' room.');draw({scroll:true});
 }
 function stopGen(clear=true){clearTimeout(s.timer);s.timer=null;if(clear)s.pending=[];s.generating=false}
 function takePending(all=false){
  if(!s.generating)return;
  if(all){room().msg.push(...s.pending);s.pending=[];stopGen();say('남은 발언을 모두 표시했습니다.','Displayed all remaining contributions.');draw({scroll:true});return}
  if(s.pending.length)room().msg.push(s.pending.shift());
  if(s.pending.length){draw({scroll:true});s.timer=setTimeout(()=>takePending(),1100)}else{stopGen();say('답변 표시가 끝났습니다.','Reply finished.');draw({scroll:true})}
 }
 function makeReply(r,input,regen=false){
  let q=input.toLowerCase(),ooc=/^\s*ooc:/i.test(input),variant=regen?1:r.msg.length%2;
  if(r.mode==='groupTalk'){
    let lines={remus:L('일단 차를 한 잔 마시고 생각하자. 제임스, 네 계획은 대개 너무 거창해.','Let us have some tea first. James, your plans tend to be a bit grand.'),sirius:L('찬성. 차보다는 모험이 더 좋지만 말이지.','Agreed. Although I would prefer an adventure to tea.'),james:L('좋아! 근데 피터 파커, 너 빗자루도 없이 날아다닐 수 있는 거야?','Excellent! Peter Parker, can you fly without a broom?'),peter:L('벽은 잘 타는데 빗자루는 처음입니다. 뉴욕에서는 보통 지하철 타요.','Walls, yes. Brooms are new to me. Back in New York I usually take the subway.')};
    return r.members.map(n=>message(n,lines[n]))
  }
  let who=r.members[0]||'remus',line;
  if(ooc)line=L('OOC: 지금 장면은 리무스가 편하게 마음을 털어놓도록 여지를 주는 쪽입니다.','OOC: The scene leaves Remus room to open up at his own pace.');
  else if(r.mode==='guestOoc'&&who==='sirius')line=L('무니가 그랬다고? 내가 직접 본 건 아니니까 함부로 단정하진 않을게. 그래도 네 얘기는 들어 줄 수 있지.','Moony did that? I did not see it myself, so I will not jump to conclusions. But I can listen.');
  else if(r.mode==='guestOoc'&&who==='peter')line=L('호그와트 상담은 처음인데요. 뉴욕에서 배운 건 일단 상대 얘기를 끝까지 듣는 거였어요.','Hogwarts advice is new to me. In New York I learned to hear people out first.');
  else if(r.mode==='guestOoc'&&who==='james')line=L('좋아, 일단 어떤 일이 있었는지 말해 봐. 직접 겪지 않은 일은 아는 척하지 않을게.','All right, tell me what happened. I will not pretend I was there.');
  else if(r.mode==='rpAssistant')line=L('다음 장면에서는 리무스가 먼저 말을 꺼낼 여유를 주는 편이 자연스러워. 작은 행동 하나로 감정을 보여 주면 좋겠어.','Let Remus speak in his own time. A small gesture could convey the emotion better than a long speech.');
  else if(r.mode==='parallelClassic')line=L('이 장면, 현대판으로 치면 퇴근하고 차 마시다가 서로 눈치 보는 상황이겠네. 다음 화가 궁금해.','In my modern life this would be two people drinking tea after work and trying to read each other. I want to see the next episode.');
  else if(r.mode==='parallel')line=L('고민은 무슨! 당장 가서 말해 버려. 초콜릿은 내가 먹을게.','Why worry? Go say it right now. I will eat the chocolate.');
  else if(q.includes('초콜릿')||q.includes('chocolate'))line=L('초콜릿이라면 조금 남았어. 시리우스가 발견하기 전에 나눠 먹자.','There is a little chocolate left. Let us share it before Sirius discovers it.');
  else line=variant?L('오늘만큼은 천천히 가도 괜찮아. 차가 식기 전에 한 모금 마시자.','We can go slowly today. Take a sip before the tea gets cold.'):L('음, 네 말 무슨 뜻인지 알겠어. 급하게 답을 정하지 말고 조금 쉬어 보자.','Mm, I see what you mean. We need not settle it right away. Let us rest for a moment.');
  if(s.sentences==='1-3'&&r.mode==='kongtalk')line=L(line.ko.split(/(?<=\.)\s/)[0],line.en.split(/(?<=\.)\s/)[0]);
  return [message(who,line)];
 }
 function send(){let r=room(),input=s.draft.trim();if(!r||s.screen!=='chat')return;
  if(s.generating){if(r.mode!=='groupTalk'||!input){stopGen();say('예시 답변 표시를 중지했습니다.','Stopped the sample reply.');draw({scroll:true});return}stopGen()}
  if(s.profile==='missing'){say('선택한 연결 프로필이 없습니다. 다른 연결로 자동 전환하지 않습니다.','The selected connection profile is missing. No automatic fallback is used.');draw();return}
  if(input){r.msg.push(message('me',L(input,input)));r.last=++s.tick}
  s.draft='';s.quote=null;s.menu='';s.pending=makeReply(r,input);s.generating=true;say(r.mode==='groupTalk'?'그룹 전체 답변을 한 번에 생성한 예시입니다. 발언이 순서대로 표시됩니다.':input?'미리 준비한 역할별 예시 답변을 표시합니다.':'직전 대화를 이어 말하는 예시입니다.',r.mode==='groupTalk'?'A prepared group response is displayed one contribution at a time.':'A prepared sample reply is shown.');draw({scroll:true});
  s.timer=setTimeout(()=>takePending(),r.mode==='groupTalk'?900:650);
 }
 function scopeName(){return s.scope==='guest'?t('게스트톡 전체','All Guest Talk'):s.scope==='group'?t('그룹톡 전체','All Group Talk'):t('현재 RP 캐릭터 / 리무스','Current RP character / Remus')}
 function inScope(r,scope){return scope==='all'||(scope==='guest'?r.mode==='guestOoc':scope==='group'?r.mode==='groupTalk':!['guestOoc','groupTalk'].includes(r.mode))}
 function ensureDefault(){if(!s.rooms.some(r=>!['guestOoc','groupTalk'].includes(r.mode)))s.rooms.push({id:s.next++,title:t('콩톡','Kongtalk'),mode:'kongtalk',members:['remus'],pin:false,last:0,msg:[],transient:true});if(!s.rooms.some(x=>x.id===s.active))s.active=s.rooms[0].id;}
 async function copyText(text){try{await navigator.clipboard.writeText(text);say('클립보드에 복사했습니다.','Copied to clipboard.')}catch{say('복사 권한을 사용할 수 없습니다. 텍스트를 직접 선택해 복사하십시오.','Clipboard unavailable. Select and copy the text manually.')}draw()}
 function confirmModal(){let m=s.modal;if(!m)return;
  if(m.type==='rename'){let r=s.rooms.find(x=>x.id===m.id);if(r&&m.value.trim()){r.title=m.value.trim().slice(0,90);say('방 이름을 변경했습니다.','Renamed the room.')}}
  else if(m.type==='edit'){let r=room(),msg=r.msg[m.i];if(msg&&m.value.trim()){let v=L(m.value,m.value);if(msg.who==='me'||r.mode==='groupTalk'){msg.versions[msg.index]=v}else{msg.versions.push(v);msg.index=msg.versions.length-1;}say('수정한 메시지를 저장했습니다.','Saved the edited message.')}}
  else if(m.type==='room-delete'){stopGen();s.rooms=s.rooms.filter(x=>x.id!==m.id);ensureDefault();s.screen='home';say('방을 삭제했습니다.','Deleted the room.')}
  else if(m.type==='msg-delete'){room().msg.splice(m.i,1);say('메시지를 삭제했습니다.','Deleted the message.')}
  else if(m.type==='data'){if(m.action==='reset'){s.rooms=s.rooms.filter(r=>!inScope(r,s.scope));ensureDefault();say('선택 범위의 예시 데이터만 초기화했습니다.','Reset sample data in the selected scope.')}else if(m.action==='import'){s.rooms=s.rooms.filter(r=>!inScope(r,s.scope));for(let r of seedRooms().filter(r=>inScope(r,s.scope))){r.id=s.next++;s.rooms.push(r)}ensureDefault();say('준비된 예시 데이터를 가져왔습니다. 실제 파일은 읽지 않습니다.','Imported prepared sample data. No real file was read.')}else say('선택 범위의 JSON 내보내기 안내입니다. 실제 파일을 생성하지 않았습니다.','JSON export preview. No file was generated.')}
  else if(m.type==='cleanup-confirm'){if(m.scope==='all'||s.cleanupChar==='remus'){s.rooms=s.rooms.filter(r=>!inScope(r,m.scope==='all'?'all':'character'));ensureDefault();}say('선택 범위의 예시 기록만 삭제했습니다. 실제 서버 기록은 변경되지 않았습니다.','Deleted only the selected sample records. Server records are unchanged.')}
  s.modal=null;s.menu='';draw({scroll:true});
 }
 function openRoomMenu(rid){s.target=Number(rid);s.menu='room';say('방 관리: 이름 변경, 고정, 모드 변경 및 삭제.','Room management: rename, pin, change mode and delete.');draw()}
 function openMessageMenu(i){s.msgTarget=Number(i);s.menu='message';say('메시지 메뉴입니다. 개인톡의 마지막 AI 답변은 다시 생성할 수 있습니다.','Message actions. The latest eligible personal reply can be regenerated.');draw()}
 function act(a){
  let [k,...parts]=a.split(':'),v=parts.join(':'),r=room(),rid=Number(v),target=s.rooms.find(x=>x.id===rid),m=r?.msg[rid];
  if(k==='open-panel'){s.closed=false;s.collapsed=false;s.barOnly=false;s.screen='home';s.menu='';say('홈에서 대화방을 선택하거나 새로운 대화를 만듭니다.','Choose a saved room or create a new conversation at Home.')}
  else if(k==='extension-menu'){s.menu=s.menu==='extension'?'':'extension';}
  else if(k==='open-global'){s.screen='global';s.closed=false;s.menu=''}
  else if(k==='home'){stopGen();s.screen='home';s.search='';s.menu='';s.roomList=false;s.editingMode=false;say('홈으로 돌아왔습니다. 이전 방의 대화는 유지됩니다.','Returned home. Previous room history is retained.')}
  else if(k==='new'){stopGen();s.screen='picker';s.editingMode=false;s.menu='';s.barOnly=false;say('새로운 대화의 역할을 고릅니다.','Choose a role for the new room.')}
  else if(k==='picker-back'){s.screen=s.editingGroup?'settings':'picker';s.editingGroup=false;s.menu=''}
  else if(k==='room'&&target){stopGen();s.active=rid;s.screen='chat';s.menu='';s.roomList=false;s.roombar=false;s.draft='';s.quote=null;say('저장된 '+labelRoom(target)+' 방을 열었습니다.','Opened the saved room.');draw({scroll:true});return}
  else if(k==='room-list'){s.roomList=!s.roomList;s.menu='';say('저장된 방 목록을 '+(s.roomList?'열었습니다.':'닫았습니다.'),s.roomList?'Opened saved rooms.':'Closed saved rooms.')}
  else if(k==='dock-menu'){if(s.screen==='home'){s.dockSearch=!s.dockSearch;if(!s.dockSearch)s.search=''}else{s.screen='home';s.dockSearch=true;stopGen()}s.menu='';say('도킹 홈의 방 목록과 검색을 이용합니다.','Use the docked room list and search.')}
  else if(k==='roombar'){s.roombar=!s.roombar;say(s.roombar?'새 방, 고정, 삭제 버튼을 펼쳤습니다.':'방 관리 버튼을 접었습니다.',s.roombar?'Expanded New, Pin and Delete.':'Collapsed room actions.')}
  else if(k==='min'){s.collapsed=!s.collapsed;s.menu='';say(s.collapsed?'패널을 최소화했습니다. 작은 아이콘을 누르면 이전 방으로 돌아옵니다.':'이전 패널과 방을 복원했습니다.',s.collapsed?'Minimized. Click the small theme icon to restore the room.':'Restored the previous panel and room.')}
  else if(k==='close'){stopGen();s.closed=true;s.collapsed=false;s.menu='';say('패널을 닫았습니다. 확장 메뉴에서 다시 엽니다.','Closed the panel. Reopen from the extensions menu.')}
  else if(k==='settings'){if(s.screen==='settings'){s.screen=s.prior==='home'?'home':'chat';}else{s.prior=s.screen;s.screen='settings';s.setting='common'}s.menu='';s.barOnly=false;say(s.screen==='settings'?'공통 설정과 고급 설정을 변경합니다.':'설정을 닫았습니다.',s.screen==='settings'?'Change common and advanced settings.':'Closed settings.')}
  else if(k==='settings-tab'){s.setting=v;s.menu=''}
  else if(k==='back-settings'){s.screen='chat';s.menu='';say('변경한 설정이 대화창에 반영됩니다.','Settings are applied to the chat window.');draw({scroll:true});return}
  else if(k==='theme'){s.theme=v;say('테마를 '+th()[3]+'로 변경했습니다.','Theme changed to '+th()[3]+'.')}
  else if(k==='mode'){if(s.editingMode)return create(v);if(v==='guestOoc'){s.screen='guest';s.guestSearch='';s.allGuests=false}else if(v==='groupTalk'){s.screen='group';s.groupSearch='';s.members=[];s.groupName=gname;s.editingGroup=false}else return create(v);}
  else if(k==='guest')return create('guestOoc',[v]);
  else if(k==='guest-all'){s.allGuests=!s.allGuests;s.guestSearch=''}
  else if(k==='create-group'){if(s.members.length<2)return;if(s.editingGroup){r.members=s.members.slice();s.screen='settings';s.setting='manage';s.editingGroup=false;say('선택한 참여자를 저장했습니다. 기존 발언 기록은 유지합니다.','Saved participants. Existing messages stay intact.')}else return create('groupTalk',s.members,s.groupName.trim()||gname)}
  else if(k==='edit-members'){s.members=r.members.slice();s.groupSearch='';s.editingGroup=true;s.screen='group'}
  else if(k==='link-rp'){r.rp='current';say('현재 RP를 연결했습니다.','Linked the current RP.')}
  else if(k==='unlink-rp'){r.rp='none';say('RP 연결을 해제했습니다.','Unlinked the RP.')}
  else if(k==='rp-change')s.modal={type:'rp-change'};
  else if(k==='rp-choice'){r.rp=v;s.modal=null;say('예시 참고 맥락을 변경했습니다. 이전 기록은 유지됩니다.','Changed the sample reference context. Previous records remain.')}
  else if(k==='room-pin'&&target){target.pin=!target.pin;s.menu='';say(target.pin?'방을 목록 위에 고정했습니다.':'방 고정을 해제했습니다.',target.pin?'Pinned the room.':'Unpinned the room.')}
  else if(k==='rename'&&target){s.modal={type:'rename',id:rid,value:target.title};s.menu=''}
  else if(k==='change-mode'&&target){s.target=rid;s.editingMode=true;s.screen='picker';s.menu=''}
  else if(k==='room-delete'&&target){s.modal={type:'room-delete',id:rid};s.menu=''}
  else if(k==='msg-copy'&&m){s.menu='';copyText(msgText(m));return}
  else if(k==='msg-reply'&&m){s.quote=msgText(m);s.menu='';say('선택한 메시지를 답장에 연결했습니다.','Quoted the selected message.')}
  else if(k==='quote-clear')s.quote=null;
  else if(k==='msg-edit'&&m&&!s.generating&&!m.start){s.modal={type:'edit',i:rid,value:msgText(m)};s.menu=''}
  else if(k==='msg-regen'&&m&&r.mode!=='groupTalk'&&!s.generating){let next=makeReply(r,'',true)[0];m.versions.push(next.versions[0]);m.index=m.versions.length-1;s.menu='';say('기존 답변을 보존한 채 새 예시 스와이프를 추가했습니다.','Added a sample swipe while preserving the previous reply.')}
  else if(k==='msg-delete'&&m){s.modal={type:'msg-delete',i:rid};s.menu=''}
  else if(k==='swipe-prev'&&m){m.index=Math.max(0,m.index-1);say('이전 답변 버전을 선택했습니다.','Selected the previous reply variant.')}
  else if(k==='swipe-next'&&m){m.index=Math.min(m.versions.length-1,m.index+1);say('다음 답변 버전을 선택했습니다.','Selected the next reply variant.')}
  else if(k==='show-all'){takePending(true);return}
  else if(k==='context-preview'){s.modal={type:'context'}}
  else if(k==='data'){s.modal={type:'data',action:v}}
  else if(k==='cleanup-menu'){s.modal={type:'cleanup'}}
  else if(k==='cleanup'){s.modal={type:'cleanup-confirm',scope:v}}
  else if(k==='debug'){s.modal={type:'debug'}}
  else if(k==='debug-copy'){copyText(s.logs.join('\n'));return}
  else if(k==='modal-confirm'){confirmModal();return}
  else if(k==='modal-cancel'){s.modal=null;s.menu=''}
  else if(k==='clear'){s[v]='';}
  else return;
  draw();
 }
 function updateList(n){let list=root.querySelector(n==='search'?'.kg-room-list':n==='guestSearch'?'.kg-guest-list':'.kg-group-list');if(list)list.innerHTML=n==='search'?homeList():n==='guestSearch'?guestList():groupList()}
 root.addEventListener('click',ev=>{let b=ev.target.closest('[data-sc]');if(!b||b.disabled||suppressClick)return;ev.preventDefault();act(b.dataset.sc)});
 root.addEventListener('submit',ev=>{if(ev.target.matches('.kg-input-row')){ev.preventDefault();send()}});
 root.addEventListener('keydown',ev=>{if(ev.target.dataset.scField==='draft'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing&&s.enter){ev.preventDefault();send()}else if(ev.key==='Escape'&&s.modal){s.modal=null;draw()}else if((ev.key==='ContextMenu'||ev.shiftKey&&ev.key==='F10')){let n=ev.target.closest('[data-room-menu],[data-message-menu]');if(n){ev.preventDefault();n.hasAttribute('data-room-menu')?openRoomMenu(n.dataset.roomMenu):openMessageMenu(n.dataset.messageMenu)}}else if(ev.target.hasAttribute('data-message-menu')&&['Enter',' '].includes(ev.key)){ev.preventDefault();openMessageMenu(ev.target.dataset.messageMenu)}});
 root.addEventListener('contextmenu',ev=>{let n=ev.target.closest('[data-room-menu],[data-message-menu]');if(!n)return;ev.preventDefault();clearTimeout(hold);n.hasAttribute('data-room-menu')?openRoomMenu(n.dataset.roomMenu):openMessageMenu(n.dataset.messageMenu)});
 root.addEventListener('input',ev=>{let x=ev.target,n=x.dataset.scField;if(!n)return;
  if(n==='modalName'||n==='modalText'){if(s.modal)s.modal.value=x.value;return}
  if(n==='voice'){s.voice[currentPerson()]=x.value;return}
  if(['search','guestSearch','groupSearch'].includes(n)){s[n]=x.value;updateList(n);return}
  if(n==='nickname'){let chars=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(x.value)].map(y=>y.segment):Array.from(x.value);s.nickname=chars.slice(0,4).join('');if(x.value!==s.nickname)x.value=s.nickname;root.querySelectorAll('.kg-live-appearance .kg-message.user .kg-message-main>small').forEach(y=>y.textContent=s.nickname||'me');return}
  if(x.type==='checkbox')s[n]=x.checked;
  else if(x.type==='range'){s[n]=Number(x.value);let o=root.querySelector('[data-sc-out="'+n+'"]');if(o)o.textContent=x.value+(n==='avatar'?'px':'');root.querySelectorAll('.kg-live-appearance .kg-avatar').forEach(y=>y.style.setProperty('--kg-avatar',s.avatar+'px'))}
  else if(x.type==='number'){s[n]=x.value===''?s[n]:Number(x.value);if(n==='font')root.querySelectorAll('.kg-live-appearance').forEach(y=>y.style.fontSize=Math.max(10,Math.min(24,s.font))+'px')}
  else s[n]=x.value;
 });
 root.addEventListener('change',ev=>{let x=ev.target,n=x.dataset.scField;
  if(x.dataset.member){let who=x.dataset.member;s.members=x.checked?[...new Set([...s.members,who])]:s.members.filter(z=>z!==who);let count=root.querySelector('.kg-member-count');if(count)count.textContent=s.members.length+' '+t('명 선택 / 최소 2명','selected / at least 2');let submit=root.querySelector('[data-sc="create-group"]');if(submit)submit.disabled=s.members.length<2;return}
  if(!n)return;
  if(x.type==='number'){s[n]=Math.max(Number(x.min),Math.min(Number(x.max),Number(s[n])||Number(x.min)));x.value=s[n]}
  if(n==='dock'){s.x=s.y=0;s.barOnly=false;say(s.dock==='floating'?'플로팅 모드입니다. 상단을 잡아 이동할 수 있습니다.':'도킹 모드입니다. 상단바를 끌어서 높이를 조절합니다.',s.dock==='floating'?'Floating mode. Drag the header to move.':'Docked mode. Drag the header to resize.');draw()}
  else if(n==='position'){s.barOnly=false;say(s.position==='above'?'입력창 위에 도킹했습니다.':'입력창 아래에 도킹했습니다.',s.position==='above'?'Docked above the composer.':'Docked below the composer.');draw()}
  else if(n==='lang'){say('출력 언어를 변경했습니다.','Changed output language.');draw()}
  else if(n==='profile'){say(s.profile==='missing'?'삭제된 프로필은 다른 연결로 자동 전환하지 않습니다.':'연결 프로필 예시 설정을 변경했습니다.',s.profile==='missing'?'A deleted profile does not fall back automatically.':'Changed the sample connection profile.')}
  else if(x.type==='checkbox'){if(n==='enter')say(s.enter?'Enter로 전송합니다.':'Enter는 줄바꿈, 전송 버튼으로만 보냅니다.',s.enter?'Enter sends.':'Enter adds a line; use Send.');if(n==='scrollbar')root.querySelector('.kg-stage')?.classList.toggle('fixed-scrollbar',s.scrollbar)}
  const live=root.querySelector('.kg-feedback');if(live){live.textContent=s.notice||live.textContent;if(s.notice)live.hidden=false;}
 });
 let hold=null,drag=null,suppressClick=false;
 function suppress(){suppressClick=true;setTimeout(()=>suppressClick=false,200)}
 root.addEventListener('pointerdown',ev=>{
  if(ev.button!==0)return;let n=ev.target.closest('[data-room-menu],[data-message-menu]');if(n){const x=ev.clientX,y=ev.clientY;hold=setTimeout(()=>{suppress();n.hasAttribute('data-room-menu')?openRoomMenu(n.dataset.roomMenu):openMessageMenu(n.dataset.messageMenu)},650);drag={kind:'hold',x,y};return}
  let resize=ev.target.closest('[data-resize]'),header=ev.target.closest('[data-drag-header]'),mini=ev.target.closest('[data-drag-mini]');if((header&&!ev.target.closest('button,input,select'))||resize||mini&&s.dock==='floating'){
   const frame=root.querySelector('.kg-frame'),stage=root.querySelector('.kg-stage');if(!stage)return;
   drag={kind:resize?'resize':mini?'mini':s.dock==='floating'?'move':'dock',x:ev.clientX,y:ev.clientY,width:frame?.offsetWidth||375,height:frame?.querySelector('.kg-content')?.offsetHeight||s.height,ox:s.x,oy:s.y,dh:s.dockHeight,frame,stage,el:resize||header||mini,pointer:ev.pointerId};
   try{drag.el.setPointerCapture(ev.pointerId)}catch{}
  }
 });
 root.addEventListener('pointermove',ev=>{if(!drag)return;let dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(drag.kind==='hold'){if(Math.hypot(dx,dy)>10){clearTimeout(hold);drag=null}return}if(Math.hypot(dx,dy)<5&&!drag.moved)return;drag.moved=true;ev.preventDefault();
  if(drag.kind==='resize'){s.width=Math.max(240,Math.min(drag.stage.clientWidth-18,drag.width+dx));s.height=Math.max(130,Math.min(430,drag.height+dy));drag.frame.style.setProperty('--kg-width',s.width+'px');drag.frame.style.setProperty('--kg-height',s.height+'px')}
  else if(drag.kind==='dock'){s.dockHeight=Math.max(30,Math.min(370,drag.dh-dy));s.barOnly=s.dockHeight<38;drag.frame.style.setProperty('--kg-dock-height',s.dockHeight+'px');let content=drag.frame.querySelector('.kg-content');if(content)content.style.display=s.barOnly?'none':'';}
  else{let lim=Math.max(0,(drag.stage.clientWidth-(drag.frame?.offsetWidth||45))/2-8);s.x=Math.max(-lim,Math.min(lim,drag.ox+dx));s.y=Math.max(0,Math.min(70,drag.oy+dy));if(drag.kind==='mini'){drag.el.style.transform='translate('+s.x+'px,'+s.y+'px)'}else{drag.frame.style.setProperty('--kg-x',s.x+'px');drag.frame.style.setProperty('--kg-y',s.y+'px')}}
 });
 function endDrag(){clearTimeout(hold);hold=null;if(drag&&drag.kind!=='hold'&&drag.moved){let kind=drag.kind;drag=null;suppress();say(kind==='dock'?(s.barOnly?'상단바만 남겼습니다. 위로 끌어서 펼칩니다.':'도킹 높이를 조절했습니다.'):kind==='resize'?'플로팅 패널 크기를 조절했습니다.':'패널 위치를 이동했습니다.',kind==='dock'?'Adjusted the dock height.':kind==='resize'?'Resized the floating panel.':'Moved the panel.');draw();return}drag=null}
 root.addEventListener('pointerup',endDrag);root.addEventListener('pointercancel',endDrag);
 draw({scroll:id!=='message'});
}
document.querySelectorAll('[data-kong-preview]').forEach(preview);
})();
