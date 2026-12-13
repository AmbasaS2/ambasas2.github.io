// Pure transform: keep every original touch exclusion and expand the rightmost
// selector into individually indexable subjects. No new behavior or assets.
function splitComma(s){
 let depth=0,br=0,q='',start=0,out=[];
 for(let i=0;i<s.length;i++){
  let c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}
  if(c==='"'||c==="'"){q=c;continue}
  if(c==='(')depth++;else if(c===')')depth--;else if(c==='[')br++;else if(c===']')br--;
  else if(c===','&&!depth&&!br){out.push(s.slice(start,i).trim());start=i+1}
 }
 out.push(s.slice(start).trim());return out;
}
function endParen(s,start){
 let q='',d=0;
 for(let i=start;i<s.length;i++){let c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(c==='(')d++;else if(c===')'&&!--d)return i}
 throw Error('Unclosed selector');
}
function expandTail(s){
 // Expand only a subject :is(), never a group in the ancestor scope.
 let depth=0,q='',last=-1;
 for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(!depth&&s.startsWith(':is(',i))last=i;if(c==='(')depth++;else if(c===')')depth--}
 if(last<0)return [s];
 const end=endParen(s,last+3);
 if(end!==s.length-1)return [s];
 return splitComma(s.slice(last+4,end)).flatMap(x=>expandTail(s.slice(0,last)+x));
}
function touchOptimize(css,expanded=true){
 const marker='/* Touch-only controls: suppress native selection, drag and callouts. */';
 const a=css.indexOf(marker),b=css.indexOf('/* Restore visible focus',a);if(a<0||b<0)throw Error('Touch rule missing');
 const old=css.slice(a,b),start=old.indexOf(':is('),end=endParen(old,start+3),brace=old.indexOf(' {',end);
 const branches=splitComma(old.slice(start+4,end)),suffix=old.slice(end+1,brace).replace(/\s+/g,' ').trim();
 const subjects=expanded?branches.flatMap(expandTail):branches;
 const selector=subjects.map(x=>x.replace(/\s+/g,' ')+suffix).join(',\n    ');
 const result=old.slice(0,start)+selector+old.slice(brace);
 if(subjects.length<15||result===old)throw Error('Unexpected touch transform');
 return {css:css.slice(0,a)+result+css.slice(b),subjects:subjects.length,originalSelector:old.slice(start,brace),newSelector:selector};
}
// Remove only exact redundant declarations within the same conditional context
// and exact selector. Later identical declarations win on every matching element.
function exactCleanup(css){
 function tokens(start,end,stops){
  let out=[],last=start,q='',p=0,b=0;
  for(let i=start;i<end;i++){const c=css[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'"){q=c;continue}if(c==='/'&&css[i+1]==='*'){const n=css.indexOf('*/',i+2);if(n<0)throw Error('comment');i=n+1;continue}if(c==='\\'){i++;continue}if(c==='(')p++;else if(c===')')p--;else if(c==='[')b++;else if(c===']')b--;
   if(!p&&!b&&stops.includes(c)){const x={start:last,end:i,delim:c};out.push(x);last=i+1;
    if(c==='{'){let d=1,j=i+1,qq='';for(;j<end;j++){const z=css[j];if(qq){if(z==='\\')j++;else if(z===qq)qq='';continue}if(z==='"'||z==="'"){qq=z;continue}if(z==='/'&&css[j+1]==='*'){j=css.indexOf('*/',j+2)+1;continue}if(z==='\\'){j++;continue}if(z==='{')d++;else if(z==='}'&&!--d)break}if(j>=end)throw Error('block');x.close=j;i=j;last=j+1}
   }
  }
  if(last<end)out.push({start:last,end,delim:''});return out;
 }
 const clean=x=>x.replace(/\/\*[\s\S]*?\*\//g,'').trim();
 const rules=[];
 function walk(start,end,context){
  for(const x of tokens(start,end,'{;')){
   if(x.delim!=='{')continue;const sel=clean(css.slice(x.start,x.end));
   if(sel.startsWith('@')){if(/^@(media|supports|container)\b/.test(sel))walk(x.end+1,x.close,context+'\u0000'+sel);continue}
   let declarations=[];for(const y of tokens(x.end+1,x.close,';')){
    const raw=css.slice(y.start,y.end),decl=clean(raw);
    if(!/^[-\w]+\s*:/.test(decl))continue;
    // Retain comments and avoid stripping any asset or custom property.
    if(/\/\*|data:|^--/.test(raw.trim()))continue;
    declarations.push({key:decl,start:y.start,end:y.end+(y.delim===';'?1:0)});
   }
   rules.push({context,sel,declarations});
  }
 }
 walk(0,css.length,'');const seen=new Set(),remove=[];
 for(let i=rules.length-1;i>=0;i--){const r=rules[i];for(let j=r.declarations.length-1;j>=0;j--){const d=r.declarations[j],k=r.context+'\u0000'+r.sel+'\u0000'+d.key;if(seen.has(k))remove.push([d.start,d.end]);else seen.add(k)}}
 let out=css;for(const [a,b] of remove.sort((a,b)=>b[0]-a[0]))out=out.slice(0,a)+out.slice(b);
 // Empty rules are harmless but remove those containing only whitespace.
 out=out.replace(/(^|\n)([ \t]*[^{}\n]+)\{\s*\}/g,'$1');
 return {css:out,duplicates:remove.length};
}

module.exports={touchOptimize,exactCleanup};
