/* Plantilla "barberia" de Medida Web: arma la página con datos.js.
   La reserva es una hoja lateral con todo a la vista (servicio, barbero, día, hora y datos).
   Los turnos se guardan en la misma agenda que usa el panel (assets/agenda.js). No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const AG = window.Agenda;
  let DB = AG.iniciar(AG.Store.cargar(), window.DATOS || {});
  const D = AG.aplicarAjustes(window.DATOS || {}, DB.ajustes);
  const N = D.negocio || {}, P = D.portada || {}, M = D.manifiesto || {}, V = D.visitanos || {}, R = D.reserva || {}, T = D.turnos || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nombre = N.nombre || 'Barbería';
  const plata = n => typeof n === 'number' ? '$' + n.toLocaleString('es-AR') : (n || '');

  /* colores de datos.js */
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  const S = D.seo || {};
  document.title = S.titulo || `${nombre} · ${N.rubro || 'Barbería'}`;
  const meta = (a, k, v) => { if (!v) return; let m = document.head.querySelector(`meta[${a}="${k}"]`); if (!m) { m = document.createElement('meta'); m.setAttribute(a, k); document.head.appendChild(m) } m.content = v };
  meta('name', 'description', S.descripcion); meta('property', 'og:title', document.title); meta('property', 'og:image', S.imagen);

  const CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const tel = AG.waNum(D.whatsapp);
  const wa = t => `https://wa.me/${tel}${t ? '?text=' + encodeURIComponent(t) : ''}`;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);

  /* ---------- servicios, equipo y días ---------- */
  const SV = (D.servicios || []).filter(s => s && s.nombre).map(s => ({ ...s, min: AG.durMin(s.duracion) }));
  const PR = (D.profesionales || []).filter(p => p && p.nombre).map(p => ({ ...p, d: p.dias ? [].concat(p.dias).map(AG.dia) : null }));
  const hace = (p, s) => !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).trim().toLowerCase() === s.nombre.toLowerCase());

  /* ---------- la página ---------- */
  const cinta = (D.cinta || []).filter(Boolean);
  const vuelta = cinta.map(c => `<span>${esc(c)}</span>`).join('');
  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap">
  <a class="logo" href="#top">${logo}</a>
  <nav aria-label="Secciones"><a href="#servicios">${esc(D.serviciosTitulo || 'Servicios')}</a>${(D.galeria || []).length ? `<a href="#galeria">${esc(D.galeriaTitulo || 'Trabajos')}</a>` : ''}<a href="#visitanos">${esc(V.titulo || 'Visitanos')}</a></nav>
  <button class="btn sm" type="button" data-reservar>${esc(P.boton || 'Reservar turno')}</button>
</div></header>

<main id="top">
<section class="hero">
  <div class="wrap hero-t">
    <h1>${esc(P.titulo || nombre)}</h1>
    ${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}
    <div class="acts"><button class="btn" type="button" data-reservar>${esc(P.boton || 'Reservar turno')}</button><p class="prox" id="prox"></p></div>
  </div>
  <figure class="hero-f"><div class="ph">${P.video ? `<video src="${esc(P.video)}" ${P.foto ? `poster="${esc(P.foto)}"` : ''} autoplay muted loop playsinline aria-hidden="true"></video>` : foto(P.foto, P.fotoTexto, true)}</div></figure>
</section>

${cinta.length ? `<section class="cinta" aria-label="${esc(cinta.join(', '))}"><div class="pista" aria-hidden="true"><div>${vuelta}</div><div>${vuelta}</div></div></section>` : ''}

${M.titulo || M.texto ? `<section class="sec manif"><div class="wrap">
  <figure>${M.foto ? `<div class="ph">${foto(M.foto, M.fotoTexto)}</div>` : ''}</figure>
  <div>${M.titulo ? `<h2>${esc(M.titulo)}</h2>` : ''}${M.texto ? `<p>${esc(M.texto)}</p>` : ''}</div>
</div></section>` : ''}

