/* Panel de administración — plantilla turnos-belleza de Medida Web.
   Usa la misma agenda que la página (../assets/agenda.js). No hace falta tocar este archivo. */
(() => {
const AG = window.Agenda, D0 = window.DATOS || {};
let DB = AG.iniciar(AG.Store.cargar(), D0);
let D = AG.aplicarAjustes(D0, DB.ajustes);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const N = D0.negocio || {}, nombre = N.nombre || 'Mi negocio';
const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep', estrellas: '--gold' };
Object.entries(D0.colores || {}).forEach(([k, v]) => k === 'acento' && VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v));
document.title = 'Panel · ' + nombre;

/* ---------- utilidades ---------- */
const { iso, desdeIso, aMin, aHora, durMin, durTexto, normTel, waNum } = AG;
const DN = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], DL = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MN = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const precio = v => typeof v === 'number' ? '$' + v.toLocaleString('es-AR') : '—';
const hoy = () => iso(new Date());
const sumar = (f, n) => { const d = desdeIso(f); d.setDate(d.getDate() + n); return iso(d) };
const lunes = f => sumar(f, -((desdeIso(f).getDay() + 6) % 7));
const fLarga = f => { const d = desdeIso(f); return `${DL[d.getDay()]} ${d.getDate()} de ${MN[d.getMonth()]}` };
const fCorta = f => { const d = desdeIso(f); return `${DN[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}` };
const fin = t => aHora(aMin(t.hora) + (t.dur || 60));
const ESTADO = { reservado: 'Reservado', asistio: 'Asistió', ausente: 'No vino', cancelado: 'Cancelado' };
const PAL = ['#2f6fed', '#e0603a', '#2f9e6e', '#9b4dca', '#d4a017', '#d6336c', '#0e9aa7'];
const SV = () => D.servicios || [], PRS = () => D.profesionales || [];
const colorPro = n => { const i = PRS().findIndex(p => p.nombre === n); return i < 0 ? 'var(--acc)' : PAL[i % PAL.length] };
/* colores por servicio (además de por profesional) */
const SPAL = ['#2f6fed', '#e0603a', '#2f9e6e', '#9b4dca', '#d4a017', '#d6336c', '#0e9aa7', '#7a5c3e', '#5c6bc0', '#c0392b', '#3c8d2f', '#b5651d'];
const svcBase = n => String(n || '').split(' + ')[0];
const colorSvc = n => { const i = (D.servicios || []).map(s => s.nombre).indexOf(svcBase(n)); return i < 0 ? '#8a8a8a' : SPAL[i % SPAL.length] };
const colorPor = () => { let v = null; try { v = localStorage.getItem('adm-col2') } catch (e) {} return v || 'estado' };
const ECOL = { reservado: '#2f6fed', conf: '#2f9e6e', asistio: '#1b7a4e', ausente: '#d49a17', cancelado: '#d64545' };
const estadoDe = t => t.estado === 'reservado' ? (t.confirmado ? 'conf' : 'reservado') : t.estado;
const colorDe = t => t.estado === 'cancelado' ? ECOL.cancelado : colorPor() === 'estado' ? ECOL[estadoDe(t)] : colorPor() === 'svc' ? colorSvc(t.servicio) : colorPro(t.profesional);
const chipsColor = () => `<div class="chips colorpor"><span class="mut sm">Colores por</span><button class="chip ${colorPor() === 'estado' ? 'on' : ''}" type="button" data-colpor="estado">Estado</button>${PRS().length > 1 ? `<button class="chip ${colorPor() === 'pro' ? 'on' : ''}" type="button" data-colpor="pro">Profesional</button>` : ''}<button class="chip ${colorPor() === 'svc' ? 'on' : ''}" type="button" data-colpor="svc">Servicio</button></div>${colorPor() === 'estado' ? `<div class="ley-svc"><span><i style="background:${ECOL.reservado}"></i>Sin confirmar</span><span><i style="background:${ECOL.conf}"></i>Confirmado</span><span><i style="background:${ECOL.asistio}"></i>Asistió</span><span><i style="background:${ECOL.ausente}"></i>No vino</span><span><i style="background:${ECOL.cancelado}"></i>Cancelado</span></div>` : colorPor() === 'svc' ? `<div class="ley-svc">${(D.servicios || []).map(x => `<span><i style="background:${colorSvc(x.nombre)}"></i>${esc(x.nombre)}</span>`).join('')}</div>` : ''}`;
document.addEventListener('click', e => { const b = e.target.closest('[data-colpor]'); if (!b) return; try { localStorage.setItem('adm-col2', b.dataset.colpor) } catch (x) {} render() });
const activos = () => DB.turnos.filter(t => t.estado !== 'cancelado');
const delDia = f => DB.turnos.filter(t => t.fecha === f).sort((a, b) => aMin(a.hora) - aMin(b.hora));
const waCliente = (t, txt) => `https://wa.me/${waNum(t.cliente && t.cliente.whatsapp)}?text=${encodeURIComponent(txt)}`;
const msgConf = t => `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te confirmamos tu turno en ${nombre}: ${t.servicio} el ${fLarga(t.fecha).toLowerCase()} a las ${t.hora} h${t.profesional ? ' con ' + t.profesional : ''}. ¡Te esperamos!${D.direccion ? '\n📍 ' + D.direccion : ''}`;
const msgRec = t => `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te recordamos tu turno de mañana en ${nombre}: ${t.servicio} a las ${t.hora} h${t.profesional ? ' con ' + t.profesional : ''}. Si no podés venir, avisanos respondiendo este mensaje. ¡Gracias!`;
const msgMov = t => `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te cambiamos el turno en ${nombre}: ${t.servicio}, ahora es el ${fLarga(t.fecha).toLowerCase()} a las ${t.hora} h${t.profesional ? ' con ' + t.profesional : ''}. Si no te queda bien, avisanos y lo vemos. ¡Gracias!`;

const S = { tab: 'hoy', dia: hoy(), semana: lunes(hoy()), pro: '', filtro: 'proximos', q: '', mes: hoy().slice(0, 7), cq: '', cfg: 'servicios' };
/* mover turnos con el mouse: solo en la compu; al achicar o agrandar la ventana se rearma la semana */
let anchoPC = innerWidth >= 900; addEventListener('resize', () => { const w = innerWidth >= 900; if (w !== anchoPC) { anchoPC = w; if (S.tab === 'semana' && !$('.modal')) render() } });
/* los domingos el local no atiende: la semana abre en la que viene */
if (desdeIso(hoy()).getDay() === 0) S.semana = sumar(lunes(hoy()), 7);
/* si hoy no se atiende (domingo, feriado), el panel abre en el próximo día con turnos */
{ const h = hoy(); if (!delDia(h).some(t => t.estado !== 'cancelado')) { const f = [...new Set(DB.turnos.filter(t => t.estado !== 'cancelado' && t.fecha > h).map(t => t.fecha))].sort()[0]; if (f) { S.dia = f; S.auto = f } } }
function guardar() { AG.Store.guardar(DB) }
function recargar() { DB = AG.Store.cargar(); D = AG.aplicarAjustes(D0, DB.ajustes) }
AG.Store.escuchar(() => { const antes = new Set(DB.turnos.map(t => t.id)); recargar(); const nuevos = DB.turnos.filter(t => !antes.has(t.id) && t.origen === 'web'); if (nuevos.length) avisoNuevo(nuevos); if (!$('.modal')) render() });
/* aviso en vivo cuando entra una reserva desde la página: cartel, sonido y título de la pestaña */
const sonidoOn = () => { try { return localStorage.getItem('adm-sonido') !== '0' } catch (e) { return true } };
function campana() { if (!sonidoOn()) return; try { const C = new (window.AudioContext || window.webkitAudioContext)(); [[880, 0], [1320, .16]].forEach(([fq, t]) => { const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = fq; g.gain.setValueAtTime(.0001, C.currentTime + t); g.gain.exponentialRampToValueAtTime(.25, C.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.0001, C.currentTime + t + .5); o.connect(g).connect(C.destination); o.start(C.currentTime + t); o.stop(C.currentTime + t + .55) }) } catch (e) {} }
let tituloBase = document.title, parpadeo = null;
function avisoNuevo(L) {
  campana();
  let caja = $('#vivo'); if (!caja) { caja = document.createElement('div'); caja.id = 'vivo'; caja.setAttribute('role', 'status'); document.body.appendChild(caja) }
  L.forEach(t => {
    const el = document.createElement('div'); el.className = 'vivo';
    el.innerHTML = `<span class="vd">🔔</span><div><b>Nueva reserva</b><p>${esc(t.cliente.nombre)} · ${fCorta(t.fecha)} ${esc(t.hora)} h<br>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}</p><div class="va"><button class="btn xs" type="button" data-ver>Ver</button><button class="lnk" type="button" data-son>${sonidoOn() ? 'Silenciar' : 'Activar sonido'}</button></div></div><button class="vx" type="button" aria-label="Cerrar">×</button>`;
    el.querySelector('[data-ver]').onclick = () => { S.tab = 'hoy'; S.dia = t.fecha; render(); el.remove() };
    el.querySelector('[data-son]').onclick = e => { try { localStorage.setItem('adm-sonido', sonidoOn() ? '0' : '1') } catch (x) {} e.target.textContent = sonidoOn() ? 'Silenciar' : 'Activar sonido' };
    el.querySelector('.vx').onclick = () => el.remove();
    caja.prepend(el); setTimeout(() => el.classList.add('fuera'), 15000); setTimeout(() => el.remove(), 15600);
  });
  if (document.hidden && !parpadeo) { let n = 0; parpadeo = setInterval(() => { document.title = n++ % 2 ? tituloBase : `(${L.length}) Nueva reserva`; }, 1000) }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && parpadeo) { clearInterval(parpadeo); parpadeo = null; document.title = tituloBase } });
function toast(t, acc) { const e = $('#toast'); e.textContent = t; e.classList.remove('con'); if (acc && acc.href) { const a = document.createElement('a'); a.className = 'twa'; a.href = acc.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = acc.txt; e.appendChild(a); e.classList.add('con') } e.onclick = ev => { if (!ev.target.closest('a')) e.classList.remove('on') }; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), acc ? 5000 : 2600) }
const I = {
  hoy: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', semana: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  turnos: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', clientes: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5.5-4.5-6.5"/>',
  reporte: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>', config: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  mas: '<path d="M12 5v14M5 12h14"/>', ver: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', salir: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  wa: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.7-5.2A8.5 8.5 0 1 1 21 12z"/>', ok: '<path d="M5 12l5 5 9-10"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>'
};
const ic = k => `<svg class="i" viewBox="0 0 24 24">${I[k]}</svg>`;
const logoH = () => N.logoImagen ? `<img src="../${esc(N.logoImagen)}" alt="">${N.logoConTexto ? esc(N.logoTexto || nombre) : ''}` : esc(N.logoTexto || nombre);
const TABS = [['hoy', 'Hoy', 'Clases de hoy'], ['semana', 'Semana', 'Semana'], ['turnos', 'Reservas', 'Reservas'], ['clientes', 'Socios', 'Socios'], ['reporte', 'Reporte', 'Reporte mensual'], ['config', 'Ajustes', 'Configuración']];

/* ---------- estructura ---------- */
function render() {
  const t = TABS.find(x => x[0] === S.tab);
  document.getElementById('app').innerHTML = `<div class="adm">
   <aside class="side"><div class="lg">${logoH()}</div><small>Panel del negocio</small>
    ${TABS.map(([k, , l]) => `<button type="button" data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${ic(k)}${l}</button>`).join('')}
    <span class="sp"></span><a href="../index.html" target="_blank" rel="noopener">${ic('ver')}Ver la página</a></aside>
   <header class="topm"><div class="lg">${logoH()}</div><span class="sp"></span><a class="btn gh xs" href="../index.html" target="_blank" rel="noopener">${ic('ver')}Ver página</a></header>
   <main class="main"><div id="view" class="${S.tab !== render.t ? 'ani' : ''}"></div></main>
   <nav class="tabbar">${TABS.map(([k, c]) => `<button type="button" data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${ic(k)}${c}</button>`).join('')}</nav></div>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); scrollTo(0, 0) });
  ({ hoy: vHoy, semana: vSemana, turnos: vTurnos, clientes: vClientes, reporte: vReporte, config: vConfig })[S.tab]();
  pintarConsultas();
  render.t = S.tab;
}
const cab = (titulo, sub, acts = '') => `<div class="mh"><div><h1>${titulo}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="acts">${acts}</div></div>`;
const btnNuevo = (f) => `<button class="btn" type="button" data-nuevo="${f || ''}">${ic('mas')}Nuevo turno</button>`;
function enlazar(root = document) {
  root.querySelectorAll('[data-nuevo]').forEach(b => b.onclick = e => { e.stopPropagation(); modalTurno(null, b.dataset.nuevo || S.dia) });
  root.querySelectorAll('[data-t]').forEach(el => el.onclick = e => { if (e.target.closest('[data-acc],a')) return; modalTurno(DB.turnos.find(t => t.id === +el.dataset.t)) });
  root.querySelectorAll('[data-conf]').forEach(a => a.addEventListener('click', e => { e.stopPropagation(); const t = DB.turnos.find(x => x.id === +a.dataset.conf); if (t) { t.confirmado = true; guardar(); toast('Confirmado: queda en verde'); setTimeout(render, 500) } }));
  root.querySelectorAll('[data-acc]').forEach(b => b.onclick = e => { e.stopPropagation(); accion(+b.dataset.id, b.dataset.acc) });
}
function accion(id, acc) {
  const t = DB.turnos.find(x => x.id === id); if (!t) return;
  if (acc === 'confirmar' || acc === 'sinconfirmar') { if (acc === 'confirmar') t.confirmado = true; else delete t.confirmado; guardar(); toast(acc === 'confirmar' ? 'Reserva confirmada' : 'Confirmación quitada'); return render() }
  if (acc === 'cancelar') { t.estado = 'cancelado'; guardar(); toast('Reserva cancelada: se liberó el lugar'); return render() }
  if (acc === 'asistio' || acc === 'ausente' || acc === 'reservado') { t.estado = acc; guardar(); toast(acc === 'reservado' ? 'Reserva restaurada' : acc === 'asistio' ? 'Marcado: asistió' : 'Marcado: no vino'); render() }
}
function tarjeta(t, extra = true) {
  const pasado = t.estado !== 'reservado';
  const conf = t.estado === 'reservado' && t.confirmado;
  return `<div class="tc ${t.estado}${conf ? ' conf' : ''}${colorPor() === 'estado' ? ' est' : ''}" style="--c:${colorDe(t)}" data-t="${t.id}"><time>${esc(t.hora)}<small>a ${fin(t)}</small></time>
   <div class="who"><b>${esc(t.cliente && t.cliente.nombre || 'Sin nombre')}</b><p>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''} · ${precio(t.precio)}</p></div>
   <div class="ta">${extra ? (pasado ? `<span class="pill ${t.estado}">${ESTADO[t.estado]}</span><button class="btn gh xs" type="button" data-acc="reservado" data-id="${t.id}">${t.estado !== 'cancelado' ? 'Deshacer' : 'Restaurar'}</button>`
      : `<div class="gr-c">${t.confirmado ? `<span class="pill conf">✓ Confirmado</span><button class="btn gh txt xs" type="button" data-acc="sinconfirmar" data-id="${t.id}">Deshacer</button>` : waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" data-conf="${t.id}" href="${waCliente(t, msgConf(t))}" target="_blank" rel="noopener">${ic('wa')}Confirmar por WhatsApp</a>` : `<button class="btn soft xs" type="button" data-acc="confirmar" data-id="${t.id}">Confirmar turno</button>`}</div><div class="gr-a"><button class="btn ok xs" type="button" data-acc="asistio" data-id="${t.id}">${ic('ok')}Asistió</button><button class="btn bad xs" type="button" data-acc="ausente" data-id="${t.id}">${ic('no')}No vino</button></div>`) : `<span class="pill ${conf ? 'conf' : t.estado}">${conf ? '✓ Confirmado' : ESTADO[t.estado]}</span>`}</div></div>`;
}

