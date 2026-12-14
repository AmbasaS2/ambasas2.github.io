// The map guide uses one stateful workspace with independent contextual starting points.
export function mapGuide($,l){
 const ko=l==='ko',t=(a,b)=>ko?a:b;
 const quick=$('h2,h3').filter((_,n)=>/간단 사용 설명|Quick start/i.test($(n).text())).first();
 const manual=$('h2,h3').filter((_,n)=>/사용 설명서|User guide|User manual/i.test($(n).text())).first();
 if(!quick.length||!manual.length)throw Error('Map guide boundaries missing: '+l);
 $('aside.callout,p').each((_,n)=>{
  const q=$(n),s=q.text().trim();
  if(/^(?:캐릭터와 페르소나가 있는 현재 위치|생성된 퀘스트와 사건|Map generates information about nearby places|You can apply the generated quests)/i.test(s))q.remove();
 });
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const example=(id,title,hint)=>'<section class="mg-example" id="map-'+id+'">'+(title?'<h4>'+esc(title)+'</h4>':'')+'<p class="mg-hint">'+esc(hint)+'</p><div data-map-preview="'+id+'"'+(id==='quick'?' data-showcase="map"':'')+'></div></section>';
 const paragraphs=s=>String(s).split(/(?<=[.!?])\s+(?=[\p{L}\p{N}])/u).map(line=>'<p>'+esc(line)+'</p>').join('');
 const note=(...items)=>'<aside class="callout brown_bg mg-notes">'+items.map(([a,b])=>'<div><strong>'+esc(a)+'</strong>'+paragraphs(b)+'</div>').join('')+'</aside>';
 const sec=(title,content)=>'<section class="guide-section mg-guide-section"><h3>'+esc(title)+'</h3>'+content+'</section>';
 const top=$('[data-showcase="map"]').closest('.guide-showcase');
 const first=example('quick',t('지도 열어보기','Open the map'),t('장소와 발자국을 눌러 호그와트 주변을 둘러보세요. 테마와 글씨 크기는 아래 확장 설정에서 바꿀 수 있어요.','Choose a location or footprints to explore Hogwarts. Change theme and font size in the extension settings below.'));
 if(top.length)top.replaceWith(first);else quick.after(first);
 let anchor=manual;while(anchor.parent().length&&anchor.parent()[0].type!=='root')anchor=anchor.parent();
 const body=
 sec(t('1. 확장 관리에서 먼저 설정','1. Set up the extension first'),
 example('settings','',t('연결 프로필, 지도 테마, 출력 모드와 글씨 크기를 바꿔 보세요. 지도 미리보기를 열면 선택한 테마가 적용된 지도판을 볼 수 있어요.','Change profile, theme, output mode and font size. Open Preview map to see the board with your settings.'))+
 note([t('연결 프로필','Connection profile'),t('메인 API는 현재 연결을 사용합니다. 별도 프로필은 지도 요청에만 적용됩니다.','Main API uses the current connection. A separate profile applies only to map requests.')],[t('지도 테마','Map themes'),t('테마를 바꿔도 RP의 세계, 지도와 수첩은 유지됩니다. 기존 Bonbon Board는 Around로 이전됩니다.','The RP setting, map and notebook remain when switching themes. Bonbon Board migrates to Around.')],[t('출력 모드','Output mode'),t('표시되는 토큰 수는 요청별 최대 출력 한도입니다. 절약에서도 인물 생성 기준은 같습니다.','Token counts are per-request output limits. Saver uses the same criteria for people.')],[t('글씨와 언어','Font and language'),t('기본 13px, 10~24px 조절. 화면 언어는 실리태번을 따릅니다.','Default 13px, adjustable from 10 to 24px. The UI follows SillyTavern’s language.')]))+
 sec(t('2. 지도를 엽니다','2. Open the map'),
 example('opening','',t('확장 메뉴에서 지도를 누르고 테마별 시작 버튼을 눌러 보세요.','Choose Map from Extensions and try the theme’s opening controls.'))+
 note([t('저장된 지도','Saved map'),t('현재 채팅에 지도가 있으면 다시 열고, 없을 때만 최근 RP를 읽어 생성합니다.','Reopen a saved map in the current chat; generate from recent RP only if none exists.')],[t('생성 중 창을 닫으면?','Closing while generating'),t('생성은 계속됩니다. 다른 채팅으로 이동하거나 확장을 끄면 결과 저장을 취소합니다.','Generation continues. Switching chats or disabling the extension cancels saving the result.')]))+
 sec(t('3. 지도판 확인','3. Look around the map board'),
 example('board','',t('다른 장소를 눌러도 RP 속 현재 위치는 바뀌지 않아요. 인물과 발견 버튼, 현재 위치, 지도판 아래 손잡이도 사용해 보세요.','Selecting another place does not move the RP characters. Try People, Discoveries, Current location and the resize handle.'))+
 note([t('표식','Markers'),t('장소 옆 숫자는 퀘스트 수입니다. 표식을 숨겨도 수첩과 반영 정보는 유지됩니다. 좁은 화면에서는 표식 목록도 이용하세요.','Numbers show quest counts. Hiding markers preserves notebook and applied information. Use the marker list on narrow screens.')])+
 example('toolbar',t('상단 버튼','Top buttons'),t('상단의 아이콘을 하나씩 눌러 보세요. 버튼별 동작 안내가 지도 위에 표시됩니다.\n확장 설정을 펼친 뒤 연결 프로필 오른쪽의 물음표를 누르세요. 지도 도구 모음에서도 사용 안내를 열 수 있습니다.','Press each toolbar icon. Its behavior is explained above the board.\nExpand extension settings and select the question mark beside Connection profile. You can also open the user guide from the map toolbar.')))+
 sec(t('4. 미니맵의 장소, 인물, 퀘스트 확인','4. Locations, people and quests'),
 example('location',t('장소','Locations'),t('도서관을 선택한 상태입니다. 장소 카드의 새로고침은 이 장소만 갱신합니다.','The library is selected. Refresh on its card updates only this location.'))+
 example('person',t('인물','People'),t('시리우스의 발자국을 열어 둔 상태입니다. 상세 확인, 추적과 지도에 표시를 눌러 보세요.','Sirius’s footprints are open. Try the details, tracking and showing him on the map.'))+
 note([t('인물 상세','Character details'),t('이름과 위치만 있으면 처음 열 때 상세 정보를 생성합니다. 위치 신호와 맞지 않을 때 다시 확인할 수 있습니다.','If only a name and location exist, details are generated on first open. Refresh when the location signal no longer matches.')])+
 example('quests',t('퀘스트','Quests'),t('전체 퀘스트 목록에서 장소로 이동하거나 퀘스트만 개별 반영할 수 있어요.','Go to a location from the quest list or apply an individual quest.')))+
 sec(t('5. 반영할지, 수첩에만 넣을지 정하기','5. Apply information or collect it'),
 example('apply','',t('반영 방식을 선택한 뒤 수첩 버튼을 눌러 결과를 확인하세요. 장소와 연결 퀘스트를 함께 수집할 수도 있어요.','Choose an application method, then open the notebook to inspect the result. You can collect a location with its quests.'))+
 note([t('RP 반영','RP application'),t('배경, 캐릭터, 유저 반영은 다음 RP의 확장 프롬프트에 전달됩니다. 수첩에만 수집한 정보는 주입되지 않습니다.','Background, character and user application enter the next RP through the extension prompt. Notebook-only entries are not injected.')],[t('반영 해제','Clear application'),t('반영 설정을 풀어도 지도 원본은 남습니다. 읽는 것만으로는 RP에 반영되지 않습니다.','Clearing application leaves the source on the map. Simply reading does not apply information.')]))+
 sec(t('6. 더 찾고 싶을 때 탐색','6. Explore nearby'),
 example('discover','',t('지도판의 Revelio를 눌러 발견물을 만들고, 떠 있는 이모지를 눌러 상세를 확인하세요.','Press Revelio on the board, then choose a floating emoji to inspect a discovery.'))+
 note([t('근거 수준','Evidence level'),t('RP에서 확인, 추정, 소문을 구분합니다. AI의 판단이며 추정이나 소문은 확정 사실로 반영하지 않습니다.','Confirmed in RP, inference and rumor are distinguished by the AI. Inferences and rumors are not applied as established facts.')],[t('다시 탐색','Explore again'),t('기본 5~7개, 절약 3~5개를 목표로 하며 중복이나 오류에 따라 줄어들 수 있습니다. 표식을 숨기거나 새로 탐색해도 수집된 정보는 수첩에 남습니다.','Basic targets 5–7 discoveries, Saver 3–5; duplicates and errors can reduce the count. Hiding or replacing markers preserves collected records.')]))+
 sec(t('7. 필요한 인물이나 장소 검색','7. Search for a person or place'),
 example('search-person',t('인물 찾기','Find person'),t('피터 파커를 찾아 지도에 표시하거나 계속 추적해 보세요.','Find Peter Parker, show him on the map or start tracking.'))+
 example('search-place',t('장소 찾기','Find place'),t('추천 조건을 누르거나 원하는 장소를 적어 검색한 다음 수첩에 수집해 보세요.','Choose a category or type a location, then collect a result.'))+
 note([t('검색과 반영','Search and application'),t('지도에 없는 인물은 현재 RP의 세계와 동선을 바탕으로 찾습니다. 인물 검색 기록은 수첩에 저장되며, 검색만으로 RP에 들어가지는 않습니다.','Missing people are searched using the RP world and movements. Person searches are recorded in the notebook but do not enter RP automatically.')]))+
 sec(t('8. 수첩과 추적 목록 관리','8. Notebook and tracking'),
 example('notebook',t('수첩','Notebook'),t('반영하거나 수집한 기록을 열고 반영 방식을 변경하거나 삭제해 보세요.','Open collected or applied records, change their application method or delete them.'))+
 example('tracking',t('인물 추적','Track a person'),t('피터의 현재 위치를 갱신하고 이전 동선과 동선 지도를 확인해 보세요.','Update Peter’s location and inspect his previous movements or route map.'))+
 note([t('동선 지도','Route map'),t('실선은 신뢰도 높은 기록, 점선은 추정이 포함된 연결입니다. 실제 도로를 뜻하지 않으며 지도에 없는 장소는 연결하지 않습니다.','Solid lines connect high-confidence records; dashed lines include estimates. They are not actual roads; absent locations are not connected.')],[t('저장 범위','Storage scope'),t('현재 지도와 직전 지도는 채팅별로, 수첩과 추적은 서버 사용자별 캐릭터 공용 JSON에 저장됩니다. 같은 캐릭터의 다른 채팅과 기기에서 공유합니다.','Current and previous maps are chat-specific. Notebook and tracking use a character-shared JSON file per server user, shared across chats and devices.')],[t('다른 기기에서 수정했다면','Changes on another device'),t('새로고침 후 사용하세요. 저장 충돌이나 검증 오류가 확인되면 저장을 중단하며, 각 변경은 복구본에 남습니다. 기존 settings.json 수첩은 새 파일과 백업 검증 후 정리합니다.','Refresh before use. Detected conflicts or verification errors stop saving, and changes are retained in recovery copies. Old settings.json notebook data is cleaned only after verification.')]))+
 sec(t('9. 필요할 때 새로고침하거나 되돌리기','9. Refresh or restore'),
 example('recovery','',t('이어서 갱신, 새 지도 생성, 장소 새로고침을 해 보고 직전 지도 복구를 눌러 보세요.','Try continuing the map, creating a fresh map or refreshing a location, then restore the previous map.'))+
 note([t('복구 범위','Restore scope'),t('직전 지도는 채팅별 한 개입니다. 복구하면 그 기록은 사라지고, 수첩과 RP 반영 정보는 유지됩니다.','One previous map is kept per chat. Restoring consumes that record but preserves notebook and RP application.')],[t('AI가 호출되는 순간','When AI is called'),t('지도·장소 갱신, 새 지도, 탐색, 새 검색, 추적 갱신 및 필요한 인물 상세 생성에 사용합니다. 저장된 기록 열기, 반영 방식 변경과 표식 표시에는 사용하지 않습니다.','AI is used for map/location updates, fresh maps, exploration, new searches, tracking updates and missing person details. Opening saved records, changing application or marker visibility does not call AI.')])+
 example('cleanup',t('캐릭터 공용 지도 데이터 정리','Character-shared map data cleanup'),t('정리할 캐릭터를 선택하고 삭제 범위를 확인하세요. 디버그 로그도 여기서 열 수 있어요.','Choose a character and review what will be cleared. Open debug logs here as well.'))+
 note([t('정리 범위','Cleanup scope'),t('선택한 캐릭터의 수첩, 반영, 인물 상세, 추적과 검색 기록을 지웁니다. 채팅별 현재·직전 지도와 발견 표식, 테마와 API 설정은 유지됩니다.','Clears the chosen character’s notebook, application, person details, tracking and search history. Chat maps, previous maps, discovery markers, theme and API settings remain.')],[t('🐞 디버그 로그','🐞 Debug logs'),t('확장 설정 맨 아래의 디버그 로그 버튼에서 오류 기록을 복사해 제보하세요.','Open Debug logs at the bottom of extension settings and copy the error log when reporting an issue.')]))+
 sec(t('끝','The end'),note([t('지도와 RP','Map and RP'),t('주변 장소와 퀘스트는 AI가 제안할 수 있으며 확정 설정은 아닙니다. 마음에 드는 정보만 반영하세요. 응답이 없으면 연결 프로필과 연결 상태를 확인하세요.','Nearby places and quests can be AI proposals, not established canon. Apply what you like. If generation fails, check the connection profile and status.')]))+
 '<p>Copyright © 2026 AmbasaS2<br>Licensed under the GNU Affero General Public License v3.0.</p>';
 anchor.nextAll().remove();anchor.replaceWith('<h2>'+t('📖 사용 설명서','📖 User guide')+'</h2>'+body);
 $('figure').has('img').remove();$('img').each((_,n)=>{const q=$(n),a=q.closest('a.image-link');if(a.length)a.remove();else q.remove()});
 $('a').filter((_,n)=>/^(?:원본 화면 보기|전체 화면 보기|View original screen|View full screen)$/i.test($(n).text().trim())).remove();
 $('p').each((_,n)=>{const q=$(n);if(!q.text().trim()&&!q.find('a,code,button,input').length)q.remove()});
}
