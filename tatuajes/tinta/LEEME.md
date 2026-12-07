# Plantilla tatuajes (Tinta Fina Estudio)

Estudio de tatuajes oscuro y editorial: negro, hueso y un rojo tinta. Títulos en Instrument Serif itálica gigante, texto en Space Grotesk y rótulos en Space Mono.

## Cómo se ve
- Portada a pantalla completa con foto en blanco y negro (con paralaje) y el título que aparece palabra por palabra.
- **Trabajos** en mosaico, con filtro por estilo. Cada foto dice el estilo y quién lo hizo.
- **Quiénes tatúan**: cada artista con foto redonda, sus estilos y "Ver sus trabajos", que filtra la galería por esa persona.
- **Tu próximo tatuaje** (fondo claro):
  - Una silueta del cuerpo, de frente y de espalda, donde tocás la zona (también hay una lista de zonas).
  - Una regla para el tamaño en cm, el estilo, el artista, la idea y tu nombre.
  - Arma el pedido de presupuesto por WhatsApp.
- Precios (pieza mínima y cómo se presupuesta) y cuidados después de tatuarte.
- Pie con el nombre gigante que se estira al llegar, dirección y horarios.

## Qué cambiar por cliente
Todo en `datos.js`: nombre, colores, WhatsApp, dirección, `semana`, horarios, portada, artistas (nombre, estilos, texto, foto), trabajos (foto, estilo, artista), zonas, precios y cuidados. Después correr `node aplicar-datos.mjs`. Usa `assets/local.js` (gastronomía) y `assets/fino.js` (movimiento).

## Letras
Instrument Serif, Space Grotesk y Space Mono, de Google Fonts.

## Probar
`cd ../pruebas && node probar.mjs tatuajes`

Artistas, trabajos y precios son de EJEMPLO.
