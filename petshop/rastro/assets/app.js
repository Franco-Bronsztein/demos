/* Diseño "Rastro" (pet shop SIN turnos) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firmas: buscador grande arriba que filtra mientras escribís, una cinta métrica con los talles y la tienda en grilla con
   filtros (perro / gato y categorías). Todo se consulta por WhatsApp con "Tu lista" (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, TL = D0.talles || [], EN = D0.envios || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pet shop';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const CATS = T.cats();
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const BUSCAN = D0.masBuscado || ['bozal', 'arnés', 'huesitos', 'cama', 'correa'];

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#tienda">Tienda</a><a href="#talles">Talles</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t"><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    <label class="busca" for="q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="q" type="search" placeholder="Buscá un bozal, un hueso, una cama…" autocomplete="off" enterkeyhint="search"></label>
    <p class="mas-b"><span>Lo más buscado:</span> ${BUSCAN.map(b => `<button type="button" data-busca="${esc(b)}">${esc(b)}</button>`).join('')}</p></div>
  <div class="hero-f"><div class="ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div>${EN.textoEnvio ? `<p class="pegatina">${esc(EN.textoEnvio)}</p>` : ''}</div>
</div></section>

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="t-cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'La tienda')}</h2><p class="mut" id="cuenta" aria-live="polite"></p></div>
  <div class="filtros"><div class="seg" role="radiogroup" aria-label="Para quién">${[['', 'Todos'], ['Perro', 'Perros'], ['Gato', 'Gatos']].map((x, i) => `<button type="button" role="radio" data-para="${x[0]}" aria-checked="${i === 0}">${x[1]}</button>`).join('')}</div>
    <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todas</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div></div>
  <div class="grid" id="grid"></div>
</div></section>

${TL.length ? `<section class="sec talles" id="talles"><div class="wrap"><h2 data-revela>¿Qué talle le va?</h2><p class="mut">Medí el cuello con un centímetro, sin apretar. Si dudás, traelo y lo probamos acá.</p>
  <ol class="metrica">${TL.map(t => `<li><b>${esc(t[0])}</b><span>${esc(t[1])}</span></li>`).join('')}</ol></div></section>` : ''}

<section class="sec local" id="local"><div class="wrap lo-g">
  <h2 data-revela>Pasá por la tienda</h2>
  <div>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
</div></section>
${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}
</main>
<footer class="pie"><div class="wrap"><span class="logo pie-logo" data-estira>${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)} · Precios de referencia: te confirmamos por WhatsApp.</p></div></footer>`;

  /* ---------- tienda: buscador + filtros ---------- */
  const f = { q: '', cat: '', para: '', sel: {} };
  function pintar() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === f.cat));
    $$('[data-para]').forEach(b => b.setAttribute('aria-checked', b.dataset.para === f.para));
    const q = norm(f.q).trim();
    const L = P.filter(p => (!f.cat || p.categoria === f.cat) && (!f.para || p.para === f.para || p.para === 'Todos') && (!q || norm(`${p.nombre} ${p.detalle} ${p.categoria}`).includes(q)));
    $('#cuenta').textContent = L.length ? `${L.length} ${L.length === 1 ? 'producto' : 'productos'}` : '';
    $('#grid').innerHTML = L.length ? L.map((p, k) => {
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i), grande = !q && !f.cat && k % 7 === 0;
      return `<article class="pr${grande ? ' grande' : ''}${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}">
      <div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>
        ${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="Talle">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>
          ${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí talle' : 'Sumar'}</button>`}</div></div></article>`;
    }).join('') : `<p class="vacio">No encontramos eso. <button type="button" class="lnk" data-limpiar>Ver todo</button> o <a class="lnk" href="${T.wa(`Hola ${nombre}! Estoy buscando: ${f.q}`)}" target="_blank" rel="noopener">preguntanos por WhatsApp</a>.</p>`;
  }
  $('#q').addEventListener('input', e => { f.q = e.target.value; pintar() });
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), pa = e.target.closest('[data-para]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]'), bu = e.target.closest('[data-busca]'), li = e.target.closest('[data-limpiar]');
    if (c) { f.cat = c.dataset.cat; pintar() }
    if (pa) { f.para = pa.dataset.para; pintar() }
    if (bu) { f.q = bu.dataset.busca; $('#q').value = f.q; f.cat = ''; pintar(); $('#tienda').scrollIntoView({ behavior: 'smooth' }) }
    if (li) { f.q = ''; f.cat = ''; f.para = ''; $('#q').value = ''; pintar() }
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintar() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) pintar() }
  });
  T.alCambiar(() => pintar());
  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintar();
  window.__rastro = { f };
})();
