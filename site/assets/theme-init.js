// A guide's own skin is independent of the visitor's general site preference.
(()=>{const root=document.documentElement,page=location.pathname.split('/').pop();
const guides={
 'nacre-theme.html':['nacre','dark','Nacre'],
 'nacre-light-theme.html':['nacre','light','Nacre-Pearl'],
 'vitrail-theme.html':['vitrail','light','Vitrail-Blur'],
 'vitrail-dark-theme.html':['vitrail','dark','Vitrail-Dark-Blur']
};
const [skin,mode,art]=guides[page]||[page==='iriver-theme.html'?'iriver':'site'];
if(art)root.dataset.guideArt=art;
let stored;try{stored=localStorage.getItem('ambasa-theme')}catch{}
const preference=stored==='dark'||stored==='light'?stored:'light';
root.dataset.pageSkin=skin;root.dataset.siteTheme=preference;
root.dataset.theme=mode||preference;
})();
