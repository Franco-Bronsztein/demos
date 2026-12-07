/* Plantilla turnos-belleza — Medida Web. No hace falta tocar este archivo: todo sale de datos.js
   (y de los ajustes que se hagan desde el panel admin/). */
(() => {
const AG = window.Agenda;
let DB = AG.iniciar(AG.Store.cargar(), window.DATOS || {});
const D = AG.aplicarAjustes(window.DATOS || {}, DB.ajustes);
const N = D.negocio || {}, T = D.turnos || {}, P = D.portada || {}, PG = D.pagos || {}, SENA = Math.max(0, Math.min(100, +PG.sena || 0));
const R = { ...(D.reserva || {}), aviso: [(D.reserva || {}).aviso, D.politica, SENA ? `Para confirmar el turno se pide una seña del ${SENA}% por transferencia.` : ''].filter(Boolean).join(' ') };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nombre = N.nombre || 'Mi negocio';

/* ---------- colores ---------- */
const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep', estrellas: '--gold' };
Object.entries(D.colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));

/* ---------- Google y vista previa ---------- */
const S = D.seo || {};
document.title = S.titulo || `${nombre} · ${N.rubro || 'Turnos online'}`;
const meta = (attr, key, val) => { if (!val) return; let m = document.head.querySelector(`meta[${attr}="${key}"]`); if (!m) { m = document.createElement('meta'); m.setAttribute(attr, key); document.head.appendChild(m) } m.content = val };
meta('name', 'description', S.descripcion); meta('name', 'theme-color', (D.colores || {}).fondo);
meta('property', 'og:title', document.title); meta('property', 'og:description', S.descripcion); meta('property', 'og:image', S.imagen); meta('property', 'og:type', 'website');

/* ---------- utilidades ---------- */
const { DIAS, dia, iso, aMin, durMin } = AG;
const DN = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MN = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const precio = v => typeof v === 'number' ? '$' + v.toLocaleString('es-AR') : (v || '');
const img = (src, alt = '', lazy = true) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} onerror="this.remove()">` : '';
const tit = (t, d) => `${esc(t)} ${d ? `<em>${esc(d)}</em>` : ''}`;
const waNumero = () => AG.waNum(D.whatsapp);
const waLink = txt => `https://wa.me/${waNumero()}${txt ? '?text=' + encodeURIComponent(txt) : ''}`;
const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
const RD = D.redes || {}, ig = RD.instagram ? String(RD.instagram).replace('@', '') : '';

/* ---------- servicios y equipo ---------- */
const SV = (D.servicios || []).map(s => ({ ...s, nombre: s.nombre || 'Servicio', min: durMin(s.duracion) }));
const hace = (p, s) => !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).trim().toLowerCase() === s.nombre.toLowerCase());
const PR = (D.profesionales || []).map(p => ({ ...p, nombre: p.nombre || 'Profesional', dias: p.dias ? [].concat(p.dias).map(dia).filter(n => n >= 0) : null }));
const CUALQ = D.cualquieraTexto === null ? null : (D.cualquieraTexto || ['Cualquiera', 'la primera libre']);
const trabaja = (p, d) => !p.dias || p.dias.includes(d.getDay());

/* ---------- días y horarios ---------- */
const cerrados = (T.diasCerrados || []).map(dia), fechasC = T.fechasCerradas || [];
const DAYS = []; for (let k = 0; DAYS.length < (T.diasAMostrar || 365) && k < 400; k++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k); DAYS.push(d) }
const abierto = d => !cerrados.includes(d.getDay()) && !fechasC.includes(iso(d));
const horasDe = d => ((T.horasPorDia || {})[DIAS[d.getDay()]] || T.horas || []).map(h => AG.hora0(h));
const yaPaso = (d, h) => { const a = new Date(); return iso(d) === iso(a) && aMin(h) < a.getHours() * 60 + a.getMinutes() + (+T.anticipacionMinutos || 0) };
/* un horario está libre si alguna de las personas posibles no tiene otro turno que se pise */
function libresEn(d, h, pros, dur) {
  if (yaPaso(d, h)) return [];
  if (!PR.length) return AG.choca(DB, iso(d), h, dur, null) ? [] : [null];
  return pros.filter(p => trabaja(p, d) && !AG.choca(DB, iso(d), h, dur, p.nombre));
}

