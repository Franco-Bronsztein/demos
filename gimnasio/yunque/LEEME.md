# Diseño 1 · Yunque (demo gimnasio) — con turnos y panel
Base: plantilla `gimnasio`. Grafito y naranja de obra; Antonio + Public Sans.
- Firma: nombre gigante de borde a borde detrás de la foto recortada, cinta curva y la semana en bloques con cupos.
- Clase de prueba en 3 toques: botón "Clase de prueba gratis" → clase → confirmar. La reserva es una ficha que sube desde abajo, con comprobante.
- Planes mensual / trimestral / anual (el ahorro se calcula solo). Sin pago online.
- Panel (admin/): Hoy, Semana, Reservas, Socios (cuotas y vencimientos), Reporte y Ajustes (clases y cupos, actividades, planes, profes, feriados, textos y fotos).
Cambiar todo en `datos.js` y correr `node aplicar-datos.mjs`.
El panel, `assets/gym.js`, `agenda.js` y `reserva.js` los arma `node _comun/adaptar-panel-gimnasio.mjs demos/gimnasio/yunque` (no editarlos acá).
