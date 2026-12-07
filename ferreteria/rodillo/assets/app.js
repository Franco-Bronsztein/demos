/* Diseño "Rodillo" (pinturería y ferretería) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el probador de color. Un living dibujado cambia de color de pared al tocar una muestra; abajo se calculan los litros
   (metros de pared, alto, aberturas y manos) y la combinación de latas más barata. Las latas se suman a la lista con el color,
   y "Pedila preparada" manda el pedido del color con sus latas por WhatsApp (retiro o envío).
   Sin turnos: todo queda en el panel (Pedidos), con assets/tienda.js. */
(() => {
  document.documentElement.classList.add('js');
  const T = Tienda, P = T.P, D = window.DATOS || {}, esc = T.esc, plata = T.plata;
  const N = D.negocio || {}, PO = D.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'Pinturería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D.seo || {}).titulo || nombre;
  const wa = T.wa;
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : `<svg class="gota-l" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>${esc(N.logoTexto || nombre)}`;
  const COL = (D.coloresPintura || []).filter(c => c && c.nombre && /^#[0-9a-f]{3,8}$/i.test(c.hex || ''));
  const PIN = D.pintura || {}, prodP = P.find(p => p.nombre === PIN.producto) || P.find(p => p.categoria === 'Pintura' && T.tallesDe(p).some(t => /L$/i.test(t)));
  const REND = +PIN.rendimiento || 10, AB = +PIN.abertura || 1.8;
  const CATS = T.cats(), PT = T.PT, PTM = PT.charAt(0).toUpperCase() + PT.slice(1);
  const oscuro = hex => { const h = hex.replace('#', ''), f = h.length === 3 ? h.split('').map(x => x + x).join('') : h.slice(0, 6); const [r, g, b] = [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)); return (r * 299 + g * 587 + b * 114) / 1000 < 128 };

  const living = `<svg class="living" viewBox="0 0 640 420" role="img" aria-label="Living dibujado con la pared pintada del color elegido">
  <defs><linearGradient id="luz" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
  <rect id="pared" width="640" height="330" fill="${esc((COL[1] || COL[0] || { hex: '#e2d1b0' }).hex)}"/><rect width="640" height="330" fill="url(#luz)"/>
  <g class="ventana"><rect x="70" y="58" width="150" height="176" fill="#dfeaf0"/><path d="M145 58v176M70 146h150" stroke="#fff" stroke-width="6"/><rect x="70" y="58" width="150" height="176" fill="none" stroke="#fff" stroke-width="8"/><path d="M58 50c10 70 6 150 16 196h-20V50z" fill="#efe7da"/><path d="M232 50c-10 70-6 150-16 196h20V50z" fill="#efe7da"/></g>
  <g class="cuadro"><rect x="318" y="84" width="104" height="76" fill="#fbf8f2" stroke="#2b2b2b" stroke-width="5"/><circle cx="352" cy="124" r="16" fill="#c4573a"/><path d="M372 148l18-30 20 30z" fill="#223029"/></g>
  <g id="chip"><rect x="440" y="34" width="176" height="58" rx="4" fill="#fff"/><rect id="chipC" x="448" y="42" width="42" height="42" rx="2"/><text id="chipN" x="500" y="60"></text><text id="chipH" x="500" y="78"></text></g>
  <rect y="318" width="640" height="14" fill="#fbf8f2"/><rect y="332" width="640" height="88" fill="#b8895c"/><path d="M0 362h640M0 392h640M120 332v30M300 332v30M480 332v30M60 362v30M240 362v30M420 362v30M600 362v30M160 392v28M360 392v28M540 392v28" stroke="#9c7149" stroke-width="2"/>
  <g class="lampara"><path d="M246 330V170" stroke="#2b2b2b" stroke-width="4"/><path d="M222 172h48l-10-34h-28z" fill="#f4ead6" stroke="#2b2b2b" stroke-width="3"/><path d="M232 330h28" stroke="#2b2b2b" stroke-width="5"/></g>
  <g class="sofa"><path d="M282 236h268a18 18 0 0 1 18 18v40H264v-40a18 18 0 0 1 18-18z" fill="#e7ddcd"/><rect x="250" y="262" width="332" height="50" rx="16" fill="#ddd1bd"/><rect x="296" y="244" width="70" height="34" rx="10" fill="#c4573a"/><rect x="458" y="244" width="70" height="34" rx="10" fill="#223029"/><path d="M272 312v14M560 312v14" stroke="#2b2b2b" stroke-width="5"/></g>
  <g class="planta"><path d="M596 264h34l-6 54h-22z" fill="#c9b79a"/><path d="M612 264c-30-20-34-60-20-90 6 26 16 40 20 60 0-34 10-60 30-80-4 34-8 60-14 82 10-12 20-18 30-20-12 18-22 32-46 48z" fill="#4f7a52"/></g>
</svg>`;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#probador">Probador de color</a><a href="#tienda">Pintura y ferretería</a><a href="#visitanos">Visitanos</a></nav><a class="btn sm" href="#probador">Probar un color</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#probador" data-magnetico>Probar un color</a><a class="lnk" href="#tienda">Ver la tienda</a></div></div>
  <div class="pincelada ph" data-paralaje-img="0.08">${foto(PO.foto, PO.fotoTexto, true)}</div>
</div>
<div class="muestrario" aria-hidden="true">${COL.map(c => `<span style="background:${esc(c.hex)}"></span>`).join('')}</div></section>

<section class="sec probador" id="probador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.probadorTitulo || 'Probá el color en la pared')}</h2>${D.probadorTexto ? `<p class="mut">${esc(D.probadorTexto)}</p>` : ''}</div>
  <div class="pr-g">
    <div class="pr-l">${living}</div>
    <div class="pr-c"><div class="chips" role="radiogroup" aria-label="Colores">${COL.map((c, i) => `<button type="button" role="radio" class="chipc" data-col="${i}" aria-checked="false"><span style="background:${esc(c.hex)}"></span><b>${esc(c.nombre)}</b></button>`).join('')}</div>
      <p class="pr-n">Los colores en pantalla son orientativos: te mostramos la muestra real en el local.</p></div>
  </div>
  <div class="calc" id="calc">
    <div class="ca-f">
      <h3>¿Cuánta pintura llevo?</h3>
      <div class="ca-i"><div class="campo"><label for="pL">Metros de pared <small>(sumá el largo de cada una)</small></label><input id="pL" type="number" inputmode="decimal" min="0" step="0.5" value="12"></div>
        <div class="campo"><label for="pA">Alto <small>(m)</small></label><input id="pA" type="number" inputmode="decimal" min="0" step="0.1" value="2.6"></div></div>
      <div class="ca-i"><div class="campo"><span class="lb">Puertas y ventanas</span><div class="cant"><button type="button" data-ab="-1" aria-label="Una menos">−</button><output id="pAb">2</output><button type="button" data-ab="1" aria-label="Una más">+</button></div></div>
        <div class="campo"><span class="lb">Manos</span><div class="manos" role="radiogroup" aria-label="Manos">${[1, 2, 3].map(n => `<button type="button" role="radio" data-manos="${n}" aria-checked="false">${n}</button>`).join('')}</div></div></div>
    </div>
    <div class="ca-r" aria-live="polite" id="caR"></div>
  </div>
  <div class="prep" id="prep">
    <div class="pp-t"><h3>Pedila preparada</h3><p class="mut">Te la preparamos a máquina del color que elegiste. Te avisamos por WhatsApp cuándo está lista o te la llevamos.</p></div>
    <div class="pp-f" id="ppF">
      <div class="pp-r" id="ppR"></div>
      ${T.datosHTML('pp')}
      <button class="btn" type="button" id="pedir" disabled>Calculá los litros</button>
    </div>
  </div>
</div></section>

<section class="sec tienda" id="tienda"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D.tiendaTitulo || 'Pintura y ferretería')}</h2>${D.tiendaTexto ? `<p class="mut">${esc(D.tiendaTexto)}</p>` : ''}</div>
  <div class="cats desvanece" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <ul class="renglones" id="reng"></ul>