<section class="sec" id="servicios"><div class="wrap">
  <h2 class="gigante">${esc(D.serviciosTitulo || 'Servicios')}</h2>
  <ol class="carta" id="carta">${SV.map((s, i) => `<li data-foto="${esc(s.foto || '')}">
    <span class="n">${String(i + 1).padStart(2, '0')}</span>
    ${s.foto ? `<span class="mini">${foto(s.foto, '')}</span>` : '<span class="mini vacia"></span>'}
    <div class="c-t"><h3>${esc(s.nombre)}</h3><p>${esc(s.detalle || '')}</p><small>${esc(s.duracion || AG.durTexto(s.min))}</small></div>
    <span class="pr">${esc(plata(s.precio))}</span>
    <button class="lnk" type="button" data-reservar data-svc="${i}">Reservar</button>
  </li>`).join('')}</ol>
  ${(D.adicionales || []).length ? `<p class="extras">Se puede sumar: ${D.adicionales.map(x => `${esc(x.nombre)} (+${esc(plata(x.precio))})`).join(', ')}.</p>` : ''}
  <div class="sigue" id="sigue" aria-hidden="true"><img alt=""></div>
</div></section>

${(D.galeria || []).length ? `<section class="sec oscura" id="galeria"><div class="wrap">
  <h2 class="gigante">${esc(D.galeriaTitulo || 'Trabajos')}</h2>
</div>
<div class="tira desvanece" tabindex="0" aria-label="${esc(D.galeriaTitulo || 'Trabajos')}">${D.galeria.map(g => `<figure><div class="ph">${foto(g.foto, g.texto)}</div>${g.texto ? `<figcaption>${esc(g.texto)}</figcaption>` : ''}</figure>`).join('')}</div>
<div class="wrap"><button class="btn claro" type="button" data-reservar>${esc(P.boton || 'Reservar turno')}</button></div>
</section>` : ''}

<section class="sec" id="visitanos"><div class="wrap visita">
  <div>
    <h2 class="gigante">${esc(V.titulo || 'Visitanos')}</h2>
    ${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
    <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">Escribinos por WhatsApp</a>` : ''}</div>
  </div>
  ${V.foto ? `<figure><div class="ph">${foto(V.foto, V.fotoTexto)}</div></figure>` : ''}
</div></section>
</main>

<footer class="pie"><div class="wrap">
  <a class="logo" href="#top">${logo}</a>
  <nav aria-label="Redes">${ig ? `<a href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}${tel ? `<a href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</nav>
  <p>© ${new Date().getFullYear()} ${esc(nombre)}</p>
</div></footer>
`;

  /* ---------- la reserva (assets/reserva.js) ---------- */
  const RV = Reserva.montar({ textos: { profesional: 'Profesional' }, alReservar: () => prox() });
  const prox = () => { const x = RV.proximoLibre(); $('#prox').textContent = x ? 'Próximo libre: ' + x.texto : '' };
  prox();

  /* la foto del servicio sigue al cursor (en compu); en celular se ve la miniatura */
  const sigue = $('#sigue'), img = sigue && sigue.querySelector('img');
  if (sigue && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, vivo = false, raf = 0;
    const paso = () => { x += (tx - x) * .18; y += (ty - y) * .18; sigue.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = vivo || Math.abs(tx - x) > .5 ? requestAnimationFrame(paso) : 0 };
    $$('#carta li').forEach(li => {
      li.addEventListener('pointerenter', e => { const f = li.dataset.foto; if (!f) return; if (img.getAttribute('src') !== f) img.src = f; sigue.classList.add('ve'); vivo = true; if (!x) { x = tx = e.clientX; y = ty = e.clientY } if (!raf) raf = requestAnimationFrame(paso) });
      li.addEventListener('pointerleave', () => { sigue.classList.remove('ve'); vivo = false });
    });
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY }, { passive: true });
  }
  window.__barberia = RV;
})();
