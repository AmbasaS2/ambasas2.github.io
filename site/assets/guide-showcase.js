(()=>{
'use strict';
const ko=document.documentElement.lang==='ko',t=(k,en)=>ko?k:en;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={home:'<path d="m3 10 9-7 9 7v10h-6v-7H9v7H3z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',pin:'<path d="m15 3 6 6-4 2-2 6-3-3-7 7 4-8-2-2 6-2z"/>',send:'<path d="m3 4 18 8-18 8 3-8-3-8zm3 8h15"/>',back:'<path d="m10 5-7 7 7 7M3 12h18"/>',chev:'<path d="m9 5 7 7-7 7"/>',book:'<path d="M4 4h6l2 2 2-2h6v16h-6l-2 2-2-2H4zM12 6v16"/>',refresh:'<path d="M20 7a9 9 0 1 0 1 9M20 2v5h-5"/>',newmap:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 14h8m-4-4v8"/>',location:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',brain:'<path d="M12 4v16M12 5C9 1 4 4 5 8 1 8 1 14 5 15c-1 5 4 7 7 4m0-14c3-4 8-1 7 3 4 0 4 6 0 7 1 5-4 7-7 4"/>'};
const ico=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.plus)+'</svg>';
const ib=(a,i,l,disabled=false)=>'<button type="button" class="sc-icon" data-sc="'+e(a)+'" aria-label="'+e(l)+'" title="'+e(l)+'"'+(disabled?' disabled':'')+'>'+ico(i)+'</button>';
const btn=(a,l,cls='sc-button',disabled=false)=>'<button type="button" class="'+cls+'" data-sc="'+e(a)+'"'+(disabled?' disabled':'')+'>'+e(l)+'</button>';
const sel=(n,opts,v)=>'<select data-sc-field="'+n+'">'+opts.map(([id,name])=>'<option value="'+e(id)+'"'+(id===v?' selected':'')+'>'+e(name)+'</option>').join('')+'</select>';
const field=(l,c)=>'<label class="sc-field"><span>'+e(l)+'</span>'+c+'</label>';
const check=(n,l,v)=>'<label class="sc-check"><input type="checkbox" data-sc-field="'+n+'"'+(v?' checked':'')+'><span>'+e(l)+'</span></label>';
const themes=[['marauder',"Marauder’s Map"],['shield','S.H.I.E.L.D. Field Locator'],['around','Around']];
const places=[
 ['square',50,49,'🦁',t('그리핀도르 휴게실','Gryffindor common room'),t('리무스와 당신은 벽난로 옆에 있습니다.','Remus and you are beside the fireplace.'),'remus',''],
 ['library',26,24,'📚',t('도서관','Library'),t('금서 구역에서 빌린 책이 반납대에 놓여 있습니다.','A book from the restricted section sits on the return desk.'),'sirius','letter'],
 ['pitch',76,23,'🧹',t('퀴디치 경기장','Quidditch pitch'),t('해가 지기 전에 마지막 연습이 한창입니다.','The last practice is underway before sunset.'),'james','broom'],
 ['owlery',79,73,'🦉',t('부엉이 탑','Owlery'),t('부엉이 한 마리가 발목에 소포를 달고 기다립니다.','An owl waits with a parcel tied to its leg.'),'','parcel'],
 ['court',23,74,'⛲',t('중정','Courtyard'),t('학생들이 회랑에서 저녁 종소리를 기다립니다.','Students wait for the evening bell in the cloisters.'),'',''],
 ['hogsmeade',50,87,'🍺',t('세 빗자루','Three Broomsticks'),t('호그스미드의 여관에 따뜻한 버터맥주 향이 감돕니다.','Warm butterbeer scents the Hogsmeade inn.'),'','']
].map(([id,x,y,icon,name,desc,person,quest])=>({id,x,y,icon,name,desc,person,quest}));
const people={
 remus:{name:t('리무스 루핀','Remus Lupin'),en:'Remus Lupin',at:'square',action:t('벽난로 앞에서 책을 읽는 중','Reading by the fire'),item:t('책, 초콜릿','Book, chocolate'),relation:t('친구','Friend')},
 sirius:{name:t('시리우스 블랙','Sirius Black'),en:'Sirius Black',at:'library',action:t('제한 구역의 책을 슬쩍 확인하는 중','Sneaking a look at a restricted book'),item:t('지팡이, 접힌 편지','Wand, folded letter'),relation:t('마루더즈의 친구','Marauder friend')},
 james:{name:t('제임스 포터','James Potter'),en:'James Potter',at:'pitch',action:t('퀴디치 연습 중','Practicing Quidditch'),item:t('빗자루, 골든 스니치','Broom, Golden Snitch'),relation:t('마루더즈의 친구','Marauder friend')},
 peter:{name:t('피터 파커','Peter Parker'),en:'Peter Parker',at:'owlery',action:t('부엉이에게 거미줄을 설명하려다 포기하는 중','Giving up on explaining web fluid to an owl'),item:t('카메라, 거미줄 발사기','Camera, web shooters'),relation:t('마루더즈의 친구','Marauder friend')}
};
const quests={
 letter:{name:t('주인 없는 편지','The unclaimed letter'),at:'library',desc:t('반납대의 편지에 익숙한 필체가 보입니다.','A familiar hand appears on an unclaimed letter.'),reward:t('편지의 발신자에 대한 단서','A clue to the sender')},
 broom:{name:t('사라진 빗자루','Missing broom'),at:'pitch',desc:t('예비 빗자루가 보관함에서 사라졌습니다.','A spare broom is missing from the locker.'),reward:t('제임스의 도움','James’s help')},
 parcel:{name:t('부엉이의 소포','The owl’s parcel'),at:'owlery',desc:t('수신인 없이 도착한 소포가 있습니다.','A parcel arrived without a recipient.'),reward:t('소포의 정체','The parcel’s identity')}
};
const finds={
 envelope:{name:t('봉인된 편지','Sealed letter'),icon:'✉️',at:'library',x:39,y:36,evidence:t('추정','Inference'),desc:t('책 사이에 붉은 밀랍으로 봉인된 편지가 보입니다.','A red-wax sealed letter peeks out of a book.'),change:t('누군가 책을 가져가면 편지도 사라질 수 있습니다.','The letter may disappear if someone takes the book.'),act:t('발신인을 확인하기','Check the sender')},
 cat:{name:t('회색 고양이','Grey cat'),icon:'🐈',at:'court',x:35,y:69,evidence:t('소문','Rumor'),desc:t('회랑에서 고양이 울음소리가 들렸다는 이야기가 있습니다.','Students report hearing a cat in the cloisters.'),change:t('다른 회랑으로 이동할 수 있습니다.','It may move to another corridor.'),act:t('조용히 따라가기','Follow quietly')},
 camera:{name:t('낡은 카메라','Old camera'),icon:'📷',at:'owlery',x:67,y:66,evidence:t('RP에서 확인','Confirmed in RP'),desc:t('피터가 잠시 내려둔 카메라입니다.','Peter’s camera, set down for a moment.'),change:t('피터가 돌아오면 가져갈 것입니다.','Peter will take it when he returns.'),act:t('피터에게 돌려주기','Return it to Peter')},
 feather:{name:t('은빛 깃털','Silver feather'),icon:'🪶',at:'pitch',x:66,y:35,evidence:t('추정','Inference'),desc:t('관중석 아래 반짝이는 깃털이 있습니다.','A shining feather lies under the stands.'),change:t('바람에 날아갈 수 있습니다.','It might blow away.'),act:t('깃털 살펴보기','Inspect it')}
};
const methods=[['background',t('🪄 배경 반영','🪄 Apply as background')],['character',t('👤 캐릭터에게 반영','👤 Apply to character')],['user',t('🧍 유저에게 반영','🧍 Apply to user')],['notebook',t('📓 수첩에만 수집','📓 Collect in notebook only')],['remove',t('🗑️ 반영 해제','🗑️ Clear application')]];
const method=id=>methods.find(x=>x[0]===id)?.[1]||t('미반영','Not applied');
const place=id=>places.find(x=>x.id===id)||places[0];
const target=id=>{const [k,v]=id.split('/');return k==='quest'?quests[v]:k==='person'?people[v]:k==='find'?finds[v]:place(v)};
const label=id=>target(id)?.name||id;
const act=(a,l,pressed)=>'<button type="button" data-sc="'+e(a)+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+e(l)+'</button>';
const row=(a,title,sub='')=>'<button type="button" class="mp-record" data-sc="'+e(a)+'"><span>'+e(title)+'</span><small>'+e(sub)+'</small></button>';
const block=(title,desc)=>'<div class="mp-block"><small>'+e(title)+'</small><p>'+e(desc)+'</p></div>';
const empty=()=>'<p class="sc-empty">'+t('기록이 없습니다.','No records.')+'</p>';
const opts=(items)=>items.map(([a,b])=>[a,b]);
function map(root){
 const preset=root.dataset.mapPreview||'quick';
 const focused=['location','person','quests','apply','search-person','search-place','notebook','tracking','toolbar'].includes(preset);
 const s={theme:'marauder',mode:'basic',font:13,profile:'main',current:'square',selected:'square',view:'location',person:'sirius',find:'envelope',apply:'place/library',returnView:'location',records:{},track:{},history:[],shown:['remus','sirius','james'],positions:{},discoveries:['envelope'],hidden:[],showPeople:true,showFinds:true,searchKind:'person',query:'',results:[],time:18,rev:0,placeRev:{},prev:null,notice:'',modal:'',stage:'board',saved:true,auth:false,route:false,historyOpen:false,height:0,markers:false,debug:false,cleanup:'remus',includeQuest:false,active:true,searchPlaces:[],boardOpen:false};
 const snap=()=>({time:s.time,rev:s.rev,placeRev:{...s.placeRev},selected:s.selected,discoveries:[...s.discoveries],hidden:[...s.hidden],shown:[...s.shown],positions:{...s.positions}});
 const setNotice=(a,b)=>s.notice=t(a,b);
 const tell=msg=>s.notice=msg;
 const record=(id,m)=>{if(m==='remove')delete s.records[id];else s.records[id]=m;};
 const savedRecords=()=>{s.records={'place/library':'notebook','quest/broom':'background','find/envelope':'character'};s.history=['peter'];s.track.peter=['court','owlery'];s.shown.push('peter')};
 if(preset==='opening')s.stage='menu';
 if(preset==='toolbar')s.prev={...snap(),time:17};
 if(preset==='location')s.selected='library';
 if(preset==='person'){s.selected='library';s.view='person'}
 if(preset==='quests')s.view='quests';
 if(preset==='apply'){s.selected='library';s.view='apply';s.returnView='location'}
 if(preset==='discover'){s.discoveries=[]}
 if(preset==='search-person'){s.view='search';s.query=t('피터 파커','Peter Parker')}
 if(preset==='search-place'){s.view='search';s.searchKind='place';s.query=t('맛집','Food')}
 if(['notebook','tracking','cleanup'].includes(preset)){savedRecords();s.view=preset==='tracking'?'tracking':'notebook';s.person='peter'}
 if(preset==='recovery'){s.selected='library';s.prev={...snap(),time:17}}
 const personAt=id=>s.positions[id]||people[id].at;
 const themeName=()=>themes.find(x=>x[0]===s.theme)[1];
 const searchTitle=()=>s.searchKind==='person'?t('인물 찾기','Find person'):t('장소 찾기','Find place');
 const trackPerson=id=>{if(!s.track[id])s.track[id]=[personAt(id)];};
 function heading(title,icon,back=true,extra=''){return '<div class="mp-detail-head"><strong>'+icon+' '+e(title)+'</strong><div class="sc-tools">'+extra+(back?ib('back','back',t('장소로 돌아가기','Back to location')):'')+'</div></div>'}
 const actions=(...buttons)=>'<div class="mg-actions">'+buttons.join('')+'</div>';
 const applyButton=id=>btn('applymenu:'+id,t('반영','Apply'),'mp-primary');
 const statuses=id=>s.records[id]?'<p class="mp-status">'+e(method(s.records[id]))+'</p>':'';
 function questCard(id){let q=quests[id];return '<div class="mp-quest"><small>✨ '+e(t('퀘스트','Quest'))+'</small><strong>'+e(q.name)+'</strong>'+block(t('현재 상황','Situation'),q.desc)+block(t('예상 보상','Possible reward'),q.reward)+actions(act('place:'+q.at,place(q.at).name),act('applymenu:quest/'+id,method(s.records['quest/'+id])===t('미반영','Not applied')?t('반영','Apply'):method(s.records['quest/'+id])))+'</div>'}
 function personCard(id){const p=people[id];return heading(p.name,'👣',true,ib('person-refresh','refresh',t('상세 다시 확인','Refresh details')))+block(t('현재 위치','Current location'),place(personAt(id)).name)+block(t('현재 행동','Current activity'),p.action)+block(t('관계','Relationship'),p.relation)+block(t('소지품','Items'),p.item)+actions(act('showperson:'+id,t('지도에 표시','Show on map')),act('track:'+id,s.track[id]?t('추적 중','Tracking'):t('추적','Track')))+statuses('person/'+id)+applyButton('person/'+id)}
 function detail(){
  const x=place(s.selected);
  if(s.view==='person')return personCard(s.person);
  if(s.view==='discovery'){const f=finds[s.find];return heading(f.name,f.icon)+block(t('근거 수준','Evidence'),f.evidence)+block(t('현재 상태','Current state'),f.desc)+block(t('그대로 두면','If left alone'),f.change)+block(t('해볼 수 있는 행동','Possible action'),f.act)+statuses('find/'+s.find)+applyButton('find/'+s.find)+actions(act('hidefind:'+s.find,t('현재 지도에서 숨기기','Hide from this map')))}
  if(s.view==='search')return heading(t('검색','Search'),'⌕')+actions(act('searchkind:person',t('인물 찾기','Find person'),s.searchKind==='person'),act('searchkind:place',t('장소 찾기','Find place'),s.searchKind==='place'))+(s.searchKind==='place'?actions(...[[t('맛집','Food'),'food'],[t('데이트 명소','Date spots'),'date'],[t('요즘 핫플레이스','Popular spots'),'popular'],[t('산책 코스','Walks'),'walk']].map(([n,id])=>act('category:'+id,n))):'')+'<form class="mg-search-form"><input class="mp-search" data-sc-field="query" value="'+e(s.query)+'" placeholder="'+e(searchTitle())+'" aria-label="'+e(searchTitle())+'"><button type="submit">'+e(t('검색','Search'))+'</button></form>'+(s.results.length?s.results.map(id=>row('result:'+id,label(id),id.startsWith('person/')?place(personAt(id.split('/')[1])).name:t('장소 추천','Place recommendation'))).join(''):s.notice?'<p class="mp-notice">'+e(s.notice)+'</p>':'');
  if(s.view==='place-result'){return heading(x.name,x.icon)+block(t('장소 소개','About this place'),x.desc)+block(t('가능한 장면','Possible scene'),t('친구와 들러 이야기를 나누거나 주변 사건을 확인합니다.','Stop by with a friend and discover nearby events.'))+actions(act('place:'+x.id,t('지도에서 보기','View on map')),act('collect-place:'+x.id,t('수첩에 수집','Collect in notebook')))+applyButton('place/'+x.id)}
  if(s.view==='notebook')return heading(t('수첩','Notebook'),'📖')+actions(act('notebook',t('수집 및 반영','Collected and applied'),true),act('tracking',t('추적 인물','Tracked people')),act('history',t('검색 기록','Search history')))+(Object.keys(s.records).length?Object.keys(s.records).map(id=>row('record:'+id,label(id),method(s.records[id]))).join(''):empty());
  if(s.view==='record'){let id=s.apply;return heading(label(id),'📓')+block(t('현재 반영 방식','Application'),method(s.records[id]))+applyButton(id)+actions(act('delete-record:'+id,t('수첩에서 삭제','Delete from notebook')),act('notebook',t('목록으로','Back to list')))}
  if(s.view==='history')return heading(t('검색 기록','Search history'),'⌕')+actions(act('notebook',t('수첩','Notebook')),act('tracking',t('추적 인물','Tracked people')))+(s.history.length?s.history.map(id=>row('person:'+id,people[id].name,place(personAt(id)).name)).join(''):empty());
  if(s.view==='tracking'){const ids=Object.keys(s.track),id=ids.includes(s.person)?s.person:ids[0];return heading(t('추적 인물','Tracked people'),'👣')+actions(act('notebook',t('수첩','Notebook')),act('history',t('검색 기록','Search history')))+(id?ids.map(p=>row('tracked:'+p,people[p].name,place(personAt(p)).name)).join('')+block(people[id].name,place(personAt(id)).name)+actions(act('track-refresh:'+id,t('지금 어디 있지?','Where are they now?')),act('track-history',t('이전 동선','Previous movements'),s.historyOpen),act('route',t('동선 지도 보기','View route map'),s.route),act('untrack:'+id,t('추적 해제','Stop tracking')))+(s.historyOpen?s.track[id].map((p,i)=>'<div class="mp-block">'+e((17+i)+':30 · '+place(p).name)+'</div>').join(''):'')+(s.route?'<p class="mp-notice">'+t('실선: 확인된 기록 / 점선: 추정 포함','Solid: high confidence / dashed: includes estimates')+'</p>':''):empty())}
  if(s.view==='memory')return heading(t('지도 메모리','Map memory'),'▤')+block(t('현재 위치','Current location'),place(s.current).name)+block(t('저장된 장소','Saved locations'),places.length+'')+block(t('퀘스트','Quests'),Object.keys(quests).length+'')+block(t('RP 반영','Applied to RP'),Object.keys(s.records).filter(k=>s.records[k]!=='notebook').map(label).join(', ')||t('없음','None'))+block(t('수첩에만 수집','Notebook only'),Object.keys(s.records).filter(k=>s.records[k]==='notebook').map(label).join(', ')||t('없음','None'));
  if(s.view==='quests')return heading(t('퀘스트','Quests'),'✨')+Object.keys(quests).map(questCard).join('');
  if(s.view==='apply')return heading(t('반영 방식','Application method'),'📖')+'<div class="mp-block"><strong>'+e(label(s.apply))+'</strong></div><div class="mp-apply">'+methods.map(([id,n])=>act('apply:'+id,n,s.records[s.apply]===id)).join('')+'</div>'+(s.apply.startsWith('place/')&&place(s.apply.split('/')[1]).quest?check('includeQuest',t('연결 퀘스트도 함께 수집','Collect linked quest too'),s.includeQuest):'')+'<p class="mp-notice">'+t('수첩에만 수집하면 RP에 주입되지 않습니다.','Notebook-only entries are not injected into RP.')+'</p>';
  return heading(x.name,x.icon,false,ib('localrefresh','refresh',t('이 장소만 새로고침','Refresh this location')))+block(t('현재 상황','Situation'),x.desc+(s.placeRev[x.id]?t(' 방금 상황을 다시 확인했습니다.',' The situation has just been refreshed.'):''))+ '<div class="mp-block"><small>'+t('주변 인물','People nearby')+'</small>'+s.shown.filter(id=>personAt(id)===x.id).map(id=>row('person:'+id,people[id].name,people[id].action)).join('')+(s.shown.some(id=>personAt(id)===x.id)?'':e(t('확인된 인물 없음','No visible people')))+'</div>'+(x.quest?questCard(x.quest):'')+statuses('place/'+x.id)+applyButton('place/'+x.id)
 }
 const selectTheme=()=>field(t('지도 테마','Map theme'),sel('theme',themes,s.theme));
 const budget=()=>s.mode==='economy'?t('장소 4~7개 / 퀘스트 2~3개 · 지도 4,000 / 탐색 2,500 / 인물 1,500 토큰','4–7 locations / 2–3 quests · Map 4,000 / Explore 2,500 / Person 1,500 tokens'):t('장소 6~9개 / 퀘스트 3~5개 · 지도 8,000 / 탐색 5,000 / 인물 2,500 토큰','6–9 locations / 3–5 quests · Map 8,000 / Explore 5,000 / Person 2,500 tokens');
 const settings=()=>'<div class="sc-footer mg-settings" data-map-common><div class="sc-field"><div class="ag-preview-settings-heading"><span>'+e(t('연결 프로필','Connection profile'))+'</span>'+previewHelpButton('map-settings')+'</div>'+sel('profile',[['main',t('메인 API','Main API')],['separate',t('별도 연결 프로필','Separate connection profile')]],s.profile).replace('<select ','<select aria-label="'+e(t('연결 프로필','Connection profile'))+'" ')+'</div>'+selectTheme()+field(t('출력 모드','Output mode'),sel('mode',[['basic',t('기본','Basic')],['economy',t('절약','Saver')]],s.mode))+field(t('지도 글씨 크기','Map font size'),'<input type="range" min="10" max="24" value="'+s.font+'" data-sc-field="font" aria-label="'+t('지도 글씨 크기','Map font size')+'"><output class="mp-font-output">'+s.font+'px</output>')+'<small class="mp-budget">'+budget()+'</small></div>';
 const header=()=>'<div class="mp-header"><div><strong>'+e(themeName())+'</strong><small>'+t('호그와트','Hogwarts')+' / '+s.time+':30'+(s.theme==='shield'?' · '+t('마지막 확인','Last scan')+' '+s.time+':30':'')+'</small></div>'+ib('close','close',t('닫기','Close'))+'</div>';
 const exploreLabel=()=>s.theme==='marauder'?'🪄 Revelio':s.theme==='shield'?t('📡 주변 상황 탐색','📡 Nearby Scan'):t('🔎 주변 탐색','🔎 Explore nearby');
 function routeSvg(){if(!s.route||!s.track[s.person])return '';let pts=s.track[s.person].map(place);return '<svg class="mg-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+pts.slice(1).map((p,i)=>'<line x1="'+pts[i].x+'" y1="'+pts[i].y+'" x2="'+p.x+'" y2="'+p.y+'" '+(i%2===0?'stroke-dasharray="2 2"':'')+'/>').join('')+'</svg>'}
 const toolbar=()=>'<div class="sc-tools mg-toolbar">'+ib('refresh','refresh',t('이어서 갱신','Continue and refresh'))+ib('fresh','newmap',t('새 지도 생성','Generate fresh map'))+ib('restore','back',t('직전 지도 복구','Restore previous map'),!s.prev)+ib('search','search',t('검색','Search'))+ib('notebook','book',t('수첩','Notebook'))+ib('memory','brain',t('지도 메모리','Map memory'))+previewHelpButton('map')+'</div>';
 function board(){
  const prefix='../assets/map-preview/';
  const markers=places.map(x=>'<button type="button" class="mp-marker '+(x.id===s.current?'current ':'')+(x.id===s.selected?'selected':'')+'" style="left:'+x.x+'%;top:'+x.y+'%" data-sc="place:'+x.id+'" aria-pressed="'+(s.selected===x.id)+'"><span class="mp-marker-icon">'+x.icon+(x.quest?'<small>1</small>':'')+'</span><span>'+e(x.name)+'</span></button>').join('');
  const persons=s.showPeople?s.shown.map((id,i)=>{const x=place(personAt(id));return '<button type="button" class="mp-person" data-sc="person:'+id+'" style="left:'+Math.min(x.x+9,88)+'%;top:'+Math.max(x.y-12-i%2*2,11)+'%" aria-label="'+e(people[id].name)+'"><span aria-hidden="true">'+(s.theme==='marauder'?'👣':s.theme==='shield'?'◉':'📍')+'</span><small>'+e(people[id].name)+'</small></button>'}).join(''):'';
  const visibleFinds=s.discoveries.filter(id=>!s.hidden.includes(id));
  const discovered=s.showFinds?visibleFinds.map(id=>{const x=finds[id];return '<button type="button" class="mp-discovery" data-sc="find:'+id+'" style="left:'+x.x+'%;top:'+x.y+'%" aria-label="'+e(x.name)+'">'+x.icon+'</button>'}).join(''):'';
  const tools=toolbar();
  return header()+'<p class="mp-summary">'+e(t('저녁 무렵, 리무스와 당신은 그리핀도르 휴게실에 있습니다.','Early evening. Remus and you are in the Gryffindor common room.'))+'</p>'+tools+(s.modal==='fresh'?confirmation():'')+(s.notice?'<p class="mg-live" role="status">'+e(s.notice)+'</p>':'')+'<div class="mp-layout"><div class="mp-map-column"><div class="mp-canvas" style="background-image:url('+prefix+s.theme+'.svg)'+(s.height?';height:'+s.height+'px;aspect-ratio:auto':'')+'">'+routeSvg()+markers+persons+discovered+'<button type="button" class="mg-explore" data-sc="explore">'+e(exploreLabel())+'</button></div><button type="button" class="mg-resize" data-sc="resize" aria-label="'+t('지도판 높이 조절','Resize map board')+'">━━━━</button><div class="mp-filters">'+act('people',t('인물','People')+' '+s.shown.length,s.showPeople)+act('discoveries',t('발견','Discoveries')+' '+visibleFinds.length,s.showFinds)+act('quests',t('퀘스트','Quests')+' '+Object.keys(quests).length,s.view==='quests')+act('current',t('현재 위치','Current location'))+act('markers',t('표식 목록','Marker list'),s.markers)+'</div>'+(s.markers?'<div class="mg-marker-list">'+(s.showPeople?s.shown.map(id=>row('person:'+id,people[id].name,place(personAt(id)).name)).join(''):'')+(s.showFinds?visibleFinds.map(id=>row('find:'+id,finds[id].name,finds[id].icon)).join(''):'')+'</div>':'')+'</div><div class="mp-detail">'+detail()+'</div></div>';
 }
 function start(){
  if(s.stage==='menu')return '<div class="mg-menu"><strong>'+t('확장 메뉴','Extensions')+'</strong>'+btn('open',t('🗺️ 지도','🗺️ Map'),'mp-primary')+'</div>';
  let text=s.theme==='marauder'?t('나는 엄숙히 선언합니다. 못된 짓을 꾸미고 있음을.','I solemnly swear that I am up to no good.'):s.theme==='shield'?(s.auth?(s.saved?t('기록 복원','Restore records'):t('신호망 접속','Connect signal network')):t('보안 인증','Security authentication')):t('지도 열기','Open map');
  return header()+'<div class="mg-opening"><strong>'+e(themeName())+'</strong>'+btn('launch',text,'mp-primary')+'</div>';
 }
 const confirmation=()=>s.modal?'<div class="mg-dialog" role="group" aria-label="'+e(t('확인','Confirm'))+'"><strong>'+e(s.modal==='fresh'?t('새 지도를 생성할까요?','Generate a fresh map?'):t('캐릭터 공용 지도 데이터를 정리할까요?','Clear character-shared map data?'))+'</strong><p>'+e(s.modal==='fresh'?t('수첩과 반영 정보는 유지됩니다. 직전 지도는 한 번 복구할 수 있습니다.','Notebook and application remain. You can restore the previous map once.'):t('선택 캐릭터의 수첩, 반영, 추적과 검색 기록만 정리합니다. 현재·직전 지도와 발견 표식은 남습니다.','Clear notebook, application, tracking and search history for the chosen character. Current and previous maps and discovery markers remain.'))+'</p>'+actions(act('cancel',t('취소','Cancel')),act('confirm',t('확인','Confirm')))+'</div>':'';
 function draw(){
  const active=document.activeElement?.closest?.('[data-sc]');const focus=active&&root.contains(active)?active.dataset.sc:null;
  const log=s.debug?'<div class="mg-dialog"><strong>'+t('디버그 로그','Debug logs')+'</strong><pre>'+e(t('[지도] 저장된 지도 열기\n[지도] 수첩 기록 확인','[Map] Open saved map\n[Map] Inspect notebook records'))+'</pre>'+actions(act('copylog',t('로그 복사','Copy log')),act('debug-close',t('닫기','Close')))+(s.notice?'<p>'+e(s.notice)+'</p>':'')+'</div>':'';
  const notice=s.notice?'<p class="mg-live" role="status">'+e(s.notice)+'</p>':'';
  const frame=(content,cls='')=>'<div class="mp-frame '+cls+'" data-mp-theme="'+s.theme+'" style="--mp-font:'+s.font+'px">'+content+'</div>';
  if(preset==='settings'){
   // One full settings area. A small real map view can be opened here to
   // compare a theme and font without repeating settings in other panels.
   root.innerHTML=settings()+'<div class="mg-settings-preview-toggle">'+act('toggle-board',s.boardOpen?t('지도 미리보기 닫기','Close map preview'):t('지도 미리보기','Preview map'),s.boardOpen)+'</div>'+frame((s.boardOpen?board(): '<div class="mg-theme-sample"><strong>'+e(themeName())+'</strong><p>'+e(t('그리핀도르 휴게실','Gryffindor common room'))+'</p><small>'+t('현재 상황','Situation')+'</small><p>'+e(place('square').desc)+'</p></div>')+(s.modal==='fresh'?'':confirmation())+log,'mg-setting-sample');
  }else if(preset==='cleanup'){
   const controls='<div class="sc-footer mg-cleanup-controls">'+field(t('정리할 캐릭터','Character to clear'),sel('cleanup',Object.entries(people).map(([id,p])=>[id,p.name]),s.cleanup))+btn('cleanup',t('캐릭터 공용 지도 데이터 정리','Clear character-shared map data'))+btn('debug',t('🐞 디버그 로그','🐞 Debug logs'))+'</div>';
   root.innerHTML=controls+frame(notice+confirmation()+log+(!s.modal&&!s.debug&&!s.notice?'<div class="mg-cleanup-summary">'+t('현재 리무스의 수첩 기록 3개, 추적 인물 1명, 검색 기록 1개가 저장되어 있습니다.','Remus has three notebook records, one tracked person and one search record.')+'</div>':''),'mg-cleanup-result');
  }else if(focused&&!s.boardOpen&&!s.route){
   const top=preset==='toolbar'?toolbar():'<div class="mg-context-tools">'+ib('notebook','book',t('수첩','Notebook'))+ib('toggle-board','location',t('지도판 보기','Show map board'))+'</div>';
   root.innerHTML=frame(top+confirmation()+notice+'<div class="mp-detail">'+detail()+'</div>'+log,'mg-focused-frame');
  }else{
   const opener=preset==='opening'&&s.stage!=='board'?'<div class="sc-footer mg-opening-controls">'+selectTheme()+check('saved',t('저장된 지도 있음','Saved map exists'),s.saved)+'</div>':'';
   const toggle=focused?'<div class="mg-context-tools">'+act('toggle-board',t('상세 화면만 보기','Show details only'))+'</div>':'';
   // The main quick view and board are already complete interactive maps.
   // No settings/footer duplicated beneath them.
   root.innerHTML=opener+frame(toggle+(s.stage==='board'?board():start())+(s.modal==='fresh'&&s.stage==='board'?'':confirmation())+log,focused?'mg-expanded-frame':'');
  }
  if(focus){const next=Array.from(root.querySelectorAll('[data-sc]')).find(b=>b.dataset.sc===focus&&!b.disabled);next?.focus({preventScroll:true})}
 }
 function search(){
  const q=s.query.trim().toLowerCase();s.results=[];
  if(s.searchKind==='person'){
   const ids=Object.keys(people).filter(id=>q&&(people[id].name.toLowerCase().includes(q)||people[id].en.toLowerCase().includes(q)||id.includes(q)));
   s.results=ids.map(id=>'person/'+id);for(const id of ids)if(!s.history.includes(id))s.history.push(id)
  }else{let ids=places.filter(p=>q&&p.name.toLowerCase().includes(q)).map(p=>p.id);if(/맛집|food|데이트|date|핫플|popular/.test(q))ids=['hogsmeade'];if(/산책|walk/.test(q))ids=['court','owlery'];s.results=ids.map(id=>'place/'+id)}
  if(!s.results.length)setNotice('검색 결과가 없습니다. 다른 이름이나 조건을 입력해 보세요.','No results. Try another name or category.');else s.notice='';
 }
 root.addEventListener('submit',ev=>{if(!ev.target.matches('.mg-search-form'))return;ev.preventDefault();search();draw()});
 root.addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-sc]');if(!b||b.disabled||!root.contains(b))return;const [a,v]=b.dataset.sc.split(':');s.notice='';
  if(a==='open'){s.stage='opening';s.auth=false}
  else if(a==='launch'){if(s.theme==='shield'&&!s.auth)s.auth=true;else{s.stage='board';setNotice(s.saved?'저장된 지도를 다시 열었습니다.':'최근 RP를 바탕으로 새 지도를 열었습니다.',s.saved?'Saved map reopened.':'New map opened from recent RP.');s.saved=true}}
  else if(a==='close'){if(focused||preset==='settings'){s.boardOpen=false;s.route=false}else{s.stage='menu';s.auth=false}}
  else if(a==='toggle-board'){s.boardOpen=!s.boardOpen;s.route=false}
  else if(a==='place'){s.selected=v;s.view='location';s.route=false;if(focused&&s.view==='location'&&preset==='search-place')s.boardOpen=true}
  else if(a==='current'){s.selected=s.current;s.view='location';s.route=false}
  else if(a==='people')s.showPeople=!s.showPeople;
  else if(a==='discoveries')s.showFinds=!s.showFinds;
  else if(a==='markers')s.markers=!s.markers;
  else if(a==='resize'){if(ev.detail===0||!s.height)s.height=300;else s.height=s.height===300?390:300}
  else if(a==='search'){s.view='search';s.results=[];setNotice('인물이나 장소를 검색합니다.','Find a person or place.')}
  else if(a==='notebook'){s.view='notebook';setNotice('수집·반영한 정보와 추적 기록을 관리합니다.','Manage collected, applied and tracked information.')}
  else if(a==='memory'){s.view='memory';setNotice('저장된 지도와 반영 상태를 확인합니다.','Inspect the saved map and application status.')}
  else if(['quests','history','tracking'].includes(a))s.view=a;
  else if(a==='back'){s.view='location';s.route=false}
  else if(a==='person'){s.person=v;s.selected=personAt(v);s.view='person';s.route=false}
  else if(a==='person-refresh')setNotice('인물의 현재 위치와 상세를 다시 확인했습니다.','Person details and current location refreshed.');
  else if(a==='find'){s.find=v;s.selected=finds[v].at;s.view='discovery'}
  else if(a==='hidefind'){if(!s.hidden.includes(v))s.hidden.push(v);s.view='location';setNotice('지도 표식만 숨겼습니다. 수첩 기록은 유지됩니다.','Marker hidden. Notebook records are preserved.')}
  else if(a==='explore'){s.discoveries=s.discoveries.includes('cat')?['feather','envelope','camera']:['envelope','cat','camera'];s.hidden=[];s.showFinds=true;s.find=s.discoveries[0];s.view='discovery';setNotice('새 발견물을 지도에 표시했습니다.','New discoveries are marked on the map.')}
  else if(a==='searchkind'){s.searchKind=v;s.query='';s.results=[]}
  else if(a==='category'){s.query={food:t('맛집','Food'),date:t('데이트 명소','Date spots'),popular:t('요즘 핫플레이스','Popular spots'),walk:t('산책 코스','Walks')}[v];search()}
  else if(a==='result'){const [k,id]=v.split('/');if(k==='person'){s.person=id;s.selected=personAt(id);s.view='person'}else{s.selected=id;s.view='place-result'}}
  else if(a==='showperson'){if(!s.shown.includes(v))s.shown.push(v);s.showPeople=true;s.selected=personAt(v);if(focused)s.boardOpen=true;setNotice('지도에 인물 위치를 표시했습니다.','Person location marked on the map.')}
  else if(a==='track'){trackPerson(v);setNotice('수첩의 추적 인물에 추가했습니다.','Added to tracked people in the notebook.')}
  else if(a==='tracked'){s.person=v;s.historyOpen=false;s.route=false}
  else if(a==='untrack'){delete s.track[v];s.route=false;s.historyOpen=false}
  else if(a==='track-refresh'){trackPerson(v);const next=personAt(v)==='owlery'?'court':'owlery';s.positions[v]=next;s.track[v].push(next);s.person=v;s.selected=next;if(!s.shown.includes(v))s.shown.push(v);setNotice('최근 RP 기준 위치와 동선을 갱신했습니다.','Location and movements updated from recent RP.')}
  else if(a==='track-history')s.historyOpen=!s.historyOpen;
  else if(a==='route')s.route=!s.route;
  else if(a==='collect-place'){record('place/'+v,'notebook');setNotice('수첩에 장소를 수집했습니다.','Location collected in notebook.')}
  else if(a==='record'){s.apply=v;s.view='record'}
  else if(a==='delete-record'){delete s.records[v];s.view='notebook'}
  else if(a==='applymenu'){s.apply=v||'place/'+s.selected;s.returnView=s.view;s.view='apply';s.includeQuest=false}
  else if(a==='apply'){record(s.apply,v);if(s.includeQuest&&v==='notebook'&&s.apply.startsWith('place/')){const q=place(s.apply.split('/')[1]).quest;if(q)record('quest/'+q,v)}s.view=s.returnView==='record'?'notebook':s.returnView;tell(method(v))}
  else if(a==='refresh'){s.prev=snap();if(focused)s.boardOpen=true;s.time=(s.time+1)%24;s.rev++;s.view='location';setNotice('기존 지도와 최근 RP를 이어 갱신했습니다.','Continued the map using the existing map and recent RP.')}
  else if(a==='localrefresh'){s.prev=snap();s.placeRev[s.selected]=(s.placeRev[s.selected]||0)+1;setNotice('선택한 장소만 갱신했습니다.','Only the selected location was refreshed.')}
  else if(a==='fresh')s.modal='fresh';
  else if(a==='cleanup')s.modal='cleanup';
  else if(a==='cancel')s.modal='';
  else if(a==='confirm'){if(s.modal==='fresh'){s.prev=snap();if(focused)s.boardOpen=true;s.time=(s.time+1)%24;s.rev++;s.placeRev={};s.discoveries=[];s.hidden=[];s.shown=['remus','sirius','james'];s.selected=s.current;s.view='location';setNotice('새 지도를 생성했습니다. 수첩은 유지됩니다.','Fresh map generated. Notebook preserved.')}else if(s.modal==='cleanup'){if(s.cleanup==='remus'){s.records={};s.track={};s.history=[];s.route=false;}s.view='notebook';tell(people[s.cleanup].name+' · '+t('공용 데이터 정리 완료','Shared data cleared'))}s.modal=''}
  else if(a==='restore'&&s.prev){Object.assign(s,s.prev);if(focused)s.boardOpen=true;s.prev=null;s.view='location';setNotice('직전 지도를 복구했습니다. 수첩은 그대로입니다.','Previous map restored. Notebook unchanged.')}
  else if(a==='debug')s.debug=!s.debug;
  else if(a==='debug-close')s.debug=false;
  else if(a==='copylog'){try{await navigator.clipboard.writeText(root.querySelector('.mg-dialog pre').textContent);setNotice('로그 복사 완료','Log copied')}catch{setNotice('로그를 선택해서 복사해 주세요.','Select and copy the log.')} }
  else return;
  draw()
 });
 root.addEventListener('input',ev=>{const n=ev.target.dataset.scField;if(n==='query')s.query=ev.target.value;else if(n==='font'){s.font=Number(ev.target.value);root.querySelector('.mp-frame').style.setProperty('--mp-font',s.font+'px');root.querySelector('.mp-font-output').textContent=s.font+'px'}});
 root.addEventListener('change',ev=>{const n=ev.target.dataset.scField;if(['theme','mode','profile','cleanup'].includes(n)){s[n]=ev.target.value;if(n==='theme'&&preset==='opening'){s.stage='menu';s.auth=false}draw()}else if(n==='saved'||n==='includeQuest')s[n]=ev.target.checked});
 // Pointer resizing is isolated to this panel; keyboard clicks provide a height toggle.
 root.addEventListener('pointerdown',ev=>{const handle=ev.target.closest('.mg-resize');if(!handle)return;const canvas=root.querySelector('.mp-canvas');if(!canvas)return;const start=ev.clientY,initial=canvas.getBoundingClientRect().height;handle.setPointerCapture(ev.pointerId);let moved=false;const move=e=>{if(Math.abs(e.clientY-start)>4)moved=true;if(moved){s.height=Math.round(Math.max(230,Math.min(540,initial+e.clientY-start)));canvas.style.height=s.height+'px';canvas.style.aspectRatio='auto'}};const end=()=>{handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',end);handle.removeEventListener('pointercancel',end);if(moved)handle.addEventListener('click',e=>e.stopPropagation(),{once:true})};handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end)});
 draw()
}
document.querySelectorAll('[data-map-preview], [data-showcase="map"]').forEach(map);
})();
