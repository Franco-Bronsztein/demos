/* Diseño "Conectados" (tecnología) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: el kit alrededor del celular. Se elige el modelo y los accesorios (datos.kit) se acomodan en órbita alrededor del celular; tocar uno lo suma o lo saca.
   Funda y vidrio toman el modelo como versión. El kit entero se suma al pedido de una vez (assets/tienda.js → WhatsApp; queda en el panel).
   En el celu los modelos se deslizan hacia el costado. */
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
  const f = { sel: {} }, M = { cat: '' };
  const card = p => {
    const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
    return `<article class="pr${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="pr-im">${T.imagen(p)}${p.agotado ? '<span class="pr-sin">Sin stock</span>' : ''}</div>
      <div class="pr-tx"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle || '')}</p>${ts.length ? `<div class="pr-ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
      <div class="pr-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí versión' : 'Sumar'}</button>`}</div></div></article>`;
  };
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === M.cat)); $('#grid').innerHTML = P.filter(p => !M.cat || p.categoria === M.cat).map(card).join('') }
  function clickMostrador(e) {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('#grid [data-talle]'), ad = e.target.closest('#grid [data-add]');
    if (c) { M.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  }
  const KT = D0.kit || {}, MOD = KT.modelos || [], KI = (KT.items || []).map(x => ({ ...x, i: idx(x.p) })).filter(x => x.i >= 0);
  const K = { m: 0, on: KI.map(x => !!x.marcado) };
  const tl = (x, m) => x.modelo ? m : (T.tallesDe(P[x.i])[0] || '');
  const prec = (x, m) => { const t = tl(x, m); return +T.precioDe(P[x.i], t) || +P[x.i].precio || 0 };
  const total = () => KI.reduce((a, x, k) => a + (K.on[k] ? prec(x, MOD[K.m]) : 0), 0);
  const cel = () => P.find(p => p.nombre === MOD[K.m]);
  const ang = k => { const a = (-90 + (360 / KI.length) * k) * Math.PI / 180; return [50 + 41 * Math.cos(a), 50 + 41 * Math.sin(a)] };

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#kit">Armar el kit</a><a href="#mostrador">Por producto</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div></section>

<section class="sec kit" id="kit"><div class="wrap">
  <div class="modelos" role="radiogroup" aria-label="Tu modelo">${MOD.map((m, k) => `<button type="button" role="radio" data-m="${k}" aria-checked="${k === 0}">${esc(m)}</button>`).join('')}</div>
  <div class="kit-g">
    <div class="orbita" id="orbita"><div class="orb-c" id="orbC"></div>${KI.map((x, k) => { const [l, t] = ang(k); return `<button type="button" class="sl" data-k="${k}" style="left:${l}%;top:${t}%" aria-pressed="false"><span class="sl-i">${T.dibujo(P[x.i].dibujo)}</span><span class="sl-t">${esc(x.tag || x.p)}</span></button>` }).join('')}</div>
    <aside class="res"><h3>Tu kit para <span id="kM"></span></h3><ul id="kL"></ul><div class="tot"><span>Total</span><b id="kT"></b></div><button class="btn" type="button" id="kOk">Sumar el kit al pedido</button><p class="mut sm" id="kN">Después de sumarlo, elegís cómo recibirlo en "Tu pedido".</p></aside>
  </div>
</div></section>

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
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  function kit() {
    const m = MOD[K.m], c = cel();
    $$('[data-m]').forEach(b => b.setAttribute('aria-checked', +b.dataset.m === K.m));
    $('#orbC').innerHTML = `<span class="orb-d">${T.dibujo('celular')}</span><b>${esc(m)}</b>${c ? `<small>desde ${plata(Math.min(...T.tallesDe(c).map(t => +T.precioDe(c, t) || 0), +c.precio || 1e12))}</small>` : ''}`;
    $$('.sl').forEach(b => { const k = +b.dataset.k; b.setAttribute('aria-pressed', K.on[k]) });
    $('#kM').textContent = m;
    const L = KI.map((x, k) => ({ x, k })).filter(y => K.on[y.k]);
    $('#kL').innerHTML = L.length ? L.map(({ x, k }) => `<li><span>${esc(x.p)}${x.modelo ? ` <small>${esc(m)}</small>` : ''}</span><b>${plata(prec(x, m))}</b></li>`).join('') : '<li class="vacio">Tocá los accesorios para sumarlos al kit.</li>';
    $('#kT').textContent = plata(total()); $('#kOk').disabled = !L.length;
  }
  function sumarKit() {
    const m = MOD[K.m]; KI.forEach((x, k) => { if (K.on[k]) T.agregar(x.i, tl(x, m), 1) });
    const b = $('#kOk'); b.textContent = '✓ Kit sumado'; $('#kN').textContent = 'Listo: lo ves en "Tu pedido", abajo a la derecha.'; setTimeout(() => { b.textContent = 'Sumar el kit al pedido' }, 1600);
  }
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-m]'), s = e.target.closest('.sl');
    if (m) { K.m = +m.dataset.m; kit() }
    if (s) { const k = +s.dataset.k; K.on[k] = !K.on[k]; kit() }
    if (e.target.closest('#kOk') && !$('#kOk').disabled) sumarKit();
    clickMostrador(e);
  });
  T.alCambiar(mostrador);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  kit(); mostrador();
})();
