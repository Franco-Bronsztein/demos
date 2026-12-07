/* Diseño "Bulón" (ferretería con alquiler de herramientas) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la grilla de alquiler (herramienta × días). Se toca el día de retiro y, si se quiere más tiempo, el último día;
   arma el total con el depósito y la devolución, y se pide por WhatsApp. El pedido queda en el panel (Alquileres)
   y esos días se tachan solos en la grilla (si el negocio lo cancela, se liberan). La tienda es una lista de precios
   con buscador, como la del mostrador. Sin turnos: todo sale por WhatsApp con assets/tienda.js. */
(() => {
  document.documentElement.classList.add('js');
  const T = Tienda, P = T.P, D = window.DATOS || {}, esc = T.esc, plata = T.plata;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const N = D.negocio || {}, PO = D.portada || {}, nombre = N.nombre || 'Ferretería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<svg class="hex" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z"/><circle cx="12" cy="12" r="3.6"/></svg>${esc(N.logoTexto || nombre)}`;
  const AL = (D.alquiler || []).filter(h => h && h.nombre).map((h, i) => ({ ...h, i }));
  const SV = (D.servicios || []).filter(s => s && s.nombre).map((s, i) => ({ ...s, i }));
  const MAXD = Math.max(1, +D.maxDias || 3), CERR = (D.diasCerrados || ['dom']).map(Agenda.dia);
  const CATS = T.cats(), PT = T.PT, PTM = PT.charAt(0).toUpperCase() + PT.slice(1);
  const CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], NOMD = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const DIAS = []; for (let k = 0; k < 12; k++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k); DIAS.push(d) }
  const iso = Agenda.iso, cerrado = d => CERR.includes(d.getDay());
  const fTxt = d => `${NOMD[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;

  /* ¿está alquilada ese día? Lo que se pidió desde la página (y no se canceló) + unos de ejemplo para la demo */
  function ocupados() {
    const o = {}, db = Agenda.Store.cargar();
    (db.consultas || []).filter(c => c.tipo === 'Alquiler' && c.estado !== 'cancelado' && c.herramienta && c.desde).forEach(c => {
      const d0 = Agenda.desdeIso(c.desde); for (let k = 0; k < (+c.dias || 1); k++) { const d = new Date(d0); d.setDate(d.getDate() + k); o[c.herramienta + '|' + iso(d)] = true }
    });
    if (D.alquilerOcupadosDeEjemplo) AL.forEach(h => DIAS.forEach((d, k) => { const x = (h.i * 7 + d.getDate() * 13 + d.getMonth() * 5) % 9; if (k > 0 && x === 0) o[h.nombre + '|' + iso(d)] = true }));
    return o;
  }
  let OC = ocupados();
  const libre = (h, d) => !OC[h.nombre + '|' + iso(d)];

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#alquiler">Alquiler</a><a href="#precios">Lista de precios</a><a href="#mostrador">Mostrador</a><a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#alquiler">Alquilar</a></div></header>
<main id="top">
<section class="hero"><div class="cinta" aria-hidden="true"></div><div class="wrap hero-g">
  <div><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#alquiler" data-magnetico>Ver qué hay para alquilar</a><a class="lnk" href="#precios">Lista de precios</a></div></div>
  <div class="hero-f"><div class="hf-foto ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div>
    <div class="hoy"><p class="hoy-t">Para retirar hoy</p><ul id="hoyL"></ul></div></div>
</div></section>

<section class="sec alquiler" id="alquiler"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.alquilerTitulo || 'Alquiler de herramientas')}</h2>${D.alquilerTexto ? `<p class="mut">${esc(D.alquilerTexto)}</p>` : ''}</div>
  <div class="al-g">
    <div class="grilla-w"><table class="grilla" id="grilla"></table></div>
    <aside class="al-r" id="alR" aria-live="polite"></aside>
  </div>
</div></section>

<section class="sec precios" id="precios"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.preciosTitulo || 'Lista de precios')}</h2>${D.preciosTexto ? `<p class="mut">${esc(D.preciosTexto)}</p>` : ''}</div>
  <div class="pl-bar"><label class="buscar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="buscar" type="search" placeholder="Buscá: tarugo, látex, pinza…" aria-label="Buscar en la lista de precios"></label>
    <div class="cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div></div>
  <div class="lista" role="table" aria-label="Lista de precios"><div class="li-cab" role="row"><span role="columnheader">Producto</span><span role="columnheader">${esc(PTM)}</span><span role="columnheader">Precio</span><span></span></div><div id="filas"></div></div>
  <p class="vacio" id="plVac" hidden>No encontramos eso. Escribinos por WhatsApp y te decimos si lo tenemos.</p>
</div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap mo-g">
  <div><h2 data-revela>${esc(D.mostradorTitulo || 'En el mostrador')}</h2>${D.mostradorTexto ? `<p class="mut">${esc(D.mostradorTexto)}</p>` : ''}
    <ul class="servs">${SV.map(s => `<li><button type="button" class="serv" data-s="${s.i}" aria-pressed="false"><span class="sv-ic">${T.dibujo(s.dibujo || 'llavecopia')}</span><b>${esc(s.nombre)}</b><em>${esc(plata(s.precio))}</em></button></li>`).join('')}</ul></div>
  <div class="mo-f" id="moF"><label class="campo"><span>Tu consulta</span><textarea id="cq" rows="3" placeholder="Contanos qué necesitás"></textarea></label>${T.datosHTML('cs', { entrega: false })}<button class="btn" type="button" id="consultar" disabled>Escribí tu consulta</button></div>
</div></section>

<section class="sec vis" id="visitanos"><div class="wrap vis-g">
  <div><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}<dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${D.whatsapp ? `<a class="lnk" href="${T.wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div>${T.preguntas('Preguntas frecuentes')}</div>
