/* Diseño "Fermento" (panadería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el pan que se toma su tiempo. Una línea de tiempo vertical que se dibuja con el scroll (data-dibuja) cuenta el proceso de 24 horas
   (datos.proceso) y, abajo, el mostrador se lee como una carta editorial (filas, no tarjetas). En el celu la carta se filtra deslizando las categorías.
   Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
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
  const PR = D0.proceso || [], HT = PR.reduce((a, x) => a + (+x.horas || 0), 0);
  const CATS = T.cats(); const S = { cat: '' }, f = { sel: {} };

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#proceso">El proceso</a><a href="#carta">La carta</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1><div class="hero-p">${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<p class="hs"><b>${HT}</b><span>horas desde la masa madre hasta tu mesa</span></p></div></div></section>

<section class="proc" id="proceso"><div class="wrap">
  <div class="pasos-w"><svg class="hilo" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true" data-dibuja><path d="M4 0V100" vector-effect="non-scaling-stroke"/></svg>
  <ol class="pasos">${PR.map(x => `<li><span class="pn">${esc(x.num || '')}</span><div><h3>${esc(x.titulo)}</h3><p>${esc(x.texto || '')}</p></div><span class="ph"><b>${x.horas}</b> h</span></li>`).join('')}</ol></div>
</div></section>

<section class="sec carta" id="carta"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'La carta')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="filas" id="filas"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por la panadería</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  const fila = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="fl${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="fl-im">${T.imagen(p)}</div>
      <div class="fl-tx"><h3>${esc(p.nombre)}${p.agotado ? ' <em>Sin stock</em>' : ''}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}</div>
      <div class="fl-pr"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí cantidad' : 'Sumar'}</button>`}</div></article>`;
  };
  function carta() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === S.cat)); $('#filas').innerHTML = P.filter(p => !S.cat || p.categoria === S.cat).map(fila).join('') }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (c) { S.cat = c.dataset.cat; carta() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; carta() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) carta() }
  });
  T.alCambiar(carta);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  carta();
})();
