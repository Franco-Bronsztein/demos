/* =====================================================================
   DATOS DE LA FERRETERÍA — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga, el producto se ve con un dibujo.
   Todo es de EJEMPLO (nombre, dirección, precios). El panel (admin/) usa estos mismos datos:
   desde ahí se cambian precios, productos, fotos y textos.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Escuadra Ferretería y Cortes', logoTexto: 'escuadra', logoImagen: '', rubro: 'Ferretería y corte a medida', zona: 'Chacarita' },
  seo: { titulo: 'Escuadra · Ferretería y corte de madera y vidrio a medida en Chacarita', descripcion: 'Cortes de MDF, melamina, fenólico, vidrio y espejo a medida en Chacarita. Calculá el precio online y pedí el corte por WhatsApp, con retiro o envío.', imagen: U('1659930087003-2d64e33181f7'), sitio: '' },

  /* --- Azul de plano, líneas claras y amarillo de lápiz (60/30/10) --- */
  colores: { fondo: '#0e2a47', tarjeta: '#13355a', texto: '#eaf2fb', suave: '#a3b9d0', acento: '#ffc94a' },

  whatsapp: '11 5555-0533',
  direccion: 'Av. Federico Lacroze 3600, Chacarita',
  mapa: '',
  redes: { instagram: '@escuadra.cortes' },
  horarios: [['Lunes a viernes', '8:30 a 13 y 15:30 a 19:30 h'], ['Sábados', '8:30 a 13 h'], ['Domingos', 'Cerrado']],

  portada: { titulo: 'Traé las medidas. Llevate la pieza cortada.', texto: 'MDF, melamina, fenólico, vidrio y espejo cortados al milímetro. Calculá el precio acá y pedilo por WhatsApp: te avisamos cuando está listo.', foto: U('1659930087003-2d64e33181f7', 1200), fotoTexto: 'Persona marcando una tabla con lápiz' },

  /* --- Corte a medida. "espesores" = precio por m² de cada espesor. "tipo": madera o vidrio (cambia el rayado del dibujo).
     "minimo" = lo mínimo que se cobra por pieza. "medidaMaxima" = tamaño de la placa entera, en cm. Precios de EJEMPLO --- */
  cortesTitulo: 'Calculá tu corte',
  cortesTexto: 'Elegí el material, poné las medidas en centímetros y mirá la pieza dibujada con su precio.',
  materiales: [
    { nombre: 'MDF', tipo: 'madera', color: '#c9a77c', espesores: { '9 mm': 9800, '15 mm': 14500, '18 mm': 16900 } },
    { nombre: 'Melamina blanca', tipo: 'madera', color: '#f2efe8', espesores: { '18 mm': 19900 } },
    { nombre: 'Fenólico', tipo: 'madera', color: '#9a6a45', espesores: { '12 mm': 17800, '18 mm': 23900 } },
    { nombre: 'Vidrio', tipo: 'vidrio', color: '#bfe3ea', espesores: { '3 mm': 18500, '4 mm': 22900 } },
    { nombre: 'Espejo', tipo: 'vidrio', color: '#dfe6ec', espesores: { '4 mm': 34900 } }
  ],
  minimo: 2500,
  medidaMaxima: { largo: 275, ancho: 183 },
  tiendaTitulo: 'Para terminarlo',
  tiendaTexto: 'Tornillos, bisagras, pintura y herramientas. Sumalos a tu lista y van en el mismo pedido.',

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