</div></section>
</main>
<footer class="pie"><div class="cinta" aria-hidden="true"></div><div class="wrap"><p class="pie-n" data-estira>${esc(N.logoTexto || nombre)}</p><div class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>${esc(D.direccion || '')}</span></div></div></footer>`;

  /* ---------- grilla de alquiler ---------- */
  const al = { h: null, d0: null, n: 0 };
  const sel = (h, k) => al.h === h.i && k >= al.d0 && k < al.d0 + al.n;
  const puedeHasta = (h, k) => { if (al.h !== h.i || al.d0 == null || k < al.d0 || k - al.d0 + 1 > MAXD) return false; for (let j = al.d0; j <= k; j++) if (!libre(h, DIAS[j])) return false; return true };
  function pintarGrilla() {
    $('#grilla').innerHTML = `<thead><tr><th scope="col">Herramienta</th>${DIAS.map((d, k) => `<th scope="col" class="${cerrado(d) ? 'ce' : ''}"><span>${k === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b></th>`).join('')}</tr></thead>
      <tbody>${AL.map(h => `<tr class="${al.h === h.i ? 'on' : ''}"><th scope="row"><span class="g-ic">${T.dibujo(h.dibujo || 'taladro')}</span><span class="g-t"><b>${esc(h.nombre)}</b><small>${plata(h.precioDia)} por día</small></span></th>
        ${DIAS.map((d, k) => { const lb = libre(h, d), ce = cerrado(d), s = sel(h, k); const ok = lb && (!ce || (al.h === h.i && k > al.d0 && puedeHasta(h, k))); return `<td><button type="button" class="cel${lb ? '' : ' oc'}${ce ? ' ce' : ''}${s ? ' sel' : ''}${s && k === al.d0 ? ' ini' : ''}" data-h="${h.i}" data-k="${k}" ${ok || s ? '' : 'disabled'} aria-label="${esc(h.nombre)}, ${fTxt(d)}: ${!lb ? 'alquilada' : ce ? 'cerrado' : 'libre'}"></button></td>` }).join('')}</tr>`).join('')}</tbody>`;
    pintarResumen(); pintarHoy();
  }
  function pintarHoy() { const d = DIAS[0]; const L = cerrado(d) ? [] : AL.filter(h => libre(h, d)); $('#hoyL').innerHTML = L.length ? L.slice(0, 4).map(h => `<li><span>${esc(h.nombre)}</span><b>${plata(h.precioDia)}</b></li>`).join('') : '<li><span>Hoy está cerrado: mirá los próximos días.</span></li>' }
  const devolucion = () => { const d = new Date(DIAS[al.d0]); d.setDate(d.getDate() + al.n); while (cerrado(d)) d.setDate(d.getDate() + 1); return d };
  function pintarResumen() {
    const h = al.h != null ? AL[al.h] : null;
    if (!h) { $('#alR').innerHTML = `<p class="r-v">Elegí una herramienta y el día que la retirás.</p><ul class="ley"><li><i class="cel"></i>Libre</li><li><i class="cel oc"></i>Alquilada</li><li><i class="cel ce"></i>Cerrado</li></ul>`; return }
    const tot = h.precioDia * al.n, d = DIAS[al.d0], dv = devolucion();
    $('#alR').innerHTML = `<div class="r-h"><span class="g-ic">${T.dibujo(h.dibujo || 'taladro')}</span><div><h3>${esc(h.nombre)}</h3>${h.detalle ? `<p class="mut">${esc(h.detalle)}</p>` : ''}</div></div>
      <dl class="r-l"><div><dt>Retirás</dt><dd>${fTxt(d)}</dd></div><div><dt>Días</dt><dd>${al.n} de ${MAXD} máx.</dd></div><div><dt>Devolvés</dt><dd>${fTxt(dv)}</dd></div><div><dt>Depósito</dt><dd>${plata(h.deposito)} <small>(se devuelve)</small></dd></div></dl>
      <p class="r-t"><span>Alquiler</span><b>${plata(tot)}</b></p>
      ${T.datosHTML('al', { entrega: false })}<button class="btn" type="button" id="alOk">Pedir por WhatsApp</button><button class="lnkb" type="button" id="alX">Elegir otra</button>`;
    revisarAl();
  }
  function revisarAl() { const b = $('#alOk'); if (!b) return; const dt = T.datosLeer($('#alR'), 'al'); b.disabled = !dt.ok; b.textContent = dt.falta || 'Pedir por WhatsApp' }
  $('#grilla').addEventListener('click', e => {
    const c = e.target.closest('.cel'); if (!c || c.disabled) return; const h = AL[+c.dataset.h], k = +c.dataset.k;
    if (al.h === h.i && k === al.d0) { al.h = null; al.d0 = null; al.n = 0 }
    else if (al.h === h.i && puedeHasta(h, k)) al.n = k - al.d0 + 1;
    else if (!cerrado(DIAS[k])) { al.h = h.i; al.d0 = k; al.n = 1 }
    pintarGrilla();
  });
  $('#alR').addEventListener('input', revisarAl);
  $('#alR').addEventListener('click', e => {
    if (e.target.closest('#alX')) { al.h = null; al.d0 = null; al.n = 0; return pintarGrilla() }
    if (!e.target.closest('#alOk')) return;
    const h = AL[al.h], dt = T.datosLeer($('#alR'), 'al'); if (!h || !dt.ok) return;
    const d = DIAS[al.d0], last = new Date(d); last.setDate(last.getDate() + al.n - 1); const dv = devolucion(), tot = h.precioDia * al.n;
    T.pedido({ tipo: 'Alquiler', titulo: 'Quiero alquilar una herramienta:', lineas: [`${h.nombre} · ${al.n} día${al.n > 1 ? 's' : ''}`, `Retiro: ${fTxt(d)}`, `Devolución: ${fTxt(dv)}`, `Depósito: ${plata(h.deposito)} (se devuelve)`], total: tot, nombre: dt.nombre, whatsapp: dt.whatsapp,
      datos: { herramienta: h.nombre, desde: iso(d), hasta: iso(last), dias: al.n, estado: 'nuevo', items: [{ nombre: 'Alquiler: ' + h.nombre, categoria: 'Alquiler', talle: '', cant: al.n, precio: h.precioDia }] } });
    const nom = h.nombre; al.h = null; al.d0 = null; al.n = 0; OC = ocupados(); pintarGrilla();
    $('#alR').innerHTML = `<div class="enviado"><h3>¡Pedido enviado!</h3><p class="mut">Se abrió WhatsApp con el alquiler de ${esc(nom)}. Te confirmamos por ahí.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></div>`;
  });
  Agenda.Store.escuchar(() => { OC = ocupados(); pintarGrilla() });

  /* ---------- lista de precios con buscador ---------- */
  const ti = { cat: '', q: '', med: {} };
  const norm = t => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function pintarLista() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const q = norm(ti.q), L = P.filter(p => (!ti.cat || p.categoria === ti.cat) && (!q || norm(p.nombre + ' ' + (p.detalle || '') + ' ' + (p.categoria || '')).includes(q)));
    $('#plVac').hidden = !!L.length;
    $('#filas').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), s = ti.med[p.i] || ts[0] || '', en = T.tiene(p.i);
      return `<div class="fila${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" role="row" data-pi="${p.i}"><span class="f-p" role="cell"><span class="f-ic">${T.imagen(p)}</span><span><b>${esc(p.nombre)}</b><small>${esc(p.detalle || '')}</small></span></span>
        <span role="cell" class="f-m">${ts.length > 1 ? `<select data-med aria-label="${esc(PTM)} de ${esc(p.nombre)}">${ts.map(t => `<option ${t === s ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : esc(ts[0] || '—')}</span>
        <span role="cell" class="f-pr">${p.agotado ? '<em>Sin stock</em>' : plata(T.precioDe(p, s))}</span>
        <span role="cell">${p.agotado ? `<a class="lnk" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="mas" data-add aria-label="Sumar ${esc(p.nombre)} a la lista">${en ? '✓' : '+'}</button>`}</span></div>`;
    }).join('');
  }
  $('#precios').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), ad = e.target.closest('[data-add]');
    if (c) { ti.cat = c.dataset.cat; pintarLista() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi; if (T.agregar(i, ti.med[i] || T.tallesDe(P[i])[0] || '')) pintarLista() }
  });
  $('#precios').addEventListener('change', e => { const m = e.target.closest('[data-med]'); if (m) { ti.med[+m.closest('[data-pi]').dataset.pi] = m.value; pintarLista() } });
  $('#buscar').addEventListener('input', e => { ti.q = e.target.value; pintarLista() });

  /* ---------- mostrador: consulta por WhatsApp ---------- */
  const mo = { s: null }, f = $('#moF');
  function revisarC() { const dt = T.datosLeer(f, 'cs'), q = $('#cq').value.trim(), b = $('#consultar'); const falta = q.length < 4 ? 'Escribí tu consulta' : dt.falta; b.disabled = !!falta; b.textContent = falta || 'Consultar por WhatsApp' }
  $('#mostrador').addEventListener('click', e => {
    const s = e.target.closest('.serv');
    if (s) { mo.s = +s.dataset.s; $$('.serv').forEach(b => b.setAttribute('aria-pressed', b === s)); const q = $('#cq'); if (!q.value.trim() || q.dataset.auto) { q.value = `Quería consultar por ${SV[mo.s].nombre.toLowerCase()}. ¿Cuándo puedo pasar?`; q.dataset.auto = '1' } revisarC() }
    if (e.target.closest('#consultar')) {
      const dt = T.datosLeer(f, 'cs'); if (!dt.ok) return; const sv = mo.s != null ? SV[mo.s] : null;
      T.pedido({ tipo: sv ? 'Consulta: ' + sv.nombre : 'Consulta', titulo: 'Tengo una consulta:', lineas: [$('#cq').value.trim()], nombre: dt.nombre, whatsapp: dt.whatsapp });
      f.innerHTML = `<div class="enviado"><h3>¡Listo!</h3><p class="mut">Se abrió WhatsApp con tu consulta.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></div>`;
    }
  });
  f.addEventListener('input', e => { if (e.target.id === 'cq') delete e.target.dataset.auto; revisarC() });

  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintarGrilla(); pintarLista(); revisarC();
  window.__bulon = { al, ti, ocupados };
})();
