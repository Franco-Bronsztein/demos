/* Diseño "Punto Digital" (tecnología) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: comparador de celulares. Los celulares (productos con "specs") se deslizan en un carril; se marcan hasta 3 y una tabla los pone lado a lado
   (pantalla, cámara, batería, RAM y precio de la versión elegida). Filtro por presupuesto arriba. Todo termina en "Tu pedido" → WhatsApp (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la tienda';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const idx = n => P.findIndex(p => p.nombre === n);
  const CATS = T.cats();
  const CP = D0.comparador || {}, MAX = CP.max || 3, FILAS = CP.filas || [['Pantalla', 'pantalla'], ['Cámara', 'camara'], ['Batería', 'bateria'], ['Memoria RAM', 'ram']];
  const CEL = P.filter(p => p.categoria === 'Celulares' && p.specs), desde = p => Math.min(...(T.tallesDe(p).length ? T.tallesDe(p).map(t => +T.precioDe(p, t) || 0) : [+p.precio || 0]));
  const C = { max: 0, sel: [], ver: {} };
  const verDe = p => C.ver[p.i] || T.tallesDe(p)[0] || '';
  const f = { sel: {} }, M = { cat: '' };
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí versión' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === M.cat)); $('#grid').innerHTML = P.filter(p => p.categoria !== 'Celulares' && (!M.cat || p.categoria === M.cat)).map(card).join('') }
  function clickMostrador(e) {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('#grid [data-talle]'), ad = e.target.closest('#grid [data-add]');
    if (c) { M.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  }

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#celulares">Celulares</a><a href="#comparar">Comparar</a><a href="#mostrador">Accesorios</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
  <div class="rangos" role="radiogroup" aria-label="Presupuesto">${(CP.rangos || [{ txt: 'Todos', max: 0 }]).map((r, k) => `<button type="button" role="radio" data-rg="${k}" aria-checked="${k === 0}">${esc(r.txt)}</button>`).join('')}</div></div></section>

<section class="sec cels" id="celulares"><div class="wrap"><div class="cab"><h2 data-revela>Elegí tus candidatos</h2><p class="mut" id="cInfo"></p></div></div>
  <div class="carril" id="carril"></div><div class="wrap"><p class="mut sm hint" aria-hidden="true">← deslizá para ver más celulares →</p></div></section>

<section class="sec comp" id="comparar"><div class="wrap"><div class="cab"><h2 data-revela>Lado a lado</h2><p class="mut" id="cVs"></p></div><div class="tabla-w" id="tabla"></div><p class="mut sm hint" aria-hidden="true">← deslizá la tabla para ver todos →</p></div></section>

<section class="sec mostrador" id="mostrador"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Todo el mostrador')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div class="pills" role="tablist" aria-label="Categorías"><button type="button" role="tab" data-cat="" aria-selected="true">Todo</button>${CATS.map(c => `<button type="button" role="tab" data-cat="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}</div>
  <div class="grid" id="grid"></div>
</div></section>
<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por el local</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Lo que más nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>
<div class="dock" id="dock" hidden><div class="dock-i"><div class="dock-c" id="dockC"></div><button type="button" class="btn sm" id="dockOk">Comparar</button></div></div>`;

  const lista = () => CEL.filter(p => !C.max || desde(p) <= C.max);
  function carril() {
    const L = lista();
    $('#cInfo').textContent = L.length ? `${L.length} ${L.length === 1 ? 'celular' : 'celulares'}. Tocá "Comparar" en los que te interesen (hasta ${MAX}).` : 'No hay celulares en ese rango. Probá con otro presupuesto.';
    $('#carril').innerHTML = L.map(p => {
      const ts = T.tallesDe(p), v = verDe(p), en = C.sel.includes(p.i), lleno = C.sel.length >= MAX && !en;
      return `<article class="cel${en ? ' on' : ''}" data-pi="${p.i}"><div class="cel-im">${T.imagen(p)}</div><h3>${esc(p.nombre)}</h3><p class="cel-d">${esc(p.detalle || '')}</p>
        <ul class="cel-s"><li>${esc(p.specs.pantalla || '')}</li><li>${esc(p.specs.camara || '')} · ${esc(p.specs.ram || '')} RAM</li></ul>
        ${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="Versión">${ts.map(t => `<button type="button" role="radio" data-ver="${esc(t)}" aria-checked="${v === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        <p class="cel-p"><b>${plata(+T.precioDe(p, v) || +p.precio)}</b></p>
        <div class="cel-a"><button type="button" class="cmp" data-cmp aria-pressed="${en}" ${lleno ? 'disabled' : ''}>${en ? '✓ En la comparación' : lleno ? `Máximo ${MAX}` : 'Comparar'}</button><button type="button" class="chico" data-sum>${T.tiene(p.i) ? '✓ Sumar otro' : 'Sumar'}</button></div></article>`;
    }).join('');
  }
  function tabla() {
    const S = C.sel.map(i => P[i]);
    $('#cVs').textContent = S.length < 2 ? 'Elegí al menos 2 celulares arriba para compararlos.' : S.map(p => p.nombre).join(' vs ');
    if (S.length < 2) { $('#tabla').innerHTML = `<p class="vacio">${S.length ? 'Falta uno más.' : 'Todavía no elegiste ninguno.'}</p>`; return }
    const pr = S.map(p => +T.precioDe(p, verDe(p)) || +p.precio), mn = Math.min(...pr);
    $('#tabla').innerHTML = `<table><thead><tr><th></th>${S.map(p => `<th scope="col"><span class="t-i">${T.dibujo(p.dibujo)}</span>${esc(p.nombre)}<small>${esc(verDe(p))}</small></th>`).join('')}</tr></thead><tbody>
      ${FILAS.map(([t, k]) => `<tr><th scope="row">${esc(t)}</th>${S.map(p => `<td>${esc((p.specs || {})[k] || '—')}</td>`).join('')}</tr>`).join('')}
      <tr class="pr-f"><th scope="row">Precio</th>${pr.map(v => `<td class="${v === mn ? 'mejor' : ''}">${plata(v)}${v === mn ? '<em>el más barato</em>' : ''}</td>`).join('')}</tr>
      <tr><th scope="row"></th>${S.map(p => `<td><button type="button" class="chico" data-sum2="${p.i}">Sumar al pedido</button></td>`).join('')}</tr></tbody></table>`;
    $('#tabla').insertAdjacentHTML('afterend', '');
  }
  function dock() {
    const d = $('#dock'); d.hidden = !C.sel.length; if (!C.sel.length) return;
    $('#dockC').innerHTML = C.sel.map(i => `<span class="dk">${esc(P[i].nombre)}<button type="button" data-quitar="${i}" aria-label="Sacar ${esc(P[i].nombre)}">×</button></span>`).join('');
    $('#dockOk').disabled = C.sel.length < 2; $('#dockOk').textContent = C.sel.length < 2 ? 'Elegí otro' : 'Comparar';
  }
  const todo = () => { carril(); tabla(); dock() };
  document.addEventListener('click', e => {
    const rg = e.target.closest('[data-rg]'), cm = e.target.closest('[data-cmp]'), vr = e.target.closest('[data-ver]'), su = e.target.closest('[data-sum]'), s2 = e.target.closest('[data-sum2]'), qu = e.target.closest('[data-quitar]');
    if (rg) { C.max = (CP.rangos[+rg.dataset.rg] || {}).max || 0; $$('[data-rg]').forEach(b => b.setAttribute('aria-checked', b === rg)); const L = lista().map(p => p.i); C.sel = C.sel.filter(i => L.includes(i)); todo() }
    if (cm) { const i = +cm.closest('[data-pi]').dataset.pi; C.sel = C.sel.includes(i) ? C.sel.filter(x => x !== i) : [...C.sel, i].slice(0, MAX); todo() }
    if (vr) { C.ver[+vr.closest('[data-pi]').dataset.pi] = vr.dataset.ver; todo() }
    if (su) { const p = P[+su.closest('[data-pi]').dataset.pi]; T.agregar(p.i, verDe(p)); carril() }
    if (s2) { const p = P[+s2.dataset.sum2]; T.agregar(p.i, verDe(p)); tabla() }
    if (qu) { C.sel = C.sel.filter(i => i !== +qu.dataset.quitar); todo() }
    if (e.target.closest('#dockOk') && !$('#dockOk').disabled) $('#comparar').scrollIntoView({ behavior: 'smooth' });
    clickMostrador(e);
  });
  T.alCambiar(() => { mostrador() });
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  todo(); mostrador();
})();
