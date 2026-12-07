/* Diseño "Escuadra" (ferretería con corte a medida) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: un plano. Elegís material y espesor en la tabla, ponés largo y ancho, y la pieza se dibuja a escala con sus cotas
   y su precio (precio por m², con un mínimo por pieza). Las piezas forman el despiece, que se pide por WhatsApp
   (retiro o envío) y queda en el panel (Pedidos). Abajo, una góndola "Para terminarlo" y el rótulo del plano como pie.
   Sin turnos: todo sale por WhatsApp con assets/tienda.js. */
(() => {
  document.documentElement.classList.add('js');
  const T = Tienda, P = T.P, D = window.DATOS || {}, esc = T.esc, plata = T.plata;
  const N = D.negocio || {}, PO = D.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Ferretería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = T.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<svg class="esc" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18z"/><path d="M7 11v6h6z"/></svg>${esc(N.logoTexto || nombre)}`;
  const MAT = (D.materiales || []).filter(m => m && m.nombre && m.espesores && Object.keys(m.espesores).length).map((m, i) => ({ ...m, i }));
  const MIN = +D.minimo || 0, MAX = D.medidaMaxima || { largo: 275, ancho: 183 };
  const CATS = T.cats(), PT = T.PT, PTM = PT.charAt(0).toUpperCase() + PT.slice(1);
  const num = n => String(n).replace('.', ',');

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#cortes">Cortes a medida</a><a href="#tienda">Ferretería</a><a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#cortes">Calcular un corte</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div><p class="cota-t">${esc(N.rubro || '')}${N.zona ? ' — ' + esc(N.zona) : ''}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    <div class="acts"><a class="btn" href="#cortes" data-magnetico>Calcular mi corte</a><a class="lnk" href="#tienda">Ver la ferretería</a></div></div>
  <div class="hero-p">
    <svg class="mueble" viewBox="0 0 400 340" aria-hidden="true" data-dibuja>
      <path d="M90 40h200v260H90z"/><path d="M90 105h200M90 170h200M90 235h200"/><path d="M98 300v18M282 300v18"/>
      <path class="c" d="M90 330h200M90 324v12M290 324v12"/><path class="c" d="M330 40v260M324 40h12M324 300h12"/>
      <path class="c" d="M300 105h22M300 170h22"/><path class="lider" d="M250 90l60-50h60"/>
    </svg>
    <span class="ct ct-a">80 cm</span><span class="ct ct-b">180 cm</span><span class="ct ct-c">4 estantes · MDF 18 mm</span>
    <div class="detalle ph" data-paralaje-img="0.06">${foto(PO.foto, PO.fotoTexto, true)}</div><span class="det-t">Detalle A</span>
  </div>
</div></section>

<section class="sec cortes" id="cortes"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.cortesTitulo || 'Calculá tu corte')}</h2>${D.cortesTexto ? `<p class="mut">${esc(D.cortesTexto)}</p>` : ''}</div>
  <div class="co-g">
    <div class="co-f">
      <p class="paso"><b>1</b>Material y espesor <small>precio por m²</small></p>
      <div class="tabla" role="radiogroup" aria-label="Material y espesor">${MAT.map(m => `<div class="fila"><span class="f-m"><i style="--c:${esc(m.color || '#ccc')}"></i>${esc(m.nombre)}</span><div class="f-e">${Object.entries(m.espesores).map(([e, p]) => `<button type="button" role="radio" class="celda" data-mat="${m.i}" data-esp="${esc(e)}" aria-checked="false"><b>${esc(e)}</b><small>${plata(p)}</small></button>`).join('')}</div></div>`).join('')}</div>
      <p class="paso"><b>2</b>Medidas de la pieza <small>en cm</small></p>
      <div class="medidas"><div class="campo"><label for="largo">Largo</label><input id="largo" type="number" inputmode="decimal" min="1" max="${MAX.largo}" value="60"></div><span class="por" aria-hidden="true">×</span><div class="campo"><label for="ancho">Ancho</label><input id="ancho" type="number" inputmode="decimal" min="1" max="${MAX.ancho}" value="40"></div>
        <div class="campo"><span class="lb">Cantidad</span><div class="cant"><button type="button" data-n="-1" aria-label="Una menos">−</button><output id="cant">1</output><button type="button" data-n="1" aria-label="Una más">+</button></div></div></div>
      <p class="err" id="err" role="alert"></p>
      <button class="btn" type="button" id="agregar">Agregar al despiece</button>
    </div>
    <div class="co-p">
      <div class="plano" aria-live="polite"><svg id="pieza" viewBox="0 0 420 300" role="img" aria-label="Pieza dibujada a escala"></svg><p class="pl-r" id="plR"></p></div>
      <div class="despiece"><p class="paso"><b>3</b>Despiece</p><ul id="lista"></ul><p class="tot" id="tot"></p></div>
    </div>
  </div>
  <div class="retiro" id="retiro">
    <div class="re-t"><p class="paso"><b>4</b>Pedí tu corte</p><p class="mut">Te confirmamos por WhatsApp cuándo está listo. Si necesitás tornillos, bisagras o pintura, sumalos de la góndola de abajo y van en el mismo pedido.</p><a class="lnk" href="#tienda">Ver la góndola</a></div>
    <div class="re-f" id="reF">
      <p class="re-r" id="reR"></p>
      ${T.datosHTML('co')}
      <label class="campo nota"><span>Nota (opcional)</span><input id="coNota" placeholder="Ej: canto pegado en los lados largos"></label>
      <button class="btn" type="button" id="pedir" disabled>Agregá una pieza al despiece</button>
    </div>
  </div>
