/* =====================================================================
   DATOS DEL ESTUDIO DE TATUAJES (motor de reserva por tamaño) — lo único que se cambia para cada cliente.
   Las sesiones se guardan en el panel (admin/) y se confirman por WhatsApp.
   "servicios" = tamaños de tatuaje (el contador de la reserva los recorre en orden).
   "profesionales" = las camillas/tatuadores: el turno se asigna solo al primero libre.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Sombra Tattoo', logoTexto: 'Sombra', logoImagen: '', rubro: 'Estudio de tatuajes', zona: 'Chacarita' },
  seo: { titulo: 'Sombra · Estudio de tatuajes en Chacarita', descripcion: 'Estudio de tatuajes en Chacarita: blackwork, realismo y fine line. Elegí el tamaño y reservá tu sesión online.', imagen: U('1552627019-947c3789ffb5'), sitio: '' },

  /* --- Carbón, hueso y un rojo sangre --- */
  colores: { fondo: '#121010', tarjeta: '#1b1817', texto: '#ede6dc', suave: '#a39a8f', acento: '#c2412d' },

  whatsapp: '11 5555-0811',
  direccion: 'Jorge Newbery 3700, Chacarita',
  mapa: '',
  redes: { instagram: '@sombra.tattoo' },
  horarios: [['Martes a sábados', '13 a 21 h'], ['Domingo y lunes', 'Cerrado']],

  turnos: {
    horas: ['13:00', '15:00', '17:00', '19:00'],
    horasPorDia: {},
    diasCerrados: ['dom', 'lun'], fechasCerradas: ['2026-12-24', '2026-12-25', '2026-12-31'], diasAMostrar: 60, anticipacionMinutos: 1440, simularOcupados: true
  },

  portada: {
    titulo: 'Tinta oscura, trazo firme.',
    texto: 'Blackwork, realismo y fine line en un estudio chico de Chacarita. Una persona por camilla, sin apuro y con diseño propio.',
    foto: U('1552627019-947c3789ffb5', 1800),
    fotoTexto: 'Tatuador trabajando en blanco y negro'
  },

  /* --- Tamaños: personas = escalón del contador (1, 2, 3, 4) --- */
  servicios: [
    { nombre: 'Chico', personas: [1], duracion: '1 h', precio: 45000, referencia: 'Como una moneda grande, hasta 5 cm', icono: 'moneda' },
    { nombre: 'Mediano', personas: [2], duracion: '2 h', precio: 90000, referencia: 'Como la palma de la mano, hasta 12 cm', icono: 'palma' },
    { nombre: 'Grande', personas: [3], duracion: '3 h 30 min', precio: 150000, referencia: 'Medio antebrazo o más', icono: 'antebrazo' },
    { nombre: 'Medio día', personas: [4], duracion: '5 h', precio: 200000, referencia: 'Mangas y espaldas, por sesión', icono: 'reloj' }
  ],
  adicionales: [],
  cualquieraTexto: null,
  politica: 'Si no podés venir, avisanos con 48 h de anticipación. Si no, la seña no se devuelve.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Camilla 1 · Nico (blackwork)', servicios: 'todos' },
    { nombre: 'Camilla 2 · Cami (realismo)', servicios: ['Mediano', 'Grande', 'Medio día'] },
    { nombre: 'Camilla 3 · Lu (fine line)', servicios: ['Chico', 'Mediano'] }
  ],
  ocasiones: ['Todavía no sé', 'Blackwork', 'Realismo', 'Fine line', 'Lettering', 'Tradicional'],

  /* --- Cómo trabajamos (se recorre con el scroll) --- */
  pasos: {
    titulo: 'Cómo trabajamos', precio: 'Pieza mínima $45.000 · seña del 30% para fijar la fecha',
    lista: [
      ['Nos mandás la idea', 'Fotos de referencia, zona y tamaño aproximado por WhatsApp.'],
      ['Presupuesto cerrado', 'Te decimos cuánto sale antes de reservar. Sin sorpresas.'],
      ['Dibujamos tu diseño', 'Lo hacemos desde cero y lo ajustamos con vos.'],
      ['Prueba del stencil', 'Lo calcamos en la piel y vemos juntos la ubicación.'],
      ['Sesión', 'Agujas descartables y material esterilizado, con pausas cuando quieras.'],
      ['Cuidado', 'Te llevás la guía de cicatrizado por escrito y el film puesto.'],
      ['Retoque', 'Al mes lo revisamos. Si hace falta, el retoque es sin cargo.']
    ],
    fotos: [U('1769485016772-c5a4234a6be3', 900), U('1564426622559-5af68da63b96', 900), U('1562379825-415aea84ebcf', 900)]
  },
  trabajosTitulo: 'Trabajos',
  trabajos: [
    { foto: U('1562379825-415aea84ebcf', 900), texto: 'Floral en negro' },
    { foto: U('1593989716762-392976e5340f', 900), texto: 'Realismo' },
    { foto: U('1543244128-30d70d41e2a9', 900), texto: 'Fine line botánico' },
    { foto: U('1542727365-19732a80dcfd', 900), texto: 'Brazo y muñeca' },
    { foto: U('1597852075234-fd721ac361d3', 900), texto: 'Antebrazo blackwork' },
    { foto: U('1560713269-5b30cefbd19a', 900), texto: 'Tradicional' }
  ],
  cuidados: ['Dejá el film 2 a 3 horas', 'Lavá con agua tibia y jabón neutro', 'Crema cicatrizante 3 veces al día', 'Nada de sol ni pileta por 2 semanas'],
  preguntas: [
    ['¿Duele mucho?', 'Depende de la zona. Costillas, pies y manos duelen más; antebrazo y muslo, menos. Hacemos pausas cuando quieras.'],
    ['¿Desde qué edad se puede?', 'Desde los 18. Entre 16 y 17, con autorización firmada y un adulto presente.'],
    ['¿Cómo pago?', 'Seña del 30% para fijar la fecha y el resto en efectivo o transferencia el día de la sesión.'],
    ['¿Puedo traer mi diseño?', 'Sí. Lo adaptamos a tu cuerpo y a la zona para que quede bien y dure.']
  ],
  reserva: { aviso: 'La seña se descuenta del total. Tolerancia de 15 minutos.', mensajeFinal: '¿Me confirman el turno? Les mando la referencia. ¡Gracias!' }
};
