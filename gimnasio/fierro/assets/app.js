/* Diseño "Fierro" (demo gimnasio, SIN turnos ni panel). Arma la página con datos.js.
   Firma: una barra que se carga con discos según el plan, y "¿a qué hora podés?".
   La clase de prueba y los planes salen directo por WhatsApp. */
(() => {
  document.documentElement.classList.add('js');
  const M = Gym.motor(), { D, N, nombre } = M, { esc, foto } = Gym;
  Gym.colores(D);
  document.title = (D.seo || {}).titulo || nombre;
  const P = D.portada || {}, logo = N.logoTexto || nombre, DS = M.diasConClase(), Z = D.zonas || [];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* discos de un lado de la barra: el más grande pegado al medio */
  const discos = [[250, 34], [210, 30], [170, 26]];
  const lado = s => discos.map(([alto, ancho], k) => {
    const x = 400 + s * (190 + discos.slice(0, k).reduce((a, d) => a + d[1] + 6, 0));
    return `<g class="disco" data-disco="${k}" style="--s:${s}"><rect x="${s > 0 ? x : x - ancho}" y="${150 - alto / 2}" width="${ancho}" height="${alto}" rx="9"/></g>`;
  }).join('');

  document.getElementById('app').innerHTML = `
<header class="nav"><a class="logo" href="#top">${N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(logo)}</a>
  <nav aria-label="Secciones"><a href="#horarios">Horarios</a><a href="#planes">Planes</a><a href="#adentro">La sala</a><a href="#profes">Profes</a></nav>
  <button type="button" class="btn chico" data-prueba>Probar gratis</button></header>
<main id="top">
<section class="hero">
  <svg class="gigante" viewBox="0 0 1000 340" aria-hidden="true"><text x="0" y="322" textLength="1000" lengthAdjust="spacingAndGlyphs">${esc(logo)}</text></svg>
  <div class="hg"><div class="hf" data-paralaje-img="0.08">${foto(P.foto, P.fotoTexto, 1200, 900, true)}</div>
    <div class="ht"><h1 data-revela>${esc(P.titulo || nombre)}</h1><p>${esc(P.texto || '')}</p><button type="button" class="btn" data-prueba data-magnetico>Clase de prueba gratis</button></div></div>
</section>

<section class="sec negro" id="horarios"><h2 data-revela>${esc(D.horaTitulo || '¿A qué hora podés?')}</h2>
  <p class="paso" role="status" hidden>Elegí la hora y tocá un día: se abre WhatsApp con esa clase.</p>
  <div class="filtros" role="group" aria-label="Filtrar por actividad"><button type="button" data-filtro="">Todo</button>${M.TIPOS.map(t => `<button type="button" data-filtro="${esc(t.nombre)}">${esc(t.nombre)}</button>`).join('')}</div>
  <div class="horas" role="group" aria-label="Elegir hora"></div>
  <div class="a-esa" aria-live="polite"></div>
</section>

<section class="sec" id="planes"><h2 data-revela>${esc(D.barraTitulo || 'Planes')}</h2>
  <div class="barra" aria-hidden="true"><svg viewBox="0 0 800 300"><rect class="eje" x="20" y="141" width="760" height="18" rx="5"/><rect class="tope" x="196" y="126" width="14" height="48"/><rect class="tope" x="590" y="126" width="14" height="48"/>${lado(-1)}${lado(1)}<text class="kg" x="400" y="112"></text></svg></div>
  ${M.PER.length > 1 ? `<div class="periodo" role="group" aria-label="Forma de pago">${M.PER.map(p => `<button type="button" data-per="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}
  <div class="planes">${M.PL.map((p, i) => `<article data-fila="${i}"><button type="button" class="cargar" data-cargar="${i}"><b>${esc(p.nombre)}</b><span class="num"><strong data-plan-precio="${i}"></strong> por mes</span></button>
    <div class="det"><p>${esc(p.texto || '')}</p><ul>${(p.incluye || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="aho"><em data-plan-ahorro="${i}"></em><small data-plan-total="${i}"></small></p><button type="button" class="btn" data-plan="${i}">Lo quiero</button></div></article>`).join('')}</div></section>

${Z.length ? `<section class="sec negro" id="adentro"><h2 data-revela>${esc(D.zonasTitulo || 'La sala')}</h2>
  <div class="zonas">${Z.map((z, i) => `<article class="${i ? '' : 'abierta'}"><button type="button" data-zona="${i}" aria-expanded="${!i}">${esc(z.nombre)}</button><div class="zc"><div><p>${esc(z.texto || '')}</p><figure>${foto(z.foto, z.nombre, 1200, 600)}</figure></div></div></article>`).join('')}</div></section>` : ''}

<section class="sec" id="profes"><h2 data-revela>${esc(D.profesTitulo || 'Profes')}</h2>
  <div class="profes">${M.PR.map(p => `<article><div class="pf">${foto(p.foto, p.nombre, 700, 800)}</div><h3>${esc(p.nombre)}</h3><p class="esp">${esc(p.especialidad || '')}</p><p>${esc(p.bio || '')}</p><small>${M.resumenProfe(p.nombre).map(esc).join(' · ')}</small></article>`).join('')}</div></section>

<section class="sec donde" id="donde">
  <div><h2 data-revela>${esc(N.zona || 'Dónde')}</h2><p class="dir">${esc(D.direccion || '')}</p>
    <div class="acts">${M.mapa ? `<a class="btn" href="${esc(M.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="btn linea" href="${M.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${M.ig ? `<a class="lnk" href="https://www.instagram.com/${esc(M.ig)}/" target="_blank" rel="noopener">@${esc(M.ig)}</a>` : ''}</div>
    <dl>${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl></div>
  <div class="preg">${(D.preguntas || []).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
</section>
</main>
<footer class="pie"><p class="pie-t" data-estira>${esc(logo)}</p><button type="button" class="btn" data-prueba>Quiero probar una clase</button><p class="pie-l">© ${new Date().getFullYear()} ${esc(nombre)} · ${esc(D.direccion || '')}</p></footer>`;

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* ---------- la barra ---------- */
  let plan = Math.max(0, M.PL.findIndex(p => p.destacado));
  function cargar(i) {
    plan = i;
    $$('.disco').forEach(g => g.classList.toggle('puesto', +g.dataset.disco <= Math.min(i, discos.length - 1)));
    $$('[data-fila]').forEach(a => { const on = +a.dataset.fila === i; a.classList.toggle('on', on); a.querySelector('.cargar').setAttribute('aria-pressed', on) });
    $('.kg').textContent = M.PL[i].nombre.toUpperCase();
  }
  cargar(plan);
  M.planes($('#planes'));
  M.carrusel($('.planes'), { alCambiar: cargar });

  /* ---------- ¿a qué hora podés? ---------- */
  let filtro = '', hora = '19:00';
  function pintar() {
    const L = M.CL.filter(c => !filtro || c.tipo === filtro), horas = [...new Set(L.map(c => c.hora))].sort();
    if (!horas.includes(hora)) hora = horas.find(h => h >= hora) || horas[0];
    $$('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === filtro));
    $('.horas').innerHTML = horas.map(h => `<button type="button" data-hora="${esc(h)}" aria-pressed="${h === hora}">${esc(h)}</button>`).join('');
    /* la hora elegida queda a la vista en la tira */
    const sel = $('.horas [aria-pressed="true"]'), tira = $('.horas'); if (sel) tira.scrollLeft = sel.offsetLeft - (tira.clientWidth - sel.offsetWidth) / 2;
    const aca = L.filter(c => c.hora === hora);
    $('.a-esa').innerHTML = `<p class="reloj-g" aria-hidden="true">${esc(hora)}</p><ul>${M.TIPOS.filter(t => aca.some(c => c.tipo === t.nombre)).map(t => {
      const K = aca.filter(c => c.tipo === t.nombre).sort((a, b) => DS.indexOf(a.dia) - DS.indexOf(b.dia)), quien = [...new Set(K.map(c => c.profe).filter(Boolean))];
      return `<li style="--c:${esc(t.color || '')}"><h3>${esc(t.nombre)}</h3><p>${K[0].min} min${quien.length ? ' · con ' + esc(quien.join(' y ')) : ''}</p><div>${K.map(c => `<button type="button" data-ver="${esc(c.id)}" data-tipo="${esc(c.tipo)}" aria-label="Ir a probar ${esc(c.tipo)} el ${esc(M.nombreDia(c.dia))} a las ${esc(c.hora)}">${esc(M.nombreDia(c.dia).slice(0, 3))}</button>`).join('')}</div></li>`;
    }).join('')}</ul>`;
  }
  pintar();

  document.addEventListener('click', e => {
    const x = s => e.target.closest(s);
    if (x('[data-ver]')) { const c = M.CL.find(y => y.id === x('[data-ver]').dataset.ver); if (c) window.open(M.waClase(c), '_blank', 'noopener'); return }
    if (x('[data-cargar]')) cargar(+x('[data-cargar]').dataset.cargar);
    if (x('[data-filtro]')) { filtro = x('[data-filtro]').dataset.filtro; pintar() }
    if (x('[data-hora]')) {
      hora = x('[data-hora]').dataset.hora; pintar();
      $(`[data-hora="${hora}"]`).focus({ preventScroll: true });
    }
    if (x('[data-zona]')) { const i = +x('[data-zona]').dataset.zona; $$('.zonas article').forEach((a, k) => { a.classList.toggle('abierta', k === i); a.querySelector('button').setAttribute('aria-expanded', k === i) }) }
    if (x('[data-prueba]')) { $('.paso').hidden = false; $('#horarios').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
  });
})();
