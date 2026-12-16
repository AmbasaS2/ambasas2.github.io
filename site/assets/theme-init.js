// Guide choices are independent of the visitor's general site preference.
(()=>{
 const root=document.documentElement,page=location.pathname.split('/').pop();
 const skin=({'nacre-theme.html':'nacre','vitrail-theme.html':'vitrail','iriver-theme.html':'iriver'})[page]||'site';
 let stored;try{stored=localStorage.getItem('ambasa-theme')}catch{}
 root.dataset.pageSkin=skin;
 root.dataset.theme=root.dataset.siteTheme=stored==='dark'?'dark':'light';
 if(skin!=='nacre'&&skin!=='vitrail')return;
 const params=new URLSearchParams(location.search),mode=params.get('mode');
 const dark=mode==='dark'||(mode!=='light'&&skin==='nacre');
 root.dataset.theme=dark?'dark':'light';
 root.dataset.guideArt=skin==='nacre'
  ?(dark?'Nacre':params.get('finish')==='silver'?'Nacre-Silver':'Nacre-Pearl')
  :(dark?'Vitrail-Dark-':'Vitrail-')+(params.get('effect')==='clear'?'Clear':'Blur');
})();
