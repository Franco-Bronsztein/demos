/* Aplica lo que el negocio cambió desde el panel (precios, productos, textos, horarios, WhatsApp) arriba de datos.js.
   Va después de agenda.js y antes del resto de los archivos de la página. No hace falta tocarlo. */
(() => { try { const db = Agenda.Store.cargar(); window.DATOS = Agenda.aplicarAjustes(window.DATOS || {}, db.ajustes || {}) } catch (e) { } })();
