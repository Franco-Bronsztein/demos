/* Plantilla "barberia-clasica" de Medida Web: arma la página con datos.js.
   Reserva con rueda de horarios (como la de un reloj despertador del celular) y tarjeta de cliente con sellos
   que se completa con cada turno reservado desde la página. Calcula y guarda con assets/reserva.js. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Servicio', profesional: 'Profesional' }, alCambiar: () => pintar() });
  const { D, esc, plata, SV, PR, EX, DIASL, CORTO } = M;
  const N = D.negocio || {}, P = D.portada || {}, TJ = D.tarjeta;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Barbería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa, rapido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const precio = s => typeof s.precio === 'number' ? plata(s.precio) : esc(s.precio || '');
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<span class="lg-b">Estudio de uñas</span><span class="lg-n">${esc(N.logoTexto || nombre)}</span>`;
  const cual = D.cualquieraTexto === null ? null : D.cualquieraTexto || ['El primero libre', ''];
  const quien = s => PR.filter(p => !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).toLowerCase() === s.nombre.toLowerCase()));
  const grupos = [...new Set(SV.map(s => s.categoria || 'Servicios'))];
  const gal = (D.galeria || []).map(g => typeof g === 'string' ? { foto: g } : g);
  const prox = M.proximoLibre(SV[0], -1);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#precios">Precios</a>${TJ ? '<a href="#tarjeta">Tarjeta</a>' : ''}<a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#reservar">${esc(P.boton || 'Reservar')}</a></div></header>
<main id="top">
<section class="hero"><div class="wrap">
  <div class="hero-t">${P.sobre ? `<p class="sobre">${esc(P.sobre)}</p>` : ''}<h1 data-revela>${esc(P.titulo || nombre)}</h1><div class="filete" aria-hidden="true"><span></span><i>✦</i><span></span></div>${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}
    <div class="acts"><a class="btn" href="#reservar">${esc(P.boton || 'Reservar turno')}</a>${prox ? `<p class="prox">Próximo libre: <b>${esc(prox.texto)}</b></p>` : ''}</div></div>
  <div class="hero-f ph" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, true)}</div>
</div></section>

<section class="sec" id="precios"><div class="wrap">
  <div class="tit"><h2 data-revela>Precios</h2><div class="filete" aria-hidden="true"><span></span><i>✦</i><span></span></div></div>
  <div class="pizarra">${grupos.map(g => `<div class="pz-g"><h3>${esc(g)}</h3><ul>${SV.filter(s => (s.categoria || 'Servicios') === g).map(s => `<li><button type="button" data-svc="${s.i}"><span class="pz-n">${esc(s.nombre)}</span><span class="pz-l" aria-hidden="true"></span><span class="pz-p">${precio(s)}</span></button>${s.detalle ? `<p>${esc(s.detalle)} · ${esc(s.duracion || '')}</p>` : ''}</li>`).join('')}</ul></div>`).join('')}
  ${EX.length ? `<p class="extras">Agregale: ${EX.map(x => `${esc(x.nombre)} (+ ${esc(plata(x.precio))})`).join(' · ')}</p>` : ''}</div>
</div></section>

<section class="sec reservar" id="reservar"><div class="wrap">
  <div class="tit"><h2 data-revela>Reservá tu turno</h2><div class="filete" aria-hidden="true"><span></span><i>✦</i><span></span></div></div>
  <div class="rs-g">
    <div class="rs-izq">
      <fieldset><legend>Servicio</legend><div class="chips" id="rSvc">${SV.map(s => `<button type="button" data-s="${s.i}" aria-pressed="false">${esc(s.nombre)}<small>${esc(s.duracion || '')}</small></button>`).join('')}</div></fieldset>
      <fieldset id="rProF"><legend>Profesional</legend><div class="chips" id="rPro"></div></fieldset>
      <fieldset><legend>Día</legend><div class="dias desvanece" id="rDias"></div></fieldset>
    </div>
    <div class="rs-rueda"><p class="rr-t" id="rrT">Hora</p><div class="rueda" id="rueda" tabindex="0" aria-label="Horarios libres: deslizá o usá las flechas"></div><p class="rr-v" id="rrV" aria-live="polite"></p></div>
    <div class="rs-der" id="rDer">
      ${EX.length ? '<div class="ex" id="rEx"></div>' : ''}
      <div class="campo"><label for="cn">Nombre</label><input id="cn" autocomplete="name"></div>
      <div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div>
      <p class="total" id="rTot"></p>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}
      <button class="btn" type="button" id="confirmar" disabled>Elegí un servicio</button>
    </div>
  </div>
</div></section>

${TJ ? `<section class="sec tarjeta-s" id="tarjeta"><div class="wrap tj-g">
  <div><h2 data-revela>Tarjeta de cliente</h2><p class="lead">${esc(TJ.texto || '')}</p><p class="mut" id="tjEstado">Poné tu WhatsApp para ver tus sellos.</p>
    <div class="campo tj-c"><label for="tjTel">Tu WhatsApp</label><input id="tjTel" type="tel" inputmode="tel" placeholder="11 2345 6789"></div></div>
  <div class="carton" id="carton"><div class="ct-cab"><span class="lg-b">Estudio de uñas</span><b>${esc(N.logoTexto || nombre)}</b><small>Tarjeta de cliente</small></div>
    <ol class="sellos">${Array.from({ length: (+TJ.sellos || 6) }, (_, i) => `<li><span>${i + 1}</span></li>`).join('')}<li class="premio"><span>${esc(TJ.premio || 'Regalo')}</span></li></ol></div>
</div></section>` : ''}

${gal.length ? `<section class="sec" id="local"><div class="wrap"><div class="tit"><h2 data-revela>${esc(D.galeriaTitulo || 'El local')}</h2><div class="filete" aria-hidden="true"><span></span><i>✦</i><span></span></div></div>
  <div class="galeria">${gal.slice(0, 4).map(g => `<figure><div class="ph">${foto(g.foto, g.texto)}</div>${g.texto ? `<figcaption>${esc(g.texto)}</figcaption>` : ''}</figure>`).join('')}</div></div></section>` : ''}

<section class="sec visitanos" id="visitanos"><div class="wrap vs-g">
  <div><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}<div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
</div></section>
</main>
<footer class="pie"><div class="wrap"><a class="logo" href="#top">${logo}</a><p>© ${new Date().getFullYear()} ${esc(nombre)}</p></div></footer>`;

  /* ---------- reserva ---------- */
  const st = { s: null, p: -1, d: 0, h: null, ex: [] };
  const rueda = $('#rueda');
  function pintar() {
    $$('#rSvc [data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === st.s));
    const s = st.s != null ? SV[st.s] : null;
    const qs = s ? quien(s) : PR;
    if (st.p >= 0 && !qs.includes(PR[st.p])) st.p = -1;
    $('#rPro').innerHTML = (cual && qs.length > 1 ? `<button type="button" data-p="-1" aria-pressed="${st.p < 0}">${esc(cual[0])}<small>${esc(cual[1] || '')}</small></button>` : '') + qs.map(p => `<button type="button" data-p="${p.i}" aria-pressed="${st.p === p.i || (qs.length === 1 && !cual)}">${esc(p.nombre)}<small>${esc(p.especialidad || '')}</small></button>`).join('');
    if (EX.length) { const XL = s ? Agenda.exDe(EX, s.nombre) : []; st.ex = st.ex.filter(i => XL.some(o => o.i === i)); $('#rEx').innerHTML = XL.length ? '<p class="ex-t">Sumale algo</p>' + XL.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(plata(x.precio))}</em></label>`).join('') : '' }
    const sv = s || { min: 40 };
    if (s && !(M.abre(DIASL[st.d]) && M.horasLibres(DIASL[st.d], sv, st.p).length)) { const pr = M.proximoLibre(sv, st.p); if (pr) st.d = DIASL.findIndex(x => +x === +pr.d) }
    $('#rDias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, sv, st.p).length; return `<button type="button" data-d="${i}" data-f="${M.iso(d)}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b>${hay && hay <= 2 ? `<i class="pocos">Queda${hay === 1 ? '' : 'n'} ${hay}</i>` : ''}</button>` }).join('');
    pintarRueda(sv);
    revisar();
  }
  /* rueda: lista con scroll-snap; la hora que queda en el centro es la elegida */
  function pintarRueda(sv) {
    const hs = M.horasLibres(DIASL[st.d], sv, st.p);
    if (!hs.includes(st.h)) st.h = hs[0] || null;
    rueda.innerHTML = hs.length ? `<div class="rr-pad"></div>${hs.map(h => `<button type="button" data-h="${h}" tabindex="-1">${h}</button>`).join('')}<div class="rr-pad"></div>` : `<p class="rr-vacio">Sin horarios libres</p>`;
    $('#rrT').textContent = M.fechaTexto(DIASL[st.d]);
    marcar(); centrar(false);
  }
  const items = () => $$('#rueda [data-h]');
  function marcar() { items().forEach(b => b.setAttribute('aria-current', b.dataset.h === st.h ? 'true' : 'false')); $('#rrV').textContent = st.h ? `${st.h} h` : '' }
  function centrar(suave) { const b = items().find(x => x.dataset.h === st.h); if (b) rueda.scrollTo({ top: b.offsetTop - rueda.clientHeight / 2 + b.offsetHeight / 2, behavior: suave && !rapido ? 'smooth' : 'auto' }) }
  let tRueda, ignorar = false;
  rueda.addEventListener('scroll', () => {
    if (ignorar) return;
    clearTimeout(tRueda); tRueda = setTimeout(() => {
      const c = rueda.scrollTop + rueda.clientHeight / 2; let mejor = null, dm = 1e9;
      items().forEach(b => { const m = Math.abs(b.offsetTop + b.offsetHeight / 2 - c); if (m < dm) { dm = m; mejor = b } });
      if (mejor && mejor.dataset.h !== st.h) { st.h = mejor.dataset.h; marcar(); revisar() }
    }, 90);
  }, { passive: true });
  rueda.addEventListener('keydown', e => {
    const l = items().map(b => b.dataset.h), i = l.indexOf(st.h);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = l[Math.max(0, Math.min(l.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]; if (n) elegirHora(n) }
  });
  function elegirHora(h) { st.h = h; marcar(); ignorar = true; centrar(true); setTimeout(() => ignorar = false, 450); revisar() }
  function revisar() {
    const s = st.s != null ? SV[st.s] : null, b = $('#confirmar');
    const total = s && typeof s.precio === 'number' ? s.precio + st.ex.reduce((a, i) => a + (+EX[i].precio || 0), 0) : null;
    $('#rTot').innerHTML = s ? `<span>${esc(s.nombre)}${st.h ? ` · ${esc(st.h)} h` : ''}</span><b>${total != null ? esc(plata(total)) : precio(s)}</b>` : '';
    const falta = !s ? 'Elegí un servicio' : !st.h ? 'Elegí un horario' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : '';
    b.disabled = !!falta; b.textContent = falta || 'Confirmar por WhatsApp';
  }
  /* en celular, cada elección baja sola al paso siguiente */
  const ancho = n => matchMedia('(max-width: ' + n + 'px)').matches;
  const paso = id => { const e = $(id); return e && (e.closest('fieldset') || e) };
  function bajar(el, hasta = 640) {
    if (!el || !ancho(hasta)) return;
    setTimeout(() => { const y = el.getBoundingClientRect().top + scrollY - 84; scrollTo({ top: Math.max(0, y), behavior: rapido ? 'auto' : 'smooth' }) }, 160);
  }
  const sec = $('#reservar');
  sec.addEventListener('click', e => {
    const s = e.target.closest('[data-s]'), p = e.target.closest('[data-p]'), d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]');
    if (s) { st.s = +s.dataset.s; pintar(); bajar(paso('#rPro')) }
    if (p) { st.p = +p.dataset.p; pintar(); bajar(paso('#rDias')) }
    if (d) { st.d = +d.dataset.d; st.h = null; pintar(); bajar($('.rs-rueda')) }
    if (h) { elegirHora(h.dataset.h); bajar($('#rDer'), 1000) }
    if (e.target.closest('#confirmar')) {
      const tel = $('#ct').value;
      const r = M.confirmar({ s: SV[st.s], pi: st.p, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: tel, extras: st.ex });
      if (!r) { st.h = null; pintar(); return }
      if ($('#tjTel')) { $('#tjTel').value = tel; sellar(tel, true) }
      Reserva.comprobante($('#rDer'), r, M, { otro: () => location.reload() });
    }
  });
  sec.addEventListener('change', e => { if (e.target.closest('.ex')) { st.ex = $$('.ex input:checked').map(x => +x.value); revisar() } });
  sec.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'cn') { e.preventDefault(); $('#ct').focus() } });
  sec.addEventListener('input', e => { if (e.target.id === 'cn' || e.target.id === 'ct') revisar() });
  document.addEventListener('click', e => { const t = e.target.closest('[data-svc]'); if (t) { st.s = +t.dataset.svc; pintar(); if (ancho(640)) bajar(paso('#rPro')); else $('#reservar').scrollIntoView({ block: 'start' }) } });

  /* ---------- tarjeta de sellos: cuenta los turnos web de ese WhatsApp ---------- */
  function sellar(tel, nuevo) {
    if (!TJ) return;
    const n = Agenda.normTel ? Agenda.normTel(tel) : tel.replace(/\D/g, ''), tot = +TJ.sellos || 6;
    const c = n.length >= 8 ? Agenda.Store.cargar().turnos.filter(t => t.origen === 'web' && t.estado !== 'cancelado' && (Agenda.normTel ? Agenda.normTel((t.cliente || {}).whatsapp || '') : '') === n).length : 0;
    const k = c % (tot + 1), lleno = c > 0 && k === 0;
    $$('.sellos li:not(.premio)').forEach((li, i) => { const ya = lleno || i < k; li.classList.toggle('ok', ya); li.classList.toggle('nuevo', nuevo && ya && i === (lleno ? tot - 1 : k - 1)) });
    $('.sellos .premio').classList.toggle('ok', lleno);
    $('#tjEstado').textContent = n.length < 8 ? 'Poné tu WhatsApp para ver tus sellos.' : lleno ? `¡Completaste la tarjeta! ${TJ.premio || ''}.` : k ? `Tenés ${k} de ${tot} sellos. Te ${tot - k === 1 ? 'falta 1' : 'faltan ' + (tot - k)} para el premio.` : 'Todavía no tenés sellos: reservá tu primer turno desde acá.';
  }
  if ($('#tjTel')) $('#tjTel').addEventListener('input', e => sellar(e.target.value, false));

  pintar();
  window.__clasica = { M, st, sellar };
})();
