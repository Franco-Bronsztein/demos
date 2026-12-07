/* =====================================================================
   DATOS DE LA FERRETERÍA — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga, el producto se ve con un dibujo.
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos, fotos y textos.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Ferretería El Tornillo', logoTexto: 'el tornillo', logoImagen: '', rubro: 'Ferretería de barrio', zona: 'Villa Crespo' },
  seo: { titulo: 'El Tornillo · Ferretería en Villa Crespo', descripcion: 'Herramientas, tornillos, pintura, plomería y electricidad en Villa Crespo. Contanos qué se rompió y te armamos el kit. Copias de llaves en el momento.', imagen: U('1759200165738-6366977a73c6'), sitio: '' },

  /* --- Papel kraft, azul tinta y naranja de seguridad (60/30/10) --- */
  colores: { fondo: '#f2ebdd', tarjeta: '#fffaf0', texto: '#1c2433', suave: '#5b6170', acento: '#e4572e' },

  whatsapp: '11 5555-0412',
  direccion: 'Av. Corrientes 5100, Villa Crespo',
  mapa: '',
  redes: { instagram: '@eltornillo.ferre' },
  horarios: [['Lunes a viernes', '8:30 a 13 y 15:30 a 19:30 h'], ['Sábados', '8:30 a 13 h'], ['Domingos', 'Cerrado']],

  portada: { titulo: 'Lo que se rompió en casa, lo arreglás con lo que hay acá.', texto: 'Ferretería de barrio desde 1987. Contanos qué pasó y te decimos qué llevar, cuánto sale y cómo se hace.', foto: U('1759200165738-6366977a73c6', 1400), fotoTexto: 'Pared de la ferretería con herramientas colgadas' },

  /* --- "¿Qué se rompió?": cada arreglo va en un lugar de la casa (Baño, Cocina, Living, Dormitorio, Entrada).
     "kit" = nombres de productos de la tienda (tal cual están abajo). "servicio" = un servicio del mostrador que ayuda (se consulta por WhatsApp). --- */
  arreglosTitulo: '¿Qué se rompió en casa?',
  arreglosTexto: 'Tocá el lugar de la casa y elegí el problema. Te armamos la lista con lo justo.',
  arreglos: [
    { zona: 'Baño', problema: 'La canilla gotea', pasos: ['Cerrá la llave de paso.', 'Desarmá la canilla y cambiá el cuerito gastado.', 'Envolvé la rosca con teflón y volvé a armar.'], kit: ['Kit de cueritos y o-rings', 'Cinta de teflón', 'Llave ajustable'] },
    { zona: 'Baño', problema: 'Se filtra agua por el borde de la bañera', pasos: ['Sacá la silicona vieja con un cúter.', 'Limpiá con alcohol y dejá secar.', 'Pasá silicona nueva y no uses la ducha por 24 h.'], kit: ['Silicona transparente'] },
    { zona: 'Cocina', problema: 'Cambiar la canilla de la mesada', pasos: ['Cerrá las llaves de paso de abajo de la mesada.', 'Aflojá los flexibles y sacá la canilla vieja.', 'Poné la nueva con teflón en las roscas.'], kit: ['Canilla monocomando', 'Cinta de teflón', 'Llave ajustable'] },
    { zona: 'Living', problema: 'Colgar un estante o un cuadro', pasos: ['Marcá la altura con el nivel.', 'Hacé el agujero con la mecha del mismo número que el tarugo.', 'Poné el tarugo y atornillá.'], kit: ['Taladro percutor 650 W', 'Tarugos con tornillo x50', 'Nivel de aluminio'] },
    { zona: 'Living', problema: 'Una lámpara no prende', pasos: ['Probá con una lámpara nueva.', 'Si sigue igual, bajá la térmica y revisá el portalámpara.', 'Aislá cualquier empalme con cinta.'], kit: ['Lámpara LED 9 W', 'Cinta aisladora x3'] },
    { zona: 'Dormitorio', problema: 'La pared tiene manchas o humedad vieja', pasos: ['Lijá la zona hasta que quede pareja.', 'Recortá los bordes con pincel.', 'Pasá dos manos con rodillo.'], kit: ['Látex interior', 'Rodillo antigota 22 cm', 'Pincel de cerda', 'Lijas al agua x5'] },
    { zona: 'Entrada', problema: 'La puerta rechina o roza', pasos: ['Ajustá los tornillos de las bisagras.', 'Si están gastadas, cambialas de a una.', 'Lubricá el perno.'], kit: ['Bisagras de acero x2', 'Juego de destornilladores x6'] },
    { zona: 'Entrada', problema: 'Necesito copias de la llave', pasos: ['Traé la llave original.', 'Consultanos por WhatsApp si es doble paleta.', 'En 15 minutos te la llevás.'], kit: ['Candado de bronce'], servicio: 'Copia de llaves' }
  ],
  tiendaTitulo: 'La ferretería',
  tiendaTexto: 'Sumá lo que necesites a tu lista y consultalo todo junto por WhatsApp.',
  mostradorTitulo: 'En el mostrador',
  mostradorTexto: 'Copias de llaves, afilado, cortes a medida y color de pintura. Consultá y te decimos cuándo está.',

  /* --- Servicios del mostrador (se consultan por WhatsApp, sin turno). Precios de EJEMPLO --- */
  servicios: [
    { nombre: 'Copia de llaves', categoria: 'Mostrador', duracion: '15 min', precio: 3500, detalle: 'Comunes y doble paleta. Traé la original.', dibujo: 'llavecopia', foto: '' },
    { nombre: 'Afilado', categoria: 'Mostrador', duracion: '20 min', precio: 4000, detalle: 'Cuchillos, tijeras y cuchillas de cortadora.', dibujo: 'sierra', foto: '' },
    { nombre: 'Corte de madera a medida', categoria: 'Cortes', duracion: '30 min', precio: 4500, detalle: 'Hasta 6 cortes por placa. Traé las medidas en cm.', dibujo: 'sierra', foto: '' },
    { nombre: 'Corte de vidrio y espejo', categoria: 'Cortes', duracion: '30 min', precio: 5000, detalle: 'Vidrio de 3 y 4 mm, espejo de 4 mm, con o sin pulido.', dibujo: 'nivel', foto: '' },
    { nombre: 'Color a máquina', categoria: 'Pintura', duracion: '20 min', precio: 'Sin cargo', detalle: 'Te preparamos el color con la compra de la pintura.', dibujo: 'pintura', foto: '' }
  ],

  /* --- Tienda. "talles" = medidas que hay (vacío = una sola). "porTalle" = precio por medida (vacío = mismo precio).
     "dibujo" se usa si no hay foto: martillo, destornillador, taladro, llave, pinza, metro, nivel, tornillo, tarugo, pintura, rodillo, pincel,
     foco, enchufe, cinta, canilla, arandela, silicona, candado, cerradura, bisagra, sierra, guantes, escalera, lija, manguera, mecha.
     "agotado: true" lo muestra sin stock. Precios de EJEMPLO. --- */
  palabraTalle: 'medida',
  categorias: ['Herramientas', 'Fijaciones', 'Pintura', 'Electricidad', 'Plomería', 'Cerrajería'],
  productos: [
    { nombre: 'Martillo carpintero', categoria: 'Herramientas', precio: 14900, porTalle: {}, talles: [], dibujo: 'martillo', foto: U('1586864387789-628af9feed72', 800), detalle: 'Cabeza de 27 mm, mango con goma.', agotado: false },
    { nombre: 'Juego de destornilladores x6', categoria: 'Herramientas', precio: 12500, porTalle: {}, talles: [], dibujo: 'destornillador', foto: U('1581621293775-7aac902d7032', 800), detalle: 'Planos y Phillips, punta imantada.', agotado: false },
    { nombre: 'Taladro percutor 650 W', categoria: 'Herramientas', precio: 68900, porTalle: {}, talles: [], dibujo: 'taladro', foto: U('1504148455328-c376907d081c', 800), detalle: 'Hormigón, madera y metal. Con maletín.', agotado: false },
    { nombre: 'Llave ajustable', categoria: 'Herramientas', precio: 9800, porTalle: { '8"': 9800, '10"': 12400, '12"': 15900 }, talles: ['8"', '10"', '12"'], dibujo: 'llave', foto: U('1503789188050-804ee34b3d32', 800), detalle: 'Acero cromo vanadio.', agotado: false },
    { nombre: 'Pinza universal', categoria: 'Herramientas', precio: 10900, porTalle: {}, talles: [], dibujo: 'pinza', foto: U('1586374579231-32db331d5b19', 800), detalle: '8", corta cable y alambre.', agotado: false },
    { nombre: 'Cinta métrica 5 m', categoria: 'Herramientas', precio: 6900, porTalle: {}, talles: [], dibujo: 'metro', foto: U('1602503497726-dc6cfaab7e17', 800), detalle: 'Con freno y gancho imantado.', agotado: false },
    { nombre: 'Nivel de aluminio', categoria: 'Herramientas', precio: 8500, porTalle: {}, talles: [], dibujo: 'nivel', foto: '', detalle: '40 cm, tres burbujas.', agotado: false },
    { nombre: 'Tornillos para madera x100', categoria: 'Fijaciones', precio: 3900, porTalle: { '3,5 × 30': 3900, '4 × 40': 4900, '5 × 50': 6400 }, talles: ['3,5 × 30', '4 × 40', '5 × 50'], dibujo: 'tornillo', foto: U('1785769587525-d74b0503c2e9', 800), detalle: 'Cabeza fresada, punta aguja.', agotado: false },
    { nombre: 'Tarugos con tornillo x50', categoria: 'Fijaciones', precio: 3200, porTalle: { '6 mm': 3200, '8 mm': 4200, '10 mm': 5600 }, talles: ['6 mm', '8 mm', '10 mm'], dibujo: 'tarugo', foto: '', detalle: 'Nylon, para ladrillo y hormigón.', agotado: false },
    { nombre: 'Bulones con tuerca x20', categoria: 'Fijaciones', precio: 4500, porTalle: {}, talles: ['1/4"', '5/16"', '3/8"'], dibujo: 'tornillo', foto: U('1769971361807-1e3d025c2abb', 800), detalle: 'Zincados, con arandela.', agotado: false },
    { nombre: 'Látex interior', categoria: 'Pintura', precio: 21900, porTalle: { '4 L': 21900, '10 L': 47900, '20 L': 86900 }, talles: ['4 L', '10 L', '20 L'], dibujo: 'pintura', foto: U('1670940094923-6f75e4dc5c3a', 800), detalle: 'Mate lavable. Rinde 10 m² por litro y mano.', agotado: false },
    { nombre: 'Rodillo antigota 22 cm', categoria: 'Pintura', precio: 7800, porTalle: {}, talles: [], dibujo: 'rodillo', foto: U('1516962080544-eac695c93791', 800), detalle: 'Lana sintética, para látex.', agotado: false },
    { nombre: 'Pincel de cerda', categoria: 'Pintura', precio: 2900, porTalle: { 'N° 10': 2900, 'N° 20': 3900, 'N° 30': 4900 }, talles: ['N° 10', 'N° 20', 'N° 30'], dibujo: 'pincel', foto: U('1621685682093-3b8016dcb57d', 800), detalle: 'Para recortes y marcos.', agotado: false },
    { nombre: 'Lijas al agua x5', categoria: 'Pintura', precio: 2500, porTalle: {}, talles: ['Grano 80', 'Grano 120', 'Grano 220'], dibujo: 'lija', foto: '', detalle: 'Para madera, metal y masilla.', agotado: false },
    { nombre: 'Lámpara LED 9 W', categoria: 'Electricidad', precio: 2400, porTalle: {}, talles: ['Fría', 'Cálida'], dibujo: 'foco', foto: U('1532007271951-c487760934ae', 800), detalle: 'Rosca común, equivale a 60 W.', agotado: false },
    { nombre: 'Zapatilla 5 tomas', categoria: 'Electricidad', precio: 15900, porTalle: {}, talles: [], dibujo: 'enchufe', foto: '', detalle: 'Con térmica y cable de 3 m.', agotado: false },
    { nombre: 'Cinta aisladora x3', categoria: 'Electricidad', precio: 3500, porTalle: {}, talles: [], dibujo: 'cinta', foto: '', detalle: 'Negra, roja y azul.', agotado: false },
    { nombre: 'Canilla monocomando', categoria: 'Plomería', precio: 54900, porTalle: {}, talles: [], dibujo: 'canilla', foto: '', detalle: 'Para mesada de cocina, con flexibles.', agotado: false },
    { nombre: 'Kit de cueritos y o-rings', categoria: 'Plomería', precio: 2800, porTalle: {}, talles: [], dibujo: 'arandela', foto: '', detalle: 'Para la canilla que gotea.', agotado: false },
    { nombre: 'Cinta de teflón', categoria: 'Plomería', precio: 1200, porTalle: {}, talles: [], dibujo: 'cinta', foto: '', detalle: '20 m, para roscas de agua y gas.', agotado: false },
    { nombre: 'Silicona transparente', categoria: 'Plomería', precio: 5900, porTalle: {}, talles: [], dibujo: 'silicona', foto: U('1786204697642-328c597b6f05', 800), detalle: 'Antihongos, para baño y cocina.', agotado: false },
    { nombre: 'Candado de bronce', categoria: 'Cerrajería', precio: 11500, porTalle: { '40 mm': 11500, '50 mm': 14900 }, talles: ['40 mm', '50 mm'], dibujo: 'candado', foto: U('1585914641050-fa9883c4e21c', 800), detalle: 'Con 3 llaves.', agotado: false },
    { nombre: 'Cerradura de embutir', categoria: 'Cerrajería', precio: 23900, porTalle: {}, talles: [], dibujo: 'cerradura', foto: '', detalle: 'Doble paleta, para puerta de madera.', agotado: true },
    { nombre: 'Bisagras de acero x2', categoria: 'Cerrajería', precio: 3800, porTalle: {}, talles: [], dibujo: 'bisagra', foto: '', detalle: '3", con tornillos.', agotado: false }
  ],
  /* --- Panel: proveedores de EJEMPLO (se cambian desde el panel → Proveedores) y pedidos de ejemplo para ver el reporte --- */
  proveedores: [
    { nombre: 'Distribuidora Norte', whatsapp: '11 5555-0101', trae: ['Herramientas', 'Fijaciones'], visita: 'martes', nota: 'Pedido mínimo $80.000' },
    { nombre: 'Pinturas del Oeste', whatsapp: '11 5555-0202', trae: ['Pintura'], visita: 'jueves', nota: '' },
    { nombre: 'Eléctrica y Sanitarios Sur', whatsapp: '11 5555-0303', trae: ['Electricidad', 'Plomería', 'Cerrajería'], visita: 'viernes', nota: '' }
  ],
  pedidosDeEjemplo: true,
  envios: { envio: true, textoEnvio: 'Envío en el barrio', nota: 'No se paga acá: te confirmamos stock, precio y envío por WhatsApp.' },
  preguntas: [
    ['¿Hacen envíos?', 'Sí, en el barrio y alrededores. Pedí por WhatsApp y te decimos el costo según la zona.'],
    ['¿Hacen copias de llaves en el momento?', 'Sí, comunes y doble paleta en unos 15 minutos. Traé la llave original.'],
    ['¿Me ayudan a elegir lo que necesito?', 'Sí. Mandanos una foto de lo que se rompió por WhatsApp y te decimos qué llevar.'],
    ['¿Cómo se paga?', 'En el local con efectivo, transferencia o tarjeta. Por WhatsApp, con transferencia.']
  ]
};
