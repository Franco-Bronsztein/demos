/* Diseño "Lazo" (pet shop) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: "Medí a tu perro": elegís bozal, collar o arnés, se marca en el dibujo qué medir, movés la cinta
   y te dice el talle; el catálogo se ordena y filtra con ese talle. Turno de baño con assets/reserva.js (panel)
   y la lista de la tienda con assets/tienda.js (consulta por WhatsApp, queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Servicio', profesional: 'Peluquera' }, alCambiar: () => pintarTurno() });
  const { D, esc, plata, SV, EX, DIASL, CORTO } = M;
  const T = Tienda, P = T.P;
  const N = D.negocio || {}, PO = D.portada || {}, AC = (T.D.accesorios || D.accesorios || []).filter(a => a && a.talles && a.talles.length), TM = D.tamanos || [['Chico', ''], ['Mediano', ''], ['Grande', '']];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pet shop';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const porT = s => s.porTamano && Object.values(s.porTamano).some(v => typeof v === 'number') ? s.porTamano : null;
  const precioDe = (s, t) => { const pt = porT(s); return pt ? (typeof pt[t] === 'number' ? pt[t] : Math.min(...Object.values(pt).filter(v => typeof v === 'number'))) : s.precio };
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<svg class="nudo" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 22c6 0 8-12 14-12 4 0 6 3 6 6s-3 6-7 6c-6 0-8-12-13-12"/></svg>${esc(N.logoTexto || nombre)}`;
  const CATS = T.cats();
  /* perro de perfil (pelo dorado, con luces y sombras) y lo que lleva puesto según lo que se mide */
  const PUESTO = {
    bozal: `<g class="w-bozal w-puesto" style="transform-origin:140px 178px">
      <path d="M142 150C154 134 168 126 188 122" class="w-cuero"/><path d="M146 203C162 208 180 203 194 192" class="w-cuero"/>
      <path d="M60 160C62 148 100 144 142 150L146 203C110 210 66 203 59 190Z" class="w-malla"/>
      <path d="M72 156L68 198M88 153L86 203M104 152L103 206M120 151L120 207M135 150L137 205M60 172C90 168 120 168 144 172M59 186C90 184 122 186 145 189" class="w-reja"/>
      <path d="M58 160C62 147 100 143 143 149M59 191C66 203 110 211 146 204" class="w-aro"/></g>`,
    collar: `<g class="w-collar w-puesto" style="transform-origin:204px 160px"><path d="M196 112C214 140 214 176 192 206" class="w-banda"/><path d="M196 112C214 140 214 176 192 206" class="w-punto"/>
      <rect x="199" y="128" width="10" height="16" rx="2" class="w-hebilla" transform="rotate(-8 204 136)"/>
      <circle cx="190" cy="209" r="5" class="w-anilla"/><circle cx="187" cy="224" r="10" class="w-chapa"/><circle cx="184" cy="221" r="3" class="w-brillo"/></g>`,
    arnes: `<g class="w-arnes w-puesto" style="transform-origin:246px 190px"><path d="M240 134C258 168 262 206 252 238" class="w-banda2"/>
      <path d="M232 144C222 170 212 190 206 206C222 224 240 234 252 238" class="w-banda2"/>
      <path d="M232 144L246 134M236 140C246 132 262 134 268 142" class="w-banda2"/>
      <circle cx="252" cy="134" r="7" class="w-anilla"/><rect x="245" y="186" width="12" height="16" rx="2" class="w-hebilla"/>
      <path d="M240 134C258 168 262 206 252 238M232 144C222 170 212 190 206 206" class="w-costura"/></g>`
  };
  const MARCA = {}; /* sin contornos amarillos: el accesorio puesto alcanza */
  const perro = d => `<svg class="perro" viewBox="0 0 480 330" role="img" aria-label="Perro de perfil: dónde medir">
    <defs>
      <filter id="pelo" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
      <linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b46c"/><stop offset=".55" stop-color="#c78c45"/><stop offset="1" stop-color="#9a6630"/></linearGradient>
      <linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b57a38"/><stop offset="1" stop-color="#7d4f23"/></linearGradient>
      <radialGradient id="pl" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff3d2" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d2" stop-opacity="0"/></radialGradient>
      <radialGradient id="ps" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="po" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a06a30"/><stop offset="1" stop-color="#6b4220"/></linearGradient>
    </defs>
    <ellipse cx="250" cy="303" rx="190" ry="14" fill="url(#ps)"/>
    <g class="p-cuerpo">
      <path d="M404 156C430 138 446 112 438 86C436 80 430 80 428 86C426 112 410 130 396 140Z" fill="url(#pf)"/>
      <path d="M272 228L278 303L312 303L304 232Z" fill="url(#pf)" filter="url(#pelo)"/><path d="M350 232L348 303L384 303L390 236Z" fill="url(#pf)" filter="url(#pelo)"/>
      <path d="M62 172C62 160 80 152 105 148C118 128 135 108 160 104C195 106 225 120 255 128C300 136 350 132 390 140C410 146 424 160 426 178C428 196 424 212 412 226L410 303L374 303L376 250C376 240 368 232 356 230C320 236 285 236 266 230L266 303L228 303L230 236C228 226 218 216 204 208C190 200 178 192 168 196C156 206 142 214 126 210C104 206 82 198 70 190C64 184 62 178 62 172Z" fill="url(#pc)" filter="url(#pelo)"/>
      <path d="M62 172C62 160 80 152 105 148C118 128 135 108 160 104C195 106 225 120 255 128C300 136 350 132 390 140C410 146 424 160 426 178C428 196 424 212 412 226L410 303L374 303L376 250C376 240 368 232 356 230C320 236 285 236 266 230L266 303L228 303L230 236C228 226 218 216 204 208C190 200 178 192 168 196C156 206 142 214 126 210C104 206 82 198 70 190C64 184 62 178 62 172Z" fill="url(#pl)"/>
      <path d="M300 150C330 146 360 150 392 162M290 190C330 186 380 192 418 206M282 206C300 212 316 214 336 210" class="p-pelo"/>
      <path d="M72 188C100 200 124 202 142 188" class="p-boca"/>
      <path d="M168 112C200 120 208 160 190 188C176 178 160 152 160 126Z" fill="url(#po)"/>
      <path d="M172 126C188 138 192 160 186 176" class="p-pelo"/>
      <ellipse cx="66" cy="170" rx="9" ry="7" fill="#17110d"/><ellipse cx="63" cy="167" rx="3" ry="2" fill="#fff" opacity=".6"/>
      <ellipse cx="116" cy="140" rx="7" ry="8" fill="#1b120c"/><ellipse cx="113" cy="137" rx="2.4" ry="2.6" fill="#fff"/>
      <path d="M104 126C112 122 122 123 128 128" class="p-ceja"/>
      ${PUESTO[d] || ''}
      ${MARCA[d] || ''}
    </g></svg>`;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#medi">Medí a tu perro</a><a href="#tienda">Tienda</a><a href="#turno">Baño</a></nav><a class="btn sm" href="#turno">Turno de baño</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g"><div class="hero-f ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div>
  <div><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#medi" data-magnetico>Medir a mi perro</a><a class="lnk" href="#tienda">Ver la tienda</a></div></div></div>
  <div class="regla" aria-hidden="true"><div class="regla-in">${Array.from({ length: 60 }, (_, i) => `<span>${i * 5}</span>`).join('')}</div></div></section>

