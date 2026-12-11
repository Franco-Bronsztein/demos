# Diseño 3 · Hora Dorada (demo panadería)
Crema, azul noche y tomate; Bricolage Grotesque + Instrument Sans.
- Firma: **momentos del día**. Desayuno, almuerzo, merienda y cena son cuatro paneles que se deslizan hacia el costado (en la compu, con flechas o pestañas); el fondo cambia de color con cada uno y la página arranca en el momento que corresponde a la hora (`?hora=15:30` para probar).
- Cada panel trae combos armados con productos de la lista (`momentos` en `datos.js`: producto, tamaño y cantidad). "Sumar combo" los pasa al pedido.
- En el celu los combos de cada panel también se deslizan.
- Todo sale por "Tu pedido" → WhatsApp.
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`.
