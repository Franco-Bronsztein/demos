/* Diseño "Tornillo" (ferretería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: "¿Qué se rompió en casa?" — un dibujo de la casa por dentro; tocás el lugar, elegís el problema y te arma
   el kit con los productos justos (con su medida y precio) y el paso a paso. La tienda son etiquetas colgadas
   y el mostrador junta los servicios (copias, afilado, cortes, color) con una consulta por WhatsApp.
   Sin turnos: la lista, el kit y las consultas salen por WhatsApp y quedan en el panel (Pedidos), con assets/tienda.js. */
(() => {
  document.documentElement.classList.add('js');
  const T = Tienda, P = T.P, D = window.DATOS || {}, esc = T.esc, plata = T.plata;
  const SV = (D.servicios || []).filter(s => s && s.nombre).map((s, i) => ({ ...s, i }));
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
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<span class="cabeza" aria-hidden="true"></span>${esc(N.logoTexto || nombre)}`;
  const AR = (D.arreglos || []).filter(a => a && a.problema).map((a, i) => ({ ...a, i }));
  const porNombre = n => P.find(p => p.nombre.trim().toLowerCase() === String(n).trim().toLowerCase());
  const CATS = T.cats();
  const PT = T.PT, PTM = PT.charAt(0).toUpperCase() + PT.slice(1);

  /* ---------- el dibujo de la casa: cada lugar es un ambiente que se puede tocar ---------- */
  const AMB = {
    Dormitorio: { r: [60, 160, 260, 125], pin: [196, 196] }, Baño: { r: [320, 160, 260, 125], pin: [470, 206] },
    Entrada: { r: [60, 285, 110, 135], pin: [115, 340] }, Living: { r: [170, 285, 210, 135], pin: [280, 360] }, Cocina: { r: [380, 285, 200, 135], pin: [470, 336] }
  };
  const ZON = [...new Set(AR.map(a => a.zona || 'Otros'))];
  const casa = `<svg class="casa" viewBox="0 0 640 440" role="img" aria-label="Dibujo de una casa por dentro: tocá un lugar">
  <g class="trazo">
    <path d="M36 164 320 38l284 126"/><path d="M452 92V58h30v47"/><path d="M8 420h624"/>
    <rect x="60" y="160" width="520" height="260"/><path d="M60 285h520M320 160v125M170 285v135M380 285v135"/>
    <rect x="96" y="232" width="150" height="30" rx="4"/><rect x="88" y="212" width="12" height="52" rx="3"/><rect x="110" y="222" width="34" height="12" rx="6"/><path d="M100 262v8M242 262v8"/>
    <rect x="240" y="180" width="56" height="40"/><path d="M268 180v40M240 200h56"/>
    <path d="M348 248h124v18a12 12 0 0 1-12 12h-100a12 12 0 0 1-12-12z"/><path d="M462 248v-58h-18"/><path class="gota" d="M444 198v6M438 204v6M450 204v6"/>
    <path d="M500 236h52"/><path d="M506 236a20 14 0 0 0 40 0"/><path d="M526 250v34"/><path d="M526 236v-12h9"/><rect x="508" y="180" width="36" height="36" rx="18"/>
    <rect x="86" y="318" width="60" height="102" rx="2"/><circle cx="134" cy="372" r="3.5"/><path d="M80 420h72"/>
    <path d="M190 392h120v-24a8 8 0 0 0-8-8H198a8 8 0 0 0-8 8z"/><path d="M190 380h120M196 392v12M304 392v12"/><path d="M244 318h96"/><path d="M252 318v-16M262 318v-20M274 318v-12M288 318v-18"/>
    <path d="M350 420v-74"/><path d="M336 346h28l-7-18h-14z"/>
    <path d="M392 362h176v58H392z"/><path d="M392 380h176M450 380v40M510 380v40"/><path d="M430 362v-18h16v6"/><rect x="450" y="300" width="114" height="30" rx="2"/><path d="M507 300v30"/>
  </g>
  <g class="manchas" aria-hidden="true"><path d="M160 186c8-6 20-2 22 6s-6 14-14 12-16-12-8-18z"/><circle cx="190" cy="214" r="4"/></g>
  ${Object.entries(AMB).map(([z, a]) => ZON.includes(z) ? `<g class="amb" data-zona="${esc(z)}" tabindex="0" role="button" aria-label="${esc(z)}: ${AR.filter(x => x.zona === z).length} arreglos"><rect x="${a.r[0]}" y="${a.r[1]}" width="${a.r[2]}" height="${a.r[3]}"/><text x="${a.r[0] + 12}" y="${a.r[1] + 22}">${esc(z)}</text><g class="pin" transform="translate(${a.pin[0]} ${a.pin[1]})"><circle r="16"/><text y="5">${AR.filter(x => x.zona === z).length}</text></g></g>` : '').join('')}
</svg>`;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#arreglos">Arreglos</a><a href="#tienda">Ferretería</a><a href="#mostrador">Mostrador</a><a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#mostrador">Consultanos</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t"><p class="desde">${esc(N.rubro || '')}${N.zona ? ' · ' + esc(N.zona) : ''}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    <div class="acts"><a class="btn" href="#arreglos" data-magnetico>¿Qué se rompió?</a><a class="lnk" href="#tienda">Ver la ferretería</a></div></div>
  <div class="hero-f"><svg class="hilo" viewBox="0 0 120 90" aria-hidden="true"><path d="M8 4c30 10 60 40 84 76"/></svg><div class="etiqueta ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div></div>
</div><div class="regla" aria-hidden="true"></div></section>

<section class="sec arreglos" id="arreglos"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.arreglosTitulo || '¿Qué se rompió en casa?')}</h2>${D.arreglosTexto ? `<p class="mut">${esc(D.arreglosTexto)}</p>` : ''}</div>
  <div class="ar-g">
    <div class="ar-casa">${casa}<div class="zonas desvanece" role="tablist" aria-label="Lugares de la casa">${ZON.map(z => `<button type="button" role="tab" data-zona="${esc(z)}" aria-selected="false">${esc(z)}</button>`).join('')}</div></div>
    <div class="ar-p" id="arP" aria-live="polite"></div>
  </div>
</div></section>

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.tiendaTitulo || 'La ferretería')}</h2>${D.tiendaTexto ? `<p class="mut">${esc(D.tiendaTexto)}</p>` : ''}</div>
  <div class="cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="etqs" id="etqs"></div>
</div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap mo-g">
  <div class="mo-t"><h2 data-revela>${esc(D.mostradorTitulo || 'En el mostrador')}</h2>${D.mostradorTexto ? `<p class="mut">${esc(D.mostradorTexto)}</p>` : ''}
    <div class="tiras" role="radiogroup" aria-label="Servicios">${SV.map((s, k) => `<button type="button" role="radio" class="tira" data-s="${s.i}" aria-checked="false"><span class="t-n">${String(k + 1).padStart(2, '0')}</span><span class="s-ic">${T.dibujo(s.dibujo || 'llavecopia')}</span><span class="s-t"><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')}</small></span><em>${esc(plata(s.precio))}</em></button>`).join('')}</div></div>
  <div class="mo-f" id="moF">
    <h3>Mandanos tu consulta</h3><p class="mut">Si no sabés cómo se llama lo que buscás, contalo con tus palabras. Por WhatsApp nos podés mandar una foto.</p>
    <label class="campo"><span>¿Qué necesitás?</span><textarea id="cq" rows="4" placeholder="Ej: necesito una copia de la llave de la puerta y un cuerito para la canilla del baño"></textarea></label>
    ${T.datosHTML('cs', { entrega: false })}
    <button class="btn" type="button" id="consultar" disabled>Contanos qué necesitás</button>
  </div>
</div></section>

<section class="sec visitanos" id="visitanos"><div class="wrap vs-g">
  <div>${T.preguntas('Lo que más nos preguntan')}</div>
  <div class="vs-d"><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
    <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${D.whatsapp ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
</div></section>
</main>
<footer class="pie"><div class="regla" aria-hidden="true"></div><div class="wrap"><p class="pie-n" data-estira>${esc(N.logoTexto || nombre)}</p><div class="pie-l"><p>© ${new Date().getFullYear()} ${esc(nombre)}</p>${D.direccion ? `<p>${esc(D.direccion)}</p>` : ''}</div></div></footer>`;

  /* ---------- arreglos: lugar → problema → kit + paso a paso ---------- */
  const ar = { z: ZON[0] || '', a: null, fuera: {}, med: {} };
  function kitDe(a) { return (a.kit || []).map(porNombre).filter(Boolean) }
  function medidaDe(p) { const ts = T.tallesDe(p); return ar.med[p.i] || ts[0] || '' }
  function pintarAr() {
    $$('[data-zona]').forEach(b => { const on = b.dataset.zona === ar.z; b.classList.toggle('on', on); if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', on) });
    const L = AR.filter(a => (a.zona || 'Otros') === ar.z);
    if (ar.a != null && !L.some(a => a.i === ar.a)) ar.a = null;
    const a = ar.a != null ? AR[ar.a] : null;
    let h = `<p class="ar-z">${esc(ar.z)}</p><div class="probs" role="radiogroup" aria-label="Problemas">${L.map(x => `<button type="button" role="radio" data-prob="${x.i}" aria-checked="${ar.a === x.i}"><span>${esc(x.problema)}</span><i aria-hidden="true">→</i></button>`).join('')}</div>`;
    if (!a) h += `<p class="ar-vac">Elegí el problema y te decimos qué llevar.</p>`;
    else {
      const kit = kitDe(a), sel = kit.filter(p => !ar.fuera[a.i + '|' + p.i] && !p.agotado);
      const tot = sel.reduce((s, p) => s + (+T.precioDe(p, medidaDe(p)) || 0), 0);
      h += `<div class="kit"><h3>Te va a hacer falta</h3><ul>${kit.map(p => { const ts = T.tallesDe(p), k = a.i + '|' + p.i, on = !ar.fuera[k] && !p.agotado; return `<li class="${on ? '' : 'off'}"><label class="k-c"><input type="checkbox" data-kit="${p.i}" ${on ? 'checked' : ''} ${p.agotado ? 'disabled' : ''}><span class="k-im">${T.imagen(p)}</span><span class="k-t"><b>${esc(p.nombre)}</b><small>${p.agotado ? 'Sin stock por ahora' : esc(p.detalle || '')}</small></span></label>${ts.length > 1 ? `<select data-kmed="${p.i}" aria-label="${esc(PTM)} de ${esc(p.nombre)}">${ts.map(t => `<option ${medidaDe(p) === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ts.length ? `<span class="k-m">${esc(ts[0])}</span>` : '<span></span>'}<b class="k-p">${plata(T.precioDe(p, medidaDe(p)))}</b></li>` }).join('')}</ul>
        <div class="kit-pie"><p>Total aproximado <b>${plata(tot)}</b></p><button class="btn" type="button" id="kitAdd" ${sel.length ? '' : 'disabled'}>${sel.length ? `Sumar ${sel.length} a mi lista` : 'Elegí algo'}</button></div></div>
        ${(a.pasos || []).length ? `<div class="pasos"><h3>Cómo se hace</h3><ol>${a.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>` : ''}
        ${a.servicio && SV.some(s => s.nombre === a.servicio) ? `<a class="lnk ar-s" href="#mostrador" data-irsvc="${SV.find(s => s.nombre === a.servicio).i}">Consultar por ${esc(a.servicio.toLowerCase())} →</a>` : ''}
        <a class="lnk ar-f" href="${wa(`Hola! Tengo este problema: ${a.problema}. ¿Me ayudan a ver qué llevar? Les mando una foto.`)}" target="_blank" rel="noopener">¿No es esto? Mandanos una foto</a>`;
    }
    $('#arP').innerHTML = h;
  }
  const irZona = z => { if (!ZON.includes(z)) return; ar.z = z; ar.a = null; pintarAr() };
  $('#arreglos').addEventListener('click', e => {
    const z = e.target.closest('[data-zona]'), pr = e.target.closest('[data-prob]');
    if (z) irZona(z.dataset.zona);
    if (pr) { ar.a = +pr.dataset.prob; pintarAr(); if (innerWidth < 860) $('#arP').scrollIntoView({ block: 'start', behavior: 'smooth' }) }
    if (e.target.closest('#kitAdd')) {
      const a = AR[ar.a]; let n = 0; kitDe(a).forEach(p => { if (!ar.fuera[a.i + '|' + p.i] && T.agregar(p.i, medidaDe(p))) n++ });
      const b = $('#kitAdd'); b.textContent = `Listo: ${n} en tu lista ✓`; b.classList.add('ok'); pintarTienda();
    }
  });
  $('#arreglos').addEventListener('keydown', e => { const z = e.target.closest('.amb'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); irZona(z.dataset.zona) } });
  $('#arreglos').addEventListener('change', e => {
    const k = e.target.closest('[data-kit]'), m = e.target.closest('[data-kmed]');
    if (k) { ar.fuera[ar.a + '|' + k.dataset.kit] = !k.checked; pintarAr() }
    if (m) { ar.med[+m.dataset.kmed] = m.value; pintarAr() }
  });

  /* ---------- tienda: etiquetas colgadas ---------- */
  const ti = { cat: '', med: {} };
  function pintarTienda() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const L = P.filter(p => !ti.cat || p.categoria === ti.cat);
    $('#etqs').innerHTML = L.map((p, k) => {
      const ts = T.tallesDe(p), sel = ti.med[p.i] || ts[0] || '', en = T.tiene(p.i);
      return `<article class="etq${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}" style="--g:${[-1.4, .9, -.5, 1.3, -.9, .4][k % 6]}deg"><span class="ojal" aria-hidden="true"></span>
        <div class="etq-im">${T.imagen(p)}${p.agotado ? '<span class="sello">Sin stock</span>' : ''}</div>
        <p class="etq-c">${esc(p.categoria || '')}</p><h3>${esc(p.nombre)}</h3>${p.detalle ? `<p class="etq-d">${esc(p.detalle)}</p>` : ''}
        ${ts.length > 1 ? `<div class="meds" role="radiogroup" aria-label="${esc(PTM)} de ${esc(p.nombre)}">${ts.map(t => `<button type="button" role="radio" data-med="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ts.length ? `<p class="m1">${esc(ts[0])}</p>` : ''}
        <div class="etq-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="lnk" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="sumar" data-add ${ts.length > 1 && !sel ? 'disabled' : ''}>${en ? 'Otro más' : ts.length > 1 && !sel ? `Elegí ${esc(PT)}` : 'Sumar'}</button>`}</div></article>`;
    }).join('');
  }
  $('#tienda').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), m = e.target.closest('[data-med]'), ad = e.target.closest('[data-add]');
    if (c) { ti.cat = c.dataset.cat; pintarTienda() }
    if (m) { ti.med[+m.closest('[data-pi]').dataset.pi] = m.dataset.med; pintarTienda() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, ti.med[i] || ts[0] || '')) pintarTienda() }
  });

  /* ---------- mostrador: servicios + consulta por WhatsApp (queda en el panel) ---------- */
  const mo = { s: null };
  const f = $('#moF');
  function revisar() { const q = $('#cq').value.trim(), dt = T.datosLeer(f, 'cs'), b = $('#consultar'); const falta = q.length < 4 ? 'Contanos qué necesitás' : dt.falta; b.disabled = !!falta; b.textContent = falta || 'Consultar por WhatsApp' }
  function elegir(i) {
    mo.s = i; $$('.tira').forEach(b => b.setAttribute('aria-checked', +b.dataset.s === i)); const s = SV[i];
    const q = $('#cq'); if (!q.value.trim() || q.dataset.auto) { q.value = `Quería consultar por: ${s.nombre.toLowerCase()}. ¿Cuándo puedo pasar?`; q.dataset.auto = '1' } revisar();
  }
  $('#mostrador').addEventListener('click', e => { const t = e.target.closest('.tira'); if (t) elegir(+t.dataset.s) });
  f.addEventListener('input', e => { if (e.target.id === 'cq') delete e.target.dataset.auto; revisar() });
  $('#consultar').onclick = () => {
    const dt = T.datosLeer(f, 'cs'); if (!dt.ok) return revisar(); const s = mo.s != null ? SV[mo.s] : null;
    T.pedido({ tipo: s ? 'Consulta: ' + s.nombre : 'Consulta', titulo: 'Tengo una consulta:', lineas: [$('#cq').value.trim()], nombre: dt.nombre, whatsapp: dt.whatsapp });
    f.innerHTML = `<div class="enviado"><h3>¡Listo, ${esc(dt.nombre.split(' ')[0])}!</h3><p class="mut">Se abrió WhatsApp con tu consulta. Si querés, mandanos una foto por ahí y te contestamos enseguida.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></div>`;
  };
  document.addEventListener('click', e => { const sv = e.target.closest('[data-irsvc]'); if (sv) elegir(+sv.dataset.irsvc) });

  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista', vacio: 'Todavía no sumaste nada. Probá con "¿Qué se rompió?".' });
  pintarAr(); pintarTienda(); revisar();
  window.__tornillo = { ar, ti, mo };
})();
