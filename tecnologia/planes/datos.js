/* =====================================================================
   DATOS DE EL NEGOCIO — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos y textos. Sin fotos: los productos se ven con un dibujo (o ponés 'foto' con un link).
   ===================================================================== */
window.DATOS = {
  negocio: { nombre: 'Cuota Cero Tecno', logoTexto: 'cuota cero', logoImagen: '', rubro: 'Celulares en cuotas y plan canje', zona: 'Flores' },
  seo: { titulo: 'Cuota Cero · Celulares en cuotas y plan canje en Flores', descripcion: 'Elegí tu celular, entregá el usado como parte de pago y mirá la cuota al instante: contado, 3, 6 o 12 cuotas. Reservalo por WhatsApp. Flores.', imagen: '', sitio: '' },

  /* --- Lila, violeta profundo y amarillo (60/30/10) --- */
  colores: { fondo: '#f5f2ff', tarjeta: '#ffffff', texto: '#1d1340', suave: '#645b86', acento: '#6a3df0' },

  whatsapp: '11 5555-1004',
  direccion: 'Av. Rivadavia 6900, Flores',
  mapa: '',
  redes: { instagram: '@cuotacero.tecno' },
  horarios: [['Lunes a sábados', '10 a 20 h'], ['Domingos', '11 a 17 h']],

  portada: { titulo: 'Tu celular nuevo, en cuotas', texto: 'Elegí el modelo, sumá tu equipo usado como parte de pago y mirá cuánto pagás por mes. Sin vueltas y sin letra chica.', foto: '', fotoTexto: '' },
  /* --- Planes. "celulares": nombres de la lista de productos. "canje": lo que tomamos por tu usado (valores de EJEMPLO por estado).
         "cuotas": cantidad de cuotas y "recargo" en % (negativo = descuento). --- */
  planes: {
    celulares: ['Nova X1', 'Nova X1 Pro', 'Orbit A5', 'Orbit A5 Lite', 'Pulse Z'],
    estados: [{ nombre: 'Como nuevo', factor: 1 }, { nombre: 'Con detalles', factor: .7 }, { nombre: 'Roto', factor: .35 }],
    canje: [{ modelo: 'Gama alta (2 años)', valor: 220000 }, { modelo: 'Gama media (2 años)', valor: 110000 }, { modelo: 'Gama baja (2 años)', valor: 45000 }],
    cuotas: [
      { nombre: 'Contado', cuotas: 1, recargo: -10, detalle: '10% de descuento pagando en efectivo o transferencia.' },
      { nombre: '3 cuotas', cuotas: 3, recargo: 0, detalle: 'Sin interés con tarjeta de crédito.' },
      { nombre: '6 cuotas', cuotas: 6, recargo: 15, detalle: 'Cuota fija con tarjeta.' },
      { nombre: '12 cuotas', cuotas: 12, recargo: 35, detalle: 'La cuota más baja, con tarjeta.' }
    ]
  },
  tiendaTitulo: 'Accesorios para tu equipo nuevo',
  tiendaTexto: 'Sumá funda, vidrio y cargador a la misma compra.',
  entrega: 'Retirás en el local. La tasación del equipo usado se confirma en persona.',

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
