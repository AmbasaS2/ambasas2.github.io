(()=>{
'use strict';
const gallery=document.querySelector('.ir-gallery'),data=window.iRiverPalettes;
if(!gallery||!data)return;
const root=document.getElementById('iriver-preview'),ko=document.documentElement.lang==='ko';
const t=(k,en)=>ko?k:en;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors={main_text_color:'SmartThemeBodyColor',italics_text_color:'SmartThemeItalicsColor',underline_text_color:'SmartThemeUnderlineColor',quote_text_color:'SmartThemeQuoteColor',blur_tint_color:'SmartThemeBlurTintColor',chat_tint_color:'SmartThemeChatTintColor',user_mes_blur_tint_color:'SmartThemeUserMesBlurTintColor',bot_mes_blur_tint_color:'SmartThemeBotMesBlurTintColor',shadow_color:'SmartThemeShadowColor',border_color:'SmartThemeBorderColor',surface:'iriver-surface'};
const buttons=[...gallery.querySelectorAll('[data-ir-palette]')];
const base=gallery.dataset.irBase;
const icons={
chat:'<path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8m-8 4h6"/>',
openai:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="9" cy="18" r="2" fill="currentColor"/>',
profiles:'<path d="M8 3v6m8-6v6M6 9h12v4a6 6 0 0 1-12 0zM12 19v3"/>',
format:'<path d="M4 5h16M12 5v15M8 20h8M4 5v3m16-3v3"/>',
user:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"/>',
world:'<path d="M4 4h6l2 2 2-2h6v16h-6l-2 2-2-2H4zM12 6v14"/>',
backgrounds:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 6-5 4 3 3-5 5 7"/>',
extensions:'<path d="M3 7h18v13H3zM3 4h18v3H3zM9 11h6"/>',
characters:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="3"/><path d="M7 18c0-5 10-5 10 0"/>',
send:'<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
edit:'<path d="m14 4 6 6-11 11H3v-6zM12 6l6 6"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
back:'<path d="m15 5-7 7 7 7"/>',
next:'<path d="m9 5 7 7-7 7"/>',
more:'<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>'};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.menu)+'</svg>';
const tabs=[['chat',t('채팅','Chat')],['openai','OpenAI'],['profiles',t('연결 프로필','Connection Profiles')],['format',t('고급 서식','Advanced Formatting')],['user',t('사용자 설정','User Settings')],['world',t('월드 인포','World Info')],['backgrounds',t('배경','Backgrounds')],['extensions',t('확장 관리','Extensions')],['characters',t('캐릭터 관리','Characters')]];
const initial={model:'Example model',temperature:0.8,context:8192,maxTokens:1024,stream:true,profile:'Default',preset:'Default',systemPrompt:'You are {{char}} in a roleplay conversation.',format:'bubblechat',font:90,timestamps:true,avatars:true,ids:true,tokens:true,loreBudget:2048,loreBook:'World',loreManager:false,background:'none',character:'Avery',memory:true,phrase:true,folio:true,kong:true,map:true};
const s={palette:'Plum_Milk',variant:'default',device:'mobile',tab:'chat',draft:'',messages:[],settings:{...initial},menu:false,notice:''};
function select(n,options){return '<select data-ir-field="'+e(n)+'" aria-label="'+e(n)+'">'+options.map(o=>{let [id,l]=Array.isArray(o)?o:[o,o];return '<option value="'+e(id)+'"'+(String(s.settings[n])===String(id)?' selected':'')+'>'+e(l)+'</option>'}).join('')+'</select>'}
function check(n,l){return '<label class="ir-check"><input type="checkbox" data-ir-field="'+e(n)+'"'+(s.settings[n]?' checked':'')+'><span>'+e(l)+'</span></label>'}
function slider(n,min,max,step,unit=''){return '<div class="ir-range"><input type="range" data-ir-field="'+e(n)+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+s.settings[n]+'" aria-label="'+e(n)+'"><output data-ir-out="'+e(n)+'" data-unit="'+e(unit)+'">'+e(s.settings[n]+unit)+'</output></div>'}
function input(n){return '<input type="text" data-ir-field="'+e(n)+'" value="'+e(s.settings[n])+'" aria-label="'+e(n)+'">'}
function field(name,control){return '<label class="ir-field"><span>'+e(name)+'</span><div>'+control+'</div></label>'}
function box(title,content,open=true){return '<details class="ir-drawer"'+(open?' open':'')+'><summary>'+e(title)+'</summary><div class="ir-drawer-content">'+content+'</div></details>'}
function button(a,label,extra=''){return '<button type="button" class="ir-key '+extra+'" data-ir-action="'+e(a)+'">'+e(label)+'</button>'}
function avatar(name,user=false){let color=user?'#917d84':name==='Jamie'?'#657c87':name==='Robin'?'#82755f':'#786784';return '<span class="ir-avatar" aria-hidden="true"><svg viewBox="0 0 64 76"><rect width="64" height="76" rx="3" fill="'+color+'"/><circle cx="32" cy="28" r="14" fill="#ead4c5"/><path d="M18 30C12 7 47 3 46 29l-7-11-14 7z" fill="#4c454b"/><path d="M4 76q2-31 28-29t28 29" fill="#d6c5b9"/><path d="M25 47l7 15 7-15" fill="#f6eee4"/></svg></span>'}
function message(name,isUser,index,body){let o=s.settings;return '<article class="ir-message mes" is_user="'+isUser+'"><div class="ir-mes-avatar mesAvatarWrapper">'+(o.avatars?avatar(name,isUser):'')+(o.ids?'<small>#'+index+'</small>':'')+(o.tokens?'<small>'+ (index===1?102:42)+' t</small>':'')+'</div><div class="mes_block"><div class="ir-name-row ch_name"><strong>'+e(name)+'</strong>'+(o.timestamps?'<small>18:3'+index+'</small>':'')+'<button class="ir-icon ir-message-more" type="button" data-ir-action="message-info" aria-label="'+t('메시지 메뉴','Message menu')+'">'+icon('more')+'</button></div><div class="mes_text">'+body+'</div></div></article>'}
function chat(){
 let name=s.settings.character;
 const first=ko?'<p>창밖으로 빗소리가 들렸다. '+e(name)+'는 읽던 책을 덮고 창가로 시선을 돌렸다.</p><p><q>“오늘은 좀 쉬어. 내일 다시 생각해도 늦지 않아.”</q></p><p><em>그는 잠시 웃었다.</em> <strong>따뜻한 차</strong>를 책상에 내려놓았다.</p>':'<p>Rain tapped against the window. '+e(name)+' closed the book and glanced outside.</p><p><q>“Take it easy today. We can think about it again tomorrow.”</q></p><p><em>He smiled for a moment.</em> A cup of <strong>warm tea</strong> landed on the desk.</p>';
 const second=ko?'<p>나는 찻잔을 받아 들었다.</p><p><q>“그래. 오늘은 아무 생각도 하지 말자.”</q></p>':'<p>I took the cup from his hands.</p><p><q>“All right. Let’s not worry about anything today.”</q></p>';
 let msgs=message(name,false,1,first)+message('You',true,2,second)+s.messages.map((m,i)=>message('You',true,i+3,'<p>'+e(m)+'</p>')).join('');
 return '<div class="ir-chat-head"><strong>'+e(name)+'</strong><small>'+t('예시 RP','Sample RP')+'</small></div><div class="ir-chat '+e(s.settings.format)+'" data-bg="'+e(s.settings.background)+'">'+msgs+'</div><div class="ir-composer">'+(s.menu?'<div class="ir-composer-menu">'+button('reset-chat',t('예시 채팅 초기화','Reset sample chat'))+button('close-menu',t('닫기','Close'))+'</div>':'')+'<div class="ir-composer-tools"><button type="button" class="ir-icon" data-ir-action="menu" aria-label="'+t('메뉴','Menu')+'">'+icon('menu')+'</button><button type="button" class="ir-icon" data-ir-tab="extensions" aria-label="'+t('확장','Extensions')+'">'+icon('extensions')+'</button><span>'+t('입력창','Composer')+'</span></div><div class="ir-composer-row"><textarea rows="2" data-ir-draft aria-label="'+t('예시 메시지','Sample message')+'" placeholder="'+t('메시지를 입력합니다.','Type a sample message.')+'">'+e(s.draft)+'</textarea><button type="button" class="ir-icon ir-send" data-ir-action="send" aria-label="'+t('전송','Send')+'">'+icon('send')+'</button></div></div>';
}
function settings(tab){
 const label=tabs.find(x=>x[0]===tab)?.[1]||'';
 let body='';
 if(tab==='openai')body=box(t('채팅 완성 설정','Chat Completion'),field(t('모델','Model'),select('model',['Example model','Example model 2']))+field(t('Temperature','Temperature'),slider('temperature',0,2,.1))+field(t('최대 컨텍스트','Context size'),slider('context',2048,32768,2048))+field(t('최대 응답 길이','Maximum response length'),slider('maxTokens',128,4096,128))+check('stream',t('스트리밍','Streaming'))+button('sample-save',t('프리셋 저장 예시','Save sample preset')));
 else if(tab==='profiles')body=box(t('연결 프로필','Connection Profiles'),field(t('프로필','Profile'),select('profile',['Default','Sample RP','Sample translation']))+field(t('프리셋 이름','Preset name'),input('preset'))+button('sample-save',t('프로필 저장 예시','Save sample profile'))+'<p class="ir-info">'+t('미리보기에서는 실제 API 연결이나 키 입력이 없습니다.','The preview does not connect to an API or request keys.')+'</p>');
 else if(tab==='format')body=box(t('고급 서식','Advanced Formatting'),field(t('프리셋','Preset'),select('preset',['Default','Sample RP','Sample narrative']))+field(t('시스템 프롬프트','System prompt'),'<textarea rows="3" data-ir-field="systemPrompt">'+e(s.settings.systemPrompt)+'</textarea>')+button('sample-save',t('저장 예시','Save sample')));
 else if(tab==='user')body=box(t('UI 설정','UI Settings'),field(t('글자 크기','Font size'),slider('font',70,140,5,'%'))+field(t('채팅 표시','Chat display'),select('format',[['bubblechat',t('말풍선','Bubble')],['flat',t('기본','Flat')],['document',t('문서','Document')]]))+check('timestamps',t('타임스탬프 표시','Show timestamps'))+check('avatars',t('채팅 아바타 표시','Show avatars'))+check('ids',t('메시지 ID 표시','Show message IDs'))+check('tokens',t('토큰 수 표시','Show token counts'))+button('reset-settings',t('예시 설정 초기화','Reset sample settings')));
 else if(tab==='world')body=box(t('월드 인포 설정','World Info settings'),field(t('활성 로어북','Active lorebook'),select('loreBook',['World','Memory','Nexus']))+field(t('토큰 예산','Token budget'),slider('loreBudget',512,8192,256))+check('loreManager',t('로어북 매니저 화면 예시','Lorebook Manager view example')))+box(t('로어북 항목','Lorebook entries'),'<div class="ir-lore-list '+(s.settings.loreManager?'manager':'')+'">'+['🔵 '+t('현재 관계','Current relationship'),'🟢 '+t('마을 도서관','Village library'),'🔗 '+t('첫 만남','First meeting')].map((n,i)=>'<details class="ir-lore"><summary>'+e(n)+'</summary><p>'+e([t('오랜 친구인 두 사람.','Two longtime friends.'),t('마을 중앙에 위치한 오래된 도서관.','An old library at the center of town.'),t('도서관에서 처음 만났다.','They first met at the library.')][i])+'</p></details>').join('')+'</div>');
 else if(tab==='backgrounds')body=box(t('배경 선택','Background selection'),'<div class="ir-bg-grid">'+[['none',t('없음','None')],['rain',t('비 오는 창가','Rainy window')],['forest',t('숲','Forest')],['night',t('밤','Night')]].map(([id,n])=>'<button type="button" class="ir-bg-tile" data-ir-bg="'+id+'" aria-pressed="'+(s.settings.background===id)+'"><span data-bg="'+id+'"></span><small>'+e(n)+'</small></button>').join('')+'</div><p class="ir-info">'+t('배경을 선택한 뒤 채팅 아이콘을 누르면 확인할 수 있습니다.','Select a background, then open Chat to see it.')+'</p>');
 else if(tab==='extensions')body=box(t('확장 관리','Manage extensions'),[['memory','📕 Memory Books'],['phrase','🔤 Phrase Desk'],['folio','🗂️ Folio'],['kong','🐕 Konggomul Talk'],['map','🗺️ Map']].map(([key,name])=>'<div class="ir-extension-row">'+check(key,name)+'</div>').join('')+button('sample-save',t('예시 설정 저장','Save sample settings')));
 else if(tab==='characters')body=box(t('캐릭터 관리','Character Management'),'<div class="ir-char-grid">'+['Avery','Jamie','Robin'].map(n=>'<button type="button" class="ir-char" data-ir-character="'+n+'" aria-pressed="'+(s.settings.character===n)+'">'+avatar(n)+'<strong>'+n+'</strong></button>').join('')+'</div><p class="ir-info">'+t('캐릭터를 선택하면 채팅 화면의 이름과 아바타가 바뀝니다.','Select a character to change the chat name and avatar.')+'</p>');
 return '<section class="ir-settings drawer-content" data-panel="'+tab+'"><div class="ir-settings-title"><strong>'+e(label)+'</strong><button class="ir-icon" type="button" data-ir-tab="chat" aria-label="'+t('채팅으로 돌아가기','Return to chat')+'">'+icon('close')+'</button></div><div class="ir-settings-body">'+body+(s.notice?'<p role="status" class="ir-info">'+e(s.notice)+'</p>':'')+'</div></section>';
}
function draw(){
 const p=data[s.palette][s.variant];
 root.dataset.palette=s.palette;root.dataset.variant=s.variant;
 root.classList.toggle('mobile',s.device==='mobile');root.classList.toggle('desktop',s.device==='desktop');
 const nav='<nav class="ir-topbar" aria-label="'+t('실리태번 메뉴','SillyTavern menus')+'">'+tabs.map(([id,name])=>'<button type="button" class="ir-icon" data-ir-tab="'+id+'" aria-label="'+e(name)+'" title="'+e(name)+'" aria-pressed="'+(s.tab===id)+'">'+icon(id)+'</button>').join('')+'</nav>';
 root.innerHTML='<div class="ir-stage" data-mode="'+data[s.palette].mode+'">'+nav+(s.tab==='chat'?chat():settings(s.tab))+'</div>';
 const stage=root.querySelector('.ir-stage');
 for(const [key,v] of Object.entries(colors))stage.style.setProperty('--'+v,p[key]);
 stage.style.setProperty('--ir-preview-font',String(s.settings.font/100));
 root.querySelectorAll('.mes_text q').forEach(q=>q.style.cssText=p.quote);
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irPalette===s.palette)));
 gallery.querySelectorAll('[data-ir-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irVariant===s.variant)));
 gallery.querySelectorAll('[data-ir-device]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irDevice===s.device)));
 gallery.querySelector('#ir-selected-name').textContent=buttons.find(b=>b.dataset.irPalette===s.palette)?.dataset.irLabel||p.name||s.palette;
 gallery.querySelector('#ir-selected-mode').textContent=data[s.palette].mode==='light'?t('라이트','Light'):t('다크','Dark');
 gallery.querySelector('#ir-json-download').href=base+'themes/'+data[s.palette].mode+'/iRiver_'+s.palette+'_'+(s.variant==='default'?'Default_Dialogue':'Highlighter')+'.json';
 gallery.querySelector('#ir-zip-download').href=base+'downloads/iRiver_Theme_'+s.palette+'.zip';
}
for(const b of buttons){const p=data[b.dataset.irPalette].default;const sw=b.querySelectorAll('.ir-swatch-colors i');[p.blur_tint_color,p.border_color,p.underline_text_color].forEach((c,i)=>sw[i].style.backgroundColor=c);}
gallery.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!gallery.contains(b))return;
 if(b.dataset.irPalette){s.palette=b.dataset.irPalette;draw();}
 else if(b.dataset.irVariant){s.variant=b.dataset.irVariant;draw();}
 else if(b.dataset.irDevice){s.device=b.dataset.irDevice;draw();}
 else if(b.dataset.irTab){s.tab=b.dataset.irTab;s.notice='';s.menu=false;draw();}
 else if(b.dataset.irCharacter){s.settings.character=b.dataset.irCharacter;draw();}
 else if(b.dataset.irBg){s.settings.background=b.dataset.irBg;draw();}
 else if(b.dataset.irAction){switch(b.dataset.irAction){
 case 'send':if(s.draft.trim()){s.messages.push(s.draft.trim().slice(0,1000));s.draft='';draw();const chat=root.querySelector('.ir-chat');if(chat)chat.scrollTop=chat.scrollHeight;}break;
 case 'menu':s.menu=!s.menu;draw();break;
 case 'close-menu':s.menu=false;draw();break;
 case 'reset-chat':s.messages=[];s.draft='';s.menu=false;draw();break;
 case 'message-info':{let old=root.querySelector('.ir-message-pop');if(old)old.remove();else b.closest('.ir-message').insertAdjacentHTML('beforeend','<div class="ir-message-pop">'+t('예시 메시지 / 실제 채팅 데이터 없음','Sample message / no real chat data')+'</div>');break;}
 case 'sample-save':s.notice=t('예시 설정을 저장했습니다.','Sample settings saved.');draw();break;
 case 'reset-settings':s.settings={...initial};s.notice=t('예시 설정을 초기화했습니다.','Sample settings reset.');draw();break;
 }}
});
gallery.addEventListener('input',ev=>{const x=ev.target;if(x.matches('[data-ir-draft]')){s.draft=x.value;return;}if(!x.dataset.irField)return;const k=x.dataset.irField;s.settings[k]=x.type==='checkbox'?x.checked:x.type==='range'?Number(x.value):x.value;const out=root.querySelector('[data-ir-out="'+k+'"]');if(out)out.textContent=x.value+out.dataset.unit;});
gallery.addEventListener('change',ev=>{const x=ev.target;if(x.dataset.irField==='loreManager')draw()});
gallery.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing&&ev.target.matches('[data-ir-draft]')){ev.preventDefault();root.querySelector('[data-ir-action="send"]')?.click()}});
draw();
})();