/* ---------- página ---------- */
const SS = D.seccionServicios || {}, OP = D.opiniones || {}, VI = D.visitanos || {};
const conTarjetas = !!(SS.tarjetas && SS.tarjetas.length), conOpiniones = !!(OP.lista && OP.lista.length);
const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">${N.logoConTexto ? `<span>${esc(N.logoTexto || nombre)}</span>` : ''}` : esc(N.logoTexto || nombre);
const menu = [['reservar', R.menu || 'Reservar'], conTarjetas && ['servicios', SS.menu || 'Servicios'], conOpiniones && ['opiniones', OP.menu || 'Opiniones'], ['visitanos', VI.menu || 'Visitanos']].filter(Boolean);
const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2-.2-.2-.4-.3z"/></svg>';
const consulta = 'Hola! Quería hacer una consulta.';

document.getElementById('app').innerHTML = `
<nav id="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a><ul>${menu.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ul><a class="btn sm" href="#reservar">Reservar turno</a></div></nav>

<header class="hero" id="top"><div class="wrap">
 <div><span class="eb">${esc(P.etiqueta || N.rubro || '')}</span><h1>${tit(P.titulo || nombre, P.destacado)}</h1>
  ${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}
  <div class="acts"><a class="btn" href="#reservar">${esc(P.boton || 'Reservar mi turno')}</a>${P.botonSecundario && conTarjetas ? `<a class="btn gh" href="#servicios">${esc(P.botonSecundario)}</a>` : ''}</div>
  ${P.confianza ? `<div class="trust"><span class="av3"><i></i><i></i><i></i></span><span><b>${esc(P.confianza.numero)}</b> · ${esc(P.confianza.texto)}</span></div>` : ''}</div>
 <div class="arch"><div class="im">${img(P.foto, P.fotoTexto, false)}</div>
  <div class="float"><i></i><span><small>Próximo turno libre</small><b id="next">—</b></span></div>
  ${P.promo ? `<div class="float float2"><span>${esc(P.promo.numero)}</span><small>${esc(P.promo.texto)}</small></div>` : ''}</div>
</div></header>

<section class="s" id="reservar"><div class="wrap">
 <span class="eb rv">${esc(R.etiqueta || 'Turnos online')}</span><h2 class="rv">${tit(R.titulo || 'Reservá tu turno', R.destacado)}</h2>${R.texto ? `<p class="sub rv">${esc(R.texto)}</p>` : ''}
 <div class="book rv">
  <div class="panel" id="flow">
   <div class="steps" id="steps"><span class="on" data-ir="0">1 · Servicio</span><span data-ir="1">2 · Profesional</span><span data-ir="2">3 · Día y hora</span><span data-ir="3">4 · Tus datos</span></div>
   <div class="stp on" data-s="0"><h3>¿Qué te querés hacer?</h3><div class="svcs" id="svcs"></div></div>
   <div class="stp" data-s="1"><h3>¿Con quién?</h3><div class="pros" id="pros"></div></div>
   <div class="stp" data-s="2"><h3>Elegí día y horario</h3><div class="xs" id="exs"></div><div class="days" id="days"></div><div class="hrs" id="hrs"></div></div>
   <div class="stp" data-s="3"><h3>Último paso</h3><div class="fld"><label for="nm">Nombre</label><input id="nm" autocomplete="name" placeholder="Tu nombre"></div><div class="fld"><label for="tel">Tu WhatsApp</label><input id="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
   <div class="stp" data-s="4"><div class="ok"><div class="ck">✓</div><h3>¡Ya casi!</h3><p id="okt"></p><div class="acts"><a class="btn" id="waok" target="_blank" rel="noopener">Enviar por WhatsApp</a>${window.Calendario ? Calendario.html() : ''}<button type="button" id="cal" hidden></button><button class="btn gh" type="button" id="again">Reservar otro</button></div></div></div>
   <div class="nav2" id="nav2"><button class="back" type="button" id="bk">← Volver</button><button class="btn" type="button" id="nx" disabled>Confirmar por WhatsApp</button></div>
  </div>
  <aside class="panel sum"><h4>Tu turno</h4>
   <div class="row"><span>Servicio</span><b id="rS" class="ph">Elegí uno</b></div>
   <div class="row" id="rowP"><span>Profesional</span><b id="rP" class="ph">—</b></div>
   <div class="row"><span>Fecha</span><b id="rD" class="ph">—</b></div>
   <div class="row"><span>Horario</span><b id="rH" class="ph">—</b></div>
   <div class="tot"><span>Total</span><b id="rT">$0</b></div>
   ${R.aviso ? `<div class="perk">${esc(R.aviso)}</div>` : ''}
  </aside>
 </div>
</div></section>

${conTarjetas ? `<section class="s dark" id="servicios"><div class="wrap">
 <span class="eb rv">${esc(SS.etiqueta || '')}</span><h2 class="rv">${tit(SS.titulo || '', SS.destacado)}</h2>${SS.texto ? `<p class="sub rv">${esc(SS.texto)}</p>` : ''}
 <div class="gal" style="--n:${Math.max(1, Math.min(3, SS.tarjetas.length - 1))}">${SS.tarjetas.slice(0, 4).map(c => `<a class="card rv" href="#reservar"><div class="im">${img(c.foto, c.titulo)}</div><div><b>${esc(c.titulo)}</b><small>${esc(c.texto || '')}</small></div></a>`).join('')}</div>
