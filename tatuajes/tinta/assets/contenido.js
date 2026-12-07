/* Aplica arriba de datos.js lo que el negocio cambió desde el panel (admin/ → Textos, fotos y secciones).
   Se carga justo después de datos.js. Mismo lugar de guardado que la agenda: localStorage "agenda-<nombre>". */
(() => {
  const D = window.DATOS; if (!D) return;
  const slug = String((D.negocio || {}).nombre || 'turnos').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnos';
  try { const db = JSON.parse(localStorage.getItem('agenda-' + slug)); const aj = (db && db.ajustes) || {}, c = aj.contenido; if (c) Object.assign(D, JSON.parse(JSON.stringify(c))); ['whatsapp', 'direccion'].forEach(k => { if (aj[k]) D[k] = aj[k] }); if (Array.isArray(aj.horarios)) D.horarios = aj.horarios } catch (e) { }
})();
