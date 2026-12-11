/* Diseño "Cuota Cero" (tecnología) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: calculadora de plan. Se elige el celular y su versión, opcionalmente el equipo usado como parte de pago (modelo y estado) y las tarjetas de plan
   (contado, 3, 6, 12 cuotas) muestran en vivo la cuota de cada una (datos.planes). En el celu los celulares y los planes se deslizan hacia el costado.
   Termina en una reserva por WhatsApp: queda en el panel como "Plan de pago" (assets/tienda.js). Valores de EJEMPLO; se confirman en el local. */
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
  function mostrador() { $$('[data-cat]').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === M.cat)); $('#grid').innerHTML = P.filter(p => p.categoria !== 'Celulares' && p.categoria !== 'Service' && (!M.cat || p.categoria === M.cat)).map(card).join('') }
  function clickMostrador(e) {
    const c = e.target.closest('[data-cat]'), tl = e.target.closest('#grid [data-talle]'), ad = e.target.closest('#grid [data-add]');
    if (c) { M.cat = c.dataset.cat; mostrador() }
    if (tl) { f.sel[+tl.closest('[data-pi]').dataset.pi] = tl.dataset.talle; mostrador() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mostrador() }
  }
  const PL = D0.planes || {}, CEL = (PL.celulares || []).map(n => P[idx(n)]).filter(Boolean), CU = PL.cuotas || [], ES = PL.estados || [], CA = PL.canje || [];
  const S = { c: 0, v: {}, usado: false, cm: 1, es: 1, plan: 1 };
  const ver = p => S.v[p.i] || T.tallesDe(p)[0] || '';
  const precio = p => +T.precioDe(p, ver(p)) || +p.precio || 0;
  const canje = () => S.usado && CA[S.cm] ? Math.round(CA[S.cm].valor * ((ES[S.es] || { factor: 1 }).factor) / 1000) * 1000 : 0;
  const base = () => Math.max(0, precio(CEL[S.c]) - canje());
  const totalDe = pl => Math.round(base() * (1 + pl.recargo / 100) / 100) * 100;
  const cuotaDe = pl => Math.round(totalDe(pl) / pl.cuotas / 100) * 100;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#plan">Armar mi plan</a><a href="#mostrador">Accesorios</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap"><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div></section>

<section class="sec calc" id="plan"><div class="wrap calc-g"><div class="calc-i">
  <div class="paso"><h2><span class="num">1</span>Elegí tu celular</h2>
    <div class="cels" id="cels" role="radiogroup" aria-label="Celular">${CEL.map((p, k) => `<button type="button" class="cl" role="radio" data-c="${k}" aria-checked="false"><span class="cl-i">${T.dibujo(p.dibujo)}</span><b>${esc(p.nombre)}</b><span class="cl-p"></span></button>`).join('')}</div>
    <div class="vers pr-ts" id="vers" role="radiogroup" aria-label="Versión"></div></div>
  <div class="paso"><h2><span class="num">2</span>¿Entregás tu usado?</h2>
    <div class="sino" role="radiogroup" aria-label="Equipo usado"><button type="button" role="radio" data-u="0" aria-checked="true">No, pago todo</button><button type="button" role="radio" data-u="1" aria-checked="false">Sí, lo entrego</button></div>
    <div id="usado" hidden><p class="mut sm">¿Qué tipo de equipo es?</p><div class="chs" id="cm">${CA.map((c, k) => `<button type="button" class="ch" data-cm="${k}" aria-pressed="false">${esc(c.modelo)}</button>`).join('')}</div>
      <p class="mut sm">¿En qué estado está?</p><div class="chs" id="es">${ES.map((x, k) => `<button type="button" class="ch" data-es="${k}" aria-pressed="false">${esc(x.nombre)}</button>`).join('')}</div>
      <p class="canje" id="canjeV"></p></div></div>
  <div class="paso"><h2><span class="num">3</span>Elegí cómo pagarlo</h2>
    <div class="planes" id="planes" role="radiogroup" aria-label="Plan de pago"></div><p class="mut sm hint" aria-hidden="true">← deslizá para ver más planes →</p></div>
