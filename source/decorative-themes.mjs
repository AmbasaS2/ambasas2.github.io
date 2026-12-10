// Independent, bilingual guides for the two decorative UI themes.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(l,k,e)=>l==='ko'?k:e;
export const decorativeThemes=[
 {slug:'nacre-theme',repo:'nacre-theme',themeFile:'Nacre.json',icon:'🦋',en:'Nacre',ko:'Nacre',koDesc:'검은 옻칠과 오색 자개를 담은 동양풍 다크 테마.',enDesc:'An East Asian-inspired dark theme with lacquer and mother-of-pearl inlays.',mode:'dark'},
 {slug:'vitrail-theme',repo:'vitrail-theme',themeFile:'Vitrail.json',icon:'💠',en:'Vitrail',ko:'Vitrail',koDesc:'아이리스와 황금빛 스테인드글라스를 담은 로맨스 판타지풍 라이트 테마.',enDesc:'A romance-fantasy light theme with iris stained glass and antique gold.',mode:'light'}
].map(d=>({...d,id:d.slug,group:'theme',decorative:true,base:'https://raw.githubusercontent.com/AmbasaS2/'+d.repo+'/main/',branch:'main',file:'README.md'}));
export function decorativeRender(d,l){
 const isNacre=d.mode==='dark';
 const design=t(l,isNacre?'검은 옻칠 위에 오색 자개 꽃과 나비, 물결을 섬세하게 배치한 동양풍 테마입니다. 하나로 이어지는 나전칠기 배경과 자개 액자, 밝은 진주빛 입력창과 버튼, 금선 장식이 어우러집니다.':'고전 궁정의 색유리 창문을 모티프로 보라색 아이리스, 앰버 골드, 올리브 잎과 유백색 유리를 사용했습니다. 로즈윈도우 장식의 입력창과 연보라색 유리 버튼에 로맨스 판타지의 우아함을 담았습니다.',isNacre?'Iridescent flowers, butterflies and waves unfold across a continuous black-lacquer wallpaper inspired by mother-of-pearl craftsmanship. Pearl-inlaid frames, luminous composer controls and delicate gold lines complement the dark interface.':'Violet irises, amber gold, olive leaves and milky glass evoke an ornate palace window. Rose-window composer details and lavender glass buttons bring a romance-fantasy atmosphere to the interface.');
 const sections=[
 ['design',t(l,'테마 디자인','Design'),'<p>'+esc(design)+'</p><p>'+t(l,'채팅 버블, 프로필 액자, 메뉴 아이콘, 리즈닝 박스, 스크롤바, 슬라이더, 프롬프트 관리자와 토스트 알림까지 같은 소재와 색감으로 꾸몄습니다.','Matching details extend from message bubbles and avatar frames to menu icons, reasoning, scrollbars, sliders, the prompt manager and toast notifications.')+'</p>'],
 ['install',t(l,'테마 적용 방법','How to install'),'<ol class="step-list"><li>'+t(l,'JSON 파일을 다운로드합니다.','Download the JSON file.')+'</li><li>'+t(l,'실리태번 사용자 설정 → UI 테마 → 테마 파일 가져오기에서 다운로드한 파일을 선택합니다.','In SillyTavern, go to User Settings → UI Theme → Import a theme file and select the downloaded file.')+'</li><li>'+t(l,'테마 내장 배경을 사용하려면 배경 탭에서 기본 투명 배경을 선택합니다.','Select the default transparent background to display the built-in wallpaper.')+'</li></ol><p><a class="primary" download="'+d.themeFile+'" href="../assets/iriver-native/themes/'+d.themeFile+'?v=20261210-selected-a">'+d.themeFile+' '+t(l,'다운로드','download')+' ↓</a></p>'],
 ['license',t(l,'라이선스','License'),'<p>Copyright © 2026 AmbasaS2<br>GNU Affero General Public License v3.0 · <a href="https://github.com/AmbasaS2/'+d.repo+'/blob/main/LICENSE">LICENSE</a></p>']
 ];
 return {body:sections.map(([id,title,html])=>'<section><h2 id="'+id+'">'+esc(title)+'</h2>'+html+'</section>').join(''),toc:sections.map(([id,name])=>({id,name,level:'h2'})),searchText:d.koDesc+' '+d.enDesc+' '+design};
}
export function decorativeGallery(d,l){
 const key=d.themeFile.replace('.json','');
 return '<section class="palette-gallery ir-gallery decorative-gallery"><h2 id="palette-gallery">'+t(l,'테마 미리보기','Theme preview')+'</h2><div class="ir-workbench"><div class="ir-selected"><strong>'+d.icon+' '+key+' · v1.0</strong><span>'+t(l,d.mode==='dark'?'다크':'라이트',d.mode==='dark'?'Dark':'Light')+'</span></div><div class="ir-toolbar"><div class="ir-toggle" role="group" aria-label="'+t(l,'기기 화면','Device viewport')+'"><button type="button" data-decor-device="mobile" aria-pressed="true">'+t(l,'모바일','Mobile')+'</button><button type="button" data-decor-device="desktop" aria-pressed="false">PC</button></div><button type="button" class="ir-close-tab" data-decor-close>'+t(l,'채팅으로','Back to chat')+'</button></div><div id="iriver-preview" class="ir-device mobile"><div class="ir-viewport"><iframe id="iriver-native-frame" title="'+key+' '+t(l,'테마 미리보기','theme preview')+'" src="../assets/iriver-native/decorative.html?theme='+key+'&amp;lang='+l+'&amp;v=20261210-selected-a" loading="eager"></iframe></div></div><div class="ir-downloads"><a class="primary" download="'+d.themeFile+'" href="../assets/iriver-native/themes/'+d.themeFile+'?v=20261210-selected-a">'+t(l,'JSON 다운로드','Download JSON')+' ↓</a></div></div></section>';
}
export function decorativeCards(l){
 return decorativeThemes.map(d=>'<a class="theme-banner decorative-theme-banner" href="'+d.slug+'.html"><div class="decorative-swatch '+d.mode+'" aria-hidden="true"><span>'+d.icon+'</span></div><div><h3>'+d.icon+' '+esc(d.ko)+'</h3><p>'+esc(l==='ko'?d.koDesc:d.enDesc)+'</p><span class="inline-link">'+t(l,'테마 둘러보기','Explore theme')+' →</span></div></a>').join('');
}
