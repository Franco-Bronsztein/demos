/* Diseño "Llave" (ferretería y cerrajería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el tablero perforado. Las herramientas cuelgan de su gancho con la etiqueta de precio; al tocarlas se balancean
   y se abren de cerca (foto, medidas, precio, sumar a la lista). Arriba, una llave grande cuyos dientes se tallan con el scroll
   y el mostrador como lista grande de servicios: cada uno abre una consulta que sale por WhatsApp.
   Sin turnos: la lista y las consultas quedan en el panel (Pedidos), con assets/tienda.js. */
(() => {
  document.documentElement.classList.add('js');
  const T = Tienda, P = T.P;
  const D0 = window.DATOS || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const nombre = N.nombre || 'Ferretería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const aro = '<svg class="aro" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="5"/><circle cx="8" cy="12" r="1.6"/><path d="M13 12h9v3M18 12v2.5"/></svg>';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : aro + esc(N.logoTexto || nombre);
  const CATS = T.cats(), PT = T.PT, PTM = PT.charAt(0).toUpperCase() + PT.slice(1);
  const PAL = { Herramientas: 'martillo', Fijaciones: 'tornillo', Pintura: 'rodillo', Electricidad: 'foco', Plomería: 'canilla', Cerrajería: 'candado' };

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#mostrador">Mostrador</a><a href="#tablero">Tablero</a><a href="#visitanos">Visitanos</a></nav><button class="btn sm" type="button" data-consulta>Escribinos</button></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div class="hero-t"><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
    <div class="acts"><a class="btn" href="#mostrador" data-magnetico>Ver el mostrador</a><a class="lnk" href="#tablero">Ver el tablero</a></div></div>
  <div class="llave-g" aria-hidden="true">
    <div class="ojo ph">${foto(PO.foto, PO.fotoTexto, true)}</div>
    <svg class="llave" viewBox="0 0 600 220"><path class="cuerpo" d="M196 92h360v36H196"/><path class="ranura" d="M230 110h300"/></svg><svg class="llave" viewBox="0 0 600 220" data-dibuja><path class="dientes" d="M556 128v24h-26v-16h-24v30h-28v-22h-26v14h-30v-28h-24v22h-30v-24"/></svg>
  </div>
</div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.mostradorTitulo || 'El mostrador')}</h2>${D0.mostradorTexto ? `<p class="mut">${esc(D0.mostradorTexto)}</p>` : ''}</div>
  <ol class="filas" id="filas"></ol>
</div></section>

