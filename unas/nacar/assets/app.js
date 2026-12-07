/* Plantilla "estetica-clinica" (Dermia) de Medida Web: arma la página con datos.js.
   La reserva está en assets/reserva.js y guarda en la agenda del panel. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Consulta o tratamiento', profesional: 'Profesional' }, alCambiar: () => pintarSemana() });
  const D = M.D, esc = M.esc, plata = M.plata, AG = window.Agenda;
  const N = D.negocio || {}, P = D.portada || {}, V = D.visitanos || {}, MD = D.medica || {}, VI = D.visita || {}, Q = D.preguntas || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Clínica';

  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;

  const tel = AG.waNum(D.whatsapp);
  const wa = t => `https://wa.me/${tel}${t ? '?text=' + encodeURIComponent(t) : ''}`;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const marca = '<svg class="marca" viewBox="0 0 24 24" aria-hidden="true">' + [0, 1, 2, 3].map(f => [0, 1, 2, 3].slice(0, 4 - f).map(c => `<circle cx="${3 + c * 6 + f * 3}" cy="${4 + f * 5.2}" r="1.7" fill="currentColor"/>`).join('')).join('') + '</svg>';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `${marca}<span>${esc(N.logoTexto || nombre)}</span>`;
  const SV = M.SV, DIASL = M.DIASL, CORTO = M.CORTO, MES = M.MES;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="nav-in">
  <a class="logo" href="#top">${logo}</a>
  <nav aria-label="Secciones"><a href="#tratamientos">${esc(D.tratamientosTitulo || 'Tratamientos')}</a>${MD.nombre ? `<a href="#medica">${esc(MD.titulo || 'Equipo')}</a>` : ''}<a href="#turnos">Turnos</a>${Q.lista ? `<a href="#preguntas">Preguntas</a>` : ''}<a href="#visitanos">${esc(V.titulo || 'Visitanos')}</a></nav>
  <a class="btn sm" href="#turnos">${esc(P.boton || 'Pedir turno')}</a>
</div></header>

<main id="top">
<section class="hero">
  <div class="hero-f">${foto(P.foto, P.fotoTexto, true)}</div>
  <div class="wrap hero-t">
    <p class="marca-g">${logo}</p>
    <h1>${esc(P.titulo || nombre)}</h1>
    ${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}
    <div class="acts"><a class="btn" href="#turnos">${esc(P.boton || 'Pedir turno')}</a><span class="prox" id="prox"></span></div>
  </div>
</section>

${(D.claves || []).length ? `<section class="claves"><div class="wrap"><ul>${D.claves.map(c => `<li><b>${esc(c[0])}</b><span>${esc(c[1] || '')}</span></li>`).join('')}</ul></div></section>` : ''}

<section class="sec" id="tratamientos"><div class="wrap">
  <h2>${esc(D.tratamientosTitulo || 'Tratamientos')}</h2>
  <div class="indice">
    <ol class="lista" role="tablist" aria-label="${esc(D.tratamientosTitulo || 'Tratamientos')}">${SV.map((s, i) => `<li><button type="button" role="tab" id="t${i}" aria-controls="ficha" aria-selected="${i === 0}" data-i="${i}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(s.nombre)}</span><span class="pr">${esc(plata(s.precio))}</span></button></li>`).join('')}</ol>
    <article class="ficha" id="ficha" role="tabpanel" aria-live="polite"></article>
  </div>
</div></section>

${MD.nombre ? `<section class="sec medica" id="medica"><div class="wrap med-g">
  <figure class="ph">${foto(MD.foto, 'Foto de ' + MD.nombre)}</figure>
  <div>
    <h2>${esc(MD.titulo || 'Quién te atiende')}</h2>
    <h3>${esc(MD.nombre)}</h3>
    ${MD.texto ? `<p>${esc(MD.texto)}</p>` : ''}
    ${MD.matricula ? `<p class="mat">${esc(MD.matricula)}</p>` : ''}
    ${MD.firma ? `<svg class="firma" viewBox="0 0 420 110" role="img" aria-label="Firma de ${esc(MD.nombre)}"><text x="6" y="78">${esc(MD.firma)}</text></svg>` : ''}
    <a class="btn" href="#turnos">${esc(P.boton || 'Pedir turno')}</a>
  </div>
</div></section>` : ''}

${VI.pasos && VI.pasos.length ? `<section class="sec pasos"><div class="wrap">
  <h2>${esc(VI.titulo || 'La primera vez')}</h2>
  <ol>${VI.pasos.map(p => `<li><h3>${esc(p[0])}</h3><p>${esc(p[1] || '')}</p></li>`).join('')}</ol>
</div></section>` : ''}

<section class="sec turnos" id="turnos"><div class="wrap">
  <div class="tu-top"><h2>Turnos disponibles</h2></div>
  <p class="tu-l">1 · Para qué venís</p>
  <div class="tu-svc" id="tSvc" role="group" aria-label="Consulta o tratamiento">${SV.map(s => `<button type="button" data-sv="${s.i}" aria-pressed="false"><b>${esc(s.nombre)}</b><small>${esc(s.duracion || '')} · ${esc(plata(s.precio))}</small></button>`).join('')}</div>
  <div class="xs" id="tEx"></div>
  <p class="tu-l" id="tDiasL">2 · Elegí el día <small>Deslizá para ver más fechas</small></p>
  <div class="tu-dias" id="tDias" role="group" aria-label="Día"></div>
  <p class="tu-l" id="tHorasL">3 · Elegí el horario</p>
  <div class="semana" id="sem"></div>
  <div class="tu-conf" id="tConf" hidden></div>
</div></section>

${Q.lista && Q.lista.length ? `<section class="sec" id="preguntas"><div class="wrap preg-g">
  <h2>${esc(Q.titulo || 'Preguntas frecuentes')}</h2>
  <div class="preg">${Q.lista.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1] || '')}</p></details>`).join('')}</div>
</div></section>` : ''}

<section class="sec oscura" id="visitanos"><div class="wrap vis-g">
  <div><h2>${esc(V.titulo || 'Visitanos')}</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
    <div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Abrir en Google Maps</a>` : ''}${tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp ${esc(D.whatsapp)}</a>` : ''}</div></div>
  <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
</div>
<div class="wrap pie">
  <a class="logo" href="#top">${logo}</a>
  ${ig ? `<a href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}
  <p>© ${new Date().getFullYear()} ${esc(nombre)}</p>
</div></section>
</main>`;

  /* índice de tratamientos */
  const ficha = $('#ficha'), tabs = $$('[data-i]'), casa = ficha.parentNode, mq = matchMedia('(max-width: 900px)');
  function ver(i) {
    const s = SV[i];
    tabs.forEach(t => t.setAttribute('aria-selected', +t.dataset.i === i));
    ficha.setAttribute('aria-labelledby', 't' + i);
    ficha.innerHTML = `<div class="ph">${foto(s.foto, s.nombre)}</div>
      <div class="ficha-t"><h3>${esc(s.nombre)}</h3>${s.detalle ? `<p>${esc(s.detalle)}</p>` : ''}
      <dl>${s.sesiones ? `<div><dt>Sesiones</dt><dd>${esc(s.sesiones)}</dd></div>` : ''}<div><dt>Duración</dt><dd>${esc(s.duracion || '')}</dd></div><div><dt>Precio</dt><dd>${esc(plata(s.precio))}</dd></div></dl>
      <button class="btn" type="button" data-elegir="${i}">Ver turnos para esto</button></div>`;
    if (mq.matches) tabs[i].closest('li').appendChild(ficha); else if (ficha.parentNode !== casa) casa.appendChild(ficha);
    ficha.classList.remove('entra'); void ficha.offsetWidth; ficha.classList.add('entra');
  }
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => ver(+t.dataset.i));
    t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = tabs[(k + d + tabs.length) % tabs.length]; n.focus(); ver(+n.dataset.i) } });
  });
  if (SV.length) ver(0);
  mq.addEventListener('change', () => { const a = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'); ver(a < 0 ? 0 : a) });

  /* la firma se dibuja cuando aparece */
  const firma = $('.firma');
  if (firma && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { firma.classList.add('dibujar'); io.disconnect() } }), { threshold: .6 });
    io.observe(firma);
  } else if (firma) firma.classList.add('dibujar');

  /* ---------- turnos disponibles: servicio, días deslizables con mes, horarios por franja ---------- */
  const st = { s: SV.length ? SV[0].i : null, d: null, h: null, ex: [] };
  const rapido = matchMedia('(prefers-reduced-motion: reduce)').matches, movil = () => matchMedia('(max-width: 900px)').matches;
  const bajar = (el, margen = 96) => { if (!el) return; if (movil()) setTimeout(() => scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - margen), behavior: rapido ? 'auto' : 'smooth' }), 170); else setTimeout(() => { const r = el.getBoundingClientRect(); if (r.top > innerHeight * .6) scrollTo({ top: scrollY + r.top - 120, behavior: rapido ? 'auto' : 'smooth' }) }, 120) };
  const DIAS = DIASL.map((d, i) => ({ d, i })).filter(x => !(x.d.getDay() === 0 && !M.abre(x.d)));
  /* adicionales: según el servicio; svc() trae el tiempo total para medir el lugar */
  const EXS = M.EX || [];
  const base = () => SV.find(s => s.i === st.s);
  const exSel = () => st.ex.map(i => EXS[i]).filter(Boolean);
  const svc = () => { const b = base(); if (!b) return b; const L = exSel(); return L.length ? { ...b, min: b.min + L.reduce((a, x) => a + Agenda.durMin(x.duracion || 0), 0) } : b };
  const exHTML = XL => XL.length ? `<p class="xs-t">Sumale algo <small>(opcional)</small></p><div class="xs-g">${XL.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(plata(x.precio))}${Agenda.durMin(x.duracion || 0) ? ' · ' + esc(x.duracion) : ''}</em></label>`).join('')}</div>` : '';
  function pintarSemana() {
    const s = svc(); if (!s) return;
    $$('#tSvc [data-sv]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.sv === st.s));
    { const XL = Agenda.exDe(EXS, base().nombre), antes = st.ex.join(); st.ex = st.ex.filter(i => XL.some(o => o.i === i)); if ($('#tEx').dataset.k !== st.s + '|' + st.ex.join() || antes !== st.ex.join()) { $('#tEx').dataset.k = st.s + '|' + st.ex.join(); $('#tEx').innerHTML = exHTML(XL) } }
    if (st.d != null && !M.horasLibres(DIASL[st.d], s).length) { st.d = null; st.h = null }
    if (st.d == null) irPrimera();
    const tira = $('#tDias'), antes = tira.scrollLeft; let mes = -1, h = '';
    DIAS.forEach(({ d, i }) => {
      const n = M.horasLibres(d, s).length;
      if (d.getMonth() !== mes) { mes = d.getMonth(); h += `<span class="tu-mes"><b>${MES[mes]}</b>${d.getFullYear() !== DIASL[0].getFullYear() ? ` ${d.getFullYear()}` : ''}</span>` }
      h += `<button type="button" class="tu-dia${n ? '' : ' sin'}" data-dia="${i}" data-f="${M.iso(d)}" aria-pressed="${st.d === i}" ${n ? '' : 'disabled'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b><small${n && n <= 2 ? ' class="pocos"' : ''}>${!n ? 'completo' : n <= 2 ? (n === 1 ? '¡Queda 1!' : 'Quedan 2') : n + ' turnos'}</small></button>`;
    });
    tira.innerHTML = h; tira.scrollLeft = antes;
    const sel = tira.querySelector('[aria-pressed="true"]');
    if (sel && !tira.dataset.listo) { tira.dataset.listo = '1'; tira.scrollLeft = Math.max(0, sel.offsetLeft - tira.clientWidth / 2 + sel.offsetWidth / 2) }
    const d = st.d != null ? DIASL[st.d] : null, hs = d ? M.horasLibres(d, s) : [];
    const man = hs.filter(x => +x.slice(0, 2) < 13), tar = hs.filter(x => +x.slice(0, 2) >= 13);
    const grupo = (t, L) => L.length ? `<div class="fr"><p class="fr-t">${t}</p><div class="fr-g">${L.map(x => `<button type="button" class="slot" data-d="${st.d}" data-h="${x}" aria-pressed="${st.h === x}">${x}</button>`).join('')}</div></div>` : '';
    $('#sem').innerHTML = d ? `<p class="tu-fecha">${esc(M.fechaTexto(d))}</p>` + (hs.length ? grupo('Mañana', man) + grupo('Tarde', tar) : '<p class="sin-t">Ese día no quedan turnos. Probá con otro.</p>') : '<p class="sin-t">Elegí un día para ver los horarios.</p>';
  }
  function pedir(i, h) {
    st.d = i; st.h = h; pintarSemana();
    const s = svc(), b = base(), d = DIASL[i], c = $('#tConf'); c.hidden = false;
    const tot = typeof b.precio === 'number' ? b.precio + exSel().reduce((a, x) => a + (+x.precio || 0), 0) : b.precio, nomb = [b.nombre].concat(exSel().map(x => x.nombre)).join(' + ');
    c.innerHTML = `<div class="tc-r"><p class="tc-l">Tu turno</p><p class="tc-q"><b>${esc(M.fechaTexto(d))}, ${esc(h)} h</b><span>${esc(nomb)} · ${esc(M.durTexto(s.min))} · ${esc(plata(tot))}</span></p><button class="lnk" type="button" id="tCam">Cambiar</button></div>
      <div class="tc-f"><div class="campo"><label for="cn">Nombre y apellido</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div>
      <button class="btn" type="button" id="confirmar" disabled>Completá tus datos</button></div>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}`;
    const listo = () => { const ok = $('#cn').value.trim().length > 1 && $('#ct').value.replace(/\D/g, '').length >= 8; $('#confirmar').disabled = !ok; $('#confirmar').textContent = ok ? 'Confirmar por WhatsApp' : 'Completá tus datos' };
    ['#cn', '#ct'].forEach(x => $(x).addEventListener('input', listo));
    $('#cn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#ct').focus() } });
    $('#tCam').onclick = () => { st.h = null; c.hidden = true; pintarSemana() };
    $('#confirmar').onclick = () => {
      const r = M.confirmar({ s: b, extras: st.ex, pi: -1, d, h, nombre: $('#cn').value, whatsapp: $('#ct').value });
      if (!r) { c.hidden = true; st.h = null; pintarSemana(); return }
      Reserva.comprobante(c, r, M, { otro: () => { st.d = null; st.h = null; c.hidden = true; pintarSemana(); $('#turnos').scrollIntoView() } });
      pintarSemana(); prox();
    };
    if (movil()) bajar(c, 110); else c.scrollIntoView({ behavior: rapido ? 'auto' : 'smooth', block: 'nearest' });
    $('#cn').focus({ preventScroll: true });
  }
  $('#turnos').addEventListener('click', e => {
    const sl = e.target.closest('.slot'), di = e.target.closest('[data-dia]'), sv = e.target.closest('[data-sv]');
    if (sl) pedir(+sl.dataset.d, sl.dataset.h);
    if (di && !di.disabled) { st.d = +di.dataset.dia; st.h = null; $('#tConf').hidden = true; pintarSemana(); bajar($('#tHorasL')) }
    if (sv) { if (st.s !== +sv.dataset.sv) st.ex = []; st.s = +sv.dataset.sv; st.d = null; st.h = null; $('#tConf').hidden = true; pintarSemana(); bajar($('#tDiasL')) }
  });
  $('#tEx').addEventListener('change', () => { st.ex = [...$$('#tEx input:checked')].map(i => +i.value); st.h = null; $('#tConf').hidden = true; pintarSemana() });
  const irPrimera = () => { const x = M.proximoLibre(svc()); if (x) st.d = DIASL.findIndex(d => +d === +x.d) };
  document.addEventListener('click', e => { const b = e.target.closest('[data-elegir]'); if (!b) return; st.s = +b.dataset.elegir; st.d = null; st.h = null; $('#tConf').hidden = true; pintarSemana(); $('#turnos').scrollIntoView({ behavior: 'smooth' }) });
  irPrimera(); pintarSemana();

  const prox = () => { const x = M.proximoLibre(); $('#prox').textContent = x ? 'Próximo turno: ' + x.texto : '' };
  prox();
  window.__clinica = { M, st, ver };
})();
