(()=>{
'use strict';
const gallery=document.querySelector('.ir-gallery'),data=window.iRiverPalettes;if(!gallery||!data)return;
const root=document.querySelector('#iriver-preview'),ko=document.documentElement.lang==='ko',t=(k,en)=>ko?k:en;
const buttons=[...gallery.querySelectorAll('[data-ir-palette]')],base=gallery.dataset.irBase;
const initialPalette=document.documentElement.dataset.siteTheme==='dark'?'Ravenclaw_Dark':'Plum_Milk';
let s={palette:initialPalette,variant:'highlighter',device:'mobile'},loaded=false;
const frame=document.createElement('iframe');frame.id='iriver-native-frame';frame.title=t('아이리버 실리태번 테마 체험','iRiver SillyTavern theme preview');frame.src='../assets/iriver-native/index.html?v=20261221-scrollbar-clip&ui=20261221-preview-start&palette='+initialPalette+'&lang='+(ko?'ko':'en');const viewport=window.mountThemePreviewViewport(root,frame,gallery);
function apply(){
 const p=data[s.palette];if(!p)return;
 root.dataset.palette=s.palette;root.dataset.variant=s.variant;
 viewport.setDevice(s.device);
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irPalette===s.palette)));
 gallery.querySelectorAll('[data-ir-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irVariant===s.variant)));
 gallery.querySelectorAll('[data-ir-device]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.irDevice===s.device)));
 gallery.querySelector('#ir-selected-name').textContent=buttons.find(b=>b.dataset.irPalette===s.palette)?.dataset.irLabel||s.palette;
 gallery.querySelector('#ir-selected-mode').hidden=['Light','Dark'].includes(s.palette);
 gallery.querySelector('#ir-selected-mode').textContent=p.mode==='light'?t('라이트','Light'):t('다크','Dark');
 const filename='iRiver_'+s.palette+'_'+(s.variant==='default'?'Default_Dialogue':'Highlighter')+'.json';
 const jsonLink=gallery.querySelector('#ir-json-download');
 jsonLink.href='../assets/iriver-native/themes/'+filename+'?v=20261221-scrollbar-clip';
 jsonLink.download=window.iRiverIcons[s.palette]+" "+filename;
 gallery.querySelector('#ir-zip-download').href=base+'downloads/iRiver_Theme_'+s.palette+'.zip';
 if(loaded)frame.contentWindow.iriverSelect(s.palette,s.variant,s.device);
}
frame.addEventListener('load',()=>{loaded=true;apply()});
window.iriverThemeFromFrame=(p,v)=>{if(data[p]&&['default','highlighter'].includes(v)){s.palette=p;s.variant=v;apply()}};
for(const b of buttons){const p=data[b.dataset.irPalette].default;const sw=b.querySelectorAll('.ir-swatch-colors i');[p.blur_tint_color,p.border_color,p.underline_text_color].forEach((c,i)=>sw[i].style.backgroundColor=c);}
gallery.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!gallery.contains(b))return;
 if(b.dataset.irPalette)s.palette=b.dataset.irPalette;
 else if(b.dataset.irVariant)s.variant=b.dataset.irVariant;
 else if(b.dataset.irDevice)s.device=b.dataset.irDevice;
 else if(b.dataset.irClose){frame.contentWindow.iriverCloseTab?.();return;}
 else return;apply();
});
apply();
})();