# Plantilla hamburguesería de noche (Humo Burgers)

Hamburguesería a la parrilla, oscura y con onda de bar: negro, hueso y un naranja brasa, titulares en Anton y texto en Space Grotesk.

## Cómo se ve
- Portada a pantalla completa con foto oscura, titular grande y una **cinta curva** con la frase del local que gira despacio (y acelera un poco al hacer scroll).
- **Carta como lista de nombres gigantes** numerados. En la compu, al pasar el mouse aparece la foto de esa hamburguesa siguiendo al cursor. Al tocar una fila se abre con la descripción y + / − (en el celular también con la foto).
- Al costado (papas, cerveza) con + / −.
- La barra: dirección, horarios y cómo llegar. Arriba, si está abierto ahora.

## La consulta
Sin pago online: lo elegido se suma en una barra abajo y "Consultar" manda la lista por WhatsApp.

## Qué cambiar por cliente
Todo en `datos.js`: nombre, colores, WhatsApp, dirección, `semana` (para "abierto ahora"), horarios, portada, `cinta` (la frase curva), carta y extras. Después correr `node aplicar-datos.mjs`. `assets/local.js` es compartido con las otras plantillas de gastronomía.

## Letras
Anton y Space Grotesk, de Google Fonts.

## Probar
`cd ../pruebas && node probar.mjs hamburgueseria-noche`

Precios y horarios son de EJEMPLO.
