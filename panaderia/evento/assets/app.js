/* Diseño "Mesa Larga" (panadería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: armador de eventos en 3 pasos (ocasión → cuántos son → la mesa). Según la ocasión y la cantidad de invitados propone cantidades
   (datos.eventos[].items[].por = una unidad cada tantas personas); se ajustan con − / +. Termina en un pedido de presupuesto por WhatsApp
   (assets/tienda.js; queda en el panel). En el celu las ocasiones se deslizan hacia el costado. */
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
  const EV = (D0.eventos || []).map(e => ({ ...e, items: (e.items || []).map(x => ({ ...x, i: idx(x.p) })).filter(x => x.i >= 0 && !P[x.i].agotado) }));
  const ANT = D0.anticipacion == null ? 2 : D0.anticipacion;
  const CATS = T.cats();
  const E = { paso: 0, ev: -1, n: 20, cant: [], cat: '' }, f = { sel: {} };
  const ev = () => EV[E.ev];
  const sugerir = () => { E.cant = ev() ? ev().items.map(x => Math.max(1, Math.ceil(E.n / (x.por || 8)))) : [] };
  const subt = (x, k) => (+T.precioDe(P[x.i], x.talle) || 0) * E.cant[k];
  const total = () => ev() ? ev().items.reduce((a, x, k) => a + subt(x, k), 0) : 0;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const minF = () => { const d = new Date(); d.setDate(d.getDate() + ANT); return iso(d) };
  const fechaTxt = v => { if (!v) return ''; const [a, m, d] = v.split('-').map(Number); const t = new Date(a, m - 1, d); return t.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }) };
  const DIAS = EV.length;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#armar">Armar la mesa</a><a href="#mostrador">Por producto</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<a class="btn" href="#armar" data-magnetico>Armar la mesa</a></div></section>

