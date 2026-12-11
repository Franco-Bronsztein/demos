/* Diseño "La Pizarra" (gelatería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: los sabores escritos con tiza en un pizarrón con marco de madera (filtros sin TACC / veganos / nuevos; los que no hay hoy, tachados)
   y una bandeja fija abajo donde se arma el pote. Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, H = Helado, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la gelatería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const PESO = P.find(p => p.conSabores), ARMA = !!(PESO && H.S.length);
  const CARTA = P.filter(p => !p.conSabores), CATS = T.cats().filter(c => CARTA.some(p => p.categoria === c));
  const hoy = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase());
  const FILTROS = [['', 'Todos'], ['sin TACC', 'Sin TACC'], ['vegano', 'Veganos'], ['nuevo', 'Nuevos']];
  const marca = s => (s.tags || []).includes('nuevo') ? '<em class="nv">nuevo</em>' : '';

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#pizarra">Sabores</a><a href="#carta">Lo de siempre</a><a href="#local">Dónde</a></nav><button class="btn sm" type="button" id="verPed">Pedido <b id="verN">0</b></button></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="fecha">${esc(hoy)}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div></section>

<section class="pz" id="pizarra"><div class="wrap">
  <div class="marco"><div class="tabla">
    ${ARMA ? `<p class="paso">1 · ¿Qué tamaño?</p><div class="bd-ts" role="radiogroup" aria-label="Tamaño">${PESO.talles.map(t => `<button type="button" role="radio" data-tam="${esc(t)}" aria-checked="false"><b>${esc(t)}</b><small>${plata(T.precioDe(PESO, t))} · ${H.max(t)} sabores</small></button>`).join('')}</div><p class="paso">2 · ¿Qué sabores?</p>` : ''}
    <div class="filtros" role="radiogroup" aria-label="Filtrar sabores">${FILTROS.map((x, i) => `<button type="button" role="radio" data-tag="${x[0]}" aria-checked="${i === 0}">${x[1]}</button>`).join('')}</div>
    <div class="cols" id="cols"></div>
    <p class="desliza" aria-hidden="true">Deslizá para ver las otras familias →</p>
    <p class="pie-t">Los tachados se acabaron hoy. ¡Mañana vuelven!</p>
  </div></div>
</div></section>

<section class="sec carta" id="carta"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Lo de siempre')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div id="menu"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por la pizarra</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Preguntas de la vereda')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>
${ARMA ? `<div class="bandeja" id="bandeja" aria-label="Armá tu pote">
  <div class="bd-sel" id="bdSel" aria-live="polite"></div>
  <div class="bd-pie"><span id="bdN"></span><button class="btn" type="button" id="bdB">Sumar</button></div>
</div>` : ''}`;

  const A = { tam: ARMA ? (PESO.talles.includes('1/2 kg') ? '1/2 kg' : PESO.talles[0]) : '', sel: [], tag: '', hecho: false };
  /* pizarra */
  function pizarra() {
    const mx = ARMA ? H.max(A.tam) : 0;
    $('#cols').innerHTML = H.grupos(s => !A.tag || (s.tags || []).includes(A.tag)).map(g => `<div class="col"><h3>${esc(g.familia)}</h3><ul>${g.items.map(s => {
      const on = A.sel.includes(s.i), no = s.hoy === false, lleno = ARMA && !on && A.sel.length >= mx;
      return `<li><button type="button" class="sab${on ? ' on' : ''}${no ? ' no' : ''}" data-s="${s.i}" aria-pressed="${on}"${no || !ARMA || lleno ? ' disabled' : ''}>${H.bocha(s.color)}<span>${esc(s.nombre)}</span>${marca(s)}${(s.tags || []).includes('vegano') ? '<em>vegano</em>' : ''}${no ? '<em class="ag">hoy no hay</em>' : ''}</button></li>`;
    }).join('')}</ul></div>`).join('') || '<p class="vacio">Ningún sabor con ese filtro hoy.</p>';
    $$('[data-tag]').forEach(b => b.setAttribute('aria-checked', b.dataset.tag === A.tag));
  }
  function bandeja() {
    if (!ARMA) return;
    const mx = H.max(A.tam), n = A.sel.length;
    $$('[data-tam]').forEach(b => b.setAttribute('aria-checked', b.dataset.tam === A.tam));
    $('#bdSel').innerHTML = n ? A.sel.map(i => `<button type="button" class="bd-c" data-quita="${i}" aria-label="Sacar ${esc(H.S[i].nombre)}">${H.bocha(H.S[i].color)}${esc(H.S[i].nombre)} <span aria-hidden="true">×</span></button>`).join('') : '';
    $('#bdN').textContent = `${n} de ${mx} sabores · ${plata(T.precioDe(PESO, A.tam))}`;
    const b = $('#bdB'); b.disabled = !n; b.textContent = A.hecho ? '✓ Sumado' : 'Sumar';
    $('#bandeja').classList.toggle('lleva', n > 0);
  }
  /* lo de siempre */
  const f = { sel: {} };
  function menu() {
    $('#menu').innerHTML = CATS.map(c => `<div class="mc"><h3>${esc(c)}</h3><ul>${CARTA.filter(p => p.categoria === c).map(p => {
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<li class="it${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="it-n"><b>${esc(p.nombre)}</b><i class="pt" aria-hidden="true"></i><strong>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</strong></div><p>${esc(p.detalle || '')}${p.agotado ? ' · Sin stock hoy' : ''}</p>
        <div class="it-a">${ts.length ? `<div class="ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : '<span></span>'}${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí tamaño' : 'Sumar'}</button>`}</div></li>`;
    }).join('')}</ul></div>`).join('');
  }
  const ped = T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido', claseFab: 'fab-fuera' });
  const contador = () => { const n = T.cantidad(); $('#verN').textContent = n; $('#verPed').classList.toggle('con', n > 0) };
  document.addEventListener('click', e => {
    const s = e.target.closest('.sab'), tg = e.target.closest('[data-tag]'), tm = e.target.closest('[data-tam]'), qu = e.target.closest('[data-quita]'), ab = e.target.closest('#bdB'), vp = e.target.closest('#verPed'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (s && !s.disabled) { const i = +s.dataset.s; A.sel = A.sel.includes(i) ? A.sel.filter(x => x !== i) : [...A.sel, i]; A.hecho = false; pizarra(); bandeja() }
    if (tg) { A.tag = tg.dataset.tag; pizarra() }
    if (tm) { A.tam = tm.dataset.tam; A.sel = A.sel.slice(0, H.max(A.tam)); A.hecho = false; pizarra(); bandeja() }
    if (qu) { A.sel = A.sel.filter(x => x !== +qu.dataset.quita); A.hecho = false; pizarra(); bandeja() }
    if (ab && A.sel.length && T.agregar(PESO.i, A.tam, 1, H.txt(A.sel))) { A.hecho = true; bandeja(); setTimeout(() => { A.sel = []; A.hecho = false; pizarra(); bandeja() }, 1300) }
    if (vp) ped.abrir();
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; menu() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) menu() }
  });
  T.alCambiar(contador);
  pizarra(); bandeja(); menu(); contador();
  window.__pizarra = { A, f };
})();
