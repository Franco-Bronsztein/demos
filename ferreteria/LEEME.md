# Demo ferretería (5 diseños) — sin turnos
`index.html` = selector con "Diseño 1–5" abajo, vista Compu/Celular y "Abrir sola". Se sube entera a Netlify.
1 tornillo (base taller) · 2 escuadra (base lavadero) · 3 llave (base barbería) · 4 rodillo (base óptica) · 5 bulon (base pádel).
Pedido de Franco (30/11): en ferretería NO hay turnos. Todo termina en un pedido o consulta por WhatsApp que queda en el panel.
Los 5 comparten: `assets/tienda.js` (lista + `Tienda.pedido()` para cortes, pintura, alquiler y consultas), `assets/ajustes-pagina.js`
(aplica lo cambiado en el panel) y el **panel de comercio** `admin/` (copiado de `_comun/panel-comercio/`): Pedidos, Productos, Proveedores,
Alquileres (solo bulon), Reporte mensual y Configuración. Mismo bloque de productos y servicios en `datos.js`.
Probar: `cd ../../pruebas && node probar.mjs demos/ferreteria`.
