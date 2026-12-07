/* Panel liviano para plantillas sin agenda de turnos (consultas por WhatsApp).
   Edita todo el contenido de la página con EditorContenido y lo guarda en este navegador. */
(() => {
  const D0 = JSON.parse(JSON.stringify(window.DATOS || {}));
  const nombre = (D0.negocio || {}).nombre || 'Mi negocio';
  const slug = String(nombre).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnos';
  const KEY = 'agenda-' + slug;
  const cargar = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { turnos: [], ajustes: {}, notas: {}, nextId: 1 } } catch (e) { return { turnos: [], ajustes: {}, notas: {}, nextId: 1 } } };
  const ac = (D0.colores || {}).acento; if (ac) document.documentElement.style.setProperty('--acc', ac);
  document.title = 'Panel · ' + nombre;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = t => { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600) };
  const ver = '<svg class="i" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  function render() {
    const db = cargar(), aj = db.ajustes || {}, D = Object.assign(JSON.parse(JSON.stringify(D0)), JSON.parse(JSON.stringify(aj.contenido || {})));
    document.getElementById('app').innerHTML = `<div class="adm adm-l"><header class="topm"><div class="lg">${esc((D.negocio || {}).logoTexto || nombre)}</div><small class="mut">Panel del negocio</small><span class="sp"></span><a class="btn gh xs" href="../index.html" target="_blank" rel="noopener">${ver}Ver la página</a></header>
      <main class="main"><div id="view"><div class="mh"><div><h1>Tu página</h1><p>Cambiá textos, fotos, precios y secciones. Se ve en la página al instante.</p></div></div><div id="ed"></div></div></main></div>`;
    EditorContenido.crear({
      cont: document.getElementById('ed'), D, D0,
      guardar: c => { const db = cargar(); db.ajustes = db.ajustes || {}; db.ajustes.contenido = c; try { localStorage.setItem(KEY, JSON.stringify(db)); toast('Cambios guardados') } catch (e) { toast('No entra más en la memoria del navegador: probá con fotos más livianas') } render() },
      restaurar: () => { const db = cargar(); if (db.ajustes) delete db.ajustes.contenido; localStorage.setItem(KEY, JSON.stringify(db)); toast('Volvió a lo original'); render() }
    });
  }
  render();
})();
