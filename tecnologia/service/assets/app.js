/* Diseño "Taller Circuito" (tecnología) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: diagnóstico en 3 pasos (equipo → falla → precio estimado y tiempo, de datos.service.fallas[].tabla) que termina en un pedido de presupuesto
   por WhatsApp, y "¿Cómo va mi equipo?": se escribe el código del taller y aparece el estado (datos.service.seguimiento; en la demo son códigos de ejemplo).
   En el celu las fallas y los códigos de ejemplo se deslizan hacia el costado. Queda en el panel como "Consulta de service" (assets/tienda.js). */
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
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === M.cat)); $('#grid').innerHTML = P.filter(p => p.categoria !== 'Service' && (!M.cat || p.categoria === M.cat)).map(card).join('') }
  function clickMostrador(e) {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('#grid [data-talle]'), ad = e.target.closest('#grid [data-add]');
    if (c) { M.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  }
  const SV = D0.service || {}, EQ = SV.equipos || [], FA = SV.fallas || [], SEG = SV.seguimiento || [];
  const S = { eq: -1, fa: -1 };
  const rango = (a, b) => a === b ? plata(a) : `entre ${plata(a)} y ${plata(b)}`;
  const PASOS = ['Recibido', 'Diagnóstico', 'Reparando', 'Listo para retirar'];

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#service">Service</a><a href="#estado">Mi equipo</a><a href="#mostrador">Repuestos</a><a href="#local">El taller</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}${SV.garantia ? `<p class="gar">${esc(SV.garantia)}</p>` : ''}</div></section>

<section class="sec diag" id="service"><div class="wrap">
  <div class="bloque"><h2><span class="num">1</span>¿Qué equipo es?</h2>
    <div class="eqs" role="radiogroup" aria-label="Equipo">${EQ.map((x, k) => `<button type="button" role="radio" class="eq" data-eq="${k}" aria-checked="false"><span class="eq-i">${T.dibujo(x.dibujo)}</span>${esc(x.nombre)}</button>`).join('')}</div></div>
  <div class="bloque" id="b2"><h2><span class="num">2</span>¿Qué le pasa?</h2>
    <div class="fas" id="fas" role="radiogroup" aria-label="Falla">${FA.map((x, k) => `<button type="button" role="radio" class="fa" data-fa="${k}" aria-checked="false"><b>${esc(x.nombre)}</b><span>${esc(x.detalle || '')}</span></button>`).join('')}</div>
    <p class="mut sm hint" aria-hidden="true">← deslizá para ver más fallas →</p></div>
  <div class="bloque est" id="b3"><h2><span class="num">3</span>Tu presupuesto</h2>
    <div id="estV"><p class="vacio">Elegí el equipo y la falla para ver el precio estimado.</p></div>
    <div id="estF" hidden><div class="fy"><label class="td-c"><span>Marca y modelo</span><input id="svM" placeholder="Ej.: Nova X1" autocomplete="off"></label><label class="td-c"><span>Contanos un poco más (opcional)</span><input id="svNota" placeholder="Se cayó ayer, tiene el vidrio astillado…"></label></div>
    ${T.datosHTML('sv', { entrega: false })}<button class="btn" type="button" id="svOk" disabled>Pedir presupuesto</button><p class="mut sm" id="svMsg">El precio final lo confirmamos al revisar el equipo, sin cargo. No se paga nada acá.</p></div></div>
</div></section>

<section class="sec seg" id="estado"><div class="wrap">
  <div class="cab"><h2 data-revela>¿Cómo va mi equipo?</h2><p class="mut">Escribí el código que te dimos en el taller.</p></div>
  <form class="cod" id="cod" autocomplete="off"><input id="codV" placeholder="Ej.: CI-1042" aria-label="Código de reparación" maxlength="12"><button class="btn" type="submit">Ver estado</button></form>
  <div class="ej" aria-label="Códigos de ejemplo"><span class="mut sm">Probá con:</span>${SEG.map(x => `<button type="button" class="ch" data-cod="${esc(x.codigo)}">${esc(x.codigo)}</button>`).join('')}</div>
  <div id="seg" aria-live="polite"></div>
</div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Todo el mostrador')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="grid"></div>
</div></section>
<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por el taller</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  function estimar() {
    const e = EQ[S.eq], f = FA[S.fa];
    $$('[data-eq]').forEach(b => b.setAttribute('aria-checked', +b.dataset.eq === S.eq)); $$('[data-fa]').forEach(b => b.setAttribute('aria-checked', +b.dataset.fa === S.fa));
    if (!e || !f) { $('#estV').innerHTML = `<p class="vacio">${!e ? 'Elegí el equipo (paso 1).' : 'Ahora elegí qué le pasa (paso 2).'}</p>`; $('#estF').hidden = true; return }
    const t = (f.tabla || {})[e.nombre]; if (!t) { $('#estV').innerHTML = '<p class="vacio">Para este caso lo revisamos en el taller. Escribinos.</p>'; $('#estF').hidden = false; validar(); return }
    $('#estV').innerHTML = `<div class="cuenta"><p class="c-t">${esc(e.nombre)} · ${esc(f.nombre)}</p><p class="c-p">${rango(t[0], t[1])}</p><p class="c-s"><span>Tiempo estimado:</span> <b>${esc(t[2])}</b></p></div>`;
    $('#estF').hidden = false; validar();
  }
  function validar() { const d = T.datosLeer(document, 'sv'), b = $('#svOk'); if (!b) return; b.disabled = !d.ok || S.eq < 0 || S.fa < 0; b.textContent = d.ok ? 'Pedir presupuesto' : d.falta }
  function enviar() {
    const e = EQ[S.eq], f = FA[S.fa], t = (f.tabla || {})[e.nombre], d = T.datosLeer(document, 'sv'), m = $('#svM').value.trim(), nota = $('#svNota').value.trim();
    T.pedido({ tipo: 'Consulta de service', titulo: 'Quiero pedir presupuesto de reparación:', lineas: [`Equipo: ${e.nombre}${m ? ' ' + m : ''}`, `Falla: ${f.nombre}`, t ? `Precio estimado: ${rango(t[0], t[1])} (${t[2]})` : '', nota ? `Detalle: ${nota}` : ''].filter(Boolean),
      total: null, nombre: d.nombre, whatsapp: d.whatsapp, entrega: 'Lo llevo al taller', nota, datos: { equipo: e.nombre, modelo: m, falla: f.nombre, estimado: t ? t.slice(0, 2) : null } });
    $('#svMsg').textContent = '¡Listo! Se abrió WhatsApp con tu consulta. Si no se abrió, tocá de nuevo.';
  }
  function estado(cod) {
    const c = String(cod || '').trim().toUpperCase(), x = SEG.find(s => s.codigo.toUpperCase() === c), v = $('#seg');
    if (!c) { v.innerHTML = ''; return }
    if (!x) { v.innerHTML = `<p class="nada">No encontramos el código <b>${esc(c)}</b>. Revisá que esté como figura en el comprobante o escribinos por WhatsApp.</p>`; return }
    v.innerHTML = `<div class="tarj"><p class="tj-t"><b>${esc(x.equipo)}</b> · ${esc(x.falla)}</p><ol class="pasos">${PASOS.map((p, k) => `<li class="${k < x.paso ? 'ya' : k === x.paso ? 'ahora' : ''}"><i>${k < x.paso ? '✓' : k + 1}</i><span>${esc(p)}</span></li>`).join('')}</ol>${x.nota ? `<p class="tj-n">${esc(x.nota)}</p>` : ''}</div>`;
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-eq]'), fa = e.target.closest('[data-fa]'), co = e.target.closest('[data-cod]');
    if (q) { S.eq = +q.dataset.eq; estimar() }
    if (fa) { S.fa = +fa.dataset.fa; estimar() }
    if (co) { $('#codV').value = co.dataset.cod; estado(co.dataset.cod) }
    if (e.target.closest('#svOk') && !$('#svOk').disabled) enviar();
    clickMostrador(e);
  });
  document.addEventListener('input', e => { if (e.target.closest('#estF')) validar() });
  $('#cod').addEventListener('submit', e => { e.preventDefault(); estado($('#codV').value) });
  T.alCambiar(mostrador);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  estimar(); mostrador();
})();
