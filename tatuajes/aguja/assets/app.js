/* Plantilla "lavadero" de Medida Web: arma la página con datos.js.
   Firma: elegís tu vehículo (dibujado) y el lavado en una tabla de precios vehículo × lavado que se ilumina,
   y sacás turno en el mismo lugar. Guarda en el panel con assets/reserva.js. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Estilo', profesional: 'Tatuador' }, alCambiar: () => pintar() });
  const { D, esc, plata, SV, EX, DIASL, CORTO } = M;
  const N = D.negocio || {}, P = D.portada || {}, VE = D.vehiculos || [];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Estudio de tatuajes';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  /* íconos de zona: mini silueta con la zona marcada (mismas formas que la silueta de la plantilla tatuajes) */
  const F = {
    torso: 'M 88 63 C 80 67 70 69 65 76 C 61 83 63 93 68 101 C 71 116 74 132 76 150 C 76 164 71 178 70 194 C 70 202 72 208 74 213 L 126 213 C 128 208 130 202 130 194 C 129 178 124 164 124 150 C 126 132 129 116 132 101 C 137 93 139 83 135 76 C 130 69 120 67 112 63 Z',
    cuello: 'M 91 50 C 92 56 92 60 88 64 L 112 64 C 108 60 108 56 109 50 Z',
    brazo: 'M 66 77 C 58 79 54 88 53 98 C 51 114 51 132 52 150 L 65 150 C 66 133 68 117 70 104 C 71 93 71 83 66 77 Z',
    hombro: 'M 58 80 C 62 74 72 72 79 75 C 78 84 73 92 64 96 C 57 95 55 86 58 80 Z',
    antebrazo: 'M 52 152 C 50 170 47 190 46 210 L 57 212 C 59 194 62 172 65 152 Z',
    muneca: 'M 48 190 L 59.5 192 L 57 212 L 46 210 Z',
    mano: 'M 46 212 C 42 220 40 232 43 244 C 46 249 52 249 54 243 C 56 233 57 222 57 213 Z',
    muslo: 'M 74 211 C 72 237 74 263 78 290 L 98 290 C 99 264 100 238 100 213 Z',
    pantorrilla: 'M 78 292 C 75 316 77 344 80 372 L 94 372 C 96 344 99 316 98 292 Z',
    tobillo: 'M 80 374 L 80 391 C 75 397 75 404 82 406 L 96 406 C 98 400 96 392 94 386 L 94 374 Z',
    pecho: 'M 68 82 C 80 75 120 75 132 82 L 131 108 C 117 116 83 116 69 108 Z',
    costillas: 'M 69 110 C 78 114 88 116 99 117 L 99 150 L 76 150 C 74 136 72 122 69 110 Z',
    espalda: 'M 67 80 C 80 73 120 73 133 80 L 130 128 C 126 156 128 182 129 206 L 71 206 C 72 182 74 156 70 128 Z'
  };
  const espejo = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${+(200 - x).toFixed(1)} ${y}`);
  const ARR = '22 2 156 222', ABA = '22 196 156 216';
  const ZONA = { muneca: ['muneca', ARR], antebrazo: ['antebrazo', ARR], brazo: ['brazo', ARR], hombro: ['hombro', ARR], pecho: ['pecho', ARR], costillas: ['costillas', ARR],
    espalda: ['espalda', ARR], cuello: ['cuello', ARR], mano: ['mano', ARR], pierna: ['muslo pantorrilla', ABA], muslo: ['muslo', ABA], pantorrilla: ['pantorrilla', ABA], tobillo: ['tobillo', ABA] };
  const cuerpo = ['torso', 'brazo', 'antebrazo', 'mano', 'muslo', 'pantorrilla', 'tobillo'].map(k => k === 'torso' ? `<path d="${F[k]}"/>` : `<path d="${F[k]}"/><path d="${espejo(F[k])}"/>`).join('') + '<ellipse cx="100" cy="31" rx="17" ry="21"/>' + `<path d="${F.cuello}"/>`;
  const ico = t => { const z = ZONA[t] || ZONA.antebrazo; return `<svg viewBox="${z[1]}" aria-hidden="true"><g class="zc">${cuerpo}</g><g class="zm">${z[0].split(' ').map(k => `<path d="${F[k]}"/>`).join('')}</g></svg>` };

  /* dibujos de muestra de cada estilo (se elige con "muestra" en datos.js, o una "foto" propia del estilo) */
  const MU = {
    fineline: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.3"><path d="M26 104 C 66 96 112 74 172 20"/><path d="M58 96 C 50 80 58 68 70 70 C 74 82 68 92 58 96 Z"/><path d="M88 84 C 84 66 94 58 106 62 C 108 74 100 82 88 84 Z"/><path d="M118 66 C 118 50 130 44 140 50 C 138 62 130 68 118 66 Z"/><path d="M146 46 C 150 32 162 30 168 36 C 164 46 156 50 146 46 Z"/><path d="M76 98 C 80 110 92 112 100 104 C 96 96 86 94 76 98 Z"/><path d="M122 80 C 130 90 142 90 148 82 C 142 74 130 74 122 80 Z"/></g><g fill="currentColor"><circle cx="48" cy="56" r="1.6"/><circle cx="40" cy="44" r="1.2"/><circle cx="160" cy="84" r="1.6"/><circle cx="172" cy="96" r="1.2"/></g>',
    blackwork: '<g fill="none" stroke="currentColor"><circle cx="100" cy="60" r="38" stroke-width="3"/><circle cx="100" cy="60" r="27" stroke-width="1.2" stroke-dasharray="2 4"/></g><g fill="currentColor">' + [0,1,2,3,4,5,6,7].map(k => `<path d="M100 8 L109 28 L91 28 Z" transform="rotate(${k * 45} 100 60)"/>`).join('') + '<circle cx="100" cy="60" r="13"/></g><circle cx="100" cy="60" r="5" fill="var(--card)"/>',
    realismo: '<defs><radialGradient id="mrIris" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--acc)"/><stop offset=".7" style="stop-color:#6b4a1c"/><stop offset="1" style="stop-color:#1a120a"/></radialGradient></defs><path d="M24 62 C 58 18 142 18 176 62 C 142 106 58 106 24 62 Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M34 50 C 66 8 134 8 166 50" fill="none" stroke="currentColor" stroke-width=".9" opacity=".6"/><circle cx="100" cy="62" r="27" fill="url(#mrIris)"/><circle cx="100" cy="62" r="11" fill="#0a0705"/><circle cx="91" cy="52" r="5" fill="#fff" opacity=".85"/><g stroke="currentColor" stroke-width=".7" opacity=".5">' + [0,1,2,3,4,5,6,7,8,9,10,11].map(k => `<line x1="100" y1="62" x2="100" y2="38" transform="rotate(${k * 30} 100 62)"/>`).join('') + '</g>',
    color: '<g stroke="#1b1410" stroke-width="2.4" stroke-linejoin="round">' + ['#e0463a','#f08a2b','#e0463a','#f08a2b','#e0463a'].map((c, k) => `<ellipse cx="100" cy="34" rx="15" ry="24" fill="${c}" transform="rotate(${k * 72} 100 60)"/>`).join('') + '<circle cx="100" cy="60" r="10" fill="#f2c94c"/><path d="M52 98 C 40 86 44 74 58 74 C 64 84 62 94 52 98 Z" fill="#2fa39a"/><path d="M148 98 C 160 86 156 74 142 74 C 136 84 138 94 148 98 Z" fill="#2fa39a"/></g>'
  };
  const claveMu = s => s.muestra && MU[s.muestra] ? s.muestra : /real/i.test(s.nombre) ? 'realismo' : /black|negro|ornam|geom/i.test(s.nombre) ? 'blackwork' : /color/i.test(s.nombre) ? 'color' : 'fineline';
  const muestra = s => s.foto ? `<img src="${esc(s.foto)}" alt="" loading="lazy" onerror="this.remove()">` : `<svg viewBox="0 0 200 120" aria-hidden="true">${MU[claveMu(s)]}</svg>`;
  const precioDe = (s, v) => s.porVehiculo ? s.porVehiculo[v] : s.precio;
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><a class="btn sm" href="#precios">Reservar sesión</a></div></header>
<main id="top">
<section class="hero"><div class="hero-f ph" data-paralaje-img="0.12">${foto(P.foto, P.fotoTexto, true)}</div><div class="burbujas" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
  <div class="wrap hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1>${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}<a class="btn" href="#precios">Ver precio de mi tatuaje</a></div></section>

<section class="sec" id="precios"><div class="wrap">
  <h2 data-revela>Armá tu tatuaje</h2>
  <p class="paso"><b>1</b> ¿Dónde te lo hacés?</p>
  <div class="vehiculos" role="radiogroup" aria-label="Zona del cuerpo">${VE.map((v, i) => `<button type="button" role="radio" data-v="${esc(v[0])}" aria-checked="${i === 1}">${ico(v[1])}<span>${esc(v[0])}</span></button>`).join('')}</div>
  <p class="paso"><b>2</b> ¿Qué estilo?</p>
  <div class="estilos" role="group" aria-label="Estilo de tatuaje">${SV.map(s => `<button type="button" class="est${s.destacado ? ' dest' : ''}" data-s="${s.i}" aria-pressed="false">
    <span class="e-v">${muestra(s)}</span>
    <span class="e-t"><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')}</small><em>${esc(s.duracion || '')}</em></span>
    <span class="e-p"></span></button>`).join('')}
  </div>
  <p class="mx-aviso"><b>Precios orientativos.</b> ${esc(D.precioAviso || 'El precio final lo cerramos al ver tu idea: depende del tamaño y el detalle.')}</p>
  <div class="turno" id="turno">
    <div class="tu-res" id="tuRes"></div>
    <div class="tu-g">
      <div><p class="et">Día</p><div class="dias desvanece" id="dias"></div><p class="et">Hora</p><div class="hrs" id="hrs"></div></div>
      <div>${EX.length ? `<p class="et">Sumale</p><div class="ex">${EX.map((x, i) => `<label><input type="checkbox" value="${i}"><span>${esc(x.nombre)}</span><em>+ ${plata(x.precio)}</em></label>`).join('')}</div>` : ''}
        <div id="refs" class="tu-refs"></div>
        <div class="dos"><div class="campo"><label for="cn">Nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
        <div class="campo"><label for="pa">Tu idea en pocas palabras (opcional)</label><input id="pa" autocomplete="off" placeholder="Ej: una golondrina chiquita en negro" maxlength="80"></div>
        <button class="btn" type="button" id="confirmar" disabled>Elegí el estilo</button>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}</div>
    </div>
  </div>
</div></section>

${(D.opiniones || []).length ? `<section class="sec opiniones"><div class="wrap"><h2 data-revela>${esc(D.opinionesTitulo || 'Lo que dicen')}</h2><div class="op-g">${D.opiniones.map(o => `<figure class="op"><p class="op-e" aria-label="${o.estrellas || 5} de 5">${'★'.repeat(o.estrellas || 5)}</p><blockquote>${esc(o.texto)}</blockquote><figcaption><b>${esc(o.nombre)}</b>${o.detalle ? ` · ${esc(o.detalle)}` : ''}</figcaption></figure>`).join('')}</div></div></section>` : ''}
<section class="fotos">${(D.fotos || []).map(f => `<div class="ph">${foto(f, 'Trabajo del estudio')}</div>`).join('')}</section>
</main>
<footer class="pie"><div class="wrap pie-g"><div><span class="logo">${logo}</span>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}</div><dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
  <div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <p class="pie-c">© ${new Date().getFullYear()} ${esc(nombre)}</p></footer>`;

  const REF = TatuExtras.referencias($('#refs'));
  const st = { v: (VE[1] || VE[0])[0], s: null, d: null, h: null, ex: [] };
  const svc = () => { const s = SV[st.s]; return s && s.porVehiculo ? { ...s, precio: s.porVehiculo[st.v] } : s };
  function pintar() {
    $$('[data-v]').forEach(b => b.setAttribute('aria-checked', b.dataset.v === st.v));
    if (st.s != null && !precioDe(SV[st.s], st.v)) st.s = null;
    $$('.est').forEach(c => { const p = precioDe(SV[+c.dataset.s], st.v); c.disabled = !p; c.setAttribute('aria-pressed', +c.dataset.s === st.s);
      c.querySelector('.e-p').innerHTML = p ? `<small>en ${esc(st.v.toLowerCase())}</small>${plata(p)}` : `<small>No se hace en ${esc(st.v.toLowerCase())}</small>` });
    const t = $('#turno'); t.classList.toggle('abierto', st.s != null);
    if (st.s == null) { $('#tuRes').innerHTML = '<p class="mut">Elegí la zona y el estilo para ver el precio y sacar turno.</p>'; $('#dias').innerHTML = ''; $('#hrs').innerHTML = ''; return revisar() }
    const s = svc(), extra = st.ex.reduce((a, i) => a + (+EX[i].precio || 0), 0);
    $('#tuRes').innerHTML = `<div class="tr-v">${ico((VE.find(v => v[0] === st.v) || [, 'antebrazo'])[1])}</div><div><b>${esc(s.nombre)}</b><span>${esc(st.v)} · ${esc(s.duracion || '')}</span></div><p class="tr-p">${plata(s.precio + extra)}</p>`;
    if (st.d == null || !M.horasLibres(DIASL[st.d], s, -1).length) { const p = M.proximoLibre(s, -1); st.d = p ? DIASL.findIndex(x => +x === +p.d) : 0 }
    $('#dias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, -1).length; return `<button type="button" data-d="${i}" data-f="${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled title="Sin lugar"'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></button>` }).join('');
    const hs = M.horasLibres(DIASL[st.d], s, -1); if (!hs.includes(st.h)) st.h = null;
    $('#hrs').innerHTML = hs.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('') || '<p class="mut">Sin lugar ese día.</p>';
    revisar();
  }
  function revisar() { const b = $('#confirmar'), f = st.s == null ? 'Elegí el estilo' : !st.h ? 'Elegí la hora' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : ''; b.disabled = !!f; b.textContent = f || `Reservar sesión · ${st.h} h` }
  const sec = $('#precios');
  sec.addEventListener('click', e => {
    const v = e.target.closest('[data-v]'), c = e.target.closest('.est'), d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]');
    if (v) { st.v = v.dataset.v; pintar() }
    if (c) { st.s = +c.dataset.s; st.h = null; pintar(); if (matchMedia('(max-width: 760px)').matches) $('#turno').scrollIntoView({ block: 'start' }) }
    if (d) { st.d = +d.dataset.d; st.h = null; pintar() } if (h) { st.h = h.dataset.h; pintar() }
    if (e.target.closest('#confirmar')) {
      const pa = $('#pa').value.trim();
      const r = M.confirmar({ s: svc(), pi: -1, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, extras: st.ex, refs: REF.fotos(), nota: `Zona: ${st.v}${pa ? ' · Idea: ' + pa : ''}` });
      if (!r) { st.h = null; pintar(); return }
      Reserva.comprobante($('#turno'), r, M, { otro: () => location.reload() });
    }
  });
  sec.addEventListener('change', e => { if (e.target.closest('.ex')) { st.ex = $$('.ex input:checked').map(x => +x.value); pintar() } });
  sec.addEventListener('input', e => { if (['cn', 'ct'].includes(e.target.id)) revisar() });
  pintar(); TatuExtras.ponerInfo();
  window.__brillo = { M, st };
})();
