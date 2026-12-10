/* Motor de gimnasio de Medida Web. No hace falta tocar este archivo.
   - Con turnos: grilla semanal de clases con cupos que se descuentan, reserva (o clase de prueba gratis),
     comprobante (assets/reserva.js) y todo queda guardado para el panel admin/ (assets/agenda.js).
   - Sin turnos (la página no carga agenda.js ni reserva.js): mismos horarios y planes, y todo sale por WhatsApp.
   Un arreglo acá se copia al assets/ de cada diseño de demos/gimnasio. */
(() => {
  const AG = window.Agenda || null;
  const DIAS = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
  const NOMD = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const PERIODOS = [['mensual', 'Mensual', 1], ['trimestral', 'Trimestral', 3], ['anual', 'Anual', 12]];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => typeof n === 'number' ? '$' + n.toLocaleString('es-AR') : (n || '');
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const desdeIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) };
  const aMin = h => { const [a, b] = String(h).split(':').map(Number); return a * 60 + (b || 0) };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const fechaTexto = d => `${cap(NOMD[d.getDay()])} ${d.getDate()} de ${MES[d.getMonth()]}`;
  const tel = s => { let d = String(s || '').replace(/\D/g, '').replace(/^0+/, ''); if (d.startsWith('549')) d = d.slice(3); else if (d.startsWith('54')) d = d.slice(2); if (d.startsWith('15') && d.length === 10) d = '11' + d.slice(2); return d };
  const recordar = { leer() { try { return JSON.parse(localStorage.getItem('gym-yo')) || {} } catch (e) { return {} } }, guardar(o) { try { localStorage.setItem('gym-yo', JSON.stringify(o)) } catch (e) { } } };

  /* ---------- clases con id estable (lo usan la página y el panel) ---------- */
  const normalizar = L => (L || []).filter(c => c && c.dia && c.hora && c.tipo).map(c => ({ ...c, id: c.id || [c.dia, c.hora, c.tipo].join('-').toLowerCase().normalize('NFD').replace(/[^a-z0-9-]/g, ''), cupo: Math.max(0, +c.cupo || 0), min: +c.min || 60 }));
  const reservasDe = (db, fecha, id) => db.turnos.filter(t => t.fecha === fecha && t.clase === id && t.estado !== 'cancelado');

  /* ---------- datos de ejemplo para mostrar la página y el panel con movimiento ---------- */
  const NOMBRES = ['Lucía Fernández', 'Matías Gómez', 'Sofía Álvarez', 'Bruno Rojas', 'Valentina Díaz', 'Nicolás Sosa', 'Agustina Vera', 'Franco Peralta', 'Carolina López', 'Ezequiel Ríos', 'Romina Castro', 'Diego Medina', 'Tomás Herrera', 'Joaquín Ruiz', 'Natalia Ortiz', 'Brenda Luna', 'Ailén Suárez', 'Mariano Cabrera', 'Julieta Paz', 'Lautaro Funes', 'Micaela Ibarra', 'Santiago Molina', 'Camila Ferreyra', 'Gonzalo Bustos'];
  const telDe = i => '11 ' + (4100 + i * 211 % 5000) + ' ' + (1000 + i * 733 % 9000);
  function semilla(D, db) {
    const CL = normalizar(D.clases), PL = D.planes || [], cerradas = (D.turnos || {}).fechasCerradas || [], ahora = new Date();
    db.turnos = db.turnos.filter(t => !t.ejemplo); db.socios = (db.socios || []).filter(s => !s.ejemplo); db.consultas = (db.consultas || []).filter(c => !c.ejemplo); db.cobros = (db.cobros || []).filter(c => !c.ejemplo);
    let n = 0;
    for (let k = -42; k <= 7; k++) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k);
      const f = iso(d); if (cerradas.includes(f)) continue;
      CL.filter(c => c.dia === DIAS[d.getDay()]).forEach((c, ci) => {
        /* entre 25% y 95% del cupo, siempre igual para la misma clase */
        const base = (aMin(c.hora) / 60 + ci * 3 + d.getDay() * 5 + (k + 70) % 4) % 8;
        const cant = Math.min(c.cupo, Math.round(c.cupo * (.25 + base * .1)) - (k > 2 ? Math.round(c.cupo * .2) : 0));
        const ini = new Date(d); ini.setMinutes(aMin(c.hora) + c.min);
        for (let i = 0; i < cant; i++) {
          n++; const p = (ci * 7 + i * 5 + Math.floor(aMin(c.hora) / 60)) % NOMBRES.length, pasado = ini < ahora;
          db.turnos.push({ id: db.nextId++, fecha: f, hora: c.hora, dur: c.min, clase: c.id, servicio: c.tipo, profesional: c.profe || null, precio: null, prueba: n % 23 === 0 || undefined,
            cliente: { nombre: NOMBRES[p], whatsapp: telDe(p) }, estado: n % 19 === 7 ? 'cancelado' : pasado ? (n % 9 === 0 ? 'ausente' : 'asistio') : 'reservado', origen: n % 3 ? 'web' : 'panel', creado: new Date(d.getTime() - (n % 5 + 1) * 864e5).toISOString(), ejemplo: true });
        }
      });
    }
    if (PL.length) NOMBRES.slice(0, 20).forEach((nombre, i) => {
      const per = PERIODOS[i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0], alta = new Date(); alta.setDate(alta.getDate() - (12 + i * 17));
      const vence = new Date(); vence.setDate(vence.getDate() + (i === 3 ? -6 : i === 9 ? -2 : i === 5 ? 3 : i === 11 ? 5 : 8 + i * 3 % 22));
      const so = { id: 's' + (db.nextId++), nombre, whatsapp: telDe(i), plan: PL[i % PL.length].nombre, periodo: per[0], alta: iso(alta), vence: iso(vence), ejemplo: true };
      db.socios.push(so);
      /* el último pago de cada uno: arranca un período antes de su vencimiento */
      const desde = new Date(vence); desde.setMonth(desde.getMonth() - per[2]);
      if (desde <= new Date()) { const x = precioPlan(PL[i % PL.length], per[0]); db.cobros.push({ id: 'k' + (db.nextId++), socio: so.id, nombre, fecha: iso(desde), plan: so.plan, periodo: per[0], monto: x.total, valor: x.total, medio: i % 3 ? 'Transferencia' : 'Efectivo', concepto: 'Cuota ' + per[1].toLowerCase(), desde: iso(desde), hasta: iso(vence), antes: null, ejemplo: true }) }
    });
    db.consultas.push({ id: 'c' + (db.nextId++), creado: new Date(Date.now() - 36e5 * 3).toISOString(), tipo: 'Consulta por un plan', nombre: 'Paula Medina', whatsapp: '11 5120 4478', detalle: [PL[0] ? 'Plan ' + PL[0].nombre + ', mensual' : 'Quiere saber precios'], ejemplo: true });
  }
  window.GymSemilla = semilla;

  /* ---------- planes ---------- */
  function precioPlan(p, per) {
    const P = PERIODOS.find(x => x[0] === per) || PERIODOS[0], m = +(p.precios || {}).mensual || 0, v = +(p.precios || {})[P[0]] || 0, porMes = v || m;
    const ahorro = m && v && v < m ? (m - v) * P[2] : 0;
    return { porMes, meses: P[2], total: porMes * P[2], ahorro, pct: ahorro ? Math.round((1 - v / m) * 100) : 0, periodo: P[0], rotulo: P[1] };
  }

  /* ---------- estilos de lo que comparten los diseños (cada uno los pisa con los suyos) ---------- */
  const BASE = `
.gym-plan { width: min(440px, 100% - 24px); padding: 0; border: 0; border-radius: var(--rad, 14px); background: var(--card); color: var(--ink); box-shadow: 0 30px 70px -20px rgba(0,0,0,.55); }
.gym-plan::backdrop { background: rgba(8,8,8,.66); }
.gym-plan > div { padding: 24px 22px 22px; }
.gym-plan h3 { margin: 0 44px 6px 0; font-size: 1.5rem; line-height: 1.1; }
.gym-plan .x { position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; border: 0; background: none; color: inherit; font-size: 1.6rem; cursor: pointer; }
.gym-f { display: grid; gap: 12px; margin-top: 16px; text-align: left; }
.gym-f label { display: grid; gap: 5px; font-weight: 600; font-size: .9rem; }
.gym-f input { width: 100%; min-height: 50px; padding: 10px 14px; border: 2px solid color-mix(in srgb, var(--ink) 24%, transparent); border-radius: var(--rad-in, 10px); background: var(--bg); color: var(--ink); font: inherit; font-size: 1rem; }
.gym-f input:focus { outline: none; border-color: var(--acc); }
.gym-f .btn { width: 100%; min-height: 52px; }
.gym-f .err { margin: 0; min-height: 1.2em; font-weight: 700; font-size: .9rem; color: var(--err, #c0261c); }
.gym-f .nota { margin: 0; font-size: .85rem; color: var(--mut); }
.compro-pap { background: #fbfaf5 !important; color: #17150f !important; }
.compro-txt { color: inherit; }`;
  const st = document.createElement('style'); st.id = 'gym-base'; st.textContent = BASE; document.head.prepend(st);

  /* ================= MOTOR ================= */
  function motor() {
    const turnos = !!(AG && window.Reserva);
    let DB = AG ? AG.iniciar(AG.Store.cargar(), window.DATOS || {}) : null;
    const D = DB ? AG.aplicarAjustes(window.DATOS || {}, DB.ajustes) : (window.DATOS || {});
    if (DB && Array.isArray((DB.ajustes || {}).clases)) D.clases = DB.ajustes.clases;
    const N = D.negocio || {}, nombre = N.nombre || 'el gym';
    const num = (n => n ? '549' + n : '')(tel(D.whatsapp));
    const wa = t => `https://wa.me/${num}${t ? '?text=' + encodeURIComponent(t) : ''}`;
    const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion) : '');
    const ig = String((D.redes || {}).instagram || '').replace(/^@/, '').trim();
    const CL = normalizar(D.clases), TIPOS = (D.servicios || []).filter(s => s && s.nombre), PR = (D.profesionales || []).filter(p => p && p.nombre), PL = (D.planes || []).filter(p => p && p.nombre);
    const PER = PERIODOS.filter(p => PL.some(x => +(x.precios || {})[p[0]]));
    const tipo = n => TIPOS.find(t => t.nombre === n) || { nombre: n };
    const profe = n => PR.find(p => p.nombre === n) || { nombre: n || '' };
    const cerradas = (D.turnos || {}).fechasCerradas || [], susp = (D.turnos || {}).suspendidas || [];
    const recargar = () => { if (AG) DB = AG.Store.cargar() };

    /* la próxima vez que se da cada clase (en los próximos 7 días, salteando feriados) */
    function proxima(c) {
      const ahora = new Date(), min = +((D.turnos || {}).anticipacionMinutos) || 0;
      for (let k = 0; k < 29; k++) {
        const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k);
        if (DIAS[d.getDay()] !== c.dia) continue;
        if (cerradas.includes(iso(d))) continue;
        if (k === 0 && aMin(c.hora) < ahora.getHours() * 60 + ahora.getMinutes() + min) continue;
        const f = iso(d), ocupados = turnos ? reservasDe(DB, f, c.id).length : 0, suspendida = susp.some(s => s.fecha === f && s.clase === c.id);
        return { ...c, fecha: f, date: d, enDias: k, ocupados, libres: suspendida ? 0 : Math.max(0, c.cupo - ocupados), suspendida, cuando: k === 0 ? 'Hoy' : k === 1 ? 'Mañana' : `${CORTO[d.getDay()]} ${d.getDate()}` };
      }
      return null;
    }
    const proximas = (filtro = '') => CL.filter(c => !filtro || c.tipo === filtro).map(proxima).filter(Boolean).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
    const instancia = id => { const c = CL.find(x => x.id === id); return c ? proxima(c) : null };
    const diasConClase = () => ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'].filter(d => CL.some(c => c.dia === d));
    const horasConClase = () => [...new Set(CL.map(c => c.hora))].sort((a, b) => aMin(a) - aMin(b));
    const nombreDia = d => cap(NOMD[DIAS.indexOf(d)] || d);
    const hoyDia = DIAS[new Date().getDay()];

    /* guardar la reserva y armar el mensaje (acá se conecta una base de datos) */
    function reservar({ id, nombre: quien, whatsapp, prueba = false, plan = '' }) {
      if (!turnos) return { error: 'Esta página no toma reservas.' };
      recargar();
      const i = instancia(id);
      if (!i) return { error: 'Esa clase ya no está en la grilla.' };
      if (i.suspendida) return { error: 'Esa clase está suspendida ese día. Elegí otra.' };
      if (i.libres < 1) return { error: 'Se llenó recién. Elegí otro horario.' };
      const t = tel(whatsapp);
      if (reservasDe(DB, i.fecha, i.id).some(x => tel(x.cliente.whatsapp) === t)) return { error: 'Ya estás anotado en esta clase.' };
      if (prueba) { const ya = DB.turnos.find(x => x.prueba && !x.ejemplo && x.estado !== 'cancelado' && tel(x.cliente.whatsapp) === t); if (ya) return { error: `Ya tenés tu clase de prueba: ${ya.servicio}, ${fechaTexto(desdeIso(ya.fecha)).toLowerCase()} a las ${ya.hora}.` } }
      const g = { fecha: i.fecha, hora: i.hora, dur: i.min, clase: i.id, servicio: i.tipo, profesional: i.profe || null, precio: null, cliente: { nombre: quien.trim(), whatsapp: whatsapp.trim() }, origen: 'web' };
      if (prueba) { g.prueba = true; g.nota = 'Clase de prueba gratis' }
      if (plan) g.nota = [g.nota, 'Le interesa: ' + plan].filter(Boolean).join(' · ');
      const nuevo = AG.nuevoTurno(DB, g); AG.Store.guardar(DB);
      const ft = fechaTexto(i.date);
      const msg = [`Hola ${nombre}! ${prueba ? 'Quiero mi clase de prueba gratis:' : 'Me anoto a esta clase:'}`, '', `• Clase: ${i.tipo}`, i.profe ? `• Profe: ${i.profe}` : null, `• Día: ${ft}`, `• Hora: ${i.hora} h`, `• Nombre: ${g.cliente.nombre}`, `• Mi WhatsApp: ${g.cliente.whatsapp}`, plan ? `• Me interesa: ${plan}` : null, '', (D.reserva || {}).mensajeFinal || '¿Me confirman? ¡Gracias!'].filter(x => x !== null).join('\n');
      const r = { ...nuevo, servicio: i.tipo, fechaTexto: ft, wa: wa(msg), sena: null };
      window.__ultimaReserva = r;
      return r;
    }

    /* mensaje de clase de prueba sin reserva (diseños sin turnos) */
    const waClase = (i, quien = '') => wa(`Hola ${nombre}! ${quien ? 'Soy ' + quien + '. ' : ''}Quiero probar gratis la clase de ${i.tipo} del ${NOMD[DIAS.indexOf(i.dia)]} a las ${i.hora} h${i.profe ? ' con ' + i.profe : ''}. ¿Puedo ir?`);

    /* consulta por un plan: queda en el panel (si hay) y sale por WhatsApp */
    function consultaPlan(iPlan, per, quien, whatsapp) {
      const p = PL[iPlan], x = precioPlan(p, per), detalle = `Plan ${p.nombre}, ${x.rotulo.toLowerCase()}: ${plata(x.porMes)} por mes`;
      if (AG) { recargar(); DB.consultas = DB.consultas || []; DB.consultas.unshift({ id: 'c' + (DB.nextId++), creado: new Date().toISOString(), tipo: 'Consulta por un plan', nombre: quien, whatsapp, detalle: [detalle] }); AG.Store.guardar(DB) }
      const u = wa(`Hola ${nombre}! Soy ${quien}. Me interesa el plan ${p.nombre} (${x.rotulo.toLowerCase()}, ${plata(x.porMes)} por mes). ¿Cómo me anoto?`);
      window.__ultimaConsulta = { detalle, wa: u };
      return u;
    }

    /* ---------- formulario de reserva: nombre + WhatsApp + un botón, y al confirmar imprime el comprobante en el mismo lugar ---------- */
    let serie = 0;
    function formulario(lugar, id, op = {}) {
      const yo = recordar.leer(), n = ++serie, prueba = !!op.prueba;
      lugar.innerHTML = `<form class="gym-f" novalidate>
        <label for="gn${n}">Tu nombre<input id="gn${n}" class="g-nom" autocomplete="name" value="${esc(yo.nombre || '')}"></label>
        <label for="gt${n}">Tu WhatsApp<input id="gt${n}" class="g-tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789" value="${esc(yo.whatsapp || '')}"></label>
        <p class="err" role="alert"></p>
        <button class="btn g-ok" type="submit">${esc(op.boton || (prueba ? 'Reservar mi clase gratis' : 'Anotarme'))}</button>
        <p class="nota">${esc(op.nota || (prueba ? 'Gratis y sin compromiso. Vení 10 minutos antes.' : 'Si no podés venir, avisanos y liberamos tu lugar.'))}</p></form>`;
      const f = lugar.querySelector('form'), err = f.querySelector('.err');
      f.onsubmit = e => {
        e.preventDefault();
        const quien = f.querySelector('.g-nom').value.trim(), w = f.querySelector('.g-tel').value.trim();
        if (quien.length < 2) { err.textContent = 'Poné tu nombre.'; f.querySelector('.g-nom').focus(); return }
        if (tel(w).length < 8) { err.textContent = 'Poné tu WhatsApp con la característica.'; f.querySelector('.g-tel').focus(); return }
        const r = reservar({ id, nombre: quien, whatsapp: w, prueba, plan: op.plan });
        if (r.error) { err.textContent = r.error; if (op.alCambiar) op.alCambiar(); return }
        recordar.guardar({ nombre: quien, whatsapp: w });
        window.Reserva.comprobante(lugar, r, { nombre, D, X: { servicio: 'Clase', profesional: 'Profe' } }, { otro: op.otro });
        if (op.alReservar) op.alReservar(r);
      };
      return f;
    }

    /* ---------- ventana "quiero este plan" ---------- */
    function pedirPlan(iPlan, per) {
      const p = PL[iPlan]; if (!p) return;
      const x = precioPlan(p, per), yo = recordar.leer();
      const dlg = document.createElement('dialog'); dlg.className = 'gym-plan'; dlg.setAttribute('aria-label', 'Consultar el plan');
      dlg.innerHTML = `<div><button class="x" type="button" aria-label="Cerrar">×</button><h3>${esc(p.nombre)}</h3><p>${esc(x.rotulo)} · <b>${esc(plata(x.porMes))}</b> por mes${x.ahorro ? ` · ahorrás ${esc(plata(x.ahorro))}` : ''}</p>
        <form class="gym-f" novalidate><label>Tu nombre<input class="g-nom" autocomplete="name" value="${esc(yo.nombre || '')}"></label><label>Tu WhatsApp<input class="g-tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789" value="${esc(yo.whatsapp || '')}"></label><p class="err" role="alert"></p><button class="btn g-ok" type="submit">Consultar por WhatsApp</button><p class="nota">No se paga acá: te contamos cómo anotarte.</p></form></div>`;
      document.body.appendChild(dlg);
      const cerrar = () => { dlg.close(); dlg.remove() };
      dlg.querySelector('.x').onclick = cerrar; dlg.addEventListener('click', e => { if (e.target === dlg) cerrar() }); dlg.addEventListener('cancel', e => { e.preventDefault(); cerrar() });
      dlg.querySelector('form').onsubmit = e => {
        e.preventDefault();
        const quien = dlg.querySelector('.g-nom').value.trim(), w = dlg.querySelector('.g-tel').value.trim();
        if (quien.length < 2 || tel(w).length < 8) { dlg.querySelector('.err').textContent = 'Completá tu nombre y tu WhatsApp.'; return }
        recordar.guardar({ nombre: quien, whatsapp: w });
        window.open(consultaPlan(iPlan, per, quien, w), '_blank', 'noopener'); cerrar();
      };
      dlg.showModal();
    }

    /* regla de Franco: en el celu los planes SIEMPRE se deslizan para los costados.
       carrusel(contenedorDeLosPlanes, { alCambiar(i) }) — arranca en el destacado, con marcas abajo para saber dónde estás */
    function carrusel(pista, op = {}) {
      if (!pista) return;
      if (!document.getElementById('g-desliza-css')) {
        const st = document.createElement('style'); st.id = 'g-desliza-css';
        st.textContent = '.g-puntos{display:none}@media (max-width:760px){.g-desliza{display:flex!important;gap:12px!important;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;position:relative;align-items:stretch;margin-inline:calc(var(--pad,20px) * -1)!important;padding:4px 9% 6px!important}.g-desliza::-webkit-scrollbar{display:none}.g-desliza>*{flex:0 0 100%!important;min-width:0;margin:0!important;scroll-snap-align:center}.g-puntos{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:6px}.g-puntos button{width:48px;height:44px;border:0;padding:0;background:none;cursor:pointer;color:inherit}.g-puntos button::before{content:"";display:block;height:5px;margin:0 6px;border-radius:3px;background:currentColor;opacity:.28}.g-puntos button[aria-current="true"]::before{opacity:1}.g-puntos p{flex-basis:100%;margin:0;text-align:center;font-size:.85rem;font-weight:700;opacity:.75}}';
        document.head.appendChild(st);
      }
      const hijos = [...pista.children], chico = matchMedia('(max-width: 760px)');
      let actual = Math.max(0, PL.findIndex(p => p.destacado));
      pista.classList.add('g-desliza');
      const puntos = document.createElement('div'); puntos.className = 'g-puntos';
      puntos.innerHTML = hijos.map((_, i) => `<button type="button" data-punto="${i}" aria-label="Ver ${esc((PL[i] || {}).nombre || 'plan ' + (i + 1))}"></button>`).join('') + '<p aria-hidden="true">← Deslizá para ver los planes →</p>';
      pista.after(puntos);
      const marcar = i => { actual = i; puntos.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', k === i)); if (op.alCambiar) op.alCambiar(i) };
      const ir = (i, suave) => { const h = hijos[i]; if (h && chico.matches) pista.scrollTo({ left: h.offsetLeft - (pista.clientWidth - h.offsetWidth) / 2, behavior: suave && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' }) };
      let cuadro = 0;
      pista.addEventListener('scroll', () => {
        if (cuadro || !chico.matches) return;
        cuadro = requestAnimationFrame(() => {
          cuadro = 0;
          const medio = pista.scrollLeft + pista.clientWidth / 2, lejos = h => Math.abs(h.offsetLeft + h.offsetWidth / 2 - medio);
          const i = hijos.reduce((m, h, k) => lejos(h) < lejos(hijos[m]) ? k : m, 0);
          if (i !== actual) marcar(i);
        });
      }, { passive: true });
      puntos.addEventListener('click', e => { const b = e.target.closest('[data-punto]'); if (b) { marcar(+b.dataset.punto); ir(actual, true) } });
      const acomodar = () => { marcar(actual); ir(actual) };
      chico.addEventListener('change', acomodar);
      requestAnimationFrame(acomodar);
      if (document.fonts) document.fonts.ready.then(() => ir(actual));
      return { ir };
    }

    /* planes: [data-per] cambia la forma de pago; [data-plan-precio|ahorro|total="i"] se actualizan; [data-plan="i"] abre la consulta */
    function planes(root, alCambiar) {
      let per = PER[0] ? PER[0][0] : 'mensual';
      const todos = s => [...root.querySelectorAll(s)];
      const pintar = () => {
        todos('[data-per]').forEach(b => b.setAttribute('aria-pressed', b.dataset.per === per));
        PL.forEach((p, i) => {
          const x = precioPlan(p, per);
          todos(`[data-plan-precio="${i}"]`).forEach(e => e.textContent = plata(x.porMes));
          todos(`[data-plan-ahorro="${i}"]`).forEach(e => e.textContent = x.ahorro ? `Ahorrás ${plata(x.ahorro)} ${x.meses === 12 ? 'en el año' : 'cada 3 meses'} (${x.pct}%)` : '');
          todos(`[data-plan-total="${i}"]`).forEach(e => e.textContent = x.meses > 1 ? `${plata(x.total)} cada ${x.meses === 12 ? 'año' : '3 meses'}` : 'Mes a mes');
        });
        if (alCambiar) alCambiar(per);
      };
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-per]'); if (b) { per = b.dataset.per; pintar(); return }
        const q = e.target.closest('[data-plan]'); if (q) { e.preventDefault(); pedirPlan(+q.dataset.plan, per) }
      });
      pintar();
      return { periodo: () => per, pintar };
    }
    /* filtro por actividad: [data-filtro=""|"Yoga"] muestra u oculta los [data-tipo] */
    function filtros(root, alCambiar) {
      let f = '';
      const pintar = () => {
        root.querySelectorAll('[data-filtro]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filtro === f));
        root.querySelectorAll('[data-tipo]').forEach(e => e.hidden = !!f && e.dataset.tipo !== f);
        if (alCambiar) alCambiar(f);
      };
      root.addEventListener('click', e => { const b = e.target.closest('[data-filtro]'); if (b) { f = b.dataset.filtro; pintar() } });
      pintar();
      return { valor: () => f, pintar };
    }
    const horariosDe = p => CL.filter(c => c.profe === p).sort((a, b) => ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'].indexOf(a.dia) - ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'].indexOf(b.dia) || aMin(a.hora) - aMin(b.hora));
    /* "Lun, Mié y Vie 8:00" agrupado por hora */
    const resumenProfe = p => { const g = new Map(); horariosDe(p).forEach(c => g.set(c.hora, [...(g.get(c.hora) || []), CORTO[DIAS.indexOf(c.dia)]])); return [...g.entries()].map(([h, d]) => `${[...new Set(d)].join(', ').replace(/, ([^,]*)$/, ' y $1')} ${h}`) };

    const escuchar = fn => { if (AG) AG.Store.escuchar(() => { recargar(); fn() }) };
    return { D, N, nombre, wa, mapa, ig, CL, TIPOS, PR, PL, PER, turnos, tipo, profe, proximas, instancia, diasConClase, horasConClase, nombreDia, hoyDia, reservar, waClase, consultaPlan, formulario, pedirPlan, planes, carrusel, filtros, horariosDe, resumenProfe, escuchar, recargar };
  }

  const VARS = { fondo: '--bg', tarjeta: '--card', texto: '--ink', suave: '--mut', acento: '--acc', oscuro: '--deep' };
  function colores(D) { Object.entries((D || {}).colores || {}).forEach(([k, v]) => VARS[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(VARS[k], v)) }
  /* foto con tamaño fijo (no salta al cargar); si no carga, queda el fondo del contenedor */
  const foto = (src, alt, w = 800, h = 1000, primera = false) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" width="${w}" height="${h}" ${primera ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.remove()">` : '';

  window.Gym = { motor, semilla, normalizar, reservasDe, precioPlan, PERIODOS, DIAS, NOMD, CORTO, MES, esc, plata, iso, desdeIso, aMin, tel, cap, fechaTexto, colores, foto };
})();