/* ---------- turnos que quedaron en un día cerrado o con alguien que ese día no trabaja ---------- */
const msgAviso = t => `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te escribimos de ${nombre}: el ${fLarga(t.fecha).toLowerCase()} no vamos a poder atender y tenemos que mover tu turno de ${t.servicio} de las ${t.hora} h. ¿Qué otro día y horario te queda cómodo? ¡Disculpá las molestias!`;
function afectados() {
  const T = D.turnos || {}, cerr = (T.diasCerrados || []).map(AG.dia), fc = T.fechasCerradas || [], h = hoy();
  return DB.turnos.filter(t => t.estado === 'reservado' && t.fecha >= h).map(t => {
    const d = desdeIso(t.fecha), p = PRS().find(x => x.nombre === t.profesional);
    const motivo = cerr.includes(d.getDay()) || fc.includes(t.fecha) ? 'cierre' : (p && p.dias && ![].concat(p.dias).map(AG.dia).includes(d.getDay()) ? 'pro' : '');
    const BLQ = (T.bloqueos || []).find(b => b.fecha === t.fecha && (!b.profesional || b.profesional === t.profesional) && aMin(b.desde) < aMin(t.hora) + (t.dur || 60) && aMin(t.hora) < aMin(b.hasta));
    const m2 = motivo || (BLQ ? 'bloqueo' : '');
    return m2 ? { ...t, motivo: m2 } : null;
  }).filter(Boolean).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
}
function alertaHtml() {
  const AF = afectados(); if (!AF.length) return '';
  return `<div class="alerta"><div class="ah"><b>⚠ ${AF.length} turno${AF.length === 1 ? '' : 's'} para avisar</b><span>Están agendados en días cerrados (feriados, vacaciones) , en un horario bloqueado o con alguien que ese día no trabaja. Avisales y cancelalos o movelos.</span></div>
   ${AF.slice(0, 15).map(t => `<div class="ai" data-t="${t.id}"><div><b>${esc(t.cliente.nombre)}</b> · ${esc(t.cliente.whatsapp || 'sin teléfono')}<p>${fLarga(t.fecha)}, ${esc(t.hora)} h · ${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}<br><em>${t.motivo === 'cierre' ? 'Ese día el negocio está cerrado' : t.motivo === 'bloqueo' ? 'Ese horario está bloqueado' : esc(t.profesional) + ' no trabaja ese día'}</em></p></div>${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" href="${waCliente(t, msgAviso(t))}" target="_blank" rel="noopener">${ic('wa')}Avisar</a>` : ''}<button class="btn bad xs" type="button" data-acc="cancelar" data-id="${t.id}">Cancelar turno</button></div>`).join('')}
   ${AF.length > 15 ? `<p class="mut sm" style="margin:8px 0 0">y ${AF.length - 15} más: mirá "Todos los turnos".</p>` : ''}</div>`;
}
const avisarTurnos = () => { const n = afectados().length; if (n) { S.tab = 'hoy'; S.dia = hoy(); render(); scrollTo(0, 0); toast(`Ojo: hay ${n} turno${n === 1 ? '' : 's'} agendado${n === 1 ? '' : 's'} en días que ya no atendés. Los ves arriba para avisarles.`) } };

/* ---------- horarios bloqueados del día ---------- */
const bloqueos = () => ((D.turnos || {}).bloqueos || []);
const bloqDia = f => bloqueos().filter(b => b.fecha === f).sort((a, b) => a.desde.localeCompare(b.desde)).map(b => `<button type="button" class="blq" data-blq><span>🔒 ${esc(b.desde)} a ${esc(b.hasta)} h</span><small>Bloqueado${b.profesional ? ' · ' + esc(b.profesional) : ''}${b.motivo ? ' · ' + esc(b.motivo) : ''}</small></button>`).join('');
/* ---------- recordatorios de mañana por WhatsApp ---------- */
const msgRecordar = t => `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te recordamos tu turno en ${nombre} mañana, ${fLarga(t.fecha).toLowerCase()}, a las ${t.hora} h para ${t.servicio}.${D.politica ? ' ' + D.politica : ''} ¡Te esperamos!`;
function modalRecordar() {
  const rec = delDia(sumar(hoy(), 1)).filter(t => t.estado === 'reservado').sort((a, b) => a.hora.localeCompare(b.hora));
  modal(`<h2>Recordar turnos de mañana</h2><p class="mut sm" style="margin:0 0 12px">Tocá "Enviar" en cada una: se abre WhatsApp con el mensaje listo. Las que ya mandaste quedan tildadas.</p>
   <div class="recs">${rec.map(t => `<div class="rec${t.recordado ? ' ok' : ''}"><div><b>${esc(t.hora)} · ${esc(t.cliente.nombre)}</b><p>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}</p></div>${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" href="${waCliente(t, msgRecordar(t))}" target="_blank" rel="noopener" data-rec="${t.id}">${t.recordado ? '✓ Enviado' : ic('wa') + 'Enviar'}</a>` : '<span class="mut sm">Sin teléfono</span>'}</div>`).join('') || '<p class="mut">No hay turnos para mañana.</p>'}</div>
   <div class="mact"><button class="btn gh" type="button" data-cerrar>Listo</button></div>`);
  $$('[data-rec]').forEach(a => a.addEventListener('click', () => { const t = DB.turnos.find(x => String(x.id) === a.dataset.rec); if (t) { t.recordado = true; guardar() } a.closest('.rec').classList.add('ok'); a.textContent = '✓ Enviado' }));
}
/* ---------- bloquear un horario suelto ---------- */
function cfgBloqueos() {
  const L = [...bloqueos()].filter(b => b.fecha >= hoy()).sort((a, b) => (a.fecha + a.desde).localeCompare(b.fecha + b.desde)), pros = PRS(), f0 = S.blqDia && S.blqDia >= hoy() ? S.blqDia : hoy();
  $('#cfg').innerHTML = `<div class="card"><h2>Bloquear un horario</h2><p class="mut sm" style="margin:0 0 12px">Para un almuerzo, un trámite o una salida: ese rato no se puede reservar desde la página. El resto del día sigue abierto. Para cerrar el día entero usá "Horarios".</p>
   <div class="frm"><div class="row2"><div class="fl"><label for="bf">Día</label><input id="bf" type="date" min="${hoy()}" value="${f0}"></div>${pros.length > 1 ? `<div class="fl"><label for="bp">Quién</label><select id="bp"><option value="">Todo el equipo</option>${pros.map(p => `<option>${esc(p.nombre)}</option>`).join('')}</select></div>` : ''}</div>
   <div class="row2"><div class="fl"><label for="bd">Desde</label><input id="bd" type="time" step="300" value="13:00"></div><div class="fl"><label for="bh">Hasta</label><input id="bh" type="time" step="300" value="14:00"></div></div>
   <div class="fl"><label for="bm">Motivo (solo lo ves vos)</label><input id="bm" placeholder="Almuerzo, trámite, médico…"></div></div>
   <p class="err" id="berr" style="color:var(--bad);min-height:1.2em;margin:8px 0 0"></p>
   <div class="mact" style="display:flex;justify-content:flex-end;margin-top:6px"><button class="btn" type="button" id="ba">${ic('mas')}Bloquear</button></div></div>
   <div class="card" style="margin-top:16px"><h2>Horarios bloqueados</h2>${L.length ? `<div class="bls">${L.map((b, i) => `<div class="bl"><div><b>${fLarga(b.fecha)}</b><p>${esc(b.desde)} a ${esc(b.hasta)} h${b.profesional ? ' · ' + esc(b.profesional) : ''}${b.motivo ? ' · ' + esc(b.motivo) : ''}</p></div><button class="x" type="button" data-bdel="${i}" aria-label="Desbloquear">×</button></div>`).join('')}</div>` : '<p class="mut sm">No hay horarios bloqueados.</p>'}</div>`;
  const guardarB = (lista, msg) => { ajustar('turnos', { ...((DB.ajustes || {}).turnos || {}), bloqueos: lista }, msg); avisarAfectados() };
  $('#ba').onclick = () => {
    const fecha = $('#bf').value, desde = $('#bd').value, hasta = $('#bh').value, err = $('#berr');
    if (!fecha || fecha < hoy()) return err.textContent = 'Elegí un día de hoy en adelante.';
    if (!desde || !hasta || aMin(hasta) <= aMin(desde)) return err.textContent = 'La hora "hasta" tiene que ser después de "desde".';
    S.blqDia = null; guardarB(L.concat([{ fecha, desde, hasta, profesional: $('#bp') && $('#bp').value || null, motivo: $('#bm').value.trim() }]), 'Horario bloqueado');
  };
  $$('[data-bdel]').forEach(b => b.onclick = () => guardarB(L.filter((x, i) => i !== +b.dataset.bdel), 'Horario desbloqueado'));
}

/* ---------- resumen del día en una línea ---------- */
function resumenDia(f, act) {
  const pend = act.filter(t => t.estado === 'reservado').sort((a, b) => aMin(a.hora) - aMin(b.hora)), ah = new Date(), min = ah.getHours() * 60 + ah.getMinutes();
  const prox = f === hoy() ? pend.find(t => aMin(t.hora) >= min - 10) : pend[0], falta = prox && f === hoy() ? aMin(prox.hora) - min : null;
  const plata = act.filter(t => t.estado !== 'ausente').reduce((a, t) => a + (+t.precio || 0), 0);
  const cuando = falta == null ? '' : falta <= 0 ? ' · ahora' : ' · en ' + (falta < 60 ? falta + ' min' : Math.floor(falta / 60) + ' h' + (falta % 60 ? ' ' + falta % 60 + ' min' : ''));
  return `<div class="rdia"><span><b>${act.length}</b> turno${act.length === 1 ? '' : 's'}</span><span><b>${precio(plata)}</b> estimado</span><span><b>${pend.length}</b> por atender</span>${prox ? `<button type="button" class="rprox" data-t="${prox.id}"><small>${f === hoy() ? 'Próxima' : 'Primera'}</small><b>${esc(prox.hora)} · ${esc((prox.cliente.nombre || '').split(' ')[0])}</b> ${esc(svcBase(prox.servicio))}${cuando}</button>` : `<span class="mut">${f === hoy() && act.length ? 'Ya no quedan turnos por atender hoy' : ''}</span>`}</div>`;
}

/* ---------- Hoy ---------- */
function vHoy() {
  const f = S.dia, L = delDia(f), act = L.filter(t => t.estado !== 'cancelado'), man = sumar(hoy(), 1);
  const rec = delDia(man).filter(t => t.estado === 'reservado'), ult = [...DB.turnos].filter(t => t.origen === 'web' && t.estado !== 'cancelado').sort((a, b) => String(b.creado).localeCompare(a.creado)).slice(0, 6);
  const fact = act.filter(t => t.estado !== 'ausente').reduce((a, t) => a + (+t.precio || 0), 0), alerta = alertaHtml();
  $('#view').innerHTML = cab(f === hoy() ? 'Agenda de hoy' : 'Agenda del día', fLarga(f) + (S.auto === f ? ' · hoy no se atiende, te mostramos el próximo día con turnos' : ''), btnNuevo(f) + '<button class="btn gh" type="button" id="bBlq">' + ic('mas') + 'Bloquear horario</button>') +
   `<div class="daynav"><button class="ico" type="button" id="dp" aria-label="Día anterior">‹</button><button class="btn gh xs" type="button" id="dh">Hoy</button><button class="ico" type="button" id="dn" aria-label="Día siguiente">›</button><input class="inp" type="date" id="dd" value="${f}" style="width:auto;padding:8px 12px"></div>
   ${resumenDia(f, act)}${chipsColor()}${alerta}<div class="kpis"><div class="kpi"><small>Turnos</small><b>${act.length}</b><span>${L.length - act.length ? (L.length - act.length) + ' cancelados' : 'en el día'}</span></div>
    <div class="kpi"><small>Por atender</small><b>${act.filter(t => t.estado === 'reservado').length}</b><span>reservados</span></div>
    <div class="kpi"><small>Asistieron</small><b>${act.filter(t => t.estado === 'asistio').length}</b><span>${act.filter(t => t.estado === 'ausente').length} no vinieron</span></div>
    <div class="kpi"><small>Facturación</small><b>${precio(fact)}</b><span>estimada del día</span></div></div>
   <div class="cols"><div class="tl">${bloqDia(f)}${L.length ? L.map(t => tarjeta(t)).join('') : `<div class="empty">No hay turnos este día.<br>${btnNuevo(f)}</div>`}</div>
    <div class="tl"><div class="card"><div class="ch"><h2>Mañana · recordatorios</h2>${rec.length ? `<button class="btn wa xs" type="button" id="bRec">${ic('wa')}Recordar a todas (${rec.length})</button>` : ''}</div><div class="mini">${rec.length ? rec.map(t => `<div data-t="${t.id}" style="cursor:pointer"><div><b>${esc(t.hora)} · ${esc(t.cliente.nombre)}</b><p>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}</p></div>${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" href="${waCliente(t, msgRec(t))}" target="_blank" rel="noopener">${ic('wa')}Recordar</a>` : ''}</div>`).join('') : '<p class="mut sm">No hay turnos para mañana.</p>'}</div></div>
     <div class="card"><h2>Últimas reservas</h2><div class="mini">${ult.length ? ult.map(t => `<div data-t="${t.id}" style="cursor:pointer"><div><b>${esc(t.cliente.nombre)}</b><p>${esc(t.servicio)} · ${fCorta(t.fecha)} ${esc(t.hora)}</p></div><span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div>`).join('') : '<p class="mut sm">Todavía no hay reservas desde la página.</p>'}</div></div></div></div>`;
  $('#dp').onclick = () => { S.dia = sumar(S.dia, -1); render() }; $('#dn').onclick = () => { S.dia = sumar(S.dia, 1); render() };
  $('#dh').onclick = () => { S.dia = hoy(); render() };
  $('#bBlq').onclick = () => { S.tab = 'config'; S.cfg = 'bloqueos'; S.blqDia = f; render(); scrollTo(0, 0) };
  if ($('#bRec')) $('#bRec').onclick = modalRecordar;
  $$('[data-blq]').forEach(b => b.onclick = () => { S.tab = 'config'; S.cfg = 'bloqueos'; render(); scrollTo(0, 0) }); $('#dd').onchange = e => { if (e.target.value) { S.dia = e.target.value; render() } };
  enlazar($('#view'));
}

/* ---------- Semana ---------- */
function vSemana() {
  const ini = S.semana, dias = Array.from({ length: 7 }, (_, i) => sumar(ini, i)), T = D.turnos || {};
  const cerr = (T.diasCerrados || []).map(AG.dia), fc = T.fechasCerradas || [];
  const cerrado = f => cerr.includes(desdeIso(f).getDay()) || fc.includes(f);
  const L = activos().filter(t => dias.includes(t.fecha) && (!S.pro || t.profesional === S.pro));
  const LC = DB.turnos.filter(t => t.estado === 'cancelado' && dias.includes(t.fecha) && (!S.pro || t.profesional === S.pro)), LL = [...LC, ...L];
  const horas = [...(T.horas || []), ...Object.values(T.horasPorDia || {}).flat()].map(aMin);
  let h0 = Math.min(...horas, ...L.map(t => aMin(t.hora)), 9 * 60), h1 = Math.max(...horas.map(m => m + 60), ...L.map(t => aMin(t.hora) + t.dur), 19 * 60);
  h0 = Math.floor(h0 / 60) * 60; h1 = Math.ceil(h1 / 60) * 60; const PX = 1.05, alto = (h1 - h0) * PX;
  /* con todo el equipo, cada profesional tiene su carril dentro del día para que los turnos no se pisen */
  const carriles = !S.pro && PRS().length > 1 ? PRS().map(p => p.nombre) : null;
  const carril = t => { if (!carriles) return ''; const i = Math.max(0, carriles.indexOf(t.profesional)), n = carriles.length; return `left:calc(${i / n * 100}% + 2px);right:auto;width:calc(${100 / n}% - 4px)` };
  const lineas = Array.from({ length: (h1 - h0) / 60 + 1 }, (_, i) => h0 + i * 60);
  const dif = Math.round((desdeIso(ini) - desdeIso(lunes(hoy()))) / 6048e5), esAct = dif === 0, H = hoy();
  const nomSem = esAct ? 'Esta semana' : dif === -1 ? 'Semana pasada' : dif === 1 ? 'Semana que viene' : dif < 0 ? `Hace ${-dif} semanas` : `Dentro de ${dif} semanas`;
  const dI = desdeIso(dias[0]), dF = desdeIso(dias[6]), rango = `${dI.getDate()}${dI.getMonth() === dF.getMonth() ? '' : ' de ' + MN[dI.getMonth()]} al ${dF.getDate()} de ${MN[dF.getMonth()]} de ${dF.getFullYear()}`;
  const corto = `${dI.getDate()} ${MN[dI.getMonth()].slice(0, 3)} – ${dF.getDate()} ${MN[dF.getMonth()].slice(0, 3)}`;
  const canc = DB.turnos.filter(t => dias.includes(t.fecha) && t.estado === 'cancelado' && (!S.pro || t.profesional === S.pro)).length;
  const vino = L.filter(t => t.estado === 'asistio'), falt = L.filter(t => t.estado === 'ausente'), resv = L.filter(t => t.estado === 'reservado'), suma = X => X.reduce((q, t) => q + (+t.precio || 0), 0), pc = n => L.length ? Math.round(n / L.length * 100) : 0;
  const kp = `<div class="kpis k5 wkres"><div class="kpi"><small>Turnos</small><b>${L.length}</b><span>${canc} cancelado${canc === 1 ? '' : 's'}</span></div>
    <div class="kpi"><small>Asistieron</small><b>${vino.length}</b><span>${pc(vino.length)}% de los turnos</span></div>
    <div class="kpi"><small>No vinieron</small><b>${falt.length}</b><span>${pc(falt.length)}% de ausentismo</span></div>
    <div class="kpi"><small>Facturado</small><b>${precio(suma(vino))}</b><span>turnos atendidos</span></div>
    <div class="kpi"><small>Por atender</small><b>${precio(suma(resv))}</b><span>${resv.length} reservado${resv.length === 1 ? '' : 's'}</span></div></div>`;
  $('#view').innerHTML = cab(nomSem, `Del ${rango}`, btnNuevo(dias[0]) ) +
   `<div class="daynav"><button class="ico" type="button" id="wp" aria-label="Semana anterior">‹</button><span class="lbl">${corto}</span><button class="ico" type="button" id="wn" aria-label="Semana siguiente">›</button>${esAct ? '<span class="pill">Esta semana</span>' : '<button class="btn gh xs" type="button" id="wh">Volver a esta semana</button>'}</div>
   ${PRS().length ? `<div class="chips"><button class="chip ${!S.pro ? 'on' : ''}" type="button" data-pro="">Todo el equipo</button>${PRS().map(p => `<button class="chip ${S.pro === p.nombre ? 'on' : ''}" type="button" data-pro="${esc(p.nombre)}" style="--c:${colorPro(p.nombre)}"><i></i>${esc(p.nombre)}</button>`).join('')}</div>` : ''}
   ${kp}
   <div class="wkw"><div class="wkg"><div class="hd"></div>${dias.map(f => { const d = desdeIso(f); return `<div class="hd${f === H ? ' hoy' : f < H ? ' pas' : ''}${cerrado(f) ? ' cerr' : ''}">${DN[d.getDay()]}<b>${d.getDate()}</b>${f === H ? '<em class="hoytag">HOY</em>' : ''}</div>` }).join('')}
    <div class="tm" style="height:${alto}px">${lineas.slice(0, -1).map(m => `<span style="top:${(m - h0) * PX}px">${aHora(m)}</span>`).join('')}</div>
    ${dias.map(f => `<div class="hc${f === H ? ' hoy' : f < H ? ' pas' : ''}${cerrado(f) ? ' cerr' : ''}" style="height:${alto}px">${lineas.map(m => `<i class="ln" style="top:${(m - h0) * PX}px"></i>`).join('')}${LL.filter(t => t.fecha === f).map(t => `<div class="ev ${t.estado}${t.estado !== 'cancelado' && innerWidth >= 900 ? ' mov' : ''}" data-t="${t.id}" data-drag="${t.id}" style="--c:${colorDe(t)};top:${(aMin(t.hora) - h0) * PX}px;height:${Math.max(26, t.dur * PX - 3)}px;${carril(t)}"><b>${esc(t.hora)} ${esc((t.cliente.nombre || '').split(' ')[0])}</b>${esc(t.servicio)}${t.estado === 'cancelado' ? ' · Cancelado' : t.confirmado && t.estado === 'reservado' ? ' · ✓ Confirmado' : ''}</div>`).join('')}</div>`).join('')}</div></div>
   <div class="wkl">${dias.map(f => { const X = LL.filter(t => t.fecha === f).sort((a, b) => aMin(a.hora) - aMin(b.hora)); return `<div class="${f === H ? 'dhoy' : f < H ? 'dpas' : ''}"><h3>${fLarga(f)}${f === H ? ' <span class="pill hoyp">Hoy</span>' : ''}${cerrado(f) ? ' <span class="pill cancelado">Cerrado</span>' : ''}</h3><div class="tl">${X.length ? X.map(t => tarjeta(t, false)).join('') : '<p class="mut sm" style="margin:0">Sin turnos</p>'}</div></div>` }).join('')}</div>`;
  $('#wp').onclick = () => { S.semana = sumar(S.semana, -7); S.wsl = null; render() }; $('#wn').onclick = () => { S.semana = sumar(S.semana, 7); S.wsl = null; render() }; if ($('#wh')) $('#wh').onclick = () => { S.semana = lunes(hoy()); S.wsl = null; render() };
  $$('[data-pro]').forEach(b => b.onclick = () => { S.pro = b.dataset.pro; render() });
  $('.daynav').insertAdjacentHTML('afterend', chipsColor());
  $('.wkw').insertAdjacentHTML('afterend', '<p class="mut sm wkhint">Agarrá un turno y arrastralo a otro día u otra hora. Si el lugar está ocupado, bloqueado o el local cerrado, vuelve a su lugar.</p>');
  const wk = $('.wkw');
  if (wk) { const hc = $('.wkg .hc.hoy'); wk.scrollLeft = S.wsl != null ? S.wsl : (hc && wk.scrollWidth > wk.clientWidth ? Math.max(0, hc.offsetLeft - 60) : 0); wk.addEventListener('scroll', () => { S.wsl = wk.scrollLeft }, { passive: true }) }
  arrastrarSemana({ dias, h0, h1, PX });
  enlazar($('#view'));
}

/* ---------- Todos los turnos ---------- */
function vTurnos() {
  const h = hoy(), ahora = new Date(), mins = ahora.getHours() * 60 + ahora.getMinutes(), q = S.q.trim().toLowerCase();
  const fut = t => t.fecha > h || (t.fecha === h && aMin(t.hora) + t.dur >= mins);
  const F = { proximos: t => t.estado !== 'cancelado' && fut(t), hoy: t => t.fecha === h, pasados: t => t.estado !== 'cancelado' && !fut(t), cancelados: t => t.estado === 'cancelado', todos: () => true };
  let L = DB.turnos.filter(F[S.filtro]).filter(t => !q || [t.cliente.nombre, t.cliente.whatsapp, t.servicio, t.profesional].join(' ').toLowerCase().includes(q));
  L.sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora) * (S.filtro === 'proximos' || S.filtro === 'hoy' ? 1 : -1));
  const total = L.length; L = L.slice(0, 200);
  $('#view').innerHTML = cab('Todos los turnos', 'Buscá, editá o cancelá cualquier reserva.', btnNuevo(h)) +
   `<div class="chips">${[['proximos', 'Próximos'], ['hoy', 'Hoy'], ['pasados', 'Pasados'], ['cancelados', 'Cancelados'], ['todos', 'Todos']].map(([k, l]) => `<button class="chip ${S.filtro === k ? 'on' : ''}" type="button" data-f="${k}">${l}</button>`).join('')}</div>
   <div class="bar2"><input class="search" id="q" placeholder="Buscar por nombre, teléfono o servicio" value="${esc(S.q)}"><span class="mut sm" style="margin-bottom:14px">${total} turno${total === 1 ? '' : 's'}${total > 200 ? ' · se muestran 200' : ''}</span></div>
   <div class="rows">${L.length ? L.map(t => `<div class="rw" data-t="${t.id}"><div class="f">${fCorta(t.fecha)} <small>· ${esc(t.hora)}</small></div><div class="c">${esc(t.cliente.nombre)}<small>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}</small></div><div class="c2">${esc(t.cliente.whatsapp || '')}</div><div class="r"><b>${precio(t.precio)}</b><span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div></div>`).join('') : '<div class="empty">No hay turnos con ese filtro.</div>'}</div>`;
  $$('[data-f]').forEach(b => b.onclick = () => { S.filtro = b.dataset.f; render() });
  const qi = $('#q'); let tq; qi.oninput = () => { clearTimeout(tq); tq = setTimeout(() => { S.q = qi.value; const p = qi.selectionStart; vTurnos(); const n = $('#q'); n.focus(); n.setSelectionRange(p, p) }, 120) };
  enlazar($('#view'));
}

/* ---------- Clientes ---------- */
function clientes() {
  const M = new Map();
  DB.turnos.forEach(t => { const k = normTel(t.cliente.whatsapp) || 'n:' + (t.cliente.nombre || '').toLowerCase(); if (!M.has(k)) M.set(k, { k, nombre: t.cliente.nombre, tel: t.cliente.whatsapp, ts: [] }); const c = M.get(k); c.ts.push(t); if (String(t.creado) > String(c.ult || '')) { c.ult = t.creado; c.nombre = t.cliente.nombre || c.nombre } });
  return [...M.values()].map(c => { const ts = c.ts.sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)); return { ...c, ts, faltas: ts.filter(t => t.estado === 'ausente').length, vino: ts.filter(t => t.estado === 'asistio').length, gastado: ts.filter(t => t.estado === 'asistio').reduce((a, t) => a + (+t.precio || 0), 0), ultimo: ts[0], proximo: [...ts].reverse().find(t => t.estado === 'reservado' && t.fecha >= hoy()) } }).sort((a, b) => (b.ultimo.fecha + b.ultimo.hora).localeCompare(a.ultimo.fecha + a.ultimo.hora));
}
function vClientes() {
  const q = S.cq.trim().toLowerCase(), L = clientes().filter(c => !q || (c.nombre + ' ' + c.tel).toLowerCase().includes(q));
  $('#view').innerHTML = cab('Clientes', 'Cada persona con su historial, sus faltas y tus notas.') +
   `<div class="bar2"><input class="search" id="cq" placeholder="Buscar por nombre o teléfono" value="${esc(S.cq)}"><span class="mut sm" style="margin-bottom:14px">${L.length} cliente${L.length === 1 ? '' : 's'}</span></div>
   <div class="rows">${L.length ? L.slice(0, 200).map(c => `<div class="rw" data-c="${esc(c.k)}"><div class="f">${esc(c.nombre)}<br><small>${esc(c.tel || 'sin teléfono')}</small></div><div class="c">${c.ts.length} turno${c.ts.length === 1 ? '' : 's'}<small>${c.vino} vino · ${c.faltas} falt${c.faltas === 1 ? 'a' : 'as'}</small></div><div class="c2">${c.proximo ? 'Próximo: ' + fCorta(c.proximo.fecha) + ' ' + c.proximo.hora : 'Último: ' + fCorta(c.ultimo.fecha)}</div><div class="r"><b>${precio(c.gastado)}</b>${DB.notas && DB.notas[c.k] ? '<span class="pill">Con nota</span>' : ''}</div></div>`).join('') : '<div class="empty">Todavía no hay clientes.</div>'}</div>`;
  const qi = $('#cq'); let tq; qi.oninput = () => { clearTimeout(tq); tq = setTimeout(() => { S.cq = qi.value; const p = qi.selectionStart; vClientes(); const n = $('#cq'); n.focus(); n.setSelectionRange(p, p) }, 120) };
  $$('[data-c]').forEach(el => el.onclick = () => modalCliente(el.dataset.c));
}
function fichaExtra(c, k) {
  const foto = (DB.fotosCli || {})[k], vino = c.ts.filter(t => t.estado === 'asistio').sort((a, b) => a.fecha.localeCompare(b.fecha));
  const ult = vino[vino.length - 1], difs = vino.slice(1).map((t, i) => (desdeIso(t.fecha) - desdeIso(vino[i].fecha)) / 864e5).filter(x => x > 0);
  const cada = difs.length ? Math.round(difs.reduce((a, b) => a + b, 0) / difs.length) : null, hace = ult ? Math.round((desdeIso(hoy()) - desdeIso(ult.fecha)) / 864e5) : null;
  const fav = Object.entries(vino.reduce((o, t) => { const n = svcBase(t.servicio); o[n] = (o[n] || 0) + 1; return o }, {})).sort((a, b) => b[1] - a[1])[0];
  const prox = c.ts.filter(t => t.estado === 'reservado' && t.fecha >= hoy()).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))[0];
  return `<div class="ficha"><div class="fprev ffoto-c">${foto ? `<img src="${foto}" alt="Último diseño">` : '<i>Sin foto</i>'}</div>
    <div><b>Último diseño</b><p class="mut sm" style="margin:2px 0 8px">Sacale una foto al terminar: la próxima vez sabés qué le hiciste.</p><label class="btn gh xs" style="cursor:pointer">${ic('mas')}${foto ? 'Cambiar foto' : 'Subir foto'}<input type="file" accept="image/*" id="cfu" hidden></label>${foto ? ' <button class="btn gh xs" type="button" id="cfx">Quitar</button>' : ''}</div></div>
   <div class="fdat"><div><small>Último turno</small><b>${ult ? (hace === 0 ? 'Hoy' : 'Hace ' + hace + ' días') : '—'}</b></div><div><small>Viene cada</small><b>${cada ? '~' + cada + ' días' : '—'}</b></div><div><small>Lo que más se hace</small><b>${fav ? esc(fav[0]) : '—'}</b></div><div><small>Próximo turno</small><b>${prox ? fCorta(prox.fecha) + ' ' + esc(prox.hora) : '—'}</b></div></div>`;
}
function modalCliente(k) {
  const c = clientes().find(x => x.k === k); if (!c) return;
  modal(`<h2>${esc(c.nombre)}</h2><p class="mut sm">${esc(c.tel || 'Sin teléfono')} · ${c.ts.length} turnos · ${c.vino} vino · ${c.faltas} faltas · ${precio(c.gastado)} gastado</p>
   ${fichaExtra(c, k)}
   <div class="fl" style="margin-top:14px"><label for="cn">Nota (solo la ves vos)</label><textarea id="cn" rows="2" placeholder="Ej: prefiere tonos nude, alérgica a…">${esc((DB.notas || {})[k] || '')}</textarea></div>
   <h3 style="font-size:1.2rem;margin:16px 0 6px">Historial</h3><div class="mini">${c.ts.map(t => `<div><div><b>${fCorta(t.fecha)} · ${esc(t.hora)}</b><p>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''} · ${precio(t.precio)}</p></div><span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div>`).join('')}</div>
   <div class="mact">${waNum(c.tel) ? `<a class="btn wa" href="https://wa.me/${waNum(c.tel)}" target="_blank" rel="noopener">${ic('wa')}Escribirle</a>` : ''}<button class="btn gh" type="button" data-cerrar>Cerrar</button><button class="btn" type="button" id="cng">Guardar nota</button></div>`);
  if ($('#cfu')) $('#cfu').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const img = await leerFoto(f, 700); DB.fotosCli = DB.fotosCli || {}; DB.fotosCli[k] = img; if (AG.Store.guardar(DB) === false) { delete DB.fotosCli[k]; return toast('No entra más en la memoria: probá con otra foto') } toast('Foto guardada'); modalCliente(k) } catch (x) { toast('No se pudo leer la foto') } };
  if ($('#cfx')) $('#cfx').onclick = () => { delete (DB.fotosCli || {})[k]; guardar(); modalCliente(k) };
  $('#cng').onclick = () => { DB.notas = DB.notas || {}; const v = $('#cn').value.trim(); if (v) DB.notas[k] = v; else delete DB.notas[k]; guardar(); cerrar(); toast('Nota guardada'); render() };
}

/* ---------- Reporte mensual ---------- */
/* todo se calcula con los turnos, servicios, profesionales y horarios que cargue el dueño: no hay nada fijo del demo */
function vReporte() {
  const [a, m] = S.mes.split('-').map(Number), T = D.turnos || {}, H = hoy(); S.rsem = S.rsem || 4;
  const mesNom = (y, mm) => MN[mm - 1][0].toUpperCase() + MN[mm - 1].slice(1) + ' ' + y;
  const mesPrev = iso(new Date(a, m - 2, 1)).slice(0, 7), [ap, mp] = mesPrev.split('-').map(Number);
  const sum = X => X.reduce((s, t) => s + (+t.precio || 0), 0), pc = (x, y) => y ? Math.round(x / y * 100) : 0;
  const kDe = t => normTel(t.cliente.whatsapp) || 'n:' + (t.cliente.nombre || '').toLowerCase();
  const stats = ym => { const L = DB.turnos.filter(t => t.fecha.startsWith(ym)), act = L.filter(t => t.estado !== 'cancelado'), vino = act.filter(t => t.estado === 'asistio'), falta = act.filter(t => t.estado === 'ausente'), fut = act.filter(t => t.estado === 'reservado'), fact = sum(vino);
    const antes = new Set(DB.turnos.filter(t => t.estado !== 'cancelado' && t.fecha < ym + '-01').map(kDe)), en = new Set(act.map(kDe)), nu = [...en].filter(k => !antes.has(k)).length;
    return { L, act, vino, falta, fut, canc: L.filter(t => t.estado === 'cancelado'), fact, tick: vino.length ? Math.round(fact / vino.length) : 0, nuevas: nu, vuelven: en.size - nu, personas: en.size } };
  const A = stats(S.mes), P = stats(mesPrev);
  const dl = (x, y, inv) => { if (!y) return x ? '<span class="dl eq">sin datos del mes anterior</span>' : ''; const p = Math.round((x - y) / y * 100); if (!p) return '<span class="dl eq">igual que el mes anterior</span>'; return `<span class="dl ${(inv ? p < 0 : p > 0) ? 'up' : 'dn'}">${p > 0 ? '▲' : '▼'} ${Math.abs(p)}% vs mes anterior</span>` };
  const barras = (G, tx) => `<div class="bars">${G.length ? G.map(o => `<div class="b ${o.c || ''}"><b>${esc(o.k)}</b><span>${tx(o)}</span><i><em style="width:${o.w}%"></em></i></div>`).join('') : '<p class="mut sm">Sin datos este mes.</p>'}</div>`;
  /* servicios y profesionales */
  const base = A.vino.length ? 'facturado' : 'estimado', valor = X => base === 'facturado' ? sum(X.filter(t => t.estado === 'asistio')) : sum(X);
  const grupo = key => { const g = {}; A.act.forEach(t => { const k = key(t) || 'Sin asignar'; (g[k] = g[k] || []).push(t) }); const E = Object.entries(g).map(([k, X]) => ({ k, n: X.length, v: valor(X), at: X.filter(t => t.estado === 'asistio').length })).sort((x, y) => y.v - x.v || y.n - x.n); const mx = Math.max(1, ...E.map(o => o.v || o.n)); return E.map(o => ({ ...o, w: Math.max(3, (o.v || o.n) / mx * 100) })) };
  const svcs = grupo(t => t.servicio), pros = PRS().length ? grupo(t => t.profesional) : [];
  /* faltas */
  const ausen = key => { const g = {}; [...A.vino, ...A.falta].forEach(t => { const k = key(t) || 'Sin asignar'; g[k] = g[k] || { v: 0, f: 0 }; t.estado === 'ausente' ? g[k].f++ : g[k].v++ }); return Object.entries(g).map(([k, o]) => ({ k, f: o.f, n: o.v + o.f, p: pc(o.f, o.v + o.f), c: 'mal' })).map(o => ({ ...o, w: Math.max(o.f ? 4 : 0, o.p) })).sort((x, y) => y.p - x.p || y.n - x.n).slice(0, 6) };
  const hayPasados = A.vino.length + A.falta.length > 0;
  /* cancelaciones por día de la semana */
  const ord = [1, 2, 3, 4, 5, 6, 0], cDia = ord.map(w => ({ k: DL[w], n: A.canc.filter(t => desdeIso(t.fecha).getDay() === w).length })).filter(o => o.n), cMx = Math.max(1, ...cDia.map(o => o.n));
  const perdido = sum(A.canc) + sum(A.falta);
  /* huecos: se compara lo reservado con los horarios que ofrece la página (días cerrados y equipo incluidos) */
  const dim = new Date(a, m, 0).getDate(), cer = (T.diasCerrados || []).map(AG.dia), fcs = T.fechasCerradas || [], eq = Math.max(1, PRS().length);
  const oD = Array(7).fill(0), kD = Array(7).fill(0), oH = {}, kH = {};
  for (let d = 1; d <= dim; d++) { const f = S.mes + '-' + String(d).padStart(2, '0'), w = desdeIso(f).getDay(); if (cer.includes(w) || fcs.includes(f)) continue; horasDia(f).forEach(h => { const b = Math.floor(aMin(h) / 60); oD[w] += eq; oH[b] = (oH[b] || 0) + eq }) }
  A.act.forEach(t => { const w = desdeIso(t.fecha).getDay(), b = Math.floor(aMin(t.hora) / 60); if (oD[w]) kD[w]++; if (oH[b]) kH[b] = (kH[b] || 0) + 1 });
  const op = (k, o) => Math.min(100, pc(k, o));
  const dias = ord.filter(w => oD[w]).map(w => ({ k: DL[w], p: op(kD[w], oD[w]), n: kD[w] })), hrs = Object.keys(oH).map(Number).sort((x, y) => x - y).map(b => ({ k: aHora(b * 60) + ' a ' + aHora(b * 60 + 60), p: op(kH[b] || 0, oH[b]), n: kH[b] || 0 }));
  const libres = L => [...L].sort((x, y) => x.p - y.p).filter(o => o.p < 70).slice(0, 2).map(o => o.k), llenos = L => { const o = [...L].sort((x, y) => y.p - x.p)[0]; return o && o.p >= 70 ? o.k : '' };
  const hueco = (L, quien) => { if (!L.length) return '<p class="mut sm">No hay horarios cargados para este mes.</p>'; const li = libres(L), ll = llenos(L); const mark = new Set(li);
    return `<p class="res">${li.length ? `Más huecos: <b>${li.map(esc).join('</b> y <b>')}</b>.` : 'No hay huecos grandes: todo está bastante ocupado.'}${ll ? ` Lo más lleno: <b>${esc(ll)}</b>.` : ''}</p>` + barras(L.map(o => ({ ...o, w: Math.max(o.p ? 3 : 0, o.p), c: mark.has(o.k) ? 'hueco' : '' })), o => `${o.p}% ocupado · ${o.n} turno${o.n === 1 ? '' : 's'}`) };
  /* clientas que dejaron de venir */
  const corte = sumar(H, -7 * S.rsem);
  const idas = clientes().filter(c => c.vino && !c.proximo).map(c => ({ c, u: c.ts.find(t => t.estado === 'asistio') })).filter(o => o.u && o.u.fecha <= corte).sort((x, y) => y.u.fecha.localeCompare(x.u.fecha));
  const semHace = f => Math.max(1, Math.round((desdeIso(H) - desdeIso(f)) / 6048e5));
  const msgVuelta = c => `Hola ${(c.nombre || '').split(' ')[0]}! Hace un tiempo que no te vemos por ${nombre} y nos acordamos de vos. ¿Querés que te reservemos un turno? Cuando quieras coordinamos.`;
  /* resumen para mandar */
  const top = svcs[0], resumen = `Resumen de ${mesNom(a, m)} · ${nombre}\n• ${base === 'facturado' ? 'Facturado' : 'Estimado'}: ${precio(base === 'facturado' ? A.fact : sum(A.act))}\n• Turnos: ${A.act.length} (${A.vino.length} atendidos, ${A.falta.length} no vinieron, ${A.canc.length} cancelados)\n• Ticket promedio: ${precio(A.tick)}\n• Clientes nuevos: ${A.nuevas} · que vuelven: ${A.vuelven}${top ? `\n• Servicio que más ${base === 'facturado' ? 'facturó' : 'suma'}: ${top.k}` : ''}`;
  const csv = () => { const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"', fl = [['Reporte', mesNom(a, m), nombre], ['Facturado', A.fact], ['Turnos atendidos', A.vino.length], ['Turnos (sin cancelados)', A.act.length], ['No vinieron', A.falta.length], ['Cancelados', A.canc.length], ['Ticket promedio', A.tick], ['Clientes nuevos', A.nuevas], ['Clientes que vuelven', A.vuelven], [], ['Fecha', 'Hora', 'Cliente', 'WhatsApp', 'Servicio', 'Profesional', 'Precio', 'Estado'], ...[...A.L].sort((x, y) => (x.fecha + x.hora).localeCompare(y.fecha + y.hora)).map(t => [t.fecha, t.hora, t.cliente.nombre, t.cliente.whatsapp, t.servicio, t.profesional || '', +t.precio || 0, ESTADO[t.estado]])]; return '﻿' + fl.map(r => r.map(q).join(';')).join('\r\n') };
  const nuevasPct = pc(A.nuevas, A.personas);
  $('#view').innerHTML = cab('Reporte mensual', mesNom(a, m)) +
   `<div class="daynav"><button class="ico" type="button" id="mp" aria-label="Mes anterior">‹</button><span class="lbl">${mesNom(a, m)}</span><button class="ico" type="button" id="mn" aria-label="Mes siguiente">›</button>${S.mes === H.slice(0, 7) ? '<span class="pill">Este mes</span>' : '<button class="btn gh xs" type="button" id="mh">Volver a este mes</button>'}</div>
   <div class="kpis k5"><div class="kpi"><small>${base === 'facturado' ? 'Facturado' : 'Estimado'}</small><b>${precio(base === 'facturado' ? A.fact : sum(A.act))}</b><span>${dl(A.fact, P.fact) || (base === 'facturado' ? 'turnos atendidos' : 'turnos reservados')}</span></div>
    <div class="kpi"><small>Turnos</small><b>${A.act.length}</b><span>${A.vino.length} atendidos · ${A.canc.length} cancelado${A.canc.length === 1 ? '' : 's'}</span></div>
    <div class="kpi"><small>Ticket promedio</small><b>${precio(A.tick)}</b><span>por turno atendido</span></div>
    <div class="kpi"><small>No vinieron</small><b>${A.falta.length}</b><span>${pc(A.falta.length, A.act.length)}% de ausentismo</span></div>
    <div class="kpi"><small>Por atender</small><b>${precio(sum(A.fut))}</b><span>${A.fut.length} reservado${A.fut.length === 1 ? '' : 's'}</span></div></div>
   <div class="grid2">
    <div class="card"><h2>Comparado con ${mesNom(ap, mp)}</h2>${P.act.length ? `<div class="cmp"><div class="r h"><span></span><span>Este mes</span><span>Antes</span><span></span></div>
      <div class="r"><span>Facturado</span><b>${precio(A.fact)}</b><span>${precio(P.fact)}</span>${dl(A.fact, P.fact).replace(' vs mes anterior', '')}</div>
      <div class="r"><span>Turnos atendidos</span><b>${A.vino.length}</b><span>${P.vino.length}</span>${dl(A.vino.length, P.vino.length).replace(' vs mes anterior', '')}</div>
      <div class="r"><span>Ticket promedio</span><b>${precio(A.tick)}</b><span>${precio(P.tick)}</span>${dl(A.tick, P.tick).replace(' vs mes anterior', '')}</div>
      <div class="r"><span>Clientes nuevos</span><b>${A.nuevas}</b><span>${P.nuevas}</span>${dl(A.nuevas, P.nuevas).replace(' vs mes anterior', '')}</div>
      <div class="r"><span>Cancelados</span><b>${A.canc.length}</b><span>${P.canc.length}</span>${dl(A.canc.length, P.canc.length, true).replace(' vs mes anterior', '')}</div></div>` : `<p class="mut sm">No hay turnos en ${mesNom(ap, mp)} para comparar.</p>`}</div>
    <div class="card"><h2>Servicios que más ${base === 'facturado' ? 'facturan' : 'suman'}</h2>${barras(svcs, o => `${o.n} turno${o.n === 1 ? '' : 's'} · ${precio(o.v)}`)}${base === 'estimado' && svcs.length ? '<p class="mut sm" style="margin-top:10px">Todavía no hay turnos atendidos: son montos estimados de los reservados.</p>' : ''}</div>
    ${PRS().length ? `<div class="card"><h2>Por profesional</h2>${barras(pros, o => `${o.n} turno${o.n === 1 ? '' : 's'} · ${o.at} atendido${o.at === 1 ? '' : 's'} · ${precio(o.v)}`)}</div>` : ''}
    <div class="card"><h2>Clientes nuevos y que vuelven</h2>${A.personas ? `<p class="res"><b>${A.personas}</b> persona${A.personas === 1 ? '' : 's'} distinta${A.personas === 1 ? '' : 's'} vinieron o tienen turno este mes.</p><div class="split"><i class="n" style="width:${nuevasPct}%"></i><i class="v" style="width:${100 - nuevasPct}%"></i></div><p class="sm"><b>${A.nuevas}</b> nueva${A.nuevas === 1 ? '' : 's'} (${nuevasPct}%) · <b>${A.vuelven}</b> que ya habían venido (${100 - nuevasPct}%)</p>` : '<p class="mut sm">Sin turnos este mes.</p>'}</div>
    <div class="card"><h2>Quiénes no vinieron</h2>${hayPasados ? `<h3 class="rsub">Por servicio</h3>${barras(ausen(t => t.servicio), o => `${o.f} de ${o.n} · ${o.p}%`)}${PRS().length ? `<h3 class="rsub">Por profesional</h3>${barras(ausen(t => t.profesional), o => `${o.f} de ${o.n} · ${o.p}%`)}` : ''}` : '<p class="mut sm">Todavía no hay turnos ya pasados este mes.</p>'}</div>
    <div class="card"><h2>Cancelaciones y plata perdida</h2><p class="res"><b>${A.canc.length}</b> cancelado${A.canc.length === 1 ? '' : 's'} (${pc(A.canc.length, A.L.length)}% de lo reservado). Entre cancelaciones y faltas se perdieron <b>${precio(perdido)}</b>.</p>${cDia.length ? `<h3 class="rsub">Días con más cancelaciones</h3>${barras(cDia.map(o => ({ ...o, w: o.n / cMx * 100, c: 'mal' })), o => `${o.n}`)}` : '<p class="mut sm">No hubo cancelaciones este mes.</p>'}</div>
    <div class="card wide"><h2>Días y horarios con huecos</h2><div class="grid2"><div><h3 class="rsub">Por día</h3>${hueco(dias)}</div><div><h3 class="rsub">Por horario</h3>${hueco(hrs)}</div></div><p class="mut sm" style="margin-top:12px">Ocupación = turnos tomados sobre los horarios que ofrece tu página (sin contar días cerrados). Ahí conviene sumar promos o mover turnos.</p></div>
    <div class="card wide"><h2>Clientas que dejaron de venir</h2><div class="chips">${[4, 6, 8, 12].map(n => `<button class="chip ${S.rsem === n ? 'on' : ''}" type="button" data-rsem="${n}">${n} semanas o más</button>`).join('')}</div>
     ${idas.length ? `<div class="lost-l">${idas.slice(0, 12).map(({ c, u }) => `<div class="lost" data-c="${esc(c.k)}"><div><b>${esc(c.nombre)}</b><small>Vino por última vez el ${fCorta(u.fecha)} (hace ${semHace(u.fecha)} semanas) · gastó ${precio(c.gastado)}</small></div>${waNum(c.tel) ? `<a class="btn wa xs" href="https://wa.me/${waNum(c.tel)}?text=${encodeURIComponent(msgVuelta(c))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ic('wa')}Escribirle</a>` : '<span class="mut sm">sin WhatsApp</span>'}</div>`).join('')}</div>${idas.length > 12 ? `<p class="mut sm">Y ${idas.length - 12} más en Clientes.</p>` : ''}` : `<p class="mut sm">Nadie lleva ${S.rsem} semanas o más sin venir: todos los clientes que atendiste volvieron o tienen turno.</p>`}</div>
    <div class="card wide"><h2>Pasar el resumen</h2><p class="mut sm" style="margin-bottom:12px">Mandalo por WhatsApp o bajalo en una planilla para Excel con todos los turnos del mes.</p><div class="acts"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(resumen)}" target="_blank" rel="noopener">${ic('wa')}Mandar por WhatsApp</a><button class="btn gh" type="button" id="rxl">Bajar para Excel</button></div></div>
   </div>`;
  const mover = n => { const d = new Date(a, m - 1 + n, 1); S.mes = iso(d).slice(0, 7); render() };
  $('#mp').onclick = () => mover(-1); $('#mn').onclick = () => mover(1); if ($('#mh')) $('#mh').onclick = () => { S.mes = H.slice(0, 7); render() };
  $$('[data-rsem]').forEach(b => b.onclick = () => { S.rsem = +b.dataset.rsem; render() });
  $('#rxl').onclick = () => { const bl = new Blob([csv()], { type: 'text/csv;charset=utf-8' }), u = URL.createObjectURL(bl), l = document.createElement('a'); l.href = u; l.download = `reporte-${S.mes}.csv`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500); toast('Listo: se abre con Excel') };
  enlazar($('#view'));
}

/* ---------- un día, en columnas por profesional: se arrastran los turnos para moverlos ---------- */
document.addEventListener('click', e => { if (Date.now() - (S.drg || 0) < 400) { e.stopPropagation(); e.preventDefault() } }, true);
/* arrastrar turnos en la semana: mantené apretado (medio segundo en el celu) y soltá en otro día u hora */
function arrastrarSemana({ dias, h0, h1, PX }) {
  if (S.dprOff) S.dprOff();
  const cols = $$('.wkg .hc'), SN = 15; let dr = null;
  if (!cols.length) return;
  $$('.wkg .ev.mov').forEach(ev => {
    ev.addEventListener('contextmenu', e => e.preventDefault());
    ev.addEventListener('touchmove', e => { if (dr && dr.activo) e.preventDefault() }, { passive: false });
    ev.addEventListener('pointerdown', e => {
      if (e.button) return; const t = DB.turnos.find(x => String(x.id) === ev.dataset.drag); if (!t || t.estado === 'cancelado') return;
      const tactil = e.pointerType !== 'mouse';
      dr = { ev, t, x0: e.clientX, y0: e.clientY, top0: parseFloat(ev.style.top), movio: false, activo: !tactil, id: e.pointerId };
      if (tactil) dr.timer = setTimeout(() => { if (!dr || dr.ev !== ev) return; dr.activo = true; ev.classList.add('arr'); try { ev.setPointerCapture(dr.id) } catch (x) {} if (navigator.vibrate) navigator.vibrate(18) }, 380);
      else ev.setPointerCapture(e.pointerId);
    });
  });
  const pos = top => h0 + Math.round(top / PX / SN) * SN;
  const colEn = (x, y) => document.elementsFromPoint(x, y).find(n => n.classList && n.classList.contains('hc'));
  const alMover = e => {
    if (!dr || !document.body.contains(dr.ev)) return;
    if (!dr.activo) { if (Math.hypot(e.clientX - dr.x0, e.clientY - dr.y0) > 8) { clearTimeout(dr.timer); dr = null } return }
    const dy = e.clientY - dr.y0;
    if (!dr.movio && Math.hypot(e.clientX - dr.x0, dy) < 5) return;
    dr.movio = true; dr.ev.classList.add('arr');
    const m = Math.max(h0, Math.min(h1 - (dr.t.dur || 60), pos(dr.top0 + dy)));
    dr.ev.style.top = (m - h0) * PX + 'px'; dr.ev.querySelector('b').textContent = aHora(m) + ' ' + (dr.t.cliente.nombre || '').split(' ')[0];
    dr.px = e.clientX; dr.py = e.clientY; const c = colEn(e.clientX, e.clientY); if (c && c !== dr.ev.parentElement) c.appendChild(dr.ev);
    const wk = $('.wkw'); if (wk) { const r = wk.getBoundingClientRect(); dr.vx = e.clientX < r.left + 56 ? -14 : e.clientX > r.right - 56 ? 14 : 0;
      if (dr.vx && !dr.raf) { const paso = () => { if (!dr || !dr.vx) { if (dr) dr.raf = 0; return } wk.scrollLeft += dr.vx; const k = colEn(dr.px, dr.py); if (k && k !== dr.ev.parentElement) k.appendChild(dr.ev); dr.raf = requestAnimationFrame(paso) }; dr.raf = requestAnimationFrame(paso) } }
  };
  const alSoltar = () => {
    if (!dr) return; clearTimeout(dr.timer); const { ev, t, movio } = dr; dr = null;
    if (!movio || !document.body.contains(ev)) { ev.classList.remove('arr'); return }
    S.drg = Date.now(); ev.classList.remove('arr');
    const f = dias[cols.indexOf(ev.parentElement)], hora = aHora(pos(parseFloat(ev.style.top)));
    if (!f || (f === t.fecha && hora === t.hora)) return render();
    const T = D.turnos || {}, dow = desdeIso(f).getDay(), p = t.profesional ? PRS().find(x => x.nombre === t.profesional) : null;
    if ((T.diasCerrados || []).map(AG.dia).includes(dow) || (T.fechasCerradas || []).includes(f)) { toast('Ese día el local está cerrado'); return render() }
    if (p && p.dias && ![].concat(p.dias).map(AG.dia).includes(dow)) { toast(`${p.nombre} no trabaja ese día`); return render() }
    if (AG.choca(DB, f, hora, t.dur || 60, t.profesional, t.id, Math.max(1, PRS().length))) { toast('Ese horario está ocupado o bloqueado'); return render() }
    const antes = fCorta(t.fecha) + ' ' + t.hora;
    t.fecha = f; t.hora = hora; delete t.recordado; if ((t.estado === 'asistio' || t.estado === 'ausente') && f > hoy()) t.estado = 'reservado'; guardar();
    const wa = t.cliente && t.cliente.whatsapp ? { txt: 'Avisarle por WhatsApp', href: waCliente(t, msgMov(t)) } : null; toast(`Turno de ${(t.cliente.nombre || '').split(' ')[0]} movido al ${fCorta(f)} a las ${hora} (antes ${antes}).${wa ? '' : ' Avisale por WhatsApp.'}`, wa); render();
  };
  const alCancel = () => { if (!dr) return; clearTimeout(dr.timer); const { ev, movio } = dr; dr = null; ev.classList.remove('arr'); if (movio && document.body.contains(ev)) render() };
  addEventListener('pointermove', alMover); addEventListener('pointerup', alSoltar); addEventListener('pointercancel', alCancel);
  S.dprOff = () => { removeEventListener('pointermove', alMover); removeEventListener('pointerup', alSoltar); removeEventListener('pointercancel', alCancel); S.dprOff = null };
}

/* ---------- Consultas nuevas (presupuestos y pedidos de flash que llegan desde la página, con sus fotos) ---------- */
function pintarConsultas() {
  if (S.tab !== 'hoy') return;
  const L = (DB.consultas || []).filter(c => !c.listo); if (!L.length) return;
  const h = `<div class="card cons" style="margin-bottom:16px"><div class="ch"><h2>Consultas nuevas <span class="mut sm">(${L.length})</span></h2></div>
    ${L.map(c => `<div class="cons-i" data-ci="${c.id}"><div class="cons-t"><b>${esc(c.nombre || 'Sin nombre')}</b><small class="mut">${esc(c.tipo || 'Consulta')} · ${new Date(c.creado).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small>
      ${(c.detalle || []).map(d => `<p class="sm" style="margin:2px 0">${esc(d)}</p>`).join('')}
      ${(c.refs || []).length ? `<div class="refs-adm">${c.refs.map(u => `<img src="${esc(u)}" alt="Referencia" tabindex="0">`).join('')}</div>` : ''}</div>
      <div class="cons-a">${waNum(c.whatsapp) ? `<a class="btn wa xs" href="https://wa.me/${waNum(c.whatsapp)}" target="_blank" rel="noopener">${ic('wa')}Responder</a>` : ''}<button class="btn gh xs" type="button" data-cl="${c.id}">${ic('ok')}Listo</button></div></div>`).join('')}</div>`;
  const mh = document.querySelector('#view .mh'); if (mh) mh.insertAdjacentHTML('afterend', h); else document.querySelector('#view').insertAdjacentHTML('afterbegin', h);
  document.querySelectorAll('[data-cl]').forEach(b => b.onclick = () => { recargar(); const c = (DB.consultas || []).find(x => String(x.id) === b.dataset.cl); if (c) c.listo = true; guardar(); toast('Consulta archivada'); render() });
}
document.addEventListener('click', e => { const im = e.target.closest('.refs-adm img'); if (im) im.classList.toggle('grande') });
/* ---------- Textos, fotos y secciones: todo lo de datos.js que no está en las otras pestañas ---------- */
function cfgContenido() {
  const solo = window.CONTENIDO_SOLO || ['portada'], skip = Object.keys(D).filter(k => !solo.includes(k));
  EditorContenido.crear({ cont: $('#cfg'), D, D0, skip, orden: solo,
    claves: { 'servicios.*.porTamano': () => (D.tamanos || []).map(t => t[0]), 'productos.*.porTalle': () => (D.talles || []).map(t => t[0]), 'servicios.*.porVehiculo': () => ((DB.ajustes.contenido || {}).vehiculos || D.vehiculos || []).map(v => v[0]) },
    opciones: { 'productos.*.dibujo': () => (window.DIBUJOS || []).map(k => [k, k]), 'productos.*.categoria': () => (D.categorias || []).map(k => [k, k]), 'vehiculos.*.1': () => (window.ICONOS_ZONA || []).map(k => [k, k]) },
    guardar: c => { if (c.servicios) delete DB.ajustes.servicios; ajustar('contenido', c, 'Página actualizada') },
    restaurar: () => ajustar('contenido', {}, 'Volvió a lo original') });
}
/* ---------- Configuración ---------- */
function vConfig() {
  const sub = [['servicios', 'Servicios y precios'], ['equipo', 'Equipo'], ['horarios', 'Horarios'], ['bloqueos', 'Bloquear horarios'], ['negocio', 'Negocio'], ['contenido', 'Textos, fotos y secciones']];
  if (!sub.some(x => x[0] === S.cfg)) S.cfg = 'servicios';
  $('#view').innerHTML = cab('Configuración', 'Los cambios se ven en la página al instante.') +
   `<div class="sub chips">${sub.map(([k, l]) => `<button class="chip ${S.cfg === k ? 'on' : ''}" type="button" data-cfg="${k}">${l}</button>`).join('')}</div><div id="cfg"></div>`;
  $$('[data-cfg]').forEach(b => b.onclick = () => { S.cfg = b.dataset.cfg; render() });
  ({ servicios: cfgServicios, equipo: cfgEquipo, horarios: cfgHorarios, bloqueos: cfgBloqueos, negocio: cfgNegocio, contenido: cfgContenido })[S.cfg]();
}
const ajustar = (k, v, msg) => { DB.ajustes = DB.ajustes || {}; DB.ajustes[k] = v; if (AG.Store.guardar(DB) === false) { toast('No entra más en la memoria del navegador: probá con fotos más livianas'); recargar(); return } D = AG.aplicarAjustes(D0, DB.ajustes); toast(msg || 'Cambios guardados'); render() };
/* achica una foto elegida del celu o la compu para que entre en la memoria */
function leerFoto(file, max = 1400) {
  return new Promise((ok, no) => {
    if (!file || !/^image\//.test(file.type)) return no(new Error('No es una imagen'));
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .82)) }; im.onerror = no; im.src = fr.result };
    fr.onerror = no; fr.readAsDataURL(file);
  });
}
const src = u => !u ? '' : /^(data:|https?:)/.test(u) ? u : '../' + u;
const campoFoto = (id, url, txt = 'Cambiar foto') => `<div class="ffoto"><span class="fprev" id="${id}p">${url ? `<img src="${esc(src(url))}" alt="" onerror="this.style.opacity=0">` : '<i>Sin foto</i>'}</span><label class="btn gh xs">${txt}<input type="file" accept="image/*" id="${id}" hidden></label>${url ? `<button class="btn gh xs" type="button" data-quitar="${id}">Quitar</button>` : ''}</div>`;

function cfgServicios() {
  const L = SV().map(s => ({ ...s, min: durMin(s.duracion) })), EX = (D.adicionales || []).map(x => ({ ...x }));
  const grupos = () => [...new Set([...L.map(s => s.categoria).filter(Boolean), ...((DB.ajustes || {}).grupos || [])])];
  const fila = (s, i) => `<button class="srv" type="button" data-ed="${i}">${s.foto ? `<img src="${esc(src(s.foto))}" alt="" onerror="this.replaceWith(document.createElement('i'))">` : '<i></i>'}<span><b>${esc(s.nombre)}</b><small>${esc([durTexto(s.min), s.detalle].filter(Boolean).join(' · '))}</small></span><em>${precio(typeof s.precio === 'number' ? s.precio : null) === '—' ? esc(s.precio || '—') : precio(s.precio)}</em></button>`;
  const guardarTodo = msg => ajustar('servicios', L.map(s => ({ ...Object.fromEntries(Object.entries(s).filter(([k]) => !['min', 'i'].includes(k))), nombre: s.nombre, categoria: s.categoria || '', duracion: durTexto(Math.max(5, +s.min || 60)), precio: s.precio, detalle: s.detalle || '', foto: s.foto || '', ...(s.desde ? { desde: s.desde } : {}), ...(s.hasta ? { hasta: s.hasta } : {}), ...(s.sesiones ? { sesiones: s.sesiones } : {}) })), msg);
  const G = grupos();
  $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Servicios</h2><button class="btn" type="button" id="sa">${ic('mas')}Agregar servicio</button></div>
    ${G.length ? G.map(g => `<h3 class="gr">${esc(g)}</h3><div class="srvs">${L.map((s, i) => s.categoria === g ? fila(s, i) : '').join('')}</div>`).join('') + (L.some(s => !s.categoria) ? `<h3 class="gr">Sin grupo</h3><div class="srvs">${L.map((s, i) => !s.categoria ? fila(s, i) : '').join('')}</div>` : '') : `<div class="srvs">${L.map(fila).join('')}</div>`}
    <p class="mut sm" style="margin:12px 0 0">Tocá un servicio para cambiarle el precio, la foto o el grupo. Los grupos arman las secciones de la página.</p></div>
   <div class="card" style="margin-top:16px" id="gcard"></div>
   <div class="card" style="margin-top:16px" id="xcard"></div>`;
  $('#sa').onclick = () => editarServicio(null);
  $$('[data-ed]').forEach(b => b.onclick = () => editarServicio(+b.dataset.ed));
  /* grupos: agregar, renombrar y quitar (arman las secciones de la página) */
  const GR = G.map(g => ({ orig: g, nombre: g }));
  const leerG = () => $$('#gl2 .grow').forEach(r => { GR[+r.dataset.i].nombre = r.querySelector('[data-k]').value });
  function persistirG(msg) {
    const nombres = GR.map(g => g.nombre.trim());
    if (nombres.some(n => !n)) return toast('Un grupo no puede quedar sin nombre');
    if (new Set(nombres.map(n => n.toLowerCase())).size !== nombres.length) return toast('Hay dos grupos con el mismo nombre');
    const mapa = {}; GR.forEach((g, i) => { if (g.orig) mapa[g.orig] = nombres[i] });
    L.forEach(s => { if (s.categoria) s.categoria = mapa[s.categoria] || '' });
    DB.ajustes = DB.ajustes || {}; DB.ajustes.grupos = nombres.filter(n => !L.some(s => s.categoria === n));
    guardarTodo(msg);
  }
  function pintarG() {
    $('#gcard').innerHTML = `<div class="ch"><h2>Grupos</h2></div>
      <p class="mut sm" style="margin:0 0 10px">Los grupos arman las secciones de la página (Peluquería, Veterinaria…). Renombralos, agregá nuevos o quitalos; para pasar un servicio de grupo, tocalo en la lista de arriba.</p>
      <div id="gl2">${GR.map((g, i) => `<div class="grow" data-i="${i}"><input class="inp" data-k="nombre" value="${esc(g.nombre)}" aria-label="Nombre del grupo"><span class="mut sm">${L.filter(s => g.orig && s.categoria === g.orig).length} servicios</span><button class="x" type="button" data-gdel="${i}" aria-label="Quitar grupo">×</button></div>`).join('') || '<p class="mut sm">Todavía no hay grupos.</p>'}</div>
      <div class="grow nuevo"><input class="inp" id="gnn" placeholder="Grupo nuevo (ej: Peluquería)" aria-label="Nombre del grupo nuevo"><button class="btn gh" type="button" id="gna">${ic('mas')}Agregar grupo</button></div>
      ${GR.length ? '<div class="mact" style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" type="button" id="gg2">Guardar nombres</button></div><p class="mut sm" style="margin:8px 0 0">Si quitás un grupo, sus servicios quedan en "Sin grupo".</p>' : ''}`;
    $('#gna').onclick = () => { leerG(); const n = $('#gnn').value.trim(); if (!n) return toast('Escribí el nombre del grupo'); if (GR.some(g => g.nombre.trim().toLowerCase() === n.toLowerCase())) return toast('Ese grupo ya existe'); GR.push({ orig: null, nombre: n }); persistirG('Grupo agregado') };
    $('#gnn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#gna').click() } });
    $$('[data-gdel]').forEach(b => b.onclick = () => { leerG(); GR.splice(+b.dataset.gdel, 1); persistirG('Grupo quitado') });
    if ($('#gg2')) $('#gg2').onclick = () => { leerG(); persistirG('Grupos guardados') };
  }
  pintarG();

  /* adicionales: cada uno se ofrece en todos los servicios o solo en algunos */
  const nomsS = () => L.map(s => s.nombre);
  const EXL = EX.map(x => ({ nombre: x.nombre, precio: x.precio ?? '', min: durMin(x.duracion || 0) || 0, servicios: !x.servicios || x.servicios === 'todos' ? 'todos' : [].concat(x.servicios) }));
  const aplica = (x, n) => x.servicios === 'todos' || x.servicios.some(v => String(v).trim().toLowerCase() === String(n).trim().toLowerCase());
  const leerX = () => $$('#xl .xcard').forEach(c => { const x = EXL[+c.dataset.i]; c.querySelectorAll('[data-k]').forEach(i => x[i.dataset.k] = i.value); const on = [...c.querySelectorAll('[data-sv].on')].map(b => b.dataset.sv); x.servicios = !on.length || on.length === nomsS().length ? 'todos' : on });
  const persistirX = msg => ajustar('adicionales', EXL.filter(x => String(x.nombre).trim()).map(x => ({ nombre: String(x.nombre).trim(), precio: +String(x.precio).replace(/[$.\s]/g, '') || 0, duracion: durTexto(+x.min || 0) || '0 min', servicios: x.servicios })), msg);
  function pintarX() {
    const noms = nomsS();
    $('#xcard').innerHTML = `<div class="ch"><h2>Adicionales</h2><button class="btn gh" type="button" id="xa">${ic('mas')}Agregar adicional</button></div>
      <p class="mut sm" style="margin:0 0 10px">Cosas que el cliente puede sumar al turno (corte de uñas, perfume, art, spa…). Suman precio y tiempo. Elegí en qué servicios se ofrece cada uno.</p>
      <div id="xl">${EXL.length ? '<div class="xrow xh"><span>Adicional</span><span>Precio</span><span>Minutos</span><span></span></div>' + EXL.map((x, i) => `<div class="xcard" data-i="${i}">
        <div class="xrow"><input class="inp" data-k="nombre" value="${esc(x.nombre)}" placeholder="Nombre del adicional" aria-label="Nombre"><input class="inp" data-k="precio" inputmode="numeric" value="${esc(x.precio)}" placeholder="Precio" aria-label="Precio"><input class="inp" data-k="min" type="number" min="0" step="5" value="${x.min}" aria-label="Minutos extra"><button class="x" type="button" data-xdel="${i}" aria-label="Quitar este adicional">×</button></div>
        <div class="xalc"><span class="mut sm">Se ofrece en</span><div class="tog"><button type="button" data-todos class="${x.servicios === 'todos' ? 'on' : ''}">Todos los servicios</button>${noms.map(n => `<button type="button" data-sv="${esc(n)}" class="${aplica(x, n) ? 'on' : ''}">${esc(n)}</button>`).join('')}</div></div></div>`).join('') : '<p class="mut sm">Sin adicionales. Tocá "Agregar adicional".</p>'}</div>
      ${EXL.length ? '<div class="mact" style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" type="button" id="xg">Guardar adicionales</button></div>' : ''}`;
    $('#xa').onclick = () => { leerX(); EXL.push({ nombre: '', precio: '', min: 10, servicios: 'todos' }); pintarX(); const ins = $$('#xl [data-k="nombre"]'); ins[ins.length - 1].focus() };
    $$('[data-xdel]').forEach(b => b.onclick = () => { leerX(); const x = EXL.splice(+b.dataset.xdel, 1)[0]; if (String(x.nombre).trim()) persistirX('Adicional quitado'); else pintarX() });
    $$('#xl .xcard').forEach(c => { const svs = [...c.querySelectorAll('[data-sv]')], td = c.querySelector('[data-todos]'), sync = () => td.classList.toggle('on', svs.every(b => b.classList.contains('on')));
      svs.forEach(b => b.onclick = () => { b.classList.toggle('on'); sync() });
      td.onclick = () => { const on = !svs.every(b => b.classList.contains('on')); svs.forEach(b => b.classList.toggle('on', on)); sync() } });
    if ($('#xg')) $('#xg').onclick = () => { leerX(); persistirX('Adicionales guardados') };
  }
  pintarX();

  function editarServicio(i) {
    const s = i == null ? { nombre: '', categoria: G[0] || '', min: 40, precio: '', detalle: '', foto: '' } : { ...L[i] };
    modal(`<h2>${i == null ? 'Nuevo servicio' : esc(s.nombre)}</h2><div class="frm" style="margin-top:14px">
      <div class="fl"><label for="en">Nombre</label><input id="en" value="${esc(s.nombre)}" placeholder="Ej: Corte y barba"></div>
      <div class="fl"><label for="eg">Grupo</label><select id="eg"><option value="">Sin grupo</option>${G.map(g => `<option ${g === s.categoria ? 'selected' : ''}>${esc(g)}</option>`).join('')}<option value="__nuevo">+ Grupo nuevo…</option></select><input id="egn" placeholder="Nombre del grupo nuevo" style="margin-top:8px" hidden></div>
      <div class="row2"><div class="fl"><label for="em">Duración (minutos)</label><input id="em" type="number" min="5" step="5" value="${s.min}"></div><div class="fl"><label for="ep">Precio</label><input id="ep" inputmode="numeric" value="${esc(typeof s.precio === 'number' ? s.precio : s.precio || '')}" placeholder="18000 o 'desde $15.000'"></div></div>
      <div class="fl"><label for="ed">Descripción corta</label><textarea id="ed" rows="2" placeholder="Qué incluye, para quién es">${esc(s.detalle || '')}</textarea></div>
      <div class="fl"><label>Foto</label>${campoFoto('ef', s.foto)}</div></div>
      <p class="err" id="eerr"></p>
      <div class="mact">${i != null ? '<button class="btn bad" type="button" id="eb">Borrar servicio</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cancelar</button><button class="btn" type="button" id="eok">${i == null ? 'Agregar' : 'Guardar'}</button></div>`);
    let foto = s.foto;
    $('#eg').onchange = () => { $('#egn').hidden = $('#eg').value !== '__nuevo'; if (!$('#egn').hidden) $('#egn').focus() };
    $('#ef').onchange = async e => { try { foto = await leerFoto(e.target.files[0], 1000); $('#efp').innerHTML = `<img src="${foto}" alt="">` } catch (er) { toast('No se pudo leer esa imagen') } };
    const q = $('[data-quitar="ef"]'); if (q) q.onclick = () => { foto = ''; $('#efp').innerHTML = '<i>Sin foto</i>' };
    if ($('#eb')) $('#eb').onclick = () => { if (L.length < 2) return $('#eerr').textContent = 'Tiene que quedar al menos un servicio.'; L.splice(i, 1); cerrar(); guardarTodo('Servicio borrado') };
    $('#eok').onclick = () => {
      const n = $('#en').value.trim(); if (!n) return $('#eerr').textContent = 'Poné el nombre del servicio.';
      const g = $('#eg').value === '__nuevo' ? $('#egn').value.trim() : $('#eg').value;
      const p = $('#ep').value.trim(), num = +p.replace(/[$.\s]/g, '');
      const nuevo = { ...s, nombre: n, categoria: g, min: Math.max(5, +$('#em').value || 40), precio: p && !isNaN(num) && /^[\d$.\s]+$/.test(p) ? num : p, detalle: $('#ed').value.trim(), foto };
      if (i == null) L.push(nuevo); else L[i] = nuevo;
      cerrar(); guardarTodo(i == null ? 'Servicio agregado' : 'Servicio guardado');
    };
    $('#en').focus();
  }
}

