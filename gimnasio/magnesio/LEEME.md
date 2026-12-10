# Diseño 3 · Magnesio (demo gimnasio) — con turnos y panel
Gimnasio y spinning: negro y amarillo flúo; Saira Condensed + Barlow.
- Firma: la clase de hoy como un cronómetro partido en bloques (tocás un bloque y ves qué se hace) y las clases como un marcador con los lugares libres.
- Debajo del marcador: horario de sala libre y "¿no te cierra ningún horario?" por WhatsApp.
- La reserva entra por el costado (en celu sube desde abajo), con comprobante. Planes sin pago online.
- Panel (admin/): igual que Yunque; en "Textos, fotos y secciones" se cambian el entrenamiento de cada día (`wod`), los bloques (`sesion`), y `salaLibre`.
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`.
Panel, `gym.js`, `agenda.js` y `reserva.js` se regeneran con `node _comun/adaptar-panel-gimnasio.mjs demos/gimnasio/magnesio`.
