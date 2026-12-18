// Functional outline icons for the neutral site shell. The themed guides keep their original marks.
const glyphs={
 'konggomul-talk':'<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 3 1.3-5.3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11.5h7m-7 3h4"/>',
 'map':'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
 'phrase-desk':'<path d="M3 5h12M9 3v2M6 5c0 5 3 7 7 9M12 5c0 4-4 8-8 10m9 5 4-10 4 10m-6.5-4h5"/>',
 'folio':'<path d="M3 6h7l2 3h9v11H3z"/><path d="M3 9h9"/>',
 'sloth-guide':'<rect x="2" y="4" width="8" height="7" rx="1"/><rect x="14" y="13" width="8" height="7" rx="1"/><path d="M10 7.5h8V13M6 11v5.5h8"/>',
 'memory-books':'<path d="M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 14h16M7 7h8"/>',
 'lorebook-ordering':'<path d="M12 3v18M6 21h12M4 7h16M6 7l-3 6h6L6 7Zm12 0-3 6h6l-3-6Z"/>',
 'worldinfo-info':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z"/>',
 'lore-manager':'<path d="M3 4h18v16H3zm6 0v16m6-16v16M5 8h2m4 0h2m4 0h2"/>',
 'characters':'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="9" r="3"/><path d="M6 19c0-4 2-6 6-6s6 2 6 6"/>',
 'iriver-theme':'<rect x="5" y="2" width="14" height="20" rx="3"/><rect x="8" y="5" width="8" height="8" rx="1"/><circle cx="12" cy="17" r="2"/>',
 'nacre-theme':'<path d="M12 12c-3-7-10-7-10 0s7 7 10 0c3-7 10-7 10 0s-7 7-10 0Z"/>',
 'vitrail-theme':'<path d="m12 2 10 10-10 10L2 12 12 2Zm0 0v20M2 12h20"/>'
};
const tones={
 'konggomul-talk':'gold',map:'sage','phrase-desk':'blue',folio:'gold',
 'sloth-guide':'gold','memory-books':'gold','lorebook-ordering':'blue','worldinfo-info':'sage','lore-manager':'sage',
 characters:'gold','iriver-theme':'blue','nacre-theme':'gold','vitrail-theme':'sage'
};
export function studioIcon(slug,legacy=''){
 const g=glyphs[slug]||'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12h8m-4-4v8"/>';
 return '<span class="legacy-icon" aria-hidden="true">'+legacy+'</span><svg class="studio-icon" data-tone="'+(tones[slug]||'gold')+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+g+'</svg>';
}
