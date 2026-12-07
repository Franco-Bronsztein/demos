/* Reserva de turnos de Medida Web. No hace falta tocar este archivo.
   - Reserva.motor(): calcula días y horarios libres, guarda el turno en la agenda del panel (assets/agenda.js)
     y arma el mensaje de WhatsApp. Lo usan todas las plantillas de turnos, cada una con su propia pantalla.
   - Reserva.comprobante(lugar, turno, motor): imprime el comprobante, lo descarga como imagen y, a los 2 segundos,
     sube y abre WhatsApp. Si el navegador bloquea WhatsApp, deja un botón para abrirlo.
   - Reserva.montar(): la hoja lateral con todo a la vista (la usa la barbería). */
(() => {
  const AG = window.Agenda;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => typeof n === 'number' ? '$' + n.toLocaleString('es-AR') : (n || '');
  const NOMD = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaTexto = d => `${NOMD[d.getDay()][0].toUpperCase() + NOMD[d.getDay()].slice(1)} ${d.getDate()} de ${MES[d.getMonth()]}`;

  /* estilos comunes: comprobante, barras de desplazamiento a tono y bordes que se desvanecen */
  const BASE = `
html { scrollbar-width: thin; scrollbar-color: color-mix(in oklab, var(--ink) 38%, transparent) transparent; }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: color-mix(in oklab, var(--ink) 30%, transparent); border-radius: 99px; border: 3px solid transparent; background-clip: padding-box; }
::-webkit-scrollbar-thumb:hover { background-color: var(--acc); }
.desvanece { -webkit-mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 28px), transparent); padding-inline: 14px 28px; }
.compro { display: grid; justify-items: center; text-align: center; padding: 8px 0 4px; }
.compro-imp { position: relative; z-index: 2; width: min(340px, 100%); padding: 13px 18px 20px; border-radius: 14px; background: var(--deep); color: var(--bg); box-shadow: 0 16px 28px -18px var(--ink); font-size: .875rem; }
.compro-ran { width: min(300px, 90%); margin-top: -8px; overflow: hidden; padding-bottom: 16px; }
.compro-pap { padding: 26px 22px 30px; background: color-mix(in oklab, var(--bg) 35%, #fff); color: var(--ink); font: 400 .8125rem/1.55 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; text-align: left; box-shadow: 0 10px 22px -14px var(--ink); transform: translateY(-101%); will-change: transform;
  -webkit-mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 10px 100%; mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 10px 100%; transition: transform 1.5s cubic-bezier(.22, .8, .3, 1); }
.compro.baja .compro-pap { transform: none; }
.compro.sube .compro-pap { transform: translateY(-101%); transition-duration: .7s; transition-timing-function: cubic-bezier(.6, 0, .8, .4); }
.compro-pap b.t { display: block; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px dashed currentColor; font-weight: 700; text-align: center; font-size: .9375rem; }
.compro-pap dl { margin: 0; display: grid; gap: 4px; }
.compro-pap dl div { display: flex; justify-content: space-between; gap: 12px; }
.compro-pap dt { opacity: .62; } .compro-pap dd { margin: 0; text-align: right; }
.compro-pap .tot { margin: 12px 0 0; padding-top: 10px; border-top: 1px dashed currentColor; display: flex; justify-content: space-between; font-weight: 700; font-size: .9375rem; }
.compro-pap .ali { margin: 10px 0 0; font-size: .75rem; opacity: .8; }
.compro-pap .cod { display: block; height: 34px; margin: 16px 0 4px; background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 0 5px, currentColor 0 3px, transparent 0 9px); opacity: .85; }
.compro-pap .id { display: block; text-align: center; font-size: .6875rem; opacity: .62; letter-spacing: .1em; }
.compro-txt { max-width: 34ch; margin: 14px 0 18px; color: var(--mut); min-height: 3em; }
.compro-acc { display: grid; justify-items: center; gap: 12px; width: min(340px, 100%); }
.compro-acc .btn { width: 100%; }
.compro-acc .lnk { font-size: .9375rem; }
@media (prefers-reduced-motion: reduce) { .compro-pap { transition: none; } }`;
  if (!document.getElementById('reserva-base')) { const st = document.createElement('style'); st.id = 'reserva-base'; st.textContent = BASE; document.head.prepend(st) }

  /* ================= MOTOR ================= */
  function motor(op = {}) {
    let DB = AG.iniciar(AG.Store.cargar(), window.DATOS || {});
    const D = AG.aplicarAjustes(window.DATOS || {}, DB.ajustes);
    const T = D.turnos || {}, N = D.negocio || {}, PG = D.pagos || {}, SENA = Math.max(0, Math.min(100, +PG.sena || 0));
    /* el aviso junta lo que diga la página, la política de cancelación y la seña */
    const R = { ...(D.reserva || {}), aviso: [(D.reserva || {}).aviso, D.politica, SENA ? `Para confirmar el turno se pide una seña del ${SENA}% por transferencia.` : ''].filter(Boolean).join(' ') };
    const X = { servicio: 'Servicio', profesional: 'Profesional', confirmar: 'Confirmar por WhatsApp', ...(op.textos || {}) };
    const nombre = N.nombre || 'el local';
    const tel = AG.waNum(D.whatsapp);
    const wa = t => `https://wa.me/${tel}${t ? '?text=' + encodeURIComponent(t) : ''}`;
    const SV = (D.servicios || []).filter(s => s && s.nombre).map((s, i) => ({ ...s, i, min: AG.durMin(s.duracion) }));
    const PR = (D.profesionales || []).filter(p => p && p.nombre).map((p, i) => ({ ...p, i, d: p.dias ? [].concat(p.dias).map(AG.dia) : null }));
    const EX = (D.adicionales || []).filter(a => a && a.nombre);
    const hace = (p, s) => !s || !p.servicios || p.servicios === 'todos' || [].concat(p.servicios).some(n => String(n).trim().toLowerCase() === String(s.nombre).toLowerCase());
    const trabaja = (p, d) => !p.d || p.d.includes(d.getDay());
    const cerr = (T.diasCerrados || []).map(AG.dia), fc = T.fechasCerradas || [];
    const abre = d => !cerr.includes(d.getDay()) && !fc.includes(AG.iso(d));
    const horasDe = d => ((T.horasPorDia || {})[AG.DIAS[d.getDay()]] || T.horas || []).map(AG.hora0);
    const DIASL = []; for (let k = 0; DIASL.length < (T.diasAMostrar || 365) && k < 400; k++) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k); DIASL.push(d) }
    const yaPaso = (d, h) => { const a = new Date(); return AG.iso(d) === AG.iso(a) && AG.aMin(h) < a.getHours() * 60 + a.getMinutes() + (+T.anticipacionMinutos || 0) };
    const enFranja = (s, h) => !s || ((!s.desde || AG.aMin(h) >= AG.aMin(s.desde)) && (!s.hasta || AG.aMin(h) < AG.aMin(s.hasta)));
    const recargar = () => { DB = AG.Store.cargar() };
    /* s: servicio (o {min}) · pi: índice de profesional, -1 = cualquiera */
    function libres(d, h, s, pi = -1) {
      if (!abre(d) || yaPaso(d, h) || !enFranja(s, h)) return [];
      const dur = s ? (s.min || 40) : 40;
      if (!PR.length) return AG.choca(DB, AG.iso(d), h, dur, null) ? [] : [null];
      const cand = pi >= 0 ? [PR[pi]] : PR.filter(p => hace(p, s));
      return cand.filter(p => p && trabaja(p, d) && !AG.choca(DB, AG.iso(d), h, dur, p.nombre));
    }
    const horasLibres = (d, s, pi) => horasDe(d).filter(h => libres(d, h, s, pi).length);
    function proximoLibre(s, pi) {
      for (const d of DIASL) { const h = horasLibres(d, s, pi)[0]; if (h) { const k = Math.round((d - DIASL[0]) / 864e5); return { d, h, texto: `${k === 0 ? 'Hoy' : k === 1 ? 'Mañana' : CORTO[d.getDay()] + ' ' + d.getDate()}, ${h} h` } } }
      return null;
    }
    /* guardar el turno y armar el mensaje (acá se conecta una base de datos)
       o = { s: servicio o {nombre,min,precio}, pi, d: Date, h, nombre, whatsapp, extras: [índices] } */
    function confirmar(o) {
      recargar();
      const s = o.s, d = o.d, extras = (o.extras || []).map(i => EX[i]).filter(Boolean);
      const dur = (s.min || 40) + extras.reduce((a, x) => a + AG.durMin(x.duracion || 0), 0);
      /* el lugar se mide con el tiempo total (servicio + adicionales) para que no se pise con otro turno */
      const lib = libres(d, o.h, { ...s, min: dur }, o.pi ?? -1);
      if (!lib.length) return null;
      const p = (o.pi ?? -1) >= 0 ? PR[o.pi] : lib[0];
      const precio = typeof s.precio === 'number' ? s.precio + extras.reduce((a, x) => a + (+x.precio || 0), 0) : null;
      const servicio = s.nombre + (extras.length ? ' + ' + extras.map(x => x.nombre).join(' + ') : '');
      const guardar = { fecha: AG.iso(d), hora: o.h, dur, servicio, precio, profesional: p ? p.nombre : null, cliente: { nombre: o.nombre.trim(), whatsapp: o.whatsapp.trim() }, origen: 'web' };
      if (o.nota) guardar.nota = String(o.nota).trim();
      const t = AG.nuevoTurno(DB, guardar); AG.Store.guardar(DB);
      const ft = fechaTexto(d), sena = SENA && precio != null ? Math.round(precio * SENA / 100) : null;
      const msg = [`Hola ${nombre}! Quiero reservar un turno:`, '', `• ${X.servicio}: ${servicio}${precio != null ? ' — ' + plata(precio) : ''}`, p ? `• ${X.profesional}: ${p.nombre}${(o.pi ?? -1) < 0 && PR.length > 1 ? ' (el primero libre)' : ''}` : null, `• Día: ${ft}`, `• Hora: ${o.h} h`, sena != null ? `• Seña (${SENA}%): ${plata(sena)}${PG.alias ? ' — alias ' + PG.alias + (PG.titular ? ' a nombre de ' + PG.titular : '') : ''}` : null, `• Nombre: ${guardar.cliente.nombre}`, `• Mi WhatsApp: ${guardar.cliente.whatsapp}`, guardar.nota ? `• ${guardar.nota}` : null, '', R.mensajeFinal || '¿Me lo confirman? ¡Gracias!'].filter(x => x !== null).join('\n');
      const r = { ...t, fechaTexto: ft, wa: wa(msg), sena };
      window.__ultimaReserva = r;
      return r;
    }
    AG.Store.escuchar(() => { recargar(); if (op.alCambiar) op.alCambiar() });
    return { D, N, X, R, SV, PR, EX, DIASL, CORTO, MES, NOMD, nombre, tel, wa, esc, plata, fechaTexto, hace, trabaja, abre, horasDe, libres, horasLibres, proximoLibre, enFranja, confirmar, recargar, durTexto: AG.durTexto, iso: AG.iso };
  }

  /* ================= COMPROBANTE ================= */
  function dibujar(r, M) {
    const W = 600, filas = [['Servicio', r.servicio], r.profesional ? [M.X.profesional, r.profesional] : null, ['Día', r.fechaTexto], ['Hora', r.hora + ' h'], ['A nombre de', r.cliente.nombre]].filter(Boolean);
    const alias = (M.D.pagos || {}).alias;
    const H = 260 + filas.length * 40 + (r.precio != null ? 60 : 0) + (alias ? 50 : 0) + 120;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    const tinta = (cs.getPropertyValue('--ink') || '#111').trim() || '#111';
    x.fillStyle = '#fbfaf7'; x.fillRect(0, 0, W, H);
    x.fillStyle = tinta; x.textBaseline = 'alphabetic';
    const mono = n => `${n}px ui-monospace, Menlo, Consolas, monospace`;
    x.font = 'bold ' + mono(30); x.textAlign = 'center'; x.fillText(M.nombre, W / 2, 80);
    x.font = mono(20); x.fillText('Comprobante de turno', W / 2, 115);
    const linea = y => { x.setLineDash([6, 6]); x.beginPath(); x.moveTo(40, y); x.lineTo(W - 40, y); x.strokeStyle = tinta; x.stroke(); x.setLineDash([]) };
    linea(145); let y = 195;
    filas.forEach(([k, v]) => { x.font = mono(21); x.textAlign = 'left'; x.globalAlpha = .6; x.fillText(k, 40, y); x.globalAlpha = 1; x.textAlign = 'right'; x.fillText(String(v).slice(0, 30), W - 40, y); y += 40 });
    if (r.precio != null) { linea(y - 14); y += 30; x.font = 'bold ' + mono(24); x.textAlign = 'left'; x.fillText('Total', 40, y); x.textAlign = 'right'; x.fillText(plata(r.precio), W - 40, y); y += 30 }
    if (alias) { x.font = mono(18); x.textAlign = 'left'; x.globalAlpha = .75; x.fillText('Alias para transferir: ' + alias, 40, y + 20); x.globalAlpha = 1; y += 50 }
    for (let i = 0, cx = 60; cx < W - 60; i++) { const w = [2, 4, 2, 3, 6, 2][i % 6]; x.fillRect(cx, y + 20, w, 56); cx += w + [4, 3, 6, 4, 3, 5][i % 6] }
    x.font = mono(16); x.textAlign = 'center'; x.globalAlpha = .6; x.fillText('TURNO ' + String(r.id).replace(/\W/g, '').slice(-8).toUpperCase(), W / 2, y + 104); x.globalAlpha = 1;
    return c;
  }
  function descargar(r, M) {
    try {
      const c = dibujar(r, M), a = document.createElement('a');
      a.download = `turno-${M.nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${r.fecha}-${r.hora.replace(':', '')}.png`;
      a.href = c.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove();
      window.__descargado = a.download; return true;
    } catch (e) { return false }
  }
  function comprobante(lugar, r, M, op = {}) {
    const alias = (M.D.pagos || {}).alias;
    const cod = String(r.id).replace(/\W/g, '').slice(-8).toUpperCase();
    lugar.innerHTML = `<div class="compro" role="status">
      <div class="compro-imp" id="cImp">Imprimiendo tu comprobante</div>
      <div class="compro-ran"><div class="compro-pap"><b class="t">${esc(M.nombre)}</b><dl>
        <div><dt>${esc(M.X.servicio)}</dt><dd>${esc(r.servicio)}</dd></div>
        ${r.profesional ? `<div><dt>${esc(M.X.profesional)}</dt><dd>${esc(r.profesional)}</dd></div>` : ''}
        <div><dt>Día</dt><dd>${esc(r.fechaTexto)}</dd></div><div><dt>Hora</dt><dd>${esc(r.hora)} h</dd></div>
        <div><dt>A nombre de</dt><dd>${esc(r.cliente.nombre)}</dd></div></dl>
        ${r.precio != null ? `<p class="tot"><span>Total</span><span>${esc(plata(r.precio))}</span></p>` : ''}
        ${r.sena ? `<p class="ali">Seña para confirmar: <b>${esc(plata(r.sena))}</b>${alias ? ` · alias <b>${esc(alias)}</b>` : ''}</p>` : alias ? `<p class="ali">Si querés señar, alias: <b>${esc(alias)}</b></p>` : ''}
        <i class="cod" aria-hidden="true"></i><span class="id">TURNO ${esc(cod)}</span></div></div>
      <p class="compro-txt" id="cTxt"></p>
      <div class="compro-acc"><a class="btn" id="cWa" href="${esc(r.wa)}" target="_blank" rel="noopener" hidden>Abrir WhatsApp</a>${window.Calendario ? Calendario.html() : ''}<button class="lnk" type="button" id="cDes">Descargar comprobante</button>${op.otro ? `<button class="lnk" type="button" id="cOtro">Reservar otro turno</button>` : ''}</div>
    </div>`;
    const C = lugar.querySelector('.compro'), $ = s => lugar.querySelector(s);
    $('#cDes').onclick = () => descargar(r, M);
    if (op.otro) $('#cOtro').onclick = op.otro;
    const rapido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => requestAnimationFrame(() => C.classList.add('baja')));
    const t1 = rapido ? 50 : 1550;
    setTimeout(() => {
      const ok = descargar(r, M);
      $('#cImp').textContent = ok ? 'Comprobante descargado' : 'Comprobante listo';
      $('#cTxt').textContent = 'En 2 segundos te abrimos WhatsApp con tu turno para que nos lo mandes.';
      setTimeout(() => {
        C.classList.remove('baja'); C.classList.add('sube');
        $('#cImp').textContent = 'Abriendo WhatsApp…';
        setTimeout(() => {
          const w = window.open(r.wa, '_blank', 'noopener');
          window.__wa = window.__wa || r.wa;
          $('#cWa').hidden = false;
          $('#cImp').textContent = 'Turno pedido';
          $('#cTxt').textContent = w === null ? 'Tu navegador no dejó abrir WhatsApp solo. Tocá el botón para mandarnos el turno.' : `${r.cliente.nombre.split(' ')[0]}, mandá el mensaje de WhatsApp y te confirmamos. El comprobante quedó en tus descargas.`;
          if (op.alTerminar) op.alTerminar();
        }, rapido ? 0 : 650);
      }, 2000);
    }, t1);
    window.__ultimaReserva = r;
  }

  /* ================= HOJA LATERAL (barbería) ================= */
  function montar(op = {}) {
    const M = motor({ ...op, alCambiar: () => { if (hoja.open) { pintarDias(); pintarHoras() } } });
    const X = { titulo: 'Reservar turno', dia: 'Día', hora: 'Hora', ...M.X, ...(op.textos || {}) };
    const { SV, PR, EX, DIASL, CORTO } = M;
    const cats = [...new Set(SV.map(s => s.categoria).filter(Boolean))];
    const hoja = document.createElement('dialog');
    hoja.className = 'hoja' + (op.clase ? ' ' + op.clase : ''); hoja.id = 'hoja'; hoja.setAttribute('aria-labelledby', 'hojaT');
    hoja.innerHTML = `<div class="hoja-in">
  <div class="hoja-top"><h2 id="hojaT">${esc(X.titulo)}</h2><button class="cerrar" type="button" id="cerrar" aria-label="Cerrar">×</button></div>
  <div id="form">
    <fieldset class="bloque" id="bSvc"><legend><span>${esc(X.servicio)}</span><em class="elegido" id="eSvc"></em></legend><div class="opc-svc" id="oSvc"></div></fieldset>
    ${EX.length ? `<fieldset class="bloque" id="bEx"><legend><span>Sumale algo</span><em class="elegido" id="eEx"></em></legend><div class="opc-ex" id="oEx"></div><button class="lnk seguir" type="button" data-seguir>Seguir sin sumar nada ↓</button></fieldset>` : ''}
    ${PR.length ? `<fieldset class="bloque" id="bPro"><legend><span>${esc(X.profesional)}</span><em class="elegido" id="ePro"></em></legend><div class="opc-pro desvanece" id="oPro"></div></fieldset>` : ''}
    <fieldset class="bloque" id="bDia"><legend><span>${esc(X.dia)}</span><em class="elegido" id="eDia"></em></legend><div class="opc-dia desvanece" id="oDia"></div></fieldset>
    <fieldset class="bloque" id="bHora"><legend><span>${esc(X.hora)}</span><em class="elegido" id="eHora"></em></legend><div class="opc-hora" id="oHora"></div></fieldset>
    <div class="bloque datos-c"><div class="campo"><label for="cn">Nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
  </div>
  <div class="hoja-pie" id="pie"><p class="resumen" id="resumen"></p>${M.R.aviso ? `<p class="aviso">${esc(M.R.aviso)}</p>` : ''}<button class="btn" type="button" id="confirmar" disabled></button></div>
  <div class="listo" id="listo" hidden></div>
</div>`;
    document.body.appendChild(hoja);
    const $ = s => hoja.querySelector(s);
    const st = { s: null, p: -1, d: null, h: null, ex: [] };
    const svc = () => st.s != null ? SV[st.s] : null;
    const conEx = () => { const s = svc(); if (!s) return null; const ex = st.ex.map(i => EX[i]); return { ...s, min: s.min + ex.reduce((a, x) => a + AG.durMin(x.duracion || 0), 0) } };
    const filaSvc = s => `<label class="o-svc"><input type="radio" name="svc" value="${s.i}" ${st.s === s.i ? 'checked' : ''}><span class="o-t"><b>${esc(s.nombre)}</b><small>${esc([s.duracion || M.durTexto(s.min), s.desde && s.hasta ? `de ${s.desde} a ${s.hasta} h` : ''].filter(Boolean).join(' · '))}</small>${s.detalle ? `<span class="o-d">${esc(s.detalle)}</span>` : ''}</span><em>${esc(plata(s.precio))}</em><i class="tick" aria-hidden="true"></i></label>`;
    function pintarSvc() {
      $('#oSvc').innerHTML = cats.length ? cats.map(c => `<p class="o-cat">${esc(c)}</p>` + SV.filter(s => s.categoria === c).map(filaSvc).join('')).join('') + SV.filter(s => !s.categoria).map(filaSvc).join('') : SV.map(filaSvc).join('');
    }
    const exAplican = () => { const s = svc(); return s ? AG.exDe(EX, s.nombre) : [] };
    function pintarEx() { if (!EX.length) return; const L = exAplican(), b = $('#bEx'); if (b) b.hidden = !L.length; st.ex = st.ex.filter(i => L.some(o => o.i === i)); $('#oEx').innerHTML = L.map(({ x, i }) => `<label class="o-ex"><input type="checkbox" value="${i}" ${st.ex.includes(i) ? 'checked' : ''}><span>${esc(x.nombre)}</span><em>+ ${esc(plata(x.precio))}</em></label>`).join('') }
    function pintarPro() {
      if (!PR.length) return;
      const s = svc(); if (st.p >= 0 && !M.hace(PR[st.p], s)) st.p = -1;
      const cual = M.D.cualquieraTexto === null ? null : M.D.cualquieraTexto || ['Cualquiera', 'el primero libre'];
      $('#oPro').innerHTML = (cual ? `<label class="o-pro"><input type="radio" name="pro" value="-1" ${st.p === -1 ? 'checked' : ''}><span class="av av0">✦</span><b>${esc(cual[0])}</b><small>${esc(cual[1] || '')}</small></label>` : '')
        + PR.map(p => M.hace(p, s) ? `<label class="o-pro"><input type="radio" name="pro" value="${p.i}" ${st.p === p.i ? 'checked' : ''}><span class="av">${p.foto ? `<img src="${esc(p.foto)}" alt="" onerror="this.remove()">` : ''}<i>${esc(p.nombre.charAt(0))}</i></span><b>${esc(p.nombre)}</b><small>${esc(p.especialidad || '')}</small></label>` : '').join('');
    }
    function pintarDias() {
      const s = conEx();
      $('#oDia').innerHTML = DIASL.map((d, i) => { const hay = M.abre(d) && M.horasLibres(d, s, st.p).length; return `<label class="o-dia" data-f="${M.iso(d)}"><input type="radio" name="dia" value="${i}" ${st.d === i ? 'checked' : ''} ${hay ? '' : 'disabled'}><span>${i === 0 ? 'Hoy' : CORTO[d.getDay()]}</span><b>${d.getDate()}</b>${hay && hay <= 2 ? `<i class="pocos">Queda${hay === 1 ? '' : 'n'} ${hay}</i>` : ''}</label>` }).join('');
    }
    function pintarHoras() {
      if (st.d == null) { $('#oHora').innerHTML = '<p class="vacio">Elegí un día para ver los horarios.</p>'; return }
      const d = DIASL[st.d], hs = M.horasDe(d), s = conEx();
      const ok = hs.map(h => M.libres(d, h, s, st.p).length > 0);
      if (st.h && !ok[hs.indexOf(st.h)]) st.h = null;
      $('#oHora').innerHTML = hs.map((h, i) => `<label class="o-hora"><input type="radio" name="hora" value="${h}" ${st.h === h ? 'checked' : ''} ${ok[i] ? '' : 'disabled'}><span>${h}</span></label>`).join('') + (ok.some(Boolean) ? '' : '<p class="vacio">No quedan horarios este día. Probá con otro.</p>');
    }
    function resumen() {
      const s = svc(), d = st.d != null ? DIASL[st.d] : null, ex = st.ex.map(i => EX[i]);
      const total = s && typeof s.precio === 'number' ? s.precio + ex.reduce((a, x) => a + (+x.precio || 0), 0) : null;
      const listo = s && d && st.h && $('#cn').value.trim().length > 1 && $('#ct').value.replace(/\D/g, '').length >= 8;
      $('#eSvc').textContent = s ? s.nombre : '';
      if ($('#eEx')) $('#eEx').textContent = ex.length ? ex.map(x => x.nombre).join(', ') : '';
      if ($('#ePro')) $('#ePro').textContent = s || st.p >= 0 ? (st.p >= 0 ? PR[st.p].nombre : (M.D.cualquieraTexto || ['Cualquiera'])[0] || '') : '';
      $('#eDia').textContent = d ? (st.d === 0 ? 'Hoy' : CORTO[d.getDay()] + ' ' + d.getDate()) : '';
      $('#eHora').textContent = st.h ? st.h + ' h' : '';
      ['bSvc', 'bPro', 'bDia', 'bHora'].forEach((b, k) => { const el = $('#' + b); if (el) el.classList.toggle('ok', !![s, s, d, st.h][k]) });
      $('#resumen').innerHTML = s ? `<span class="r-t"><b>${esc(s.nombre)}${ex.length ? ' + ' + esc(ex.map(x => x.nombre).join(' + ')) : ''}</b>${st.p >= 0 ? ' con ' + esc(PR[st.p].nombre) : ''}${d ? `, ${esc(M.fechaTexto(d).toLowerCase())}` : ''}${st.h ? ` a las ${esc(st.h)} h` : ''}</span><span class="r-p">${esc(plata(total))}</span>` : `<span class="r-t">Elegí ${esc(X.servicio.toLowerCase())}, día y hora.</span>`;
      $('#confirmar').disabled = !listo;
      $('#confirmar').textContent = listo ? X.confirmar : !s ? `Elegí ${X.servicio.toLowerCase()}` : !d || !st.h ? 'Elegí día y hora' : 'Completá tus datos';
    }
    /* avance automático: cada elección baja sola al paso siguiente dentro de la hoja */
    const rapido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ver = el => { if (!el) return; const fm = $('#form'); setTimeout(() => fm.scrollTo({ top: Math.max(0, el.offsetTop - fm.offsetTop - 8), behavior: rapido ? 'auto' : 'smooth' }), 150) };
    const vis = id => { const e = $(id); return e && !e.hidden ? e : null };
    const sigPaso = desde => ver(desde === 'svc' ? (vis('#bEx') || $('#bPro') || $('#bDia')) : desde === 'ex' ? ($('#bPro') || $('#bDia')) : desde === 'pro' ? $('#bDia') : desde === 'dia' ? $('#bHora') : $('.datos-c'));
    const todo = () => { pintarSvc(); pintarEx(); pintarPro(); pintarDias(); pintarHoras(); resumen() };
    function abrir(o = {}) {
      M.recargar();
      if (o.s != null) st.s = o.s;
      if (o.p != null) { st.p = o.p; if (st.s != null && !M.hace(PR[st.p], SV[st.s])) st.s = null }
      if (o.d != null) { const k = typeof o.d === 'number' ? o.d : DIASL.findIndex(x => M.iso(x) === o.d); if (k >= 0) { st.d = k; st.h = o.h || null } }
      if (st.s != null && st.h && !M.enFranja(SV[st.s], st.h)) st.s = null;
      $('#form').hidden = false; $('#pie').hidden = false; $('#listo').hidden = true;
      todo(); hoja.showModal();
      requestAnimationFrame(() => { const f = hoja.querySelector(st.s == null ? 'input[name="svc"]' : st.d != null && st.h ? '#cn' : st.p < 0 && PR.length && o.p == null ? 'input[name="pro"]' : 'input[name="dia"]:not(:disabled)'); if (f) { f.focus({ preventScroll: true }); if (st.s != null) { const b = f.closest('.bloque'), fm = $('#form'); fm.scrollTop = Math.max(0, b.offsetTop - fm.offsetTop - 8) } } });
    }
    $('#form').addEventListener('change', e => {
      const t = e.target;
      if (t.name === 'svc') { st.s = +t.value; pintarEx(); pintarPro(); pintarDias(); pintarHoras(); sigPaso('svc') }
      if (t.type === 'checkbox') { const antes = st.ex.length; st.ex = [...$('#oEx').querySelectorAll('input:checked')].map(x => +x.value); pintarDias(); pintarHoras(); if (!antes && st.ex.length) setTimeout(() => sigPaso('ex'), 450) }
      if (t.name === 'pro') { st.p = +t.value; pintarDias(); pintarHoras(); sigPaso('pro') }
      if (t.name === 'dia') { st.d = +t.value; st.h = null; pintarHoras(); sigPaso('dia') }
      if (t.name === 'hora') { st.h = t.value; sigPaso('hora') }
      resumen();
    });
    $('#form').addEventListener('click', e => { if (e.target.closest('[data-seguir]')) sigPaso('ex') });
    $('#cn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#ct').focus() } });
    ['#cn', '#ct'].forEach(s => $(s).addEventListener('input', resumen));
    $('#cerrar').onclick = () => hoja.close();
    hoja.addEventListener('click', e => { if (e.target === hoja) hoja.close() });
    $('#confirmar').onclick = () => {
      const r = M.confirmar({ s: svc(), pi: st.p, d: DIASL[st.d], h: st.h, nombre: $('#cn').value, whatsapp: $('#ct').value, extras: st.ex });
      if (!r) { st.h = null; pintarDias(); pintarHoras(); resumen(); $('#oHora').insertAdjacentHTML('afterbegin', '<p class="vacio aviso-r">Ese horario se acaba de ocupar. Elegí otro.</p>'); return }
      $('#form').hidden = true; $('#pie').hidden = true; $('#listo').hidden = false;
      comprobante($('#listo'), r, M, { otro: () => { st.s = null; st.p = -1; st.d = null; st.h = null; st.ex = []; abrir() }, alTerminar: op.alReservar && (() => op.alReservar(r)) });
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-reservar]'); if (!b) return;
      e.preventDefault();
      abrir({ s: b.dataset.svc != null ? +b.dataset.svc : null, p: b.dataset.pro != null ? +b.dataset.pro : null, d: b.dataset.dia || null, h: b.dataset.hora || null });
    });
    return { ...M, st, abrir, hoja };
  }
  window.Reserva = { motor, comprobante, montar, descargar };
})();