</div></section>` : ''}

${conOpiniones ? `<section class="s" id="opiniones"><div class="wrap">
 <span class="eb rv">${esc(OP.etiqueta || '')}</span><h2 class="rv">${tit(OP.titulo || '', OP.destacado)}</h2>
 <div class="revs">${OP.lista.map(o => `<div class="rev rv"><span class="st">${'★'.repeat(Math.max(1, Math.min(5, o.estrellas || 5)))}</span><p>“${esc(o.texto)}”</p><small>${esc(o.nombre)}${o.detalle ? ' · ' + esc(o.detalle) : ''}</small></div>`).join('')}</div>
</div></section>` : ''}

<section class="s" id="visitanos"><div class="wrap vis">
 <div class="im rv">${img(VI.foto, VI.fotoTexto)}</div>
 <div><span class="eb rv">${esc(VI.etiqueta || 'Visitanos')}</span><h2 class="rv">${tit(VI.titulo || D.direccion || '', VI.destacado)}</h2>
  <div class="info rv">${(D.horarios || []).map(h => `<div><span>${esc(h[0])}</span><b>${esc(h[1])}</b></div>`).join('')}</div>
  <div class="acts rv" style="margin-top:26px"><a class="btn" href="#reservar">Reservar turno</a>${mapa ? `<a class="btn gh" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}</div></div>
