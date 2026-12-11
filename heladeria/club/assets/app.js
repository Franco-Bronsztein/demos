/* Diseño "Club del Pote" (heladería con suscripción) de Medida Web: arma la página con datos.js. No hace falta tocar este archivo.
   Firma: planes de potes semanales o quincenales (tarjetas que se deslizan en el celu) y un calendario que arma las próximas entregas según el plan y el día elegido.
   La suscripción se pide por WhatsApp (queda en el panel como "Suscripción"); lo demás sale de la lista de siempre (assets/tienda.js). */
(() => {
  document.documentElement.classList.add('js');
  const D0 = window.DATOS || {}, T = Tienda, H = Helado, P = T.P, esc = T.esc, plata = T.plata;
  const N = D0.negocio || {}, PO = D0.portada || {}, PL = D0.planes || [];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nombre = N.nombre || 'la heladería';
  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc' };
  Object.entries(D0.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
  document.title = (D0.seo || {}).titulo || nombre;
  const mapa = D0.mapa || (D0.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D0.direccion + ', Argentina') : '');
  const ig = (D0.redes || {}).instagram ? String(D0.redes.instagram).replace('@', '') : '';
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const CARTA = P.filter(p => !p.conSabores), CATS = T.cats().filter(c => CARTA.some(p => p.categoria === c));
  const quincenal = p => /medio|15|quince/i.test(p.cada || '');
  const DIAS = [['jueves', 4], ['sábado', 6]];
  const proxima = (dow, desde = new Date()) => { const d = new Date(desde); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 1); while (d.getDay() !== dow) d.setDate(d.getDate() + 1); return d };
  const fmt = d => d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', '');
  const nPotes = p => Math.max(1, +p.potes || 1);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><nav aria-label="Secciones"><a href="#planes">Planes</a><a href="#carta">Sin suscripción</a><a href="#local">El local</a></nav><a class="btn sm" href="#planes">Elegir plan</a></div></header>
<main id="top">
<section class="hero"><div class="wrap hero-g"><div><p class="kick">${esc(N.rubro || '')} · ${esc(N.zona || '')}</p><h1 data-revela>${esc(PO.titulo || nombre)}</h1>${PO.texto ? `<p class="lead">${esc(PO.texto)}</p>` : ''}<div class="acts"><a class="btn" href="#planes" data-magnetico>Ver los planes</a></div></div>
  <ol class="sem" aria-hidden="true">${[0, 1, 2, 3].map(k => `<li style="--k:${k}"><span>Sem ${k + 1}</span>${H.cono(['#f2a0b0', '#c58a45', '#9fd9bd'].slice(0, 1 + (k % 3)), 1 + (k % 3))}</li>`).join('')}</ol></div></section>

${PL.length ? `<section class="sec planes" id="planes"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.planesTitulo || 'Elegí tu plan')}</h2>${D0.planesTexto ? `<p class="mut">${esc(D0.planesTexto)}</p>` : ''}</div>
  <div class="pl-w"><div class="pl" role="radiogroup" aria-label="Planes">${PL.map((p, k) => `<button type="button" class="plan${p.destacado ? ' dest' : ''}" role="radio" data-plan="${k}" aria-checked="false">${p.destacado ? '<em>El más pedido</em>' : ''}<h3>${esc(p.nombre)}</h3><p class="pl-c">${nPotes(p)} × ${esc(p.kg)} · ${esc(p.cada)}</p><p class="pl-p"><b>${plata(p.precio)}</b><span>por entrega</span></p><p class="pl-d">${esc(p.detalle || '')}</p><span class="pl-s">Elegir este plan</span></button>`).join('')}</div></div>
  <p class="pista" aria-hidden="true">← deslizá para ver los otros planes →</p>
  <div class="arma" id="arma" hidden>
    <div class="ar-col"><h3 class="h3">Tu día de entrega</h3><div class="dias" role="radiogroup" aria-label="Día de entrega">${DIAS.map((d, k) => `<button type="button" role="radio" data-dia="${k}" aria-checked="${k === 0}">${d[0]}</button>`).join('')}</div>
      <h3 class="h3">Tus próximas entregas</h3><ol class="cal" id="cal"></ol>
      <h3 class="h3">Sabores del primer pote <small id="cuenta"></small></h3><p class="mut sm">Si no elegís, los elegimos nosotros y te sorprendemos. Después los cambiás cuando quieras.</p>
      <div class="boch">${H.grupos().map(g => `<div class="fam"><h4>${esc(g.familia)}</h4><div class="chips">${g.items.map(s => `<button type="button" class="ch" data-s="${s.i}" aria-pressed="false"${s.hoy === false ? ' disabled' : ''}>${H.bocha(s.color)}<span>${esc(s.nombre)}</span></button>`).join('')}</div></div>`).join('')}</div></div>
    <aside class="res"><h3>Tu suscripción</h3><div id="res"></div>${T.datosHTML('cl', { entrega: false })}<button class="btn" type="button" id="suscr" disabled>Completá tus datos</button><p class="mut sm" id="resN">No se paga acá: te confirmamos por WhatsApp y cobramos en cada entrega. Sin permanencia.</p></aside>
  </div>
</div></section>` : ''}

<section class="sec carta" id="carta"><div class="wrap">
  <div class="cab"><h2 data-revela>${esc(D0.tiendaTitulo || 'Sin suscripción')}</h2>${D0.tiendaTexto ? `<p class="mut">${esc(D0.tiendaTexto)}</p>` : ''}</div>
  <div id="menu"></div>
</div></section>

<section class="sec local" id="local"><div class="wrap lo-g">
  <div><h2 data-revela>Pasá por el Club</h2>${D0.entrega ? `<p class="lead">${esc(D0.entrega)}</p>` : ''}${D0.direccion ? `<p class="dir">${esc(D0.direccion)}</p>` : ''}
    <dl class="horas">${(D0.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener" data-magnetico>Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
  <div class="faq-w">${T.preguntas('Sobre el club')}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="pie-n" data-estira>${logo}</span><p class="pie-l"><span>© ${new Date().getFullYear()} ${esc(nombre)}</span><span>Precios de referencia: te confirmamos por WhatsApp.</span></p></div></footer>`;

  /* ---------- suscripción ---------- */
  const E = { plan: -1, dia: 0, sel: [] };
  const plan = () => PL[E.plan];
  const fechas = () => { const p = plan(), out = []; let d = proxima(DIAS[E.dia][1]); for (let k = 0; k < 4; k++) { out.push(new Date(d)); d.setDate(d.getDate() + (quincenal(p) ? 14 : 7)) } return out };
  function arma() {
    const p = plan(); if (!p) return;
    $('#arma').hidden = false;
    const mx = H.max(p.kg), F = fechas(), mes = (quincenal(p) ? 2 : 4) * p.precio;
    E.sel = E.sel.slice(0, mx);
    $$('[data-plan]').forEach(b => { const on = +b.dataset.plan === E.plan; b.setAttribute('aria-checked', on); b.querySelector('.pl-s').textContent = on ? '✓ Plan elegido' : 'Elegir este plan' });
    $$('[data-dia]').forEach(b => b.setAttribute('aria-checked', +b.dataset.dia === E.dia));
    $('#cal').innerHTML = F.map((d, k) => `<li class="${k === 0 ? 'prim' : ''}"><b>${esc(fmt(d))}</b><span>${nPotes(p)} × ${esc(p.kg)}</span>${k === 0 ? '<em>primera</em>' : ''}</li>`).join('');
    $$('.ch').forEach(b => { const on = E.sel.includes(+b.dataset.s); b.setAttribute('aria-pressed', on); if (H.S[+b.dataset.s].hoy !== false) b.disabled = !on && E.sel.length >= mx });
    $('#cuenta').textContent = `${E.sel.length} de ${mx}`;
    $('#res').innerHTML = `<p class="res-n">${esc(p.nombre)}</p><ul><li><span>${nPotes(p)} × ${esc(p.kg)}, ${esc(p.cada)}</span><b>${plata(p.precio)}</b></li><li><span>Primera entrega</span><b>${esc(fmt(F[0]))}</b></li><li><span>Sabores del primer pote</span><b class="sbs">${E.sel.length ? esc(H.txt(E.sel)) : 'Sorpresa'}</b></li></ul><p class="res-t"><span>Aprox. por mes</span><b>${plata(mes)}</b></p>`;
    validar();
  }
  function validar() { const b = $('#suscr'); if (!b) return; const d = T.datosLeer(document, 'cl'); b.disabled = !d.ok || E.plan < 0; b.textContent = d.ok ? 'Quiero este plan' : d.falta }
  /* ---------- sin suscripción ---------- */
  const f = { sel: {} };
  function menu() {
    $('#menu').innerHTML = CATS.map(c => `<div class="mc"><h3>${esc(c)}</h3><ul>${CARTA.filter(p => p.categoria === c).map(p => {
      const ts = T.tallesDe(p), sel = f.sel[p.i] || (ts.length === 1 ? ts[0] : ''), en = T.tiene(p.i);
      return `<li class="fila${p.agotado ? ' agot' : ''}" data-pi="${p.i}"><div class="fi-n"><b>${esc(p.nombre)}</b><small>${esc(p.detalle || '')}</small></div>
        ${ts.length > 1 ? `<label class="fi-t"><span class="vh">${esc(T.PT)}</span><select data-sel aria-label="${esc(T.PT)}"><option value="">${esc(T.PT.charAt(0).toUpperCase() + T.PT.slice(1))}…</option>${ts.map(t => `<option${sel === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` : '<span></span>'}
        <b class="fi-p">${sel ? plata(T.precioDe(p, sel)) : T.precioTxt(p)}</b>
        ${p.agotado ? `<a class="mas av" href="${T.consultarUno(p.i)}" target="_blank" rel="noopener">Avisame</a>` : `<button class="mas${en ? ' en' : ''}" type="button" data-add ${ts.length > 1 && !sel ? 'disabled' : ''} aria-label="Sumar ${esc(p.nombre)}">${en ? '✓' : '+'}</button>`}</li>`;
    }).join('')}</ul></div>`).join('');
  }
  document.addEventListener('click', e => {
    const pl = e.target.closest('[data-plan]'), di = e.target.closest('[data-dia]'), ch = e.target.closest('.ch'), ad = e.target.closest('[data-add]'), su = e.target.closest('#suscr');
    if (pl) { const nuevo = E.plan < 0; E.plan = +pl.dataset.plan; arma(); if (nuevo) $('#arma').scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    if (di) { E.dia = +di.dataset.dia; arma() }
    if (ch && !ch.disabled) { const i = +ch.dataset.s; E.sel = E.sel.includes(i) ? E.sel.filter(x => x !== i) : [...E.sel, i]; arma() }
    if (ad) { const i = +ad.closest('[data-pi]').dataset.pi, ts = T.tallesDe(P[i]), s = f.sel[i] || (ts.length === 1 ? ts[0] : ''); if (T.agregar(i, s)) menu() }
    if (su && !su.disabled) {
      const p = plan(), d = T.datosLeer(document, 'cl'), F = fechas(), mes = (quincenal(p) ? 2 : 4) * p.precio;
      T.pedido({ tipo: 'Suscripción', titulo: `Quiero sumarme al Club con el plan ${p.nombre}:`, lineas: [`Plan ${p.nombre}: ${nPotes(p)} × ${p.kg}, ${p.cada} — ${plata(p.precio)} por entrega`, `Día de entrega: ${DIAS[E.dia][0]} (primera: ${fmt(F[0])})`, `Sabores del primer pote: ${E.sel.length ? H.txt(E.sel) : 'que me sorprendan'}`, `Aproximado por mes: ${plata(mes)}`],
        total: p.precio, nombre: d.nombre, whatsapp: d.whatsapp, entrega: `Entrega a domicilio · ${DIAS[E.dia][0]}`, datos: { plan: p.nombre, items: [{ nombre: 'Plan ' + p.nombre, categoria: 'Suscripciones', talle: p.kg, cant: nPotes(p), precio: p.precio / nPotes(p) }] } });
      $('#resN').textContent = '¡Listo! Se abrió WhatsApp con tu pedido. Si no se abrió, tocá de nuevo.';
    }
  });
  document.addEventListener('change', e => { const s = e.target.closest('[data-sel]'); if (s) { f.sel[+s.closest('[data-pi]').dataset.pi] = s.value; menu() } });
  document.addEventListener('input', e => { if (e.target.closest('.res')) validar() });
  T.alCambiar(menu); T.cajon({ titulo: 'Tu pedido', boton: 'Tu pedido' });
  menu(); validar();
  window.__club = { E };
})();
