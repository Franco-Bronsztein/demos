/* =====================================================================
   DATOS DE LA PANADERÍA — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos y textos. Sin fotos: los productos se ven con un dibujo (o ponés 'foto' con un link).
   ===================================================================== */
window.DATOS = {
  negocio: { nombre: 'Fermento Panadería', logoTexto: 'FERMENTO', logoImagen: '', rubro: 'Panadería de masa madre', zona: 'Colegiales' },
  seo: { titulo: 'Fermento · Panadería de masa madre en Colegiales', descripcion: 'Pan de masa madre con 24 horas de fermentación, harinas de molino y horno de piedra. Reservá tu pan y retiralo en Colegiales.', imagen: '', sitio: '' },

  /* --- Harina, carbón y mostaza (60/30/10) --- */
  colores: { fondo: '#f7f3ea', tarjeta: '#ffffff', texto: '#171717', suave: '#6b665a', acento: '#c48a12' },

  whatsapp: '11 5555-0905',
  direccion: 'Conde 1900, Colegiales',
  mapa: '',
  redes: { instagram: '@fermento.pan' },
  horarios: [['Martes a sábados', '8 a 19 h'], ['Domingos', '8 a 13 h'], ['Lunes', 'Cerrado']],

  portada: { titulo: 'Pan que se toma su tiempo', texto: 'Masa madre viva, harinas de molino y 24 horas de fermentación. Sin apuro y sin aditivos.', foto: '', fotoTexto: '' },
  /* --- Proceso: cada paso con "horas" (lo que tarda) --- */
  proceso: [
    { num: '01', titulo: 'Refrescamos la masa madre', texto: 'Cada madrugada alimentamos el fermento con harina y agua. Lleva 8 años vivo.', horas: 8 },
    { num: '02', titulo: 'Amasamos y descansamos', texto: 'Mezcla suave, sin amasadora brusca, y largos descansos para que la masa se arme sola.', horas: 4 },
    { num: '03', titulo: 'Fermentamos en frío', texto: 'La masa pasa la noche en la heladera. Ahí aparecen el sabor y los alvéolos.', horas: 11 },
    { num: '04', titulo: 'Horno de piedra', texto: 'Se hornea con vapor a 250 grados hasta que la corteza cruje.', horas: 1 }
  ],
  tiendaTitulo: 'Lo que horneamos',
  tiendaTexto: 'Se hace por tandas: si algo se agota, lo anotamos para la próxima.',
  entrega: 'Reservá hasta las 18 h del día anterior y retirás por el mostrador. También hacemos envíos en el barrio.',

  /* --- Tienda. "talles" = cantidades o tamaños que hay. "porTalle" = precio por cantidad. "dibujo" se usa si no hay foto:
     medialuna, factura, baguette, hogaza, lactal, miga, tarta, budin, alfajor, galletita, taza, rogel, empanada, chipa.
     "caja: true" = entra en la caja de facturas. Precios de EJEMPLO. --- */
  palabraTalle: 'cantidad',
  categorias: ['Facturas', 'Panes', 'Salado', 'Pastelería', 'Desayunos'],
  productos: [
    { nombre: 'Medialuna de manteca', categoria: 'Facturas', precio: 900, porTalle: { 'Unidad': 900, 'Media docena': 5000, 'Docena': 9500 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'medialuna', foto: '', detalle: 'Hojaldrada, con almíbar. Sale calentita a la mañana.', caja: true, agotado: false },
    { nombre: 'Medialuna de grasa', categoria: 'Facturas', precio: 800, porTalle: { 'Unidad': 800, 'Media docena': 4400, 'Docena': 8400 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'medialuna', foto: '', detalle: 'La de siempre: más seca y crocante.', caja: true, agotado: false },
    { nombre: 'Vigilante', categoria: 'Facturas', precio: 900, porTalle: { 'Unidad': 900, 'Media docena': 5000, 'Docena': 9500 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'baguette', foto: '', detalle: 'Largo y finito, ideal para mojar en el café.', caja: true, agotado: false },
    { nombre: 'Cañoncito de dulce de leche', categoria: 'Facturas', precio: 1100, porTalle: { 'Unidad': 1100, 'Media docena': 6200, 'Docena': 11800 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'medialuna', foto: '', detalle: 'Hojaldre relleno de dulce de leche repostero.', caja: true, agotado: false },
    { nombre: 'Palmerita', categoria: 'Facturas', precio: 800, porTalle: { 'Unidad': 800, 'Media docena': 4400, 'Docena': 8400 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'factura', foto: '', detalle: 'Hojaldre caramelizado, crocante.', caja: true, agotado: false },
    { nombre: 'Bola de fraile', categoria: 'Facturas', precio: 1000, porTalle: { 'Unidad': 1000, 'Media docena': 5600, 'Docena': 10600 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'chipa', foto: '', detalle: 'Frita, rellena de crema pastelera y azúcar.', caja: true, agotado: false },
    { nombre: 'Pastelito de membrillo', categoria: 'Facturas', precio: 900, porTalle: { 'Unidad': 900, 'Media docena': 5000, 'Docena': 9500 }, talles: ['Unidad', 'Media docena', 'Docena'], dibujo: 'factura', foto: '', detalle: 'Hojaldre con membrillo y azúcar.', caja: true, agotado: false },
    { nombre: 'Pan francés', categoria: 'Panes', precio: 3200, porTalle: { 'Medio kilo': 3200, 'Kilo': 6000 }, talles: ['Medio kilo', 'Kilo'], dibujo: 'hogaza', foto: '', detalle: 'El de todos los días, corteza crocante.', agotado: false },
    { nombre: 'Baguette', categoria: 'Panes', precio: 2600, porTalle: {}, talles: [], dibujo: 'baguette', foto: '', detalle: 'Larga, de masa liviana y mucha miga.', agotado: false },
    { nombre: 'Pan de masa madre', categoria: 'Panes', precio: 7800, porTalle: { 'Media hogaza': 4200, 'Hogaza': 7800 }, talles: ['Media hogaza', 'Hogaza'], dibujo: 'hogaza', foto: '', detalle: 'Fermentación de 24 horas, corteza gruesa y miga abierta.', agotado: false },
    { nombre: 'Pan lactal artesanal', categoria: 'Panes', precio: 5200, porTalle: {}, talles: [], dibujo: 'lactal', foto: '', detalle: 'Sin conservantes, para tostadas y sándwiches.', agotado: false },
    { nombre: 'Pan integral con semillas', categoria: 'Panes', precio: 6200, porTalle: {}, talles: [], dibujo: 'lactal', foto: '', detalle: 'Harina integral, lino, girasol y sésamo.', agotado: false },
    { nombre: 'Focaccia de romero', categoria: 'Panes', precio: 5800, porTalle: {}, talles: [], dibujo: 'tarta', foto: '', detalle: 'Con aceite de oliva y sal gruesa.', agotado: false },
    { nombre: 'Chipá', categoria: 'Panes', precio: 4500, porTalle: { 'Cuarto': 4500, 'Medio': 8500, 'Kilo': 16000 }, talles: ['Cuarto', 'Medio', 'Kilo'], dibujo: 'chipa', foto: '', detalle: 'Con queso, sin TACC. Salen en tandas calientes.', agotado: false },
    { nombre: 'Sándwiches de miga', categoria: 'Salado', precio: 7500, porTalle: { 'x6': 7500, 'x12': 14000, 'x24': 26000 }, talles: ['x6', 'x12', 'x24'], dibujo: 'miga', foto: '', detalle: 'Jamón y queso, lechuga y tomate, huevo o ensalada. Los mezclamos como pidas.', agotado: false },
    { nombre: 'Empanadas', categoria: 'Salado', precio: 11000, porTalle: { 'Media docena': 11000, 'Docena': 21000 }, talles: ['Media docena', 'Docena'], dibujo: 'empanada', foto: '', detalle: 'Carne cortada a cuchillo, jamón y queso o humita.', agotado: false },
    { nombre: 'Tarta de jamón y queso', categoria: 'Salado', precio: 5500, porTalle: { 'Individual': 5500, 'Familiar': 14500 }, talles: ['Individual', 'Familiar'], dibujo: 'tarta', foto: '', detalle: 'Masa casera y relleno cremoso.', agotado: false },
    { nombre: 'Pizzeta', categoria: 'Salado', precio: 3800, porTalle: {}, talles: [], dibujo: 'tarta', foto: '', detalle: 'Muzzarella y orégano, para comer caminando.', agotado: false },
    { nombre: 'Pebete de jamón y queso', categoria: 'Salado', precio: 2600, porTalle: {}, talles: [], dibujo: 'miga', foto: '', detalle: 'Pan blando recién hecho.', agotado: false },
    { nombre: 'Budín de limón', categoria: 'Pastelería', precio: 5200, porTalle: {}, talles: [], dibujo: 'budin', foto: '', detalle: 'Húmedo, con glasé de limón.', agotado: false },
    { nombre: 'Alfajores de maicena', categoria: 'Pastelería', precio: 6900, porTalle: { 'x6': 6900, 'x12': 13000 }, talles: ['x6', 'x12'], dibujo: 'alfajor', foto: '', detalle: 'Con dulce de leche y coco rallado.', agotado: false },
    { nombre: 'Torta rogel', categoria: 'Pastelería', precio: 24000, porTalle: { '8 porciones': 24000, '12 porciones': 34000 }, talles: ['8 porciones', '12 porciones'], dibujo: 'rogel', foto: '', detalle: 'Capas finas de masa, dulce de leche y merengue.', agotado: false },
    { nombre: 'Lemon pie', categoria: 'Pastelería', precio: 22000, porTalle: { '8 porciones': 22000, '12 porciones': 31000 }, talles: ['8 porciones', '12 porciones'], dibujo: 'tarta', foto: '', detalle: 'Crema de limón y merengue flameado.', agotado: true },
    { nombre: 'Brownie', categoria: 'Pastelería', precio: 3800, porTalle: {}, talles: [], dibujo: 'budin', foto: '', detalle: 'Húmedo, con nueces.', agotado: false },
    { nombre: 'Galletitas de manteca', categoria: 'Pastelería', precio: 4800, porTalle: {}, talles: [], dibujo: 'galletita', foto: '', detalle: 'Bolsa de 250 g, con un toque de limón.', agotado: false },
    { nombre: 'Desayuno clásico', categoria: 'Desayunos', precio: 5900, porTalle: {}, talles: [], dibujo: 'taza', foto: '', detalle: 'Café con leche y dos medialunas.', agotado: false },
    { nombre: 'Desayuno completo', categoria: 'Desayunos', precio: 8900, porTalle: {}, talles: [], dibujo: 'taza', foto: '', detalle: 'Café con leche, tostado de jamón y queso y jugo de naranja.', agotado: false },
    { nombre: 'Merienda', categoria: 'Desayunos', precio: 6900, porTalle: {}, talles: [], dibujo: 'taza', foto: '', detalle: 'Café o té y una porción de budín o torta del día.', agotado: false },
    { nombre: 'Café', categoria: 'Desayunos', precio: 2600, porTalle: { 'Espresso': 2600, 'Cortado': 3000, 'Café con leche': 3600 }, talles: ['Espresso', 'Cortado', 'Café con leche'], dibujo: 'taza', foto: '', detalle: 'De grano, molido en el momento.', agotado: false }
  ],

  /* --- Panel: proveedores de EJEMPLO (se cambian desde el panel → Proveedores) y pedidos de ejemplo para ver el reporte --- */
  proveedores: [
    { nombre: 'Molino San Jorge', whatsapp: '11 5555-0811', trae: ['Panes', 'Facturas', 'Pastelería'], visita: 'lunes', nota: 'Harinas 000, 0000 e integral. Pedido mínimo 10 bolsas.' },
    { nombre: 'Lácteos Don Mario', whatsapp: '11 5555-0822', trae: ['Facturas', 'Pastelería', 'Salado'], visita: 'miércoles', nota: 'Manteca, crema y quesos.' },
    { nombre: 'Café del Plata', whatsapp: '11 5555-0833', trae: ['Desayunos'], visita: 'viernes', nota: 'Café en grano y té.' }
  ],
  pedidosDeEjemplo: true,
  envios: { envio: true, textoEnvio: 'Envío en el barrio', nota: 'No se paga acá: te confirmamos el pedido, la hora de retiro o el envío por WhatsApp.' },
  preguntas: [
    ['¿A qué hora sale el pan caliente?', 'Las medialunas a las 7, el pan francés a las 10:30, las empanadas y tartas a las 13 y la pastelería a las 16:30. Mirá los horarios en la página.'],
    ['¿Hacen encargos para fiestas?', 'Sí: sándwiches de miga, mesas dulces y tortas. Pedilo con 48 horas de anticipación y te confirmamos por WhatsApp.'],
    ['¿Tienen opciones sin TACC?', 'El chipá es sin TACC y hacemos pan de almidón de mandioca por encargo. Preguntanos por WhatsApp.'],
    ['¿Hacen envíos?', 'Sí, en el barrio y alrededores. Pedí por WhatsApp y te decimos el costo según la zona.']
  ]
};
