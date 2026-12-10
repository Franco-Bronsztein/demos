/* Diseño "Largada" (demo gimnasio). Arma la página con datos.js. No hace falta tocar este archivo.
   Firma: pista nocturna (cada actividad es un carril), las clases en un tablero de salidas y la reserva como tarjeta de embarque.
   (assets/gym.js + assets/reserva.js) */
(() => {
  document.documentElement.classList.add('js');
  const M = Gym.motor(), { D, N, nombre } = M, { esc, foto } = Gym;
  Gym.colores(D);
  document.title = (D.seo || {}).titulo || nombre;
  const P = D.portada || {}, logo = N.logoTexto || nombre;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TANDA = 9;

  document.getElementById('app').innerHTML = `
<header class="nav"><a class="logo" href="#top">${N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(logo)}</a>
  <nav aria-label="Secciones"><a href="#clases">Salidas</a><a href="#planes">Planes</a><a href="#profes">Plantel</a><a href="#donde">Dónde</a></nav>
  <button type="button" class="btn chico" data-prueba>Probar gratis</button></header>
<main id="top">
<section class="hero">
  <svg class="gigante" viewBox="0 0 1000 178" aria-hidden="true"><text x="0" y="168" textLength="1000" lengthAdjust="spacingAndGlyphs">${esc(logo)}</text></svg>
  <div class="hero-f" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, 1300, 760, true)}
    <svg class="curvas" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">${[0, 1, 2, 3].map(i => `<path d="M-20 ${250 + i * 44} C 300 ${230 + i * 44}, 640 ${420 + i * 20}, 1020 ${40 + i * 56}"/>`).join('')}</svg></div>
  <div class="hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1><p>${esc(P.texto || '')}</p><button type="button" class="btn" data-prueba data-magnetico>Clase de prueba gratis</button></div>
  <button type="button" class="prox" hidden></button>
</section>

<section class="sec pista" id="pista"><h2 data-revela>${esc(D.pistaTitulo || 'Elegí tu carril')}</h2>
  <div class="pista-g">
    <svg viewBox="0 0 600 380" aria-hidden="true">${M.TIPOS.map((t, i) => { const k = Math.min(30, 150 / M.TIPOS.length), x = 14 + i * k; return `<rect data-ov="${i}" x="${x}" y="${x}" width="${600 - 2 * x}" height="${380 - 2 * x}" rx="${(380 - 2 * x) / 2}" style="stroke-width:${k - 7}"/>` }).join('')}<line x1="300" y1="6" x2="300" y2="168"/></svg>
    <div class="carriles-t" role="group" aria-label="Actividades">${M.TIPOS.map((t, i) => `<button type="button" data-carril="${i}"><i>${i + 1}</i>${esc(t.nombre)}</button>`).join('')}</div>
    <div class="ficha-c" aria-live="polite"></div>
  </div></section>

<section class="sec" id="clases"><h2 data-revela>${esc(D.clasesTitulo || 'Clases')}</h2>
  <p class="paso" role="status" hidden>Tocá una salida del tablero. La primera clase es gratis.</p>
  <div class="filtros" role="group" aria-label="Filtrar por actividad"><button type="button" data-filtro="">Todas</button>${M.TIPOS.map(t => `<button type="button" data-filtro="${esc(t.nombre)}">${esc(t.nombre)}</button>`).join('')}</div>
  <div class="tablero"><p class="th" aria-hidden="true"><span>Hora</span><span>Destino</span><span class="pr">Profe</span><span class="es">Estado</span></p><div id="filas"></div>
    <button type="button" class="mas" id="mas">Ver más salidas</button></div>
</section>

<section class="sec" id="planes"><div class="cab"><h2 data-revela>${esc(D.planesTitulo || 'Planes')}</h2>
  ${M.PER.length > 1 ? `<div class="periodo" role="group" aria-label="Forma de pago">${M.PER.map(p => `<button type="button" data-per="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}</div>
  <div class="carriles" style="--n:${M.PL.length}">${M.PL.map((p, i) => `<article class="carril${p.destacado ? ' dest' : ''}"><span class="num" aria-hidden="true">${i + 1}</span><h3>${esc(p.nombre)}</h3><p>${esc(p.texto || '')}</p>
    <p class="precio"><b data-plan-precio="${i}"></b><span>por mes</span></p><p class="aho"><em data-plan-ahorro="${i}"></em><small data-plan-total="${i}"></small></p>
    <ul>${(p.incluye || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><button type="button" class="btn" data-plan="${i}">Consultar</button></article>`).join('')}</div></section>

<section class="sec" id="profes"><h2 data-revela>${esc(D.profesTitulo || 'Profes')}</h2>
  <div class="plantel">${M.PR.map(p => `<figure><div class="pf" data-paralaje-img="0.06">${foto(p.foto, p.nombre, 800, 1000)}</div><figcaption><h3>${esc(p.nombre)}</h3><p>${esc(p.especialidad || '')}</p><small>${M.resumenProfe(p.nombre).map(esc).join(' / ')}</small></figcaption></figure>`).join('')}</div></section>

<section class="sec donde" id="donde">
  <div class="llegada"><h2 data-revela>${esc(N.zona || 'Dónde')}</h2><p class="dir">${esc(D.direccion || '')}</p>
    <div class="acts">${M.mapa ? `<a class="btn" href="${esc(M.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="btn linea" href="${M.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${M.ig ? `<a class="lnk" href="https://www.instagram.com/${esc(M.ig)}/" target="_blank" rel="noopener">@${esc(M.ig)}</a>` : ''}</div></div>
  <dl>${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
  <div class="preg">${(D.preguntas || []).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
</section>
</main>
<footer class="pie"><p class="pie-t" data-estira>Nos vemos en la línea</p><button type="button" class="btn" data-prueba>Reservar mi clase gratis</button><div class="meta" aria-hidden="true"></div><p class="pie-l">© ${new Date().getFullYear()} ${esc(nombre)} · ${esc(D.direccion || '')}</p></footer>
<dialog class="embarque" aria-labelledby="fT"><button type="button" class="x" aria-label="Cerrar">×</button>
  <div class="talon"><p class="t-logo">${esc(logo)}</p><p class="f-hora" id="fH"></p><h3 id="fT"></h3><p id="fS"></p></div>
  <div class="cuerpo"><div class="modo" role="group" aria-label="Tipo de reserva"><button type="button" data-modo="prueba">Primera vez (gratis)</button><button type="button" data-modo="socio">Ya soy socio</button></div><div id="reserva"></div></div></dialog>`;

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const dlg = $('.embarque');
  let actual = null, modo = 'prueba', filtro = '', cuantas = TANDA, visto = false;

  /* ---------- las letras se mezclan y se acomodan ---------- */
  const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789';
  let ronda = 0;
  function mezclar() {
    if (quieto) return;
    const mia = ++ronda, els = $$('#filas [data-mz]'), t0 = performance.now();
    const paso = ahora => {
      if (mia !== ronda) return;
      let falta = false;
      els.forEach((el, k) => {
        const txt = el.dataset.mz, listo = Math.floor((ahora - t0 - Math.min(k * 22, 420)) / 38);
        if (listo >= txt.length) { if (el.textContent !== txt) el.textContent = txt; return }
        falta = true;
        el.textContent = [...txt].map((c, j) => j < listo || c === ' ' || c === ':' ? c : ABC[(Math.floor(ahora / 55) + j * 7 + k * 3) % ABC.length]).join('');
      });
      if (falta) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  const mz = t => `<span data-mz="${esc(String(t).toUpperCase())}">${esc(String(t).toUpperCase())}</span>`;
  function pintar(animar) {
    const L = M.proximas(filtro).filter(i => i.enDias < 8), V = L.slice(0, cuantas);
    let ult = '';
    $('#filas').innerHTML = V.map(i => {
      const cab = i.fecha !== ult ? `<p class="dia">${esc(i.enDias < 2 ? i.cuando + ' · ' : '')}${esc(Gym.fechaTexto(i.date))}</p>` : ''; ult = i.fecha;
      const [est, cls] = i.suspendida ? ['Suspendida', 'no'] : !i.libres ? ['Completa', 'no'] : i.libres <= 3 ? [i.libres === 1 ? 'Último lugar' : `Últimos ${i.libres}`, 'ya'] : [`${i.libres} lugares`, 'ok'];
      return cab + `<button type="button" class="fila" data-clase="${esc(i.id)}" data-tipo="${esc(i.tipo)}" ${i.libres ? '' : 'disabled'} aria-label="${esc(i.tipo)}, ${esc(i.cuando)} ${i.hora}, con ${esc(i.profe)}: ${est}">
        <time>${mz(i.hora)}</time><b>${mz(i.tipo)}</b><span class="pr">${mz(i.profe || '')}</span><em class="es ${cls}">${mz(est)}</em></button>`;
    }).join('') || '<p class="nada">No hay salidas de eso esta semana.</p>';
    $('#mas').hidden = L.length <= cuantas;
    if (animar && visto) mezclar();
  }
  function filtrar(f) { filtro = f; cuantas = TANDA; $$('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === f)); pintar(true) }
  filtrar('');
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { visto = true; mezclar(); io.disconnect() } }), { threshold: .15 }).observe($('.tablero'));

  /* ---------- reserva ---------- */
  function formulario() {
    $$('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === modo));
    M.formulario($('#reserva'), actual, { prueba: modo === 'prueba', alReservar: () => { $('.modo').hidden = true; pintar() }, alCambiar: pintar });
  }
  function abrir(id) {
    const i = M.instancia(id); if (!i) return;
    actual = id; modo = 'prueba';
    $('#fH').textContent = i.hora; $('#fT').textContent = i.tipo;
    $('#fS').textContent = `${Gym.fechaTexto(i.date)}${i.profe ? ' · con ' + i.profe : ''} · ${i.libres === 1 ? 'queda 1 lugar' : 'quedan ' + i.libres + ' lugares'}`;
    $('.modo').hidden = false; formulario(); dlg.showModal(); $('.paso').hidden = true;
  }
  const cerrar = () => { dlg.close(); pintar(); proxima() };
  dlg.querySelector('.x').onclick = cerrar;
  dlg.addEventListener('click', e => { if (e.target === dlg) cerrar() });
  dlg.addEventListener('cancel', e => { e.preventDefault(); cerrar() });

  /* ---------- la pista: un carril por actividad ---------- */
  let carril = 0;
  function verCarril(i) {
    const t = M.TIPOS[i]; if (!t) return; carril = i;
    const x = M.proximas(t.nombre).find(c => c.libres) || M.proximas(t.nombre)[0];
    $$('[data-ov]').forEach(r => r.classList.toggle('on', +r.dataset.ov === i));
    $$('[data-carril]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.carril === i));
    $('.ficha-c').innerHTML = `<h3>${esc(t.nombre)}</h3><p class="dur">${esc(t.duracion || '')}</p><p>${esc(t.detalle || '')}</p>
      ${x ? `<p class="sig">Sale ${esc(x.cuando.toLowerCase())} a las <b>${x.hora}</b>${x.profe ? ' con ' + esc(x.profe) : ''}</p><button type="button" class="btn" data-salidas="${esc(t.nombre)}">Ver sus salidas</button>` : '<p class="sig">Esta semana no hay horarios cargados.</p>'}`;
  }
  verCarril(0);
  function proxima() {
    const x = M.proximas().find(c => c.libres), b = $('.prox');
    b.hidden = !x; if (!x) return;
    b.dataset.prox = x.id;
    b.innerHTML = `<small>Próxima salida · ${esc(x.cuando.toLowerCase())}</small><b>${x.hora} ${esc(x.tipo)}</b><span>${x.libres === 1 ? 'Queda 1 lugar' : `Quedan ${x.libres} lugares`}</span>`;
  }
  proxima();

  M.planes($('#planes'));
  M.carrusel($('.carriles'));
  document.addEventListener('click', e => {
    const x = s => e.target.closest(s);
    if (x('[data-clase]')) abrir(x('[data-clase]').dataset.clase);
    if (x('[data-filtro]')) filtrar(x('[data-filtro]').dataset.filtro);
    if (x('#mas')) { cuantas += TANDA; pintar(true) }
    if (x('[data-prox]')) abrir(x('[data-prox]').dataset.prox);
    if (x('[data-carril]')) verCarril(+x('[data-carril]').dataset.carril);
    if (x('[data-salidas]')) { filtrar(x('[data-salidas]').dataset.salidas); $('#clases').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
    if (x('[data-modo]')) { modo = x('[data-modo]').dataset.modo; formulario() }
    if (x('[data-prueba]')) { $('.paso').hidden = false; $('#clases').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
  });
  M.escuchar(() => { pintar(); proxima(); verCarril(carril) });
})();
