/* Plantilla "restaurante" de Medida Web: arma la página con datos.js.
   Firmas: el menú de pasos se recorre con el scroll (cada paso se enciende al llegar) y la reserva de mesa
   arranca por "¿cuántos vienen?": elige sola el tamaño de mesa y muestra los turnos con lugar.
   Guarda en el panel (admin/) con assets/reserva.js. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Tamaño', profesional: 'Tatuador' }, alCambiar: () => pintar() });
  const { D, esc, SV, PR, DIASL, CORTO } = M;
  const N = D.negocio || {}, P = D.portada || {}, PA = D.pasos;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Estudio de tatuajes';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa, rapido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const maxP = Math.max(...SV.map(s => Math.max(...(s.personas || [2]))));
  const svcPara = n => SV.find(s => (s.personas || []).includes(n)) || SV.find(s => Math.max(...(s.personas || [0])) >= n);
  /* referencias de tamaño dibujadas: moneda, palma, antebrazo, medio día */
  const TAM = {
    moneda: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="7.5" opacity=".5"/></svg>',
    palma: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 40c-3-4-5-9-5-14v-8a2.5 2.5 0 0 1 5 0v6V12a2.5 2.5 0 0 1 5 0v10V9a2.5 2.5 0 0 1 5 0v13V11a2.5 2.5 0 0 1 5 0v15l3-4a2.5 2.5 0 0 1 4 3l-6 10c-2 3-4 5-6 5z"/></svg>',
    antebrazo: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 20h24c4 0 6-2 10-2h3c2 0 3 2 3 6s-1 6-3 6h-3c-4 0-6-2-10-2H4"/><path d="M14 22l4 2-4 2M22 22l4 2-4 2" opacity=".6"/></svg>',
    reloj: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="25" r="15"/><path d="M24 16v9l6 4M20 6h8"/></svg>'
  };
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones">${PA ? '<a href="#pasos">Cómo trabajamos</a>' : ''}${(D.trabajos || []).length ? '<a href="#trabajos">Trabajos</a>' : ''}<a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#reservar">Reservar</a></div></header>
<main id="top">
<section class="hero"><div class="hero-f ph" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, true)}</div>
  <div class="wrap hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1>${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}<a class="btn" href="#reservar">Reservar sesión</a></div></section>

${PA ? `<section class="pasos" id="pasos"><div class="wrap ps-g">
  <div class="ps-izq"><div class="ps-fijo"><p class="ps-num"><span id="psN">01</span><small>/ ${String(PA.lista.length).padStart(2, '0')}</small></p><h2 data-revela>${esc(PA.titulo || 'Cómo trabajamos')}</h2>${PA.precio ? `<p class="mut">${esc(PA.precio)}</p>` : ''}
    <div class="ps-fotos">${(PA.fotos || []).map((f, i) => `<div class="ph" data-f="${i}">${foto(f, 'Trabajo del estudio')}</div>`).join('')}</div></div></div>
  <ol class="ps-lista">${PA.lista.map((p, i) => `<li data-p="${i}"><span class="ps-i">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(p[0])}</h3><p>${esc(p[1] || '')}</p></div></li>`).join('')}</ol>
</div></section>` : ''}

${(D.trabajos || []).length ? `<section class="sec trabajos" id="trabajos"><div class="wrap"><div class="tb-cab"><h2 data-revela>${esc(D.trabajosTitulo || 'Trabajos')}</h2><p class="mut">Tocá una foto para verla en grande.</p></div>
  <div class="tb-g">${D.trabajos.map((t, i) => `<figure class="tb" data-i="${i}" tabindex="0" role="button" aria-label="Ver ${esc(t.texto || 'trabajo')} en grande"><div class="ph">${foto(t.foto, t.texto)}</div>${t.texto ? `<figcaption>${esc(t.texto)}</figcaption>` : ''}</figure>`).join('')}</div>
</div></section>` : ''}

<section class="sec reservar" id="reservar"><div class="wrap rs-g">
  <div class="rs-t"><h2 data-revela>Reservá tu sesión</h2><p class="mut">Elegí el tamaño de tu tatuaje y te mostramos los turnos con lugar.</p>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}</div>
  <div class="rs-f" id="rsF">
    <fieldset class="tams-f"><legend>¿De qué tamaño?</legend><div class="tams" role="radiogroup" aria-label="Tamaño">${[...SV].sort((a, b) => (a.personas || [0])[0] - (b.personas || [0])[0]).map(s => `<button type="button" role="radio" data-n="${(s.personas || [1])[0]}" aria-checked="false">${TAM[s.icono] || TAM.palma}<b>${esc(s.nombre)}</b>${s.referencia ? `<small>${esc(s.referencia)}</small>` : ''}${typeof s.precio === 'number' ? `<em>desde ${esc(M.plata(s.precio))}</em>` : ''}</button>`).join('')}</div></fieldset>
    <p class="mas-gente">¿Es una manga o una espalda? <a class="lnk" target="_blank" rel="noopener" href="${wa(`Hola ${nombre}! Quiero hacerme una pieza grande (manga o espalda). ¿Me pasan presupuesto?`)}">Escribinos y lo charlamos</a></p>
    <fieldset><legend>Día</legend><div class="dias desvanece" id="rDias"></div></fieldset>
    <fieldset><legend>Turno</legend><div class="horas-r" id="rHoras"></div></fieldset>
    <div id="refs" class="rs-refs"></div>
    <div class="dos"><div class="campo"><label for="cn">Nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
    ${(D.ocasiones || []).length ? `<div class="campo"><label for="co">¿Qué estilo te gusta?</label><select id="co">${D.ocasiones.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>` : ''}
    <button class="btn" type="button" id="confirmar" disabled>Elegí un turno</button>
  </div>
