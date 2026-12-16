// Bilingual decorative theme guides.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(l,k,e)=>l==='ko'?k:e;
export const decorativeThemes=[
 {slug:'nacre-theme',repo:'nacre-theme',themeFile:'Nacre.json',icon:'🦋',en:'Nacre Dark',ko:'나비 자개 다크',koDesc:'검은 옻칠에 매화와 나비를 새긴 오색 자개.',enDesc:'Iridescent plum blossoms and butterflies on black lacquer.',mode:'dark'},
 {slug:'nacre-light-theme',repo:'nacre-theme',themeFile:'Nacre-Pearl.json',icon:'🦋',en:'Nacre Light',ko:'나비 자개 라이트',koDesc:'진주빛 물결을 담은 백자개와 은백.',enDesc:'Pearlescent waves in White Pearl and Silver.',mode:'light'},
 {slug:'vitrail-theme',repo:'vitrail-theme',themeFile:'Vitrail-Blur.json',icon:'💠',en:'Vitrail Light',ko:'유리정원 라이트',koDesc:'아이리스가 피는 햇살 가득한 유리 온실.',enDesc:'A sunlit stained-glass conservatory filled with irises.',mode:'light'},
 {slug:'vitrail-dark-theme',repo:'vitrail-theme',themeFile:'Vitrail-Dark-Blur.json',icon:'💠',en:'Vitrail Dark',ko:'유리정원 다크',koDesc:'눈 쌓인 스테인드글라스와 보랏빛 히아신스.',enDesc:'Snow on stained glass, framed by violet hyacinths.',mode:'dark'}
].map(d=>({...d,id:d.slug,group:'theme',decorative:true,base:'https://raw.githubusercontent.com/AmbasaS2/'+d.repo+'/main/',branch:'main',file:'README.md'}));

