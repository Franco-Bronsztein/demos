/* Agenda compartida entre la página (index.html) y el panel (admin/).
   Guarda los turnos, las notas de clientes y los ajustes hechos desde el panel.
   HOY se guarda en este navegador (localStorage). Para conectar una base de datos real,
   se reemplazan cargar(), guardar() y escuchar() de Store por llamadas a una API: el resto no cambia. */
(() => {
const D0 = window.DATOS || {};
const slug = String((D0.negocio || {}).nombre || 'turnos').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnos';
const KEY = 'agenda-' + slug + (D0.version ? '-v' + D0.version : '');

const Store = {
  cargar() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.turnos)) return v } catch (e) { } return { turnos: [], ajustes: {}, notas: {}, nextId: 1 } },
  guardar(db) { try { localStorage.setItem(KEY, JSON.stringify(db)); return true } catch (e) { return false } },
  escuchar(fn) { addEventListener('storage', e => { if (e.key === KEY) fn() }) },
  borrar() { try { localStorage.removeItem(KEY) } catch (e) { } }
};

/* ---------- utilidades comunes ---------- */
const DIAS = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
const dia = s => DIAS.indexOf(String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').slice(0, 3));
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const desdeIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) };
const aMin = h => { const [a, b] = String(h).split(':').map(Number); return a * 60 + (b || 0) };
const aHora = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const hora0 = h => aHora(aMin(h));
function durMin(v) { if (typeof v === 'number') return v; const t = String(v || ''), h = t.match(/(\d+)\s*h/), m = t.match(/(\d+)\s*min/); return ((h ? +h[1] * 60 : 0) + (m ? +m[1] : 0)) || 60 }
const durTexto = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
const normTel = s => { let d = String(s || '').replace(/\D/g, '').replace(/^0+/, ''); if (d.startsWith('549')) d = d.slice(3); else if (d.startsWith('54')) d = d.slice(2); if (d.startsWith('15') && d.length === 10) d = '11' + d.slice(2); return d };
const waNum = s => { const d = normTel(s); return d ? '549' + d : '' };

/* ---------- datos.js + ajustes del panel ---------- */
function aplicarAjustes(D, aj) {
  const R = JSON.parse(JSON.stringify(D || {})); aj = aj || {};
  if (aj.contenido) Object.assign(R, JSON.parse(JSON.stringify(aj.contenido))); /* textos, fotos y secciones del panel */
  if (Array.isArray(aj.servicios)) R.servicios = aj.servicios;
  if (Array.isArray(aj.profesionales)) R.profesionales = aj.profesionales;
  if (aj.turnos) R.turnos = { ...(R.turnos || {}), ...aj.turnos };
  if (Array.isArray(aj.horarios)) R.horarios = aj.horarios;
  ['whatsapp'].forEach(k => { if (aj[k] != null && aj[k] !== '') R[k] = aj[k] });
  ['adicionales', 'galeria', 'clases'].forEach(k => { if (Array.isArray(aj[k])) R[k] = aj[k] });
  if (aj.politica != null) R.politica = aj.politica;
  if (aj.pagos) R.pagos = { ...(R.pagos || {}), ...aj.pagos };
  /* fotos y videos cambiados desde el panel: { 'portada.foto': 'data:…', 'portada.video': 'https://…' } */
  Object.entries(aj.fotos || {}).forEach(([ruta, v]) => { const k = ruta.split('.'); let o = R; for (let i = 0; i < k.length - 1; i++) { o[k[i]] = o[k[i]] || {}; o = o[k[i]] } o[k[k.length - 1]] = v });
  /* la foto, el nombre y el texto de la primera persona del equipo alimentan la sección de la profesional */
  if (Array.isArray(aj.profesionales) && R.medica && R.profesionales && R.profesionales[0]) { const p = R.profesionales[0]; if (p.foto) R.medica.foto = p.foto; if (p.nombre) R.medica.nombre = p.nombre; if (p.bio) R.medica.texto = p.bio }
  return R;
}
/* adicionales que se ofrecen para un servicio: servicios = 'todos' o una lista de nombres */
const exDe = (EX, nombreSvc) => EX.map((x, i) => ({ x, i })).filter(({ x }) => !x.servicios || x.servicios === 'todos' || [].concat(x.servicios).some(n => String(n).trim().toLowerCase() === String(nombreSvc || '').trim().toLowerCase()));

/* ---------- ocupación ---------- */
const activo = t => t.estado !== 'cancelado';
/* ¿se pisa con otro turno? Con profesional: solo sus turnos (y los sin asignar).
   Sin profesional y con equipo de n personas: se pisa recién cuando ya hay n turnos a esa hora. */