</div></section>

<section class="sec visitanos" id="visitanos"><div class="wrap vs-g">
  <div><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}<div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="logo">${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)}</p></div></footer>`;

  /* ---------- menú de pasos: se enciende el paso que está en el centro ---------- */
  if (PA) {
    const L = $$('.ps-lista li'), F = $$('.ps-fotos .ph');
    const marcar = i => { L.forEach((li, k) => li.classList.toggle('on', k === i)); $('#psN').textContent = String(i + 1).padStart(2, '0'); F.forEach((f, k) => f.classList.toggle('on', k === Math.min(F.length - 1, Math.floor(i * F.length / L.length)))) };
    /* el paso activo es el último que cruzó una línea a ~26% de la pantalla: al llegar a la sección está el 01 y avanza de a uno */
    let act = -1, raf = 0;
    const calc = () => { raf = 0; const linea = Math.max(innerHeight * .26, 190); let k = 0; L.forEach((li, n) => { if (li.getBoundingClientRect().top < linea) k = n }); if (k !== act) { act = k; marcar(k) } };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(calc) }, { passive: true }); addEventListener('resize', calc); calc();
  }

  /* ---------- reserva ---------- */
  const REF = TatuExtras.referencias($('#refs'));
  const st = { n: 1, d: 0, h: null };
  function pintar() {
    $$('.tams [data-n]').forEach(b => b.setAttribute('aria-checked', +b.dataset.n === st.n));
    const s = svcPara(st.n);
    if (!(M.abre(DIASL[st.d]) && M.horasLibres(DIASL[st.d], s, -1).length)) { const pr = M.proximoLibre(s, -1); if (pr) st.d = DIASL.findIndex(x => +x === +pr.d) }
    $('#rDias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, -1).length; return `<button type="button" data-d="${i}" data-f="${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled title="Sin lugar"'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></button>` }).join('');
    const todas = M.horasDe(DIASL[st.d]), libres = M.horasLibres(DIASL[st.d], s, -1);
    if (!libres.includes(st.h)) st.h = null;
    $('#rHoras').innerHTML = todas.length ? todas.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}" ${libres.includes(h) ? '' : 'disabled'}>${h}${libres.includes(h) ? '' : '<small>completo</small>'}</button>`).join('') : '<p class="mut">Ese día no abrimos.</p>';
    revisar();
  }
  function revisar() {
    const b = $('#confirmar'), falta = !st.h ? 'Elegí un turno' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : '';
    b.disabled = !!falta; b.textContent = falta || `Reservar · ${(svcPara(st.n) || {}).nombre} · ${st.h} h`;
  }
  const f = $('#rsF');
  f.addEventListener('click', e => {
    const d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]');
    const tn = e.target.closest('.tams [data-n]'); if (tn) { st.n = +tn.dataset.n; st.h = null; pintar() }
    if (d) { st.d = +d.dataset.d; st.h = null; pintar() }
    if (h) { st.h = h.dataset.h; pintar() }
    if (e.target.closest('#confirmar')) {
      const oc = $('#co') && $('#co').selectedIndex > 0 ? $('#co').value : '';
      const r = M.confirmar({ s: svcPara(st.n), pi: -1, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, refs: REF.fotos(), nota: `${(svcPara(st.n) || {}).nombre}${oc ? ' · Estilo: ' + oc : ''}` });
      if (!r) { st.h = null; pintar(); return }
      Reserva.comprobante(f, r, M, { otro: () => location.reload() });
    }
  });
  f.addEventListener('input', e => { if (e.target.id === 'cn' || e.target.id === 'ct') revisar() });
  /* trabajos en grande */
  const abrirT = el => TatuExtras.visor(D.trabajos.map(t => ({ foto: String(t.foto).replace(/w=\d+/, 'w=1400'), titulo: t.texto || '', accionTxt: 'Quiero reservar', accion: () => $('#reservar').scrollIntoView({ behavior: 'smooth' }) })), +el.dataset.i);
  document.addEventListener('click', e => { const t = e.target.closest('.tb'); if (t) abrirT(t) });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tb')) abrirT(e.target) });
  pintar(); TatuExtras.ponerInfo();
  window.__fuego = { M, st, svcPara };
})();