</div>
  <aside class="res"><h3>Tu plan</h3><div id="res"></div>${T.datosHTML('pl', { entrega: false })}<button class="btn" type="button" id="plOk" disabled>Reservar este plan</button><p class="mut sm" id="plMsg">No se paga acá: te confirmamos stock, tasación y precio final por WhatsApp.</p></aside>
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

  const pesos = n => plata(n);
  function calc() {
    const p = CEL[S.c]; if (!p) return;
    $$('[data-c]').forEach(b => { const k = +b.dataset.c; b.setAttribute('aria-checked', k === S.c); b.querySelector('.cl-p').textContent = 'desde ' + pesos(Math.min(...(T.tallesDe(CEL[k]).length ? T.tallesDe(CEL[k]).map(t => +T.precioDe(CEL[k], t) || 0) : [+CEL[k].precio]))) });
    const ts = T.tallesDe(p); $('#vers').innerHTML = ts.map(t => `<button type="button" role="radio" data-v="${esc(t)}" aria-checked="${ver(p) === t}">${esc(t)} · ${pesos(+T.precioDe(p, t))}</button>`).join('');
    $$('[data-u]').forEach(b => b.setAttribute('aria-checked', (+b.dataset.u === 1) === S.usado)); $('#usado').hidden = !S.usado;
    $$('[data-cm]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cm === S.cm)); $$('[data-es]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.es === S.es));
    $('#canjeV').innerHTML = `Te lo tomamos aproximadamente en <b>${pesos(canje())}</b>.`;
    $('#planes').innerHTML = CU.map((pl, k) => `<button type="button" class="plan${k === S.plan ? ' on' : ''}" role="radio" data-pl="${k}" aria-checked="${k === S.plan}">${pl.recargo < 0 ? `<em>${Math.abs(pl.recargo)}% off</em>` : pl.recargo === 0 && pl.cuotas > 1 ? '<em>Sin interés</em>' : ''}<h3>${esc(pl.nombre)}</h3><p class="pl-c">${pl.cuotas === 1 ? pesos(totalDe(pl)) : `<b>${pesos(cuotaDe(pl))}</b> por mes`}</p><p class="pl-t">${pl.cuotas === 1 ? 'un solo pago' : `${pl.cuotas} × · total ${pesos(totalDe(pl))}`}</p><p class="pl-d">${esc(pl.detalle || '')}</p></button>`).join('');
    const pl = CU[S.plan], c = canje();
    $('#res').innerHTML = `<ul class="rl"><li><span>${esc(p.nombre)} <small>${esc(ver(p))}</small></span><b>${pesos(precio(p))}</b></li>${c ? `<li class="men"><span>Tu equipo usado</span><b>− ${pesos(c)}</b></li>` : ''}${pl && pl.recargo ? `<li class="${pl.recargo < 0 ? 'men' : ''}"><span>${pl.recargo < 0 ? 'Descuento por contado' : 'Recargo por cuotas'}</span><b>${pl.recargo < 0 ? '− ' : '+ '}${pesos(Math.abs(totalDe(pl) - base()))}</b></li>` : ''}</ul>
      <div class="rt"><span>${pl.cuotas === 1 ? 'Total' : `${pl.cuotas} cuotas de`}</span><b>${pesos(pl.cuotas === 1 ? totalDe(pl) : cuotaDe(pl))}</b></div>${pl.cuotas > 1 ? `<p class="mut sm">Total financiado: ${pesos(totalDe(pl))}</p>` : ''}`;
    validar();
  }
  function validar() { const d = T.datosLeer(document, 'pl'), b = $('#plOk'); if (!b) return; b.disabled = !d.ok; b.textContent = d.ok ? 'Reservar este plan' : d.falta }
  function reservar() {
    const p = CEL[S.c], pl = CU[S.plan], d = T.datosLeer(document, 'pl'), c = canje();
    T.pedido({ tipo: 'Plan de pago', titulo: 'Quiero reservar un celular con este plan:', lineas: [`${p.nombre} ${ver(p)} — ${pesos(precio(p))}`, c ? `Entrego usado (${CA[S.cm].modelo}, ${ES[S.es].nombre}): − ${pesos(c)} aprox.` : 'Sin equipo usado', `Plan: ${pl.nombre}${pl.cuotas > 1 ? ` — ${pl.cuotas} cuotas de ${pesos(cuotaDe(pl))}` : ''}`, `Total: ${pesos(totalDe(pl))}`],
      total: totalDe(pl), nombre: d.nombre, whatsapp: d.whatsapp, entrega: 'Retiro en el local', datos: { plan: pl.nombre, cuotas: pl.cuotas, canje: c, items: [{ nombre: p.nombre, categoria: 'Celulares', talle: ver(p), cant: 1, precio: precio(p) }] } });
    $('#plMsg').textContent = '¡Listo! Se abrió WhatsApp con tu reserva. Si no se abrió, tocá de nuevo.';
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'), v = e.target.closest('#vers [data-v]'), u = e.target.closest('[data-u]'), cm = e.target.closest('[data-cm]'), es = e.target.closest('[data-es]'), pl = e.target.closest('[data-pl]');
    if (c) { S.c = +c.dataset.c; calc() }
    if (v) { S.v[CEL[S.c].i] = v.dataset.v; calc() }
    if (u) { S.usado = u.dataset.u === '1'; calc() }
    if (cm) { S.cm = +cm.dataset.cm; calc() }
    if (es) { S.es = +es.dataset.es; calc() }
    if (pl) { S.plan = +pl.dataset.pl; calc() }
    if (e.target.closest('#plOk') && !$('#plOk').disabled) reservar();
    clickMostrador(e);
  });
  document.addEventListener('input', e => { if (e.target.closest('.res')) validar() });
  T.alCambiar(mostrador);
  T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  calc(); mostrador();
})();
