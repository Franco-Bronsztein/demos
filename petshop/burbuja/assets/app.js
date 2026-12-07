/* Diseño "Burbuja" (pet shop + spa canino) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: elegís el tamaño de tu perro (dibujado) y el servicio en una tabla tamaño × servicio que se ilumina,
   y sacás turno en el mismo lugar. Abajo, la góndola "para después del baño" (tienda con lista por WhatsApp).
   Turnos con assets/reserva.js (panel) y la lista con assets/tienda.js (queda en el panel como consulta). */
(() => {
  document.documentElement.classList.add('js');
  const M = Reserva.motor({ textos: { servicio: 'Servicio', profesional: 'Mesa' }, alCambiar: () => pintar() });
  const { D, esc, plata, SV, EX, DIASL, CORTO } = M;
  const T = Tienda, P = T.P;
  const N = D.negocio || {}, PO = D.portada || {}, TM = D.tamanos || [['Chico', ''], ['Mediano', ''], ['Grande', '']];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Spa canino';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = M.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  /* el mismo perro (pelo dorado con luces y sombras), más chico o más grande según el tamaño */
  const escala = i => [.58, .8, 1][i] ?? 1;
  let nPerro = 0;
  const dibPerro = i => { const k = ++nPerro, d = 'M62 172C62 160 80 152 105 148C118 128 135 108 160 104C195 106 225 120 255 128C300 136 350 132 390 140C410 146 424 160 426 178C428 196 424 212 412 226L410 303L374 303L376 250C376 240 368 232 356 230C320 236 285 236 266 230L266 303L228 303L230 236C228 226 218 216 204 208C190 200 178 192 168 196C156 206 142 214 126 210C104 206 82 198 70 190C64 184 62 178 62 172Z';
    return `<svg viewBox="0 0 480 330" aria-hidden="true"><defs><linearGradient id="bc${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b46c"/><stop offset=".55" stop-color="#c78c45"/><stop offset="1" stop-color="#9a6630"/></linearGradient><radialGradient id="bl${k}" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff3d2" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d2" stop-opacity="0"/></radialGradient><radialGradient id="bs${k}"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="250" cy="304" rx="190" ry="14" fill="url(#bs${k})"/>
    <g style="transform:scale(${escala(i)});transform-origin:50% 92%">
      <path d="M404 156C430 138 446 112 438 86C436 80 430 80 428 86C426 112 410 130 396 140Z" fill="#9a6630"/>
      <path d="M272 228L278 303L312 303L304 232Z M350 232L348 303L384 303L390 236Z" fill="#8a5a28"/>
      <path d="${d}" fill="url(#bc${k})"/><path d="${d}" fill="url(#bl${k})"/>
      <path d="M168 112C200 120 208 160 190 188C176 178 160 152 160 126Z" fill="#8a5a28"/>
      <path d="M72 188C100 200 124 202 142 188" fill="none" stroke="#3a2210" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="66" cy="170" rx="9" ry="7" fill="#17110d"/><ellipse cx="116" cy="140" rx="7" ry="8" fill="#1b120c"/><ellipse cx="113" cy="137" rx="2.4" ry="2.6" fill="#fff"/>
    </g></svg>`; };
  const porT = s => s.porTamano && Object.values(s.porTamano).some(v => typeof v === 'number') ? s.porTamano : null;
  const precioDe = (s, t) => { const pt = porT(s); return pt ? (typeof pt[t] === 'number' ? pt[t] : null) : s.precio };
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<span class="bu" aria-hidden="true"></span>${esc(N.logoTexto || nombre)}`;
  const CATS = T.cats();

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#precios">Precios y turnos</a><a href="#gondola">${esc(D.despues || 'Tienda')}</a></nav><a class="btn sm" href="#precios">Sacar turno</a></div></header>
<main id="top">
<section class="hero"><div class="hero-f ph" data-paralaje-img="0.12">${foto(PO.foto, PO.fotoTexto, true)}</div><div class="burbujas" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
  <div class="wrap hero-t"><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#precios" data-magnetico>Ver el precio de mi perro</a><a class="lnk" href="#gondola">Tienda</a></div></div></section>

<section class="sec" id="precios"><div class="wrap">
  <h2 data-revela>¿Qué tamaño es?</h2>
  <div class="tamanos" role="radiogroup" aria-label="Tamaño de tu perro">${TM.map((t, i) => `<button type="button" role="radio" data-v="${esc(t[0])}" aria-checked="${i === 1}">${dibPerro(i)}<b>${esc(t[0])}</b><small>${esc(t[1] || '')}</small></button>`).join('')}</div>
  <div class="matriz" role="table" aria-label="Precios por tamaño" style="--nv:${TM.length}">
    <div class="mx-f mx-c" role="row"><span role="columnheader">Servicio</span>${TM.map(t => `<span role="columnheader" data-col="${esc(t[0])}">${esc(t[0])}</span>`).join('')}</div>
    ${SV.map(s => `<div class="mx-f" role="row"><span class="mx-n" role="rowheader"><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')} · ${esc(s.duracion || '')}</small></span>${TM.map(t => { const p = precioDe(s, t[0]); return `<span role="cell" data-col="${esc(t[0])}">${p != null ? `<button type="button" class="celda" data-s="${s.i}" data-col="${esc(t[0])}" aria-pressed="false">${plata(p)}</button>` : '<span class="na">—</span>'}</span>` }).join('')}</div>`).join('')}
  </div>
  <div class="turno" id="turno">
    <div class="tu-res" id="tuRes"></div>
    <div class="tu-g">
      <div><p class="et">Día</p><div class="dias desvanece" id="dias"></div><p class="et">Hora</p><div class="hrs" id="hrs"></div></div>
      <div>${EX.length ? `<p class="et">Sumale</p><div class="ex" id="ex"></div>` : ''}
        <div class="campo"><label for="mN">Nombre de tu perro</label><input id="mN" autocomplete="off" placeholder="Ej: Pancho"></div>
        <div class="dos"><div class="campo"><label for="cn">Tu nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
        <button class="btn" type="button" id="confirmar" disabled>Elegí el servicio</button>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}</div>
    </div>
  </div>
</div></section>

<section class="sec gondola" id="gondola"><div class="wrap">
  <div class="go-cab"><h2 data-revela>${esc(D.despues || 'La tienda')}</h2>${D.tiendaTexto ? `<p>${esc(D.tiendaTexto)}</p>` : ''}</div>
  <div class="go-cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
</div>
  <div class="estante" id="estante" tabindex="0" aria-label="Productos"></div>
  <div class="wrap go-nav"><button type="button" class="go-b" data-mover="-1" aria-label="Anteriores">‹</button><button type="button" class="go-b" data-mover="1" aria-label="Siguientes">›</button></div>
</section>

${(D.fotos || []).length ? `<section class="fotos">${D.fotos.map(f => `<div class="ph">${foto(f, 'Clientes del spa')}</div>`).join('')}</section>` : ''}
${T.preguntas() ? `<section class="sec faq-s"><div class="wrap">${T.preguntas()}</div></section>` : ''}
</main>
<footer class="pie"><div class="burbujas" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="wrap pie-g"><div><span class="logo">${logo}</span>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}</div><dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
  <div class="acts">${mapa ? `<a class="btn claro" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${M.tel ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <p class="pie-c">© ${new Date().getFullYear()} ${esc(nombre)}</p></footer>`;

  /* ---------- tabla y turno ---------- */
  const st = { v: (TM[1] || TM[0])[0], s: null, d: null, h: null, ex: [] };
  const exDe = s => EX.map((x, i) => ({ x, i })).filter(({ x }) => !x.servicios || x.servicios === 'todos' || [].concat(x.servicios).some(n => String(n).toLowerCase() === s.nombre.toLowerCase()));
  const svc = () => { const s = SV[st.s]; return s && { ...s, precio: precioDe(s, st.v) } };
  const iTam = () => Math.max(0, TM.findIndex(t => t[0] === st.v));
  function pintar() {
    $$('[data-v]').forEach(b => b.setAttribute('aria-checked', b.dataset.v === st.v));
    $$('[data-col]').forEach(el => el.classList.toggle('col-on', el.dataset.col === st.v));
    if (st.s != null && precioDe(SV[st.s], st.v) == null) st.s = null;
    $$('.celda').forEach(c => c.setAttribute('aria-pressed', +c.dataset.s === st.s && c.dataset.col === st.v));
    $('#turno').classList.toggle('abierto', st.s != null);
    if (st.s == null) { $('#tuRes').innerHTML = '<p class="mut">Tocá un precio de la tabla para elegir el servicio.</p>'; $('#dias').innerHTML = ''; $('#hrs').innerHTML = ''; if ($('#ex')) $('#ex').innerHTML = ''; return revisar() }
    const s = svc(), xs = exDe(SV[st.s]); st.ex = st.ex.filter(i => xs.some(o => o.i === i));
    if ($('#ex')) $('#ex').innerHTML = xs.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${plata(x.precio)}</em></label>`).join('') || '<p class="mut">Nada para sumar a este servicio.</p>';
    const extra = st.ex.reduce((a, i) => a + (+EX[i].precio || 0), 0);
    $('#tuRes').innerHTML = `<div class="tr-v">${dibPerro(iTam())}</div><div><b>${esc(s.nombre)}</b><span>${esc(st.v)} · ${esc(s.duracion || '')}</span></div><p class="tr-p">${plata(s.precio + extra)}</p>`;
    if (st.d == null || !M.horasLibres(DIASL[st.d], s, -1).length) { const p = M.proximoLibre(s, -1); st.d = p ? DIASL.findIndex(x => +x === +p.d) : 0 }
    $('#dias').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, -1).length; return `<button type="button" data-d="${i}" data-f="${M.iso(d)}" aria-pressed="${st.d === i}" ${hay ? '' : 'disabled title="Sin lugar"'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></button>` }).join('');
    const hs = M.horasLibres(DIASL[st.d], s, -1); if (!hs.includes(st.h)) st.h = null;
    $('#hrs').innerHTML = hs.map(h => `<button type="button" data-h="${h}" aria-pressed="${st.h === h}">${h}</button>`).join('') || '<p class="mut">Sin lugar ese día.</p>';
    revisar();
  }
  function revisar() { const b = $('#confirmar'), f = st.s == null ? 'Elegí el servicio' : !st.h ? 'Elegí la hora' : $('#mN').value.trim().length < 2 ? 'Poné el nombre de tu perro' : $('#cn').value.trim().length < 2 ? 'Completá tu nombre' : $('#ct').value.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : ''; b.disabled = !!f; b.textContent = f || `Reservar ${st.h} h` }
  const sec = $('#precios');
  sec.addEventListener('click', e => {
    const v = e.target.closest('[data-v]'), c = e.target.closest('.celda'), d = e.target.closest('[data-d]'), h = e.target.closest('[data-h]');
    if (v) { st.v = v.dataset.v; pintar() }
    if (c) { st.v = c.dataset.col; st.s = +c.dataset.s; st.h = null; pintar(); if (matchMedia('(max-width: 760px)').matches) $('#turno').scrollIntoView({ block: 'start' }) }
    if (d) { st.d = +d.dataset.d; st.h = null; pintar() } if (h) { st.h = h.dataset.h; pintar() }
    if (e.target.closest('#confirmar')) {
      const r = M.confirmar({ s: svc(), pi: -1, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, extras: st.ex, nota: `Mascota: ${$('#mN').value.trim()} (Perro ${st.v.toLowerCase()})` });
      if (!r) { st.h = null; pintar(); return }
      Reserva.comprobante($('#turno'), r, M, { otro: () => location.reload() });
    }
  });
  sec.addEventListener('change', e => { if (e.target.closest('#ex')) { st.ex = $$('#ex input:checked').map(x => +x.value); pintar() } });
  sec.addEventListener('input', e => { if (['cn', 'ct', 'mN'].includes(e.target.id)) revisar() });

  /* ---------- góndola: estante que se desliza ---------- */
  const go = { cat: '', sel: {} };
  function pintarGondola() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === go.cat));
    const L = P.filter(p => !go.cat || p.categoria === go.cat);
    const es0 = $('#estante'), sl = es0.scrollLeft;
    es0.innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = go.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<article class="frasco${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}"><div class="fr-im">${T.imagen(p)}</div>
        <h3>${esc(p.nombre)}</h3><p class="fr-p">${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</p>
        ${ts.length ? `<div class="fr-ts">${ts.map(t => `<button type="button" data-talle="${esc(t)}" aria-pressed="${sel === t}">${esc(t)}</button>`).join('')}</div>` : '<div class="fr-ts"></div>'}
        ${p.agotado ? `<a class="fr-add fr-av" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Sin stock · Avisame</a>` : `<button type="button" class="fr-add" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí talle' : 'Sumar'}</button>`}</article>`;
    }).join('');
    es0.style.scrollBehavior = 'auto'; es0.scrollLeft = sl; es0.style.scrollBehavior = ''; flechas();
  }
  /* desliza con easing propio (en compu el scrollBy 'smooth' se siente brusco) */
  let anim = 0;
  function deslizar(es, a) {
    const max = es.scrollWidth - es.clientWidth, d = Math.max(0, Math.min(max, a)), d0 = es.scrollLeft, t0 = performance.now(), dur = 650;
    cancelAnimationFrame(anim); es.style.scrollSnapType = 'none';
    const paso = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); es.scrollLeft = d0 + (d - d0) * e; if (k < 1) anim = requestAnimationFrame(paso); else es.style.scrollSnapType = '' };
    anim = requestAnimationFrame(paso);
  }
  (function arrastrar() {
    const es = $('#estante'); let x0 = 0, s0 = 0, v = 0, ult = 0, dn = false, mov = false;
    es.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; dn = true; mov = false; x0 = e.clientX; s0 = es.scrollLeft; ult = x0; v = 0; cancelAnimationFrame(anim) });
    addEventListener('pointermove', e => { if (!dn) return; const dx = e.clientX - x0; if (!mov && Math.abs(dx) > 5) { mov = true; es.classList.add('arr') } if (mov) { es.scrollLeft = s0 - dx; v = e.clientX - ult; ult = e.clientX } });
    addEventListener('pointerup', () => { if (!dn) return; dn = false; es.classList.remove('arr'); if (mov) deslizar(es, es.scrollLeft - v * 14) });
  })();
  function flechas() {
    const es = $('#estante'), ant = $('[data-mover="-1"]'), sig = $('[data-mover="1"]');
    ant.disabled = es.scrollLeft <= 4; sig.disabled = es.scrollLeft + es.clientWidth >= es.scrollWidth - 4;
  }
  $('#estante').addEventListener('scroll', flechas, { passive: true }); addEventListener('resize', flechas);
  $('#gondola').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]'), mv = e.target.closest('[data-mover]');
    if (c) { go.cat = c.dataset.cat; pintarGondola(); $('#estante').scrollTo({ left: 0 }) }
    if (tb) { go.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintarGondola() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, go.sel[i] || (ts.length === 1 ? ts[0] : ''))) pintarGondola() }
    if (mv) { const es = $('#estante'), paso = ((es.querySelector('.frasco')?.offsetWidth || 250) + 24) * 2; deslizar(es, es.scrollLeft + (+mv.dataset.mover) * paso) }
  });
  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintar(); pintarGondola();
  window.__burbuja = { M, st, go };
})();
