/* Diseño "Dulce Docena" (panadería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la caja de facturas. Se elige media docena o docena y se van sumando facturas con − / +; la caja de cartón se llena de dibujos.
   En el celu la caja queda en una barra fija abajo (con las casillas) y la lista de facturas se desliza hacia el costado en filas.
   La caja se suma al pedido (assets/tienda.js) y sale por WhatsApp; queda en el panel. */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, CJ = D0.caja || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la panadería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const TAM = (CJ.tamanos && CJ.tamanos.length ? CJ.tamanos : [{ nombre: 'Media docena', cant: 6 }, { nombre: 'Docena', cant: 12 }]);
  const FAC = P.map((p, i) => ({ p, i })).filter(x => x.p.caja);
  const unit = p => (p.porTalle && p.porTalle.Unidad) || (typeof p.precio === 'number' ? p.precio : 0);
  const CATS = T.cats().filter(c => c !== 'Facturas');
  const S = { t: 0, n: {}, cat: '' }; FAC.forEach(x => S.n[x.i] = 0);
  const cant = () => TAM[S.t].cant, llevo = () => Object.values(S.n).reduce((a, b) => a + b, 0);
  const tot = () => FAC.reduce((a, x) => a + S.n[x.i] * unit(x.p), 0);
  const lista = () => FAC.flatMap(x => Array(S.n[x.i]).fill(x.p));

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#caja">Tu caja</a><a href="#extras">Para acompañar</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap">
  <div class="hero-t"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    </div>
</div></section>

<section class="sec elegir" id="caja"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(CJ.titulo || 'Tu caja de facturas')}</h2><p class="mut" id="falta"></p></div>
  <div class="el-g"><div class="izq"><div class="tam" role="radiogroup" aria-label="Tamaño de la caja">${TAM.map((t, k) => `<button type="button" role="radio" data-t="${k}" aria-checked="${k === 0}">${esc(t.nombre)}<span>${t.cant} facturas</span></button>`).join('')}</div><aside class="caja-v" id="cajaV" aria-live="polite"></aside></div>
  <div class="fac-w"><div class="fac" id="fac">${FAC.map(({ p, i }) => `<article class="f" data-fi="${i}"><div class="f-im">${T.imagen(p)}<b class="f-n" hidden></b></div><div class="f-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p><div class="f-pie"><span>${plata(unit(p))}</span><div class="step" role="group" aria-label="Cantidad de ${esc(p.nombre)}"><button type="button" data-m aria-label="Sacar una">−</button><output>0</output><button type="button" data-p aria-label="Sumar una">+</button></div></div></div></article>`).join('')}</div>
  <p class="mut sm hint" aria-hidden="true">← deslizá para ver más facturas →</p></div></div>
  ${CJ.aviso ? `<p class="aviso">${esc(CJ.aviso)}</p>` : ''}
</div></section>

<section class="sec extras" id="extras"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Para acompañar')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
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
<div class="barra" id="barra"><div class="barra-i"><div class="mini" id="mini" aria-hidden="true"></div><div class="barra-t"><b id="bN"></b><span id="bP"></span></div><button type="button" class="btn sm" id="bOk">Sumar caja</button></div></div>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- caja ---------- */
  function caja() {
    const n = cant(), L = lista(), v = $('#cajaV'), llena = L.length === n;
    v.classList.toggle('llena', llena); v.dataset.n = n;
    v.innerHTML = `<div class="tapa"><span>${esc(TAM[S.t].nombre)}</span><b>${L.length}/${n}</b></div><div class="slots">${Array.from({ length: n }, (_, k) => L[k] ? `<span class="slot on" title="${esc(L[k].nombre)}">${T.dibujo ? T.dibujo(L[k].dibujo) : ''}</span>` : '<span class="slot"></span>').join('')}</div>
      <div class="v-pie"><span>${llena ? 'Caja completa' : `Faltan ${n - L.length}`}</span><b>${plata(tot())}</b></div>`;
    $('#mini').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < L.length ? 'on' : ''}"></i>`).join('');
    $('#falta').textContent = llena ? 'La caja está completa. Podés cambiar facturas o sumarla al pedido.' : L.length ? `Llevás ${L.length} de ${n}. Faltan ${n - L.length}.` : `Elegí ${n} facturas, las que quieras (se pueden repetir).`;
    $('#bN').textContent = `${L.length} de ${n} facturas`; $('#bP').textContent = plata(tot());
    const ok = $('#bOk'); ok.disabled = !llena; ok.textContent = llena ? 'Sumar caja' : `Faltan ${n - L.length}`;
    $$('.f').forEach(a => { const i = +a.dataset.fi, c = S.n[i]; a.querySelector('output').textContent = c; a.classList.toggle('sel', c > 0); const b = a.querySelector('.f-n'); b.hidden = !c; b.textContent = c;
      a.querySelector('[data-m]').disabled = !c; a.querySelector('[data-p]').disabled = llena; });
  }
  function ajustarTam(k) {
    S.t = k; $$('[data-t]').forEach(b => b.setAttribute('aria-checked', +b.dataset.t === k));
    let sobra = llevo() - cant(); // al achicar la caja se sacan las últimas
    for (const x of [...FAC].reverse()) { while (sobra > 0 && S.n[x.i] > 0) { S.n[x.i]--; sobra-- } }
    caja();
  }
  function sumarCaja() {
    if (llevo() !== cant()) return;
    FAC.forEach(x => S.n[x.i] && T.agregar(x.i, 'Unidad', S.n[x.i]));
    FAC.forEach(x => S.n[x.i] = 0); caja(); extras();
    const t = $('#barra'); t.classList.add('ok'); setTimeout(() => t.classList.remove('ok'), 1600);
  }
  /* ---------- acompañamientos ---------- */
  const f = { sel: {} };
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí cantidad' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function extras() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === S.cat));
    $('#grid').innerHTML = P.filter(p => p.categoria !== 'Facturas' && (!S.cat || p.categoria === S.cat)).map(card).join('');
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-t]'), m = e.target.closest('[data-m]'), pl = e.target.closest('[data-p]'), c = e.target.closest('[data-cat]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (t) ajustarTam(+t.dataset.t);
    if (m || pl) { const i = +e.target.closest('[data-fi]').dataset.fi; if (m && S.n[i] > 0) S.n[i]--; if (pl && llevo() < cant()) S.n[i]++; caja() }
    if (e.target.closest('#bOk')) sumarCaja();
    if (c) { S.cat = c.dataset.cat; extras() }
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; extras() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) extras() }
  });
  T.alCambiar(extras);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  caja(); extras();
})();
