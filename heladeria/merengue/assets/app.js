/* Diseño "Merengue" (tortas heladas para cumpleaños) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: la calculadora "¿cuántos son?": con los invitados calcula cuántas tortas (de qué tamaño) y cuánto helado hace falta, con el precio.
   Se elige la torta y la fecha y se pide por WhatsApp (queda en el panel como "Torta de cumpleaños"). La mesa dulce se desliza hacia los costados. */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, H = Helado, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la heladería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const esTorta = p => (p.talles || []).some(t => /porci/i.test(t));
  const TORTAS = P.filter(p => esTorta(p) && !p.agotado), PESO = P.find(p => p.conSabores);
  const MESA = P.filter(p => !p.conSabores && !esTorta(p)), CATS = T.cats().filter(c => MESA.some(p => p.categoria === c));
  const porc = t => parseInt(t, 10) || 0, kgDe = t => /1\/4/.test(t) ? .25 : /1\/2/.test(t) ? .5 : parseFloat(t) || 1;
  const fmt = d => d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  const dias = n => { const d = new Date(); d.setDate(d.getDate() + n); return d };
  const iso = d => d.toISOString().slice(0, 10);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#torta">Tu torta</a><a href="#mesa">Mesa dulce</a><a href="#local">El local</a></nav><a class="btn sm" href="${T.wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g">
  <div><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}</div>
  <div class="inv" role="group" aria-label="Cantidad de invitados"><button type="button" class="inv-b" data-inv="-1" aria-label="Uno menos">−</button><div class="inv-n"><output id="invN" aria-live="polite">20</output><span>invitados</span></div><button type="button" class="inv-b" data-inv="1" aria-label="Uno más">+</button>
    <input id="invR" type="range" min="4" max="80" value="20" aria-label="Invitados"><div class="inv-m"><span>4</span><span>80</span></div></div>
</div></section>

<section class="sec torta" id="torta"><div class="wrap tg">
  <div class="tg-pasos">
    <h2 data-revela>Tu torta</h2>
    <p class="paso"><b>1</b> Elegí el sabor</p>
    <div class="carril sab-t" role="radiogroup" aria-label="Sabor de la torta">${TORTAS.map((p, k) => `<button type="button" class="tt" role="radio" data-t="${p.i}" aria-checked="${k === 0}">${T.dibujo(p.dibujo, '')}<b>${esc(p.nombre.replace(/^Torta /, ''))}</b><small>${esc(p.detalle || '')}</small></button>`).join('')}</div>
    ${PESO ? `<p class="paso"><b>2</b> ¿Sumamos helado en pote?</p><label class="hel"><input type="checkbox" id="helC"><span class="hel-c" aria-hidden="true"></span><span><strong>Sí, para tomar con la torta</strong><small id="helT"></small></span></label>` : ''}
    <p class="paso"><b>${PESO ? 3 : 2}</b> ¿Para cuándo?</p>
    <div class="dos"><label class="c"><span>Fecha</span><input type="date" id="fecha"></label><label class="c"><span>Mensaje en la torta (opcional)</span><input id="msg" maxlength="40" placeholder="Feliz cumple, Sofi"></label></div>
    <p class="aviso" id="aviso"></p>
    <p class="paso"><b>${PESO ? 4 : 3}</b> Tus datos</p>
    ${T.datosHTML('cu')}
  </div>
  <aside class="res" aria-label="Resumen del pedido"><h3>Tu pedido</h3><div id="res"></div><button class="btn" type="button" id="pedir" disabled>Completá los datos</button><p class="mut sm" id="resN">No se paga acá: te confirmamos disponibilidad y precio por WhatsApp.</p></aside>
</div></section>

<section class="sec sabores"><div class="wrap"><h2 data-revela>Sabores del día</h2><div class="carril" aria-label="Sabores">${H.S.map(s => `<span class="sb${s.hoy === false ? ' no' : ''}">${H.bocha(s.color)}${esc(s.nombre)}</span>`).join('')}</div></div></section>

