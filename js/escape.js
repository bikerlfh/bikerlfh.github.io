const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes text before it joins an HTML or SVG string. */
export const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ENTITIES[c]);
