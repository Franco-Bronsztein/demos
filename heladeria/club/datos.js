/* =====================================================================
   DATOS DE LA HELADERÍA — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos y textos. Sin fotos: los productos se ven con un dibujo (o ponés 'foto' con un link).
   ===================================================================== */
window.DATOS = {
  negocio: { nombre: 'Club del Pote', logoTexto: 'club del pote', logoImagen: '', rubro: 'Heladería con suscripción', zona: 'Villa Urquiza' },
  seo: { titulo: 'Club del Pote · Helado artesanal todas las semanas en Villa Urquiza', descripcion: 'Elegí un plan de potes semanales o quincenales, mirá los sabores del mes y recibí tu helado en casa. También podés pedir por kilo y tortas. Villa Urquiza.', imagen: '', sitio: '' },

  /* --- Crema, verde bosque y mostaza (60/30/10) --- */
  colores: { fondo: '#f6efe0', tarjeta: '#fffaf0', texto: '#17382c', suave: '#5d7468', acento: '#e0a100' },

  whatsapp: '11 5555-0805',
  direccion: 'Triunvirato 4600, Villa Urquiza',
  mapa: '',
  redes: { instagram: '@clubdelpote' },
  horarios: [['Martes a domingo', '11 a 22 h'], ['Lunes', 'Cerrado (día de producción)']],

  portada: { titulo: 'Un pote por semana, sin pensarlo.', texto: 'Elegí un plan y recibí helado artesanal en tu casa todas las semanas. Cambiás los sabores cuando quieras y pausás cuando te vas de viaje.', foto: '', fotoTexto: '' },
  /* --- Planes: "potes" = cuántos por entrega, "kg" = tamaño de cada pote, "cada" = frecuencia, "precio" = por entrega. Precios de EJEMPLO --- */
  planesTitulo: 'Elegí tu plan',
  planesTexto: 'Sin permanencia. Se paga cuando llega cada entrega y se confirma por WhatsApp.',
  planes: [
    { nombre: 'Probá', cada: 'semana por medio', potes: 1, kg: '1/2 kg', precio: 16000, detalle: 'Un pote de medio kilo con 3 sabores, cada 15 días.', destacado: false },
    { nombre: 'Semanal', cada: 'todas las semanas', potes: 1, kg: '1 kg', precio: 29000, detalle: 'Un kilo con 4 sabores que elegís vos, cada semana.', destacado: true },
    { nombre: 'Familia', cada: 'todas las semanas', potes: 2, kg: '1 kg', precio: 55000, detalle: 'Dos kilos con 4 sabores cada uno, cada semana. Incluye una torta chica al mes.', destacado: false }
  ],
  tiendaTitulo: 'Para cuando no es semana de pote',
  tiendaTexto: 'Tortas, palitos, postres y algo para tomar, sin suscripción.',
  entrega: 'Las entregas salen los jueves y sábados en bolsa térmica. También podés retirar por el local.',

  /* --- Sabores. "familia" agrupa, "color" es el de la bocha en el dibujo, "tags" (sin TACC, vegano, nuevo), "hoy: false" = hoy no hay. De EJEMPLO --- */
  familias: ['Cremas', 'Chocolates', 'Dulce de leche', 'Frutales', 'Al agua'],
  saboresMax: { '1/4 kg': 2, '1/2 kg': 3, '1 kg': 4 },
  sabores: [
    { nombre: 'Vainilla', familia: 'Cremas', color: '#f3e2b3', tags: ['sin TACC'] },
    { nombre: 'Crema americana', familia: 'Cremas', color: '#f6e7c1', tags: ['sin TACC'] },
    { nombre: 'Sambayón', familia: 'Cremas', color: '#f0c96a', tags: ['sin TACC'] },
    { nombre: 'Crema del cielo', familia: 'Cremas', color: '#bcd9ee', tags: ['sin TACC'] },
    { nombre: 'Mascarpone y frutos rojos', familia: 'Cremas', color: '#e5a9bd', tags: ['sin TACC', 'nuevo'] },
    { nombre: 'Chocolate amargo', familia: 'Chocolates', color: '#4a2c20', tags: ['sin TACC'] },
    { nombre: 'Chocolate suizo', familia: 'Chocolates', color: '#6b4030', tags: ['sin TACC'] },
    { nombre: 'Chocolate con almendras', familia: 'Chocolates', color: '#7d5436', tags: [] },
    { nombre: 'Chocolate blanco', familia: 'Chocolates', color: '#f1e8d2', tags: ['sin TACC'] },
    { nombre: 'Cookies y crema', familia: 'Chocolates', color: '#b9b0a5', tags: [], hoy: false },
    { nombre: 'Dulce de leche', familia: 'Dulce de leche', color: '#c58a45', tags: ['sin TACC'] },
    { nombre: 'Dulce de leche granizado', familia: 'Dulce de leche', color: '#b97d3c', tags: ['sin TACC'] },
    { nombre: 'Súper dulce de leche', familia: 'Dulce de leche', color: '#c07b2d', tags: ['sin TACC'] },
    { nombre: 'Dulce de leche con brownie', familia: 'Dulce de leche', color: '#a8703a', tags: [] },
    { nombre: 'Frutilla a la crema', familia: 'Frutales', color: '#f2a0b0', tags: ['sin TACC'] },
    { nombre: 'Limón', familia: 'Frutales', color: '#e9e57e', tags: ['sin TACC'] },
    { nombre: 'Maracuyá', familia: 'Frutales', color: '#f3c332', tags: ['sin TACC'] },
    { nombre: 'Frambuesa', familia: 'Frutales', color: '#c43d5c', tags: ['sin TACC'] },
    { nombre: 'Menta granizada', familia: 'Frutales', color: '#9fd9bd', tags: ['sin TACC'] },
    { nombre: 'Pistacho', familia: 'Frutales', color: '#a9c77a', tags: ['nuevo'] },
    { nombre: 'Limón al agua', familia: 'Al agua', color: '#f1ee9d', tags: ['sin TACC', 'vegano'] },
    { nombre: 'Frutilla al agua', familia: 'Al agua', color: '#f6a3a6', tags: ['sin TACC', 'vegano'] },
    { nombre: 'Naranja al agua', familia: 'Al agua', color: '#f5a85a', tags: ['sin TACC', 'vegano'] },
    { nombre: 'Sandía', familia: 'Al agua', color: '#ef6f77', tags: ['sin TACC', 'vegano'], hoy: false }
  ],

  /* --- Tienda. "talles" = tamaños que hay. "porTalle" = precio por tamaño. "dibujo" se usa si no hay foto:
     cucurucho, pote, torta, palito, paleta, bombon, alfajor, sundae, batido, brownie, vasito. "conSabores: true" = se eligen sabores. Precios de EJEMPLO. --- */
  palabraTalle: 'tamaño',
  categorias: ['Por peso', 'Tortas heladas', 'Palitos y bombones', 'Postres', 'Para tomar'],
  productos: [
    { nombre: 'Helado por peso', categoria: 'Por peso', precio: 9500, porTalle: { '1/4 kg': 9500, '1/2 kg': 17500, '1 kg': 32000 }, talles: ['1/4 kg', '1/2 kg', '1 kg'], dibujo: 'pote', foto: '', detalle: 'Elegís los sabores: hasta 2 en el cuarto, 3 en el medio y 4 en el kilo.', conSabores: true, agotado: false },
    { nombre: 'Torta Oreo', categoria: 'Tortas heladas', precio: 21000, porTalle: { '8 porciones': 21000, '12 porciones': 30000, '20 porciones': 48000 }, talles: ['8 porciones', '12 porciones', '20 porciones'], dibujo: 'torta', foto: '', detalle: 'Base de galletitas, crema americana y chocolate, con trocitos de Oreo.', agotado: false },
    { nombre: 'Torta bombón suizo', categoria: 'Tortas heladas', precio: 23000, porTalle: { '8 porciones': 23000, '12 porciones': 33000, '20 porciones': 52000 }, talles: ['8 porciones', '12 porciones', '20 porciones'], dibujo: 'torta', foto: '', detalle: 'Capas de crema del cielo y chocolate suizo, cubierta de chocolate.', agotado: false },
    { nombre: 'Torta frutilla a la crema', categoria: 'Tortas heladas', precio: 22000, porTalle: { '8 porciones': 22000, '12 porciones': 31500, '20 porciones': 50000 }, talles: ['8 porciones', '12 porciones', '20 porciones'], dibujo: 'torta', foto: '', detalle: 'Frutilla a la crema, vainilla y frutillas frescas.', agotado: false },
    { nombre: 'Torta dulce de leche granizado', categoria: 'Tortas heladas', precio: 22500, porTalle: { '8 porciones': 22500, '12 porciones': 32000, '20 porciones': 50500 }, talles: ['8 porciones', '12 porciones', '20 porciones'], dibujo: 'torta', foto: '', detalle: 'Dulce de leche, merengue y chocolate granizado.', agotado: false },
    { nombre: 'Bombón suizo x6', categoria: 'Palitos y bombones', precio: 11900, porTalle: {}, talles: [], dibujo: 'bombon', foto: '', detalle: 'Crema del cielo bañada en chocolate suizo.', agotado: false },
    { nombre: 'Bombón escocés x6', categoria: 'Palitos y bombones', precio: 12900, porTalle: {}, talles: [], dibujo: 'bombon', foto: '', detalle: 'Dulce de leche con cobertura de chocolate amargo.', agotado: false },
    { nombre: 'Palito de crema bañado x6', categoria: 'Palitos y bombones', precio: 13500, porTalle: {}, talles: [], dibujo: 'palito', foto: '', detalle: 'Vainilla, frutilla o chocolate con baño crocante.', agotado: false },
    { nombre: 'Paleta de agua x8', categoria: 'Palitos y bombones', precio: 9800, porTalle: {}, talles: [], dibujo: 'paleta', foto: '', detalle: 'Limón, frutilla y naranja. Sin TACC y veganas.', agotado: false },
    { nombre: 'Alfajor helado x4', categoria: 'Palitos y bombones', precio: 12800, porTalle: {}, talles: [], dibujo: 'alfajor', foto: '', detalle: 'Dulce de leche entre dos galletas, bañado en chocolate.', agotado: true },
    { nombre: 'Vasito de dos sabores', categoria: 'Postres', precio: 5200, porTalle: {}, talles: [], dibujo: 'vasito', foto: '', detalle: 'Dos bochas en vasito, para comer en el momento.', agotado: false },
    { nombre: 'Sundae', categoria: 'Postres', precio: 6900, porTalle: {}, talles: [], dibujo: 'sundae', foto: '', detalle: 'Crema americana con salsa de chocolate o frutilla.', agotado: false },
    { nombre: 'Banana split', categoria: 'Postres', precio: 8900, porTalle: {}, talles: [], dibujo: 'sundae', foto: '', detalle: 'Banana, tres bochas, crema y dulce de leche.', agotado: false },
    { nombre: 'Brownie con helado', categoria: 'Postres', precio: 8200, porTalle: {}, talles: [], dibujo: 'brownie', foto: '', detalle: 'Brownie tibio con una bocha de crema americana.', agotado: false },
    { nombre: 'Milkshake', categoria: 'Para tomar', precio: 5800, porTalle: { 'Chico': 5800, 'Grande': 7800 }, talles: ['Chico', 'Grande'], dibujo: 'batido', foto: '', detalle: 'De vainilla, chocolate o dulce de leche.', agotado: false },
    { nombre: 'Café con helado', categoria: 'Para tomar', precio: 5400, porTalle: {}, talles: [], dibujo: 'vasito', foto: '', detalle: 'Espresso caliente sobre una bocha de crema americana.', agotado: false }
  ],

  /* --- Panel: proveedores de EJEMPLO (se cambian desde el panel → Proveedores) y pedidos de ejemplo para ver el reporte --- */
  proveedores: [
    { nombre: 'Lácteos del Sur', whatsapp: '11 5555-0711', trae: ['Por peso', 'Tortas heladas', 'Postres'], visita: 'lunes', nota: 'Crema y leche. Pedido mínimo 40 litros.' },
    { nombre: 'Cacao y Frutos Secos', whatsapp: '11 5555-0722', trae: ['Por peso', 'Postres'], visita: 'martes', nota: '' },
    { nombre: 'Envases del Plata', whatsapp: '11 5555-0733', trae: ['Palitos y bombones', 'Para tomar'], visita: 'jueves', nota: 'Potes, vasitos, cucuruchos y bolsas térmicas.' }
  ],
  pedidosDeEjemplo: true,
  envios: { envio: true, textoEnvio: 'Delivery en bolsa térmica', nota: 'No se paga acá: te confirmamos el pedido, la hora y el envío por WhatsApp. El helado viaja en bolsa térmica.' },
  preguntas: [
    ['¿Hacen delivery?', 'Sí, en el barrio y alrededores. El helado viaja en bolsa térmica con hielo seco; te decimos el costo según la zona.'],
    ['¿Con cuánta anticipación piden la torta?', 'Con 24 horas alcanza. Para más de 20 porciones, pedila con 48 horas.'],
    ['¿Tienen opciones sin TACC o veganas?', 'Casi todos los sabores son sin TACC, y los de agua son veganos. En cada sabor está marcado.'],
    ['¿Cuánto aguanta el helado en la calle?', 'En bolsa térmica, unos 40 minutos. Si el viaje es más largo, avisanos y lo preparamos con hielo seco.']
  ]
};
