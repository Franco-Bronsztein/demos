/* Diseño "Cadencia" (demo gimnasio, SIN turnos ni panel). Arma la página con datos.js.
   Firma: la clase de spinning dibujada como una montaña minuto a minuto, que se puede recorrer.
   La clase de prueba y los planes salen directo por WhatsApp. */
(() => {
  document.documentElement.classList.add('js');
  const M = Gym.motor(), { D, N, nombre } = M, { esc, foto } = Gym;
  Gym.colores(D);
  document.title = (D.seo || {}).titulo || nombre;
  const P = D.portada || {}, logo = N.logoTexto || nombre, DS = M.diasConClase(), V = D.vuelta || [], SA = D.salas || [];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = V.reduce((a, b) => a + (+b.minutos || 0), 0);
  /* una barra por minuto, con un poco de relieve dentro del bloque */
  const min = V.flatMap((b, i) => Array.from({ length: +b.minutos || 0 }, (_, k) => ({ i, h: Math.max(1, Math.min(10, +b.intensidad + [0, .5, -.3, .8, -.6][(k + i) % 5])) })));

  document.getElementById('app').innerHTML = `
<header class="nav"><a class="logo" href="#top">${N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(logo)}</a>
  <nav aria-label="Secciones"><a href="#vuelta">La clase</a><a href="#clases">Horarios</a><a href="#planes">Planes</a><a href="#profes">Profes</a></nav>
  <button type="button" class="btn chico" data-prueba>Probar gratis</button></header>
<main id="top">
<section class="hero">
  <div class="hf" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, 1600, 1000, true)}</div>
  <div class="ht"><h1 data-revela>${esc(P.titulo || nombre)}</h1><p>${esc(P.texto || '')}</p>
    <button type="button" class="btn" data-prueba data-magnetico>Clase de prueba gratis</button></div>
  <svg class="gigante" viewBox="0 0 1000 190" aria-hidden="true"><text x="4" y="180" textLength="968" lengthAdjust="spacingAndGlyphs">${esc(logo)}</text></svg>
</section>

${V.length ? `<section class="sec" id="vuelta"><h2 data-revela>${esc(D.vueltaTitulo || 'La clase')}</h2>
  <div class="monte" aria-hidden="true">${min.map((m, k) => `<i data-min="${k}" data-b="${m.i}" style="--h:${m.h * 10}%;--k:${k}"></i>`).join('')}</div>
  <p class="eje" aria-hidden="true"><span>0'</span><span>${Math.round(total / 2)}'</span><span>${total}'</span></p>
  <div class="tramos" role="group" aria-label="Partes de la clase">${V.map((b, i) => `<button type="button" data-tramo="${i}" style="flex-grow:${+b.minutos || 1}">${esc(b.nombre)}</button>`).join('')}</div>
  <div class="cuenta"><p class="c-min"><b></b><span>minutos</span></p><div aria-live="polite"><h3></h3><p class="c-nota"></p></div><button type="button" class="btn linea" data-recorrer>Recorrer la clase</button></div>
</section>` : ''}

<section class="sec" id="clases"><h2 data-revela>${esc(D.clasesTitulo || 'Horarios')}</h2>
  <p class="paso" role="status" hidden>Tocá "Ir a probar" en la que te sirva: se abre WhatsApp con tu clase.</p>
  <div class="dias" role="group" aria-label="Elegir día">${DS.map(d => `<button type="button" data-dia="${d}">${esc(M.nombreDia(d).slice(0, 3))}</button>`).join('')}</div>
  <div class="filtros" role="group" aria-label="Filtrar por actividad"><button type="button" data-filtro="">Todo</button>${M.TIPOS.map(t => `<button type="button" data-filtro="${esc(t.nombre)}">${esc(t.nombre)}</button>`).join('')}</div>
  <ol class="tiras-h"></ol>
</section>

${SA.length ? `<section class="salas" aria-label="${esc(D.salasTitulo || 'Salas')}"><h2 data-revela>${esc(D.salasTitulo || 'Las salas')}</h2><div>${SA.map((s, i) => `<article>${foto(s.foto, s.nombre, 1100, 900)}<div class="st"><h3>${esc(s.nombre)}</h3><p>${esc(s.texto || '')}</p><ul>${(s.items || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></article>`).join('')}</div></section>` : ''}

<section class="sec" id="planes"><h2 data-revela>${esc(D.planesTitulo || 'Planes')}</h2>
  ${M.PER.length > 1 ? `<div class="periodo" role="group" aria-label="Forma de pago">${M.PER.map(p => `<button type="button" data-per="${p[0]}">${p[1]}</button>`).join('')}</div>` : ''}
  <div class="planes">${M.PL.map((p, i) => `<article class="${p.destacado ? 'des' : ''}"><div><h3>${esc(p.nombre)}</h3><p>${esc(p.texto || '')}</p><ul>${(p.incluye || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="num"><b data-plan-precio="${i}"></b> <span>por mes</span></p><small data-plan-total="${i}"></small><em data-plan-ahorro="${i}"></em><button type="button" class="btn" data-plan="${i}">Lo quiero</button></div></article>`).join('')}</div></section>

<section class="sec" id="profes"><h2 data-revela>${esc(D.profesTitulo || 'Profes')}</h2>
  <div class="rueda" tabindex="0" aria-label="Profes, deslizá para ver más">${M.PR.map(p => `<figure>${foto(p.foto, p.nombre, 700, 900)}<figcaption><b>${esc(p.nombre)}</b><span>${esc(p.especialidad || '')}</span><p>${esc(p.bio || '')}</p><small>${M.resumenProfe(p.nombre).map(esc).join(' · ')}</small></figcaption></figure>`).join('')}</div></section>

<section class="sec donde" id="donde">
  <div><h2 data-revela>${esc(N.zona || 'Dónde')}</h2><p class="dir">${esc(D.direccion || '')}</p>
    <div class="acts">${M.mapa ? `<a class="btn" href="${esc(M.mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="btn linea" href="${M.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${M.ig ? `<a class="lnk" href="https://www.instagram.com/${esc(M.ig)}/" target="_blank" rel="noopener">@${esc(M.ig)}</a>` : ''}</div>
    <dl>${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl></div>
  <div class="preg">${(D.preguntas || []).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
</section>
</main>
<footer class="pie"><p class="pie-t" data-estira>${esc(logo)}</p><button type="button" class="btn" data-prueba>Quiero probar una clase</button><p class="pie-l">© ${new Date().getFullYear()} ${esc(nombre)} · ${esc(D.direccion || '')}</p></footer>`;

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* ---------- la montaña ---------- */
  let reloj = 0;
  const tramo = i => {
    $$('[data-tramo]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tramo === i));
    $$('.monte i').forEach(e => e.classList.toggle('on', +e.dataset.b === i));
    $('.c-min b').textContent = V[i].minutos; $('.cuenta h3').textContent = V[i].nombre; $('.c-nota').textContent = V[i].nota || '';
  };
  const frenar = () => { clearInterval(reloj); reloj = 0; const b = $('[data-recorrer]'); if (b) b.textContent = 'Recorrer la clase' };
  const recorrer = () => {
    if (reloj) return frenar();
    let i = 0; tramo(0); $('[data-recorrer]').textContent = 'Frenar';
    reloj = setInterval(() => { if (++i >= V.length) return frenar(); tramo(i) }, 1800);
  };
  if (V.length) tramo(0);

  /* ---------- horarios ---------- */
  let dia = DS.includes(M.hoyDia) ? M.hoyDia : DS[0], filtro = '';
  function pintar() {
    $$('[data-dia]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dia === dia));
    $$('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === filtro));
    const L = M.CL.filter(c => c.dia === dia && (!filtro || c.tipo === filtro)).sort((a, b) => a.hora.localeCompare(b.hora));
    $('.tiras-h').innerHTML = L.map((c, k) => `<li style="--c:${esc(M.tipo(c.tipo).color || '')};--k:${k}"><time>${esc(c.hora)}</time><div><b>${esc(c.tipo)}</b><span>${c.min} min${c.profe ? ' · ' + esc(c.profe) : ''}</span></div><button type="button" class="btn chico" data-ver="${esc(c.id)}" data-tipo="${esc(c.tipo)}">Ir a probar</button></li>`).join('') || '<li class="vacio">Ese día no hay de eso.</li>';
  }
  pintar();
  M.planes($('#planes'));
  M.carrusel($('.planes'));

  document.addEventListener('click', e => {
    const x = s => e.target.closest(s);
    if (x('[data-ver]')) { const c = M.CL.find(y => y.id === x('[data-ver]').dataset.ver); if (c) window.open(M.waClase(c), '_blank', 'noopener'); return }
    if (x('[data-tramo]')) { frenar(); tramo(+x('[data-tramo]').dataset.tramo) }
    if (x('[data-min]')) { frenar(); tramo(+x('[data-min]').dataset.b) }
    if (x('[data-recorrer]')) recorrer();
    if (x('[data-dia]')) { dia = x('[data-dia]').dataset.dia; pintar() }
    if (x('[data-filtro]')) {
      filtro = x('[data-filtro]').dataset.filtro;
      if (filtro && !M.CL.some(c => c.tipo === filtro && c.dia === dia)) dia = DS.find(d => M.CL.some(c => c.tipo === filtro && c.dia === d)) || dia;
      pintar();
    }
    if (x('[data-prueba]')) { $('.paso').hidden = false; $('#clases').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
  });
})();
