/* Ayudas compartidas de las plantillas de gastronomía de Medida Web (hamburguesería, pizzería, bodegón…).
   Lee datos.js y da: colores, formato de plata, link de WhatsApp, "abierto ahora" y la consulta por WhatsApp.
   Es el mismo archivo en todas: si se arregla algo acá, copiarlo a las demás. No hace falta tocarlo. */
window.Local = (() => {
  const D = window.DATOS || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => typeof n === 'number' ? '$' + n.toLocaleString('es-AR') : String(n ?? '');
  const tel = String(D.whatsapp || '').replace(/\D/g, '').replace(/^0/, '').replace(/^(\d{2,4})15/, '$1');
  const num = tel ? (tel.startsWith('54') ? tel : '549' + tel) : '';
  const wa = msg => num ? `https://wa.me/${num}?text=${encodeURIComponent(msg)}` : '#';
  const nombre = (D.negocio || {}).nombre || 'el local';
  const mapa = D.mapa || (D.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.direccion + ', Argentina') : '');
  const ig = (D.redes || {}).instagram ? String(D.redes.instagram).replace('@', '') : '';

  /* colores: cada plantilla dice qué clave de datos.js va a qué variable CSS */
  const colores = mapaVars => Object.entries(D.colores || {}).forEach(([k, v]) => mapaVars[k] && /^#[0-9a-f]{3,8}$/i.test(v) && document.documentElement.style.setProperty(mapaVars[k], v));

  /* "abierto ahora" con D.semana = { lun: '19:30-00:30', mar: '', ... } (vacío = cerrado; pasa la medianoche si cierra después) */
  const DIAS = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'], NOMD = { dom: 'domingo', lun: 'lunes', mar: 'martes', mie: 'miércoles', jue: 'jueves', vie: 'viernes', sab: 'sábado' };
  const aMin = h => { const [a, b] = String(h).split(':').map(Number); return a * 60 + (b || 0) };
  const rango = r => { if (!r) return null; const [a, b] = r.split('-').map(s => s.trim()); let x = aMin(a), y = aMin(b); if (y <= x) y += 1440; return [x, y, a, b] };
  function estado(ahora = new Date()) {
    const S = D.semana; if (!S) return null;
    const d = ahora.getDay(), m = ahora.getHours() * 60 + ahora.getMinutes();
    const ay = rango(S[DIAS[(d + 6) % 7]]); if (ay && ay[1] > 1440 && m < ay[1] - 1440) return { abierto: true, txt: `Abierto hasta las ${ay[3]} h` };
    const hoy = rango(S[DIAS[d]]);
    if (hoy && m >= hoy[0] && m < hoy[1]) return { abierto: true, txt: `Abierto hasta las ${hoy[3]} h` };
    if (hoy && m < hoy[0]) return { abierto: false, txt: `Abre hoy a las ${hoy[2]} h` };
    for (let k = 1; k <= 7; k++) { const dd = DIAS[(d + k) % 7], r = rango(S[dd]); if (r) return { abierto: false, txt: `Abre ${k === 1 ? 'mañana' : 'el ' + NOMD[dd]} a las ${r[2]} h` } }
    return { abierto: false, txt: 'Cerrado por ahora' };
  }

  /* consulta por WhatsApp: nada de pago online, el local confirma por mensaje */
  function consulta(items, extra) {
    const L = [`Hola ${nombre}! Quería consultar:`, ''];
    items.forEach(i => L.push(`• ${i.cant > 1 ? i.cant + ' × ' : ''}${i.nombre}${i.detalle ? ' (' + i.detalle + ')' : ''}${typeof i.precio === 'number' ? ' — ' + plata(i.precio * (i.cant || 1)) : ''}`));
    const tot = items.reduce((a, i) => a + (typeof i.precio === 'number' ? i.precio * (i.cant || 1) : 0), 0);
    if (tot && items.length > 1) L.push('', `Total aproximado: ${plata(tot)}`);
    if (extra) L.push('', extra);
    L.push('', '¿Está disponible? ¡Gracias!');
    const msg = L.join('\n'); window.__ultimaConsulta = { items, msg, wa: wa(msg) }; return wa(msg);
  }
  const foto = (src, alt, eager) => src ? `<img src="${esc(src)}" alt="${esc(alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.remove()">` : '';
  return { D, esc, plata, wa, nombre, mapa, ig, colores, estado, consulta, foto, DIAS, NOMD };
})();
