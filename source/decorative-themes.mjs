// Independent, bilingual guides for the two decorative UI themes.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(l,k,e)=>l==='ko'?k:e;
export const decorativeThemes=[
 {slug:'nacre-theme',repo:'nacre-theme',themeFile:'Nacre.json',icon:'🦋',en:'Nacre_나비 자개',ko:'Nacre_나비 자개',koDesc:'검은 옻칠과 오색 자개를 담은 동양풍 다크 테마.',enDesc:'An East Asian-inspired dark theme with lacquer and mother-of-pearl inlays.',mode:'dark'},
 {slug:'vitrail-theme',repo:'vitrail-theme',themeFile:'Vitrail-Blur.json',icon:'💠',en:'Vitrail_유리 정원',ko:'Vitrail_유리 정원',koDesc:'아이리스와 황금빛 스테인드글라스를 담은 로맨스 판타지풍 라이트 테마.',enDesc:'A romance-fantasy light theme with iris stained glass and antique gold.',mode:'light'}
].map(d=>({...d,id:d.slug,group:'theme',decorative:true,base:'https://raw.githubusercontent.com/AmbasaS2/'+d.repo+'/main/',branch:'main',file:'README.md'}));
export function decorativeRender(d,l){
 const isNacre=d.mode==='dark';
 const isVitrail=d.slug==='vitrail-theme';
 const variants=isVitrail?t(l,['Blur: 기존의 부드러운 스테인드글라스 배경입니다.','Clear: 중앙 유리 무늬를 더 선명하게 보이도록 조정한 배경입니다.'],['Blur: The original soft stained-glass wallpaper.','Clear: A clearer view of the central stained-glass pattern.']):[];
 const downloads=isVitrail?['Blur','Clear'].map(key=>'<a class="primary" download="Vitrail-'+key+'.json" href="../assets/iriver-native/themes/Vitrail-'+key+'.json?v=20261213-vitrail-variants">'+key+' '+t(l,'다운로드','download')+' ↓</a>').join(' '):'<a class="primary" download="'+d.themeFile+'" href="../assets/iriver-native/themes/'+d.themeFile+'?v=20261213-popup-content">'+d.themeFile+' '+t(l,'다운로드','download')+' ↓</a>';
 const design=t(l,isNacre?[
  '검은 옻칠과 오색 자개를 모티브로 한 동양풍 테마입니다.',
  '매화 가지와 나비, 잔잔한 물결을 담은 나전칠기 배경에 은은한 자개빛과 금빛 장식을 더했습니다. 채팅창부터 설정 패널, 프로필 액자와 작은 버튼까지 전통 공예의 색감과 디테일을 담았습니다.'
 ]:[
  '스테인드글라스와 고풍스러운 유리 온실을 모티브로 한 테마입니다.',
  '아이리스와 보랏빛 꽃, 올리브 그린과 앤티크 골드가 어우러진 색감에 반투명 유리의 질감을 더했습니다. 채팅창부터 설정 패널, 프로필 액자와 작은 버튼까지 섬세한 식물 장식과 유리 공예의 디테일을 담았습니다.'
 ],isNacre?[
  'An East Asian-inspired theme drawing on black lacquer and iridescent mother-of-pearl.',
  'A mother-of-pearl inlay wallpaper with plum blossoms, butterflies and gentle waves is accented with subtle pearlescent hues and gold details. From the chat window and settings panels to avatar frames and small buttons, the colors and details reflect traditional craftsmanship.'
 ]:[
  'A theme inspired by stained glass and vintage glass conservatories.',
  'Irises, violet flowers, olive green and antique gold meet the texture of translucent glass. From the chat window and settings panels to avatar frames and small buttons, delicate botanical ornaments and glasswork details bring the design together.'
 ]);
 const features=t(l,[
  '모바일·PC 화면에 맞춘 배경과 레이아웃',
  '실리태번 글꼴 크기 조절 및 빠른 UI 모드 지원',
  '모바일 길게 누르기 방지와 정상적인 드래그·텍스트 선택 지원'
 ],[
  'Wallpaper and layout adapted to mobile and desktop screens',
  'Support for SillyTavern font scaling and Fast UI mode',
  'Mobile long-press protection while preserving intentional dragging and text selection'
 ]);
 const sections=[
 ['design',t(l,'테마 디자인','Design'),[...design,...variants].map(p=>'<p>'+esc(p)+'</p>').join('')],
 ['features',t(l,'공통 지원 기능','Shared features'),'<ul>'+features.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'],
 ['install',t(l,'테마 적용 방법','How to install'),'<ol class="step-list"><li>'+(isVitrail?t(l,'Blur 또는 Clear JSON 파일을 다운로드합니다.','Download the Blur or Clear JSON file.'):t(l,'JSON 파일을 다운로드합니다.','Download the JSON file.'))+'</li><li>'+t(l,'실리태번 사용자 설정 → UI 테마 → 테마 파일 가져오기에서 다운로드한 파일을 선택합니다.','In SillyTavern, go to User Settings → UI Theme → Import a theme file and select the downloaded file.')+'</li><li>'+t(l,'테마 내장 배경을 사용하려면 배경 탭에서 기본 투명 배경을 선택합니다.','Select the default transparent background to display the built-in wallpaper.')+'</li></ol><p>'+downloads+'</p>'],
 ['license',t(l,'라이선스','License'),'<p>Copyright © 2026 AmbasaS2<br>GNU Affero General Public License v3.0 · <a href="https://github.com/AmbasaS2/'+d.repo+'/blob/main/LICENSE">LICENSE</a></p>']
 ];
 return {body:sections.map(([id,title,html])=>'<section><h2 id="'+id+'">'+esc(title)+'</h2>'+html+'</section>').join(''),toc:sections.map(([id,name])=>({id,name,level:'h2'})),searchText:[d.koDesc,d.enDesc,...design,...variants,...features].join(' ')};
}
export function decorativeGallery(d,l){
 const key=d.themeFile.replace('.json','');
 const isVitrail=d.slug==='vitrail-theme';
 const version=isVitrail?'20261213-vitrail-variants':'20261213-popup-content';
 const variantToggle=isVitrail?'<div class="ir-toggle" role="group" aria-label="'+t(l,'배경 버전','Wallpaper version')+'"><button type="button" data-decor-variant="Blur" aria-pressed="true" disabled>Blur</button><button type="button" data-decor-variant="Clear" aria-pressed="false" disabled>Clear</button></div>':'';
 return '<section class="palette-gallery ir-gallery decorative-gallery'+(isVitrail?' vitrail-gallery':'')+'"><h2 id="palette-gallery">'+t(l,'테마 미리보기','Theme preview')+'</h2><div class="ir-workbench"><div class="ir-selected">'+(isVitrail?'<div class="vitrail-preview-title">':'')+'<strong>'+d.icon+' '+esc(t(l,d.ko,d.en))+(isVitrail?' <span data-decor-variant-label>Blur</span> v1.0':' · v1.0')+'</strong><span'+(isVitrail?' class="vitrail-preview-mode"':'')+'>'+t(l,d.mode==='dark'?'다크':'라이트',d.mode==='dark'?'Dark':'Light')+'</span>'+(isVitrail?'</div>'+variantToggle:'')+'</div><div class="ir-toolbar"><div class="ir-toggle" role="group" aria-label="'+t(l,'기기 화면','Device viewport')+'"><button type="button" data-decor-device="mobile" aria-pressed="true">'+t(l,'모바일','Mobile')+'</button><button type="button" data-decor-device="desktop" aria-pressed="false">PC</button></div><button type="button" class="ir-close-tab" data-decor-close>'+t(l,'채팅으로','Back to chat')+'</button></div><div id="iriver-preview" class="ir-device mobile"><div class="ir-viewport"><iframe id="iriver-native-frame" title="'+key+' '+t(l,'테마 미리보기','theme preview')+'" src="../assets/iriver-native/decorative.html?theme='+key+'&amp;lang='+l+'&amp;v='+version+'" loading="eager"></iframe></div></div><div class="ir-downloads"><a class="primary" '+(isVitrail?'data-decor-download ':'')+'download="'+d.themeFile+'" href="../assets/iriver-native/themes/'+d.themeFile+'?v='+version+'">'+(isVitrail?'<span data-decor-download-label>Blur</span> ':'')+t(l,'JSON 다운로드','Download JSON')+' ↓</a></div>'+(isVitrail?'<p class="ir-preview-note" data-decor-error role="status" hidden></p>':'')+'</div></section>';
}
export function decorativeCards(l){
 return decorativeThemes.map(d=>'<a class="theme-banner theme-index-card decorative-theme-banner" href="'+d.slug+'.html"><div class="palette-preview theme-card-preview" aria-hidden="true"><div class="mini-device decorative-mini-device '+d.mode+'"><div class="mini-theme-name">'+esc(d.ko)+'</div><div class="mini-screen"><span class="mini-portrait">'+d.icon+'</span><i></i><i></i><i></i></div><div class="mini-composer"><span>✿</span><span>◈</span><i></i><span>'+ (d.mode==='dark'?'🦋':'✦')+'</span></div></div></div><div><h3>'+esc(d.ko)+'</h3><p>'+esc(l==='ko'?d.koDesc:d.enDesc)+'</p><span class="inline-link">'+t(l,'테마 둘러보기','Explore theme')+' →</span></div></a>').join('');
}