<section class="sec arma" id="armar"><div class="wrap">
  <ol class="pasos" aria-label="Pasos"><li data-p="0"><b>1</b>Ocasión</li><li data-p="1"><b>2</b>Cuántos son</li><li data-p="2"><b>3</b>La mesa</li></ol>
  <div class="vista"><div class="carr" id="carr">
    <section class="paso" data-p="0" aria-label="Ocasión"><h2 data-revela>¿Qué festejás?</h2>
      <div class="ocas" id="ocas" role="radiogroup" aria-label="Ocasión">${EV.map((e, k) => `<button type="button" class="oc" role="radio" data-ev="${k}" aria-checked="false"><span class="oc-i">${T.dibujo(e.dibujo)}</span><b>${esc(e.nombre)}</b><span>${esc(e.detalle || '')}</span></button>`).join('')}</div>
      <p class="mut sm hint" aria-hidden="true">← deslizá para ver más →</p></section>
    <section class="paso" data-p="1" aria-label="Cuántos son"><h2>¿Cuántos son?</h2>
      <div class="cuan"><output id="nOut">20</output><span>personas</span></div>
      <input type="range" id="nRng" min="5" max="100" step="1" value="20" aria-label="Cantidad de personas">
      <div class="rapido" role="group" aria-label="Cantidades comunes">${[10, 20, 30, 50, 80].map(v => `<button type="button" data-n="${v}">${v}</button>`).join('')}</div>
      <p class="mut" id="nTxt"></p></section>
    <section class="paso" data-p="2" aria-label="La mesa"><h2 id="mesaT">Tu mesa</h2>
      <p class="mut" id="mesaS"></p>
      <ul class="lin" id="lin"></ul>
      <div class="tot"><span>Total aproximado</span><b id="tot"></b></div>
      <div class="fy"><label class="td-c"><span>Fecha del evento</span><input type="date" id="evF"></label><label class="td-c"><span>Algo más que quieras contarnos (opcional)</span><input id="evNota" placeholder="Sin TACC, para llevar, hora…"></label></div>
      ${T.datosHTML('ev')}
      <button type="button" class="btn" id="evOk" disabled>Pedir presupuesto</button><p class="mut sm" id="evMsg">No se paga acá: te respondemos por WhatsApp con el presupuesto final y la seña.</p></section>
  </div></div>
  <div class="nav-p"><button type="button" class="btn ghost" id="atras">Atrás</button><button type="button" class="btn" id="sig" disabled>Siguiente</button></div>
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

  /* ---------- pasos ---------- */
  function paso(k) {
    E.paso = k;
    $('#carr').style.transform = `translateX(-${k * 100}%)`;
    $$('.paso').forEach(s => { s.inert = +s.dataset.p !== k; s.setAttribute('aria-hidden', +s.dataset.p !== k) });
    $$('.pasos li').forEach(li => { const p = +li.dataset.p; li.classList.toggle('on', p === k); li.classList.toggle('ya', p < k) });
    $('#atras').hidden = k === 0; $('#sig').hidden = k === 2;
    $('#sig').disabled = k === 0 && E.ev < 0;
    $('#sig').textContent = k === 0 ? 'Siguiente' : 'Ver la mesa';
    if (k === 2) mesa();
    const v = $('.vista'); v.style.height = ''; requestAnimationFrame(() => { const s = $(`.paso[data-p="${k}"]`); v.style.height = s.offsetHeight + 'px' });
  }
  function mesa() {
    const e = ev(); if (!e) return;
    $('#mesaT').textContent = `${e.nombre} para ${E.n}`;
    $('#mesaS').textContent = 'Esto te proponemos. Sumá o sacá lo que quieras.';
    $('#lin').innerHTML = e.items.map((x, k) => `<li data-k="${k}"><span class="l-i">${T.dibujo(P[x.i].dibujo)}</span><div class="l-t"><b>${esc(x.p)}</b><span>${x.talle ? esc(x.talle) + ' · ' : ''}${plata(+T.precioDe(P[x.i], x.talle) || 0)} c/u</span></div><div class="step" role="group" aria-label="Cantidad de ${esc(x.p)}"><button type="button" data-m aria-label="Sacar uno">−</button><output>${E.cant[k]}</output><button type="button" data-pl aria-label="Sumar uno">+</button></div><b class="l-s">${plata(subt(x, k))}</b></li>`).join('');
    $('#tot').textContent = plata(total()); validar();
    const v = $('.vista'); requestAnimationFrame(() => { v.style.height = $('.paso[data-p="2"]').offsetHeight + 'px' });
  }
  function linea(k) { const x = ev().items[k], li = $(`#lin [data-k="${k}"]`); li.querySelector('output').textContent = E.cant[k]; li.querySelector('.l-s').textContent = plata(subt(x, k)); $('#tot').textContent = plata(total()); validar() }
  function validar() {
    const d = T.datosLeer(document, 'ev'), b = $('#evOk'), f = $('#evF').value, hay = E.cant.some(c => c > 0);
    b.disabled = !(d.ok && f && hay); b.textContent = !hay ? 'Sumá algo a la mesa' : !f ? 'Elegí la fecha' : d.ok ? 'Pedir presupuesto' : d.falta;
  }
  function textoN() { $('#nOut').textContent = E.n; $('#nRng').value = E.n; $$('[data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n === E.n)); $('#nTxt').textContent = E.n <= 15 ? 'Una mesa chica, de living.' : E.n <= 35 ? 'Una mesa mediana.' : E.n <= 60 ? 'Una mesa larga de verdad.' : 'Un festejo grande: coordinamos entrega y horario.' }
  /* ---------- por producto ---------- */
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí cantidad' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === E.cat)); $('#grid').innerHTML = P.filter(p => !E.cat || p.categoria === E.cat).map(card).join('') }

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-ev]'), nb = e.target.closest('[data-n]'), m = e.target.closest('#lin [data-m]'), pl = e.target.closest('#lin [data-pl]'), c = e.target.closest('[data-cat]'), tl = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (o) { E.ev = +o.dataset.ev; sugerir(); $$('[data-ev]').forEach(b => b.setAttribute('aria-checked', b === o)); $('#sig').disabled = false }
    if (nb) { E.n = +nb.dataset.n; sugerir(); textoN() }
    if (m || pl) { const k = +e.target.closest('li').dataset.k; E.cant[k] = Math.max(0, Math.min(99, E.cant[k] + (pl ? 1 : -1))); linea(k) }
    if (e.target.closest('#sig')) paso(E.paso + 1);
    if (e.target.closest('#atras')) paso(E.paso - 1);
    if (e.target.closest('.pasos li')) { const p = +e.target.closest('li').dataset.p; if (p <= E.paso || (p === 1 && E.ev >= 0) || (p === 2 && E.ev >= 0)) paso(p) }
    if (c) { E.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
    if (e.target.closest('#evOk') && !$('#evOk').disabled) enviar();
  });
  $('#nRng').addEventListener('input', e => { E.n = +e.target.value; sugerir(); textoN() });
  document.addEventListener('input', e => { if (e.target.closest('.paso[data-p="2"]')) validar() });
  function enviar() {
    const e = ev(), d = T.datosLeer(document, 'ev'), fe = $('#evF').value, nota = $('#evNota').value.trim(), L = e.items.map((x, k) => ({ x, k, c: E.cant[k] })).filter(y => y.c > 0);
    T.pedido({ tipo: 'Pedido para evento', titulo: `Quiero pedir presupuesto para un evento (${e.nombre}, ${E.n} personas):`,
      lineas: [...L.map(y => `${y.c} × ${y.x.p}${y.x.talle ? ' (' + y.x.talle + ')' : ''} — ${plata(subt(y.x, y.k))}`), `Fecha: ${fechaTxt(fe)}`, nota ? `Nota: ${nota}` : ''].filter(Boolean),
      total: total(), nombre: d.nombre, whatsapp: d.whatsapp, entrega: d.entrega, nota,
      datos: { evento: e.nombre, personas: E.n, fecha: fe, items: L.map(y => ({ nombre: y.x.p, categoria: P[y.x.i].categoria || '', talle: y.x.talle, cant: y.c, precio: +T.precioDe(P[y.x.i], y.x.talle) || 0 })) } });
    $("#evMsg").textContent = '¡Listo! Se abrió WhatsApp con tu pedido de presupuesto. Si no se abrió, tocá de nuevo.';
  }
  T.alCambiar(mostrador);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  const fi = $('#evF'); fi.min = minF();
  mostrador(); textoN(); paso(0); window.addEventListener('resize', () => paso(E.paso));
})();
