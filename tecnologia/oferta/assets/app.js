/* Diseño "Voltaje" (tecnología) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: ofertas de la semana con cuenta regresiva real (hasta el día de datos.ofertas.termina, 23:59) y barra de stock ("quedan 6 de 20").
   En el celu las ofertas se deslizan como historias (con puntitos de posición) y las categorías son un carril de íconos. El precio de oferta es el del producto;
   el de antes se calcula con el descuento. Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la tienda';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const idx = n => P.findIndex(p => p.nombre === n);
  const CATS = T.cats();
  const f = { sel: {} }, M = { cat: '' };
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí versión' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === M.cat)); $('#grid').innerHTML = P.filter(p => !M.cat || p.categoria === M.cat).map(card).join('') }
  function clickMostrador(e) {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('#grid [data-talle]'), ad = e.target.closest('#grid [data-add]');
    if (c) { M.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  }
  const OF = D0.ofertas || {}, OI = (OF.items || []).map(x => ({ ...x, i: idx(x.p) })).filter(x => x.i >= 0);
  const ICO = { 'Celulares': 'celular', 'Accesorios': 'cargador', 'Audio': 'auriculares', 'Relojes y tablets': 'reloj', 'Computación': 'notebook', 'Service': 'service' };
  const antes = (x, t) => { const pr = +T.precioDe(P[x.i], t) || +P[x.i].precio || 0; return Math.round(pr / (1 - x.descuento / 100) / 100) * 100 };
  const fin = () => { const n = new Date(), d = new Date(n.getFullYear(), n.getMonth(), n.getDate(), 23, 59, 59); const dif = ((+OF.termina || 0) - n.getDay() + 7) % 7; d.setDate(d.getDate() + dif); return d };
  const dosd = n => String(n).padStart(2, '0');

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#ofertas">Ofertas</a><a href="#mostrador">Catálogo</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
  <div class="reloj" role="timer" aria-label="Tiempo que falta" id="reloj"><div><b id="cD">00</b><span>días</span></div><div><b id="cH">00</b><span>horas</span></div><div><b id="cM">00</b><span>min</span></div><div><b id="cS">00</b><span>seg</span></div></div></div></section>

<section class="sec ofs" id="ofertas"><div class="wrap"><div class="of-r" id="ofR"></div><div class="pts" id="pts" aria-hidden="true"></div></div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Todo el catálogo')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="cats" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true"><span class="ci">★</span>Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false"><span class="ci">${T.dibujo(ICO[c] || 'service')}</span>${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="grid"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por el local</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- cuenta regresiva ---------- */
  function tick() { let s = Math.max(0, Math.floor((fin() - new Date()) / 1000)); const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; $('#cD').textContent = dosd(d); $('#cH').textContent = dosd(h); $('#cM').textContent = dosd(Math.floor(s / 60)); $('#cS').textContent = dosd(s % 60) }
  /* ---------- ofertas ---------- */
  const OS = {};
  function ofertas() {
    $('#ofR').innerHTML = OI.map((x, k) => {
      const p = P[x.i], ts = T.tallesDe(p), sel = OS[x.i] || (ts.length === 1 ? ts[0] : ''), pr = !ts.length ? (+p.precio || 0) : sel ? +T.precioDe(p, sel) : null, en = T.tiene(p.i), pc = Math.max(4, Math.round(x.quedan / x.total * 100)), poco = x.quedan / x.total <= .3;
      return `<article class="of" data-of="${k}" data-pi="${p.i}"><span class="of-d">−${x.descuento}%</span><div class="of-im">${T.imagen(p)}</div><h3>${esc(p.nombre)}</h3><p class="of-t">${esc(p.detalle || '')}</p>
        ${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-ot="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        <p class="of-p">${pr == null ? `<b>desde ${plata(Math.min(...ts.map(t => +T.precioDe(p, t))))}</b>` : `<b>${plata(pr)}</b><s>${plata(antes(x, sel))}</s>`}</p>
        <div class="stk${poco ? ' poco' : ''}"><div class="stk-b"><i style="width:${pc}%"></i></div><span>${poco ? '¡Últimas! ' : ''}Quedan ${x.quedan} de ${x.total}</span></div>
        <button type="button" class="btn sm of-a" data-oadd ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí ' + esc(T.PT) : 'Sumar a mi pedido'}</button></article>`;
    }).join('');
    $('#pts').innerHTML = OI.map((_, k) => `<i data-pt="${k}"></i>`).join(''); puntos();
  }
  function puntos() { const r = $('#ofR'), c = r.children; if (!c.length) return; let k = 0, mejor = 1e9; [...c].forEach((el, i) => { const d = Math.abs(el.offsetLeft - r.offsetLeft - r.scrollLeft); if (d < mejor) { mejor = d; k = i } }); $$('#pts i').forEach((p, i) => p.classList.toggle('on', i === k)) }
  document.addEventListener('click', e => {
    const ot = e.target.closest('[data-ot]'), oa = e.target.closest('[data-oadd]'), ct = e.target.closest('[data-cat]');
    if (ot) { OS[+ot.closest('[data-pi]').dataset.pi] = ot.dataset.ot; const y = $('#ofR').scrollLeft; ofertas(); $('#ofR').scrollLeft = y }
    if (oa) { const i = +oa.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, OS[i] || (ts.length === 1 ? ts[0] : ''))) { const y = $('#ofR').scrollLeft; ofertas(); $('#ofR').scrollLeft = y; mostrador() } }
    clickMostrador(e);
  });
  $('#ofR').addEventListener('scroll', () => requestAnimationFrame(puntos), { passive: true });
  T.alCambiar(() => { mostrador() });
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  ofertas(); mostrador(); tick(); setInterval(tick, 1000);
})();
