/* Plantilla "estetica-lumina" de Medida Web: arma la página con datos.js.
   Las zonas de láser se eligen como un carrito (varias en la misma sesión) y la reserva sube en un cajón con el mes completo.
   Calcula y guarda con assets/reserva.js (la agenda del panel). No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Zonas', profesional: 'Profesional' }, alCambiar: () => { if (caj.open) pintarMes() } });
  const { D, esc, plata, SV, PR, DIASL, MES } = M;
  const N = D.negocio || {}, P = D.portada || {}, V = D.visitanos || {}, C = D.cuidados || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Centro de estética';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;

  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const estrella = '<svg class="est" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0z" fill="currentColor"/></svg>';
  const ico = {
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-3.6A8 8 0 1 1 8 19.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const ZON = SV.filter(s => s.categoria === 'Uñas'), OTR = SV.filter(s => s.categoria !== 'Uñas');
  const titulo = String(P.titulo || nombre).split(' ');

  document.getElementById('app').innerHTML = `
<div class="fondo" aria-hidden="true"></div>
<header class="nav"><div class="nav-in">
  <a class="logo" href="#top">${logo}</a>
  <nav aria-label="Secciones">${ZON.length ? `<a href="#zonas">Zonas y precios</a>` : ''}${OTR.length ? `<a href="#otros">${esc(D.otrosTitulo || 'Tratamientos')}</a>` : ''}<a href="#visitanos">${esc(V.titulo || 'Visitanos')}</a></nav>
  <p class="nav-d">${D.whatsapp ? `<a href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">${esc(D.whatsapp)}</a>` : ''}<small>${esc(((D.horarios || [])[0] || []).join(', '))}</small></p>
</div></header>

<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t">
    <h1>${titulo.map(w => `<span>${esc(w)}</span>`).join('')}</h1>
    ${P.texto ? `<p>${esc(P.texto)}</p>` : ''}
    <a class="btn" href="#zonas">${esc(P.boton || 'Reservar')}</a>
  </div>
  <div class="ovalo">
    <figure>${P.video ? `<video src="${esc(P.video)}" autoplay muted loop playsinline aria-hidden="true"></video>` : foto(P.foto, P.fotoTexto, true)}</figure>
    <button class="sello" type="button" data-abrir aria-label="${esc(P.boton || 'Reservar')}">
      <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#circ" textLength="286" lengthAdjust="spacing">${esc(P.sello || 'Reservá online · Reservá online · ')}</textPath></text></svg>
      <span>${ico.cal}</span>
    </button>
  </div>
  <aside class="hero-l">${estrella}${P.lateral ? `<p>${esc(P.lateral)}</p>` : ''}<p class="prox" id="prox"></p></aside>
</div></section>

${ZON.length ? `<section class="sec" id="zonas"><div class="wrap">
  <h2>${esc(D.zonasTitulo || 'Zonas')}</h2>${D.zonasTexto ? `<p class="sub">${esc(D.zonasTexto)}</p>` : ''}
  <div class="zonas">
    <div class="chips">${ZON.map(s => `<button type="button" aria-pressed="false" data-zona="${s.i}"><span>${esc(s.nombre)}</span><small>${esc(plata(s.precio))}</small></button>`).join('')}</div>
    <div class="ficha" id="ficha" aria-live="polite"></div>
  </div>
</div></section>` : ''}

${OTR.length ? `<section class="sec" id="otros"><div class="wrap">
  <h2>${esc(D.otrosTitulo || 'Tratamientos')}</h2>
  <div class="otros">${OTR.map(s => `<article class="trat">
    ${s.foto ? `<div class="ph">${foto(s.foto, s.nombre)}</div>` : ''}
    <div class="trat-t"><h3>${esc(s.nombre)}</h3>${s.detalle ? `<p>${esc(s.detalle)}</p>` : ''}
    <p class="meta"><span>${esc(s.duracion || '')}</span><b>${esc(plata(s.precio))}</b></p>
    <button class="lnk" type="button" data-solo="${s.i}">Reservar</button></div>
  </article>`).join('')}</div>
</div></section>` : ''}

${C.lista && C.lista.length ? `<section class="sec cuidados"><div class="wrap cuid-g">
  <h2>${esc(C.titulo || 'Antes de tu sesión')}</h2>
  <ul>${C.lista.map(t => `<li>${estrella}<span>${esc(t)}</span></li>`).join('')}</ul>
</div></section>` : ''}

<section class="sec" id="visitanos"><div class="wrap">
  <div class="panel visita">
    <div><h2>${esc(V.titulo || 'Visitanos')}</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
      <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">Escribinos</a>` : ''}</div></div>
    <dl class="horas" id="horarios">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    ${PR.length ? `<div class="equipo"><h3>Equipo</h3>${PR.map(p => `<div class="pro"><span class="av">${p.foto ? foto(p.foto, '') : ''}<i>${esc(p.nombre.charAt(0))}</i></span><span><b>${esc(p.nombre)}</b><small>${esc(p.especialidad || '')}</small></span></div>`).join('')}</div>` : ''}
  </div>
</div></section>
</main>

<div class="barra" id="barra" hidden><p id="barraT"></p><button class="btn" type="button" data-abrir>Elegir día y hora</button></div>

<nav class="riel" aria-label="Accesos rápidos">
  <button type="button" data-abrir>${ico.cal}<span>Reservar</span></button>
  ${M.tel ? `<a href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">${ico.wa}<span>WhatsApp</span></a>` : ''}
  <a href="#horarios">${ico.reloj}<span>Horarios</span></a>
</nav>

<footer class="pie"><div class="wrap">
  <a class="logo" href="#top">${logo}</a>
  <nav aria-label="Redes">${ig ? `<a href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</nav>
  <p>© ${new Date().getFullYear()} ${esc(nombre)}</p>
</div></footer>

<dialog class="cajon" id="cajon" aria-labelledby="cajT"><div class="caj-in">
  <div class="caj-top"><span class="asa" aria-hidden="true"></span><h2 id="cajT">Tu sesión</h2><button class="cerrar" type="button" id="cajX" aria-label="Cerrar">×</button></div>
  <div class="caj-cuerpo" id="cajC">
    <div class="caj-sel" id="cajSel"></div>
    <div class="xs" id="cajEx"></div>
    <div class="mes"><div class="mes-top"><button type="button" id="mA" aria-label="Mes anterior">‹</button><p id="mT"></p><button type="button" id="mS" aria-label="Mes siguiente">›</button></div><div class="mes-g" id="mG" role="radiogroup" aria-label="Día"></div><p class="pocos-ley"><i>2</i>Turnos que quedan ese día</p></div>
    <div class="caj-horas" id="cajH"></div>
    <div class="caj-datos"><div class="campo"><label for="cn">Nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
  </div>
  <div class="caj-pie" id="cajP"><p class="caj-res" id="cajR"></p>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}<button class="btn" type="button" id="confirmar" disabled></button></div>
  <div class="caj-ticket" id="cajTk" hidden></div>
</div></dialog>`;

  /* ---------- carrito de zonas ---------- */
  let fichaVisible = false;
  /* avance automático: baja solo al paso siguiente */
  const rapido = matchMedia('(prefers-reduced-motion: reduce)').matches, movil = () => matchMedia('(max-width: 860px)').matches;
  const irA = (el, margen = 92) => { if (el) setTimeout(() => scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - margen), behavior: rapido ? 'auto' : 'smooth' }), 180) };
  const verEn = el => { const c = $('#cajC'); if (!el || !c) return; setTimeout(() => { const a = el.getBoundingClientRect(), b = c.getBoundingClientRect(); c.scrollTo({ top: c.scrollTop + a.top - b.top - 8, behavior: rapido ? 'auto' : 'smooth' }) }, 120) };
  const st = { sel: [], solo: null, d: null, h: null, mes: 0, ex: [] };
  const items = () => st.solo != null ? [SV.find(s => s.i === st.solo)] : st.sel.map(i => SV.find(s => s.i === i));
  /* adicionales: los que corresponden a alguno de los servicios elegidos; suman tiempo y precio al turno */
  const EXS = M.EX || [];
  const exDisp = () => { const m = new Map(); items().forEach(s => s && Agenda.exDe(EXS, s.nombre).forEach(o => m.set(o.i, o))); return [...m.values()].sort((a, b) => a.i - b.i) };
  const combo = () => { const L = items(); if (!L.length) return null; const X = st.ex.map(i => EXS[i]).filter(Boolean), num = L.every(s => typeof s.precio === 'number'); return { nombre: L.map(s => s.nombre).concat(X.map(x => x.nombre)).join(' + '), min: L.reduce((a, s) => a + s.min, 0) + X.reduce((a, x) => a + Agenda.durMin(x.duracion || 0), 0), precio: num ? L.reduce((a, s) => a + s.precio, 0) + X.reduce((a, x) => a + (+x.precio || 0), 0) : null, categoria: L[0].categoria } };
  const exHTML = XL => XL.length ? `<p class="xs-t">Sumale algo <small>(opcional)</small></p><div class="xs-g">${XL.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(plata(x.precio))}${Agenda.durMin(x.duracion || 0) ? ' · ' + esc(x.duracion) : ''}</em></label>`).join('')}</div>` : '';

  function pintarCarrito() {
    $$('[data-zona]').forEach(b => b.setAttribute('aria-pressed', st.sel.includes(+b.dataset.zona)));
    const L = st.sel.map(i => SV.find(s => s.i === i)), c = L.length ? { min: L.reduce((a, s) => a + s.min, 0), precio: L.every(s => typeof s.precio === 'number') ? L.reduce((a, s) => a + s.precio, 0) : null } : null;
    if ($('#ficha')) $('#ficha').innerHTML = L.length ? `<p class="f-n">${L.length === 1 ? '1 zona' : L.length + ' zonas'}</p><ul>${L.map(s => `<li><span>${esc(s.nombre)}</span><span>${esc(plata(s.precio))}</span><button type="button" data-quitar="${s.i}" aria-label="Quitar ${esc(s.nombre)}">×</button></li>`).join('')}</ul>
      <p class="f-t"><span>${esc(M.durTexto(c.min))} por sesión</span><b>${esc(plata(c.precio))}</b></p>${L.some(s => s.sesiones) ? `<p class="f-s">Sesiones recomendadas: ${esc([...new Set(L.map(s => s.sesiones).filter(Boolean))].join(' / '))}</p>` : ''}
      <button class="btn" type="button" data-abrir>Elegir día y hora</button><button class="lnk f-mas" type="button" data-mas>+ Agregar otra zona</button>` : `<p class="f-v">${estrella}Tocá las zonas que te querés hacer. Ves el precio por sesión y el tiempo total.</p>`;
    const b = $('#barra'); b.hidden = !L.length || fichaVisible; if (L.length) $('#barraT').innerHTML = `<b>${L.length === 1 ? '1 zona' : L.length + ' zonas'}</b> · ${esc(M.durTexto(c.min))} · ${esc(plata(c.precio))}`;
  }
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zona]'), q = e.target.closest('[data-quitar]'), so = e.target.closest('[data-solo]'), ab = e.target.closest('[data-abrir]'), mas = e.target.closest('[data-mas]');
    if (mas) return irA($('#zonas'), 20);
    if (z) { const i = +z.dataset.zona, primera = !st.sel.length && !caj.open; st.sel = st.sel.includes(i) ? st.sel.filter(x => x !== i) : [...st.sel, i]; st.solo = null; pintarCarrito(); if (caj.open) pintarCajon(); else if (primera && st.sel.length && movil()) irA($('#ficha'), 84) }
    if (q) { st.sel = st.sel.filter(x => x !== +q.dataset.quitar); pintarCarrito(); if (caj.open) pintarCajon() }
    if (so) { st.solo = +so.dataset.solo; abrir() }
    if (ab && !st.sel.length && st.solo == null && !caj.open && $('#zonas')) { e.preventDefault(); return $('#zonas').scrollIntoView({ behavior: rapido ? 'auto' : 'smooth' }) }
    if (ab) { if (st.solo != null && !e.target.closest('.caj-sel')) st.solo = st.sel.length ? null : st.solo; abrir() }
  });

  /* ---------- el cajón con el mes ---------- */
  const caj = $('#cajon');
  const primero = DIASL[0], ultimo = DIASL[DIASL.length - 1];
  const mesBase = k => new Date(primero.getFullYear(), primero.getMonth() + k, 1);
  function pintarCajon() {
    const L = items();
    $('#cajSel').innerHTML = st.solo != null
      ? `<div class="sel-solo"><b>${esc(L[0].nombre)}</b><span>${esc(L[0].duracion || '')} · ${esc(plata(L[0].precio))}</span>${ZON.length ? `<button class="lnk" type="button" id="aZonas">Mejor armar el turno con varios servicios</button>` : ''}</div>`
      : `<p class="sel-t">Zonas</p><div class="sel-z">${ZON.map(s => `<button type="button" data-zona="${s.i}" aria-pressed="${st.sel.includes(s.i)}">${esc(s.nombre)}</button>`).join('')}</div>`;
    { const XD = exDisp(); st.ex = st.ex.filter(i => XD.some(o => o.i === i)); $('#cajEx').innerHTML = exHTML(XD) }
    if ($('#aZonas')) $('#aZonas').onclick = () => { st.solo = null; pintarCajon() };
    const c = combo();
    if (st.d != null && (!c || !M.horasLibres(DIASL[st.d], c).length)) { st.d = null; st.h = null }
    if (st.d == null && c) { const x = M.proximoLibre(c); if (x) { st.d = DIASL.findIndex(d => +d === +x.d); const dd = DIASL[st.d]; st.mes = (dd.getFullYear() - primero.getFullYear()) * 12 + dd.getMonth() - primero.getMonth() } }
    pintarMes();
  }
  function pintarMes() {
    const c = combo(), m0 = mesBase(st.mes), dias = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate(), pad = (m0.getDay() + 6) % 7;
    $('#mT').textContent = `${MES[m0.getMonth()]} ${m0.getFullYear()}`;
    $('#mA').disabled = st.mes === 0; $('#mS').disabled = mesBase(st.mes + 1) > ultimo;
    /* arranca en la semana de hoy: no muestra semanas que ya pasaron */
    let n0 = 1;
    if (st.mes === 0) { const lunes = primero.getDate() - (primero.getDay() + 6) % 7; if (lunes > 1) n0 = lunes }
    const pad0 = n0 === 1 ? pad : 0;
    let h = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="md">${x}</span>`).join('') + '<i></i>'.repeat(pad0);
    for (let n = n0; n <= dias; n++) {
      const d = new Date(m0.getFullYear(), m0.getMonth(), n), i = DIASL.findIndex(x => +x === +d);
      const libre = i >= 0 && c && M.horasLibres(d, c).length;
      h += `<button type="button" role="radio" class="mc" ${i >= 0 ? `data-d="${i}"` : ''} aria-checked="${st.d === i && i >= 0}" ${libre ? '' : 'disabled'} aria-label="${n} de ${MES[m0.getMonth()]}">${n}${libre && libre <= 2 ? `<i class="pocos">${libre}</i>` : ''}</button>`;
    }
    $('#mG').innerHTML = h;
    pintarHoras();
  }
  function pintarHoras() {
    const c = combo();
    if (!c) { $('#cajH').innerHTML = '<p class="vacio">Elegí al menos una zona.</p>'; resumen(); return }
    if (st.d == null) { $('#cajH').innerHTML = '<p class="vacio">No hay lugar en estas fechas para ese tiempo. Probá con menos zonas.</p>'; resumen(); return }
    const d = DIASL[st.d], hs = M.horasLibres(d, c);
    if (st.h && !hs.includes(st.h)) st.h = null;
    $('#cajH').innerHTML = `<p class="sel-t">${esc(M.fechaTexto(d))}</p><div class="hz">${hs.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('')}</div>`;
    resumen();
  }
  function resumen() {
    const c = combo(), d = st.d != null ? DIASL[st.d] : null;
    const listo = c && d && st.h && $('#cn').value.trim().length > 1 && $('#ct').value.replace(/\D/g, '').length >= 8;
    $('#cajR').innerHTML = c ? `<span>${esc(c.nombre)}${d && st.h ? ` · ${esc(M.fechaTexto(d))}, ${esc(st.h)} h` : ''}</span><b>${esc(plata(c.precio))}</b>` : '';
    const b = $('#confirmar'); b.disabled = !listo; b.textContent = listo ? 'Confirmar por WhatsApp' : !c ? 'Elegí una zona' : !d || !st.h ? 'Elegí día y hora' : 'Completá tus datos';
  }
  function abrir() {
    M.recargar(); $('#cajC').hidden = false; $('#cajP').hidden = false; $('#cajTk').hidden = true;
    pintarCajon(); if (!caj.open) caj.showModal();
  }
  $('#cajon').addEventListener('click', e => {
    if (e.target === caj) return caj.close();
    const c = e.target.closest('.mc[data-d]'), h = e.target.closest('[data-h]');
    if (c && !c.disabled) { st.d = +c.dataset.d; st.h = null; $$('.mc').forEach(x => x.setAttribute('aria-checked', x === c)); pintarHoras(); verEn($('#cajH')) }
    if (h) { st.h = h.dataset.h; $$('#cajH [data-h]').forEach(x => x.setAttribute('aria-pressed', x === h)); resumen(); verEn($('.caj-datos')) }
  });
  $('#cajEx').addEventListener('change', () => { st.ex = [...$$('#cajEx input:checked')].map(i => +i.value); st.h = null; pintarCajon() });
  $('#mA').onclick = () => { st.mes = Math.max(0, st.mes - 1); pintarMes() };
  $('#mS').onclick = () => { st.mes++; pintarMes() };
  $('#cajX').onclick = () => caj.close();
  ['#cn', '#ct'].forEach(s => $(s).addEventListener('input', resumen));
  $('#confirmar').onclick = () => {
    const r = M.confirmar({ s: combo(), pi: -1, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value });
    if (!r) { st.h = null; pintarMes(); $('#cajH').insertAdjacentHTML('afterbegin', '<p class="vacio aviso-r">Ese horario se acaba de ocupar. Elegí otro.</p>'); return }
    $('#cajC').hidden = true; $('#cajP').hidden = true; $('#cajTk').hidden = false;
    Reserva.comprobante($('#cajTk'), r, M, { otro: () => { st.sel = []; st.solo = null; st.ex = []; st.d = null; st.h = null; pintarCarrito(); abrir() } });
    prox();
  };

  /* la barra del total se esconde cuando la ficha está a la vista (no se tapan) */
  if ($('#ficha') && 'IntersectionObserver' in window) new IntersectionObserver(es => { fichaVisible = es[0].isIntersecting; pintarCarrito() }, { threshold: .25 }).observe($('#ficha'));
  pintarCarrito();
  const prox = () => { const x = M.proximoLibre(); $('#prox').textContent = x ? 'Próxima sesión libre: ' + x.texto : '' };
  prox();
  window.__lumina = { M, st, abrir };
})();