<section class="sec mesa" id="mesa"><div class="wrap"><div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Mesa dulce')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div id="carriles"></div></div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por Merengue</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Antes de pedir')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- cálculo ---------- */
  const E = { inv: 20, torta: TORTAS.length ? TORTAS[0].i : -1, hel: false };
  function tortas(inv, p) {
    const S = p.talles.map(t => ({ t, n: porc(t) })).sort((a, b) => b.n - a.n), out = {}, mayor = S[0];
    let r = inv; const k = Math.floor(r / mayor.n); if (k) out[mayor.t] = k; r -= k * mayor.n;
    if (r > 0) { const f = [...S].reverse().find(s => s.n >= r) || mayor; out[f.t] = (out[f.t] || 0) + 1 }
    return Object.entries(out).map(([t, c]) => ({ t, c }));
  }
  function helado(inv) {
    if (!PESO) return []; let kg = Math.ceil(inv * .12 * 4) / 4; const S = PESO.talles.map(t => ({ t, k: kgDe(t) })).sort((a, b) => b.k - a.k), out = [];
    S.forEach(s => { const c = Math.floor(kg / s.k + 1e-9); if (c) { out.push({ t: s.t, c }); kg -= c * s.k } }); if (kg > 1e-9) { const m = S[S.length - 1]; out.push({ t: m.t, c: 1 }) } return out;
  }
  const kgTxt = L => L.reduce((a, x) => a + kgDe(x.t) * x.c, 0).toString().replace('.', ',').replace(/,5$/, ',5').replace(/,25$/, ',25').replace(/,75$/, ',75');
  const lineasPlan = () => {
    const p = P[E.torta], L = [];
    if (p) tortas(E.inv, p).forEach(x => L.push({ p, t: x.t, c: x.c, precio: T.precioDe(p, x.t) }));
    if (E.hel && PESO) helado(E.inv).forEach(x => L.push({ p: PESO, t: x.t, c: x.c, precio: T.precioDe(PESO, x.t), nota: 'sabores a elegir por WhatsApp' }));
    return L;
  };
  const extras = () => T.items().map(x => ({ p: x.p, t: x.talle, c: x.cant, precio: x.precio, extra: x.extra }));
  const txtL = x => `${x.c} × ${x.p.nombre} (${T.PT} ${x.t})${x.extra ? ', ' + x.extra : ''}`;
  function pintar() {
    const base = lineasPlan(), ex = extras(), todo = [...base, ...ex], tot = todo.reduce((a, x) => a + (typeof x.precio === 'number' ? x.precio * x.c : 0), 0);
    $('#invN').textContent = E.inv; $('#invR').value = E.inv; $('#invR').style.setProperty('--p', ((E.inv - 4) / 76 * 100) + '%');
    $$('[data-t]').forEach(b => b.setAttribute('aria-checked', +b.dataset.t === E.torta));
    if (PESO) { const hl = helado(E.inv); $('#helT').textContent = `Calculamos ${kgTxt(hl)} kg para ${E.inv} personas (unos 120 g cada una): ${hl.map(x => `${x.c} × ${x.t}`).join(' + ')}.` }
    const min = E.inv > 20 ? 2 : 1; $('#fecha').min = iso(dias(min));
    $('#aviso').textContent = E.inv > 20 ? 'Para más de 20 porciones pedimos 48 horas de anticipación.' : 'Las tortas se piden con 24 horas de anticipación.';
    $('#res').innerHTML = `<p class="res-i"><b>${E.inv}</b> invitados</p><ul>${base.map(x => `<li><span>${esc(txtL(x))}${x.nota ? `<small>${esc(x.nota)}</small>` : ''}</span><b>${plata(x.precio * x.c)}</b></li>`).join('')}${ex.length ? `<li class="sep"><span>De la mesa dulce</span></li>` : ''}${ex.map(x => `<li><span>${esc(txtL(x))}</span><b>${typeof x.precio === 'number' ? plata(x.precio * x.c) : ''}</b></li>`).join('')}</ul><p class="res-t"><span>Total aproximado</span><b>${plata(tot)}</b></p>`;
    validar();
  }
  function validar() {
    const d = T.datosLeer(document, 'cu'), f = $('#fecha').value, b = $('#pedir'), ok = d.ok && f && E.torta >= 0;
    b.disabled = !ok; b.textContent = ok ? 'Pedir por WhatsApp' : (!d.ok ? d.falta : !f ? 'Elegí la fecha' : 'Elegí una torta');
  }
  /* ---------- mesa dulce: carriles ---------- */
  const f = { sel: {} };
  function mesa() {
    $('#carriles').innerHTML = CATS.map(c => `<div class="mc"><h3>${esc(c)}</h3><div class="carril">${MESA.filter(p => p.categoria === c).map(p => {
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<article class="tj${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="tj-im">${T.imagen(p)}</div><h4>${esc(p.nombre)}</h4><p>${esc(p.detalle || '')}</p>
        ${ts.length ? `<div class="ts" role="radiogroup" aria-label="${esc(T.PT)}">${ts.map(t => `<button type="button" role="radio" data-talle="${esc(t)}" aria-checked="${sel === t}">${esc(t)}</button>`).join('')}</div>` : ''}
        <div class="tj-pie"><b>${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>${p.agotado ? `<a class="chico" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="chico" type="button" data-add ${ts.length && !sel ? 'disabled' : ''}>${en ? '✓ Sumar otro' : ts.length && !sel ? 'Elegí tamaño' : 'Sumar'}</button>`}</div></article>`;
    }).join('')}</div></div>`).join('');
  }
  document.addEventListener('click', e => {
    const iv = e.target.closest('[data-inv]'), tt = e.target.closest('[data-t]'), tb = e.target.closest('[data-talle]'), ad = e.target.closest('[data-add]'), pe = e.target.closest('#pedir');
    if (iv) { E.inv = Math.max(4, Math.min(80, E.inv + +iv.dataset.inv)); pintar() }
    if (tt) { E.torta = +tt.dataset.t; pintar() }
    if (tb) { f.sel[+tb.closest('[data-pi]').dataset.pi] = tb.dataset.talle; mesa() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]); if (T.agregar(i, f.sel[i] || (ts.length === 1 ? ts[0] : ''))) mesa() }
    if (pe && !pe.disabled) {
      const d = T.datosLeer(document, 'cu'), fe = new Date($('#fecha').value + 'T12:00:00'), todo = [...lineasPlan(), ...extras()], msg = $('#msg').value.trim();
      const tot = todo.reduce((a, x) => a + (typeof x.precio === 'number' ? x.precio * x.c : 0), 0);
      T.pedido({ tipo: 'Torta de cumpleaños', titulo: 'Quiero pedir una torta para un cumpleaños:', lineas: [`Invitados: ${E.inv}`, ...todo.map(x => txtL(x) + (typeof x.precio === 'number' ? ' — ' + plata(x.precio * x.c) : '') + (x.nota ? ' (' + x.nota + ')' : '')), msg ? `Mensaje en la torta: "${msg}"` : ''].filter(Boolean),
        total: tot, nombre: d.nombre, whatsapp: d.whatsapp, entrega: `${d.entrega} · ${fmt(fe)}`, datos: { invitados: E.inv, fechaPedida: $('#fecha').value, items: todo.map(x => ({ nombre: x.p.nombre, categoria: x.p.categoria || '', talle: x.t, cant: x.c, precio: x.precio })) } });
      T.vaciar(); $('#resN').textContent = '¡Listo! Se abrió WhatsApp con tu pedido. Si no se abrió, tocá de nuevo.';
    }
  });
  $('#invR').addEventListener('input', e => { E.inv = +e.target.value; pintar() });
  $('#helC') && $('#helC').addEventListener('change', e => { E.hel = e.target.checked; pintar() });
  $('#fecha').addEventListener('input', validar); $('.res').addEventListener('input', validar); $('.tg-pasos').addEventListener('input', validar); $('.tg-pasos').addEventListener('change', validar);
  T.alCambiar(() => { pintar(); mesa() });
  T.cajon({ titulo: 'Mesa dulce', boton: 'Mesa dulce' });
  pintar(); mesa();
  window.__merengue = { E };
})();
