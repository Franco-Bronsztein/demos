/* Diseño "Magnesio" (demo gimnasio). Arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la hora de clase de hoy como un cronómetro partido en bloques y las clases como un marcador con los lugares libres.
   La reserva se abre en un panel que entra por el costado (assets/gym.js + assets/reserva.js). */
(() => {
  document.documentElement.classList.add('js');
  const M = Gym.motor(), { D, N, nombre } = M, { esc, foto } = Gym;
  Gym.colores(D);
  document.title = (D.seo || {}).titulo || nombre;
  const P = D.portada || {}, logo = N.logoTexto || nombre;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ORDEN = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

  /* el entrenamiento de hoy (o el próximo cargado) */
  const W = D.wod || [], desde = (ORDEN.indexOf(M.hoyDia) + 7) % 7;
  const wod = [0, 1, 2, 3, 4, 5, 6].map(k => W.find(x => x.dia === ORDEN[(desde + k) % 7])).find(Boolean);
  const SE = D.sesion || [], total = SE.reduce((n, b) => n + (+b.minutos || 0), 0);
  const principal = Math.max(0, SE.findIndex(b => b.principal));

  document.getElementById('app').innerHTML = `
<header class="nav"><a class="logo" href="#top">${N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(logo)}</a>
  <nav aria-label="Secciones"><a href="#clases">Clases</a><a href="#planes">Precios</a><a href="#profes">Profes</a><a href="#donde">Dónde</a></nav>
  <button type="button" class="btn chico" data-prueba>Clase gratis</button></header>
<main id="top">
<section class="hero">
  <div class="hero-f" data-paralaje-img="0.12">${foto(P.foto, P.fotoTexto, 1200, 900, true)}</div>
  <div class="hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1><p>${esc(P.texto || '')}</p>
    <button type="button" class="btn" data-prueba data-magnetico>Clase de prueba gratis</button></div>
  ${wod && SE.length ? `<aside class="sesion" aria-label="${esc(D.wodTitulo || 'Entrenamiento del día')}">
    <p class="se-cab">${esc(wod.dia === M.hoyDia ? (D.wodTitulo || 'Hoy') : 'El ' + M.nombreDia(wod.dia).toLowerCase() + ' toca')}</p>
    <h2>${esc(wod.nombre)}</h2>
    <p class="se-min"><b id="seMin"></b><span>minutos de <em id="seNom"></em></span></p>
    <div class="se-barra" role="group" aria-label="Bloques de la clase (${total} minutos)">${SE.map((x, i) => `<button type="button" data-bloque="${i}" style="flex-grow:${+x.minutos || 1};--i:${i}" aria-label="${esc(x.nombre)}, ${+x.minutos} minutos"><i></i><span>${+x.minutos}'</span></button>`).join('')}</div>
    <div class="se-det" aria-live="polite"></div>
    <p class="se-nota">${esc(D.wodNota || '')}</p></aside>` : ''}
</section>

<section class="sec" id="clases"><h2 data-revela>${esc(D.clasesTitulo || 'Clases')}</h2>
  <p class="paso" role="status" hidden>Elegí una clase del marcador. La primera es gratis.</p>
  <div class="dias" role="group" aria-label="Elegir día"></div>
  <div class="filtros" role="group" aria-label="Filtrar por actividad"><button type="button" data-filtro="">Todo</button>${M.TIPOS.map(t => `<button type="button" data-filtro="${esc(t.nombre)}">${esc(t.nombre)}</button>`).join('')}</div>
  <div class="tanteador"><p class="th" aria-hidden="true"><span>Hora</span><span>Clase</span><span>Libres</span></p><div id="filas"></div></div>
  <div class="despues">
    ${(D.salaLibre || {}).horario ? `<div class="libre"><h3>${esc(D.salaLibre.titulo || 'Sala libre')}</h3><p class="lh">${esc(D.salaLibre.horario)}</p><p>${esc(D.salaLibre.nota || '')}</p></div>` : ''}
    <a class="otro" href="${M.wa(`Hola ${nombre}! No me cierra ningún horario de la grilla. ¿Qué opciones hay?`)}" target="_blank" rel="noopener"><span>¿No te cierra ningún horario?</span><b>Escribinos →</b></a>
  </div>
</section>

<section class="sec" id="planes"><h2 data-revela>${esc(D.planesTitulo || 'Precios')}</h2>
  <div class="precios"><div class="elige" role="tablist" aria-label="Elegir plan">${M.PL.map((p, i) => `<button type="button" role="tab" data-ver-plan="${i}">${esc(p.nombre)}</button>`).join('')}</div>
    <div class="cartel">${M.PER.length > 1 ? `<div class="periodo" role="group" aria-label="Forma de pago">${M.PER.map(p => `<button type="button" data-per="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}
    ${M.PL.map((p, i) => `<div class="uno" data-panel="${i}"><p class="num"><b data-plan-precio="${i}"></b><span>por mes</span></p><p class="aho"><em data-plan-ahorro="${i}"></em> <small data-plan-total="${i}"></small></p><p>${esc(p.texto || '')}</p><ul>${(p.incluye || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><button type="button" class="btn" data-plan="${i}">Quiero ${esc(p.nombre)}</button></div>`).join('')}</div></div><p class="desliza">← Deslizá el cartel para ver los otros →</p></section>

<section class="sec" id="profes"><h2 data-revela>${esc(D.profesTitulo || 'Profes')}</h2>
  <ol class="coaches">${M.PR.map((p, i) => `<li><span class="n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div class="cf">${foto(p.foto, p.nombre, 500, 500)}</div><div><h3>${esc(p.nombre)}</h3><p>${esc(p.especialidad || '')}</p><small>${esc(p.bio || '')}</small></div></li>`).join('')}</ol></section>

<section class="sec donde" id="donde">
  <div><h2 data-revela>${esc(N.zona || 'Dónde')}</h2><p class="dir">${esc(D.direccion || '')}</p>
    <div class="acts">${M.mapa ? `<a class="btn" href="${esc(M.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="btn linea" href="${M.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${M.ig ? `<a class="lnk" href="https://www.instagram.com/${esc(M.ig)}/" target="_blank" rel="noopener">@${esc(M.ig)}</a>` : ''}</div>
    <dl>${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl></div>
  <div class="preg">${(D.preguntas || []).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
</section>
</main>
<footer class="pie"><p class="pie-t" data-estira>3, 2, 1… dale.</p><button type="button" class="btn" data-prueba>Reservar mi clase gratis</button><p class="pie-l">© ${new Date().getFullYear()} ${esc(nombre)} · ${esc(D.direccion || '')}</p></footer>
<dialog class="lado" aria-labelledby="fT"><button type="button" class="x" aria-label="Cerrar">×</button>
  <p class="f-hora" id="fH"></p><h3 id="fT"></h3><p id="fS"></p>
  <div class="modo" role="group" aria-label="Tipo de reserva"><button type="button" data-modo="prueba">Primera vez (gratis)</button><button type="button" data-modo="socio">Ya soy socio</button></div>
  <div id="reserva"></div></dialog>`;

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const dlg = $('.lado'), dos = n => String(n).padStart(2, '0');
  let dia = '', actual = null, modo = 'prueba', filtro = '';

  /* ---------- marcador ---------- */
  function pintar() {
    const L = M.proximas().filter(i => i.enDias < 8);
    const fechas = [...new Set(L.map(i => i.fecha))];
    if (!fechas.includes(dia)) dia = (L.find(i => i.libres) || L[0] || {}).fecha;
    $('.dias').innerHTML = fechas.map(f => { const i = L.find(x => x.fecha === f); return `<button type="button" data-dia="${f}" aria-pressed="${f === dia}">${i.enDias < 2 ? i.cuando : `${M.nombreDia(i.dia).slice(0, 3)} ${i.date.getDate()}`}</button>` }).join('');
    const V = L.filter(i => i.fecha === dia && (!filtro || i.tipo === filtro));
    $('#filas').innerHTML = V.map(i => `<button type="button" class="fila ${i.libres === 0 ? 'cero' : i.libres <= 3 ? 'poco' : ''}" data-clase="${esc(i.id)}" data-tipo="${esc(i.tipo)}" ${i.libres ? '' : 'disabled'} aria-label="${esc(i.tipo)} ${i.hora} con ${esc(i.profe)}, ${i.libres} lugares libres">
      <time>${esc(i.hora)}</time><span class="q"><b>${esc(i.tipo)}</b><small>${esc(i.profe || '')}${i.suspendida ? ' · suspendida' : ''}</small></span>
      <span class="dig" aria-hidden="true">${[...dos(i.libres)].map(c => `<i>${c}</i>`).join('')}</span></button>`).join('') || '<p class="nada">Ese día no hay de eso. Probá otro día.</p>';
  }
  function filtrar(f) {
    filtro = f;
    $$('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === f));
    const L = M.proximas(f).filter(i => i.enDias < 8);
    if (f && !L.some(i => i.fecha === dia) && L[0]) dia = L[0].fecha;
    pintar();
  }
  filtrar('');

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
  const cerrar = () => { dlg.close(); pintar() };
  dlg.querySelector('.x').onclick = cerrar;
  dlg.addEventListener('click', e => { if (e.target === dlg) cerrar() });
  dlg.addEventListener('cancel', e => { e.preventDefault(); cerrar() });

  /* ---------- planes: se ve uno por vez ---------- */
  let planVisto = 0;
  const verPlan = n => { planVisto = n; $$('[data-ver-plan]').forEach(b => b.setAttribute('aria-selected', +b.dataset.verPlan === n)); $$('[data-panel]').forEach(p => p.hidden = +p.dataset.panel !== n) };
  verPlan(Math.max(0, M.PL.findIndex(p => p.destacado)));
  M.planes($('#planes'));
  /* en el celu el cartel también se desliza para los costados */
  const cartel = $('.cartel'); let toque = null;
  cartel.addEventListener('touchstart', e => { toque = [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true });
  cartel.addEventListener('touchend', e => {
    if (!toque) return;
    const dx = e.changedTouches[0].clientX - toque[0], dy = e.changedTouches[0].clientY - toque[1]; toque = null;
    const n = planVisto + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) || n < 0 || n >= M.PL.length) return;
    verPlan(n); cartel.style.setProperty('--desde', dx < 0 ? '40px' : '-40px'); cartel.classList.remove('corre'); void cartel.offsetWidth; cartel.classList.add('corre');
  }, { passive: true });

  document.addEventListener('click', e => {
    const x = s => e.target.closest(s);
    if (x('[data-clase]')) abrir(x('[data-clase]').dataset.clase);
    if (x('[data-dia]')) { dia = x('[data-dia]').dataset.dia; pintar() }
    if (x('[data-filtro]')) filtrar(x('[data-filtro]').dataset.filtro);
    if (x('[data-modo]')) { modo = x('[data-modo]').dataset.modo; formulario() }
    if (x('[data-ver-plan]')) verPlan(+x('[data-ver-plan]').dataset.verPlan);
    if (x('[data-prueba]')) { $('.paso').hidden = false; $('#clases').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
  });
  M.escuchar(pintar);

  /* ---------- la sesión de hoy: tocar un bloque muestra qué se hace ---------- */
  if ($('.sesion')) {
    const ver = i => {
      const x = SE[i];
      $$('[data-bloque]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.bloque === i));
      $('#seMin').textContent = +x.minutos; $('#seNom').textContent = x.nombre.toLowerCase();
      $('.se-det').innerHTML = x.principal ? `<p class="fmt">${esc(wod.formato)}</p><ol>${(wod.lineas || []).map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : `<p>${esc(x.nota || '')}</p>`;
    };
    $$('[data-bloque]').forEach(b => b.onclick = () => ver(+b.dataset.bloque));
    ver(principal);
  }
})();