<section class="sec tablero-s" id="tablero"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'El tablero')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${T.dibujo(PAL[c] || 'llave')}${esc(c)}</button>`).join('')}</div>
  <div class="tablero" id="tab"></div>
</div></section>

<section class="sec vis" id="visitanos"><div class="wrap vis-g">
  <div><h2 data-revela>Pasá por el local</h2>${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <ul class="llavero">${(D0.horarios || []).map(h => `<li><span>${esc(h[0])}</span><b>${esc(h[1])}</b></li>`).join('')}</ul>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="lnk" id="waVis" href="#" target="_blank" rel="noopener">WhatsApp</a>${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div>${T.preguntas('Preguntas')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><p class="pie-n" data-estira>${esc(N.logoTexto || nombre)}</p><div class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>${esc(D0.direccion || '')}</span></div></div></footer>
<dialog class="ficha" id="ficha" aria-labelledby="fiT"></dialog><dialog class="ficha consulta" id="consulta" aria-labelledby="cqT"></dialog>`;

  /* ---------- el mostrador: cada servicio abre una consulta ---------- */
  const SV = (D0.servicios || []).filter(s => s && s.nombre).map((s, i) => ({ ...s, i })), e2 = esc;
  $('#waVis').href = T.wa('Hola! Quería hacer una consulta.');
  $('#filas').innerHTML = SV.map((s, k) => `<li><button type="button" class="fila" data-consulta="${s.i}"><span class="f-n">${String(k + 1).padStart(2, '0')}</span><span class="f-ic">${T.dibujo(s.dibujo || 'llavecopia')}</span><span class="f-t"><b>${e2(s.nombre)}</b>${s.detalle ? `<small>${e2(s.detalle)}</small>` : ''}</span><span class="f-d">${e2(s.duracion || '')}</span><em>${e2(plata(s.precio))}</em><i aria-hidden="true">→</i></button></li>`).join('');

  /* ---------- el tablero: herramientas colgadas ---------- */
  const ti = { cat: '', med: {} };
  function pintarTab() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const L = P.filter(p => !ti.cat || p.categoria === ti.cat);
    $('#tab').innerHTML = L.map((p, k) => `<button type="button" class="colg${p.agotado ? ' agot' : ''}${T.tiene(p.i) ? ' en' : ''}" data-pi="${p.i}" style="--g:${[-3, 2, -1, 3, -2, 1][k % 6]}deg" aria-label="${esc(p.nombre)}, ${esc(T.precioTxt(p))}"><span class="gancho" aria-hidden="true"></span><span class="obj">${T.dibujo(p.dibujo)}</span><span class="tag"><b>${esc(p.nombre)}</b><i>${p.agotado ? 'Sin stock' : esc(T.precioTxt(p))}</i></span>${T.tiene(p.i) ? '<span class="ya" aria-hidden="true">✓</span>' : ''}</button>`).join('');
  }
  const fi = $('#ficha');
  function abrirFicha(i) {
    const p = P[i], ts = T.tallesDe(p), sel = ti.med[i] || ts[0] || '';
    fi.dataset.pi = i;
    fi.innerHTML = `<div class="fi-in"><button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      <div class="fi-im">${T.imagen(p, true)}</div>
      <div class="fi-t"><p class="fi-c">${esc(p.categoria || '')}</p><h3 id="fiT">${esc(p.nombre)}</h3>${p.detalle ? `<p class="mut">${esc(p.detalle)}</p>` : ''}
        ${ts.length > 1 ? `<div class="meds" role="radiogroup" aria-label="${esc(PTM)}">${ts.map(t => `<button type="button" role="radio" data-med="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ts.length ? `<p class="mut">${esc(PTM)}: ${esc(ts[0])}</p>` : ''}
        <p class="fi-p">${plata(T.precioDe(p, sel))}</p>
        ${p.agotado ? `<a class="btn" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame cuando llegue</a>` : `<button class="btn" type="button" data-add>${T.tiene(p.i) ? 'Sumar otro a la lista' : 'Sumar a la lista'}</button>`}</div></div>`;
    if (!fi.open) fi.showModal();
  }
  $('#tablero').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), b = e.target.closest('.colg');
    if (c) { ti.cat = c.dataset.cat; pintarTab() }
    if (b) { b.classList.remove('hamaca'); void b.offsetWidth; b.classList.add('hamaca'); abrirFicha(+b.dataset.pi) }
  });
  fi.addEventListener('click', e => {
    if (e.target === fi || e.target.closest('[data-cerrar]')) return fi.close();
    const i = +fi.dataset.pi, m = e.target.closest('[data-med]');
    if (m) { ti.med[i] = m.dataset.med; abrirFicha(i) }
    if (e.target.closest('[data-add]')) { if (T.agregar(i, ti.med[i] || T.tallesDe(P[i])[0] || '')) { pintarTab(); const bt = fi.querySelector('[data-add]'); bt.textContent = 'En tu lista ✓'; setTimeout(() => fi.open && fi.close(), 650) } }
  });

  const cq = $('#consulta');
  function abrirConsulta(i) {
    const s = i != null && i !== '' ? SV[+i] : null;
    cq.dataset.s = s ? s.i : '';
    cq.innerHTML = `<div class="cq-in"><button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      ${s ? `<span class="cq-ic">${T.dibujo(s.dibujo || 'llavecopia')}</span>` : ''}<h3 id="cqT">${esc(s ? s.nombre : 'Escribinos')}</h3>${s ? `<p class="mut">${esc(s.detalle || '')}${s.duracion ? ' · ' + esc(s.duracion) : ''} · <b>${esc(plata(s.precio))}</b></p>` : '<p class="mut">Contanos qué necesitás. Por WhatsApp nos podés mandar una foto.</p>'}
      <label class="cq-c"><span>Tu consulta</span><textarea id="cqQ" rows="3">${s ? esc(`Quería consultar por ${s.nombre.toLowerCase()}. ¿Cuándo puedo pasar?`) : ''}</textarea></label>
      ${T.datosHTML('cq', { entrega: false })}<button class="btn" type="button" id="cqOk" disabled>Completá tu nombre</button></div>`;
    if (!cq.open) cq.showModal(); revisarC();
  }
  function revisarC() { const b = $('#cqOk'); if (!b) return; const dt = T.datosLeer(cq, 'cq'), q = $('#cqQ').value.trim(); const falta = q.length < 4 ? 'Escribí tu consulta' : dt.falta; b.disabled = !!falta; b.textContent = falta || 'Consultar por WhatsApp' }
  document.addEventListener('click', e => { const b = e.target.closest('[data-consulta]'); if (b) abrirConsulta(b.dataset.consulta) });
  cq.addEventListener('input', revisarC);
  cq.addEventListener('click', e => {
    if (e.target === cq || e.target.closest('[data-cerrar]')) return cq.close();
    if (e.target.closest('#cqOk')) {
      const dt = T.datosLeer(cq, 'cq'); if (!dt.ok) return; const s = cq.dataset.s !== '' ? SV[+cq.dataset.s] : null;
      T.pedido({ tipo: s ? 'Consulta: ' + s.nombre : 'Consulta', titulo: 'Tengo una consulta:', lineas: [$('#cqQ').value.trim()], nombre: dt.nombre, whatsapp: dt.whatsapp });
      cq.querySelector('.cq-in').innerHTML = `<button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button><h3>¡Listo, ${esc(dt.nombre.split(' ')[0])}!</h3><p class="mut">Se abrió WhatsApp con tu consulta. Te contestamos enseguida.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a>`;
    }
  });

  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintarTab();
  window.__llave = { ti };
})();