</div></section>

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="ti-cab"><div class="cab"><h2 data-revela>${esc(D.tiendaTitulo || 'Para terminarlo')}</h2>${D.tiendaTexto ? `<p class="mut">${esc(D.tiendaTexto)}</p>` : ''}</div>
    <div class="flechas"><button type="button" data-g="-1" aria-label="Anteriores">←</button><button type="button" data-g="1" aria-label="Siguientes">→</button></div></div>
  <div class="cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="gondola" id="gondola"></div>
</div></section>

<section class="sec preg"><div class="wrap">${T.preguntas('Preguntas frecuentes')}</div></section>
</main>
<footer class="pie" id="visitanos"><div class="wrap">
  <p class="pie-n" data-estira>${esc(N.logoTexto || nombre)}</p>
  <div class="rotulo">
    <div class="r-a"><span>Obra</span><b>${esc(nombre)}</b></div>
    <div><span>Dirección</span><b>${esc(D.direccion || '')}</b>${mapa ? `<a class="lnk" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}</div>
    <div><span>Horarios</span>${(D.horarios || []).map(h => `<b class="h">${esc(h[0])}: ${esc(h[1])}</b>`).join('')}</div>
    <div><span>Contacto</span>${D.whatsapp ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div>
    <div><span>Escala</span><b>1 : 1</b></div><div><span>Plano N°</span><b>${new Date().getFullYear()}</b></div>
  </div>
</div></footer>`;

  /* ---------- el corte ---------- */
  const st = { m: MAT[0] ? 0 : -1, e: MAT[0] ? Object.keys(MAT[0].espesores).pop() : '', n: 1, piezas: [] };
  const precioM2 = () => st.m >= 0 ? +MAT[st.m].espesores[st.e] || 0 : 0;
  const medidas = () => ({ l: Math.round((parseFloat(String($('#largo').value).replace(',', '.')) || 0) * 10) / 10, a: Math.round((parseFloat(String($('#ancho').value).replace(',', '.')) || 0) * 10) / 10 });
  const precioPieza = (l, a, pm) => Math.max(MIN, Math.round(l * a / 1e4 * pm / 100) * 100);
  const entra = (l, a) => (l <= MAX.largo && a <= MAX.ancho) || (a <= MAX.largo && l <= MAX.ancho);
  function errorDe(l, a) { if (!l || !a) return 'Poné el largo y el ancho.'; if (l < 1 || a < 1) return 'La pieza es muy chica.'; if (!entra(l, a)) return `No entra en una placa (${MAX.largo} × ${MAX.ancho} cm). Dividila en dos piezas.`; return '' }
  function dibujar() {
    $$('.celda').forEach(b => b.setAttribute('aria-checked', +b.dataset.mat === st.m && b.dataset.esp === st.e));
    $('#cant').textContent = st.n;
    const { l, a } = medidas(), err = errorDe(l, a), m = MAT[st.m];
    $('#err').textContent = err; $('#agregar').disabled = !!err || !m;
    if (!m) return;
    const W = 300, H = 190, k = !err ? Math.min(W / l, H / a) : 1, w = !err ? l * k : W, h = !err ? a * k : H, x = 70 + (W - w) / 2, y = 30 + (H - h) / 2;
    const vid = m.tipo === 'vidrio'; const gl = (num(l).length + 3) * 4.5 + 8, ga = (num(a).length + 3) * 4.5 + 8;
    $('#pieza').innerHTML = `<defs><pattern id="rayado" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v10" stroke="${vid ? '#ffffff' : 'rgba(0,0,0,.28)'}" stroke-width="${vid ? 1.5 : 1}" opacity="${vid ? .55 : 1}"/></pattern></defs>
      <rect class="p-f" x="${x}" y="${y}" width="${w}" height="${h}" fill="${esc(m.color || '#ccc')}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#rayado)"/><rect class="p-b" x="${x}" y="${y}" width="${w}" height="${h}"/>
      ${err ? '' : `<path class="cota" d="M${x} ${y + h + 26}H${x + Math.max(0, w / 2 - gl)}M${x + w / 2 + Math.min(w / 2, gl)} ${y + h + 26}H${x + w}M${x} ${y + h + 18}v16M${x + w} ${y + h + 18}v16"/><text class="ct-t" x="${x + w / 2}" y="${y + h + 22}">${num(l)} cm</text>
      <path class="cota" d="M${x - 26} ${y}V${y + Math.max(0, h / 2 - ga)}M${x - 26} ${y + h / 2 + Math.min(h / 2, ga)}V${y + h}M${x - 34} ${y}h16M${x - 34} ${y + h}h16"/><text class="ct-t" transform="translate(${x - 30} ${y + h / 2}) rotate(-90)" y="-6">${num(a)} cm</text>
      ${st.n > 1 ? `<text class="ct-n" x="${x + w - 8}" y="${y + 22}">× ${st.n}</text>` : ''}
      <g class="mini" transform="translate(372 6)"><rect width="44" height="${Math.round(44 * MAX.ancho / MAX.largo)}"/><rect class="mp" width="${Math.max(2, Math.min(44, (l >= a ? l : a) / MAX.largo * 44))}" height="${Math.max(2, Math.min(44 * MAX.ancho / MAX.largo, (l >= a ? a : l) / MAX.largo * 44))}"/></g>`}`;
    $('#plR').innerHTML = err ? `<span>${esc(m.nombre)} ${esc(st.e)}</span>` : `<span>${esc(m.nombre)} ${esc(st.e)} · ${num(Math.round(l * a / 100) / 100)} m²${st.n > 1 ? ' × ' + st.n : ''}</span><b>${plata(precioPieza(l, a, precioM2()) * st.n)}</b>`;
  }
  const totalPiezas = () => st.piezas.reduce((s, p) => s + p.precio, 0);
  const textoPieza = p => `${p.n} × ${p.mat} ${p.esp} ${num(p.l)} × ${num(p.a)} cm`;
  function pintarDespiece() {
    $('#lista').innerHTML = st.piezas.length ? st.piezas.map((p, i) => `<li><span class="d-c" style="--c:${esc(p.color)}"></span><span class="d-t">${esc(textoPieza(p))}</span><b>${plata(p.precio)}</b><button type="button" data-quitar="${i}" aria-label="Quitar pieza">×</button></li>`).join('') : '<li class="vac">Todavía no agregaste piezas.</li>';
    $('#tot').innerHTML = st.piezas.length ? `<span>Total de las piezas</span><b>${plata(totalPiezas())}</b>` : '';
  }
  $('#cortes').addEventListener('click', e => {
    const c = e.target.closest('.celda'), n = e.target.closest('[data-n]'), q = e.target.closest('[data-quitar]');
    if (c) { st.m = +c.dataset.mat; st.e = c.dataset.esp; dibujar() }
    if (n) { st.n = Math.max(1, Math.min(50, st.n + +n.dataset.n)); dibujar() }
    if (q) { st.piezas.splice(+q.dataset.quitar, 1); pintarDespiece(); revisar() }
    if (e.target.closest('#agregar')) {
      const { l, a } = medidas(); if (errorDe(l, a)) return; const m = MAT[st.m];
      st.piezas.push({ mat: m.nombre, tipo: m.tipo || 'madera', color: m.color || '#ccc', esp: st.e, l, a, n: st.n, precio: precioPieza(l, a, precioM2()) * st.n });
      st.n = 1; pintarDespiece(); dibujar(); revisar();
      const b = $('#agregar'); b.textContent = 'Agregada ✓ Sumá otra'; setTimeout(() => b.textContent = 'Agregar al despiece', 1600);
    }
  });
  $('#cortes').addEventListener('input', e => { if (['largo', 'ancho'].includes(e.target.id)) dibujar() });

  /* ---------- pedir el corte (queda en el panel y sale por WhatsApp) ---------- */
  const f = $('#reF');
  function revisar() {
    const dt = T.datosLeer(f, 'co'), b = $('#pedir'), lista = T.cantidad();
    $('#reR').innerHTML = st.piezas.length ? `<span>${st.piezas.length} pieza${st.piezas.length > 1 ? 's' : ''}${lista ? ` + ${lista} de tu lista` : ''}</span><b>${plata(totalPiezas() + (lista ? T.total() : 0))}</b>` : '<span>Todavía no agregaste piezas.</span>';
    const falta = !st.piezas.length ? 'Agregá una pieza al despiece' : dt.falta; b.disabled = !!falta; b.textContent = falta || 'Pedir por WhatsApp';
  }
  f.addEventListener('input', revisar); f.addEventListener('change', revisar); T.alCambiar(revisar);
  $('#pedir').onclick = () => {
    const dt = T.datosLeer(f, 'co'); if (!dt.ok || !st.piezas.length) return revisar();
    const extra = T.items(), lineas = [...st.piezas.map(textoPieza), ...extra.map(x => `${x.cant} × ${x.p.nombre}${x.talle ? ' (' + T.PT + ' ' + x.talle + ')' : ''}`)];
    const items = [...st.piezas.map(p => ({ nombre: `Corte ${p.mat} ${p.esp}`, categoria: 'Cortes', talle: `${num(p.l)} × ${num(p.a)} cm`, cant: p.n, precio: Math.round(p.precio / p.n) })), ...extra.map(x => ({ nombre: x.p.nombre, categoria: x.p.categoria || '', talle: x.talle, cant: x.cant, precio: typeof x.precio === 'number' ? x.precio : null }))];
    T.pedido({ tipo: 'Pedido de corte', titulo: 'Quiero pedir estos cortes:', lineas, total: totalPiezas() + T.total(), nombre: dt.nombre, whatsapp: dt.whatsapp, entrega: dt.entrega, nota: $('#coNota').value.trim(), datos: { items } });
    T.vaciar(); st.piezas = []; pintarDespiece();
    f.innerHTML = `<div class="enviado"><p class="paso"><b>✓</b>¡Pedido enviado!</p><p class="mut">Se abrió WhatsApp con el despiece. Te confirmamos precio y cuándo está listo.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></div>`;
  };

  /* ---------- góndola ---------- */
  const ti = { cat: '', med: {} };
  function pintarTienda() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const L = P.filter(p => !ti.cat || p.categoria === ti.cat);
    $('#gondola').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = ti.med[p.i] || ts[0] || '', en = T.tiene(p.i);
      return `<article class="ficha${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}"><div class="fi-im">${T.imagen(p)}${p.agotado ? '<span class="fi-et">Sin stock</span>' : ''}</div>
        <p class="fi-c">${esc(p.categoria || '')}</p><h3>${esc(p.nombre)}</h3>${p.detalle ? `<p class="fi-d">${esc(p.detalle)}</p>` : ''}
        ${ts.length > 1 ? `<div class="meds" role="radiogroup" aria-label="${esc(PTM)} de ${esc(p.nombre)}">${ts.map(t => `<button type="button" role="radio" data-med="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ts.length ? `<p class="fi-d">${esc(PTM)}: ${esc(ts[0])}</p>` : ''}
        <div class="fi-pie"><b>${plata(T.precioDe(p, sel))}</b>${p.agotado ? `<a class="lnk" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="sumar" data-add aria-label="Sumar ${esc(p.nombre)} a la lista">${en ? 'Otro +' : 'Sumar +'}</button>`}</div></article>`;
    }).join('');
    flechas();
  }
  const g = $('#gondola');
  function flechas() { const a = g.scrollLeft <= 4, b = g.scrollLeft + g.clientWidth >= g.scrollWidth - 4; $('[data-g="-1"]').disabled = a; $('[data-g="1"]').disabled = b }
  g.addEventListener('scroll', () => requestAnimationFrame(flechas), { passive: true });
  $('#tienda').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), m = e.target.closest('[data-med]'), ad = e.target.closest('[data-add]'), fl = e.target.closest('[data-g]');
    if (c) { ti.cat = c.dataset.cat; g.scrollLeft = 0; pintarTienda() }
    if (m) { const sl = g.scrollLeft; ti.med[+m.closest('[data-pi]').dataset.pi] = m.dataset.med; pintarTienda(); g.scrollLeft = sl }
    if (ad) { const sl = g.scrollLeft, i = +ad.closest('[data-pi]').dataset.pi; if (T.agregar(i, ti.med[i] || T.tallesDe(P[i])[0] || '')) { pintarTienda(); g.scrollLeft = sl } }
    if (fl) { const c1 = g.querySelector('.ficha'); g.scrollBy({ left: +fl.dataset.g * ((c1 ? c1.offsetWidth : 260) + 16) * (innerWidth < 700 ? 1 : 2), behavior: 'smooth' }) }
  });

  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  dibujar(); pintarDespiece(); pintarTienda(); revisar();
  window.__escuadra = { st, ti };
})();
