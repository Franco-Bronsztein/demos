# Diseño 1 · Huella (demo pet shop)
Base: plantilla `veterinaria` (libreta de la mascota). Crema, verde pino y naranja; Bricolage Grotesque + Figtree.
- **¿Quién viene?**: nombre, perro o gato y tamaño. La libreta se completa en vivo; el baño se cobra según el tamaño (`servicios[].porTamano`).
- **La tienda**: categorías, talles y "Solo lo que le va a Toto (talle M)" usando `tallePorTamano`. Para gatos no hay peluquería y la tienda muestra lo de gatos.
- Turnos con `assets/reserva.js` (panel). Lista con `assets/tienda.js`: se consulta por WhatsApp y queda en el panel (Hoy → Consultas nuevas).
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`. Precios por tamaño y productos también se editan en el panel → Textos, fotos y secciones.