</div></section>
<footer><div class="wrap"><a class="logo" href="#top" style="font-size:1.1rem">${logo}</a>
 <nav>${ig ? `<a href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}${RD.facebook ? `<a href="https://www.facebook.com/${esc(RD.facebook)}" target="_blank" rel="noopener">Facebook</a>` : ''}${RD.tiktok ? `<a href="https://www.tiktok.com/@${esc(String(RD.tiktok).replace('@', ''))}" target="_blank" rel="noopener">TikTok</a>` : ''}${waNumero() ? `<a href="${waLink(consulta)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</nav>
 <span>© ${new Date().getFullYear()} ${esc(nombre)}</span></div></footer>
${D.botonWhatsappFlotante !== false && waNumero() ? `<a class="wa-fab" href="${waLink(consulta)}" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">${WA_SVG}</a>` : ''}`;

/* ---------- reserva: cada elección avanza sola al paso siguiente ---------- */
const st = { s: null, p: null, d: null, h: null, ex: [] }; let paso = 0;
/* adicionales: se ofrecen según el servicio y suman tiempo y precio */
const EX = (D.adicionales || []).filter(a => a && a.nombre);
const exSel = () => (st.ex || []).map(i => EX[i]).filter(Boolean);
const exMin = () => exSel().reduce((a, x) => a + durMin(x.duracion || 0), 0);
const totalDe = s => typeof s.precio === 'number' ? s.precio + exSel().reduce((a, x) => a + (+x.precio || 0), 0) : s.precio;
const exHTML = XL => XL.length ? `<p class="xs-t">Sumale algo <small>(opcional)</small></p><div class="xs-g">${XL.map(({ x, i }) => `<label><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(precio(x.precio))}${Agenda.durMin(x.duracion || 0) ? ' · ' + esc(x.duracion) : ''}</em></label>`).join('')}</div>` : '';
function pintarEx() { const XL = st.s == null ? [] : AG.exDe(EX, SV[st.s].nombre); st.ex = (st.ex || []).filter(i => XL.some(o => o.i === i)); $('#exs').innerHTML = exHTML(XL) }
const fecha = d => `${DL[d.getDay()][0].toUpperCase() + DL[d.getDay()].slice(1)} ${d.getDate()} de ${MN[d.getMonth()]}`;
const prosDe = s => PR.filter(p => hace(p, s));
/* el paso 2 se saltea si no hay equipo cargado o si una sola persona hace ese servicio */
const sinElegir = () => !PR.length || prosDe(SV[st.s]).length <= 1;
const candidatos = () => st.s == null ? PR : st.p == null || st.p === -1 ? prosDe(SV[st.s]) : [PR[st.p]];
const durSel = () => st.s != null ? SV[st.s].min + exMin() : 60;
const diaOk = d => abierto(d) && horasDe(d).some(h => libresEn(d, h, candidatos(), durSel()).length);
if (!PR.length) { $('#rowP').style.display = 'none'; $$('#steps span')[1].style.display = 'none' }

$('#svcs').innerHTML = SV.map((s, i) => `<button type="button" class="svc" data-i="${i}"><span class="im">${img(s.foto, s.nombre)}</span><span><b>${esc(s.nombre)}</b><small>${esc(s.duracion || AG.durTexto(s.min))}</small></span><em>${esc(precio(s.precio))}</em></button>`).join('');
function pintarPros() {
  const lista = st.s == null ? PR : prosDe(SV[st.s]);
  $('#pros').innerHTML = (CUALQ && lista.length > 1 ? `<button type="button" class="pro any${st.p === -1 ? ' on' : ''}" data-i="-1"><i>✦</i>${esc(CUALQ[0])}<small>${esc(CUALQ[1] || '')}</small></button>` : '') +
    lista.map(p => { const i = PR.indexOf(p); return `<button type="button" class="pro${st.p === i ? ' on' : ''}" data-i="${i}"><i ${p.foto ? `style="background-image:url('${esc(p.foto)}')"` : ''}>${p.foto ? '' : esc(p.nombre.trim().charAt(0).toUpperCase())}</i>${esc(p.nombre)}<small>${esc(p.especialidad || '')}</small></button>` }).join('');
}
const libresDia = d => abierto(d) ? horasDe(d).filter(h => libresEn(d, h, candidatos(), durSel()).length).length : 0;
function pintarDias() { $('#days').innerHTML = DAYS.map((d, i) => { const n = libresDia(d); return `<button type="button" class="day${st.d === i ? ' on' : ''}" data-i="${i}" data-f="${iso(d)}" ${n ? '' : 'disabled'}><small>${i === 0 ? 'Hoy' : DN[d.getDay()]}</small><b>${d.getDate()}</b>${n && n <= 2 ? `<i class="pocos">Queda${n === 1 ? '' : 'n'} ${n}</i>` : ''}</button>` }).join('') }
function pintarHoras() {
  if (st.d == null) { $('#hrs').innerHTML = '<p class="vacio">Elegí un día para ver los horarios.</p>'; return }
  const d = DAYS[st.d], hs = horasDe(d), libres = hs.map(h => libresEn(d, h, candidatos(), durSel()).length > 0);
  $('#hrs').innerHTML = hs.map((h, j) => `<button type="button" class="hr${st.h === h ? ' on' : ''}" ${libres[j] ? '' : 'disabled'}>${esc(h)}</button>`).join('') +
    (libres.some(Boolean) ? '' : '<p class="vacio">No quedan horarios este día. Probá con otro.</p>');
}
function proximo() { for (const d of DAYS) { if (!abierto(d)) continue; for (const h of horasDe(d)) if (libresEn(d, h, PR, 30).length) { const k = Math.round((d - DAYS[0]) / 864e5); return `${k === 0 ? 'Hoy' : k === 1 ? 'Mañana' : DN[d.getDay()] + ' ' + d.getDate()} · ${h}` } } return 'Consultanos' }
$('#next').textContent = proximo();

function sync() {
  const set = (id, txt, vacio) => { const e = $(id); e.textContent = txt || vacio; e.classList.toggle('ph', !txt) };
  set('#rS', st.s != null && [SV[st.s].nombre].concat(exSel().map(x => x.nombre)).join(' + '), 'Elegí uno');
  set('#rP', st.p == null ? '' : st.p === -1 ? (CUALQ ? CUALQ[0] : '') : PR[st.p].nombre, '—');
  set('#rD', st.d != null && fecha(DAYS[st.d]), '—');
  set('#rH', st.h && st.h + ' h', '—');
  $('#rT').textContent = st.s != null ? precio(totalDe(SV[st.s])) : '$0';
  $('#nx').style.display = paso === 3 ? '' : 'none';
  $('#nx').disabled = !($('#nm').value.trim().length > 1 && $('#tel').value.replace(/\D/g, '').length >= 8);
  $('#bk').style.visibility = paso ? 'visible' : 'hidden';
  $$('#steps span').forEach((s, j) => s.classList.toggle('ir', j < paso));
}
function go(i, mover = true) {
  paso = i; $$('.stp').forEach(s => s.classList.toggle('on', +s.dataset.s === i));
  $$('#steps span').forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('done', j < i) });
  $('#nav2').style.display = i === 4 ? 'none' : 'flex'; sync();
  if (i === 3) setTimeout(() => (!$('#nm').value ? $('#nm') : $('#tel')).focus({ preventScroll: true }), 350);
  /* en el celular, que el paso nuevo quede a la vista */
  if (mover) { const f = $('#flow').getBoundingClientRect(); if (f.top < 60 || f.top > innerHeight * .5) scrollTo({ top: scrollY + f.top - 80, behavior: 'smooth' }) }
}
function irADias() { pintarEx(); pintarDias(); pintarHoras(); go(2) }
$('#exs').addEventListener('change', () => { st.ex = [...$$('#exs input:checked')].map(i => +i.value); st.h = null; pintarDias(); pintarHoras(); sync() });
const despues = fn => setTimeout(fn, 260);   // una pausa corta para que se vea lo elegido

$('#svcs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; st.s = +b.dataset.i; $$('.svc').forEach(x => x.classList.toggle('on', x === b));
  const ps = prosDe(SV[st.s]); st.p = ps.length === 1 ? PR.indexOf(ps[0]) : ps.length ? (st.p != null && (st.p === -1 || ps.includes(PR[st.p])) ? st.p : null) : -1;
  st.d = null; st.h = null; pintarPros(); sync();
  despues(() => sinElegir() ? irADias() : go(1));
});
$('#pros').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.p = +b.dataset.i; st.d = null; st.h = null; pintarPros(); sync(); despues(irADias) });
$('#days').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; st.d = +b.dataset.i; st.h = null; pintarDias(); pintarHoras(); sync() });
$('#hrs').addEventListener('click', e => { const b = e.target.closest('.hr'); if (!b || b.disabled) return; st.h = b.textContent; pintarHoras(); sync(); despues(() => go(3)) });
['#nm', '#tel'].forEach(s => $(s).addEventListener('input', sync));
$('#tel').addEventListener('keydown', e => { if (e.key === 'Enter' && !$('#nx').disabled) $('#nx').click() });
/* tocar un paso ya hecho vuelve a ese paso */
$('#steps').addEventListener('click', e => { const s = e.target.closest('span.ir'); if (!s) return; const n = +s.dataset.ir; if (n === 1 && sinElegir()) return; if (n === 2) irADias(); else go(n) });

/* La reserva: se guarda en la agenda (la ve el panel) y se manda por WhatsApp */
function reservaActual() {
  const s = SV[st.s], d = DAYS[st.d], libres = libresEn(d, st.h, candidatos(), durSel()), quien = st.p >= 0 && PR[st.p] ? PR[st.p] : (libres[0] || null);
  return { fecha: iso(d), fechaTexto: fecha(d), hora: st.h, dur: durSel(), servicio: [s.nombre].concat(exSel().map(x => x.nombre)).join(' + '), precio: typeof s.precio === 'number' ? totalDe(s) : null,
    profesional: quien ? quien.nombre : null, cualquiera: st.p === -1, cliente: { nombre: $('#nm').value.trim(), whatsapp: $('#tel').value.trim() }, origen: 'web' };
}
function enviarReserva(r) {
  /* Base de datos: reemplazar Agenda.Store (assets/agenda.js) por una API; esta función no cambia. */
  DB = AG.Store.cargar();
  if (AG.choca(DB, r.fecha, r.hora, r.dur, r.profesional)) return null;   // alguien lo tomó recién
  const { fechaTexto, cualquiera, ...guardar } = r; const t = AG.nuevoTurno(DB, guardar); AG.Store.guardar(DB);
  const url = waLink(mensaje(r)); $('#waok').href = url; window.open(url, '_blank', 'noopener'); return { ...t, fechaTexto };
}
function mensaje(r) {
  const quien = !PR.length ? '' : r.cualquiera ? `${r.profesional || (CUALQ ? CUALQ[0] : '')}${CUALQ ? ' (' + (CUALQ[1] || CUALQ[0]) + ')' : ''}` : r.profesional;
  const s = SV[st.s];
  return [`Hola ${nombre}! Quiero reservar un turno:`, '',
    `• Servicio: ${r.servicio} (${AG.durTexto(r.dur)})${r.precio ? ' — ' + precio(r.precio) : ''}`,
    quien ? `• Profesional: ${quien}` : null, `• Día: ${r.fechaTexto}`, `• Hora: ${r.hora} h`,
    SENA && r.precio != null ? `• Seña (${SENA}%): ${precio(Math.round(r.precio * SENA / 100))}${PG.alias ? ' — alias ' + PG.alias + (PG.titular ? ' a nombre de ' + PG.titular : '') : ''}` : null,
    `• Nombre: ${r.cliente.nombre}`, `• Mi WhatsApp: ${r.cliente.whatsapp}`, '', R.mensajeFinal || '¿Me lo confirman? ¡Gracias!'].filter(l => l !== null).join('\n');
}
$('#nx').onclick = () => {
  const r = enviarReserva(reservaActual());
  if (!r) { st.h = null; DB = AG.Store.cargar(); irADias(); $('#hrs').insertAdjacentHTML('afterbegin', '<p class="vacio" style="color:#b0524c">Ese horario se acaba de ocupar. Elegí otro.</p>'); return }
  window.__ultimaReserva = r;
  $('#okt').textContent = `${r.cliente.nombre.split(' ')[0]}, te abrimos WhatsApp con tu turno del ${r.fechaTexto.toLowerCase()} a las ${r.hora} h para ${r.servicio.toLowerCase()}${r.profesional && PR.length ? ' con ' + r.profesional : ''}. Mandá el mensaje y te lo confirmamos.${SENA && r.precio != null ? ` Para confirmarlo se pide una seña de ${precio(Math.round(r.precio * SENA / 100))}${PG.alias ? ' (alias ' + PG.alias + ')' : ''}.` : ''}`;
  go(4);
};
$('#bk').onclick = () => { let n = Math.max(0, paso - 1); if (n === 1 && sinElegir()) n = 0; if (n === 2) irADias(); else go(n) };
$('#again').onclick = () => { Object.keys(st).forEach(k => st[k] = null); st.ex = []; $$('.svc').forEach(x => x.classList.remove('on')); $('#hrs').innerHTML = ''; $('#nm').value = $('#tel').value = ''; $('#cal').textContent = 'Agregar al calendario'; DB = AG.Store.cargar(); $('#next').textContent = proximo(); go(0) };
$('#cal').onclick = e => {
  const r = window.__ultimaReserva; if (!r) return;
  const d = AG.desdeIso(r.fecha), ini = new Date(d); ini.setMinutes(aMin(r.hora)); const fin = new Date(ini.getTime() + r.dur * 6e4);
  const f = x => iso(x).replace(/-/g, '') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00';
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Medida Web//Turnos//ES', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@turno', 'DTSTART:' + f(ini), 'DTEND:' + f(fin), 'SUMMARY:' + r.servicio + ' en ' + nombre, 'LOCATION:' + (D.direccion || ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'turno.ics'; a.click(); e.target.textContent = '✓ Agregado';
};
/* si en otra pestaña (o el panel) cambia la agenda, los horarios se actualizan */
AG.Store.escuchar(() => { DB = AG.Store.cargar(); if (paso === 2) { pintarDias(); pintarHoras() } $('#next').textContent = proximo() });
pintarPros(); go(0, false);

/* ---------- menú y aparición ---------- */
addEventListener('scroll', () => $('#nav').classList.toggle('s', scrollY > 40), { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
$$('.rv').forEach(e => io.observe(e));
})();
