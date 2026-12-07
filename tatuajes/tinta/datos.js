/* =====================================================================
   DATOS DEL ESTUDIO DE TATUAJES — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios.
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga,
   queda un fondo liso. Todo es de EJEMPLO: cambialo por lo real del estudio.
   No hay pago online: el cliente arma su consulta (zona, tamaño, estilo, idea) y va por WhatsApp.
   ===================================================================== */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Tinta Fina Estudio', logoTexto: 'Tinta Fina', logoImagen: '', rubro: 'Estudio de tatuajes', zona: 'San Telmo' },
  seo: { titulo: 'Tinta Fina · Estudio de tatuajes en San Telmo', descripcion: 'Estudio de tatuajes en San Telmo: fine line, blackwork, tradicional y lettering. Marcá la zona, contanos tu idea y te pasamos presupuesto.', imagen: U('1568515045052-f9a854d70bfd', 1200), sitio: '' },

  /* --- Negro, hueso y un rojo tinta --- */
  colores: { fondo: '#0f0e0d', texto: '#ece7dc', acento: '#ff4d2e' },

  whatsapp: '11 5555-0633',
  direccion: 'Defensa 1000, San Telmo',
  mapa: '',
  redes: { instagram: '@tintafina.estudio' },
  semana: { lun: '', mar: '12:00-20:00', mie: '12:00-20:00', jue: '12:00-20:00', vie: '12:00-21:00', sab: '12:00-21:00', dom: '' },
  horarios: [['Martes a jueves', '12 a 20 h'], ['Viernes y sábados', '12 a 21 h'], ['Solo con turno', 'Escribinos antes de venir']],

  portada: { titulo: 'Tatuajes que se piensan antes de hacerse.', texto: 'Diseño propio para cada pieza. Marcá dónde lo querés, contanos la idea y te pasamos presupuesto y fecha.', foto: U('1568515045052-f9a854d70bfd', 1600), fotoTexto: 'Tatuador trabajando' },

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
    { nombre: 'Lu Ferrero', especialidad: 'Fine line y lettering', servicios: 'todos' },
    { nombre: 'Nico Brandt', especialidad: 'Blackwork y tradicional', servicios: 'todos' },
    { nombre: 'Cami Ruiz', especialidad: 'Realismo', servicios: 'todos' }
  ],
  turnos: {
    horas: ['12:00', '14:00', '16:00', '18:00'],
    horasPorDia: {},
    diasCerrados: ['dom', 'lun'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 60, anticipacionMinutos: 120, simularOcupados: true
  },

  /* --- Estilos que aparecen como filtro arriba de los trabajos (se editan en el panel) --- */
  estilos: ['Fine line', 'Blackwork', 'Tradicional', 'Realismo', 'Lettering'],

  /* --- Artistas y sus estilos --- */
  artistas: [
    { nombre: 'Lu Ferrero', estilos: ['Fine line', 'Lettering'], texto: 'Líneas finas, botánica y letras a mano.', instagram: '@lu.ferrero.tattoo', foto: U('1769605767701-6e5a680ef685', 700) },
    { nombre: 'Nico Brandt', estilos: ['Blackwork', 'Tradicional'], texto: 'Negro sólido, geometría y tradicional americano.', instagram: '@nico.brandt.ink', foto: U('1597852075234-fd721ac361d3', 700) },
    { nombre: 'Cami Ruiz', estilos: ['Realismo', 'Fine line'], texto: 'Retratos, animales y sombras suaves.', instagram: '@cami.ruiz.tattoo', foto: U('1552627019-947c3789ffb5', 700) }
  ],
  /* --- Trabajos (fotos de ejemplo): estilo y artista --- */
  trabajos: [
    { foto: U('1542727365-19732a80dcfd'), estilo: 'Blackwork', artista: 'Nico Brandt' },
    { foto: U('1593989716762-392976e5340f'), estilo: 'Realismo', artista: 'Cami Ruiz' },
    { foto: U('1543244128-30d70d41e2a9'), estilo: 'Fine line', artista: 'Lu Ferrero' },
    { foto: U('1560713269-5b30cefbd19a'), estilo: 'Tradicional', artista: 'Nico Brandt' },
    { foto: U('1568515045052-f9a854d70bfd'), estilo: 'Lettering', artista: 'Lu Ferrero' },
    { foto: U('1552627019-947c3789ffb5'), estilo: 'Realismo', artista: 'Cami Ruiz' }
  ],
  /* --- Zonas del cuerpo para marcar en la silueta --- */
  zonas: ['Antebrazo derecho', 'Antebrazo izquierdo', 'Brazo derecho', 'Brazo izquierdo', 'Hombro derecho', 'Hombro izquierdo', 'Pecho', 'Costilla derecha', 'Costilla izquierda', 'Abdomen', 'Cuello', 'Nuca', 'Espalda alta', 'Espalda baja', 'Omóplato derecho', 'Omóplato izquierdo', 'Mano derecha', 'Mano izquierda', 'Muslo derecho', 'Muslo izquierdo', 'Pantorrilla derecha', 'Pantorrilla izquierda', 'Tobillo derecho', 'Tobillo izquierdo'],
  precios: { minimo: 'Pieza mínima desde $45.000', texto: 'El precio depende del tamaño, el detalle y la zona. Te pasamos presupuesto cerrado antes de reservar. Seña para fijar la fecha.' },
  preguntas: [
    ['¿Duele mucho?', 'Depende de la zona. Costillas, pies y manos duelen más; antebrazo y muslo, menos. Hacemos pausas cuando quieras.'],
    ['¿Desde qué edad se puede?', 'Desde los 18. Entre 16 y 17, con autorización firmada y un adulto presente.'],
    ['¿Cómo pago?', 'Seña para fijar la fecha y el resto en efectivo o transferencia el día de la sesión.'],
    ['¿Cuánto tarda en cicatrizar?', 'Entre 2 y 4 semanas. Te damos la guía de cuidados por escrito.'],
    ['¿Puedo traer mi diseño?', 'Sí. Lo adaptamos a tu cuerpo y a la zona para que quede bien y dure.']
  ],
  cuidados: ['Dejá el film 2 a 3 horas', 'Lavá con agua tibia y jabón neutro', 'Crema cicatrizante 3 veces al día', 'Nada de sol ni pileta por 2 semanas']
};
