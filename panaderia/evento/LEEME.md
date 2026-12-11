# Diseño 4 · Mesa Larga (demo panadería)
Papel, verde bosque y cobre; Cormorant Garamond + Jost.
- Firma: **armador de eventos en 3 pasos**: ocasión (cumpleaños, oficina, baby shower, casamiento) → cuántos son (slider y atajos) → la mesa.
- Según la ocasión y los invitados propone cantidades (`eventos[].items[].por` en `datos.js`: una unidad cada tantas personas). Se ajustan con − / + y el total se recalcula.
- Termina en un **pedido de presupuesto** (fecha, datos, nota) por WhatsApp, que queda en el panel como "Pedido para evento". `anticipacion` = días mínimos para la fecha.
- En el celu las ocasiones se deslizan hacia el costado.
- Debajo, "O pedí por producto" con el mostrador completo y "Tu pedido".
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`.
