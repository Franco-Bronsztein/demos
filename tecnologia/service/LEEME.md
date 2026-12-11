# Diseño 3 · Taller Circuito (demo tecnología)
Gris azulado, azul petróleo y verde agua; Chivo + Public Sans + JetBrains Mono.
- Firma: **diagnóstico en 3 pasos** (equipo → falla → precio estimado y tiempo, desde `service.fallas[].tabla` en `datos.js`). Termina en un pedido de presupuesto por WhatsApp que queda en el panel como "Consulta de service". No hay turnos: el equipo se lleva al taller.
- **¿Cómo va mi equipo?**: se escribe el código del taller y aparece una línea de 4 estados (recibido, diagnóstico, reparando, listo). En la demo los códigos son de ejemplo (`service.seguimiento`): CI-1042, CI-1057, CI-1031. En un cliente real se cargaría desde el panel o una planilla.
- En el celu las fallas se deslizan hacia el costado.
- Repuestos y accesorios debajo, con "Tu pedido".
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`.
