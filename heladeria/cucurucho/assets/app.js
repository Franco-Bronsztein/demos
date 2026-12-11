/* Diseño "Cucurucho" (heladería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el armador de helado: se elige el tamaño y los sabores y un cucurucho se va llenando de bochas de colores (assets/helado.js).
   En el celular las filas de sabores se deslizan hacia los costados. Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, H = Helado, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la heladería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const PESO = P.find(p => p.conSabores), ARMA = !!(PESO && H.S.length);
  const CARTA = P.filter(p => !p.conSabores), CATS = T.cats().filter(c => CARTA.some(p => p.categoria === c));
  const hay = H.S.filter(s => s.hoy !== false);
  const muestra = [hay[14], hay[5], hay[3]].filter(Boolean).map(s => s.color);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones">${ARMA ? '<a href="#arma">Armá tu helado</a>' : ''}<a href="#carta">La carta</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    <div class="acts">${ARMA ? '<a class="btn" href="#arma" data-magnetico>Armar mi helado</a>' : ''}<a class="lnk" href="#carta">Ver la carta</a></div></div>
  <div class="hero-f" aria-hidden="true"><div class="sol"></div><div class="cono-h">${H.cono(muestra, 3)}</div><p class="sello"><span>Hecho en el día</span></p></div>
</div></section>

${ARMA ? `<section class="sec arma" id="arma"><div class="wrap">
  <div class="cab"><h2 data-revela>Armá tu helado</h2><p class="mut">Elegí el tamaño y tocá los sabores. En el dibujo ves cómo queda.</p></div>
  <div class="ar-g">
    <div class="ar-pasos">
      <h3 class="paso"><b>1</b> ¿Qué tamaño?</h3>
      <div class="tam" role="radiogroup" aria-label="Tamaño">${PESO.talles.map(t => `<button type="button" role="radio" data-tam="${esc(t)}" aria-checked="false"><strong>${esc(t)}</strong><span>${H.max(t)} sabores</span><em>${plata(T.precioDe(PESO, t))}</em></button>`).join('')}</div>
      <h3 class="paso"><b>2</b> ¿Qué sabores? <small id="cuenta" aria-live="polite"></small></h3>
      ${H.grupos().map(g => `<div class="fam"><h4>${esc(g.familia)}</h4><div class="chips">${g.items.map(s => `<button type="button" class="chip" data-s="${s.i}" aria-pressed="false"${s.hoy === false ? ' disabled' : ''}>${H.bocha(s.color)}<span>${esc(s.nombre)}${s.hoy === false ? '<small>hoy no hay</small>' : (s.tags || []).includes('nuevo') ? '<small class="nv">nuevo</small>' : ''}</span></button>`).join('')}</div></div>`).join('')}
    </div>
    <aside class="ar-vista" aria-label="Tu helado"><div class="av-d" id="avD"></div><div class="av-t"><b id="avN"></b><ul id="avL"></ul><div class="av-p"><strong id="avP"></strong><button class="btn" type="button" id="avB">Sumar a mi pedido</button></div></div></aside>
  </div>
</div></section>` : ''}

<section class="sec carta" id="carta"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'La carta')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="grid"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por la heladería</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- armador ---------- */
  const A = { tam: PESO ? (PESO.talles.includes('1/2 kg') ? '1/2 kg' : PESO.talles[0]) : '', sel: [], hecho: false };
  function vista() {
    if (!ARMA) return;
    const mx = H.max(A.tam), cols = A.sel.map(i => H.S[i].color);
    $$('[data-tam]').forEach(b => b.setAttribute('aria-checked', b.dataset.tam === A.tam));
    $$('.chip').forEach(b => { const on = A.sel.includes(+b.dataset.s); b.setAttribute('aria-pressed', on); if (H.S[+b.dataset.s].hoy !== false) b.disabled = !on && A.sel.length >= mx });
    $('#cuenta').textContent = `${A.sel.length} de ${mx}`;
    $('#avD').innerHTML = H.cono(cols, mx);
    $('#avN').textContent = `${PESO.nombre} · ${A.tam}`;
    $('#avL').innerHTML = A.sel.length ? A.sel.map(i => `<li>${H.bocha(H.S[i].color)}${esc(H.S[i].nombre)}<button type="button" data-quita="${i}" aria-label="Sacar ${esc(H.S[i].nombre)}">×</button></li>`).join('') : '<li class="vac">Tocá un sabor para empezar</li>';
    $('#avP').textContent = plata(T.precioDe(PESO, A.tam));
    const b = $('#avB'); b.disabled = !A.sel.length; b.textContent = A.hecho ? '✓ Sumado' : A.sel.length ? 'Sumar a mi pedido' : 'Elegí al menos un sabor';
  }
  /* ---------- carta ---------- */
  const f = { cat: '', sel: {} };
  function pintar() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === f.cat));
    const L = CARTA.filter(p => !f.cat || p.categoria === f.cat);
    $('#grid').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
        <div class="pr-tx"><span class="pr-c">${esc(p.categoria)}</span><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>
        ${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí tamaño' : 'Sumar'}</button>`}</div></div></article>`;
    }).join('');
  }
  document.addEventListener('click', e => {
    const tm = e.target.closest('[data-tam]'), ch = e.target.closest('.chip'), qu = e.target.closest('[data-quita]'), ab = e.target.closest('#avB'), c = e.target.closest('[data-cat]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (tm) { A.tam = tm.dataset.tam; A.sel = A.sel.slice(0, H.max(A.tam)); A.hecho = false; vista() }
    if (ch && !ch.disabled) { const i = +ch.dataset.s; A.sel = A.sel.includes(i) ? A.sel.filter(x => x !== i) : [...A.sel, i]; A.hecho = false; vista() }
    if (qu) { A.sel = A.sel.filter(x => x !== +qu.dataset.quita); A.hecho = false; vista() }
    if (ab && A.sel.length && T.agregar(PESO.i, A.tam, 1, H.txt(A.sel))) { A.hecho = true; vista(); setTimeout(() => { A.sel = []; A.hecho = false; vista() }, 1400) }
    if (c) { f.cat = c.dataset.cat; pintar() }
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintar() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) pintar() }
  });
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  vista(); pintar();
  window.__cucurucho = { A, f };
})();
