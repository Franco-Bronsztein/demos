# Plantilla lavadero (Brillo Lavadero)

Lavadero de autos práctico y con fuerza: azul noche, blanco y un amarillo de cartel. Todo en Rubik bien grueso y un logo tipo cartel inclinado.

## Cómo se ve
- Portada a pantalla completa con foto (paralaje), burbujas que suben y el título que aparece palabra por palabra.
- **¿Qué traés?**: vehículos dibujados (auto chico, sedán, SUV, pick-up, moto). Al elegir uno se ilumina su columna en la **tabla de precios vehículo × lavado**. Si un lavado no se hace para ese vehículo, aparece una raya. En el celular, la tabla muestra solo la columna del vehículo elegido.
- Tocar un precio abre el **turno** ahí mismo: resumen con el vehículo dibujado y el precio, día, hora de llegada, extras (tapizados, motor), nombre, WhatsApp y patente (opcional).
- Fotos y un pie en tres columnas.

## La reserva
Usa el motor de turnos (`assets/reserva.js`): guarda en el panel (`admin/`) con el precio de ese vehículo y "Vehículo: SUV · Patente AB123CD" en la nota, imprime el comprobante, lo descarga y abre WhatsApp. Los "Box" del panel son los lugares de lavado en paralelo.

## Qué cambiar por cliente
Todo en `datos.js`: nombre, colores, WhatsApp, dirección, horarios, turnos, portada, vehiculos (nombre y dibujo: chico, sedan, suv, pickup, moto), servicios (`porVehiculo` con el precio de cada uno), adicionales, boxes (`profesionales`) y fotos. Después correr `node aplicar-datos.mjs`.

## Letras
Rubik, de Google Fonts. El panel usa la misma.

## Probar
`cd ../pruebas && node probar.mjs lavadero`

Precios y horarios son de EJEMPLO.
