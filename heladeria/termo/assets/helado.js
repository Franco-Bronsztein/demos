/* Motor de sabores de las demos de heladería de Medida Web. No hace falta tocar este archivo.
   Lee datos.js: sabores [{nombre, familia, color, tags, hoy}], familias (orden), saboresMax {tamaño: cantidad}.
   - Helado.grupos(): sabores agrupados por familia.  - Helado.max(talle): cuántos sabores entran en ese tamaño.
   - Helado.cono(colores, lugares) / Helado.pote(colores, lugares): dibujos SVG que se llenan con los sabores elegidos.
   - Helado.txt(indices): "Vainilla + Frutilla" (va como detalle del pedido en la lista). */
window.Helado = (() => {
  const D = window.DATOS || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const S = (D.sabores || []).map((s, i) => ({ ...s, i }));
  const orden = () => (D.familias && D.familias.length ? D.familias : [...new Set(S.map(s => s.familia))]);
  const grupos = (filtro = () => true) => orden().map(f => ({ familia: f, items: S.filter(s => s.familia === f && filtro(s)) })).filter(g => g.items.length);
  const max = talle => (D.saboresMax || {})[talle] || 2;
  const txt = ids => ids.map(i => (S[i] || {}).nombre).filter(Boolean).join(' + ');
  let uid = 0;
  const oscuro = c => { const n = parseInt(String(c).replace('#', ''), 16) || 0; return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 120 };
  /* cono: bochas apiladas sobre un cucurucho; los lugares vacíos se ven punteados */
  function cono(cols, lugares) {
    const n = Math.max(1, lugares), r = n > 3 ? 22 : 26, base = 118, paso = r * 1.35, H = base + 6 + r * 2 + 10;
    let b = '';
    for (let k = 0; k < n; k++) { const cy = base - k * paso, c = cols[k]; b += c ? `<circle class="bo" cx="80" cy="${cy}" r="${r}" fill="${esc(c)}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><path d="M${80 - r * .55} ${cy - r * .35}a${r * .7} ${r * .7} 0 0 1 ${r * .5} ${-r * .45}" stroke="rgba(255,255,255,${oscuro(c) ? .35 : .7})" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<circle cx="80" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 6"/>`; }
    const top = base - (n - 1) * paso - r - 6, id = 'hlc' + (++uid);
    return `<svg class="hl-dib" viewBox="0 ${Math.min(0, top)} 160 ${H + Math.abs(Math.min(0, top))}" role="img" aria-label="Tu helado"><defs><clipPath id="${id}"><path d="M48 ${base + 4}h64L80 ${base + 62}z"/></clipPath></defs><path d="M48 ${base + 4}h64L80 ${base + 62}z" fill="#e7b46a"/><g clip-path="url(#${id})" stroke="rgba(120,70,20,.35)" stroke-width="2"><path d="M40 ${base + 6}l60 60M52 ${base - 6}l70 70M64 ${base - 14}l60 60M44 ${base + 28}l40 40M90 ${base - 8}l-70 70M100 ${base}l-70 70M110 ${base + 6}l-60 60M120 ${base + 14}l-50 50"/></g><path d="M48 ${base + 4}h64L80 ${base + 62}z" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2" stroke-linejoin="round"/>${b}</svg>`;
  }
  /* pote: un corte del pote con una franja por sabor */
  function pote(cols, lugares) {
    const n = Math.max(1, lugares), top = 52, bot = 176, h = (bot - top) / n;
    let b = '';
    for (let k = 0; k < n; k++) { const y = bot - (k + 1) * h, c = cols[k]; b += c ? `<rect class="fr" x="0" y="${y}" width="160" height="${h + .5}" fill="${esc(c)}"/>` : `<rect x="14" y="${y + 4}" width="132" height="${h - 8}" rx="6" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 6"/>`; }
    return `<svg class="hl-dib" viewBox="0 0 160 190" role="img" aria-label="Tu pote"><defs><clipPath id="hlp"><path d="M20 ${top}h120l-10 ${bot - top}a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z"/></clipPath></defs><g clip-path="url(#hlp)">${b}</g><path d="M20 ${top}h120l-10 ${bot - top}a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 ${top}h132M18 ${top - 14}c0-8 14-12 62-12s62 4 62 12v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
  }
  const bocha = (c, cls = '') => `<i class="bocha ${cls}" style="--c:${esc(c)}" aria-hidden="true"></i>`;
  return { D, S, esc, grupos, max, txt, cono, pote, bocha, oscuro };
})();
