// Font Awesome Free 6.5.2 Solid (Fonticons, Inc.; SIL OFL 1.1).
// Reuse the site's existing native-preview font; do not affect themed guides.
const glyphs={
 'konggomul-talk':['f086','comments'],
 map:['f279','map'],
 'phrase-desk':['f1ab','language'],
 folio:['f07c','folder-open'],
 'sloth-guide':['f542','diagram-project'],
 'memory-books':['f02d','book'],
 'lorebook-ordering':['f24e','scale-balanced'],
 'worldinfo-info':['f0ac','globe'],
 'lore-manager':['f518','book-open'],
 characters:['f0c0','users'],
 persona:['f302','images'],
 'iriver-theme':['f025','headphones'],
 'nacre-theme':['f3a5','gem'],
 'vitrail-theme':['f4d8','seedling']
};
const tones={
 'konggomul-talk':'gold',map:'sage','phrase-desk':'blue',folio:'gold',
 'sloth-guide':'gold','memory-books':'gold','lorebook-ordering':'blue','worldinfo-info':'sage','lore-manager':'sage',
 characters:'gold',persona:'gold','iriver-theme':'blue','nacre-theme':'gold','vitrail-theme':'sage'
};
export function studioIcon(slug,legacy=''){
 const [glyph,name]=glyphs[slug]||['f059','circle-question'];
 return '<span class="legacy-icon" aria-hidden="true">'+legacy+'</span><span class="studio-icon" data-tone="'+(tones[slug]||'gold')+'" data-fa-icon="'+name+'" aria-hidden="true">&#x'+glyph+';</span>';
}
const actions={external:'f08e',next:'f105',download:'f019',back:'f060',forward:'f061',up:'f062'};
export function studioActionIcon(name,legacy){
 return '<span class="legacy-control-icon" aria-hidden="true">'+legacy+'</span><span class="studio-control-icon" aria-hidden="true">&#x'+actions[name]+';</span>';
}
