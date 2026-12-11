/* =====================================================================
   DATOS DE LA PANADERÍA — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos y textos. Sin fotos: los productos se ven con un dibujo (o ponés 'foto' con un link).
   ===================================================================== */
window.DATOS = {
  negocio: { nombre: 'Hora Dorada Panadería', logoTexto: 'hora dorada', logoImagen: '', rubro: 'Panadería y cafetería', zona: 'Palermo' },
  seo: { titulo: 'Hora Dorada · Combos de desayuno, almuerzo, merienda y cena en Palermo', descripcion: 'Combos armados para cada momento del día: desayuno, almuerzo, merienda y cena. Elegí, pedí por WhatsApp y retirá o te lo llevamos. Palermo.', imagen: '', sitio: '' },

  /* --- Crema, azul noche y tomate (60/30/10). Cada momento tiene su propio color de fondo --- */
  colores: { fondo: '#fff6e5', tarjeta: '#ffffff', texto: '#1f2a44', suave: '#5c6580', acento: '#d9502b' },

  whatsapp: '11 5555-0903',
  direccion: 'Thames 1500, Palermo',
  mapa: '',
  redes: { instagram: '@horadorada.pan' },
  horarios: [['Lunes a viernes', '7 a 21 h'], ['Sábados y domingos', '8 a 20 h']],

  portada: { titulo: '¿Qué momento del día es?', texto: 'Armamos combos para cada hora: desayuno, almuerzo, merienda y cena. Deslizá, elegí y pedilo por WhatsApp.', foto: '', fotoTexto: '' },
  /* --- Momentos del día: "desde" (hora de inicio, 0-23), "fondo" y "tinta" (colores de la tarjeta). "combos" arma cada combo con productos de la lista (nombre, talle, cant) --- */
  momentos: [
    { nombre: 'Desayuno', desde: 6, titulo: 'Arrancá con algo tibio', texto: 'Para llevarte a la oficina o tomarte en casa.', fondo: '#ffd978', tinta: '#3a2a00', combos: [
      { nombre: 'El clásico', detalle: 'Café con leche y dos medialunas.', items: [{ p: 'Café', talle: 'Café con leche', cant: 1 }, { p: 'Medialuna de manteca', talle: 'Unidad', cant: 2 }] },
      { nombre: 'Para dos', detalle: 'Dos cortados y cuatro facturas surtidas.', items: [{ p: 'Café', talle: 'Cortado', cant: 2 }, { p: 'Medialuna de manteca', talle: 'Unidad', cant: 2 }, { p: 'Palmerita', talle: 'Unidad', cant: 1 }, { p: 'Vigilante', talle: 'Unidad', cant: 1 }] },
      { nombre: 'Dulce de leche', detalle: 'Café con leche y un cañoncito.', items: [{ p: 'Café', talle: 'Café con leche', cant: 1 }, { p: 'Cañoncito de dulce de leche', talle: 'Unidad', cant: 1 }] }
    ] },
    { nombre: 'Almuerzo', desde: 11, titulo: 'Algo rico y rápido', texto: 'Salado recién salido, para comer ahí o llevarte.', fondo: '#cfe5a8', tinta: '#1f3310', combos: [
      { nombre: 'Pizzeta y café', detalle: 'Dos pizzetas y un café.', items: [{ p: 'Pizzeta', talle: '', cant: 2 }, { p: 'Café', talle: 'Espresso', cant: 1 }] },
      { nombre: 'Tarta individual', detalle: 'Tarta de jamón y queso y un pebete.', items: [{ p: 'Tarta de jamón y queso', talle: 'Individual', cant: 1 }, { p: 'Pebete de jamón y queso', talle: '', cant: 1 }] },
      { nombre: 'Media docena', detalle: 'Media docena de empanadas y una focaccia.', items: [{ p: 'Empanadas', talle: 'Media docena', cant: 1 }, { p: 'Focaccia de romero', talle: '', cant: 1 }] }
    ] },
    { nombre: 'Merienda', desde: 15, titulo: 'La hora de la taza', texto: 'Budín, galletitas y algo de chocolate.', fondo: '#ffc2a3', tinta: '#4a1c0a', combos: [
      { nombre: 'Merienda en casa', detalle: 'Budín de limón y galletitas de manteca.', items: [{ p: 'Budín de limón', talle: '', cant: 1 }, { p: 'Galletitas de manteca', talle: '', cant: 1 }] },
      { nombre: 'Chocolatosa', detalle: 'Dos brownies y dos cafés con leche.', items: [{ p: 'Brownie', talle: '', cant: 2 }, { p: 'Café', talle: 'Café con leche', cant: 2 }] },
      { nombre: 'Con alfajores', detalle: 'Media docena de alfajores de maicena.', items: [{ p: 'Alfajores de maicena', talle: 'x6', cant: 1 }] }
    ] },
    { nombre: 'Cena', desde: 19, titulo: 'Pan para la mesa', texto: 'Lo último de la horneada, para cerrar el día.', fondo: '#2a3a66', tinta: '#fff6e5', combos: [
      { nombre: 'Pan y pizzeta', detalle: 'Medio kilo de pan francés y dos pizzetas.', items: [{ p: 'Pan francés', talle: 'Medio kilo', cant: 1 }, { p: 'Pizzeta', talle: '', cant: 2 }] },
      { nombre: 'Para compartir', detalle: 'Docena de empanadas y una focaccia.', items: [{ p: 'Empanadas', talle: 'Docena', cant: 1 }, { p: 'Focaccia de romero', talle: '', cant: 1 }] },
      { nombre: 'Masa madre', detalle: 'Una hogaza y una tarta familiar.', items: [{ p: 'Pan de masa madre', talle: 'Hogaza', cant: 1 }, { p: 'Tarta de jamón y queso', talle: 'Familiar', cant: 1 }] }
    ] }
  ],
  tiendaTitulo: 'Y todo lo demás',
  tiendaTexto: 'Si no querés un combo, elegí por producto.',
  entrega: 'Retirás por el mostrador o te lo llevamos en el barrio.',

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
