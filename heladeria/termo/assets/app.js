/* Diseño "Termo" (helados por delivery) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: se siente como una app de delivery: las secciones son pantallas que se deslizan hacia el costado (o se tocan en las pestañas),
   el helado por peso se arma en una hoja que sube desde abajo y una barra fija muestra el pedido y el total. Todo termina en WhatsApp (assets/tienda.js; queda en el panel). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, H = Helado, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, DE = D0.delivery || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la heladería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const PESO = P.find(p => p.conSabores), ARMA = !!(PESO && H.S.length);
  const CATS = T.cats();
  const mq = matchMedia('(min-width: 1000px)');

  document.getElementById('app').innerHTML = `
<header class="top"><div class="wrap"><a class="logo" href="#top">${logo}</a><a class="btn sm gh" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">Escribinos</a></div></header>
<main id="top">
<section class="cab-d"><div class="wrap"><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}
  <ul class="datos-d">${DE.tiempo ? `<li><b>${esc(DE.tiempo)}</b><span>de entrega</span></li>` : ''}${DE.minimo ? `<li><b>${plata(DE.minimo)}</b><span>pedido mínimo</span></li>` : ''}${DE.zona ? `<li class="zn"><b>${esc(DE.zona)}</b><span>zona de reparto</span></li>` : ''}</ul></div></section>

<div class="tabs-w" id="menu"><div class="wrap"><div class="tabs" role="tablist" aria-label="Secciones">${CATS.map((c, k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === 0}">${esc(c)}</button>`).join('')}</div></div></div>
<div class="wrap pg"><p class="pista" aria-hidden="true">← deslizá para cambiar de sección →</p><div class="pager" id="pager">${CATS.map((c, k) => `<section class="pn" data-pn="${k}" aria-label="${esc(c)}"><div class="pn-l" id="pn${k}"></div></section>`).join('')}</div>
  <div class="flechas" aria-hidden="false"><button type="button" class="fl" data-paso="-1" aria-label="Sección anterior">‹</button><span id="pos"></span><button type="button" class="fl" data-paso="1" aria-label="Sección siguiente">›</button></div></div>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>De dónde sale</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Delivery: lo que nos preguntan')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>
<button class="barra-p" id="barraP" type="button" aria-label="Ver mi pedido"><span class="bp-n"><b id="bpN">0</b> productos</span><span class="bp-v">Ver mi pedido</span><strong id="bpT"></strong></button>
${ARMA ? `<dialog class="hoja" id="hoja" aria-labelledby="hojaT"><div class="h-in"><div class="h-top"><div><h3 id="hojaT">${esc(PESO.nombre)}</h3><p class="mut" id="hojaS"></p></div><button type="button" class="h-x" data-cerrar aria-label="Cerrar">×</button></div>
  <div class="h-sc"><p class="h-p">Tamaño</p><div class="h-ts" role="radiogroup" aria-label="Tamaño">${PESO.talles.map(t => `<button type="button" role="radio" data-tam="${esc(t)}" aria-checked="false"><b>${esc(t)}</b><small>${plata(T.precioDe(PESO, t))}</small></button>`).join('')}</div>
  <p class="h-p">Sabores <span id="hojaC"></span></p>${H.grupos().map(g => `<div class="h-f"><h4>${esc(g.familia)}</h4>${g.items.map(s => `<button type="button" class="h-s" data-s="${s.i}" aria-pressed="false"${s.hoy === false ? ' disabled' : ''}>${H.bocha(s.color)}<span>${esc(s.nombre)}${s.hoy === false ? ' <small>hoy no hay</small>' : ''}</span><i aria-hidden="true"></i></button>`).join('')}</div>`).join('')}</div>
  <div class="h-pie"><button class="btn" type="button" id="hojaB">Sumar</button></div></div></dialog>` : ''}`;

  /* ---------- secciones (pantallas que se deslizan) ---------- */
  const f = { sel: {}, tab: 0 };
  function lista(k) {
    const c = CATS[k], L = P.filter(p => p.categoria === c);
    return L.map(p => {
      if (p.conSabores) return `<article class="it arma" data-pi="${p.i}"><div class="it-t"><span class="it-c">Armalo a tu gusto</span><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p><b class="it-p">${T.precioTxt(p)}</b></div><div class="it-im">${T.imagen(p)}</div><button class="mas gr" type="button" data-armar aria-label="Armar mi helado">Armar</button></article>`;
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<article class="it${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="it-t"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}<b class="it-p">${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b></div>
        <div class="it-im">${T.imagen(p)}${p.agotado ? '<span class="sin">Sin stock</span>' : ''}</div>
        ${p.agotado ? `<a class="mas av" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="mas${en ? ' en' : ''}" type="button" data-add ${ts.length && !sel ? 'disabled' : ''} aria-label="Sumar ${esc(p.nombre)}">${en ? '✓' : '+'}</button>`}</article>`;
    }).join('');
  }
  const pintarTodo = () => CATS.forEach((c, k) => { $('#pn' + k).innerHTML = lista(k) });
  /* qué pantalla está a la vista */
  function activa(k, desdeScroll) {
    k = Math.max(0, Math.min(CATS.length - 1, k)); f.tab = k;
    $$('[data-tab]').forEach(b => { const on = +b.dataset.tab === k; b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) });
    $$('.pn').forEach(p => p.classList.toggle('act', +p.dataset.pn === k));
    $('#pos').textContent = `${k + 1} de ${CATS.length}`;
    if (!desdeScroll && !mq.matches) { const pg = $('#pager'); pg.scrollTo({ left: pg.clientWidth * k, behavior: 'smooth' }) }
  }
  let t0; $('#pager').addEventListener('scroll', () => { if (mq.matches) return; clearTimeout(t0); t0 = setTimeout(() => { const pg = $('#pager'), k = Math.round(pg.scrollLeft / pg.clientWidth); if (k !== f.tab) activa(k, true) }, 70) }, { passive: true });
  mq.addEventListener('change', () => activa(f.tab));

  /* ---------- hoja para armar el helado ---------- */
  const A = { tam: ARMA ? (PESO.talles.includes('1/2 kg') ? '1/2 kg' : PESO.talles[0]) : '', sel: [] };
  function hoja() {
    const mx = H.max(A.tam);
    $$('#hoja [data-tam]').forEach(b => b.setAttribute('aria-checked', b.dataset.tam === A.tam));
    $$('#hoja .h-s').forEach(b => { const on = A.sel.includes(+b.dataset.s); b.setAttribute('aria-pressed', on); if (H.S[+b.dataset.s].hoy !== false) b.disabled = !on && A.sel.length >= mx });
    $('#hojaC').textContent = `${A.sel.length} de ${mx}`; $('#hojaS').textContent = `${A.tam} · hasta ${mx} sabores`;
    const b = $('#hojaB'); b.disabled = !A.sel.length; b.textContent = A.sel.length ? `Sumar · ${plata(T.precioDe(PESO, A.tam))}` : 'Elegí al menos un sabor';
  }
  const barra = () => { const n = T.cantidad(), b = $('#barraP'); $('#bpN').textContent = n; $('#bpT').textContent = plata(T.total()); b.classList.toggle('on', n > 0); document.body.classList.toggle('con-barra', n > 0) };
  const ped = T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido', claseFab: 'fab-fuera' });

  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]'), pa = e.target.closest('[data-paso]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]'), ar = e.target.closest('[data-armar], .it.arma .it-im'), bp = e.target.closest('#barraP');
    const tm = e.target.closest('#hoja [data-tam]'), s = e.target.closest('#hoja .h-s'), hb = e.target.closest('#hojaB'), x = e.target.closest('[data-cerrar]');
    if (tab) activa(+tab.dataset.tab); if (pa) activa(f.tab + +pa.dataset.paso);
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; pintarTodo() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) pintarTodo() }
    if (ar && ARMA) { A.sel = []; hoja(); $('#hoja').showModal(); $('#hoja .h-sc').scrollTop = 0 }
    if (tm) { A.tam = tm.dataset.tam; A.sel = A.sel.slice(0, H.max(A.tam)); hoja() }
    if (s && !s.disabled) { const i = +s.dataset.s; A.sel = A.sel.includes(i) ? A.sel.filter(v => v !== i) : [...A.sel, i]; hoja() }
    if (hb && A.sel.length && T.agregar(PESO.i, A.tam, 1, H.txt(A.sel))) { $('#hoja').close() }
    if (x || (e.target.id === 'hoja')) $('#hoja').close();
    if (bp) ped.abrir();
  });
  T.alCambiar(() => { barra(); pintarTodo() });
  pintarTodo(); activa(0, true); barra();
  window.__termo = { f, A };
})();