/* fotos y videos de la página: toda foto que tenga el sitio de este negocio se cambia desde acá */
function cfgFotos() {
  const val = (O, r) => r.split('.').reduce((o, k) => o && o[k], O);
  const ROT = { 'portada.foto': 'Foto de portada', 'portada.video': 'Video de portada (opcional)', 'manifiesto.foto': 'Foto de "Nosotros"', 'visitanos.foto': 'Foto del local', 'medica.foto': 'Foto de la profesional', 'negocio.logoImagen': 'Logo (reemplaza al nombre en letras)', 'seo.imagen': 'Imagen al compartir el link (WhatsApp, redes)' };
  const NA = { servicios: 'Fotos de los servicios', profesionales: 'Fotos del equipo' };
  /* 1) fotos sueltas y 2) listas que llevan foto: se buscan en los datos del negocio, no hay nada puesto a mano */
  const sueltas = [], listas = [];
  (function rec(o, p) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { if (p !== 'galeria' && o.some(x => x && typeof x === 'object' && 'foto' in x)) listas.push(p); return } for (const k in o) { const q = p ? p + '.' + k : k, v = o[k]; if (typeof v === 'string' && /^(foto|imagen|logoImagen)$/.test(k)) sueltas.push(q); else rec(v, q) } })(D0, '');
  if (D0.portada && !sueltas.includes('portada.video')) sueltas.push('portada.video');
  const orden = [...Object.keys(ROT), ...sueltas.filter(r => !ROT[r])].filter(r => sueltas.includes(r));
  const humano = r => { const k = r.split('.').filter(x => x !== 'foto' && x !== 'imagen'); const t = (k[k.length - 1] || r).replace(/([A-Z])/g, ' $1').toLowerCase(); return 'Foto de ' + t };
  const regs = [], cambios = {}, camListas = {};
  const campo = (id, url, aplicar) => { regs.push({ id, aplicar }); return campoFoto(id, url) };
  const nombreItem = (it, i) => it.nombre || it.titulo || it.texto || it.etiqueta || 'Foto ' + (i + 1);
  const gal = (D.galeria || []).map(g => ({ ...g }));
  let n = 0;
  const sueltasHtml = orden.map(r => r === 'portada.video'
    ? `<div class="fl"><label for="fv">${ROT[r]}</label><input id="fv" value="${esc(val(D, r) || '')}" placeholder="Link a un video .mp4 (si está, se ve en lugar de la foto)"><p class="mut sm" style="margin:6px 0 0">Corto, sin sonido y liviano (menos de 8 MB). Se puede subir a Cloudinary o al hosting.</p></div>`
    : `<div class="fl"><label>${ROT[r] || humano(r)}</label>${campo('f' + (n++), val(D, r), v => { cambios[r] = v })}</div>`).join('');
  const listasHtml = listas.map(p => { const L = val(D, p) || []; return `<div class="card" style="margin-top:16px"><h2>${NA[p] || 'Fotos de ' + p.split('.').pop().replace(/([A-Z])/g, ' $1').toLowerCase()}</h2><div class="fgrid">${L.map((it, i) => `<div class="fl"><label>${esc(nombreItem(it, i))}</label>${campo('l' + (n++), it.foto, v => { (camListas[p] = camListas[p] || {})[i] = v })}</div>`).join('')}</div></div>` }).join('');
  $('#cfg').innerHTML = `<div class="card"><h2>Fotos de la página</h2><p class="mut sm" style="margin:0 0 14px">Tocá "Cambiar foto" en la que quieras y al final apretá "Guardar fotos".</p><div class="frm">${sueltasHtml}</div></div>${listasHtml}
    <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="fg">Guardar fotos</button></div>
   ${D0.galeria ? `<div class="card" style="margin-top:16px"><div class="ch"><h2>Galería</h2><label class="btn gh">${ic('mas')}Agregar fotos<input type="file" accept="image/*" multiple id="ga" hidden></label></div>
    <div class="gal" id="gl">${gal.map((g, i) => `<div class="gi" data-i="${i}"><img src="${esc(src(g.foto))}" alt="" onerror="this.style.opacity=0"><input class="inp" data-k="texto" value="${esc(g.texto || '')}" placeholder="Texto (opcional)"><div class="gb"><button class="ico" type="button" data-mv="-1" aria-label="Mover antes">‹</button><button class="ico" type="button" data-mv="1" aria-label="Mover después">›</button><button class="x" type="button" data-gdel="${i}" aria-label="Quitar">×</button></div></div>`).join('') || '<p class="mut sm">Sin fotos.</p>'}</div>
    <div class="mact" style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" type="button" id="gg">Guardar galería</button></div></div>` : ''}`;
  regs.forEach(({ id, aplicar }) => { const inp = $('#' + id); if (!inp) return;
    inp.onchange = async e => { try { const v = await leerFoto(e.target.files[0], 1100); aplicar(v); $('#' + id + 'p').innerHTML = `<img src="${v}" alt="">` } catch (er) { toast('No se pudo leer esa imagen') } };
    const q = $(`[data-quitar="${id}"]`); if (q) q.onclick = () => { aplicar(''); $('#' + id + 'p').innerHTML = '<i>Sin foto</i>' } });
  $('#fg').onclick = () => {
    const aj = DB.ajustes = DB.ajustes || {}, f = { ...(aj.fotos || {}), ...cambios };
    if ($('#fv')) f['portada.video'] = $('#fv').value.trim();
    Object.entries(camListas).forEach(([p, ch]) => {
      if (p === 'servicios' || p === 'profesionales') { const L = JSON.parse(JSON.stringify(p === 'servicios' ? SV() : PRS())); Object.entries(ch).forEach(([i, v]) => { if (L[i]) L[i].foto = v }); aj[p] = L }
      else Object.entries(ch).forEach(([i, v]) => { f[p + '.' + i + '.foto'] = v });
    });
    ajustar('fotos', f, 'Fotos guardadas') };
  if (!D0.galeria) return;
  const leerG = () => $$('#gl .gi').forEach(el => { gal[+el.dataset.i].texto = el.querySelector('[data-k]').value });
  $('#ga').onchange = async e => { leerG(); for (const f of e.target.files) { try { gal.push({ foto: await leerFoto(f, 1100), texto: '' }) } catch (er) {} } ajustar('galeria', gal, 'Fotos agregadas') };
  $$('[data-gdel]').forEach(b => b.onclick = () => { leerG(); gal.splice(+b.dataset.gdel, 1); ajustar('galeria', gal, 'Foto quitada') });
  $$('[data-mv]').forEach(b => b.onclick = () => { leerG(); const i = +b.closest('.gi').dataset.i, j = i + +b.dataset.mv; if (j < 0 || j >= gal.length) return; [gal[i], gal[j]] = [gal[j], gal[i]]; ajustar('galeria', gal, 'Orden cambiado') });
  $('#gg').onclick = () => { leerG(); ajustar('galeria', gal, 'Galería guardada') };
}