const version='20261216-inlay-notices';
function editions(d,l){
 const options=d.repo==='nacre-theme'?[
  ['Nacre',t(l,'다크','Dark'),t(l,'검은 옻칠 위에 오색 자개로 나비와 매화, 파도를 새겼어요.','Iridescent butterflies, plum blossoms and waves stand out against black lacquer.')],
  ['Nacre-Pearl',t(l,'백자개','White Pearl'),t(l,'진주빛 바탕에 옅은 분홍빛과 비취빛이 감돌아요.','Soft pink and jade highlights catch the light on a pearl-white ground.')],
  ['Nacre-Silver',t(l,'은백','Silver'),t(l,'나비와 파도를 은회색으로 차분하게 담았어요.','Silver and soft grey bring out the contours of the wings and waves.')]
 ]:[
  ['Vitrail',t(l,'라이트','Light'),t(l,'아이리스가 피는 유리 온실에 앤티크 골드로 테두리를 둘렀어요.','Irises and antique gold frame a sunlit glass conservatory.')],
  ['Vitrail-Dark',t(l,'겨울 밤','Winter Night'),t(l,'스테인드글라스 창틀에 눈이 쌓이고 보랏빛 히아신스가 채팅창을 감싸요.','Snow rests on the curves of the stained glass, with violet hyacinths framing the chat.')]
 ];
 return options.filter(([file])=>d.themeFile===file+'.json'||d.themeFile===file+'-Blur.json'||(d.slug==='nacre-light-theme'&&file==='Nacre-Silver'));
}
const url=file=>'../assets/iriver-native/themes/'+file+'.json?v='+version;
export function decorativeRender(d,l){
 const glass=d.repo==='vitrail-theme',items=editions(d,l);
 const design=items.map(([,label,desc])=>'<p><strong>'+label+'</strong> · '+desc+'</p>');
 const variants=glass?[d.slug==='vitrail-dark-theme'?t(l,'Blur는 채팅창 뒤에 반투명한 회보라색 막을 한 겹 더해요. Clear는 유리 무늬가 그대로 비쳐요.','Blur adds a translucent violet-grey layer behind the chat. Clear leaves the stained glass visible.'):t(l,'Blur는 배경이 부드럽게 흐려지고, Clear는 유리와 꽃의 윤곽이 선명하게 보여요.','Blur softens the background. Clear keeps the glass and flowers in sharp focus.')]:[];
 const downloads=items.map(([file,label])=>'<div class="decor-files"><strong>'+label+'</strong>'+ (glass?['Blur','Clear']:['']).map(effect=>{
   const key=file+(effect?'-'+effect:'');
   return '<a class="primary" download="'+key+'.json" href="'+url(key)+'" aria-label="'+label+' '+effect+' '+t(l,'다운로드','download')+'">'+(effect||'JSON')+' ↓</a>';
 }).join('')+'</div>').join('');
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
 ['design',t(l,'테마 디자인','Design'),design.join('')+variants.map(p=>'<p>'+esc(p)+'</p>').join('')],
 ['features',t(l,'공통 지원 기능','Shared features'),'<ul>'+features.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'],
 ['install',t(l,'테마 적용 방법','How to install'),'<ol class="step-list"><li>'+t(l,'미리보기에서 원하는 테마를 고르고 JSON 파일을 다운로드합니다.','Choose a theme in the preview and download its JSON file.')+'</li><li>'+t(l,'실리태번 사용자 설정 → UI 테마 → 테마 파일 가져오기에서 다운로드한 파일을 선택합니다.','In SillyTavern, go to User Settings → UI Theme → Import a theme file and select the downloaded file.')+'</li><li>'+t(l,'테마 내장 배경을 사용하려면 배경 탭에서 기본 투명 배경을 선택합니다.','Select the default transparent background to display the built-in wallpaper.')+'</li></ol>'+downloads],
 ['license',t(l,'라이선스','License'),'<p>Copyright © 2026 AmbasaS2<br>GNU Affero General Public License v3.0 · <a href="https://github.com/AmbasaS2/'+d.repo+'/blob/main/LICENSE">LICENSE</a></p>']
 ];
 return {body:sections.map(([id,title,html])=>'<section><h2 id="'+id+'">'+esc(title)+'</h2>'+html+'</section>').join(''),toc:sections.map(([id,name])=>({id,name,level:'h2'})),searchText:[d.koDesc,d.enDesc,...items.flat(),...variants,...features].join(' ')};
}
export function decorativeGallery(d,l){
 const sibling=decorativeThemes.find(x=>x.repo===d.repo&&x.mode!==d.mode);
 const link='<a class="decor-sibling" href="'+sibling.slug+'.html">'+esc(t(l,sibling.ko,sibling.en))+' →</a>';
 const key=d.themeFile.replace('.json','');
 const isVitrail=d.repo==='vitrail-theme', items=editions(d,l);
 const choices=items.length===1?'':'<div class="ir-toggle decor-editions" role="group" aria-label="'+t(l,'테마 선택','Theme')+'">'+items.map(([value,label],i)=>'<button type="button" data-decor-edition="'+value+'" aria-pressed="'+(i===0)+'" disabled>'+label+'</button>').join('')+'</div>';
 const variantToggle=isVitrail?'<div class="ir-toggle" role="group" aria-label="'+t(l,'배경 버전','Wallpaper version')+'"><button type="button" data-decor-variant="Blur" aria-pressed="true" disabled>Blur</button><button type="button" data-decor-variant="Clear" aria-pressed="false" disabled>Clear</button></div>':'';
 return '<section class="palette-gallery ir-gallery decorative-gallery'+(isVitrail?' vitrail-gallery':'')+'" data-family="'+items[0][0]+'"><div class="decor-heading"><h2 id="palette-gallery">'+t(l,'테마 미리보기','Theme preview')+'</h2>'+link+'</div><div class="ir-workbench"><div class="ir-selected"><div class="vitrail-preview-title"><strong>'+d.icon+' '+esc(t(l,d.ko,d.en))+'</strong><span class="vitrail-preview-mode">v1.0</span></div><div class="decor-choices">'+choices+variantToggle+'</div></div><div class="ir-toolbar"><div class="ir-toggle" role="group" aria-label="'+t(l,'기기 화면','Device viewport')+'"><button type="button" data-decor-device="mobile" aria-pressed="true">'+t(l,'모바일','Mobile')+'</button><button type="button" data-decor-device="desktop" aria-pressed="false">PC</button></div><button type="button" class="ir-close-tab" data-decor-close>'+t(l,'채팅으로','Back to chat')+'</button></div><div id="iriver-preview" class="ir-device mobile"><div class="ir-viewport"><iframe id="iriver-native-frame" title="'+key+' '+t(l,'테마 미리보기','theme preview')+'" src="../assets/iriver-native/decorative.html?theme='+key+'&amp;lang='+l+'&amp;v='+version+'" loading="eager"></iframe></div></div><div class="ir-downloads"><a class="primary" data-decor-download download="'+d.themeFile+'" href="'+url(key)+'"><span data-decor-download-label>'+(isVitrail?'Blur':items[0][1])+'</span> '+t(l,'JSON 다운로드','Download JSON')+' ↓</a></div><p class="ir-preview-note" data-decor-error role="status" hidden></p></div></section>';
}
export function decorativeCards(l){
 return decorativeThemes.map(d=>'<a class="theme-banner theme-index-card decorative-theme-banner '+d.slug+'-card" href="'+d.slug+'.html"><div class="palette-preview theme-card-preview" aria-hidden="true"><div class="mini-device decorative-mini-device '+d.mode+'"><div class="mini-theme-name">'+esc(t(l,d.ko,d.en))+'</div><div class="mini-screen"><span class="mini-portrait">'+d.icon+'</span><i></i><i></i><i></i></div><div class="mini-composer"><span>✿</span><span>◈</span><i></i><span>'+ (d.repo==='nacre-theme'?'🦋':'✦')+'</span></div></div></div><div><h3>'+esc(t(l,d.ko,d.en))+'</h3><p>'+esc(l==='ko'?d.koDesc:d.enDesc)+'</p><span class="inline-link">'+t(l,'테마 둘러보기','Explore theme')+' →</span></div></a>').join('');
}
