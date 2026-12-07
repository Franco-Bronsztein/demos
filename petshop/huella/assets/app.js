/* Diseño "Huella" (pet shop) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la "libreta" de la mascota (nombre, especie y tamaño) se completa en vivo y sirve para dos cosas:
   sacar el turno de baño o peluquería con el precio de su tamaño, y filtrar la tienda con lo que le va (su talle).
   Turnos con assets/reserva.js (quedan en el panel); la lista de la tienda con assets/tienda.js (consulta por WhatsApp). */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Servicio', profesional: 'Peluquera' }, alCambiar: () => pintar() });
  const { D, esc, plata, SV, PR, EX, DIASL, CORTO } = M;
  const T = Tienda, P = T.P;
  const N = D.negocio || {}, PO = D.portada || {}, ES = D.especies || ['Perro', 'Gato'], TM = D.tamanos || [['Chico', ''], ['Mediano', ''], ['Grande', '']], TxT = D.tallePorTamano || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pet shop';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const ICO = { Perro: '<path d="M6 10c0-3 2-5 4-5h4c2 0 4 2 4 5v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z"/><path d="M6 9 3 5v6M18 9l3-4v6"/><circle cx="10" cy="12" r=".6"/><circle cx="14" cy="12" r=".6"/><path d="M11 15h2"/>', Gato: '<path d="M5 20v-8l-1-7 5 3h6l5-3-1 7v8z"/><circle cx="9.5" cy="13" r=".6"/><circle cx="14.5" cy="13" r=".6"/><path d="M11 16h2"/>', Otro: '<ellipse cx="12" cy="14" rx="7" ry="5"/><path d="M8 9c0-2 2-4 4-4s4 2 4 4"/>' };
  const ico = e => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICO[e] || ICO.Otro}</svg>`;
  const porT = s => s.porTamano && Object.values(s.porTamano).some(v => typeof v === 'number') ? s.porTamano : null;
  const precioDe = (s, t) => { const pt = porT(s); return pt ? (typeof pt[t] === 'number' ? pt[t] : Math.min(...Object.values(pt).filter(v => typeof v === 'number'))) : s.precio };
  const precioTxt = (s, t) => porT(s) && !t ? 'desde ' + plata(precioDe(s)) : typeof precioDe(s, t) === 'number' ? plata(precioDe(s, t)) : esc(precioDe(s, t) || '');
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<span class="huella" aria-hidden="true"></span>${esc(N.logoTexto || nombre)}`;
  const gal = D.galeria || [], CATS = T.cats();

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#turno">Baño y peluquería</a><a href="#tienda">Tienda</a><a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#turno">Sacar turno</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g"><div><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#turno" data-magnetico>Sacar turno de baño</a><a class="lnk" href="#tienda">Ver la tienda</a></div></div>
  <div class="hero-f ph" data-paralaje-img="0.1">${foto(PO.foto, PO.fotoTexto, true)}</div>
  <ul class="hero-cats" aria-label="Lo que hay en la tienda">${CATS.slice(0, 6).map(c => { const p = P.find(x => x.categoria === c); return `<li><a href="#tienda" data-ircat="${esc(c)}"><span>${T.dibujo(p && p.dibujo)}</span>${esc(c)}</a></li>` }).join('')}</ul></div></section>

<section class="sec turno" id="turno"><div class="wrap tu-g">
  <div class="libreta" aria-live="polite"><p class="lb-t">Libreta</p><div class="lb-ico" id="lbIco">${ico('Perro')}</div><p class="lb-n" id="lbN">Tu mascota</p><p class="lb-d" id="lbD">Contanos quién viene</p><ul class="lb-l" id="lbL"></ul><a class="lb-ti" id="lbTi" href="#tienda" hidden></a></div>
  <div class="tu-f" id="tuF">
    <h2 data-revela>¿Quién viene?</h2>
    <div class="campo"><label for="mN">Nombre de tu mascota</label><input id="mN" autocomplete="off" placeholder="Ej: Toto"></div>
    <fieldset><legend>Es un…</legend><div class="esp">${ES.map(e => `<button type="button" data-esp="${esc(e)}" aria-pressed="false">${ico(e)}<span>${esc(e)}</span></button>`).join('')}</div></fieldset>
    <fieldset id="fTam" hidden><legend>Tamaño</legend><div class="tam">${TM.map(t => `<button type="button" data-tam="${esc(t[0])}" aria-pressed="false"><b>${esc(t[0])}</b><small>${esc(t[1] || '')}</small></button>`).join('')}</div></fieldset>
    <div id="paso2" hidden>
      <fieldset><legend>¿Qué le hacemos?</legend><div class="svcs" id="svcs"></div></fieldset>
      ${EX.length ? `<fieldset id="fEx" hidden><legend>Sumale</legend><div class="exs" id="exs"></div></fieldset>` : ''}
      <fieldset><legend>Día</legend><div class="dias desvanece" id="dias"></div></fieldset>
      <fieldset><legend>Hora</legend><div class="hrs" id="hrs"></div></fieldset>
      <div class="dos"><div class="campo"><label for="cn">Tu nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
      ${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}
      <button class="btn" type="button" id="confirmar" disabled>Elegí qué le hacemos</button>
    </div>
    <p class="sinturno" id="sinTurno" hidden>Para gatos no tenemos peluquería, pero mirá la tienda: hay piedras, rascadores y premios. <a class="lnk" href="#tienda">Ver la tienda</a></p>
  </div>
