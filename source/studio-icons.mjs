// Font Awesome Free 6.5.2 Solid (Fonticons, Inc.; SIL OFL 1.1).
// Reuse the site's existing native-preview font on every site page, not inside preview frames.
const glyphs={
 'konggomul-talk':['f086','comments'],
 map:['f279','map'],
 'phrase-desk':['f1ab','language'],
 folio:['f07c','folder-open'],
 'chat-kit':['f0ad','wrench'],
 'sloth-guide':['f542','diagram-project'],
 'memory-books':['f02d','book'],
 'lorebook-ordering':['f24e','scale-balanced'],
 'worldinfo-info':['f0ac','globe'],
 'lore-manager':['f518','book-open'],
 characters:['f6e8','hat-wizard'],
 persona:['f302','images'],
 'iriver-theme':['f025','headphones'],
 'nacre-theme':['f3a5','gem'],
 'vitrail-theme':['f4d8','seedling']
};
const tones={
 'konggomul-talk':'gold',map:'sage','phrase-desk':'blue',folio:'gold','chat-kit':'sage',
 'sloth-guide':'gold','memory-books':'gold','lorebook-ordering':'blue','worldinfo-info':'sage','lore-manager':'sage',
 characters:'gold',persona:'gold','iriver-theme':'blue','nacre-theme':'gold','vitrail-theme':'sage'
};
export function studioIcon(slug){
 const [glyph,name]=glyphs[slug]||['f059','circle-question'];
 return '<span class="studio-icon" data-tone="'+(tones[slug]||'gold')+'" data-fa-icon="'+name+'" aria-hidden="true">&#x'+glyph+';</span>';
}
const actions={external:'f08e',previous:'f104',next:'f105',download:'f019',back:'f060',forward:'f061',up:'f062',list:'f03a'};
export function studioActionIcon(name){
 return '<span class="studio-control-icon" aria-hidden="true">&#x'+actions[name]+';</span>';
}
