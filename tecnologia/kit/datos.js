/* =====================================================================
   DATOS DE EL NEGOCIO — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos y textos. Sin fotos: los productos se ven con un dibujo (o ponés 'foto' con un link).
   ===================================================================== */
window.DATOS = {
  negocio: { nombre: 'Conectados', logoTexto: 'conectados', logoImagen: '', rubro: 'Accesorios y celulares', zona: 'Palermo' },
  seo: { titulo: 'Conectados · Armá el kit para tu celular: funda, vidrio, cargador y más', descripcion: 'Elegí tu modelo y armá el kit completo con funda, vidrio, cargador y auriculares. Pedilo por WhatsApp. Palermo.', imagen: '', sitio: '' },

  /* --- Hueso, tinta y naranja (60/30/10) --- */
  colores: { fondo: '#f4f1ec', tarjeta: '#ffffff', texto: '#1b1b1f', suave: '#6c6a66', acento: '#ff5a1f' },

  whatsapp: '11 5555-1002',
  direccion: 'Honduras 4800, Palermo',
  mapa: '',
  redes: { instagram: '@conectados.ar' },
  horarios: [['Lunes a sábados', '10 a 20 h'], ['Domingos', 'Cerrado']],

  portada: { titulo: 'El kit para tu celu', texto: 'Elegí tu modelo y armamos el kit con lo justo: funda, vidrio, cargador y lo que quieras sumar.', foto: '', fotoTexto: '' },
  /* --- Kit: "modelos" (los mismos nombres que los talles de la funda y el vidrio); cada accesorio con "modelo: true" usa el modelo como talle;
         "marcado" = viene tildado de entrada. "tag" es el texto que aparece abajo del dibujo --- */
  kit: { modelos: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Pulse Z'], items: [
    { p: 'Funda transparente', modelo: true, marcado: true, tag: 'Funda' },
    { p: 'Vidrio templado', modelo: true, marcado: true, tag: 'Vidrio' },
    { p: 'Cargador 25W', marcado: true, tag: 'Cargador' },
    { p: 'Cable USB-C 1 m', marcado: false, tag: 'Cable' },
    { p: 'Power bank 10.000', marcado: false, tag: 'Batería extra' },
    { p: 'Auriculares in-ear', marcado: false, tag: 'Auriculares' }
  ] },
  tiendaTitulo: 'Todo lo demás',
  tiendaTexto: 'Si no es un kit, elegí por producto.',
  entrega: 'Retirás en el local o te lo llevamos a domicilio en CABA y GBA. La colocación del vidrio es sin cargo.',

  /* --- Tienda. "talles" = capacidades, modelos o colores. "porTalle" = precio por talle. "specs" y "compat" los usan algunos diseños
     (comparador y kits). "dibujo" se usa si no hay foto: celular, auriculares, cargador, funda, reloj, notebook, parlante, cable, vidrio, bateria, service, tablet, mouse, consola.
     Precios de EJEMPLO. --- */
  palabraTalle: 'versión',
  categorias: ['Celulares', 'Accesorios', 'Audio', 'Relojes y tablets', 'Computación', 'Service'],
  productos: [
    { nombre: 'Nova X1', categoria: 'Celulares', precio: 420000, porTalle: { '128 GB': 420000, '256 GB': 480000 }, talles: ['128 GB', '256 GB'], dibujo: 'celular', foto: '', detalle: 'Pantalla de 6,4", cámara de 50 MP y carga rápida.', specs: { pantalla: '6,4" AMOLED', camara: '50 MP', bateria: '4.800 mAh', ram: '8 GB' }, agotado: false },
    { nombre: 'Nova X1 Pro', categoria: 'Celulares', precio: 690000, porTalle: { '256 GB': 690000, '512 GB': 790000 }, talles: ['256 GB', '512 GB'], dibujo: 'celular', foto: '', detalle: 'La gama alta: 120 Hz, triple cámara y carga inalámbrica.', specs: { pantalla: '6,7" AMOLED 120 Hz', camara: '108 MP triple', bateria: '5.000 mAh', ram: '12 GB' }, agotado: false },
    { nombre: 'Orbit A5', categoria: 'Celulares', precio: 260000, porTalle: { '64 GB': 260000, '128 GB': 295000 }, talles: ['64 GB', '128 GB'], dibujo: 'celular', foto: '', detalle: 'Equilibrado y rendidor, para todos los días.', specs: { pantalla: '6,5" IPS', camara: '48 MP', bateria: '5.000 mAh', ram: '4 GB' }, agotado: false },
    { nombre: 'Orbit A5 Lite', categoria: 'Celulares', precio: 165000, porTalle: { '64 GB': 165000 }, talles: ['64 GB'], dibujo: 'celular', foto: '', detalle: 'Para empezar: simple, liviano y con buena batería.', specs: { pantalla: '6,1" IPS', camara: '13 MP', bateria: '4.500 mAh', ram: '3 GB' }, agotado: false },
    { nombre: 'Pulse Z', categoria: 'Celulares', precio: 540000, porTalle: { '256 GB': 540000 }, talles: ['256 GB'], dibujo: 'celular', foto: '', detalle: 'Pensado para jugar: pantalla de 144 Hz y mucho rendimiento.', specs: { pantalla: '6,6" AMOLED 144 Hz', camara: '64 MP', bateria: '5.500 mAh', ram: '12 GB' }, agotado: false },
    { nombre: 'Funda transparente', categoria: 'Accesorios', precio: 9500, porTalle: { 'Nova X1': 9500, 'Nova X1 Pro': 11500, 'Orbit A5': 8500, 'Pulse Z': 10500 }, talles: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Pulse Z'], dibujo: 'funda', foto: '', detalle: 'Antigolpes, no amarillea. Elegí tu modelo.', compat: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Pulse Z'], agotado: false },
    { nombre: 'Vidrio templado', categoria: 'Accesorios', precio: 6500, porTalle: { 'Nova X1': 6500, 'Nova X1 Pro': 8500, 'Orbit A5': 5500, 'Pulse Z': 7500 }, talles: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Pulse Z'], dibujo: 'vidrio', foto: '', detalle: 'Dureza 9H, con kit de colocación. Elegí tu modelo.', compat: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Pulse Z'], agotado: false },
    { nombre: 'Cargador 25W', categoria: 'Accesorios', precio: 18900, porTalle: {}, talles: [], dibujo: 'cargador', foto: '', detalle: 'Carga rápida con puerto USB-C. Sirve para todos los celulares.', compat: ['todos'], agotado: false },
    { nombre: 'Cable USB-C 1 m', categoria: 'Accesorios', precio: 7900, porTalle: {}, talles: [], dibujo: 'cable', foto: '', detalle: 'Trenzado y resistente, carga y datos.', compat: ['todos'], agotado: false },
    { nombre: 'Power bank 10.000', categoria: 'Accesorios', precio: 32000, porTalle: {}, talles: [], dibujo: 'bateria', foto: '', detalle: 'Carga hasta 2 celulares. Con pantalla de nivel.', agotado: false },
    { nombre: 'Auriculares in-ear', categoria: 'Audio', precio: 14500, porTalle: {}, talles: [], dibujo: 'auriculares', foto: '', detalle: 'Con micrófono y botón de llamada.', agotado: false },
    { nombre: 'Auriculares bluetooth', categoria: 'Audio', precio: 58000, porTalle: { 'Negro': 58000, 'Blanco': 58000 }, talles: ['Negro', 'Blanco'], dibujo: 'auriculares', foto: '', detalle: 'Cancelación de ruido y 30 horas de batería.', agotado: false },
    { nombre: 'Parlante portátil', categoria: 'Audio', precio: 46000, porTalle: {}, talles: [], dibujo: 'parlante', foto: '', detalle: 'Resistente al agua, 12 horas de música.', agotado: false },
    { nombre: 'Smartwatch Fit', categoria: 'Relojes y tablets', precio: 72000, porTalle: { 'Negro': 72000, 'Rosa': 72000 }, talles: ['Negro', 'Rosa'], dibujo: 'reloj', foto: '', detalle: 'Pasos, sueño, pulso y notificaciones.', agotado: false },
    { nombre: 'Tablet 10"', categoria: 'Relojes y tablets', precio: 210000, porTalle: { '64 GB': 210000, '128 GB': 245000 }, talles: ['64 GB', '128 GB'], dibujo: 'tablet', foto: '', detalle: 'Ideal para ver series y estudiar. Incluye funda.', agotado: false },
    { nombre: 'Notebook 14"', categoria: 'Computación', precio: 720000, porTalle: { '256 GB': 720000, '512 GB': 810000 }, talles: ['256 GB', '512 GB'], dibujo: 'notebook', foto: '', detalle: 'Liviana, con SSD y 8 GB de memoria.', agotado: false },
    { nombre: 'Mouse inalámbrico', categoria: 'Computación', precio: 11800, porTalle: {}, talles: [], dibujo: 'mouse', foto: '', detalle: 'Silencioso, con pila incluida.', agotado: false },
    { nombre: 'Joystick inalámbrico', categoria: 'Computación', precio: 95000, porTalle: {}, talles: [], dibujo: 'consola', foto: '', detalle: 'Compatible con celular, PC y consola.', agotado: false },
    { nombre: 'Cambio de pantalla', categoria: 'Service', precio: 95000, porTalle: { 'Gama media': 95000, 'Gama alta': 180000 }, talles: ['Gama media', 'Gama alta'], dibujo: 'service', foto: '', detalle: 'Con repuesto de calidad y 3 meses de garantía.', desde: true, agotado: false },
    { nombre: 'Cambio de batería', categoria: 'Service', precio: 32000, porTalle: { 'Gama media': 32000, 'Gama alta': 52000 }, talles: ['Gama media', 'Gama alta'], dibujo: 'bateria', foto: '', detalle: 'Batería nueva, lista en el día.', desde: true, agotado: false },
    { nombre: 'Diagnóstico y limpieza', categoria: 'Service', precio: 9000, porTalle: {}, talles: [], dibujo: 'service', foto: '', detalle: 'Revisamos tu equipo y te pasamos el presupuesto. Sin cargo si lo reparás con nosotros.', agotado: false },
    { nombre: 'Liberación de equipo', categoria: 'Service', precio: 15000, porTalle: {}, talles: [], dibujo: 'celular', foto: '', detalle: 'Para usar cualquier chip, en el día.', agotado: false }
  ],

  /* --- Panel: proveedores de EJEMPLO y pedidos de ejemplo para ver el reporte --- */
  proveedores: [
    { nombre: 'Distribuidora Tec Sur', whatsapp: '11 5555-0911', trae: ['Celulares', 'Relojes y tablets', 'Computación'], visita: 'martes', nota: 'Equipos con garantía oficial. Pago a 7 días.' },
    { nombre: 'Accesorios Mayorista', whatsapp: '11 5555-0922', trae: ['Accesorios', 'Audio'], visita: 'jueves', nota: 'Fundas, vidrios y cargadores por cantidad.' },
    { nombre: 'Repuestos Express', whatsapp: '11 5555-0933', trae: ['Service'], visita: 'viernes', nota: 'Pantallas y baterías de calidad original.' }
  ],
  pedidosDeEjemplo: true,
  envios: { envio: true, textoEnvio: 'Envío a domicilio (CABA y GBA)', nota: 'No se paga acá: te confirmamos stock, precio final y la entrega por WhatsApp.' },
  preguntas: [
    ['¿Los equipos tienen garantía?', 'Sí: los equipos nuevos traen 12 meses de garantía y las reparaciones, 3 meses. Te damos factura.'],
    ['¿Reciben mi equipo usado como parte de pago?', 'Sí, lo tasamos en el momento según modelo y estado. Mirá el valor aproximado en la página y confirmamos en el local.'],
    ['¿Se puede pagar en cuotas?', 'Sí, con tarjeta en hasta 12 cuotas. Te pasamos el detalle por WhatsApp.'],
    ['¿Cuánto tarda una reparación?', 'Pantalla y batería en el día. Placa o humedad: entre 3 y 7 días, te avisamos por WhatsApp.']
  ]
};