${AC.length ? `<section class="sec medi" id="medi"><div class="wrap">
  <div class="md-cab"><h2 data-revela>Medí a tu perro</h2><div class="md-acc" role="radiogroup" aria-label="Qué querés medir">${AC.map((a, i) => `<button type="button" role="radio" data-acc="${i}" aria-checked="${i === 0}"><span>${T.dibujo(a.dibujo)}</span>${esc(a.nombre)}</button>`).join('')}</div></div>
  <div class="md-g">
    <div class="md-vis" id="mdVis"></div>
    <div class="md-ctl">
      <p class="md-que" id="mdQue"></p><p class="md-como" id="mdComo"></p>
      <div class="md-cinta"><input type="range" id="mdR" aria-label="Medida en centímetros"><div class="md-num"><input id="mdN" type="number" inputmode="decimal" aria-label="Centímetros"><span>cm</span></div></div>
      <div class="md-res" aria-live="polite"><span>Talle</span><b id="mdT">M</b></div>
      <ol class="md-tabla" id="mdTab"></ol>
      <a class="btn" href="#tienda" id="mdIr">Ver lo de su talle</a>
    </div>
  </div>
</div></section>` : ''}

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="ti-cab"><h2 data-revela>${esc(D.tiendaTitulo || 'La tienda')}</h2>${D.tiendaTexto ? `<p class="mut">${esc(D.tiendaTexto)}</p>` : ''}</div>
  <div class="ti-fil"><div class="ti-cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div><button type="button" class="ti-talle" id="tiTalle" hidden></button></div>
  <ol class="filas" id="filas"></ol>
  <p class="vacio" id="tiVac" hidden>No hay nada con ese filtro.</p>