</div></section>

<section class="sec vis" id="visitanos"><div class="wrap vis-g">
  <div class="vis-d"><h2 data-revela>Visitanos</h2>${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}<dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${D.whatsapp ? `<a class="lnk" href="${wa('Hola! Quería hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div>${T.preguntas('Preguntas frecuentes')}</div>
</div></section>
</main>
<footer class="pie"><svg class="chorreado" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1200v18c-30 0-30 30-60 30s-20-30-50-30-40 46-70 46-30-46-60-46-30 22-60 22-40-22-70-22-30 40-60 40-30-40-70-40-40 26-70 26-30-26-60-26-40 50-70 50-30-50-60-50-30 18-60 18-40-18-70-18-30 36-60 36-30-36-70-36-40 24-70 24-30-24-60-24-30 40-60 40-30-40-40-40V0z"/></svg>
  <div class="wrap"><p class="pie-n" data-estira>${esc(N.logoTexto || nombre)}</p><div class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>${esc(D.direccion || '')}</span></div></div></footer>`;

  /* ---------- probador ---------- */
  const pr = { c: COL[1] ? 1 : 0, manos: Math.max(1, Math.min(3, +PIN.manos || 2)), ab: 2 };
  function pintarColor() {
    const c = COL[pr.c]; if (!c) return;
    $$('[data-col]').forEach(b => b.setAttribute('aria-checked', +b.dataset.col === pr.c));
    $('#pared').setAttribute('fill', c.hex); $('#chipC').setAttribute('fill', c.hex); $('#chipN').textContent = c.nombre; $('#chipH').textContent = c.hex.toUpperCase();
    document.documentElement.style.setProperty('--elegido', c.hex); document.documentElement.classList.toggle('pared-oscura', oscuro(c.hex));
    calcular();
  }
  const latas = () => prodP ? T.tallesDe(prodP).map(t => ({ t, l: parseFloat(String(t).replace(',', '.')), p: +T.precioDe(prodP, t) || 0 })).filter(x => x.l > 0) : [];
  function combinar(litros) {
    const L = latas(); if (!L.length || litros <= 0) return null; let mejor = null;
    const rec = (k, cant, lit, plata) => {
      if (k === L.length) { if (lit >= litros && (!mejor || plata < mejor.plata || (plata === mejor.plata && lit < mejor.lit))) mejor = { cant: [...cant], lit, plata }; return }
      const max = Math.ceil(litros / L[k].l) + 1; for (let n = 0; n <= max; n++) { cant[k] = n; rec(k + 1, cant, lit + n * L[k].l, plata + n * L[k].p) }
    };
    rec(0, [], 0, 0); return mejor && { ...mejor, items: mejor.cant.map((n, k) => ({ ...L[k], n })).filter(x => x.n) };
  }
  const nro = v => Math.max(0, parseFloat(String(v).replace(',', '.')) || 0);
  let combo = null;
  function calcular() {
    $('#pAb').textContent = pr.ab; $$('[data-manos]').forEach(b => b.setAttribute('aria-checked', +b.dataset.manos === pr.manos));
    const m2 = Math.max(0, Math.round((nro($('#pL').value) * nro($('#pA').value) - pr.ab * AB) * 10) / 10), litros = Math.ceil(m2 * pr.manos / REND * 10) / 10;
    combo = combinar(litros); const c = COL[pr.c] || {};
    $('#caR').innerHTML = !m2 ? '<p class="mut">Poné los metros de pared y el alto.</p>' : !combo ? '<p class="mut">No encontramos latas de pintura en la tienda.</p>' : `
      <p class="ca-m"><span>${String(m2).replace('.', ',')} m² × ${pr.manos} mano${pr.manos > 1 ? 's' : ''}</span><b>${String(litros).replace('.', ',')} litros</b></p>
      <ul class="latas">${combo.items.map(x => `<li><span class="lata" style="--c:${esc(c.hex || '#ddd')}"><i>${esc(x.t)}</i></span><b>${x.n} × ${esc(prodP.nombre)} ${esc(x.t)}</b><em>${plata(x.p * x.n)}</em></li>`).join('')}</ul>
      <p class="ca-t"><span>${esc(c.nombre || '')} · ${String(combo.lit).replace('.', ',')} L en total</span><b>${plata(combo.plata)}</b></p>
      <div class="ca-a"><button class="btn" type="button" id="aLista">Sumar las latas a mi lista</button><a class="lnk" href="#prep" id="aPrep">Pedila preparada</a></div>`;
    revisar();
  }
  const textoLatas = () => combo ? combo.items.map(x => `${x.n} × ${x.t}`).join(' + ') : '';
  $('#probador').addEventListener('click', e => {
    const c = e.target.closest('[data-col]'), ab = e.target.closest('[data-ab]'), mn = e.target.closest('[data-manos]');
    if (c) { pr.c = +c.dataset.col; pintarColor() }
    if (ab) { pr.ab = Math.max(0, Math.min(20, pr.ab + +ab.dataset.ab)); calcular() }
    if (mn) { pr.manos = +mn.dataset.manos; calcular() }
    if (e.target.closest('#aLista') && combo) { combo.items.forEach(x => T.agregar(prodP.i, x.t, x.n, 'color ' + COL[pr.c].nombre)); const b = $('#aLista'); b.textContent = 'En tu lista ✓'; b.classList.add('ok'); pintarTienda() }
  });
  $('#calc').addEventListener('input', calcular);

  /* ---------- pedido de pintura preparada (queda en el panel y sale por WhatsApp) ---------- */
  const f = $('#ppF');
  function revisar() {
    if (!$('#ppR')) return; const c = COL[pr.c] || {}, dt = T.datosLeer(f, 'pp'), b = $('#pedir');
    $('#ppR').innerHTML = combo ? `<span class="pz" style="background:${esc(c.hex || '#ddd')}"></span><span><b>${esc(c.nombre || '')}</b><br>${esc(textoLatas())} de ${esc(prodP.nombre)}</span><b class="pp-p">${plata(combo.plata)}</b>` : '<span class="mut">Calculá arriba cuántos litros necesitás.</span>';
    const falta = !combo ? 'Calculá los litros' : dt.falta; b.disabled = !!falta; b.textContent = falta || 'Pedir por WhatsApp';
  }
  f.addEventListener('input', revisar); f.addEventListener('change', revisar);
  $('#pedir').onclick = () => {
    const dt = T.datosLeer(f, 'pp'), c = COL[pr.c]; if (!dt.ok || !combo || !c) return revisar();
    T.pedido({ tipo: 'Pedido de pintura', titulo: 'Quiero pedir pintura preparada:', lineas: [`Color: ${c.nombre} (${c.hex.toUpperCase()})`, ...combo.items.map(x => `${x.n} × ${prodP.nombre} ${x.t}`)], total: combo.plata, nombre: dt.nombre, whatsapp: dt.whatsapp, entrega: dt.entrega,
      datos: { color: c.nombre, items: combo.items.map(x => ({ nombre: prodP.nombre, categoria: prodP.categoria || 'Pintura', talle: x.t, cant: x.n, precio: x.p })) } });
    f.innerHTML = `<div class="enviado"><h3>¡Pedido enviado!</h3><p class="mut">Se abrió WhatsApp con tu pintura ${esc(c.nombre)}. Te avisamos cuando esté lista.</p><a class="lnk" href="${esc(window.__ultimaConsulta.link)}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo</a></div>`;
  };

  /* ---------- tienda en renglones ---------- */
  const ti = { cat: '', med: {} };
  function pintarTienda() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === ti.cat));
    const L = P.filter(p => !ti.cat || p.categoria === ti.cat);
    $('#reng').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), sel = ti.med[p.i] || ts[0] || '', en = T.tiene(p.i);
      return `<li class="ren${p.agotado ? ' agot' : ''}${en ? ' en' : ''}" data-pi="${p.i}"><div class="re-im">${T.imagen(p)}</div><div class="re-t"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}${p.agotado ? ' · <b>Sin stock</b>' : ''}</p>
        ${ts.length > 1 ? `<div class="meds" role="radiogroup" aria-label="${esc(PTM)} de ${esc(p.nombre)}">${ts.map(t => `<button type="button" role="radio" data-med="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}</div>
        <b class="re-p">${plata(T.precioDe(p, sel))}</b>${p.agotado ? `<a class="lnk" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button type="button" class="sumar" data-add aria-label="Sumar ${esc(p.nombre)}">${en ? '✓ Otro' : '+ Sumar'}</button>`}</li>`;
    }).join('');
  }
  $('#tienda').addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'), m = e.target.closest('[data-med]'), ad = e.target.closest('[data-add]');
    if (c) { ti.cat = c.dataset.cat; pintarTienda() }
    if (m) { ti.med[+m.closest('[data-pi]').dataset.pi] = m.dataset.med; pintarTienda() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi; if (T.agregar(i, ti.med[i] || T.tallesDe(P[i])[0] || '')) pintarTienda() }
  });

  T.cajon({ titulo: 'Tu lista', boton: 'Tu lista' });
  pintarColor(); pintarTienda();
  window.__rodillo = { pr, ti, combinar };
})();
