import fs from 'node:fs';
import * as cheerio from 'cheerio';
fs.mkdirSync('stlo-preview',{recursive:true});
const css=['style.css','stlo-guide-v1.css'].map(name=>fs.readFileSync('site/assets/'+name,'utf8')).join('\n').replace(/<\/style/gi,'<\\/style');
const app=fs.readFileSync('site/assets/app.js','utf8');
const help=app.slice(app.indexOf('function previewHelpButton('));
const theme=fs.readFileSync('site/assets/site-theme.css','utf8');
const helpStyle=theme.slice(theme.indexOf('.preview-help-dialog{'));
const js=(help+'\n'+fs.readFileSync('site/assets/stlo-guide-v1.js','utf8')).replace(/<\/script/gi,'<\\/script');
for(const l of ['ko','en']){
 const $=cheerio.load(fs.readFileSync('site/'+l+'/lorebook-ordering.html','utf8'));
 const article=$('article.doc');
 article.find('a[href]').each((_,el)=>{const a=$(el),href=a.attr('href');if(!href.startsWith('#'))a.attr('href',new URL(href,'https://ambasas2.github.io/'+l+'/lorebook-ordering.html').href)});
 const title=l==='ko'?'게으름뱅이 로어북 예산 관리기':'Lorebook Ordering (Sloth)';
 const header='<header class="offline-head"><h1>'+title+'</h1><nav><a href="'+(l==='ko'?'en':'ko')+'-stlo.html">'+(l==='ko'?'English':'한국어')+'</a><button id="offline-theme">'+(l==='ko'?'테마 전환':'Toggle theme')+'</button></nav></header>';
 fs.writeFileSync('stlo-preview/'+l+'-stlo.html','<!doctype html><html lang="'+l+'" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+css+helpStyle+'body{display:block!important;min-width:0!important}.offline-wrap{max-width:850px;margin:0 auto;padding:24px 16px 60px}.offline-head{margin-bottom:28px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.offline-head h1{font-size:24px;margin:0}.offline-head nav{display:flex;gap:12px;align-items:center}.offline-head button{font:inherit;cursor:pointer;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:5px 9px}.offline-wrap .doc{width:auto;max-width:none;margin:0;padding:0}</style></head><body data-lang="'+l+'"><main class="offline-wrap">'+header+'<article class="doc">'+article.html()+'</article></main><script>'+js+'</script><script>document.getElementById("offline-theme").addEventListener("click",()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==="dark"?"light":"dark"})</script></body></html>');
}