</div></section>

<section class="sec turno" id="turno"><div class="wrap tu-g">
  <div><h2 data-revela>Baño y peluquería</h2><p class="mut tu-l">Elegí el tamaño y el servicio: el precio se ve al toque.</p>
    <div class="tam" role="radiogroup" aria-label="Tamaño de tu perro">${TM.map((t, i) => `<button type="button" role="radio" data-tam="${esc(t[0])}" aria-checked="${i === 1}"><b>${esc(t[0])}</b><small>${esc(t[1] || '')}</small></button>`).join('')}</div>
    <div class="svcs" role="radiogroup" aria-label="Servicio" id="svcs"></div>
    ${EX.length ? `<div class="exs" id="exs"></div>` : ''}</div>
  <div class="tu-f" id="tuF"><div class="dias desvanece" id="dias"></div><div class="hrs" id="hrs"></div>
    <div class="campo"><label for="mN">Nombre de tu perro</label><input id="mN" autocomplete="off" placeholder="Ej: Lola"></div>
    <div class="dos"><div class="campo"><label for="cn">Tu nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
    <button class="btn" type="button" id="confirmar" disabled>Elegí un horario</button>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}</div>
</div></section>
${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}
</main>
<footer class="pie"><div class="wrap pie-g"><div><span class="logo">${logo}</span>${D.direccion ? `<p>${esc(D.direccion)}</p>` : ''}</div><dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
  <div class="acts">${mapa ? `<a class="lnk" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <p class="pie-c">© ${new Date().getFullYear()} ${esc(nombre)}</p><svg class="pie-lazo" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" data-dibuja><path d="M0 40C200 40 260 8 340 20s60 40 0 34-40-46 60-36 220 22 420 18 300-6 380-8"/></svg></footer>`;

  /* ---------- medí a tu perro ---------- */
  const md = { a: 0, v: {} };
  const talleDe = (a, v) => (a.talles.find(t => v >= t[1] && v < t[2]) || (v < a.talles[0][1] ? a.talles[0] : a.talles[a.talles.length - 1]))[0];
  function pintarMedi() {
    if (!AC.length) return;
    const a = AC[md.a], v = md.v[md.a] ?? a.valor ?? Math.round((a.min + a.max) / 2), tl = talleDe(a, v);
    $$('[data-acc]').forEach(b => b.setAttribute('aria-checked', +b.dataset.acc === md.a));
    $('#mdVis').innerHTML = perro(a.dibujo) + `<p class="md-et"><b>${v} cm</b> ${esc(a.medida || '')}</p>`;
    const k = (v - a.min) / (a.max - a.min); $('#mdVis .p-cuerpo').style.transform = `scale(${.72 + k * .38})`; const w = $('#mdVis .w-puesto'); if (w) w.style.transform = `scale(${.9 + k * .22})`;
    $('#mdQue').textContent = a.medida || ''; $('#mdComo').textContent = a.como || '';
    const r = $('#mdR'); r.min = a.min; r.max = a.max; r.step = .5; r.value = v; r.style.setProperty('--k', k);
    if (document.activeElement !== $('#mdN')) $('#mdN').value = v;
    $('#mdT').textContent = tl;
    $('#mdTab').innerHTML = a.talles.map(t => `<li class="${t[0] === tl ? 'on' : ''}" role="button" tabindex="0" data-t="${esc(t[0])}" aria-pressed="${t[0] === tl}" aria-label="Talle ${esc(t[0])}"><b>${esc(t[0])}</b><span>${t[1]} a ${t[2]} cm</span></li>`).join('');
    const n = P.filter(p => p.dibujo === a.dibujo && T.tallesDe(p).includes(tl)).length;
    $('#mdIr').textContent = n ? `Ver ${n} ${n === 1 ? 'opción' : 'opciones'} de ${a.nombre.toLowerCase()} talle ${tl}` : `Consultar ${a.nombre.toLowerCase()} talle ${tl}`;
    md.tl = tl;
  }
  if (AC.length) {
    $('#medi').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (b) { md.a = +b.dataset.acc; pintarMedi() }
      if (e.target.closest('#mdIr')) { const a = AC[md.a]; ti.acc = a.dibujo; ti.talle = md.tl; ti.cat = ''; pintarTienda() } });
    const elegirT = e => { const li = e.target.closest('[data-t]'); if (!li || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); const a = AC[md.a], t = a.talles.find(x => x[0] === li.dataset.t); if (t) { md.v[md.a] = Math.round((t[1] + t[2]) / 2 * 2) / 2; pintarMedi() } };
    $('#mdTab').addEventListener('click', elegirT); $('#mdTab').addEventListener('keydown', elegirT);
    $('#mdR').addEventListener('input', e => { md.v[md.a] = +e.target.value; pintarMedi() });
    $('#mdN').addEventListener('input', e => { const a = AC[md.a], x = parseFloat(String(e.target.value).replace(',', '.')); if (!isNaN(x)) { md.v[md.a] = Math.max(a.min, Math.min(a.max, x)); pintarMedi() } });
  }

  /* ---------- tienda en filas ---------- */
  const ti = { cat: '', acc: null, talle: null, sel: {} };
  function pintarTienda() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat && !ti.acc));
    const a = AC.find(x => x.dibujo === ti.acc), bt = $('#tiTalle');
    bt.hidden = !ti.acc; bt.innerHTML = a ? `${esc(a.nombre)} talle <b>${esc(ti.talle)}</b> <i aria-hidden="true">×</i>` : '';
    bt.setAttribute('aria-label', a ? `Quitar filtro ${a.nombre} talle ${ti.talle}` : '');
    let L = P.filter(p => ti.acc ? p.dibujo === ti.acc : !ti.cat || p.categoria === ti.cat);
    if (ti.acc) L.sort((x, y) => (T.tallesDe(y).includes(ti.talle) ? 1 : 0) - (T.tallesDe(x).includes(ti.talle) ? 1 : 0));
    $('#tiVac').hidden = !!L.length;
    $('#filas').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = ti.sel[p.i] || (ti.acc && ts.includes(ti.talle) ? ti.talle : ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i), sinT = ti.acc && ts.length && !ts.includes(ti.talle);
      return `<li class="fila${p.agotado ? ' agot' : ''}${en ? ' en' : ''}${sinT ? ' sint' : ''}" data-pi="${p.i}">
        <span class="fi-im">${T.imagen(p)}</span>
        <div class="fi-t"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}${p.agotado ? ' <em>Sin stock</em>' : sinT ? ` <em>No viene en ${esc(ti.talle)}</em>` : ''}</p></div>
        <div class="fi-ts">${ts.length ? ts.map(t => `<button type="button" data-talle="${esc(t)}" aria-pressed="${sel === t}">${esc(t)}</button>`).join('') : '<span class="mut">Talle único</span>'}</div>
        <b class="fi-p">${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>
        ${p.agotado ? `<a class="fi-b fi-av" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="fi-b" data-add ${ts.length && !sel ? 'disabled' : ''} aria-label="Sumar ${esc(p.nombre)} a la lista">${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí talle' : '+ A la lista'}</button>`}</li>`;
    }).join('');
  }
  $('#tienda').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]');
    if (c) { ti.cat = c.dataset.cat; ti.acc = null; pintarTienda() }
    if (e.target.closest('#tiTalle')) { ti.acc = null; ti.talle = null; pintarTienda() }
    if (tb) { ti.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintarTienda() }
    if (ad) { const li = ad.closest('[data-pi]'), i = +li.dataset.pi, ts = T.tallesDe(P[i]); const sel = ti.sel[i] || (ti.acc && ts.includes(ti.talle) ? ti.talle : ts.length === 1 ? ts[0] : ''); if (T.agregar(i, sel)) pintarTienda() }
  });

  /* ---------- turno de baño ---------- */
  const st = { tam: (TM[1] || TM[0])[0], s: 0, d: null, h: null, ex: [] };
  const exDe = s => EX.map((x, i) => ({ x, i })).filter(({ x }) => !x.servicios || x.servicios === 'todos' || [].concat(x.servicios).some(n => String(n).toLowerCase() === s.nombre.toLowerCase()));
  const svc = () => { const s = SV[st.s]; return { ...s, precio: precioDe(s, st.tam) } };
  function pintarTurno() {
    if (!SV.length) return;
    $$('[data-tam]').forEach(b => b.setAttribute('aria-checked', b.dataset.tam === st.tam));
    $('#svcs').innerHTML = SV.map(s => `<button type="button" role="radio" data-s="${s.i}" aria-checked="${s.i === st.s}"><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')} · ${esc(s.duracion || '')}</small><em>${plata(precioDe(s, st.tam))}</em></button>`).join('');
    const s = svc(), xs = exDe(SV[st.s]); st.ex = st.ex.filter(i => xs.some(o => o.i === i));
    if ($('#exs')) $('#exs').innerHTML = xs.length ? `<p>Sumale</p>` + xs.map(({ x, i }) => `<button type="button" data-ex="${i}" aria-pressed="${st.ex.includes(i)}">${esc(x.nombre)} <em>+ ${plata(x.precio)}</em></button>`).join('') : '';
    if (st.d == null || !M.horasLibres(DIASL[st.d], s, -1).length) { const p = M.proximoLibre(s, -1); st.d = p ? DIASL.findIndex(x => +x === +p.d) : 0 }
    $('#dias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, -1).length; return `<button type="button" data-d="${i}" data-f="${M.iso(d)}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></button>` }).join('');
    const hs = M.horasLibres(DIASL[st.d], s, -1); if (!hs.includes(st.h)) st.h = null;
    $('#hrs').innerHTML = hs.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('') || '<p class="mut">Sin horarios ese día.</p>';
    revisar();
  }
  function revisar() { const b = $('#confirmar'), tot = (svc().precio || 0) + st.ex.reduce((a, i) => a + (+EX[i].precio || 0), 0), f = !st.h ? 'Elegí un horario' : $('#mN').value.trim().length < 2 ? 'Poné el nombre de tu perro' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : ''; b.disabled = !!f; b.textContent = f || `Reservar ${M.fechaTexto(DIASL[st.d]).toLowerCase()}, ${st.h} h · ${plata(tot)}` }
  const t = $('#turno');
  t.addEventListener('click', e => {
    const tm = e.target.closest('[data-tam]'), s = e.target.closest('[data-s]'), d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]'), x = e.target.closest('[data-ex]');
    if (tm) { st.tam = tm.dataset.tam; pintarTurno() } if (s) { st.s = +s.dataset.s; st.h = null; pintarTurno() } if (d) { st.d = +d.dataset.d; st.h = null; pintarTurno() } if (h) { st.h = h.dataset.h; pintarTurno() }
    if (x) { const i = +x.dataset.ex; st.ex = st.ex.includes(i) ? st.ex.filter(k => k !== i) : [...st.ex, i]; pintarTurno() }
    if (e.target.closest('#confirmar')) { const r = M.confirmar({ s: svc(), pi: -1, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, extras: st.ex, nota: `Mascota: ${$('#mN').value.trim()} (Perro ${st.tam.toLowerCase()})` }); if (!r) { st.h = null; pintarTurno(); return } Reserva.comprobante($('#tuF'), r, M, { otro: () => location.reload() }) }
  });
  t.addEventListener('input', revisar);
  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintarMedi(); pintarTienda(); pintarTurno();
  window.__lazo = { M, st, md, ti };
})();
