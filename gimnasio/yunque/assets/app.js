/* Diseño "Yunque" (demo gimnasio) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el nombre gigante de borde a borde detrás de la foto recortada, la cinta curva y la semana en bloques con cupos.
   La reserva es una ficha que sube desde abajo (assets/gym.js + assets/reserva.js). */
(() => {
  document.documentElement.classList.add('js');
  const M = Gym.motor(), { D, N, nombre } = M, { esc, foto } = Gym;
  Gym.colores(D);
  document.title = (D.seo || {}).titulo || nombre;
  const P = D.portada || {}, logo = N.logoTexto || nombre;
  const DS = M.diasConClase();
  let diaVer = DS.includes(M.hoyDia) && M.proximas().some(i => i.dia === M.hoyDia && i.enDias === 0) ? M.hoyDia : (M.proximas()[0] || {}).dia || DS[0];

  const bloque = i => {
    const segs = Math.min(i.cupo, 20), llenos = Math.round(i.ocupados / (i.cupo || 1) * segs);
    return `<button type="button" class="cl" data-clase="${esc(i.id)}" data-tipo="${esc(i.tipo)}" data-libres="${i.libres}" ${i.libres ? '' : 'disabled'} style="--c:${esc(M.tipo(i.tipo).color || '#999')}">
      <time>${esc(i.hora)}</time><b>${esc(i.tipo)}</b><small>${esc(i.profe || '')} · ${esc(i.cuando)}</small>
      <span class="segs" aria-hidden="true">${Array.from({ length: segs }, (_, k) => `<i${k < llenos ? ' class="on"' : ''}></i>`).join('')}</span>
      <em>${i.suspendida ? 'Suspendida' : !i.libres ? 'Completa' : i.libres === 1 ? 'Queda 1 lugar' : `Quedan ${i.libres}`}</em></button>`;
  };

  document.getElementById('app').innerHTML = `
<header class="nav"><a class="logo" href="#top">${N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(logo)}</a>
  <nav aria-label="Secciones"><a href="#clases">Clases</a><a href="#planes">Planes</a><a href="#profes">Profes</a><a href="#donde">Dónde</a></nav>
  <button type="button" class="btn chico" data-prueba>Clase gratis</button></header>
<main id="top">
<section class="hero">
  <svg class="gigante" viewBox="0 -24 1000 354" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><text x="0" y="318" textLength="1000" lengthAdjust="spacingAndGlyphs">${esc(logo)}</text></svg>
  <div class="hero-f" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, 1400, 1500, true)}</div>
  <div class="hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1><p>${esc(P.texto || '')}</p>
    <button type="button" class="btn grande" data-prueba data-magnetico>Clase de prueba gratis</button></div>
</section>
<div class="cinta" aria-hidden="true"><svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice"><path class="banda" d="M-60 50C330 215 960 -25 1500 125"/><path id="curva" d="M-60 64C330 229 960 -11 1500 139" fill="none"/><text><textPath href="#curva">${esc(((D.cinta || '') + ' ').repeat(3))}</textPath></text></svg></div>

<section class="sec" id="clases">
  <div class="cab"><h2 data-revela>${esc(D.clasesTitulo || 'La semana')}</h2>
    <div class="filtros" role="group" aria-label="Filtrar por actividad"><button type="button" data-filtro="">Todas</button>${M.TIPOS.map(t => `<button type="button" data-filtro="${esc(t.nombre)}" style="--c:${esc(t.color || '#999')}">${esc(t.nombre)}</button>`).join('')}</div></div>
  <p class="paso" role="status" hidden>Tocá la clase que querés probar. Es gratis.</p>
  <div class="dias" role="group" aria-label="Elegir día">${DS.map(d => `<button type="button" data-dia="${d}">${esc(M.nombreDia(d).slice(0, 3))}</button>`).join('')}</div>
  <div class="semana" style="--n:${DS.length}" id="semana"></div>
</section>

<section class="sec planes" id="planes">
  <div class="cab"><h2 data-revela>${esc(D.planesTitulo || 'Planes')}</h2>
    ${M.PER.length > 1 ? `<div class="periodo" role="group" aria-label="Forma de pago">${M.PER.map(p => `<button type="button" data-per="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}</div>
  <div class="plan-lista">${M.PL.map((p, i) => `<article class="plan${p.destacado ? ' dest' : ''}"><h3>${esc(p.nombre)}</h3>
    <div class="plan-t"><p>${esc(p.texto || '')}</p><ul>${(p.incluye || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="plan-p"><p><b data-plan-precio="${i}"></b> <span>por mes</span></p><small data-plan-total="${i}"></small><em data-plan-ahorro="${i}"></em></div>
    <button type="button" class="btn linea" data-plan="${i}">Quiero este</button></article>`).join('')}</div>
</section>

<section class="sec" id="profes"><div class="cab"><h2 data-revela>${esc(D.profesTitulo || 'Los profes')}</h2></div>
  <div class="profes">${M.PR.map(p => `<figure><div class="pf" data-paralaje-img="0.07">${foto(p.foto, p.nombre, 700, 900)}</div><figcaption><h3>${esc(p.nombre)}</h3><p>${esc(p.especialidad || '')}</p><ul>${M.resumenProfe(p.nombre).map(h => `<li>${esc(h)}</li>`).join('')}</ul></figcaption></figure>`).join('')}</div></section>

<section class="sec donde" id="donde">
  <div><h2 data-revela>${esc(N.zona || 'Dónde estamos')}</h2><p class="dir">${esc(D.direccion || '')}</p>
    <div class="acts">${M.mapa ? `<a class="btn" href="${esc(M.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="btn linea" href="${M.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${M.ig ? `<a class="lnk" href="https://www.instagram.com/${esc(M.ig)}/" target="_blank" rel="noopener">@${esc(M.ig)}</a>` : ''}</div></div>
  <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
  <div class="preg">${(D.preguntas || []).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
</section>
</main>
<footer class="pie"><p class="pie-g" data-estira aria-hidden="true"><svg viewBox="0 -46 1000 372"><text x="0" y="292" textLength="1000" lengthAdjust="spacingAndGlyphs">${esc(logo)}</text></svg></p><p class="pie-l">© ${new Date().getFullYear()} ${esc(nombre)} · ${esc(D.direccion || '')}</p></footer>
<button type="button" class="btn flota" data-prueba>Clase de prueba gratis</button>
<dialog class="ficha" aria-labelledby="fT"><div class="ficha-c"><button type="button" class="x" aria-label="Cerrar">×</button>
  <div class="ficha-d"><p class="f-hora" id="fH"></p><h3 id="fT"></h3><p id="fS"></p>
    <div class="modo" role="group" aria-label="Tipo de reserva"><button type="button" data-modo="prueba">Primera vez (gratis)</button><button type="button" data-modo="socio">Ya soy socio</button></div></div>
  <div id="reserva"></div></div></dialog>`;

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const dlg = $('.ficha'), paso = $('.paso');
  let actual = null, modo = 'prueba';

  const filtro = M.filtros($('#clases'), () => pintarDias());
  function pintarSemana() {
    const L = M.proximas();
    $('#semana').innerHTML = DS.map(d => `<div class="col${d === M.hoyDia ? ' hoy' : ''}" data-col="${d}"><h3>${esc(M.nombreDia(d))}</h3>${L.filter(i => i.dia === d).sort((a, b) => Gym.aMin(a.hora) - Gym.aMin(b.hora)).map(bloque).join('')}<p class="nada" hidden>Sin clases de eso.</p></div>`).join('');
    filtro.pintar();
  }
  function pintarDias() {
    $$('[data-dia]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dia === diaVer));
    $$('.col').forEach(c => { c.classList.toggle('ver', c.dataset.col === diaVer); c.querySelector('.nada').hidden = !!c.querySelector('.cl:not([hidden])') });
  }
  pintarSemana();

  function formulario() {
    $$('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === modo));
    M.formulario($('#reserva'), actual, { prueba: modo === 'prueba', alReservar: () => { $('.modo').hidden = true; pintarSemana() }, alCambiar: pintarSemana });
  }
  function abrir(id) {
    const i = M.instancia(id); if (!i) return;
    actual = id; modo = 'prueba';
    $('#fH').textContent = i.hora; $('#fT').textContent = i.tipo;
    $('#fS').textContent = `${Gym.fechaTexto(i.date)}${i.profe ? ' · con ' + i.profe : ''} · ${i.libres === 1 ? 'queda 1 lugar' : 'quedan ' + i.libres + ' lugares'}`;
    $('.modo').hidden = false; formulario();
    dlg.showModal(); paso.hidden = true;
  }
  const cerrar = () => { dlg.close(); pintarSemana() };
  dlg.querySelector('.x').onclick = cerrar;
  dlg.addEventListener('click', e => { if (e.target === dlg) cerrar() });
  dlg.addEventListener('cancel', e => { e.preventDefault(); cerrar() });

  document.addEventListener('click', e => {
    const c = e.target.closest('[data-clase]'), d = e.target.closest('[data-dia]'), m = e.target.closest('[data-modo]'), p = e.target.closest('[data-prueba]');
    if (c) abrir(c.dataset.clase);
    if (d) { diaVer = d.dataset.dia; pintarDias() }
    if (m) { modo = m.dataset.modo; formulario() }
    if (p) { paso.hidden = false; $('#clases').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  });
  M.planes($('#planes'));
  M.carrusel($('.plan-lista'));
  M.escuchar(pintarSemana);

  /* la cinta entra cuando se ve; el botón flotante se esconde en la portada y en el pie */
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('entra'))).observe($('.cinta'));
  const ocultan = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? ocultan.add(e.target) : ocultan.delete(e.target)); $('.flota').classList.toggle('on', !ocultan.size) });
  [$('.hero'), $('#clases'), $('.pie')].forEach(el => io.observe(el));
})();