</div></section>

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="ti-cab"><div><h2 data-revela>${esc(D.tiendaTitulo || 'La tienda')}</h2>${D.tiendaTexto ? `<p class="mut">${esc(D.tiendaTexto)}</p>` : ''}</div>
    <button type="button" class="para" id="para" aria-pressed="false" hidden></button></div>
  <div class="ti-cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="prods" id="prods"></div>
  <p class="vacio" id="tiVac" hidden>No hay nada de esto para tu mascota. Probá con otra categoría.</p>
</div></section>

<section class="sec" id="servicios"><div class="wrap"><h2 data-revela>Baño y peluquería</h2>
  <div class="srv">${SV.map(s => `<article><p class="cat">${esc(s.duracion || '')}</p><h3>${esc(s.nombre)}</h3>${s.detalle ? `<p>${esc(s.detalle)}</p>` : ''}${porT(s) ? `<ul class="xt">${Object.entries(porT(s)).filter(([, p]) => typeof p === 'number').map(([t, p]) => `<li><span>${esc(t)}</span><b>${plata(p)}</b></li>`).join('')}</ul>` : `<p class="pr">${precioTxt(s)}</p>`}<a class="lnk" href="#turno" data-irsvc="${s.i}">Sacar turno</a></article>`).join('')}</div>
</div></section>

