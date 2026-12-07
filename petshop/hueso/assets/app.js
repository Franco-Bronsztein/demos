/* Diseño "Hueso" (pet shop de barrio) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firmas: una cinta curva que gira con lo que vende el almacén y los productos como una lista de nombres grandes:
   al pasar el mouse aparece el producto siguiendo al cursor (en el celular, al tocar se abre la fila).
   La lista se consulta por WhatsApp (assets/tienda.js, queda en el panel) y el turno de baño se saca en una hoja
   lateral (Reserva.montar de assets/reserva.js) con el tamaño del perro y su nombre en la nota. */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P;
  const esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, TM = D0.tamanos || [['Chico', ''], ['Mediano', ''], ['Grande', '']];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pet shop';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const cinta = D0.cinta ? (D0.cinta + ' ').repeat(4) : '';
  const CATS = T.cats();

  /* ---------- turno: hoja lateral con tamaño y nombre del perro ---------- */
  const st = { tam: (TM[1] || TM[0])[0] };
  const R = Reserva.montar({ textos: { titulo: 'Turno de baño', servicio: 'Qué le hacemos', confirmar: 'Confirmar por WhatsApp' }, clase: 'hoja-hueso', nota: () => `Mascota: ${(R.hoja.querySelector('#hN').value || '').trim() || 'sin nombre'} (Perro ${st.tam.toLowerCase()})` });
  /* sin elegir quién: el turno va con quien tenga el primer lugar libre */
  const bPro = R.hoja.querySelector('#bPro'); if (bPro) bPro.hidden = true;
  const SV = R.SV, BASE = SV.map(s => s.precio);
  const porT = s => s.porTamano && Object.values(s.porTamano).some(v => typeof v === 'number') ? s.porTamano : null;
  const precioDe = (s, t) => { const pt = porT(s); return pt && typeof pt[t] === 'number' ? pt[t] : BASE[s.i] };
  const conTam = () => { SV.forEach(s => { s.precio = precioDe(s, st.tam) }); R.hoja.querySelectorAll('.o-svc').forEach(l => { const s = SV[+l.querySelector('input').value], em = l.querySelector('em'); if (s && em) em.textContent = plata(s.precio) }) };
  R.hoja.querySelector('#form').insertAdjacentHTML('afterbegin', `<fieldset class="bloque ok" id="bTam"><legend><span>Tu perro</span><em class="elegido" id="eTam"></em></legend>
    <div class="h-perro"><div class="h-tam" role="radiogroup" aria-label="Tamaño">${TM.map(t => `<label class="o-tam"><input type="radio" name="tam" value="${esc(t[0])}" ${t[0] === st.tam ? 'checked' : ''}><b>${esc(t[0])}</b><small>${esc(t[1] || '')}</small></label>`).join('')}</div>
    <div class="campo"><label for="hN">Nombre</label><input id="hN" autocomplete="off" placeholder="Ej: Ramón"></div></div></fieldset>`);
  const pintarTam = () => { R.hoja.querySelector('#eTam').textContent = st.tam; conTam() };
  R.hoja.querySelector('#form').addEventListener('change', e => { if (e.target.name === 'tam') { st.tam = e.target.value; pintarTam(); R.hoja.querySelector('#form').dispatchEvent(new Event('change')) } }, true);
  const abrirTurno = R.abrir; R.abrir = o => { abrirTurno(o); pintarTam() };
  document.addEventListener('click', e => { const b = e.target.closest('[data-turno]'); if (!b) return; e.preventDefault(); if (b.dataset.tam) st.tam = b.dataset.tam; R.hoja.querySelectorAll('input[name=tam]').forEach(i => i.checked = i.value === st.tam); R.abrir({}) });

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#productos">El almacén</a><a href="#bano">Baño</a><a href="#local">El local</a></nav><button class="btn sm" type="button" data-turno>Turno de baño</button></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g"><div><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#productos" data-magnetico>Armar mi lista</a><button class="lnk" type="button" data-turno>Sacar turno de baño</button></div></div>
  <div class="hero-f ph" data-paralaje-img="0.1">${foto(PO.foto, PO.fotoTexto, true)}<span class="sello" aria-hidden="true">${esc(N.zona || 'Desde el barrio')}</span></div></div>
  ${cinta ? `<svg class="curva" viewBox="0 0 1400 220" preserveAspectRatio="none" aria-hidden="true"><path id="cvP" d="M-100,150 C250,30 520,220 760,130 S1200,30 1500,120" fill="none"/><text><textPath href="#cvP" id="cvT" startOffset="0">${esc(cinta)}</textPath></text></svg>` : ''}
</section>

<section class="sec" id="productos"><div class="wrap">
  <div class="c-cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'El almacén')}</h2><p class="mut">${hover ? 'Pasá el mouse para verlo. Tocá para elegir talle y sumarlo a tu lista.' : 'Tocá un producto para ver el talle y sumarlo a tu lista.'}</p></div>
  <div class="tabs" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <ol class="lista" id="lista"></ol>
</div></section>
<div class="flota" id="flota" aria-hidden="true"></div>

