const fs=require('node:fs'),assert=require('node:assert/strict'),postcss=require('postcss'),{chromium}=require('playwright'),{PNG}=require('pngjs');
const specs=[['Nacre','nacre-theme','ad8e70fdc693063cd5508374b91e0950bd73a932'],['Vitrail','vitrail-theme','e22224160e2bc777b39fcea4e0ec166d63821afb']];
const out='qa-decorative-results';
fs.mkdirSync(out,{recursive:true});
const urlRE=/url\(\s*(["'])(data:image\/svg\+xml(?:;charset=[^,]+)?,[^"']*)\1\s*\)/g;
const raw=async u=>{const r=await fetch(u);if(!r.ok)throw Error(r.status+' '+u);return r.text()};
function compactURI(uri){
  const i=uri.indexOf(','),s=decodeURIComponent(uri.slice(i+1)),prefix=uri.slice(0,i+1);
  const p=prefix+encodeURIComponent(s).replace(/%(?:2F|3A|3B|3D|2C|2B|24|26|40|5B|5D)/gi,x=>String.fromCharCode(parseInt(x.slice(1),16)));
  assert.equal(decodeURIComponent(p.slice(i+1)),s);
  const b='data:image/svg+xml;base64,'+Buffer.from(s,'utf8').toString('base64');
  const candidates=[uri,p,b];return candidates.sort((a,b)=>a.length-b.length)[0];
}
function cleanCSS(css){
  const root=postcss.parse(css),all=[];root.walkRules(r=>all.push(r));const seen=new Map();let redundant=0,variables=0,empty=0;
  function scope(r){let p=r.parent,keys=[];while(p&&p.type!=='root'){if(p.type==='atrule')keys.unshift('@'+p.name+' '+p.params);else return null;p=p.parent;}return keys.join('\x01')}
  for(const r of all.reverse()){
    const sc=scope(r);if(sc===null||/@(?:keyframes|-\w+-keyframes|layer|scope|container)\b/.test(sc))continue;
    const key=sc+'\x02'+r.selector.trim(),memo=seen.get(key)||new Map();seen.set(key,memo);
    for(const d of [...r.nodes].reverse()){
      if(d.type!=='decl')continue;
      const k=d.prop+'\x03'+!!d.important,arr=memo.get(k)||[];
      const same=arr.includes(d.value),custom=d.prop.startsWith('--')&&arr.length&&!arr.some(v=>/^\s*(?:revert|revert-layer)\s*$/i.test(v));
      if(same||custom){d.remove();redundant++;continue;}
      arr.push(d.value);memo.set(k,arr);
    }
    if(!r.nodes.some(n=>n.type!=='comment')&&r.nodes.length===0){r.remove();empty++}
  }
  // Keep private asset variables unless proven unreferenced after cascade-safe deduplication.
  for(let round=0;round<4;round++){
    const s=root.toString(),unused=[];
    root.walkDecls(/^--(?:decor-|nacre-|vitrail-|composer-|edition-|panel-|toast-)/,d=>{
      if(!new RegExp('var\\(\\s*'+d.prop+'(?=[,\\s)])').test(s)&&!['--composer-surround','--composer-material','--composer-object-menu','--composer-object-extensions','--composer-object-send'].includes(d.prop))unused.push(d);
    });
    if(!unused.length)break;for(const d of unused){d.remove();variables++}
  }
  // A constant-color gradient above an identical solid backing is unnecessary.
  if(root.toString().includes('linear-gradient(0deg,#f8f1e6,#f8f1e6) center / 100% 100% no-repeat #f8f1e6')){
    root.walkDecls('background',d=>{d.value=d.value.replace(',linear-gradient(0deg,#f8f1e6,#f8f1e6) center / 100% 100% no-repeat #f8f1e6',' #f8f1e6')});
  }
  return {root,redundant,variables,empty};
}
async function raster(page,uri,name){
  return page.evaluate(async({uri,name})=>{
    const load=async(src)=>{const im=new Image();im.src=src;await im.decode();return im};
    const im=await load(uri),wall=name.includes('wallpaper'),scale=wall?1:2;
    const w=im.naturalWidth*scale,h=im.naturalHeight*scale;
    if(!w||!h||w*h>4000000)return null;
    const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(im,0,0,w,h);const base=ctx.getImageData(0,0,w,h).data;
    if(!base.some(x=>x!==0))return null;
    const options=[c.toDataURL('image/png'),...([.99,.97,.95,.93,.90,.87,.84].map(q=>c.toDataURL('image/webp',q)))].sort((a,b)=>a.length-b.length);
    for(const candidate of options){
      // Lossless PNG or visually near-identical WebP, with alpha preserved.
      if(candidate.length>=uri.length||!/^data:image\/(?:webp|png);base64,/.test(candidate))continue;
      const a=await load(candidate);ctx.clearRect(0,0,w,h);ctx.drawImage(a,0,0,w,h);const next=ctx.getImageData(0,0,w,h).data;
      let sum=0,pixels=0,alpha=0;for(let i=0;i<base.length;i+=4){
        const da=Math.abs(base[i+3]-next[i+3]);alpha=Math.max(alpha,da);
        let max=0;for(let k=0;k<3;k++){let d=Math.abs(base[i+k]*base[i+3]/255-next[i+k]*next[i+3]/255);sum+=d;max=Math.max(max,d)}if(max>12)pixels++;
      }
      const mae=sum/(w*h*3),large=pixels/(w*h);
      if(alpha<=1&&mae<=1.15&&large<=.004)return {uri:candidate,w,h,mae,large,alpha};
    }
    return null;
  },{uri,name});
}
function pixelDiff(a,b){
  a=PNG.sync.read(a);b=PNG.sync.read(b);assert.equal(a.width,b.width);assert.equal(a.height,b.height);
  let sum=0,large=0;for(let i=0;i<a.data.length;i+=4){let m=0;for(let k=0;k<3;k++){const d=Math.abs(a.data[i+k]-b.data[i+k]);sum+=d;m=Math.max(m,d)}if(m>15)large++}
  const w=a.width,h=a.height;let smoothSum=0,smoothLarge=0;
  // Ignore subpixel antialiasing noise only after comparing exact computed
  // geometry/paint properties. A 3x3 low-pass retains layout and material shifts.
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){let max=0;for(let k=0;k<3;k++){
    let av=0,bv=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      const i=((y+dy)*w+x+dx)*4+k;av+=a.data[i];bv+=b.data[i];
    }
    const d=Math.abs(av-bv)/9;smoothSum+=d;max=Math.max(max,d);
  }if(max>15)smoothLarge++}
  const n=(w-2)*(h-2);
  return {mae:sum/(w*h*3),large:large/(w*h),smoothMAE:smoothSum/(n*3),smoothLarge:smoothLarge/n};
}
async function shot(browser,theme,body,device,tab){
  const ctx=await browser.newContext({viewport:device==='mobile'?{width:390,height:844}:{width:1440,height:900},deviceScaleFactor:1,isMobile:device==='mobile',hasTouch:device==='mobile',locale:'ko-KR',reducedMotion:'reduce'});
  try{
    const page=await ctx.newPage();
    await page.route('**/assets/iriver-native/themes/'+theme+'.json*',r=>r.fulfill({contentType:'application/json',body}));
    const resp=await page.goto('https://ambasas2.github.io/ko/'+(theme==='Nacre'?'nacre-theme':'vitrail-theme')+'.html',{waitUntil:'domcontentloaded'});
    assert.ok(resp.ok());
    const frame=page.frameLocator('#iriver-native-frame'),root=frame.locator('#preview-root[data-ready=true]');
    await root.waitFor({timeout:30000});
    // Compare steady-state rendering, not differences in transition phase.
    await frame.locator('html').evaluate(el=>{const style=el.ownerDocument.createElement('style');style.textContent='*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important;animation-duration:0s!important;animation-delay:0s!important}';el.ownerDocument.head.append(style)});
    if(device==='desktop')await page.locator('[data-decor-device="desktop"]').click();
    if(tab==='options')await frame.locator('#options_button').click();
    else if(tab==='extensionsMenu')await frame.locator('#extensionsMenuButton').click();
    else if(tab!=='chat')await frame.locator('[data-ir-tab="'+tab+'"]').click();
    await frame.locator('html').evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
    await page.mouse.move(0,0);
    await page.waitForTimeout(400);
    const skin=tab==='options'||tab==='extensionsMenu'?await frame.locator('#'+tab).evaluate(el=>{const s=getComputedStyle(el);return [s.backgroundColor,s.backgroundImage,s.opacity]}):null;
    const geom=await frame.locator('#send_form').evaluate(el=>{const s=getComputedStyle(el);return [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft]});
    const layout=await root.evaluate(el=>Array.from(el.querySelectorAll('*')).filter(x=>{
      const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(x).visibility!=='hidden'
    }).map(x=>{
      const r=x.getBoundingClientRect(),s=getComputedStyle(x);
      const properties=['display','position','opacity','color','backgroundColor','fontSize','fontFamily','fontWeight','lineHeight','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderRadius','padding','margin','boxShadow','textShadow','backdropFilter'];
      return [x.tagName,x.id,Array.from(x.classList).join(' '),...[r.x,r.y,r.width,r.height].map(n=>Math.round(n*10)/10),...properties.map(k=>s[k])];
    }));
    const png=await page.locator('#iriver-native-frame').screenshot({animations:'disabled',timeout:30000});
    return {png,skin,geom,layout};
  }finally{await ctx.close()}
}
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),args:['--no-sandbox']});
  const rasterPage=await browser.newPage();const report=[];
  try{
    for(const [name,repo,sha] of specs){
      const original=await raw('https://raw.githubusercontent.com/AmbasaS2/'+repo+'/'+sha+'/'+name+'.json'),j=JSON.parse(original),oldCSS=j.custom_css;
      const {root,redundant,variables,empty}=cleanCSS(oldCSS),decls=[];root.walkDecls(d=>{if(d.value.includes('data:image/svg+xml,'))decls.push(d)});
      const assets=[];for(const d of decls){
        const matches=[...d.value.matchAll(urlRE)];for(const m of matches){
          const uri=m[2],svg=decodeURIComponent(uri.slice(uri.indexOf(',')+1));let replacement=compactURI(uri),stats=null;
          // Flatten only static, image-backed SVGs. Pure vector icons stay vector.
          if(/<image\b/.test(svg)&&/--(?:decor-wallpaper|vitrail-upper-|composer-(?:material|cap-|surround))/.test(d.prop)){
            try{stats=await raster(rasterPage,uri,d.prop);if(stats&&stats.uri.length<replacement.length)replacement=stats.uri;else stats=null}catch(e){console.warn('Raster kept original',name,d.prop,String(e))}
          }
          if(replacement!==uri){d.value=d.value.replace(m[0],'url("'+replacement+'")');assets.push({name:d.prop,from:uri.length,to:replacement.length,raster:stats?{w:stats.w,h:stats.h,mae:stats.mae,large:stats.large,alpha:stats.alpha}:null})}
        }
      }
      j.custom_css=root.toString();assert.equal(JSON.parse(JSON.stringify(j)).name,JSON.parse(original).name);
      assert.ok(j.custom_css.includes('padding:3px 8px 8px !important;'));
      assert.ok(!j.custom_css.toLowerCase().includes('iriver'));
      assert.ok(j.custom_css.includes('body :is(#options,#extensionsMenu)[id]'));
      assert.ok(j.custom_css.length<oldCSS.length);
      const updated=JSON.stringify(j,null,2)+'\n',checks=[];
      console.log('CANDIDATE',name,JSON.stringify({old:Buffer.byteLength(original),new:Buffer.byteLength(updated),redundant,variables,empty,assets}));
      fs.writeFileSync(out+'/'+name+'.json',updated);
      for(const device of ['mobile','desktop'])for(const tab of ['chat','options','extensionsMenu','user','openai']){
        const a=await shot(browser,name,original,device,tab),b=await shot(browser,name,updated,device,tab);
        const diff=pixelDiff(a.png,b.png);assert.deepEqual(a.skin,b.skin);assert.deepEqual(a.geom,b.geom);
        assert.deepEqual(a.layout,b.layout,'Computed geometry/paint parity: '+name+' '+device+' '+tab);
        checks.push({device,tab,...diff});console.log('VISUAL',name,device,tab,JSON.stringify(diff));
        fs.writeFileSync(out+'/'+name+'-'+device+'-'+tab+'-before.png',a.png);fs.writeFileSync(out+'/'+name+'-'+device+'-'+tab+'-after.png',b.png);
        assert.ok(diff.mae<=2.0&&diff.smoothMAE<=1.15&&diff.smoothLarge<=.012,'Material/layout visual change exceeds threshold: '+name+' '+device+' '+tab+' '+JSON.stringify(diff));
      }
      fs.writeFileSync(out+'/'+name+'.json',updated);report.push({name,sha,oldBytes:Buffer.byteLength(original),newBytes:Buffer.byteLength(updated),redundant,variables,empty,assets,checks});
      console.log('RESULT',name,report[report.length-1].oldBytes,report[report.length-1].newBytes,'duplicate declarations',redundant);
    }
    fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2)+'\n');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});