<section class="sec equipo-s" id="equipo"><div class="wrap"><h2 data-revela>Quiénes los bañan</h2><div class="equipo">${PR.map(p => `<article><div class="ph">${foto(p.foto, p.nombre)}</div><h3>${esc(p.nombre)}</h3><p>${esc(p.especialidad || '')}</p></article>`).join('')}</div>
  ${gal.length ? `<h3 class="g-t">${esc(D.galeriaTitulo || 'Galería')}</h3><div class="galeria">${gal.map(g => `<figure><div class="ph">${foto(g.foto, g.texto)}</div>${g.texto ? `<figcaption>${esc(g.texto)}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}
</div></section>

${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}

<section class="sec visitanos" id="visitanos"><div class="wrap vs-g"><div><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}<div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl></div></section>
</main>
<footer class="pie"><div class="wrap"><span class="logo">${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)}</p><svg class="pie-rastro" viewBox="0 0 600 40" aria-hidden="true" data-dibuja><path d="M0 30 C100 5, 200 35, 300 18 S500 8, 600 24"/></svg></div></footer>`;

  /* ---------- reserva ---------- */
  const st = { esp: null, tam: null, s: null, p: -1, d: 0, h: null, ex: [] };
  const conTurno = () => SV.some(s => !s.especies || s.especies.includes(st.esp));
  const disponibles = () => SV.filter(s => !st.esp || !s.especies || s.especies.includes(st.esp));
  const quien = s => PR.filter(p => !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).toLowerCase() === s.nombre.toLowerCase()));
  const necesitaTam = () => st.esp === 'Perro';
  const exDe = s => EX.map((x, i) => ({ x, i })).filter(({ x }) => !x.servicios || x.servicios === 'todos' || [].concat(x.servicios).some(n => String(n).toLowerCase() === s.nombre.toLowerCase()));
  function svcFinal() { const s = SV[st.s]; return { ...s, precio: precioDe(s, st.tam) } }
  function pintar() {
    $$('[data-esp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.esp === st.esp));
    $$('[data-tam]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tam === st.tam));
    $('#fTam').hidden = !necesitaTam(); if (!necesitaTam()) st.tam = null;
    const listo = st.esp && (!necesitaTam() || st.tam);
    $('#sinTurno').hidden = !(st.esp && !necesitaTam());
    $('#paso2').hidden = !listo || !necesitaTam() && !SV.some(s => s.especies && s.especies.includes(st.esp));
    /* libreta */
    const nm = $('#mN').value.trim();
    $('#lbN').textContent = nm || 'Tu mascota'; $('#lbIco').innerHTML = ico(st.esp || 'Perro');
    $('#lbD').textContent = st.esp ? `${st.esp}${st.tam ? ' ' + st.tam.toLowerCase() : ''}` : 'Contanos quién viene';
    const tl = TxT[st.tam];
    $('#lbTi').hidden = !st.esp; $('#lbTi').textContent = st.esp ? `Ver lo que le va a ${nm || 'tu ' + st.esp.toLowerCase()}${tl ? ' (talle ' + tl + ')' : ''} →` : '';
    pintarTienda();
    if (!listo || $('#paso2').hidden) { $('#lbL').innerHTML = ''; return revisar() }
    const Ls = disponibles(); if (st.s != null && !Ls.includes(SV[st.s])) st.s = null;
    $('#svcs').innerHTML = Ls.map(s => `<button type="button" data-s="${s.i}" aria-pressed="${st.s === s.i}"><b>${esc(s.nombre)}</b><small>${esc(s.duracion || '')}</small><span>${precioTxt(s, st.tam)}</span></button>`).join('');
    if (st.s == null) { if ($('#fEx')) $('#fEx').hidden = true; $('#dias').innerHTML = ''; $('#hrs').innerHTML = '<p class="mut">Primero elegí qué le hacemos.</p>'; $('#lbL').innerHTML = ''; return revisar() }
    const s = SV[st.s], qs = quien(s); if (st.p >= 0 && !qs.includes(PR[st.p])) st.p = -1;
    const xs = exDe(s); st.ex = st.ex.filter(i => xs.some(o => o.i === i));
    if ($('#fEx')) { $('#fEx').hidden = !xs.length; $('#exs').innerHTML = xs.map(({ x, i }) => `<button type="button" data-ex="${i}" aria-pressed="${st.ex.includes(i)}"><span>${esc(x.nombre)}</span><em>+ ${plata(x.precio)}</em></button>`).join('') }
    /* sin elegir quién: el turno va con quien tenga el primer lugar libre */
    const pi = qs.length === 1 ? qs[0].i : st.p;
    if (!(M.abre(DIASL[st.d]) && M.horasLibres(DIASL[st.d], s, pi).length)) { const pr = M.proximoLibre(s, pi); if (pr) st.d = DIASL.findIndex(x => +x === +pr.d) }
    $('#dias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, pi).length; return `<button type="button" data-d="${i}" data-f="${M.iso(d)}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></button>` }).join('');
    const hs = M.horasLibres(DIASL[st.d], s, pi); if (!hs.includes(st.h)) st.h = null;
    $('#hrs').innerHTML = hs.length ? hs.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('') : '<p class="mut">No quedan horarios ese día.</p>';
    const extra = st.ex.reduce((a, i) => a + (+EX[i].precio || 0), 0), pf = precioDe(s, st.tam);
    $('#lbL').innerHTML = `<li><span>Servicio</span><b>${esc(s.nombre)}${st.ex.length ? ' + ' + st.ex.map(i => esc(EX[i].nombre)).join(' + ') : ''}</b></li><li><span>Precio</span><b>${typeof pf === 'number' ? plata(pf + extra) : esc(pf || '')}</b></li>${st.h ? `<li><span>Turno</span><b>${esc(M.fechaTexto(DIASL[st.d]))}, ${st.h} h</b></li>` : ''}`;
    revisar();
  }
  function revisar() {
    const b = $('#confirmar'); if (!b) return;
    const falta = st.s == null ? 'Elegí qué le hacemos' : !st.h ? 'Elegí un horario' : $('#mN').value.trim().length < 2 ? 'Poné el nombre de tu mascota' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : '';
    b.disabled = !!falta; b.textContent = falta || 'Confirmar por WhatsApp';
  }
  const f = $('#tuF');
  f.addEventListener('click', e => {
    const es = e.target.closest('[data-esp]'), tm = e.target.closest('[data-tam]'), s = e.target.closest('[data-s]'), p = e.target.closest('[data-p]'), d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]'), x = e.target.closest('[data-ex]');
    if (es) { st.esp = es.dataset.esp; ti.para = true; pintar() }
    if (tm) { st.tam = tm.dataset.tam; ti.para = true; pintar() }
    if (s) { st.s = +s.dataset.s; st.h = null; pintar() }
    if (x) { const i = +x.dataset.ex; st.ex = st.ex.includes(i) ? st.ex.filter(k => k !== i) : [...st.ex, i]; pintar() }
    if (p) { st.p = +p.dataset.p; st.h = null; pintar() }
    if (d) { st.d = +d.dataset.d; st.h = null; pintar() }
    if (h) { st.h = h.dataset.h; pintar() }
    if (e.target.closest('#confirmar')) {
      const qs = quien(SV[st.s]), pi = qs.length === 1 ? qs[0].i : st.p, mn = $('#mN').value.trim();
      const r = M.confirmar({ s: svcFinal(), pi, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, extras: st.ex, nota: `Mascota: ${mn} (${st.esp}${st.tam ? ' ' + st.tam.toLowerCase() : ''})` });
      if (!r) { st.h = null; pintar(); return }
      Reserva.comprobante($('#paso2'), r, M, { otro: () => location.reload() });
    }
  });
  f.addEventListener('input', e => { if (e.target.id === 'mN') pintar(); if (['cn', 'ct', 'mN'].includes(e.target.id)) revisar() });
  document.addEventListener('click', e => { const sv = e.target.closest('[data-irsvc]'); if (sv && st.esp === 'Perro' && st.tam) { st.s = +sv.dataset.irsvc; st.h = null; pintar() } });

  /* ---------- tienda: filtra por categoría y por la mascota de la libreta ---------- */
  const ti = { cat: '', para: false, talle: {} };
  const leVa = p => { if (!st.esp) return true; if (p.para && p.para !== 'Todos' && p.para !== st.esp) return false; const tl = TxT[st.tam]; return !tl || !T.tallesDe(p).length || T.tallesDe(p).includes(tl) };
  function pintarTienda() {
    const nm = $('#mN').value.trim(), tl = TxT[st.tam];
    const bp = $('#para'); bp.hidden = !st.esp; bp.setAttribute('aria-pressed', ti.para && !!st.esp);
    bp.innerHTML = st.esp ? `<span class="pi">${ico(st.esp)}</span>Solo lo que le va a ${esc(nm || 'tu ' + st.esp.toLowerCase())}${tl ? ` <em>talle ${esc(tl)}</em>` : ''}` : '';
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const L = P.filter(p => (!ti.cat || p.categoria === ti.cat) && (!(ti.para && st.esp) || leVa(p)));
    $('#tiVac').hidden = !!L.length;
    $('#prods').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = ti.talle[p.i] || (ts.includes(tl) ? tl : ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<article class="prod${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-et">Sin stock</span>' : ''}</div>
        <div class="pr-t"><p class="pr-c">${esc(p.categoria || '')}</p><h3>${esc(p.nombre)}</h3>${p.detalle ? `<p class="pr-d">${esc(p.detalle)}</p>` : ''}</div>
        ${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="Talle de ${esc(p.nombre)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}"${ts.includes(tl) && t === tl ? ' class="sug"' : ''}>${esc(t)}</button>`).join('')}</div>` : ''}
        <div class="pr-pie"><b class="pr-p">${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="lnk" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="pr-add" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? 'Sumar otro' : ts.length && !sel ? 'Elegí talle' : 'Sumar a la lista'}</button>`}</div></article>`;
    }).join('');
  }
  $('#tienda').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), pa = e.target.closest('#para'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (c) { ti.cat = c.dataset.cat; pintarTienda() }
    if (pa) { ti.para = !ti.para; pintarTienda() }
    if (tb) { ti.talle[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintarTienda() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, p = P[i], ts = T.tallesDe(p), tl = TxT[st.tam]; const sel = ti.talle[i] || (ts.includes(tl) ? tl : ts.length === 1 ? ts[0] : ''); if (T.agregar(i, sel)) pintarTienda() }
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-ircat]'); if (c) { ti.cat = c.dataset.ircat; pintarTienda() } });
  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintar();
  window.__huella = { M, st, ti, precioDe };
})();
