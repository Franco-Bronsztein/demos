# Demo heladería (5 diseños) — sin turnos
`index.html` = selector con "Diseño 1–5" abajo, vista Compu/Celular y "Abrir sola". Se sube entera a Netlify.
1 cucurucho (armador con cono) · 2 pizarra (sabores a tiza + bandeja) · 3 merengue (calculadora de tortas) · 4 termo (delivery tipo app) · 5 club (planes de potes).
Como en ferretería, NO hay turnos: todo termina en un pedido por WhatsApp que queda en el panel.
Los 5 comparten: `assets/tienda.js` (lista + `Tienda.pedido()`; con dibujos nuevos: cucurucho, pote, torta, palito, paleta, bombon, alfajor, sundae, batido, brownie, vasito),
`assets/helado.js` (motor de sabores: `Helado.cono()`, `Helado.pote()`, tamaños y cuántos sabores entran), `assets/ajustes-pagina.js` y el **panel de comercio** `admin/`
(Pedidos, Productos, Proveedores, Reporte mensual y Configuración; idéntico al de ferretería). Mismo bloque de sabores y productos en `datos.js`.
Tamaños = `talles` del producto "Helado por peso" (`conSabores: true`); `saboresMax` dice cuántos sabores entran en cada tamaño. Sabores con `hoy: false` salen como "hoy no hay".
Sin fotos: los productos se ven con un dibujo (o se pone `foto` con un link). Precios y datos de EJEMPLO.
Tipos de pedido que llegan al panel: "Pedido de la tienda", "Torta de cumpleaños" (merengue) y "Suscripción" (club).
