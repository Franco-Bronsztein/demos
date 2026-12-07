/* =====================================================================
   DATOS DEL ESTUDIO DE TATUAJES (lo que hacemos) — lo único que se cambia para cada cliente.
   "carta" = lo que hace el estudio, con precio desde y foto (al pasar el mouse aparece la foto). "tatuado: true" lo muestra sin turnos.
   "extras" = lo que se suma. Sin pago online: la consulta va por WhatsApp.
   ===================================================================== */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Humo Ink', logoTexto: 'HUMO INK', logoImagen: '', rubro: 'Estudio de tatuajes', zona: 'Palermo' },
  seo: { titulo: 'Humo Ink · Estudio de tatuajes en Palermo', descripcion: 'Mangas, cover ups, realismo, blackwork y fine line en Palermo. Mirá precios desde y pedí tu turno por WhatsApp.', imagen: U('1597852075234-fd721ac361d3', 1200), sitio: '' },

  /* --- Negro, hueso y un rojo tradicional --- */
  colores: { fondo: '#0c0b0a', texto: '#ece6da', acento: '#e0362c' },

  whatsapp: '11 5555-0855',
  direccion: 'Honduras 5600, Palermo',
  mapa: '',
  redes: { instagram: '@humo.ink' },
  semana: { lun: '', mar: '13:00-21:00', mie: '13:00-21:00', jue: '13:00-21:00', vie: '13:00-23:00', sab: '13:00-23:00', dom: '' },
  horarios: [['Martes a jueves', '13 a 21 h'], ['Viernes y sábados', '13 a 23 h'], ['Domingo y lunes', 'Cerrado']],
  entrega: 'Cada pieza la dibujamos para vos. Contanos tu idea, mandanos fotos de referencia y te pasamos presupuesto y fechas.',

  portada: {
    titulo: 'Tinta oscura, hecha a medida.',
    texto: 'Mangas, cover ups, realismo y fine line en Palermo. Elegí lo que querés hacerte y pedí tu turno.',
    foto: U('1597852075234-fd721ac361d3', 1800),
    fotoTexto: 'Brazo con tatuajes'
  },
  cinta: 'MANGAS · COVER UP · REALISMO · BLACKWORK · FINE LINE · LETTERING ·',

  /* --- Para el panel del negocio (agenda): sesiones, tatuadores y horarios de turnos --- */
  servicios: [
    { nombre: 'Consulta de diseño', duracion: '30 min', precio: 0 },
    { nombre: 'Tatuaje chico', duracion: '1 h', precio: 45000 },
    { nombre: 'Tatuaje mediano', duracion: '2 h 30 min', precio: 90000 },
    { nombre: 'Sesión grande', duracion: '4 h', precio: 170000 },
    { nombre: 'Retoque', duracion: '30 min', precio: 15000 }
  ],
  adicionales: [{ nombre: 'Kit de cuidado', precio: 8000, duracion: '5 min' }],
  politica: 'Si no podés venir, avisanos con 48 h de anticipación. Si no, la seña no se devuelve.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Nico', especialidad: 'Tradicional y mangas', servicios: 'todos' },
    { nombre: 'Juli', especialidad: 'Fine line y lettering', servicios: 'todos' }
  ],
  turnos: {
    horas: ['12:00', '14:00', '16:00', '18:00'],
    horasPorDia: {},
    diasCerrados: ['dom', 'lun'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 60, anticipacionMinutos: 120, simularOcupados: true
  },

  cartaTitulo: 'Lo que hacemos',
  /* --- Lo que hacemos: nombre, precio desde, texto y foto (al pasar el mouse aparece la foto) --- */
  carta: [
    { nombre: 'Manga completa', precio: 450000, texto: 'Brazo entero con un diseño pensado de punta a punta. Se hace en varias sesiones.', foto: U('1597852075234-fd721ac361d3'), etiqueta: 'Por sesiones', tatuado: false },
    { nombre: 'Media manga', precio: 250000, texto: 'Del hombro al codo o del codo a la muñeca, en negro o a color.', foto: U('1542727365-19732a80dcfd'), etiqueta: '', tatuado: false },
    { nombre: 'Cover up', precio: 120000, texto: 'Tapamos un tatuaje viejo que ya no te gusta con un diseño nuevo.', foto: U('1562379825-415aea84ebcf'), etiqueta: '', tatuado: false },
    { nombre: 'Realismo', precio: 140000, texto: 'Retratos, mascotas y naturaleza en negro y grises, desde tu foto.', foto: U('1593989716762-392976e5340f'), etiqueta: '', tatuado: false },
    { nombre: 'Blackwork', precio: 80000, texto: 'Negro sólido, geometría y ornamental. Piezas que se ven de lejos.', foto: U('1552627019-947c3789ffb5'), etiqueta: '', tatuado: false },
    { nombre: 'Fine line y lettering', precio: 40000, texto: 'Líneas finas, frases y nombres con letra a mano. Ideal para el primero.', foto: U('1543244128-30d70d41e2a9'), etiqueta: 'El más pedido', tatuado: false }
  ],
  cuidados: ['Dejá el film 2 a 3 horas', 'Lavá con agua tibia y jabón neutro', 'Crema cicatrizante 3 veces al día', 'Nada de sol ni pileta por 2 semanas'],
  preguntas: [
    ['¿Los precios son finales?', 'Son precios desde. El final depende del tamaño, el detalle y la zona: lo cerramos antes de la sesión.'],
    ['¿Cuántas sesiones lleva una manga?', 'Entre 4 y 8 según el diseño. Las agendamos con 3 o 4 semanas entre cada una para que cicatrice.'],
    ['¿Desde qué edad se puede?', 'Desde los 18. Entre 16 y 17, con autorización firmada y un adulto presente.'],
    ['¿Cómo pago?', 'Seña para fijar la fecha y el resto el día de la sesión, en efectivo o transferencia.']
  ],
  extras: [
    { nombre: 'Color en vez de negro', precio: 15000 },
    { nombre: 'Kit de cuidado', precio: 8000 },
    { nombre: 'Piercing de oreja', precio: 22000 }
  ]
};
