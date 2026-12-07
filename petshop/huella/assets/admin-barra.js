/* Barra de acceso al panel del negocio (admin/). Se agrega al final de la página. */
(() => {
  if (document.querySelector('.adm-barra')) return;
  const st = document.createElement('style');
  st.textContent = `.adm-barra{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 14px;padding:18px 20px calc(18px + env(safe-area-inset-bottom));background:#000;color:#f1ece4;border-top:1px solid rgba(255,255,255,.08);text-decoration:none;font:500 .9rem/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;transition:background .2s}.adm-barra small{font-size:.8rem;opacity:.65}.adm-barra i{font-style:normal;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--acc,#c2412d);color:#111;transition:transform .2s}.adm-barra:hover{background:#0d0d0d}.adm-barra:hover i{transform:translateX(3px)}`;
  document.head.appendChild(st);
  const a = document.createElement('a');
  a.className = 'adm-barra'; a.href = 'admin/index.html';
  a.innerHTML = '<span class="adm-t">Panel del negocio</span><small>Turnos, pedidos de la tienda, precios y fotos</small><i aria-hidden="true">→</i>';
  document.body.appendChild(a);
})();
