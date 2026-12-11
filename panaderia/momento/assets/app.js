/* Diseño "Hora Dorada" (panadería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: momentos del día. Cuatro paneles (desayuno, almuerzo, merienda, cena) que se deslizan hacia el costado; el fondo cambia de color
   con cada momento y arranca en el que corresponde a la hora actual (?hora=15:30 para probar). Cada panel trae combos armados con productos
   de la lista, que se suman al pedido de un toque (assets/tienda.js → WhatsApp; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la panadería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const idx = n => P.findIndex(p => p.nombre === n);
  const MO = (D0.momentos || []).map(m => ({ ...m, combos: (m.combos || []).map(c => { const it = (c.items || []).map(x => ({ ...x, i: idx(x.p) })).filter(x => x.i >= 0 && !P[x.i].agotado); return { ...c, it, total: it.reduce((a, x) => a + (+T.precioDe(P[x.i], x.talle) || 0) * (x.cant || 1), 0) } }).filter(c => c.it.length) }));
  const q = new URLSearchParams(location.search).get('hora');
  const horaAhora = () => q ? +q.split(/[:.]/)[0] : new Date().getHours();
  const deAhora = () => { const h = horaAhora(); let k = 0; MO.forEach((m, i) => { if (h >= m.desde) k = i }); return k };
  const CATS = T.cats();
  const S = { k: 0, cat: '' }, f = { sel: {} };
  const linea = x => `${x.cant > 1 ? x.cant + ' × ' : ''}${esc(x.p)}${x.talle && x.talle !== 'Unidad' ? ` <small>(${esc(x.talle)})</small>` : ''}`;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#momentos">Momentos</a><a href="#mostrador">Mostrador</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div></section>

<section class="mom" id="momentos" aria-label="Momentos del día"><div class="wrap">
  <div class="tabs" role="tablist" aria-label="Momentos del día">${MO.map((m, k) => `<button type="button" role="tab" data-k="${k}" aria-selected="false"><b>${esc(m.nombre)}</b><span>desde las ${m.desde} h</span></button>`).join('')}</div>
</div>
  <div class="pager" id="pager">${MO.map((m, k) => `<article class="pan" data-k="${k}" style="--mf:${esc(m.fondo)};--mt:${esc(m.tinta)}" aria-label="${esc(m.nombre)}"><div class="wrap">
    <div class="pan-h"><div><p class="pan-n">${String(k + 1).padStart(2, '0')} · ${esc(m.nombre)}</p><h2>${esc(m.titulo)}</h2><p>${esc(m.texto || '')}</p></div></div>
    <div class="combos">${m.combos.map((c, j) => `<div class="cb"><h3>${esc(c.nombre)}</h3><p class="cb-d">${esc(c.detalle || '')}</p><ul>${c.it.map(x => `<li><span class="cb-i">${T.dibujo(P[x.i].dibujo)}</span><span>${linea(x)}</span></li>`).join('')}</ul><div class="cb-pie"><b>${plata(c.total)}</b><button type="button" class="chico" data-combo="${k}.${j}">Sumar combo</button></div></div>`).join('')}</div>
  </div></article>`).join('')}</div>
  <div class="wrap pg"><button type="button" class="flecha" data-ir="-1" aria-label="Momento anterior">←</button><span class="pista" aria-hidden="true">deslizá para cambiar de momento</span><button type="button" class="flecha" data-ir="1" aria-label="Momento siguiente">→</button></div>
</section>

<section class="sec mostrador" id="mostrador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Todo el mostrador')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="grid"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por la panadería</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- pager ---------- */
  const pg = $('#pager'), sec = $('#momentos');
  function marcar(k) {
    S.k = k; const m = MO[k]; if (!m) return;
    sec.style.setProperty('--mf', m.fondo); sec.style.setProperty('--mt', m.tinta);
    $$('.tabs [data-k]').forEach(b => b.setAttribute('aria-selected', +b.dataset.k === k));
    $$('.flecha').forEach(b => b.disabled = (+b.dataset.ir < 0 && k === 0) || (+b.dataset.ir > 0 && k === MO.length - 1));
    const t = $(`.tabs [data-k="${k}"]`); if (t && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' });
  }
  const ir = (k, suave = true) => { k = Math.max(0, Math.min(MO.length - 1, k)); pg.scrollTo({ left: k * pg.clientWidth, behavior: suave ? 'smooth' : 'auto' }); marcar(k) };
  let tm; pg.addEventListener('scroll', () => { clearTimeout(tm); tm = setTimeout(() => { const k = Math.round(pg.scrollLeft / pg.clientWidth); if (k !== S.k) marcar(k) }, 60) }, { passive: true });
  /* ---------- mostrador ---------- */
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí cantidad' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === S.cat)); $('#grid').innerHTML = P.filter(p => !S.cat || p.categoria === S.cat).map(card).join('') }
  document.addEventListener('click', e => {
    const tb = e.target.closest('.tabs [data-k]'), fl = e.target.closest('[data-ir]'), cb = e.target.closest('[data-combo]'), c = e.target.closest('[data-cat]'), tl = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (tb) ir(+tb.dataset.k);
    if (fl) ir(S.k + +fl.dataset.ir);
    if (cb) { const [k, j] = cb.dataset.combo.split('.').map(Number), cmb = MO[k].combos[j]; cmb.it.forEach(x => T.agregar(x.i, x.talle, x.cant || 1)); cb.textContent = '✓ Sumado'; cb.classList.add('ok'); setTimeout(() => { cb.textContent = 'Sumar combo'; cb.classList.remove('ok') }, 1500) }
    if (c) { S.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  });
  T.alCambiar(mostrador);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  mostrador(); requestAnimationFrame(() => ir(deAhora(), false));
  window.addEventListener('resize', () => pg.scrollTo({ left: S.k * pg.clientWidth }));
})();