function cfgEquipo() {
  const DS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'], DSL = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], noms = SV().map(s => s.nombre);
  let L = PRS().map(p => ({ nombre: p.nombre, especialidad: p.especialidad || '', bio: p.bio || '', foto: p.foto || '', dias: p.dias ? [].concat(p.dias).map(d => DS[(AG.dia(d) + 6) % 7]) : DS.slice(0, 6), servicios: !p.servicios || p.servicios === 'todos' ? [...noms] : [].concat(p.servicios) }));
  const pintar = () => {
    $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Equipo</h2><button class="btn gh" type="button" id="pa">${ic('mas')}Agregar persona</button></div><div class="frm">${L.map((p, i) => `<div class="pcard" data-i="${i}">
      <div class="pfoto">${campoFoto('pf' + i, p.foto, 'Foto')}</div>
      <div class="row2"><div class="fl"><label>Nombre</label><input data-k="nombre" value="${esc(p.nombre)}"></div><div class="fl"><label>Especialidad</label><input data-k="especialidad" value="${esc(p.especialidad)}" placeholder="Ej: degradés"></div></div>
      <div class="fl"><label>Sobre esta persona (opcional)</label><textarea data-k="bio" rows="2" placeholder="Ej: 10 años cortando, especialista en barba. Lo que quieras que sepan los clientes.">${esc(p.bio)}</textarea></div>
      <div class="fl"><label>Días que trabaja</label><div class="tog" data-g="dias">${DS.map((d, j) => `<button type="button" data-v="${d}" class="${p.dias.includes(d) ? 'on' : ''}">${DSL[j]}</button>`).join('')}</div></div>
      <div class="fl"><label>Servicios que hace</label><div class="tog" data-g="servicios">${noms.map(n => `<button type="button" data-v="${esc(n)}" class="${p.servicios.includes(n) ? 'on' : ''}">${esc(n)}</button>`).join('')}</div></div>
      <div><button class="btn bad xs" type="button" data-del="${i}">Quitar del equipo</button></div></div>`).join('') || '<p class="mut sm">Sin equipo cargado: los turnos se toman de a uno por horario.</p>'}</div>
     <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="pg">Guardar equipo</button></div></div>`;
    const leer = () => $$('.pcard').forEach(c => { const p = L[+c.dataset.i]; c.querySelectorAll('[data-k]').forEach(x => p[x.dataset.k] = x.value); c.querySelectorAll('[data-g]').forEach(g => p[g.dataset.g] = [...g.querySelectorAll('button.on')].map(b => b.dataset.v)) });
    $$('.tog button').forEach(b => b.onclick = () => b.classList.toggle('on'));
    L.forEach((p, i) => { $('#pf' + i).onchange = async e => { try { p.foto = await leerFoto(e.target.files[0], 700); $('#pf' + i + 'p').innerHTML = `<img src="${p.foto}" alt="">` } catch (er) { toast('No se pudo leer esa imagen') } }; const q = $(`[data-quitar="pf${i}"]`); if (q) q.onclick = () => { p.foto = ''; $('#pf' + i + 'p').innerHTML = '<i>Sin foto</i>' } });
    $$('[data-del]').forEach(b => b.onclick = () => { leer(); L.splice(+b.dataset.del, 1); pintar() });
    $('#pa').onclick = () => { leer(); L.push({ nombre: '', especialidad: '', bio: '', foto: '', dias: DS.slice(0, 6), servicios: [...noms] }); pintar(); const n = $$('.pcard [data-k="nombre"]'); n[n.length - 1].focus() };
    $('#pg').onclick = () => { leer(); const ok = L.filter(p => p.nombre.trim()); ajustar('profesionales', ok.map(p => ({ nombre: p.nombre.trim(), especialidad: p.especialidad.trim(), bio: p.bio.trim(), foto: p.foto, dias: p.dias, servicios: p.servicios.length === noms.length ? 'todos' : p.servicios })), 'Equipo guardado'); avisarAfectados() };
  };
  pintar();
}

/* horarios por franjas: cada día abre/cierra en una o más franjas y cada cuántos minutos hay turno */
function cfgHorarios() {
  const T = D.turnos || {}, DS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'], DSL = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const cerr = (T.diasCerrados || []).map(d => DS[(AG.dia(d) + 6) % 7]); let fc = [...(T.fechasCerradas || [])].sort();
  const horasD = d => ((T.horasPorDia || {})[d] || T.horas || []).map(AG.hora0);
  const pasoDe = hs => { const m = hs.map(aMin).sort((a, b) => a - b); const dif = m.slice(1).map((x, i) => x - m[i]).filter(x => x > 0); return dif.length ? Math.min(...dif) : 60 };
  let paso = T.intervalo || pasoDe(T.horas || []);
  /* arma franjas a partir de los horarios que ya había (si hay un hueco grande, es un corte) */
  const franjasDe = d => { if (T.franjas && T.franjas[d]) return T.franjas[d].map(f => [...f]); const m = horasD(d).map(aMin).sort((a, b) => a - b); if (!m.length) return [['10:00', '19:00']]; const out = [[m[0], m[0]]]; m.slice(1).forEach(x => { const u = out[out.length - 1]; if (x - u[1] > paso) out.push([x, x]); else u[1] = x }); return out.map(([a, b]) => [aHora(a), aHora(Math.min(b + paso, 1439))]) };
  const F = {}; DS.forEach(d => F[d] = { abierto: !cerr.includes(d), fr: franjasDe(d) });
  const generar = fr => { const out = []; fr.forEach(([a, b]) => { const fin = aMin(b) >= 1439 ? 1440 : aMin(b); for (let m = aMin(a); m + paso <= fin; m += paso) out.push(aHora(m)) }); return [...new Set(out)].sort((x, y) => aMin(x) - aMin(y)) };
  const pintar = () => {
    $('#cfg').innerHTML = `<div class="card"><h2>Horarios de atención</h2>
     <div class="fl" style="max-width:320px"><label for="hp">Cada cuántos minutos empieza un turno</label><select id="hp">${[15, 20, 30, 40, 45, 60, 90, 120].map(n => `<option value="${n}" ${n === paso ? 'selected' : ''}>${n < 60 ? n + ' minutos' : n === 60 ? '1 hora' : n === 90 ? '1 hora y media' : '2 horas'}</option>`).join('')}</select></div>
     <div class="dias">${DS.map((d, j) => { const x = F[d], hs = x.abierto ? generar(x.fr) : []; return `<div class="dia ${x.abierto ? '' : 'off'}" data-d="${d}">
       <div class="dh"><label class="sw"><input type="checkbox" data-ab ${x.abierto ? 'checked' : ''}><span></span>${DSL[j]}</label>${x.abierto ? `<button class="btn gh xs" type="button" data-addf>${ic('mas')}Franja</button>` : '<span class="mut sm">Cerrado</span>'}</div>
       ${x.abierto ? `<div class="frs">${x.fr.map((f, k) => `<div class="fr" data-k="${k}"><input type="time" step="300" value="${f[0]}" data-a aria-label="Desde"><span>a</span><input type="time" step="300" value="${f[1]}" data-b aria-label="Hasta">${x.fr.length > 1 ? `<button class="x" type="button" data-delf="${k}" aria-label="Quitar franja">×</button>` : ''}</div>`).join('')}</div>
       <p class="hs">${hs.length ? hs.length + ' turnos: ' + hs.join(' · ') : '<span class="err">Con esas horas no entra ningún turno.</span>'}</p>` : ''}</div>` }).join('')}</div>
     <div class="row2" style="margin-top:14px"><div class="fl"><label for="hd">Días para adelante que se puede reservar</label><input id="hd" type="number" min="1" max="400" value="${+T.diasAMostrar || 365}"><small class="hs">365 = se puede reservar hasta un año para adelante.</small></div><div class="fl"><label for="ha">Anticipación mínima (minutos)</label><input id="ha" type="number" min="0" step="15" value="${+T.anticipacionMinutos || 0}"></div></div>
     <div class="fl" style="margin-top:12px"><label>Feriados y vacaciones</label><div style="display:flex;gap:8px;max-width:380px"><input class="inp" type="date" id="hf"><button class="btn gh" type="button" id="hfa">Agregar</button></div>
      <div class="tog" style="margin-top:8px">${fc.map((f, i) => `<button type="button" class="on" data-fdel="${i}">${fCorta(f)} ${desdeIso(f).getFullYear()} ×</button>`).join('') || '<span class="mut sm">Ninguno</span>'}</div></div>
     <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="hg">Guardar horarios</button></div></div>`;
    const leer = () => $$('.dia').forEach(el => { const x = F[el.dataset.d]; x.abierto = el.querySelector('[data-ab]').checked; el.querySelectorAll('.fr').forEach(r => { x.fr[+r.dataset.k] = [r.querySelector('[data-a]').value, r.querySelector('[data-b]').value] }) });
    $('#hp').onchange = () => { leer(); paso = +$('#hp').value; pintar() };
    $$('[data-ab]').forEach(c => c.onchange = () => { leer(); pintar() });
    $$('.fr input').forEach(i => i.onchange = () => { leer(); pintar() });
    $$('[data-addf]').forEach(b => b.onclick = () => { leer(); const x = F[b.closest('.dia').dataset.d], u = x.fr[x.fr.length - 1]; x.fr.push([u ? u[1] : '16:00', aHora(Math.min(23 * 60 + 59, aMin(u ? u[1] : '16:00') + 180))]); pintar() });
    $$('[data-delf]').forEach(b => b.onclick = () => { leer(); F[b.closest('.dia').dataset.d].fr.splice(+b.dataset.delf, 1); pintar() });
    $('#hfa').onclick = () => { leer(); const v = $('#hf').value; if (v && !fc.includes(v)) { fc.push(v); fc.sort(); pintar() } };
    $$('[data-fdel]').forEach(b => b.onclick = () => { leer(); fc.splice(+b.dataset.fdel, 1); pintar() });
    $('#hg').onclick = () => {
      leer();
      const hpd = {}, franjas = {}, abiertos = DS.filter(d => F[d].abierto);
      if (!abiertos.length) return toast('Tiene que haber al menos un día abierto');
      abiertos.forEach(d => { hpd[d] = generar(F[d].fr); franjas[d] = F[d].fr });
      if (abiertos.some(d => !hpd[d].length)) return toast('Hay un día abierto sin turnos: revisá sus horas');
      /* el horario que se ve en la página se arma solo */
      const txt = d => F[d].abierto ? F[d].fr.map(([a, b]) => `${a.replace(/:00$/, '')} a ${b.replace(/:00$/, '')}`).join(' y ') + ' h' : 'Cerrado';
      const grupos = []; DS.forEach((d, j) => { const t = txt(d), u = grupos[grupos.length - 1]; if (u && u.t === t) u.b = j; else grupos.push({ a: j, b: j, t }) });
      const horarios = grupos.map(g => [g.a === g.b ? DSL[g.a] : `${DSL[g.a]} a ${DSL[g.b].toLowerCase()}`, g.t]);
      DB.ajustes = DB.ajustes || {}; DB.ajustes.horarios = horarios;
      ajustar('turnos', { ...(DB.ajustes.turnos || {}), horas: hpd[abiertos[0]], horasPorDia: hpd, franjas, intervalo: paso, diasCerrados: DS.filter(d => !F[d].abierto), fechasCerradas: fc, diasAMostrar: Math.min(400, Math.max(1, +$('#hd').value || 14)), anticipacionMinutos: Math.max(0, +$('#ha').value || 0) }, 'Horarios guardados'); avisarAfectados();
    };
  };
  pintar();
}

function cfgNegocio() {
  const P = D.pagos || {};
  $('#cfg').innerHTML = `<div class="card"><h2>Negocio</h2><div class="frm">
   <div class="fl"><label for="nw">WhatsApp donde llegan los turnos</label><input id="nw" inputmode="tel" value="${esc(D.whatsapp || '')}" placeholder="11 2345 6789"><p class="mut sm" style="margin:6px 0 0">A este número llegan los mensajes de cada reserva.</p></div>
   <div class="row2"><div class="fl"><label for="na">Alias para transferir (opcional)</label><input id="na" value="${esc(P.alias || '')}" placeholder="mi.negocio.mp"></div><div class="fl"><label for="nt">A nombre de</label><input id="nt" value="${esc(P.titular || '')}" placeholder="Nombre y apellido"></div></div>
   <div class="row2"><div class="fl"><label for="ns">Seña para reservar (%)</label><input id="ns" type="number" min="0" max="100" step="5" value="${+P.sena || 0}"></div><div class="fl"><label>Ejemplo</label><p class="sena-ej" id="nse"></p></div></div>
   <p class="mut sm" style="margin:0">0 = sin seña. Se calcula sobre el total del turno, aparece al reservar, en el mensaje de WhatsApp y en el comprobante, junto con el alias.</p>
   <div class="fl"><label for="np">Política de cancelación</label><textarea id="np" rows="3" placeholder="Ej: si no podés venir, avisanos con 24 h de anticipación.">${esc(D.politica || '')}</textarea><p class="mut sm" style="margin:6px 0 0">Se muestra al reservar y va en el recordatorio del día anterior. Dejalo vacío si no querés mostrar nada.</p></div></div>
   <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="ng">Guardar</button></div></div>`;
  $('#ng').onclick = () => { DB.ajustes = DB.ajustes || {}; DB.ajustes.whatsapp = $('#nw').value.trim(); delete DB.ajustes.direccion; DB.ajustes.politica = $('#np').value.trim(); ajustar('pagos', { alias: $('#na').value.trim(), titular: $('#nt').value.trim(), sena: Math.max(0, Math.min(100, Math.round(+$('#ns').value || 0))) }, 'Datos guardados') };
  const ej = () => { const n = Math.max(0, Math.min(100, +$('#ns').value || 0)), s0 = (D.servicios || []).find(s => typeof s.precio === 'number'); $('#nse').textContent = !n ? 'Sin seña' : s0 ? `${s0.nombre}: ${precio(s0.precio)} → seña de ${precio(Math.round(s0.precio * n / 100))}` : `${n}% del total` }; $('#ns').oninput = ej; ej();
}

/* ---------- ventana para cargar o editar un turno ---------- */
function modal(html) { cerrar(); const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${html}</div>`; m.onclick = e => { if (e.target === m || e.target.closest('[data-cerrar]')) cerrar() }; document.body.appendChild(m); document.documentElement.classList.add('conmodal'); const f = m.querySelector('input,select,textarea,button'); if (f) f.focus({ preventScroll: true }) }
function cerrar() { const m = $('.modal'); if (m) m.remove(); document.documentElement.classList.remove('conmodal') }
addEventListener('keydown', e => { if (e.key === 'Escape') cerrar() });
function horasDia(f) { const T = D.turnos || {}, d = desdeIso(f); return ((T.horasPorDia || {})[AG.DIAS[d.getDay()]] || T.horas || []).map(AG.hora0) }
function modalTurno(t, fechaNueva) {
  const nuevo = !t, x = t || { fecha: fechaNueva || hoy(), hora: horasDia(fechaNueva || hoy())[0] || '10:00', servicio: (SV()[0] || {}).nombre || '', profesional: '', cliente: { nombre: '', whatsapp: '' }, estado: 'reservado', nota: '' };
  const sv = SV(), opH = f => { const hs = horasDia(f); if (x.hora && !hs.includes(x.hora)) hs.push(x.hora); return hs.sort((a, b) => aMin(a) - aMin(b)) };
  modal(`<h2>${nuevo ? 'Nuevo turno' : 'Turno de ' + esc(x.cliente.nombre || '')}</h2>${nuevo ? '<p class="mut sm">Para turnos que te piden por WhatsApp, teléfono o en el local.</p>' : `<p class="mut sm">${x.creado ? 'Reservado el ' + fCorta(x.creado.slice(0, 10)) : ''}</p>`}
   <div class="frm" style="margin-top:14px"><div class="row2"><div class="fl"><label for="mf">Día</label><input id="mf" type="date" value="${x.fecha}"></div><div class="fl"><label for="mh">Hora</label><select id="mh">${opH(x.fecha).map(h => `<option ${h === x.hora ? 'selected' : ''}>${h}</option>`).join('')}<option value="otra">Otra…</option></select></div></div>
    <div class="fl" id="mhow" style="display:none"><label for="mho">Otra hora</label><input id="mho" type="time" step="300" value="${x.hora}"></div>
    <div class="fl"><label for="ms">Servicio</label><select id="ms">${sv.map(s => `<option ${s.nombre === x.servicio ? 'selected' : ''}>${esc(s.nombre)}</option>`).join('')}${x.servicio && !sv.some(s => s.nombre === x.servicio) ? `<option selected>${esc(x.servicio)}</option>` : ''}</select></div>
    ${PRS().length ? `<div class="fl"><label for="mp">Profesional</label><select id="mp"><option value="">Sin asignar</option>${PRS().map(p => `<option ${p.nombre === x.profesional ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}</select></div>` : ''}
    <div class="row2"><div class="fl"><label for="mn">Nombre del cliente</label><input id="mn" value="${esc(x.cliente.nombre)}" autocomplete="off"></div><div class="fl"><label for="mw">WhatsApp</label><input id="mw" inputmode="tel" value="${esc(x.cliente.whatsapp)}" placeholder="11 2345 6789"></div></div>
    <div class="row2"><div class="fl"><label for="mpr">Precio</label><input id="mpr" inputmode="numeric" value="${x.precio ?? ''}" placeholder="Del servicio"></div>${nuevo ? '' : `<div class="fl"><label for="me">Estado</label><select id="me">${Object.entries(ESTADO).map(([k, l]) => `<option value="${k}" ${k === x.estado ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`}</div>
    <div class="fl"><label for="mnt">Nota</label><input id="mnt" value="${esc(x.nota || '')}" placeholder="Opcional"></div>
    ${(x.refs || []).length ? `<div class="fl"><label>Fotos de referencia que mandó</label><div class="refs-adm">${x.refs.map(u => `<img src="${esc(u)}" alt="Referencia" tabindex="0">`).join('')}</div></div>` : ''}
    <label class="chk"><input type="checkbox" id="mcf" ${x.confirmado ? 'checked' : ''}> Turno confirmado con el cliente</label></div>
   <p class="err" id="merr"></p>
   <div class="mact">${!nuevo && waNum(x.cliente.whatsapp) ? `<a class="btn wa" id="mwa" href="${waCliente(x, msgConf(x))}" target="_blank" rel="noopener">${ic('wa')}Confirmar</a>` : ''}${!nuevo && x.estado !== 'cancelado' ? '<button class="btn bad" type="button" id="mc">Cancelar turno</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cerrar</button><button class="btn" type="button" id="mg">${nuevo ? 'Guardar turno' : 'Guardar cambios'}</button></div>`);
  $('#mf').onchange = () => { const v = $('#mh').value; $('#mh').innerHTML = horasDia($('#mf').value).map(h => `<option ${h === v ? 'selected' : ''}>${h}</option>`).join('') + '<option value="otra">Otra…</option>' };
  $('#mh').onchange = () => { $('#mhow').style.display = $('#mh').value === 'otra' ? '' : 'none' };
  $('#ms').onchange = () => { if (!$('#mpr').dataset.tocado) $('#mpr').value = '' }; $('#mpr').oninput = () => { $('#mpr').dataset.tocado = 1 };
  if ($('#mwa')) $('#mwa').addEventListener('click', () => { $('#mcf').checked = true; if (t) { t.confirmado = true; guardar(); toast('Confirmado: queda en verde'); render() } });
  if ($('#mc')) $('#mc').onclick = () => { t.estado = 'cancelado'; guardar(); cerrar(); toast('Turno cancelado'); render() };
  $('#mg').onclick = () => {
    const f = $('#mf').value, h = $('#mh').value === 'otra' ? $('#mho').value : $('#mh').value, s = sv.find(z => z.nombre === $('#ms').value) || { nombre: $('#ms').value, duracion: x.dur },
      pro = $('#mp') ? $('#mp').value || null : null, nom = $('#mn').value.trim(), dur = t && s.nombre === t.servicio ? t.dur : durMin(s.duracion), pr = $('#mpr').value.trim();
    if (!f || !/^\d{2}:\d{2}$/.test(h || '')) return $('#merr').textContent = 'Elegí día y hora.';
    if (!nom) return $('#merr').textContent = 'Poné el nombre del cliente.';
    const est = $('#me') ? $('#me').value : 'reservado';
    if (est !== 'cancelado' && AG.choca(DB, f, h, dur, pro, t && t.id, PRS().length || 1)) return $('#merr').textContent = pro ? `${pro} ya tiene un turno que se pisa en ese horario.` : PRS().length > 1 ? 'Todo el equipo tiene turnos que se pisan en ese horario.' : 'Ya hay un turno que se pisa en ese horario.';
    const datos = { fecha: f, hora: h, dur, servicio: s.nombre, profesional: pro, cliente: { nombre: nom, whatsapp: $('#mw').value.trim() }, precio: pr ? (+pr.replace(/[$.\s]/g, '') || null) : (typeof s.precio === 'number' ? s.precio : null), nota: $('#mnt').value.trim(), estado: est, confirmado: $('#mcf').checked };
    if (nuevo) { AG.nuevoTurno(DB, { ...datos, origen: 'panel' }); toast('Turno guardado') } else { Object.assign(t, datos); delete t.ejemplo; toast('Cambios guardados') }
    guardar(); cerrar(); S.dia = f; render();
  };
}

/* ======================================================================
   PANEL DE GIMNASIO — lo inserta _comun/adaptar-panel-gimnasio.mjs al final de admin.js.
   Las funciones de acá reemplazan a las del panel de turnos (misma carcasa, mismos estilos).
   Todo se calcula con las clases, reservas, socios y planes que cargue el dueño.
   ====================================================================== */
function CLS() { return Gym.normalizar(D.clases || []) }
function PLS() { return D.planes || [] }
function SOC() { return DB.socios || (DB.socios = []) }
/* ---------- cobros (la caja): cada pago queda anotado con lo que se pagó ese día ---------- */
function COB() { return DB.cobros || (DB.cobros = []) }
function cobrosDe(s) { return COB().filter(c => c.socio === s.id).sort((a, b) => String(b.id).localeCompare(String(a.id), undefined, { numeric: true })) }
function sumaCobros(L) { return L.reduce((x, c) => x + (+c.monto || 0), 0) }
function mesesDespues(f, n) { const d = desdeIso(f), dia = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(dia, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d) }
function diasEntre(a, b) { return Math.round((desdeIso(b) - desdeIso(a)) / 864e5) }
function planDe(n) { return PLS().find(x => x.nombre === n) }
function nomPer(per) { return (Gym.PERIODOS.find(p => p[0] === per) || Gym.PERIODOS[0])[1] }
function valorDe(plan, per) { const p = planDe(plan); return p ? Gym.precioPlan(p, per).total : 0 }
function leerPlata(v) { return +String(v).replace(/[$.\s]/g, '').replace(',', '.') || 0 }
/* cuánto de lo ya pagado le queda sin usar, según lo que valía cuando lo pagó */
function saldoSinUsar(s) {
  const dias = s.vence ? Math.max(0, diasPara(s.vence)) : 0; if (!dias) return { dias: 0, monto: 0 };
  const c = cobrosDe(s).find(x => x.hasta === s.vence && x.valor);
  const porDia = c ? c.valor / Math.max(1, diasEntre(c.desde, c.hasta)) : cuotaDe(s) / 30;
  return { dias, monto: Math.round(dias * porDia) };
}
/* cambio de plan "desde hoy": se descuenta lo que no usó; si le sobra plata, se le suman días */
function cuentaCambio(s, plan, per) {
  const saldo = saldoSinUsar(s), p = planDe(plan), x = p ? Gym.precioPlan(p, per) : { total: 0, porMes: 0, meses: meses(per) };
  const pagar = Math.max(0, x.total - saldo.monto), extra = saldo.monto > x.total && x.porMes ? Math.round((saldo.monto - x.total) / (x.porMes / 30)) : 0;
  return { saldo, total: x.total, pagar, extra, vence: sumar(mesesDespues(hoy(), x.meses), extra) };
}
function anotarCobro(s, o) {
  COB().push({ id: 'k' + (DB.nextId++), socio: s.id, nombre: s.nombre, fecha: hoy(), plan: s.plan, periodo: s.periodo, monto: o.monto, valor: o.valor, medio: o.medio, concepto: o.concepto, desde: o.desde, hasta: o.hasta, antes: o.antes || null });
}
function kTel(s, n) { return normTel(s) || 'n:' + String(n || '').toLowerCase() }
function dowDe(f) { return AG.DIAS[desdeIso(f).getDay()] }
function cerradas() { return (D.turnos || {}).fechasCerradas || [] }
function suspendidas() { return (D.turnos || {}).suspendidas || [] }
function estaSusp(f, id) { return suspendidas().some(s => s.fecha === f && s.clase === id) }
function clasesDe(f) { return cerradas().includes(f) ? [] : CLS().filter(c => c.dia === dowDe(f)).sort((a, b) => aMin(a.hora) - aMin(b.hora)) }
function anotados(f, id) { return Gym.reservasDe(DB, f, id) }
function nomDia(d) { return DL[AG.DIAS.indexOf(d)] || d }
function colorTipo(n) { const s = SV().find(x => x.nombre === n); return s && /^#[0-9a-f]{3,8}$/i.test(s.color || '') ? s.color : '#8a8a8a' }
function meses(per) { return (Gym.PERIODOS.find(p => p[0] === per) || Gym.PERIODOS[0])[2] }
function cuotaDe(s) { const p = PLS().find(x => x.nombre === s.plan); return p ? Gym.precioPlan(p, s.periodo).porMes : 0 }
function diasPara(f) { return Math.round((desdeIso(f) - desdeIso(hoy())) / 864e5) }
function estadoSocio(s) { if (!s.vence) return ['sin', 'Sin fecha']; const d = diasPara(s.vence); return d < 0 ? ['venc', `Vencida hace ${-d} día${d === -1 ? '' : 's'}`] : d <= 7 ? ['porv', d === 0 ? 'Vence hoy' : `Vence en ${d} día${d === 1 ? '' : 's'}`] : ['aldia', 'Al día'] }
function msgCuota(s) { const p = PLS().find(x => x.nombre === s.plan); return `Hola ${String(s.nombre || '').split(' ')[0]}! Te escribimos de ${nombre}: tu cuota${p ? ' del plan ' + p.nombre : ''} ${diasPara(s.vence) < 0 ? 'venció el' : 'vence el'} ${fLarga(s.vence).toLowerCase()}.${(D.pagos || {}).alias ? ' Podés transferir al alias ' + D.pagos.alias + '.' : ''} ¡Gracias!` }
function waA(tel, txt) { return `https://wa.me/${waNum(tel)}${txt ? '?text=' + encodeURIComponent(txt) : ''}` }
function pill(s) { const [k, t] = estadoSocio(s); return `<span class="pill s-${k}">${t}</span>` }

function msgConfG(t) { return `Hola ${(t.cliente.nombre || '').split(' ')[0]}! Te confirmamos tu lugar en ${t.servicio} el ${fLarga(t.fecha).toLowerCase()} a las ${t.hora} h${t.profesional ? ' con ' + t.profesional : ''}. ¡Te esperamos en ${nombre}!${D.direccion ? '\n📍 ' + D.direccion : ''}` }

/* reservas que quedaron en un feriado o en una clase suspendida o que ya no existe */
function afectados() {
  const h = hoy(), ids = new Set(CLS().map(c => c.id));
  return DB.turnos.filter(t => t.estado === 'reservado' && t.fecha >= h).map(t => { const m = cerradas().includes(t.fecha) ? 'Ese día el gym está cerrado' : estaSusp(t.fecha, t.clase) ? 'La clase está suspendida ese día' : !ids.has(t.clase) ? 'Esa clase ya no está en la grilla' : ''; return m ? { ...t, motivo: m } : null }).filter(Boolean).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
}
function alertaHtml() {
  const L = afectados(); if (!L.length) return '';
  return `<div class="alerta"><div class="ah"><b>⚠ ${L.length} persona${L.length === 1 ? '' : 's'} para avisar</b><span>Tienen lugar reservado en una clase que no se va a dar.</span></div>${L.slice(0, 15).map(t => `<div class="ai"><div><b>${esc(t.cliente.nombre)}</b> · ${esc(t.cliente.whatsapp || 'sin teléfono')}<p>${fLarga(t.fecha)}, ${esc(t.hora)} h · ${esc(t.servicio)}<br><em>${t.motivo}</em></p></div>${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" target="_blank" rel="noopener" href="${waA(t.cliente.whatsapp, `Hola ${t.cliente.nombre.split(' ')[0]}! La clase de ${t.servicio} del ${fLarga(t.fecha).toLowerCase()} a las ${t.hora} no se va a dar. ¿Querés que te anotemos en otra? ¡Disculpá!`)}">${ic('wa')}Avisar</a>` : ''}<button class="btn bad xs" type="button" data-acc="cancelar" data-id="${t.id}">Cancelar reserva</button></div>`).join('')}</div>`;
}
function avisarAfectados() { const n = afectados().length; if (n) { S.tab = 'hoy'; render(); scrollTo(0, 0); toast(`Ojo: hay ${n} reserva${n === 1 ? '' : 's'} en clases que no se van a dar. Las ves arriba para avisar.`) } }

function ocupa(n, cupo) { const p = cupo ? Math.min(100, Math.round(n / cupo * 100)) : 0; return `<span class="oc ${p >= 100 ? 'llena' : p >= 75 ? 'casi' : ''}"><span><b>${n}</b>/${cupo}</span><i><em style="width:${p}%"></em></i></span>` }
function filaPersona(t) {
  const socio = SOC().find(s => kTel(s.whatsapp, s.nombre) === kTel(t.cliente.whatsapp, t.cliente.nombre));
  return `<div class="pers" data-t="${t.id}"><div><b>${esc(t.cliente.nombre)}</b><p>${t.prueba ? '<span class="pill prueba">Prueba gratis</span> ' : socio ? pill(socio) + ' ' : '<span class="mut">No es socio · </span>'}${esc(t.cliente.whatsapp || '')}</p></div>
    <div class="pa">${t.estado === 'reservado' ? `<button class="btn ok xs" type="button" data-acc="asistio" data-id="${t.id}">${ic('ok')}Vino</button><button class="btn bad xs" type="button" data-acc="ausente" data-id="${t.id}">${ic('no')}Faltó</button>` : `<span class="pill ${t.estado}">${ESTADO[t.estado]}</span><button class="btn gh xs" type="button" data-acc="reservado" data-id="${t.id}">Deshacer</button>`}${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" target="_blank" rel="noopener" aria-label="WhatsApp a ${esc(t.cliente.nombre)}" href="${waA(t.cliente.whatsapp, msgConfG(t))}">${ic('wa')}</a>` : ''}</div></div>`;
}

/* ---------- Hoy ---------- */
function vHoy() {
  const f = S.dia, L = clasesDe(f), res = DB.turnos.filter(t => t.fecha === f && t.estado !== 'cancelado'), cupo = L.filter(c => !estaSusp(f, c.id)).reduce((a, c) => a + c.cupo, 0);
  const deudas = SOC().filter(s => ['venc', 'porv'].includes(estadoSocio(s)[0])).sort((a, b) => a.vence.localeCompare(b.vence));
  const ult = DB.turnos.filter(t => t.origen === 'web' && t.estado !== 'cancelado').sort((a, b) => String(b.creado).localeCompare(a.creado)).slice(0, 6);
  const ej = DB.turnos.some(t => t.ejemplo) || SOC().some(s => s.ejemplo);
  S.abierta = S.abierta || (L.find(c => anotados(f, c.id).length) || {}).id;
  $('#view').innerHTML = cab(f === hoy() ? 'Clases de hoy' : 'Clases del día', fLarga(f) + (S.auto === f ? ' · hoy no hay clases, te mostramos el próximo día' : ''), `<button class="btn" type="button" data-nuevo="${f}">${ic('mas')}Anotar a alguien</button>`) +
   `<div class="daynav"><button class="ico" type="button" id="dp" aria-label="Día anterior">‹</button><button class="btn gh xs" type="button" id="dh">Hoy</button><button class="ico" type="button" id="dn" aria-label="Día siguiente">›</button><input class="inp" type="date" id="dd" value="${f}" style="width:auto;padding:8px 12px"></div>
   ${ej ? '<div class="ejemplo"><span>Estás viendo reservas y socios <b>de ejemplo</b>.</span><button class="btn gh xs" type="button" id="bEj">Borrar los de ejemplo</button></div>' : ''}${alertaHtml()}
   <div class="kpis"><div class="kpi"><small>Reservas</small><b>${res.length}</b><span>${L.length} clase${L.length === 1 ? '' : 's'}</span></div>
    <div class="kpi"><small>Ocupación</small><b>${cupo ? Math.round(res.length / cupo * 100) : 0}%</b><span>${res.length} de ${cupo} lugares</span></div>
    <div class="kpi"><small>Pruebas gratis</small><b>${res.filter(t => t.prueba).length}</b><span>vienen a conocer</span></div>
    <div class="kpi"><small>Cuotas</small><b>${deudas.length}</b><span>vencidas o por vencer</span></div></div>
   <div class="cols"><div class="tl">${L.length ? L.map(c => { const A = anotados(f, c.id), ab = S.abierta === c.id, sus = estaSusp(f, c.id); return `<div class="clase ${sus ? 'susp' : ''}" style="--c:${colorTipo(c.tipo)}"><button type="button" class="cab-c" data-abre="${c.id}" aria-expanded="${ab}"><time>${esc(c.hora)}</time><span class="n"><b>${esc(c.tipo)}</b><small>${esc(c.profe || 'Sin profe')}${sus ? ' · SUSPENDIDA' : ''}</small></span>${ocupa(A.length, c.cupo)}</button>
       ${ab ? `<div class="lista">${A.length ? A.map(filaPersona).join('') : '<p class="mut sm">Nadie anotado todavía.</p>'}<div class="acc-c"><button class="btn gh xs" type="button" data-gestion="${c.id}">Cupo, suspender o avisar</button></div></div>` : ''}</div>` }).join('') : '<div class="empty">No hay clases este día.</div>'}</div>
    <div class="tl"><div class="card"><h2>Cuotas para cobrar</h2><div class="mini">${deudas.length ? deudas.slice(0, 8).map(s => `<div><div data-soc="${esc(kTel(s.whatsapp, s.nombre))}" style="cursor:pointer"><b>${esc(s.nombre)}</b><p>${esc(s.plan || '')} · ${estadoSocio(s)[1].toLowerCase()}</p></div>${waNum(s.whatsapp) ? `<a class="btn wa xs" target="_blank" rel="noopener" href="${waA(s.whatsapp, msgCuota(s))}">${ic('wa')}Recordar</a>` : ''}</div>`).join('') : '<p class="mut sm">Nadie debe ni está por vencer.</p>'}</div></div>
     <div class="card"><h2>Últimas reservas de la página</h2><div class="mini">${ult.length ? ult.map(t => `<div data-t="${t.id}" style="cursor:pointer"><div><b>${esc(t.cliente.nombre)}</b><p>${esc(t.servicio)} · ${fCorta(t.fecha)} ${esc(t.hora)}${t.prueba ? ' · prueba' : ''}</p></div><span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div>`).join('') : '<p class="mut sm">Todavía no entraron reservas.</p>'}</div></div></div></div>`;
  $('#dp').onclick = () => { S.dia = sumar(S.dia, -1); S.abierta = null; render() }; $('#dn').onclick = () => { S.dia = sumar(S.dia, 1); S.abierta = null; render() };
  $('#dh').onclick = () => { S.dia = hoy(); S.abierta = null; render() }; $('#dd').onchange = e => { if (e.target.value) { S.dia = e.target.value; S.abierta = null; render() } };
  if ($('#bEj')) $('#bEj').onclick = () => { DB.turnos = DB.turnos.filter(t => !t.ejemplo); DB.socios = SOC().filter(s => !s.ejemplo); DB.cobros = COB().filter(c => !c.ejemplo); DB.consultas = (DB.consultas || []).filter(c => !c.ejemplo); guardar(); toast('Datos de ejemplo borrados'); render() };
  $$('[data-abre]').forEach(b => b.onclick = () => { S.abierta = S.abierta === b.dataset.abre ? '-' : b.dataset.abre; render() });
  $$('[data-gestion]').forEach(b => b.onclick = () => modalClase(f, b.dataset.gestion));
  $$('[data-soc]').forEach(b => b.onclick = () => modalCliente(b.dataset.soc));
  enlazar($('#view'));
}

/* ---------- una clase de un día: cupo, suspender, avisar ---------- */
function modalClase(f, id) {
  const c = CLS().find(x => x.id === id); if (!c) return;
  const A = anotados(f, id), sus = estaSusp(f, id);
  modal(`<h2>${esc(c.tipo)} · ${esc(c.hora)} h</h2><p class="mut sm">${fLarga(f)} · ${esc(c.profe || 'sin profe')} · ${A.length} anotados de ${c.cupo}${sus ? ' · <b>suspendida este día</b>' : ''}</p>
    <div class="frm" style="margin-top:14px"><div class="fl"><label for="gc">Cupo de esta clase (todas las semanas)</label><div style="display:flex;gap:8px"><input id="gc" type="number" min="${A.length}" max="500" value="${c.cupo}" style="max-width:120px"><button class="btn gh" type="button" id="gcg">Guardar cupo</button></div></div></div>
    <div class="mini" style="margin-top:14px">${A.length ? A.map(t => `<div><div><b>${esc(t.cliente.nombre)}</b><p>${esc(t.cliente.whatsapp || '')}${t.prueba ? ' · prueba gratis' : ''}</p></div>${waNum(t.cliente.whatsapp) ? `<a class="btn wa xs" target="_blank" rel="noopener" href="${waA(t.cliente.whatsapp, msgConfG(t))}">${ic('wa')}Escribir</a>` : ''}</div>`).join('') : '<p class="mut sm">Nadie anotado.</p>'}</div>
    <p class="err" id="gerr"></p>
    <div class="mact"><button class="btn bad" type="button" id="gs">${sus ? 'Volver a dar la clase' : 'Suspender este día'}</button><button class="btn gh" type="button" data-cerrar>Cerrar</button><button class="btn" type="button" data-nuevo="${f}" id="gn">${ic('mas')}Anotar a alguien</button></div>`);
  $('#gcg').onclick = () => { const v = Math.round(+$('#gc').value); if (!(v >= 0)) return; if (v < A.length) return $('#gerr').textContent = `Ya hay ${A.length} anotados: el cupo no puede ser menor.`; cerrar(); ajustar('clases', CLS().map(x => x.id === id ? { ...x, cupo: v } : x), 'Cupo actualizado') };
  $('#gs').onclick = () => { const L = suspendidas().filter(s => !(s.fecha === f && s.clase === id) && s.fecha >= hoy()); if (!sus) L.push({ fecha: f, clase: id }); cerrar(); ajustar('turnos', { ...((DB.ajustes || {}).turnos || {}), suspendidas: L }, sus ? 'La clase vuelve a darse' : 'Clase suspendida ese día'); if (!sus) avisarAfectados() };
  $('#gn').onclick = () => modalTurno(null, f, id);
}

/* ---------- Semana ---------- */
function vSemana() {
  const l = S.semana, DS = [0, 1, 2, 3, 4, 5, 6].map(i => sumar(l, i)).filter(f => CLS().some(c => c.dia === dowDe(f)));
  const tot = DS.reduce((a, f) => a + clasesDe(f).filter(c => !estaSusp(f, c.id)).reduce((x, c) => x + c.cupo, 0), 0), res = DS.reduce((a, f) => a + clasesDe(f).reduce((x, c) => x + anotados(f, c.id).length, 0), 0);
  $('#view').innerHTML = cab('Semana de clases', `Del ${fCorta(l)} al ${fCorta(sumar(l, 6))} · ${res} reservas, ${tot ? Math.round(res / tot * 100) : 0}% de ocupación. Tocá una clase para ver quiénes van.`) +
    `<div class="daynav"><button class="ico" type="button" id="sp" aria-label="Semana anterior">‹</button><button class="btn gh xs" type="button" id="sh">Esta semana</button><button class="ico" type="button" id="sn" aria-label="Semana siguiente">›</button></div>
    <div class="semg" style="--n:${DS.length || 1}">${DS.map(f => `<section class="${f === hoy() ? 'hoy' : ''}"><h3>${fCorta(f)}</h3>${cerradas().includes(f) ? '<p class="mut sm">Cerrado</p>' : clasesDe(f).map(c => `<button type="button" class="celda-c ${estaSusp(f, c.id) ? 'susp' : ''}" style="--c:${colorTipo(c.tipo)}" data-cf="${f}|${c.id}"><time>${esc(c.hora)}</time><b>${esc(c.tipo)}</b><small>${esc(c.profe || '')}</small>${ocupa(anotados(f, c.id).length, c.cupo)}</button>`).join('')}</section>`).join('') || '<div class="empty">Todavía no cargaste clases: Ajustes → Clases.</div>'}</div>`;
  $('#sp').onclick = () => { S.semana = sumar(S.semana, -7); render() }; $('#sn').onclick = () => { S.semana = sumar(S.semana, 7); render() }; $('#sh').onclick = () => { S.semana = lunes(hoy()); render() };
  $$('[data-cf]').forEach(b => b.onclick = () => modalClase(...b.dataset.cf.split('|')));
}

/* ---------- Reservas ---------- */
function vTurnos() {
  const h = hoy(), q = S.q.trim().toLowerCase();
  if (!['proximos', 'hoy', 'pruebas', 'pasados', 'cancelados', 'todos'].includes(S.filtro)) S.filtro = 'proximos';
  const F = { proximos: t => t.estado === 'reservado' && t.fecha >= h, hoy: t => t.fecha === h, pruebas: t => t.prueba && t.estado !== 'cancelado', pasados: t => t.fecha < h && t.estado !== 'cancelado', cancelados: t => t.estado === 'cancelado', todos: () => true };
  let L = DB.turnos.filter(F[S.filtro]).filter(t => !q || [t.cliente.nombre, t.cliente.whatsapp, t.servicio, t.profesional].join(' ').toLowerCase().includes(q));
  L.sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora) * (['proximos', 'hoy', 'pruebas'].includes(S.filtro) ? 1 : -1));
  const total = L.length; L = L.slice(0, 200);
  $('#view').innerHTML = cab('Reservas', 'Buscá, editá o cancelá cualquier lugar reservado.', `<button class="btn" type="button" data-nuevo="${h}">${ic('mas')}Anotar a alguien</button>`) +
    `<div class="chips">${[['proximos', 'Próximas'], ['hoy', 'Hoy'], ['pruebas', 'Pruebas gratis'], ['pasados', 'Pasadas'], ['cancelados', 'Canceladas'], ['todos', 'Todas']].map(([k, l]) => `<button class="chip ${S.filtro === k ? 'on' : ''}" type="button" data-f="${k}">${l}</button>`).join('')}</div>
    <div class="bar2"><input class="search" id="q" placeholder="Buscar por nombre, teléfono, clase o profe" value="${esc(S.q)}"><span class="mut sm" style="margin-bottom:14px">${total} reserva${total === 1 ? '' : 's'}${total > 200 ? ' · se muestran 200' : ''}</span></div>
    <div class="rows">${L.length ? L.map(t => `<div class="rw" data-t="${t.id}"><div class="f">${fCorta(t.fecha)} <small>· ${esc(t.hora)}</small></div><div class="c">${esc(t.cliente.nombre)}<small>${esc(t.servicio)}${t.profesional ? ' · ' + esc(t.profesional) : ''}</small></div><div class="c2">${esc(t.cliente.whatsapp || '')}</div><div class="r">${t.prueba ? '<span class="pill prueba">Prueba</span>' : ''}<span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div></div>`).join('') : '<div class="empty">No hay reservas con ese filtro.</div>'}</div>`;
  $$('[data-f]').forEach(b => b.onclick = () => { S.filtro = b.dataset.f; render() });
  const qi = $('#q'); let tq; qi.oninput = () => { clearTimeout(tq); tq = setTimeout(() => { S.q = qi.value; const p = qi.selectionStart; vTurnos(); const n = $('#q'); n.focus(); n.setSelectionRange(p, p) }, 120) };
  enlazar($('#view'));
}

/* ventana para anotar a alguien o editar una reserva */
function modalTurno(t, fechaNueva, claseId) {
  const nuevo = !t, x = t || { fecha: fechaNueva || hoy(), clase: claseId || '', cliente: { nombre: '', whatsapp: '' }, estado: 'reservado', nota: '' };
  const opciones = (f, sel) => clasesDe(f).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.hora)} · ${esc(c.tipo)} (${anotados(f, c.id).length}/${c.cupo})</option>`).join('') || '<option value="">No hay clases ese día</option>';
  const gente = [...new Map([...SOC().map(s => [s.nombre, s.whatsapp]), ...DB.turnos.map(y => [y.cliente.nombre, y.cliente.whatsapp])]).entries()];
  modal(`<h2>${nuevo ? 'Anotar a alguien' : 'Reserva de ' + esc(x.cliente.nombre || '')}</h2>
    <div class="frm" style="margin-top:14px"><div class="row2"><div class="fl"><label for="mf">Día</label><input id="mf" type="date" value="${x.fecha}"></div><div class="fl"><label for="ms">Clase</label><select id="ms">${opciones(x.fecha, x.clase)}</select></div></div>
    <div class="row2"><div class="fl"><label for="mn">Nombre</label><input id="mn" value="${esc(x.cliente.nombre)}" list="gente" autocomplete="off"><datalist id="gente">${gente.map(([n]) => `<option value="${esc(n)}">`).join('')}</datalist></div><div class="fl"><label for="mw">WhatsApp</label><input id="mw" inputmode="tel" value="${esc(x.cliente.whatsapp)}" placeholder="11 2345 6789"></div></div>
    <label class="chk"><input type="checkbox" id="mpb" ${x.prueba ? 'checked' : ''}> Es una clase de prueba gratis</label>
    ${nuevo ? '' : `<div class="fl"><label for="me">Estado</label><select id="me">${Object.entries(ESTADO).map(([k, l]) => `<option value="${k}" ${k === x.estado ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`}
    <div class="fl"><label for="mnt">Nota</label><input id="mnt" value="${esc(x.nota || '')}" placeholder="Ej: vuelve de una lesión"></div></div>
    <p class="err" id="merr"></p>
    <div class="mact">${!nuevo && waNum(x.cliente.whatsapp) ? `<a class="btn wa" target="_blank" rel="noopener" href="${waA(x.cliente.whatsapp, msgConfG(x))}">${ic('wa')}Confirmar</a>` : ''}${!nuevo && x.estado !== 'cancelado' ? '<button class="btn bad" type="button" id="mc">Cancelar reserva</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cerrar</button><button class="btn" type="button" id="mg">${nuevo ? 'Anotar' : 'Guardar cambios'}</button></div>`);
  $('#mf').onchange = () => { $('#ms').innerHTML = opciones($('#mf').value, $('#ms').value) };
  $('#mn').onchange = () => { const g = gente.find(([n]) => n === $('#mn').value); if (g && !$('#mw').value) $('#mw').value = g[1] || '' };
  if ($('#mc')) $('#mc').onclick = () => { t.estado = 'cancelado'; guardar(); cerrar(); toast('Reserva cancelada: se liberó el lugar'); render() };
  $('#mg').onclick = () => {
    const f = $('#mf').value, c = CLS().find(y => y.id === $('#ms').value), nom = $('#mn').value.trim(), est = $('#me') ? $('#me').value : 'reservado';
    if (!f || !c) return $('#merr').textContent = 'Elegí un día con clases.';
    if (!nom) return $('#merr').textContent = 'Poné el nombre.';
    if (est !== 'cancelado' && anotados(f, c.id).filter(y => !t || y.id !== t.id).length >= c.cupo) return $('#merr').textContent = `La clase está completa (${c.cupo}). Subí el cupo si querés sumar a alguien más.`;
    const datos = { fecha: f, hora: c.hora, dur: c.min, clase: c.id, servicio: c.tipo, profesional: c.profe || null, precio: null, cliente: { nombre: nom, whatsapp: $('#mw').value.trim() }, prueba: $('#mpb').checked || undefined, nota: $('#mnt').value.trim(), estado: est };
    if (nuevo) { AG.nuevoTurno(DB, { ...datos, origen: 'panel' }); toast('Anotado') } else { Object.assign(t, datos); delete t.ejemplo; toast('Cambios guardados') }
    guardar(); cerrar(); S.dia = f; S.abierta = c.id; render();
  };
}

/* ---------- Socios ---------- */
function clientes() {
  const M = new Map();
  SOC().forEach(s => M.set(kTel(s.whatsapp, s.nombre), { k: kTel(s.whatsapp, s.nombre), nombre: s.nombre, tel: s.whatsapp, socio: s, ts: [] }));
  DB.turnos.forEach(t => { const k = kTel(t.cliente.whatsapp, t.cliente.nombre); if (!M.has(k)) M.set(k, { k, nombre: t.cliente.nombre, tel: t.cliente.whatsapp, socio: null, ts: [] }); M.get(k).ts.push(t) });
  return [...M.values()].map(c => { const ts = c.ts.sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)); return { ...c, ts, vino: ts.filter(t => t.estado === 'asistio').length, faltas: ts.filter(t => t.estado === 'ausente').length, prueba: ts.some(t => t.prueba), ultimo: ts.find(t => t.estado === 'asistio'), proximo: [...ts].reverse().find(t => t.estado === 'reservado' && t.fecha >= hoy()) } }).sort((a, b) => a.nombre.localeCompare(b.nombre));
}
function vClientes() {
  const q = S.cq.trim().toLowerCase(), T = clientes(); S.fs = S.fs || 'socios';
  const F = { socios: c => c.socio, aldia: c => c.socio && estadoSocio(c.socio)[0] === 'aldia', porv: c => c.socio && estadoSocio(c.socio)[0] === 'porv', venc: c => c.socio && estadoSocio(c.socio)[0] === 'venc', interesados: c => !c.socio };
  const L = T.filter(F[S.fs]).filter(c => !q || (c.nombre + ' ' + c.tel).toLowerCase().includes(q));
  $('#view').innerHTML = cab('Socios', 'Cada persona con su plan, su vencimiento y las clases a las que fue.', `<button class="btn" type="button" id="bNs">${ic('mas')}Nuevo socio</button>`) +
    `<div class="chips">${[['socios', 'Todos los socios'], ['aldia', 'Al día'], ['porv', 'Por vencer'], ['venc', 'Vencidos'], ['interesados', 'Interesados']].map(([k, l]) => `<button class="chip ${S.fs === k ? 'on' : ''}" type="button" data-fs="${k}">${l} (${T.filter(F[k]).length})</button>`).join('')}</div>
    <div class="bar2"><input class="search" id="cq" placeholder="Buscar por nombre o teléfono" value="${esc(S.cq)}"></div>
    <div class="rows">${L.length ? L.slice(0, 200).map(c => `<div class="rw" data-c="${esc(c.k)}"><div class="f">${esc(c.nombre)}<br><small>${esc(c.tel || 'sin teléfono')}</small></div><div class="c">${c.socio ? esc(c.socio.plan || 'Sin plan') : c.prueba ? 'Probó una clase' : 'Reservó una clase'}<small>${c.vino} vino · ${c.faltas} falt${c.faltas === 1 ? 'a' : 'as'}</small></div><div class="c2">${c.proximo ? 'Próxima: ' + fCorta(c.proximo.fecha) + ' ' + c.proximo.hora : c.ultimo ? 'Última: ' + fCorta(c.ultimo.fecha) : ''}</div><div class="r">${c.socio ? pill(c.socio) : '<span class="pill">Sin plan</span>'}</div></div>`).join('') : '<div class="empty">No hay nadie en esta lista.</div>'}</div>`;
  const qi = $('#cq'); let tq; qi.oninput = () => { clearTimeout(tq); tq = setTimeout(() => { S.cq = qi.value; const p = qi.selectionStart; vClientes(); const n = $('#cq'); n.focus(); n.setSelectionRange(p, p) }, 120) };
  $$('[data-fs]').forEach(b => b.onclick = () => { S.fs = b.dataset.fs; render() });
  $$('[data-c]').forEach(el => el.onclick = () => modalCliente(el.dataset.c));
  $('#bNs').onclick = () => modalCliente(null);
}
function modalCliente(k) {
  const c = k ? clientes().find(x => x.k === k) : null; if (k && !c) return;
  const s = c && c.socio, pl0 = (PLS()[0] || {}).nombre || '', x = s || { nombre: c ? c.nombre : '', whatsapp: c ? c.tel : '', plan: pl0, periodo: 'mensual', vence: mesesDespues(hoy(), 1) };
  const H = s ? cobrosDe(s) : [];
  const medios = id => `<select id="${id}"><option>Efectivo</option><option>Transferencia</option></select>`;
  modal(`<h2>${c ? esc(c.nombre) : 'Nuevo socio'}</h2>${c ? `<p class="mut sm">${c.vino} clases a las que vino · ${c.faltas} faltas${s && s.alta ? ' · socio desde el ' + fCorta(s.alta) : ' · todavía no es socio'}</p>` : ''}
    <div class="frm" style="margin-top:14px"><div class="row2"><div class="fl"><label for="sn">Nombre</label><input id="sn" value="${esc(x.nombre)}"></div><div class="fl"><label for="sw">WhatsApp</label><input id="sw" inputmode="tel" value="${esc(x.whatsapp || '')}" placeholder="11 2345 6789"></div></div>
    <div class="row2"><div class="fl"><label for="sp">Plan</label><select id="sp">${PLS().map(p => `<option ${p.nombre === x.plan ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}${x.plan && !planDe(x.plan) ? `<option selected>${esc(x.plan)}</option>` : ''}</select></div><div class="fl"><label for="spe">Paga</label><select id="spe">${Gym.PERIODOS.map(p => `<option value="${p[0]}" ${p[0] === x.periodo ? 'selected' : ''}>${p[1]}</option>`).join('')}</select></div></div>
    <div id="scambio" class="cambio" hidden></div>
    <div class="row2"><div class="fl"><label for="sv">La cuota vence el</label><input id="sv" type="date" value="${x.vence || ''}"></div><div class="fl"><label>Estado</label><p>${s ? pill(s) : '<span class="pill">Sin plan</span>'}</p></div></div>
    <div class="caja"><div class="row2"><div class="fl"><label for="smo">${s ? 'Si paga ahora, cobrás' : 'Primera cuota'}</label><input id="smo" inputmode="numeric"></div><div class="fl"><label for="sme">Cómo paga</label>${medios('sme')}</div></div>${s ? '' : '<label class="chk"><input type="checkbox" id="spya" checked> Ya me pagó: anotarlo en la caja</label>'}</div>
    <div class="fl"><label for="cn">Nota (solo la ves vos)</label><textarea id="cn" rows="2" placeholder="Ej: apto médico presentado, rodilla operada…">${esc((DB.notas || {})[k] || '')}</textarea></div></div>
    <p class="err" id="serr"></p>
    ${H.length ? `<h3 style="font-size:1.15rem;margin:14px 0 6px">Pagos</h3><div class="mini" id="spagos">${H.slice(0, 12).map((p, i) => `<div><div><b>${precio(p.monto)} · ${esc(p.medio)}</b><p>${fCorta(p.fecha)} · ${esc(p.concepto)} · ${esc(p.plan)} · cubre hasta el ${fCorta(p.hasta)}</p></div>${i === 0 ? '<button class="btn gh xs" type="button" id="sanu">Anular</button>' : ''}</div>`).join('')}</div>` : ''}
    ${c && c.ts.length ? `<h3 style="font-size:1.15rem;margin:14px 0 6px">Historial de clases</h3><div class="mini">${c.ts.slice(0, 20).map(t => `<div><div><b>${fCorta(t.fecha)} · ${esc(t.hora)}</b><p>${esc(t.servicio)}${t.prueba ? ' · prueba' : ''}</p></div><span class="pill ${t.estado}">${ESTADO[t.estado]}</span></div>`).join('')}</div>` : ''}
    <div class="mact">${c && waNum(c.tel) ? `<a class="btn wa" target="_blank" rel="noopener" href="${waA(c.tel, s && estadoSocio(s)[0] !== 'aldia' ? msgCuota(s) : '')}">${ic('wa')}Escribirle</a>` : ''}${s ? '<button class="btn bad" type="button" id="sb">Dar de baja</button><button class="btn ok" type="button" id="spg">Registrar pago</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cerrar</button><button class="btn" type="button" id="sg">${s ? 'Guardar' : 'Hacer socio'}</button></div>`);
  const nota = nk => { DB.notas = DB.notas || {}; const v = $('#cn').value.trim(); if (v) DB.notas[nk] = v; else delete DB.notas[nk] };
  const cambia = () => !!s && ($('#sp').value !== s.plan || $('#spe').value !== s.periodo);
  const desdeHoy = () => cambia() && $('#scambio input[value="hoy"]') && $('#scambio input[value="hoy"]').checked;
  const pintar = () => {
    const plan = $('#sp').value, per = $('#spe').value, box = $('#scambio');
    $('#smo').value = valorDe(plan, per);
    if (!s) { $('#sv').value = mesesDespues(hoy(), meses(per)); return }
    if (!cambia()) { box.hidden = true; box.innerHTML = ''; $('#sg').textContent = 'Guardar'; return }
    const q = cuentaCambio(s, plan, per), antes = cuotaDe(s), nuevo = planDe(plan) ? Gym.precioPlan(planDe(plan), per).porMes : 0;
    box.hidden = false; $('#sg').textContent = 'Cambiar de plan';
    box.innerHTML = `<p><b>Cambio de plan:</b> ${esc(s.plan)} ${nomPer(s.periodo).toLowerCase()} (${precio(antes)} por mes) → ${esc(plan)} ${nomPer(per).toLowerCase()} (${precio(nuevo)} por mes)</p>
      <label class="chk"><input type="radio" name="scu" value="prox" checked> <span><b>Desde la próxima cuota</b>${s.vence && s.vence > hoy() ? ` (${fCorta(s.vence)})` : ''}. Hoy no se cobra nada.</span></label>
      <label class="chk"><input type="radio" name="scu" value="hoy"> <span><b>Desde hoy.</b> ${q.saldo.dias ? `Le quedan ${q.saldo.dias} días ya pagos (${precio(q.saldo.monto)} a favor). ` : ''}${q.pagar ? `Paga <b>${precio(q.pagar)}</b>` : 'No paga nada'}${q.extra ? ` y se le suman ${q.extra} días` : ''}. Vence el ${fCorta(q.vence)}.</span></label>`;
    $$('#scambio input').forEach(r => r.onchange = () => { $('#smo').value = desdeHoy() ? cuentaCambio(s, plan, per).pagar : valorDe(plan, per) });
  };
  $('#sp').onchange = pintar; $('#spe').onchange = pintar; pintar(); if (!s) $('#sv').value = x.vence;
  $('#sg').onclick = () => {
    const n = $('#sn').value.trim(), w = $('#sw').value.trim(); if (!n) return $('#serr').textContent = 'Poné el nombre.';
    const datos = { nombre: n, whatsapp: w, plan: $('#sp').value, periodo: $('#spe').value, vence: $('#sv').value };
    if (!s && SOC().some(y => kTel(y.whatsapp, y.nombre) === kTel(w, n))) return $('#serr').textContent = 'Ya hay un socio con ese WhatsApp.';
    let aviso = s ? 'Socio guardado' : 'Socio agregado';
    if (!s) {
      const nuevo = { id: 's' + (DB.nextId++), alta: hoy(), ...datos }; SOC().push(nuevo);
      if ($('#spya').checked && leerPlata($('#smo').value)) { anotarCobro(nuevo, { monto: leerPlata($('#smo').value), valor: valorDe(nuevo.plan, nuevo.periodo), medio: $('#sme').value, concepto: 'Primera cuota', desde: hoy(), hasta: nuevo.vence }); aviso = 'Socio agregado y pago anotado' }
    } else if (desdeHoy()) {
      const q = cuentaCambio(s, datos.plan, datos.periodo), antes = { plan: s.plan, periodo: s.periodo, vence: s.vence };
      Object.assign(s, datos, { vence: q.vence }); delete s.ejemplo;
      anotarCobro(s, { monto: q.pagar ? leerPlata($('#smo').value) : 0, valor: q.total + (q.extra ? q.saldo.monto - q.total : 0), medio: q.pagar ? $('#sme').value : 'Saldo a favor', concepto: 'Cambio de plan', desde: hoy(), hasta: q.vence, antes });
      aviso = 'Plan cambiado: vence el ' + fCorta(q.vence);
    } else {
      if (cambia()) aviso = 'Plan cambiado: se cobra desde la próxima cuota';
      Object.assign(s, datos); delete s.ejemplo;
    }
    nota(kTel(w, n)); guardar(); cerrar(); toast(aviso); render();
  };
  if ($('#sb')) $('#sb').onclick = () => { DB.socios = SOC().filter(y => y !== s); guardar(); cerrar(); toast('Socio dado de baja (sus pagos y su historial quedan)'); render() };
  if ($('#spg')) $('#spg').onclick = () => {
    const antes = { plan: s.plan, periodo: s.periodo, vence: s.vence }, desde = s.vence && s.vence > hoy() ? s.vence : hoy(), monto = desdeHoy() ? valorDe($('#sp').value, $('#spe').value) : leerPlata($('#smo').value);
    if (!monto) return $('#serr').textContent = 'Poné cuánto te pagó.';
    s.plan = $('#sp').value; s.periodo = $('#spe').value; s.vence = mesesDespues(desde, meses(s.periodo)); delete s.ejemplo;
    anotarCobro(s, { monto, valor: valorDe(s.plan, s.periodo) || monto, medio: $('#sme').value, concepto: 'Cuota ' + nomPer(s.periodo).toLowerCase(), desde, hasta: s.vence, antes });
    nota(k); guardar(); cerrar(); toast('Pago anotado: vence el ' + fCorta(s.vence)); render();
  };
  if ($('#sanu')) $('#sanu').onclick = () => {
    const p = H[0]; DB.cobros = COB().filter(y => y.id !== p.id);
    if (p.antes) Object.assign(s, p.antes); else s.vence = p.desde;
    guardar(); cerrar(); toast('Pago anulado: volvió como estaba antes'); render(); modalCliente(k);
  };
}

/* ---------- Reporte mensual (todo sale de lo que cargó el dueño) ---------- */
function vReporte() {
  const [a, m] = S.mes.split('-').map(Number), H = hoy(); S.rsem = S.rsem || 2;
  const mesNom = Gym.cap(MN[m - 1]) + ' ' + a, mesPrev = iso(new Date(a, m - 2, 1)).slice(0, 7), pc = (x, y) => y ? Math.round(x / y * 100) : 0;
  const fechas = ym => { const [y, mm] = ym.split('-').map(Number), dim = new Date(y, mm, 0).getDate(); return Array.from({ length: dim }, (_, i) => ym + '-' + String(i + 1).padStart(2, '0')).filter(f => f <= H) };
  const stats = (ym, tope = 31) => {
    const L = DB.turnos.filter(t => t.fecha.startsWith(ym) && t.fecha <= H && +t.fecha.slice(8) <= tope), act = L.filter(t => t.estado !== 'cancelado'), vino = act.filter(t => t.estado === 'asistio').length, falta = act.filter(t => t.estado === 'ausente').length;
    const porClase = new Map();
    fechas(ym).forEach(f => clasesDe(f).forEach(c => { if (estaSusp(f, c.id)) return; const o = porClase.get(c.id) || { c, lugares: 0, usados: 0 }; o.lugares += c.cupo; o.usados += anotados(f, c.id).length; porClase.set(c.id, o) }));
    const CS = [...porClase.values()], lugares = CS.reduce((x, o) => x + o.lugares, 0), usados = CS.reduce((x, o) => x + o.usados, 0);
    const pruebas = act.filter(t => t.prueba), conv = pruebas.filter(t => SOC().some(s => kTel(s.whatsapp, s.nombre) === kTel(t.cliente.whatsapp, t.cliente.nombre))).length;
    return { L, act, vino, falta, canc: L.length - act.length, CS, ocup: pc(usados, lugares), pruebas: pruebas.length, conv, altas: SOC().filter(s => String(s.alta || '').startsWith(ym)).length };
  };
  /* si el mes está en curso, se compara contra los mismos días del anterior */
  const A = stats(S.mes), P = stats(mesPrev, S.mes === H.slice(0, 7) ? +H.slice(8) : 31);
  const dl = (x, y) => { if (!y) return '<span class="dl eq">sin datos del mes anterior</span>'; const p = Math.round((x - y) / y * 100); return !p ? '<span class="dl eq">igual que el mes anterior</span>' : `<span class="dl ${p > 0 ? 'up' : 'dn'}">${p > 0 ? '▲' : '▼'} ${Math.abs(p)}% vs mes anterior</span>` };
  const barras = (G, tx) => `<div class="bars">${G.length ? G.map(o => `<div class="b ${o.cl || ''}"><b>${esc(o.k)}</b><span>${tx(o)}</span><i><em style="width:${o.w}%"></em></i></div>`).join('') : '<p class="mut sm">Sin datos este mes.</p>'}</div>`;
  const grupo = key => { const g = {}; A.act.forEach(t => { const k = key(t) || 'Sin asignar'; g[k] = (g[k] || 0) + 1 }); const E = Object.entries(g).sort((x, y) => y[1] - x[1]), mx = Math.max(1, ...E.map(e => e[1])); return E.map(([k, n]) => ({ k, n, w: Math.max(3, n / mx * 100) })) };
  const clasesO = A.CS.map(o => ({ k: `${nomDia(o.c.dia)} ${o.c.hora} · ${o.c.tipo}`, p: pc(o.usados, o.lugares) })).sort((x, y) => y.p - x.p).map(o => ({ ...o, w: Math.max(o.p ? 3 : 0, o.p) }));
  const llenas = clasesO.slice(0, 5), flojas = [...clasesO].reverse().slice(0, 5).map(o => ({ ...o, cl: 'hueco' }));
  const activos = SOC().filter(s => !s.vence || s.vence >= H), vencidos = SOC().filter(s => s.vence && s.vence < H);
  const ingreso = activos.reduce((x, s) => x + cuotaDe(s), 0);
  const planes = PLS().map(p => ({ k: p.nombre, n: activos.filter(s => s.plan === p.nombre).length })).sort((x, y) => y.n - x.n), pmx = Math.max(1, ...planes.map(o => o.n));
  const caja = COB().filter(c => c.fecha.startsWith(S.mes)), cajaPrev = COB().filter(c => c.fecha.startsWith(mesPrev) && (S.mes !== H.slice(0, 7) || +c.fecha.slice(8) <= +H.slice(8)));
  const cobrado = sumaCobros(caja), porMedio = m => sumaCobros(caja.filter(c => c.medio === m));
  const porPlan = [...new Set(caja.filter(c => c.monto).map(c => c.plan))].map(k => ({ k, n: sumaCobros(caja.filter(c => c.plan === k)) })).sort((x, y) => y.n - x.n), cmx = Math.max(1, ...porPlan.map(o => o.n));
  const csvCaja = () => '﻿' + [['Fecha', 'Socio', 'Plan', 'Paga', 'Concepto', 'Monto', 'Medio', 'Cubre hasta'], ...[...caja].sort((x, y) => x.fecha.localeCompare(y.fecha)).map(c => [c.fecha, c.nombre, c.plan, nomPer(c.periodo), c.concepto, c.monto, c.medio, c.hasta])].map(r => r.map(v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const corte = sumar(H, -7 * S.rsem);
  const idos = clientes().filter(c => c.socio && c.ultimo && !c.proximo && c.ultimo.fecha <= corte).sort((x, y) => x.ultimo.fecha.localeCompare(y.ultimo.fecha));
  const resumen = [`Reporte de ${nombre} — ${mesNom}`, `Reservas: ${A.act.length}`, `Ocupación de las clases: ${A.ocup}%`, `Asistencia: ${pc(A.vino, A.vino + A.falta)}%`, `Pruebas gratis: ${A.pruebas} (${A.conv} ya son socios)`, `Socios al día: ${activos.length} · cuotas vencidas: ${vencidos.length}`, `Cobrado en el mes: ${precio(cobrado)}`, `Ingreso mensual por cuotas (según los planes cargados): ${precio(ingreso)}`, llenas[0] ? `Clase más llena: ${llenas[0].k} (${llenas[0].p}%)` : ''].filter(Boolean).join('\n');
  const csv = () => '﻿' + [['Fecha', 'Hora', 'Clase', 'Profe', 'Nombre', 'WhatsApp', 'Prueba', 'Estado'], ...DB.turnos.filter(t => t.fecha.startsWith(S.mes)).sort((x, y) => (x.fecha + x.hora).localeCompare(y.fecha + y.hora)).map(t => [t.fecha, t.hora, t.servicio, t.profesional || '', t.cliente.nombre, t.cliente.whatsapp, t.prueba ? 'Sí' : '', ESTADO[t.estado]])].map(r => r.map(v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`).join(';')).join('\r\n');
  $('#view').innerHTML = cab('Reporte mensual', 'Calculado con tus clases, reservas, socios y planes.', `<button class="btn gh" type="button" id="rxl">Clases para Excel</button><button class="btn gh" type="button" id="rxc">Caja para Excel</button><a class="btn wa" target="_blank" rel="noopener" id="rwa" href="https://wa.me/?text=${encodeURIComponent(resumen)}">${ic('wa')}Mandar resumen</a>`) +
    `<div class="daynav"><button class="ico" type="button" id="mp" aria-label="Mes anterior">‹</button><b style="min-width:150px;text-align:center">${mesNom}</b><button class="ico" type="button" id="mn" aria-label="Mes siguiente">›</button></div>
    <div class="kpis"><div class="kpi"><small>Reservas</small><b>${A.act.length}</b>${dl(A.act.length, P.act.length)}</div><div class="kpi"><small>Ocupación</small><b>${A.ocup}%</b><span>de los lugares ofrecidos</span></div><div class="kpi"><small>Asistencia</small><b>${pc(A.vino, A.vino + A.falta)}%</b><span>${A.falta} faltas · ${A.canc} canceladas</span></div><div class="kpi"><small>Pruebas gratis</small><b>${A.pruebas}</b><span>${A.conv} ya son socios</span></div></div>
    <div class="kpis"><div class="kpi"><small>Socios al día</small><b>${activos.length}</b><span>${A.altas} alta${A.altas === 1 ? '' : 's'} este mes</span></div><div class="kpi"><small>Cuotas por mes</small><b>${precio(ingreso)}</b><span>según el plan de cada socio</span></div><div class="kpi"><small>Vencidas</small><b>${vencidos.length}</b><span>${precio(vencidos.reduce((x, s) => x + cuotaDe(s), 0))} por cobrar</span></div></div>
    <div class="kpis"><div class="kpi"><small>Cobrado en ${mesNom.split(' ')[0].toLowerCase()}</small><b id="rcob">${precio(cobrado)}</b>${dl(cobrado, sumaCobros(cajaPrev))}</div><div class="kpi"><small>En efectivo</small><b>${precio(porMedio('Efectivo'))}</b><span>para el arqueo</span></div><div class="kpi"><small>Por transferencia</small><b>${precio(porMedio('Transferencia'))}</b><span>${caja.filter(c => c.monto).length} pago${caja.filter(c => c.monto).length === 1 ? '' : 's'} en total</span></div></div>
    <div class="repg"><div class="card"><h2>Cobrado por plan</h2>${barras(porPlan.map(o => ({ ...o, w: Math.max(3, o.n / cmx * 100) })), o => precio(o.n))}</div><div class="card"><h2>Clases más llenas</h2>${barras(llenas, o => o.p + '% ocupada')}</div><div class="card"><h2>Con lugar de sobra</h2>${barras(flojas, o => o.p + '% ocupada')}</div>
      <div class="card"><h2>Por actividad</h2>${barras(grupo(t => t.servicio), o => o.n + ' reservas')}</div><div class="card"><h2>Por profe</h2>${barras(grupo(t => t.profesional), o => o.n + ' reservas')}</div>
      <div class="card"><h2>Socios por plan</h2>${barras(planes.map(o => ({ ...o, w: o.n ? Math.max(3, o.n / pmx * 100) : 0 })), o => o.n + (o.n === 1 ? ' socio' : ' socios'))}</div>
      <div class="card"><h2>Dejaron de venir</h2><div class="chips">${[2, 3, 4, 8].map(n => `<button class="chip ${S.rsem === n ? 'on' : ''}" type="button" data-rsem="${n}">${n} semanas</button>`).join('')}</div><div class="mini">${idos.length ? idos.slice(0, 10).map(c => `<div><div><b>${esc(c.nombre)}</b><p>Última clase: ${fCorta(c.ultimo.fecha)}</p></div>${waNum(c.tel) ? `<a class="btn wa xs" target="_blank" rel="noopener" href="${waA(c.tel, `Hola ${c.nombre.split(' ')[0]}! Hace unos días que no te vemos por ${nombre}. ¿Todo bien? Cuando quieras te guardamos un lugar.`)}">${ic('wa')}Escribirle</a>` : ''}</div>`).join('') : '<p class="mut sm">Ningún socio desapareció.</p>'}</div></div></div>`;
  const mover = n => { S.mes = iso(new Date(a, m - 1 + n, 1)).slice(0, 7); render() };
  $('#mp').onclick = () => mover(-1); $('#mn').onclick = () => mover(1);
  $$('[data-rsem]').forEach(b => b.onclick = () => { S.rsem = +b.dataset.rsem; render() });
  const bajar = (txt, nom) => { const u = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = nom; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500); toast('Listo: se abre con Excel') };
  $('#rxc').onclick = () => bajar(csvCaja(), `caja-${S.mes}.csv`);
  $('#rxl').onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = `reporte-${S.mes}.csv`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500); toast('Listo: se abre con Excel') };
}

/* ---------- Configuración ---------- */
function vConfig() {
  const sub = [['clases', 'Clases y cupos'], ['actividades', 'Actividades'], ['planes', 'Planes y precios'], ['equipo', 'Profes'], ['horarios', 'Horarios y feriados'], ['negocio', 'Negocio'], ['contenido', 'Textos, fotos y secciones']];
  if (!sub.some(x => x[0] === S.cfg)) S.cfg = 'clases';
  $('#view').innerHTML = cab('Configuración', 'Los cambios se ven en la página al instante.') + `<div class="sub chips">${sub.map(([k, l]) => `<button class="chip ${S.cfg === k ? 'on' : ''}" type="button" data-cfg="${k}">${l}</button>`).join('')}</div><div id="cfg"></div>`;
  $$('[data-cfg]').forEach(b => b.onclick = () => { S.cfg = b.dataset.cfg; render() });
  ({ clases: cfgClases, actividades: cfgActividades, planes: cfgPlanes, equipo: cfgEquipo, horarios: cfgHorarios, negocio: cfgNegocio, contenido: cfgContenido })[S.cfg]();
}
function cfgClases() {
  const L = CLS(), DS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];
  $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Grilla semanal</h2><button class="btn" type="button" id="cla">${ic('mas')}Crear clase</button></div>
    ${DS.filter(d => L.some(c => c.dia === d)).map(d => `<h3 class="gr">${nomDia(d)}</h3><div class="srvs">${L.filter(c => c.dia === d).sort((a, b) => aMin(a.hora) - aMin(b.hora)).map(c => `<button class="srv" type="button" data-ec="${c.id}"><i style="background:${colorTipo(c.tipo)}"></i><span><b>${esc(c.hora)} · ${esc(c.tipo)}</b><small>${esc(c.profe || 'Sin profe')} · ${c.min} min</small></span><em>${c.cupo} lugares</em></button>`).join('')}</div>`).join('') || '<p class="mut sm">Todavía no hay clases.</p>'}
    <p class="mut sm" style="margin:12px 0 0">Tocá una clase para cambiar el día, la hora, el profe o el cupo.</p></div>`;
  const editar = id => {
    const c = L.find(x => x.id === id) || { dia: 'lun', hora: '19:00', tipo: (SV()[0] || {}).nombre || '', profe: (PRS()[0] || {}).nombre || '', cupo: 12, min: 60 };
    modal(`<h2>${id ? 'Editar clase' : 'Nueva clase'}</h2><div class="frm" style="margin-top:14px">
      <div class="row2"><div class="fl"><label for="kd">Día</label><select id="kd">${DS.map(d => `<option value="${d}" ${d === c.dia ? 'selected' : ''}>${nomDia(d)}</option>`).join('')}</select></div><div class="fl"><label for="kh">Hora</label><input id="kh" type="time" step="300" value="${c.hora}"></div></div>
      <div class="row2"><div class="fl"><label for="kt">Actividad</label><select id="kt">${SV().map(s => `<option ${s.nombre === c.tipo ? 'selected' : ''}>${esc(s.nombre)}</option>`).join('')}</select></div><div class="fl"><label for="kp">Profe</label><select id="kp"><option value="">Sin profe</option>${PRS().map(p => `<option ${p.nombre === c.profe ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}</select></div></div>
      <div class="row2"><div class="fl"><label for="kc">Cupo (lugares)</label><input id="kc" type="number" min="1" max="500" value="${c.cupo}"></div><div class="fl"><label for="km">Dura (minutos)</label><input id="km" type="number" min="10" step="5" value="${c.min}"></div></div></div>
      <p class="err" id="kerr"></p><div class="mact">${id ? '<button class="btn bad" type="button" id="kb">Borrar clase</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cancelar</button><button class="btn" type="button" id="kok">${id ? 'Guardar' : 'Crear'}</button></div>`);
    if ($('#kb')) $('#kb').onclick = () => { cerrar(); ajustar('clases', L.filter(x => x.id !== id), 'Clase borrada'); avisarAfectados() };
    $('#kok').onclick = () => {
      const n = { id: id || 'k' + Date.now().toString(36), dia: $('#kd').value, hora: $('#kh').value, tipo: $('#kt').value, profe: $('#kp').value, cupo: Math.round(+$('#kc').value), min: Math.max(10, +$('#km').value || 60) };
      if (!n.hora || !n.tipo || !(n.cupo > 0)) return $('#kerr').textContent = 'Completá hora, actividad y un cupo mayor a 0.';
      if (L.some(x => x.id !== id && x.dia === n.dia && x.hora === n.hora && x.tipo === n.tipo)) return $('#kerr').textContent = 'Ya hay una clase igual ese día a esa hora.';
      /* si cambia día u hora, las reservas futuras de esa clase se mueven o quedan para avisar */
      if (id) DB.turnos.filter(t => t.clase === id && t.estado === 'reservado' && t.fecha >= hoy()).forEach(t => { if (dowDe(t.fecha) === n.dia) { t.hora = n.hora; t.servicio = n.tipo; t.profesional = n.profe || null } });
      guardar(); cerrar(); ajustar('clases', id ? L.map(x => x.id === id ? n : x) : [...L, n], id ? 'Clase guardada' : 'Clase creada');
    };
  };
  $('#cla').onclick = () => editar(null);
  $$('[data-ec]').forEach(b => b.onclick = () => editar(b.dataset.ec));
}
function guardarContenido(clave, valor, msg) { const c = { ...((DB.ajustes || {}).contenido || {}), [clave]: valor }; ajustar('contenido', c, msg) }
function cfgActividades() {
  const L = SV().map(s => ({ ...s }));
  $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Actividades</h2><button class="btn" type="button" id="aa">${ic('mas')}Agregar actividad</button></div><div class="srvs">${L.map((s, i) => `<button class="srv" type="button" data-ea="${i}">${s.foto ? `<img src="${esc(src(s.foto))}" alt="" onerror="this.replaceWith(document.createElement('i'))">` : `<i style="background:${colorTipo(s.nombre)}"></i>`}<span><b>${esc(s.nombre)}</b><small>${esc(s.detalle || '')}</small></span><em>${CLS().filter(c => c.tipo === s.nombre).length} por semana</em></button>`).join('')}</div></div>`;
  const editar = i => {
    const s = i == null ? { nombre: '', detalle: '', color: '#8a8a8a', foto: '' } : L[i];
    modal(`<h2>${i == null ? 'Nueva actividad' : esc(s.nombre)}</h2><div class="frm" style="margin-top:14px"><div class="fl"><label for="an">Nombre</label><input id="an" value="${esc(s.nombre)}" placeholder="Ej: Funcional"></div><div class="fl"><label for="ad">Descripción corta</label><textarea id="ad" rows="2">${esc(s.detalle || '')}</textarea></div><div class="fl"><label for="ac">Color en la agenda</label><input id="ac" type="color" value="${esc(s.color || '#8a8a8a')}"></div><div class="fl"><label>Foto</label>${campoFoto('af', s.foto)}</div></div><p class="err" id="aerr"></p><div class="mact">${i != null ? '<button class="btn bad" type="button" id="ab">Borrar</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cancelar</button><button class="btn" type="button" id="aok">Guardar</button></div>`);
    let foto = s.foto;
    $('#af').onchange = async e => { try { foto = await leerFoto(e.target.files[0], 1000); $('#afp').innerHTML = `<img src="${foto}" alt="">` } catch (er) { toast('No se pudo leer esa imagen') } };
    const q = $('[data-quitar="af"]'); if (q) q.onclick = () => { foto = ''; $('#afp').innerHTML = '<i>Sin foto</i>' };
    if ($('#ab')) $('#ab').onclick = () => { if (CLS().some(c => c.tipo === s.nombre)) return $('#aerr').textContent = 'Hay clases de esta actividad en la grilla: borralas o cambialas primero.'; L.splice(i, 1); cerrar(); ajustar('servicios', L, 'Actividad borrada') };
    $('#aok').onclick = () => {
      const n = $('#an').value.trim(); if (!n) return $('#aerr').textContent = 'Poné el nombre.';
      if (L.some((x, j) => j !== i && x.nombre.toLowerCase() === n.toLowerCase())) return $('#aerr').textContent = 'Ya existe una actividad con ese nombre.';
      const viejo = s.nombre, nueva = { ...s, nombre: n, detalle: $('#ad').value.trim(), color: $('#ac').value, foto };
      if (i == null) L.push(nueva); else L[i] = nueva;
      if (viejo && viejo !== n) { DB.ajustes.clases = CLS().map(c => c.tipo === viejo ? { ...c, tipo: n } : c); DB.turnos.forEach(t => { if (t.servicio === viejo) t.servicio = n }) }
      cerrar(); ajustar('servicios', L, 'Actividad guardada');
    };
  };
  $('#aa').onclick = () => editar(null); $$('[data-ea]').forEach(b => b.onclick = () => editar(+b.dataset.ea));
}
function cfgPlanes() {
  const L = JSON.parse(JSON.stringify(PLS()));
  $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Planes y precios</h2><button class="btn" type="button" id="pla">${ic('mas')}Agregar plan</button></div><div class="srvs">${L.map((p, i) => `<button class="srv" type="button" data-ep="${i}"><i></i><span><b>${esc(p.nombre)}${p.destacado ? ' ★' : ''}</b><small>${Gym.PERIODOS.filter(x => +(p.precios || {})[x[0]]).map(x => x[1] + ' ' + precio(+p.precios[x[0]])).join(' · ')}</small></span><em>${SOC().filter(s => s.plan === p.nombre).length} socios</em></button>`).join('')}</div><p class="mut sm" style="margin:12px 0 0">Los precios son por mes. El ahorro que muestra la página se calcula solo contra el mensual.</p></div>`;
  const editar = i => {
    const p = i == null ? { nombre: '', texto: '', precios: {}, incluye: [], destacado: false } : L[i];
    modal(`<h2>${i == null ? 'Nuevo plan' : esc(p.nombre)}</h2><div class="frm" style="margin-top:14px"><div class="fl"><label for="pn">Nombre</label><input id="pn" value="${esc(p.nombre)}" placeholder="Ej: 3 veces por semana"></div><div class="fl"><label for="pt">Una línea para explicarlo</label><input id="pt" value="${esc(p.texto || '')}"></div>
      <div class="row2">${Gym.PERIODOS.map(x => `<div class="fl"><label for="p-${x[0]}">${x[1]} (por mes)</label><input id="p-${x[0]}" inputmode="numeric" value="${(p.precios || {})[x[0]] || ''}" placeholder="vacío = no se ofrece"></div>`).join('')}</div>
      <div class="fl"><label for="pi">Qué incluye (una cosa por renglón)</label><textarea id="pi" rows="4">${esc((p.incluye || []).join('\n'))}</textarea></div><label class="chk"><input type="checkbox" id="pd" ${p.destacado ? 'checked' : ''}> Destacarlo en la página</label></div><p class="err" id="perr"></p><div class="mact">${i != null ? '<button class="btn bad" type="button" id="pb">Borrar plan</button>' : ''}<button class="btn gh" type="button" data-cerrar>Cancelar</button><button class="btn" type="button" id="pok">Guardar</button></div>`);
    if ($('#pb')) $('#pb').onclick = () => {
      if (L.length < 2) return $('#perr').textContent = 'Tiene que quedar al menos un plan.';
      const suyos = SOC().filter(y => y.plan === p.nombre);
      if (suyos.length && !$('#pdest')) { $('#perr').innerHTML = `Este plan lo tienen ${suyos.length} socio${suyos.length === 1 ? '' : 's'}. Pasalos a: <select id="pdest">${L.filter((_, j) => j !== i).map(o => `<option>${esc(o.nombre)}</option>`).join('')}</select> y tocá "Borrar plan" otra vez.`; return }
      if (suyos.length) suyos.forEach(y => y.plan = $('#pdest').value);
      L.splice(i, 1); guardar(); cerrar(); guardarContenido('planes', L, 'Plan borrado');
    };
    $('#pok').onclick = () => {
      const n = $('#pn').value.trim(), precios = {};
      Gym.PERIODOS.forEach(x => { const v = +$('#p-' + x[0]).value.replace(/[$.\s]/g, ''); if (v > 0) precios[x[0]] = v });
      if (!n || !precios.mensual) return $('#perr').textContent = 'Poné el nombre y al menos el precio mensual.';
      const nuevo = { ...p, nombre: n, texto: $('#pt').value.trim(), precios, incluye: $('#pi').value.split('\n').map(x => x.trim()).filter(Boolean), destacado: $('#pd').checked };
      if (i == null) L.push(nuevo); else { if (p.nombre !== n) SOC().forEach(s => { if (s.plan === p.nombre) s.plan = n }); L[i] = nuevo }
      guardar(); cerrar(); guardarContenido('planes', L, 'Plan guardado');
    };
  };
  $('#pla').onclick = () => editar(null); $$('[data-ep]').forEach(b => b.onclick = () => editar(+b.dataset.ep));
}
function cfgEquipo() {
  let L = PRS().map(p => ({ ...p, antes: p.nombre }));
  const pintar = () => {
    $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Profes</h2><button class="btn gh" type="button" id="pa">${ic('mas')}Agregar profe</button></div><div class="frm">${L.map((p, i) => `<div class="pcard" data-i="${i}"><div class="pfoto">${campoFoto('pf' + i, p.foto, 'Foto')}</div>
      <div class="row2"><div class="fl"><label>Nombre</label><input data-k="nombre" value="${esc(p.nombre)}"></div><div class="fl"><label>Especialidad</label><input data-k="especialidad" value="${esc(p.especialidad || '')}" placeholder="Ej: levantamiento olímpico"></div></div>
      <div class="fl"><label>Sobre esta persona (opcional)</label><textarea data-k="bio" rows="2">${esc(p.bio || '')}</textarea></div>
      <p class="mut sm">Da ${CLS().filter(c => c.profe === p.antes && p.antes).length} clases por semana (se asignan en "Clases y cupos").</p>
      <div><button class="btn bad xs" type="button" data-del="${i}">Quitar</button></div></div>`).join('') || '<p class="mut sm">Sin profes cargados.</p>'}</div><div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="pg">Guardar profes</button></div></div>`;
    const leer = () => $$('.pcard').forEach(c => { const p = L[+c.dataset.i]; c.querySelectorAll('[data-k]').forEach(x => p[x.dataset.k] = x.value) });
    L.forEach((p, i) => { $('#pf' + i).onchange = async e => { try { p.foto = await leerFoto(e.target.files[0], 700); $('#pf' + i + 'p').innerHTML = `<img src="${p.foto}" alt="">` } catch (er) { toast('No se pudo leer esa imagen') } }; const q = $(`[data-quitar="pf${i}"]`); if (q) q.onclick = () => { p.foto = ''; $('#pf' + i + 'p').innerHTML = '<i>Sin foto</i>' } });
    $$('[data-del]').forEach(b => b.onclick = () => { leer(); L.splice(+b.dataset.del, 1); pintar() });
    $('#pa').onclick = () => { leer(); L.push({ nombre: '', especialidad: '', bio: '', foto: '', antes: '' }); pintar(); const n = $$('.pcard [data-k="nombre"]'); n[n.length - 1].focus() };
    $('#pg').onclick = () => {
      leer(); const ok = L.filter(p => p.nombre.trim());
      const cambios = new Map(PRS().map(p => [p.nombre, ''])); ok.forEach(p => { if (p.antes) cambios.set(p.antes, p.nombre.trim()) });
      DB.ajustes = DB.ajustes || {}; DB.ajustes.clases = CLS().map(c => cambios.has(c.profe) ? { ...c, profe: cambios.get(c.profe) } : c);
      DB.turnos.forEach(t => { if (t.estado === 'reservado' && cambios.has(t.profesional)) t.profesional = cambios.get(t.profesional) || null });
      ajustar('profesionales', ok.map(({ antes, ...p }) => ({ ...p, nombre: p.nombre.trim() })), 'Profes guardados');
    };
  };
  pintar();
}
function cfgHorarios() {
  let H = (D.horarios || []).map(h => [...h]), fc = [...cerradas()].sort();
  const T = D.turnos || {};
  const pintar = () => {
    $('#cfg').innerHTML = `<div class="card"><div class="ch"><h2>Horario del gym</h2><button class="btn gh" type="button" id="ha">${ic('mas')}Renglón</button></div><p class="mut sm">Es lo que se muestra en la página. Los horarios de cada clase están en "Clases y cupos".</p><div class="frm">${H.map((h, i) => `<div class="row2 hf" data-i="${i}"><div class="fl"><label>Días</label><input data-a value="${esc(h[0])}"></div><div class="fl"><label>Horario</label><div style="display:flex;gap:8px"><input data-b value="${esc(h[1])}"><button class="btn bad xs" type="button" data-qh="${i}" aria-label="Quitar renglón">×</button></div></div></div>`).join('')}</div>
      <div class="fl" style="margin-top:14px"><label>Feriados y días cerrados (no hay clases)</label><div style="display:flex;gap:8px;max-width:380px"><input class="inp" type="date" id="hf"><button class="btn gh" type="button" id="hfa">Agregar</button></div><div class="tog" style="margin-top:8px">${fc.map((f, i) => `<button type="button" class="on" data-fdel="${i}">${fCorta(f)} ${desdeIso(f).getFullYear()} ×</button>`).join('') || '<span class="mut sm">Ninguno</span>'}</div></div>
      <div class="fl" style="max-width:320px;margin-top:12px"><label for="han">Se puede reservar hasta (minutos antes de la clase)</label><input id="han" type="number" min="0" step="15" value="${+T.anticipacionMinutos || 0}"></div>
      <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="hg">Guardar horarios</button></div></div>`;
    const leer = () => $$('.hf').forEach(r => H[+r.dataset.i] = [r.querySelector('[data-a]').value, r.querySelector('[data-b]').value]);
    $('#ha').onclick = () => { leer(); H.push(['', '']); pintar() };
    $$('[data-qh]').forEach(b => b.onclick = () => { leer(); H.splice(+b.dataset.qh, 1); pintar() });
    $('#hfa').onclick = () => { leer(); const v = $('#hf').value; if (v && !fc.includes(v)) { fc.push(v); fc.sort(); pintar() } };
    $$('[data-fdel]').forEach(b => b.onclick = () => { leer(); fc.splice(+b.dataset.fdel, 1); pintar() });
    $('#hg').onclick = () => { leer(); DB.ajustes = DB.ajustes || {}; DB.ajustes.horarios = H.filter(h => h[0].trim()); ajustar('turnos', { ...(DB.ajustes.turnos || {}), fechasCerradas: fc, anticipacionMinutos: Math.max(0, +$('#han').value || 0) }, 'Horarios guardados'); avisarAfectados() };
  };
  pintar();
}
function cfgNegocio() {
  const P = D.pagos || {};
  $('#cfg').innerHTML = `<div class="card"><h2>Negocio</h2><div class="frm"><div class="fl"><label for="nw">WhatsApp donde llegan las reservas</label><input id="nw" inputmode="tel" value="${esc(D.whatsapp || '')}" placeholder="11 2345 6789"></div>
    <div class="row2"><div class="fl"><label for="na">Alias para cobrar la cuota (opcional)</label><input id="na" value="${esc(P.alias || '')}" placeholder="mi.gym.mp"></div><div class="fl"><label for="nt">A nombre de</label><input id="nt" value="${esc(P.titular || '')}"></div></div>
    <p class="mut sm" style="margin:0">El alias va en el recordatorio de cuota que mandás por WhatsApp. En la página no se paga nada.</p></div>
    <div class="mact" style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="ng">Guardar</button></div></div>`;
  $('#ng').onclick = () => { DB.ajustes = DB.ajustes || {}; DB.ajustes.whatsapp = $('#nw').value.trim(); ajustar('pagos', { alias: $('#na').value.trim(), titular: $('#nt').value.trim(), sena: 0 }, 'Datos guardados') };
}

window.__panel = { S, render, recargar };
render();
})();
