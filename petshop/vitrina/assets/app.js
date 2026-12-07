/* Diseño "Vitrina" (pet shop SIN turnos) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firmas: portada con foto en arco y los productos como una vitrina: cada categoría es una sala con su foto fija a la izquierda
   y la lista a la derecha. Todo se consulta por WhatsApp con "Tu lista" (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, EN = D0.envios || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pet shop';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const CATS = T.cats().filter(c => P.some(p => p.categoria === c));
  const sel = {};

  const sala = (c, k) => {
    const L = P.filter(p => p.categoria === c), cov = L.find(p => p.foto) || L[0];
    return `<section class="sala" id="sala-${k}" aria-labelledby="sn-${k}">
    <div class="sala-i"><span class="sala-n" aria-hidden="true">${String(k + 1).padStart(2, '0')}</span><h2 id="sn-${k}" data-revela>${esc(c)}</h2><p class="mut">${L.length} ${L.length === 1 ? 'pieza' : 'piezas'}</p><div class="sala-f ph">${T.imagen(cov)}</div></div>
    <ul class="it-l" data-sala="${esc(c)}"></ul></section>`;
  };
  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#vitrina">La vitrina</a><a href="#local">Visitanos</a></nav><a class="lnk" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t"><p class="zona">${esc(N.rubro || 'Pet shop')}${N.zona ? ' · ' + esc(N.zona) : ''}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#vitrina" data-magnetico>Ver la vitrina</a>${EN.textoEnvio ? `<span class="mut">${esc(EN.textoEnvio)}</span>` : ''}</div></div>
  <div class="hero-f"><div class="arco ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div></div>
</div></section>

<div id="vitrina">${CATS.map(sala).join('')}</div>

<section class="sec local" id="local"><div class="wrap lo-g">
  <h2 data-revela>Pasá a vernos</h2>
  <div>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
</div></section>
${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}
</main>
<footer class="pie"><div class="wrap"><span class="logo pie-logo" data-estira>${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)} · Precios de referencia: te confirmamos por WhatsApp.</p></div></footer>`;

  /* ---------- filas de cada sala ---------- */
  function pintar() {
    $$('[data-sala]').forEach(ul => {
      const c = ul.dataset.sala;
      ul.innerHTML = P.filter(p => p.categoria === c).map(p => {
        const ts = T.tallesDe(p), s = sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
        return `<li class="it${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}">
        <div class="it-t"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="it-ts" role="radiogroup" aria-label="Talle">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${s === t}">${esc(t)}</button>`).join('')}</div>` : ''}</div>
        <div class="it-c"><b>${s ? plata(T.precioDe(p, s)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="mas" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Sin stock · Avisame</a>` : `<button class="mas" type="button" data-add ${ts.length && !s ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !s ? 'Elegí talle' : 'Sumar'}</button>`}</div></li>`;
      }).join('');
    });
  }
  document.addEventListener('click', e => {
    const tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (tb) { sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintar() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, sel[i] || (ts.length === 1 ? ts[0] : ''))) pintar() }
  });
  T.alCambiar(() => pintar());
  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintar();
  window.__vitrina = { sel };
})();
