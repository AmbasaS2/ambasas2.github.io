// A guide's own skin is independent of the visitor's general site preference.
(()=>{const root=document.documentElement,page=location.pathname.split('/').pop();
const skin=page==='nacre-theme.html'?'nacre':page==='vitrail-theme.html'?'vitrail':page==='iriver-theme.html'?'iriver':'site';
let stored;try{stored=localStorage.getItem('ambasa-theme')}catch{}
const preference=stored==='dark'||stored==='light'?stored:'light';
root.dataset.pageSkin=skin;root.dataset.siteTheme=preference;
root.dataset.theme=skin==='nacre'?'dark':skin==='vitrail'?'light':preference;
})();
