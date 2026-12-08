(()=>{
 const ko=document.body.dataset.lang==='ko',t=(k,en)=>ko?k:en;
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const chips=xs=>'<div class="preview-chips">'+xs.map(x=>'<span class="preview-chip">'+e(x)+'</span>').join('')+'</div>';
 const title=s=>'<div class="preview-title">'+e(s)+'</div>';
 const line=(a,b='')=>'<div class="preview-result-row"><span>'+e(a)+'</span><b>'+e(b)+'</b></div>';
 function get(panel,n){let x=panel.querySelector('[data-field="'+n+'"]');return x?x.type==='checkbox'?x.checked:x.value:''}
 function label(panel,n){let x=panel.querySelector('[data-field="'+n+'"]');return x?.selectedOptions?.[0]?.textContent??String(get(panel,n))}
 function setDisabled(panel,name,disabled){let x=panel.querySelector('[data-field="'+name+'"]');if(x)x.disabled=!!disabled}
 function hideRow(panel,name,hide){let x=panel.querySelector('[data-field="'+name+'"]');if(x)x.closest('.setting-row').hidden=!!hide}
 function status(panel,txt){let x=panel.querySelector('.preview-status');if(x)x.textContent=txt}
 function render(panel){
  let live=panel.querySelector('[data-live]');if(!live)return;let id=live.dataset.live,v=n=>get(panel,n),l=n=>label(panel,n),h='';
  panel.querySelectorAll('[data-range]').forEach(o=>{o.textContent=v(o.dataset.range)+(o.dataset.unit||'')});
  if(id==='phrase'){
   setDisabled(panel,'profile',v('engine')==='google');for(let n of ['inputprompt','outputprompt','characterprompt'])setDisabled(panel,n,v('engine')==='google');setDisabled(panel,'grouping',v('display')!=='both');
   let original='He leaned against the window. “Take it easy today.”',translation='그는 창가에 기댔다. “오늘은 좀 쉬어.”',target=v('target')==='en'?'en':'ko';
   let first=target==='en'?original:translation,second=target==='en'?translation:original;
   if(v('display')==='dialogue'){first=target==='en'?'He leaned against the window.':'그는 창가에 기댔다.';second='“Take it easy today.” / “오늘은 좀 쉬어.”'}
   let hidden=!!v('blur')&&!panel.dataset.revealed;
   h=title(t('메시지 표시 예시','Message preview'))+chips([l('engine'),l('automatic'),l('display')])+ '<div class="preview-bubble"><div>'+e(panel.dataset.original==='true'?second:first)+'</div>';
   if(v('display')!=='translation'&&panel.dataset.original!=='true'){h+=v('notes')?'<details><summary>¹ '+t('주석','Note')+'</summary><p>'+e(second)+'</p></details>':'<button class="preview-reveal" data-preview-action="reveal"><span class="'+(hidden?'preview-blur':'')+'">'+e(second)+'</span></button>'}
   h+='</div><div class="preview-actions"><button class="preview-button" data-preview-action="original">🌐 '+t('원문 / 번역','Original / translation')+'</button>'+(v('aa')?'<button class="preview-button" data-preview-action="original">Aa</button>':'')+'</div>';
   if(v('reasoning'))h+='<details><summary>'+t('추론 블록 (예시)','Reasoning block (example)')+'</summary><p>'+t('별도 번역 대상으로 표시됩니다.','Shown as a separate translation target.')+'</p></details>';
   if(v('engine')==='google')h+='<small>'+t('번역 프롬프트 미적용','Translation prompts do not apply')+'</small>';
  }else if(id==='correction'){h=panel.dataset.result?title(t('선택 결과','Selection result'))+e(panel.dataset.result):''}
  else if(id==='notebook'){h=title(t('표현 카드','Expression card'))+'<div class="preview-bubble"><strong>'+e(v('expression'))+'</strong><p>'+e(v('meaning'))+'</p>'+chips([l('status')])+'</div>'}
  else if(id==='kong'){
   setDisabled(panel,'position',v('dock')==='float');let avatar=Math.max(18,Math.min(48,Number(v('avatar'))||26));
   const rp='<div class="demo-rp">'+t('RP 본문','RP conversation')+'</div>',composer='<div class="demo-composer">'+t('RP 입력창','RP composer')+'</div>';
   const room='<div class="preview-room '+(v('dock')==='float'?'preview-dock-float':'')+'" data-style="'+e(v('theme'))+'"><div class="preview-room-header"><i style="width:'+avatar+'px;height:'+avatar+'px">🐕</i> '+t('콩고물 톡','Konggomul Talk')+'</div><div class="preview-bubble">'+t('지금 장면 밖에서 별도로 대화합니다.','A separate chat outside the RP scene.')+'</div></div>';
   h=title(t('도킹 위치 예시','Dock position preview'))+rp+(v('dock')==='float'?composer+room:v('position')==='above'?room+composer:composer+room)+chips([l('dock'),l('theme'),v('enter')?t('Enter 전송','Enter sends'):t('Enter 줄바꿈','Enter adds newline')]);
  }else if(id==='kong-room'){
   for(let n of ['grouptokens','groupmemory'])hideRow(panel,n,v('role')!=='group');
   const roles={kong:t('현재 RP 캐릭터와 잡담','Casual chat with the current RP character'),rp:t('장면의 감정선과 다음 전개 상의','Discuss the scene and next direction'),guest:t('다른 캐릭터와 별도의 1:1 대화','Separate one-on-one guest chat'),au:t('같은 인물의 현대 AU','Modern AU version of the character'),reverse:t('성격과 말투가 반대인 AU','Reversed personality and voice'),group:t('두 명 이상 캐릭터와 단체 대화','Group conversation with multiple characters')};
   h=title(t('대화방 예시','Conversation preview'))+'<div class="preview-bubble"><strong>'+e(l('role'))+'</strong><p>'+e(roles[v('role')]||'')+'</p></div>';
   if(v('role')==='group')h+=line('Avery',t('참여 중','Participant'))+line('Jamie',t('참여 중','Participant'));
   if(v('sentences'))h+=chips([l('sentences'),l('language')]);
  }else if(id==='kong-context'){
   h=title(t('참고 맥락','Context included'))+chips(['Character card','Persona',t('현재 대화방','Current room'),...['preset','lore','memory','rp'].filter(n=>v(n)).map(n=>({preset:t('프리셋','Preset'),lore:t('로어북','Lorebooks'),memory:t('메모리','Memories'),rp:t('최근 RP','Recent RP')})[n])]);
  }else if(id==='map'){
   let nodes=[['cafe','☕ '+t('카페','Café')],['park','🌳 '+t('공원','Park')],['here','📍 '+t('현재 위치','Current location')],['library','📚 '+t('도서관','Library')],['station','🚉 '+t('역','Station')],['shop','🛍 '+t('상점','Shop')]];
   const selected=panel.dataset.location||'here',theme=v('theme'),font=Number(v('font'))||13;
   h=title(t('지도판 예시','Map preview'))+'<div class="preview-map" data-theme="'+e(theme)+'" style="font-size:'+font+'px">'+nodes.map(([key,name])=>'<button type="button" data-preview-action="location:'+key+'" aria-pressed="'+(selected===key)+'">'+e(name)+'</button>').join('')+'</div><div class="preview-map-detail">'+e(nodes.find(x=>x[0]===selected)?.[1]||'')+'<p>'+t('선택한 장소의 상세 정보가 열립니다. 실제 RP 위치는 바뀌지 않습니다.','Opens the selected location details without changing the RP location.')+'</p></div>'+chips([v('mode')==='economy'?t('장소 4~7 / 퀘스트 2~3','4–7 locations / 2–3 quests'):t('장소 6~9 / 퀘스트 3~5','6–9 locations / 3–5 quests'),v('mode')==='economy'?'4,000 tokens':'8,000 tokens']);
  }else if(id==='map-apply'){const a=v('apply');h=title(t('선택한 장소: 도서관 (예시)','Selected location: library (example)'))+line(t('선택 방식','Selected mode'),l('apply'))+line(t('다음 RP 주입','Next RP injection'),a==='notebook'||a==='remove'?t('없음','None'):t('선택한 정보만','Selected information only'))+(panel.dataset.applied?'<p>'+e(panel.dataset.applied)+'</p>':'')}
  else if(id==='folio-common'){h=line('Folio',v('enabled')?t('활성화','Enabled'):t('비활성화','Disabled'))}
  else if(id==='folio'){
   let cols=Number(v('cols'))||2,rows=Number(v('rows'))||4,ratio=v('ratio')==='square'?'1/1':v('style')==='minimal'?'4/5':'2/3',size=Number(v('font'))||100,corners=v('corners')==='round'?'8px':'0';
   let names=['Avery','Jamie','Robin','Morgan','Alex','Taylor','Casey'];
   h=title(t('캐릭터 카드 예시','Character shelf preview'))+chips([t('페이지당 ','Per page: ')+cols*rows,t('채팅 ','Chats: ')+v('chats'),l('style')])+'<div class="preview-characters" style="grid-template-columns:repeat('+cols+',minmax(0,1fr));font-size:'+Math.max(9,12*size/100)+'px">'+names.slice(0,Math.min(7,cols*rows)).map((name,i)=>'<div class="preview-character" style="border-radius:'+corners+'"><div class="preview-character-avatar" style="aspect-ratio:'+ratio+';border-radius:'+corners+'">'+e(name[0])+'</div><strong>'+e(name)+'</strong>'+(v('tags')?'<small>#AU</small>':'')+(v('memo')?'<small>'+t('메모','Note')+'</small>':'')+(v('continue')?'<small>▶</small>':'')+'</div>').join('')+'</div>';
   if(v('recent'))h+='<div class="preview-bubble">'+t('최근 대화 캐릭터','Recent character')+': Avery</div>';
  }else if(id==='memory'){
   h=title(t('기억 주입 설정 예시','Memory injection preview'))+line('Nexus',l('nexus'))+line('Memory',l('memory'))+['core','current','anchor','npc','older'].map((n,i)=>line(['Core Memory','Current Continuity','Anchor','NPC','Older Scene'][i],l(n))).join('');
  }else if(id==='memory-auto'){hideRow(panel,'tokens',v('unit')!=='tokens');hideRow(panel,'messages',v('unit')!=='messages');setDisabled(panel,'keep',!v('hide'));h=title(t('수집 조건','Collection condition'))+line(t('자동 수집','Automatic collection'),v('auto')?Number(v(v('unit'))).toLocaleString()+' '+l('unit'):t('꺼짐','Off'))+line(t('수집 후 Hide','Hide after collection'),v('hide')?t('최근 ','Keep ')+v('keep')+t('개 제외',' recent'):t('꺼짐','Off'))}
  else if(id==='memory-collect'){
   if(panel.dataset.collected==='yes')h=title(t('수집 결과 예시','Sample collection result'))+'<div class="preview-bubble"><strong>Scene</strong><p>'+t('두 사람이 오해를 풀고 화해했습니다.','The two resolved a misunderstanding and reconciled.')+'</p><strong>Nexus</strong><p>'+t('중요한 결정은 함께하기로 약속했습니다.','They agreed to make important decisions together.')+'</p></div><div class="preview-actions"><button class="preview-button" data-preview-action="memory-save">'+t('저장 (예시)','Save (example)')+'</button><button class="preview-button" data-preview-action="memory-cancel">'+t('취소','Cancel')+'</button></div>';
   else if(panel.dataset.collected==='saved')h=t('예시 저장 완료. 실제 로어북은 변경되지 않았습니다.','Sample saved. No actual lorebook was modified.');
  }else if(id==='stlo-budget'){
   const mode=v('budgetmode');setDisabled(panel,'cap',mode==='none'||mode==='ignore');let cap=mode==='tokens'?Number(v('cap')).toLocaleString()+' tokens':mode==='percent'||mode==='context'?v('cap')+'%':l('budgetmode');
   h=title(t('선택한 책의 설정','Selected book settings'))+line('Memory',l('budgetmode'))+line(t('우선 점수','Priority'),v('priority'))+line(t('최대치','Cap'),cap)+line(t('상시 주입','Always-on entries'),l('protect'))+line(t('벡터 유사도','Vector similarity'),v('threshold'));
  }else if(id==='stlo-jev'){setDisabled(panel,'profile',v('connection')==='direct');h=title(t('Jev 설정 요약','Jev configuration'))+line('Jev',v('enabled')?'ON':'OFF')+line(t('주입 예산','Injection budget'),Number(v('budget')).toLocaleString()+' tokens')+chips([l('scope'),l('reading'),l('tendency'),v('bonus')?t('보너스 켜짐','Bonus ON'):t('보너스 꺼짐','Bonus OFF')]);}
  else if(id==='worldinfo'){
   hideRow(panel,'drag',v('top'));let entries=v('original')?['First meeting','The promise','Village library']:['첫 만남','함께한 약속','마을 도서관'];
   if(!v('order'))entries.sort();
   h=title(v('top')?t('챗탑바 아래 주입 목록','Chat Top Bar lore panel'):t('플로팅 주입 목록','Floating lore panel'))+'<div class="preview-room-header">📚 3 '+(v('tokens')?' / 1,240 tokens':'')+'</div>';
   if(v('group'))h+='<small>Memory</small>';h+=entries.slice(0,2).map((s,i)=>line(s,i===0?'🔵':'🔮')).join('');
   if(v('messages'))h+=line(t('대화 메시지','Chat messages'),'3');
   if(v('group'))h+='<small>World</small>';h+=line(entries[2],'🟢')+chips([v('library')?t('독립 서재에서 열기','Open in library'):t('기본 열람창','Native reader')]);
  }else if(id==='library-display'){h=title(t('독립 서재 예시','Library preview'))+chips([l('mode'),l('theme'),v('connected')?t('연결 책만','Connected only'):t('전체 책','All books')])+'<div class="preview-library" data-theme="'+e(v('theme'))+'">'+['🧭 Nexus','📕 Memory',...(v('connected')?[]:['🌍 World','👥 NPC'])].map(n=>'<div>'+e(n)+'</div>').join('')+'</div>'}
  else if(id==='library-translation'){setDisabled(panel,'profile',v('engine')==='google');h=title(t('번역 대상','Translation targets'))+chips([l('source')+' → '+l('target'),...['body','title','keyword'].filter(n=>v(n)).map(n=>({body:t('본문','Content'),title:t('제목','Title'),keyword:t('키워드','Keywords')})[n])])+line(t('원문 자동 반영','Sync edits to source'),v('sync')?'ON':'OFF')+(v('sync')?'<p>'+t('번역문을 수정할 때 원문도 갱신하는 설정입니다.','Translation edits will update the original.')+'</p>':'')}
  else if(id==='library-integration'){h=title(t('통합 화면 예시','Integrated editor preview'))+chips([v('connected')?t('연결 책','Connected books'):t('전체 책','All books'),...(v('filters')?[t('전체 / 상시 / 키워드 / 벡터','All / Constant / Keyword / Vector')]:[])])+line((v('icons')?'🔵 ':'')+t('현재 관계','Current relationship'),v('tokens')?'240 tokens':'')+line((v('icons')?'🟢 ':'')+t('첫 만남','First meeting'),v('tokens')?'520 tokens':'')+(v('bulk')?chips([t('일괄 편집 사용 가능','Bulk editing enabled')]):'')}
  else if(id==='library-reading'){
   const records=[[t('어제','Yesterday'),t('두 사람이 크게 다퉜습니다.','The two had an argument.')],[t('오늘','Today'),t('서로 사과하고 화해했습니다.','They apologized and reconciled.')]];let page=Number(panel.dataset.page||0),mode=v('reading');
   h=title(l('reading'));if(mode==='page'){let x=records[page%2];h+='<div class="preview-bubble"><strong>'+e(x[0])+'</strong><p>'+e(x[1])+'</p></div>'+chips([(page%2+1)+' / 2'])}else h+=records.map(x=>'<div class="'+(mode==='timeline'?'preview-result-row':'preview-bubble')+'"><strong>'+e(x[0])+'</strong><span>'+e(x[1])+'</span></div>').join('');
  }
  live.innerHTML=h;
 }
 document.querySelectorAll('.settings-preview').forEach(root=>{
   const tabs=[...root.querySelectorAll('.settings-tab')],panels=[...root.querySelectorAll('.settings-panel')];
   function choose(i){tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1});panels.forEach((p,n)=>p.hidden=n!==i)}
   tabs.forEach((b,i)=>{b.addEventListener('click',()=>choose(i));b.addEventListener('keydown',ev=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return;ev.preventDefault();let n=ev.key==='Home'?0:ev.key==='End'?tabs.length-1:(i+(ev.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;choose(n);tabs[n].focus()})});
   panels.forEach(p=>render(p));
   root.addEventListener('input',ev=>{if(ev.target.matches('[data-field]')){let p=ev.target.closest('.settings-panel');if(ev.target.dataset.field==='display'||ev.target.dataset.field==='blur')delete p.dataset.revealed;render(p)}});
   root.addEventListener('click',ev=>{const b=ev.target.closest('[data-preview-action]');if(!b)return;const p=b.closest('.settings-panel'),a=b.dataset.previewAction;if(!p)return;
     if(a==='original')p.dataset.original=String(p.dataset.original!=='true');
     else if(a==='reveal')p.dataset.revealed=p.dataset.revealed?'':'1';
     else if(a.startsWith('location:'))p.dataset.location=a.split(':')[1];
     else if(a==='apply')p.dataset.applied=t('예시 반영 완료: ','Sample applied: ')+label(p,'apply');
     else if(a.startsWith('correction-')){const x={original:t('원문 전송 예시','Original sent (example)'),suggested:t('추천문 전송 예시','Suggestion sent (example)'),save:t('표현 노트에 저장하는 예시','Saved to notebook (example)'),cancel:t('취소했습니다.','Canceled.')};p.dataset.result=x[a.split('-')[1]]}
     else if(a==='collect')p.dataset.collected='yes';else if(a==='memory-save')p.dataset.collected='saved';else if(a==='memory-cancel')delete p.dataset.collected;
     else if(a==='previous'||a==='next')p.dataset.page=String((Number(p.dataset.page||0)+1)%2);
     render(p)
   })
 });
})();