function choca(db, fecha, hora, dur, profesional, ignorar, equipo = 1) {
  const a = aMin(hora), b = a + dur;
  /* horarios bloqueados desde el panel (almuerzo, trámite): no se pueden reservar */
  const BL = ((db.ajustes || {}).turnos || {}).bloqueos || [];
  if (BL.some(x => x.fecha === fecha && (!x.profesional || x.profesional === profesional) && aMin(x.desde) < b && a < aMin(x.hasta))) return true;
  const X = db.turnos.filter(t => t.id !== ignorar && activo(t) && t.fecha === fecha && aMin(t.hora) < b && a < aMin(t.hora) + (t.dur || 60));
  if (profesional == null) return X.length >= Math.max(1, equipo);
  return X.some(t => t.profesional == null || t.profesional === profesional);
}

/* ---------- turnos de ejemplo (para mostrar la página y el panel con movimiento) ---------- */
const NOMBRES = ['Lucía Fernández', 'Martina Gómez', 'Sofía Álvarez', 'Camila Rojas', 'Valentina Díaz', 'Julieta Sosa', 'Agustina Vera', 'Florencia Peralta', 'Carolina López', 'Micaela Ríos', 'Romina Castro', 'Paula Medina', 'Tomás Herrera', 'Joaquín Ruiz', 'Natalia Ortiz', 'Brenda Luna', 'Ailén Suárez', 'Mariana Cabrera'];
function semilla(D, db) {
  const T = D.turnos || {}, SV = D.servicios || [], PR = D.profesionales || [];
  if (!SV.length) return;
  const cerr = (T.diasCerrados || []).map(dia), fc = T.fechasCerradas || [];
  const hace = (p, s) => !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).trim().toLowerCase() === s.nombre.toLowerCase());
  const pros = PR.length ? PR.map(p => ({ ...p, d: p.dias ? [].concat(p.dias).map(dia) : null })) : [{ nombre: null, d: null }];
  let n = 0; const ahora = new Date();
  const poner = (d, h, p, pi, k) => {
    n++;
    const sv = SV.filter(s => !p.nombre || hace(p, s)); if (!sv.length) return false;
    const s = sv[(((n + k + pi) % sv.length) + sv.length) % sv.length], dur = durMin(s.duracion);
    if (choca(db, iso(d), h, dur, p.nombre)) return false;
    const fin = new Date(d); fin.setMinutes(aMin(h) + dur);
    const pasado = fin < ahora, nom = NOMBRES[(n * 5 + pi) % NOMBRES.length], ti = (n * 7 + pi * 3) % NOMBRES.length;
    db.turnos.push({ id: db.nextId++, fecha: iso(d), hora: h, dur, servicio: s.nombre, precio: typeof s.precio === 'number' ? s.precio : null, profesional: p.nombre,
      cliente: { nombre: nom, whatsapp: '11 ' + (4000 + ti * 211 % 5000) + ' ' + (1000 + ti * 733 % 9000) }, estado: n % 13 === 5 ? 'cancelado' : pasado ? (n % 11 === 0 ? 'ausente' : 'asistio') : 'reservado', confirmado: !pasado && n % 13 !== 5 && n % 2 === 0 ? true : undefined,
      origen: n % 3 ? 'web' : 'panel', creado: new Date(d.getTime() - ((n % 6) + 1) * 864e5).toISOString(), ejemplo: true });
    return true;
  };
  /* cada día abierto tiene gente: ~60% de los horarios de cada profesional, y como mínimo 3 turnos */
  for (let k = -62; k <= 21; k++) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k);
    if (cerr.includes(d.getDay()) || fc.includes(iso(d))) continue;
    const horas = ((T.horasPorDia || {})[DIAS[d.getDay()]] || T.horas || []).map(hora0);
    pros.forEach((p, pi) => {
      if (p.d && !p.d.includes(d.getDay())) return;
      let cant = 0; const tope = Math.max(1, Math.floor(horas.length * (pros.length > 1 ? .45 : .3)));
      horas.forEach((h, hi) => { if (cant < tope && (hi * 37 + k * 11 + pi * 23 + 17) % 100 < 40 && poner(d, h, p, pi, k)) cant++ });
      horas.forEach((h, hi) => { if (cant < Math.min(2, tope) && poner(d, h, p, pi, k)) cant++ });
    });
  }
}
/* primera vez: si datos.js pide turnos de ejemplo, se cargan una sola vez */
function iniciar(db, D) {
  const SEM = 7;
  db.ajustes = db.ajustes || {}; db.notas = db.notas || {};
  if (db.iniciado && db.semV === SEM) return db;
  if (db.iniciado && (db.semV || 0) < 4 && db.ajustes.turnos && +db.ajustes.turnos.diasAMostrar < 365) delete db.ajustes.turnos.diasAMostrar;
  db.iniciado = true; db.semV = SEM;
  if ((D.turnos || {}).simularOcupados) (window.GymSemilla || semilla)(D, db);
  Store.guardar(db); return db;
}
function nuevoTurno(db, t) { const x = { id: db.nextId++, estado: 'reservado', creado: new Date().toISOString(), ...t }; db.turnos.push(x); return x }

window.Agenda = { Store, KEY, DIAS, dia, iso, desdeIso, aMin, aHora, hora0, durMin, durTexto, normTel, waNum, aplicarAjustes, exDe, choca, semilla, iniciar, nuevoTurno };
})();
