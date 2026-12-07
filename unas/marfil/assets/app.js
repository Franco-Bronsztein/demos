/* Plantilla "estetica" (Aura) de Medida Web: arma la página con datos.js.
   La reserva va dentro de la página (sección "Reservá"): calendario de dos semanas y horarios de mañana y tarde.
   Calcula y guarda con assets/reserva.js (la agenda del panel). No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Tratamiento', profesional: 'Profesional' }, alCambiar: () => pintarCal() });
  const { D, esc, plata, SV, PR, DIASL, CORTO, MES } = M;
  const N = D.negocio || {}, P = D.portada || {}, V = D.visitanos || {}, VI = D.visita || {}, RG = D.regalo || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Centro de estética';

  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || `${nombre} · ${N.rubro || 'Estética'}`;

  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const flor = `<svg class="flor" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4">${[0, 45, 90, 135].map(r => `<ellipse cx="20" cy="20" rx="6" ry="15" transform="rotate(${r} 20 20)"/>`).join('')}</g></svg>`;
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `${flor}<span>${esc(N.logoTexto || nombre)}</span>`;
  const cats = [...new Set(SV.map(s => s.categoria || 'Tratamientos'))];
  const lineas = (P.lineas && P.lineas.length ? P.lineas : cats).slice(0, 4);
  const montos = (RG.montos || []).filter(n => +n > 0);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap">
  <nav aria-label="Secciones"><a href="#tratamientos">${esc(D.tratamientosTitulo || 'Tratamientos')}</a>${montos.length ? `<a href="#regalo">Gift card</a>` : ''}<a href="#visitanos">${esc(V.titulo || 'Visitanos')}</a></nav>
  <a class="logo" href="#top" aria-label="${esc(nombre)}">${logo}</a>
  <div class="nav-d"><a class="btn sm" href="#reservar">${esc(P.boton || 'Reservar turno')}</a></div>
</div></header>

<main id="top">
<section class="hero"><div class="wrap hero-g">
  ${P.insignia ? `<p class="insignia"><span>${esc(P.insignia)}</span></p>` : ''}
  <h1 class="lineas">${lineas.map((l, i) => `<a href="#tratamientos" data-cat="${esc(cats.includes(l) ? l : '')}" style="--i:${i}">${esc(l)}</a>`).join('')}</h1>
  <figure class="mancha">${P.video ? `<video src="${esc(P.video)}" autoplay muted loop playsinline aria-hidden="true"></video>` : foto(P.foto, P.fotoTexto, true)}</figure>
  <div class="hero-pie">${P.texto ? `<p>${esc(P.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#reservar">${esc(P.boton || 'Reservar turno')}</a><span class="prox" id="prox"></span></div></div>
</div></section>

<section class="sec" id="tratamientos"><div class="wrap">
  <h2>${esc(D.tratamientosTitulo || 'Tratamientos')}</h2>
  ${cats.length > 1 ? `<div class="pestanas" role="tablist" aria-label="Categorías">${cats.map((c, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="pan${i}" aria-selected="${i === 0}" data-tab="${i}"><span class="pn">${String(i + 1).padStart(2, '0')}</span><span class="pt">${esc(c)}</span><span class="pc">${SV.filter(s => (s.categoria || 'Tratamientos') === c).length}</span></button>`).join('')}</div>` : ''}
  ${cats.map((c, ci) => {
    const lista = SV.filter(s => (s.categoria || 'Tratamientos') === c);
    const conFoto = lista.find(s => s.foto);
    return `<div class="panel" role="tabpanel" id="pan${ci}" aria-labelledby="tab${ci}" ${ci ? 'hidden' : ''}>
      ${conFoto ? `<figure class="panel-f">${foto(conFoto.foto, conFoto.nombre)}</figure>` : '<div></div>'}
      <div><p class="panel-t">${esc(c)}</p><ul class="trat">${lista.map(s => `<li>
        <div><h3>${esc(s.nombre)}</h3><p>${esc([s.detalle, s.duracion].filter(Boolean).join(' '))}</p></div>
        <span class="pr">${esc(plata(s.precio))}</span>
        <button class="lnk" type="button" data-elegir="${s.i}">Reservar</button>
      </li>`).join('')}</ul></div>
    </div>`;
  }).join('')}
</div></section>

${VI.pasos && VI.pasos.length ? `<section class="sec visita"><div class="wrap">
  <h2>${esc(VI.titulo || 'La primera vez')}</h2>
  <ol>${VI.pasos.map(p => `<li><h3>${esc(p[0])}</h3><p>${esc(p[1] || '')}</p></li>`).join('')}</ol>
</div></section>` : ''}

<section class="sec reservar" id="reservar"><div class="wrap">
  <h2>Reservá</h2>
  <div class="rv">
    <div class="rv-izq">
      <p class="rv-l" id="rTratL">Elegí tu servicio</p>
      <div class="rv-cards" id="rCards" role="group" aria-labelledby="rTratL">${cats.map(c => (cats.length > 1 ? `<p class="rc-cat">${esc(c)}</p>` : '') + SV.filter(s => (s.categoria || 'Tratamientos') === c).map(s => `<button type="button" class="rc" data-t="${s.i}" aria-pressed="false">${s.foto ? `<span class="rc-f">${foto(s.foto, '')}</span>` : ''}<span class="rc-n">${esc(s.nombre)}</span><span class="rc-m">${esc(s.duracion || M.durTexto(s.min))}</span><span class="rc-p">${esc(plata(s.precio))}</span></button>`).join('')).join('')}</div>
      <div class="xs" id="rEx"></div>
      <div class="rv-ficha" id="rFicha"></div>
      ${PR.length > 1 ? `<p class="rv-l" id="rProL">Con quién</p><div class="rv-pro" id="rPro"></div>` : ''}
    </div>
    <div class="rv-der" id="rDer">
      <div class="cal-top"><p class="cal-mes" id="calMes"></p><div><button class="cal-b" type="button" id="calA" aria-label="Semanas anteriores">‹</button><button class="cal-b" type="button" id="calS" aria-label="Semanas siguientes">›</button></div></div>
      <div class="cal" id="cal" role="radiogroup" aria-label="Día"></div>
      <p class="pocos-ley"><i>2</i>Turnos que quedan ese día</p>
      <div class="horas-g" id="horas"></div>
      <div class="rv-datos"><div class="campo"><label for="cn">Tu nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">Tu WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
      <p class="rv-res" id="rRes"></p>
      ${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}
      <button class="btn" type="button" id="confirmar" disabled>Elegí un tratamiento</button>
    </div>
  </div>
</div></section>

${montos.length ? `<section class="sec regalo" id="regalo"><div class="wrap reg-g">
  <div class="tarjeta" id="tarjeta" aria-hidden="true"><div class="brillo"></div><span class="t-logo">${flor}${esc(N.logoTexto || nombre)}</span><span class="t-n">Gift card</span><b class="t-m" id="tMonto">${esc(plata(+montos[0]))}</b></div>
  <div>
    <h2>${esc(RG.titulo || 'Regalá una sesión')}</h2>
    ${RG.texto ? `<p>${esc(RG.texto)}</p>` : ''}
    <div class="montos" role="radiogroup" aria-label="Monto">${montos.map((m, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-monto="${+m}">${esc(plata(+m))}</button>`).join('')}</div>
    <a class="btn" id="regBtn" target="_blank" rel="noopener" href="#">Pedir la gift card</a>
  </div>
</div></section>` : ''}

<section class="sec oscura" id="visitanos"><div class="wrap visita-g">
  <div>
    <h2>${esc(V.titulo || 'Visitanos')}</h2>
    ${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
    <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">Escribinos por WhatsApp</a>` : ''}</div>
  </div>
  ${V.foto ? `<figure class="arco">${foto(V.foto, V.fotoTexto)}</figure>` : ''}
</div></section>
</main>

<footer class="pie"><div class="wrap">
  <a class="logo" href="#top" aria-label="${esc(nombre)}">${logo}</a>
  <nav aria-label="Redes">${ig ? `<a href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}${M.tel ? `<a href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</nav>
  <p>© ${new Date().getFullYear()} ${esc(nombre)}</p>
</div></footer>`;

  /* pestañas */
  const tabs = $$('[data-tab]');
  const elegirTab = n => { tabs.forEach((t, i) => t.setAttribute('aria-selected', i === n)); $$('.panel').forEach((p, i) => { p.hidden = i !== n }) };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => elegirTab(i));
    t.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { const n = (i + k + tabs.length) % tabs.length; elegirTab(n); tabs[n].focus() } });
  });
  $$('.lineas a').forEach(a => a.addEventListener('click', () => { const n = cats.indexOf(a.dataset.cat); if (n >= 0) elegirTab(n) }));

  /* ---------- reserva en la página ---------- */
  const st = { s: null, p: -1, d: null, h: null, desde: 0, ex: [] };
  const POR = 14;
  /* adicionales: se ofrecen según el tratamiento; svc() ya trae el tiempo total para medir el lugar */
  const EXS = M.EX || [];
  const base = () => st.s != null ? SV.find(s => s.i === st.s) : null;
  const exSel = () => st.ex.map(i => EXS[i]).filter(Boolean);
  const svc = () => { const b = base(); if (!b) return null; const L = exSel(); return L.length ? { ...b, min: b.min + L.reduce((a, x) => a + Agenda.durMin(x.duracion || 0), 0) } : b };
  const exHTML = XL => XL.length ? `<p class="xs-t">Sumale algo <small>(opcional)</small></p><div class="xs-g">${XL.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(plata(x.precio))}${Agenda.durMin(x.duracion || 0) ? ' · ' + esc(x.duracion) : ''}</em></label>`).join('')}</div>` : '';
  function pintarFicha() {
    const s = svc();
    $$('#rCards [data-t]').forEach(b => b.setAttribute('aria-pressed', s != null && +b.dataset.t === s.i));
    $('#rFicha').innerHTML = '';
    { const b = base(), XL = b ? Agenda.exDe(EXS, b.nombre) : []; st.ex = st.ex.filter(i => XL.some(o => o.i === i)); $('#rEx').innerHTML = exHTML(XL) }
    if (0) $('#rFicha').innerHTML = s ? `${s.foto ? `<div class="rf-f">${foto(s.foto, '')}</div>` : ''}<div><b>${esc(s.nombre)}</b><p>${esc(s.detalle || '')}</p><p class="rf-m"><span>${esc(s.duracion || M.durTexto(s.min))}</span><span>${esc(plata(s.precio))}</span></p></div>` : '<p class="vacio">Elegí qué te querés hacer y te mostramos los días con lugar.</p>';
    if ($('#rPro')) {
      if (st.p >= 0 && !M.hace(PR[st.p], s)) st.p = -1;
      $('#rPro').innerHTML = [`<button type="button" data-p="-1" aria-pressed="${st.p === -1}">Cualquiera</button>`].concat(PR.filter(p => M.hace(p, s)).map(p => `<button type="button" data-p="${p.i}" aria-pressed="${st.p === p.i}">${p.foto ? `<img src="${esc(p.foto)}" alt="" onerror="this.remove()">` : ''}${esc(p.nombre)}</button>`)).join('');
    }
  }
  function pintarCal() {
    const s = svc(), vis = DIASL.slice(st.desde, st.desde + POR);
    const m1 = vis[0], m2 = vis[vis.length - 1];
    $('#calMes').textContent = m1.getMonth() === m2.getMonth() ? `${MES[m1.getMonth()]} ${m1.getFullYear()}` : `${MES[m1.getMonth()]} – ${MES[m2.getMonth()]}`;
    $('#calA').disabled = st.desde === 0; $('#calS').disabled = st.desde + POR >= DIASL.length;
    const pad = (vis[0].getDay() + 6) % 7;
    $('#cal').innerHTML = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map(d => `<span class="cal-d">${d}</span>`).join('') + '<i></i>'.repeat(pad) + vis.map((d, k) => {
      const i = st.desde + k, n = s ? M.horasLibres(d, s, st.p).length : (M.abre(d) ? 1 : 0);
      return `<button type="button" role="radio" class="cal-c" data-d="${i}" aria-checked="${st.d === i}" ${n ? '' : 'disabled'} aria-label="${CORTO[d.getDay()]} ${d.getDate()}${s && n ? ', ' + n + ' horarios' : ''}"><b>${d.getDate()}</b>${s && n ? '<i class="pt"></i>' : ''}${s && n && n <= 2 ? `<i class="pocos">${n}</i>` : ''}</button>`;
    }).join('');
    pintarHoras();
  }
  function pintarHoras() {
    const s = svc();
    if (!s || st.d == null) { $('#horas').innerHTML = `<p class="vacio">${!s ? 'Primero elegí el tratamiento.' : 'Elegí un día para ver los horarios.'}</p>`; resumen(); return }
    const d = DIASL[st.d], hs = M.horasLibres(d, s, st.p);
    if (st.h && !hs.includes(st.h)) st.h = null;
    const man = hs.filter(h => +h.slice(0, 2) < 13), tar = hs.filter(h => +h.slice(0, 2) >= 13);
    const grupo = (t, L) => L.length ? `<div><p class="hg-t">${t}</p><div class="hg">${L.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('')}</div></div>` : '';
    $('#horas').innerHTML = hs.length ? grupo('Mañana', man) + grupo('Tarde', tar) : '<p class="vacio">Ese día ya no tiene lugar. Probá con otro.</p>';
    resumen();
  }
  function resumen() {
    const s = svc(), d = st.d != null ? DIASL[st.d] : null;
    const listo = s && d && st.h && $('#cn').value.trim().length > 1 && $('#ct').value.replace(/\D/g, '').length >= 8;
    const tot = s && typeof s.precio === 'number' ? s.precio + exSel().reduce((a, x) => a + (+x.precio || 0), 0) : null;
    $('#rRes').innerHTML = s && d && st.h ? `<b>${esc([s.nombre].concat(exSel().map(x => x.nombre)).join(' + '))}</b>${tot != null ? ' · ' + esc(plata(tot)) : ''}${st.p >= 0 ? ' con ' + esc(PR[st.p].nombre) : ''} · ${esc(M.fechaTexto(d))} a las ${esc(st.h)} h` : '';
    const b = $('#confirmar'); b.disabled = !listo;
    b.textContent = listo ? 'Confirmar por WhatsApp' : !s ? 'Elegí un tratamiento' : !d || !st.h ? 'Elegí día y hora' : 'Completá tus datos';
  }
  /* avance automático: cada elección baja sola al paso siguiente (celular) */
  const rapido = matchMedia('(prefers-reduced-motion: reduce)').matches, movil = () => matchMedia('(max-width: 860px)').matches;
  const bajar = (el, margen = 96) => { if (el && movil()) setTimeout(() => scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - margen), behavior: rapido ? 'auto' : 'smooth' }), 170) };
  const siguiente = () => bajar($('#rProL') || $('.cal-top'));
  const elegir = (i, ir = true) => {
    if (st.s !== i) st.ex = [];
    st.s = i;
    if (st.d != null && !M.horasLibres(DIASL[st.d], svc(), st.p).length) st.d = null;
    if (st.d == null && svc()) { const x = M.proximoLibre(svc(), st.p); if (x) { st.d = DIASL.findIndex(d => +d === +x.d); st.desde = Math.floor(st.d / POR) * POR } }
    pintarFicha(); pintarCal();
    if (ir) { if (movil()) siguiente(); else $('#reservar').scrollIntoView({ behavior: rapido ? 'auto' : 'smooth', block: 'start' }) }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-elegir]'); if (b) { e.preventDefault(); elegir(+b.dataset.elegir) } });
  $('#reservar').addEventListener('click', e => {
    const c = e.target.closest('[data-d]'), h = e.target.closest('[data-h]'), p = e.target.closest('[data-p]'), t = e.target.closest('[data-t]');
    if (t) { elegir(+t.dataset.t, false); siguiente() }
    if (c && !c.disabled) { st.d = +c.dataset.d; st.h = null; pintarCal(); bajar($('#horas'), 110) }
    if (h) { st.h = h.dataset.h; $$('#horas [data-h]').forEach(x => x.setAttribute('aria-pressed', x === h)); resumen(); bajar($('.rv-datos'), 110) }
    if (p) { st.p = +p.dataset.p; pintarFicha(); pintarCal(); bajar($('.cal-top')) }
  });
  $('#rEx').addEventListener('change', () => { st.ex = [...$$('#rEx input:checked')].map(i => +i.value); st.h = null; if (st.d != null && !M.horasLibres(DIASL[st.d], svc(), st.p).length) st.d = null; if (st.d == null) { const x = M.proximoLibre(svc(), st.p); if (x) { st.d = DIASL.findIndex(d => +d === +x.d); st.desde = Math.floor(st.d / POR) * POR } } pintarCal() });
  $('#calA').onclick = () => { st.desde = Math.max(0, st.desde - POR); pintarCal() };
  $('#calS').onclick = () => { st.desde = Math.min(DIASL.length - 1, st.desde + POR); pintarCal() };
  ['#cn', '#ct'].forEach(s => $(s).addEventListener('input', resumen));
  $('#cn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#ct').focus() } });
  $('#confirmar').onclick = () => {
    const r = M.confirmar({ s: base(), extras: st.ex, pi: st.p, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value });
    if (!r) { st.h = null; pintarCal(); $('#horas').insertAdjacentHTML('afterbegin', '<p class="vacio aviso-r">Ese horario se acaba de ocupar. Elegí otro.</p>'); return }
    const der = $('#rDer'), guardado = der.innerHTML;
    der.classList.add('con-ticket');
    Reserva.comprobante(der, r, M, { otro: () => location.reload() });
    prox();
  };
  pintarFicha(); pintarCal();

  /* gift card: el brillo sigue al mouse (en celular se mueve solo) */
  if (montos.length) {
    let monto = +montos[0];
    const linkReg = () => { $('#regBtn').href = wa(`Hola ${nombre}! Quiero regalar una gift card de ${plata(monto)}. ¿Cómo hago?`) };
    $$('[data-monto]').forEach(b => b.onclick = () => { monto = +b.dataset.monto; $$('[data-monto]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#tMonto').textContent = plata(monto); linkReg() });
    linkReg();
    const t = $('#tarjeta');
    if (matchMedia('(hover: hover)').matches) t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); t.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); t.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -8).toFixed(2) + 'deg'); t.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 10).toFixed(2) + 'deg') });
    t.addEventListener('pointerleave', () => { t.style.removeProperty('--rx'); t.style.removeProperty('--ry') });
  }

  const prox = () => { const x = M.proximoLibre(); $('#prox').textContent = x ? 'Próximo turno: ' + x.texto : '' };
  prox();
  window.__estetica = { M, st, elegir, elegirTab };
})();
