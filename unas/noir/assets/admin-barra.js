/* Barra de acceso al panel del negocio (admin/). Se agrega al final de la página. */
(() => {
  if (document.querySelector('.adm-barra')) return;
  const a = document.createElement('a');
  a.className = 'adm-barra'; a.href = 'admin/index.html';
  a.innerHTML = '<span class="adm-t">Panel del negocio</span><small>Agenda, turnos y clientes</small><i aria-hidden="true">→</i>';
  document.body.appendChild(a);
})();
