/* Diseño "Tahona" (panadería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la línea de tiempo del horno. Las horneadas del día (datos.horneadas) se ponen sobre una regla de 6 a 21 h con una aguja en la hora actual;
   la tanda que acaba de salir queda marcada como "calentita" y se ve qué viene. Se puede simular otra hora con ?hora=10:45 (sirve para mostrar la demo).
   En el celu la regla se desliza hacia el costado. Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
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
  const min = h => { const m = String(h).match(/(\d{1,2})[:.](\d{2})/); return m ? +m[1] * 60 + +m[2] : 0 };
  const hh = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}`;
  const HN = (D0.horneadas || []).map(h => ({ ...h, m: min(h.hora) })).sort((a, b) => a.m - b.m);
  const A0 = 6 * 60, A1 = 21 * 60, pct = m => Math.max(0, Math.min(100, (m - A0) / (A1 - A0) * 100));
  const q = new URLSearchParams(location.search).get('hora');
  const ahora = () => q ? min(q) : (d => d.getHours() * 60 + d.getMinutes())(new Date());
  const CATS = T.cats();

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#horno">El horno</a><a href="#mostrador">Mostrador</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>
  <div class="estado" id="estado" aria-live="polite"></div>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div></section>

<section class="horno" id="horno"><div class="wrap">
  <div class="regla-w"><div class="regla" id="regla" role="tablist" aria-label="Horneadas del día">
    <div class="riel"></div><div class="aguja" id="aguja"><span id="agujaT"></span></div>
    ${[6, 9, 12, 15, 18, 21].map(h => `<i class="marca" style="left:${pct(h * 60)}%"><span>${h}</span></i>`).join('')}
    ${HN.map((h, k) => `<button type="button" class="tanda" role="tab" data-k="${k}" style="left:${pct(h.m)}%" aria-selected="false"><b>${esc(hh(h.m))}</b><span>${esc(h.titulo)}</span></button>`).join('')}</div></div>
  <p class="pista" aria-hidden="true">← deslizá la regla del día →</p>
  <div class="tn-c" id="tnC"></div>
</div></section>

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

  /* ---------- horno ---------- */
  const E = { k: -1, tocado: false };
  const estadoDe = (h, now) => now < h.m ? 'futura' : now - h.m <= 90 ? 'calentita' : 'pasada';
  function reloj() {
    const now = ahora();
    $('#aguja').style.left = pct(now) + '%'; $('#agujaT').textContent = hh(now);
    const cal = HN.filter(h => estadoDe(h, now) === 'calentita').pop(), prox = HN.find(h => h.m > now);
    $('#estado').innerHTML = cal ? `<p class="es-c"><b>Calentita ahora:</b> ${esc(cal.titulo)} <span>(salió ${dur(now - cal.m)} atrás${prox ? ` · después, ${esc(prox.titulo.toLowerCase())} a las ${hh(prox.m)}` : ''})</span></p>`
      : prox ? `<p class="es-c"><b>Próxima horneada a las ${hh(prox.m)}:</b> ${esc(prox.titulo)} <span>(en ${dur(prox.m - now)})</span></p>` : `<p class="es-c"><b>Hoy ya no hay más horneadas.</b> <span>Mañana arrancamos a las ${HN[0] ? hh(HN[0].m) : '7:00'}.</span></p>`;
    if (!E.tocado) { const sel = cal || prox || HN[HN.length - 1]; E.k = Math.max(0, HN.indexOf(sel)) }
    $$('.tanda').forEach((b, i) => { b.setAttribute('aria-selected', i === E.k); b.dataset.e = estadoDe(HN[i], now) });
    tanda();
  }
  const f = { sel: {} };
  const card = (p, ex = '') => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${ex}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí cantidad' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function tanda() {
    const h = HN[E.k]; if (!h) { $('#tnC').innerHTML = ''; return }
    const e = estadoDe(h, ahora()), L = P.filter(p => p.categoria === h.categoria);
    const tag = e === 'calentita' ? '<span class="cal">Calentita</span>' : e === 'futura' ? `<span class="fut">Sale a las ${hh(h.m)}</span>` : '';
    $('#tnC').innerHTML = `<div class="tn-t"><div><p class="tn-h ${e}">${e === 'calentita' ? 'Recién salida' : e === 'futura' ? 'Todavía en el horno' : 'Salió a las ' + hh(h.m)}</p><h2>${esc(h.titulo)}</h2>${h.detalle ? `<p class="mut">${esc(h.detalle)}</p>` : ''}</div><b class="tn-hora">${hh(h.m)}</b></div><div class="grid">${L.map(p => card(p, tag)).join('')}</div>`;
  }
  /* ---------- mostrador ---------- */
  const F = { cat: '' };
  function mostrador() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === F.cat));
    $('#grid').innerHTML = P.filter(p => !F.cat || p.categoria === F.cat).map(p => card(p)).join('');
  }
  document.addEventListener('click', e => {
    const ta = e.target.closest('.tanda'), c = e.target.closest('[data-cat]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (ta) { E.k = +ta.dataset.k; E.tocado = true; reloj() }
    if (c) { F.cat = c.dataset.cat; mostrador() }
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; tanda(); mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) { tanda(); mostrador() } }
  });
  T.alCambiar(() => { tanda(); mostrador() });
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  reloj(); mostrador(); if (!q) setInterval(reloj, 60000);
  /* en el celu la regla arranca centrada en la aguja */
  const rw = $('.regla-w'); requestAnimationFrame(() => { const a = $('#aguja'); rw.scrollLeft = Math.max(0, a.offsetLeft - rw.clientWidth / 2) });
  window.__horno = { E };
})();
