# Plantilla restaurante (Fuego Lento)

Restaurante de autor, oscuro y tranquilo: carbón, crema y un naranja brasa; títulos en Cormorant Garamond finito y texto en Hanken Grotesk.

## Cómo se ve
- Portada a pantalla completa con foto y titular grande.
- **Menú de pasos**: a la izquierda queda fijo el número del paso ("05 / 07"), el precio y una foto. A la derecha están los pasos, que se encienden de a uno al hacer scroll (en el celular, el número queda arriba).
- **Reservá tu mesa**: arranca por "¿Cuántos vienen?" con − / + y la página elige sola el tamaño de mesa. Después vienen el día, los turnos (los que no tienen lugar dicen "completo"), el nombre, el WhatsApp y una ocasión especial opcional. Para grupos grandes hay un link a WhatsApp.
- Visitanos y horarios.

## La reserva
Usa el motor de turnos (`assets/reserva.js`): elige una mesa libre del tamaño justo, guarda la reserva en el panel (`admin/`) con las personas y la ocasión en la nota, imprime el comprobante, lo descarga y abre WhatsApp.

En el panel, las mesas aparecen en "Equipo" y los tamaños de mesa en "Servicios".

## Qué cambiar por cliente
Todo en `datos.js`: nombre, colores, WhatsApp, dirección, horarios, `turnos` (horas de llegada, días cerrados, fechas cerradas), portada, `servicios` (tamaños de mesa con cuántas personas entran y cuánto dura la mesa), `profesionales` (las mesas del salón y qué tamaños entran en cada una), ocasiones y pasos. Sin `pasos`, el menú no aparece. Después correr `node aplicar-datos.mjs`.

## Letras
Cormorant Garamond y Hanken Grotesk, de Google Fonts. El panel usa las mismas.

## Probar
`cd ../pruebas && node probar.mjs restaurante`

Platos, precios, mesas y horarios son de EJEMPLO.