<section class="sec bano" id="bano"><div class="wrap ba-g">
  <h2 data-revela>¿Le toca baño?</h2>
  <div><ul class="ba-l">${SV.map(s => `<li><span><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')}</small></span><span class="ba-p">${porT(s) ? TM.map(t => typeof porT(s)[t[0]] === 'number' ? `<i>${esc(t[0].charAt(0))} ${plata(porT(s)[t[0]])}</i>` : '').join('') : `<i>${plata(s.precio)}</i>`}</span></li>`).join('')}</ul>
    <div class="acts">${TM.map(t => `<button class="btn ${t[0] === st.tam ? '' : 'claro'}" type="button" data-turno data-tam="${esc(t[0])}">Turno · ${esc(t[0].toLowerCase())}</button>`).join('')}</div></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <h2 data-revela>El local</h2>
  <div>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="lnk" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
</div></section>
${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}
</main>
<footer class="pie"><div class="wrap"><span class="logo pie-logo" data-estira>${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)} · Precios de referencia: te confirmamos por WhatsApp.</p></div></footer>`;

  /* ---------- cinta curva: gira despacio y acelera con el scroll ---------- */
  const tp = $('#cvT');
  if (tp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let o = 0, v = 0, ult = scrollY;
    const paso = () => { const dy = Math.abs(scrollY - ult); ult = scrollY; v = v * .9 + dy * .02; o = (o - .04 - v) % 25; tp.setAttribute('startOffset', o + '%'); requestAnimationFrame(paso) };
    requestAnimationFrame(paso);
  }

  /* ---------- lista de productos ---------- */
  const ls = { cat: '', abierta: null, sel: {} };
  function pintarLista() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ls.cat));
    const L = P.filter(p => !ls.cat || p.categoria === ls.cat);
    $('#lista').innerHTML = L.map((p, k) => {
      const ts = T.tallesDe(p), sel = ls.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i), ab = ls.abierta === p.i;
      return `<li class="fila${p.agotado ? ' agot' : ''}${en ? ' en' : ''}${ab ? ' ab' : ''}" data-pi="${p.i}">
      <button class="f-btn" type="button" aria-expanded="${ab}" aria-controls="fd${p.i}"><span class="f-n">${String(k + 1).padStart(2, '0')}</span><span class="f-t">${esc(p.nombre)}</span><span class="f-e">${p.agotado ? 'Sin stock' : en ? 'En tu lista' : esc(p.categoria || '')}</span><span class="f-p">${T.precioTxt(p)}</span><span class="f-mas" aria-hidden="true"></span></button>
      <div class="f-det" id="fd${p.i}"><div class="f-in"><div class="f-im">${T.imagen(p)}</div><div class="f-tx"><p>${esc(p.detalle || '')}</p>
        ${ts.length ? `<div class="f-ts" role="radiogroup" aria-label="Talle">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        ${p.agotado ? `<a class="btn claro" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame cuando entre</a>` : `<button class="btn" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${ts.length && !sel ? 'Elegí el talle' : `Sumar a la lista · ${plata(T.precioDe(p, sel))}`}</button>`}</div></div></div></li>`;
    }).join('');
  }
  $('#productos').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), fb = e.target.closest('.f-btn'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (c) { ls.cat = c.dataset.cat; ls.abierta = null; pintarLista() }
    if (fb) { const i = +fb.closest('[data-pi]').dataset.pi; ls.abierta = ls.abierta === i ? null : i; pintarLista() }
    if (tb) { ls.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintarLista() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, ls.sel[i] || (ts.length === 1 ? ts[0] : ''))) { ls.abierta = null; pintarLista() } }
  });
  /* el producto sigue al mouse con inercia y se inclina según la velocidad */
  const fl = $('#flota');
  if (hover) {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = 0, my = 0, x = 0, y = 0, vx = 0, corre = false;
    const paso = () => { const nx = x + (mx - x) * .14, ny = y + (my - y) * .14; vx = vx * .8 + (nx - x) * .2; x = nx; y = ny;
      fl.style.transform = `translate(${x + 30}px, ${y - 120}px) rotate(${Math.max(-12, Math.min(12, -4 + vx * .9))}deg)`;
      if (fl.classList.contains('ve') || Math.abs(mx - x) > .5) requestAnimationFrame(paso); else corre = false };
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; if (quieto) { fl.style.transform = `translate(${mx + 30}px, ${my - 120}px) rotate(-4deg)`; return } if (!corre && fl.classList.contains('ve')) { if (!x && !y) { x = mx; y = my } corre = true; requestAnimationFrame(paso) } }, { passive: true });
    $('#lista').addEventListener('mouseover', e => { const f = e.target.closest('.fila'); if (!f || f.classList.contains('ab')) { fl.classList.remove('ve'); return } const p = P[+f.dataset.pi]; if (fl.dataset.i !== f.dataset.pi) { fl.dataset.i = f.dataset.pi; fl.innerHTML = T.imagen(p) + `<b>${T.precioTxt(p)}</b>` } fl.classList.add('ve'); if (!corre && !quieto) { corre = true; requestAnimationFrame(paso) } });
    $('#lista').addEventListener('mouseleave', () => fl.classList.remove('ve'));
  }
  T.alCambiar(() => pintarLista());
  T.cajon({ titulo: 'Tu lista del almacén', boton: 'Tu lista' });
  pintarLista();
  window.__hueso = { R, st, ls };
})();
