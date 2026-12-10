/* =====================================================================
   DATOS DEL GIMNASIO — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga, queda un fondo liso.
   Todo es de EJEMPLO: negocio, profes, horarios, cupos y precios.
   El panel (admin/) usa estos mismos datos: desde ahí se cambian clases, cupos, planes, profes, fotos y textos.
   No hay pago online.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  version: 2, /* subir el número si cambian las actividades de ejemplo: el panel arranca de cero */
  negocio: { nombre: 'Magnesio Gym', logoTexto: 'MAGNESIO', logoImagen: '', rubro: 'Gimnasio y spinning', zona: 'Villa Urquiza' },
  seo: {
    titulo: 'Magnesio · Gimnasio y spinning en Villa Urquiza',
    descripcion: 'Gimnasio y spinning en Villa Urquiza. Mirá el entrenamiento de hoy, los lugares libres y reservá tu clase de prueba gratis.',
    imagen: U('1599058917212-d750089bc07e', 1200),
    sitio: ''
  },

  /* --- 60% fondo · 30% secundario · 10% acento --- */
  colores: { fondo: '#0b0b0c', tarjeta: '#151517', texto: '#f1f1ec', suave: '#9d9d98', acento: '#e4ff2e', oscuro: '#000000' },
  whatsapp: '11 5555-0392',
  direccion: 'Av. Triunvirato 4500, Villa Urquiza',
  mapa: '',
  redes: { instagram: '@magnesio.gym' },
  horarios: [['Lunes a viernes', '7 a 22 h'], ['Sábados', '10 a 14 h'], ['Domingos', 'Cerrado']],
  portada: {
    titulo: 'Abierto hasta que no quede nadie colgado de la barra.',
    texto: 'Musculación, funcional y spinning en grupos chicos, con el peso que te toque a vos. Probá una clase sin pagar.',
    foto: U('1599058917212-d750089bc07e', 1200),
    fotoTexto: 'Persona entrenando con sogas en el gimnasio'
  },
  wod: [
    { dia: 'lun', nombre: 'Lunes pesado', formato: '5 rondas', lineas: ['5 sentadillas con barra', '10 flexiones', '200 m de bici'] },
    { dia: 'mar', nombre: 'Doce minutos', formato: 'Tantas rondas como puedas', lineas: ['5 remos en polea', '10 flexiones', '15 sentadillas'] },
    { dia: 'mie', nombre: 'La escalera', formato: '21 - 15 - 9', lineas: ['Peso muerto', 'Saltos al cajón', 'Kettlebell swing'] },
    { dia: 'jue', nombre: 'Pulmones', formato: '4 rondas por tiempo', lineas: ['2 minutos de bici fuerte', '15 burpees', '20 abdominales'] },
    { dia: 'vie', nombre: 'Cierre de semana', formato: 'En parejas, 20 minutos', lineas: ['100 sentadillas con disco', '80 saltos de soga', '60 press de hombros'] },
    { dia: 'sab', nombre: 'Sábado largo', formato: '30 minutos tranquilos', lineas: ['800 m de trote', '30 zancadas', '20 remos con mancuerna'] }
  ],
  wodTitulo: 'La sesión de hoy',
  wodNota: 'Cada ejercicio se adapta: si es tu primera vez, el profe te cambia el peso y el movimiento.',
  /* La hora de clase en bloques. En el que dice "principal" se muestran los ejercicios del día */
  sesion: [
    { nombre: 'Entrada en calor', minutos: 10, nota: 'Trote suave, movilidad de hombros y cadera.', principal: false },
    { nombre: 'Técnica', minutos: 15, nota: 'El profe muestra el movimiento del día y lo practicás con poco peso.', principal: false },
    { nombre: 'El entrenamiento', minutos: 25, nota: '', principal: true },
    { nombre: 'Vuelta a la calma', minutos: 10, nota: 'Estirar y anotar cómo te fue.', principal: false }
  ],
  salaLibre: { titulo: 'Sala libre', horario: 'Lunes a viernes de 13 a 16 h', nota: 'Para practicar por tu cuenta, con un profe cerca. Incluido en el plan Libre.' },
  clasesTitulo: 'El marcador',
  planesTitulo: 'Cuánto sale',
  profesTitulo: 'Los profes',

  /* --- Actividades (el color se usa en la grilla y en el panel) --- */
  servicios: [
    { nombre: 'Funcional', duracion: '1 h', color: '#e4ff2e', detalle: 'Fuerza y resistencia con el cuerpo, kettlebells y sogas.', foto: '' },
    { nombre: 'Musculación', duracion: '1 h', color: '#ff5d3d', detalle: 'Sala con profe: rutina armada y corrección de técnica.', foto: '' },
    { nombre: 'Spinning', duracion: '45 min', color: '#4fd2ff', detalle: 'Bici fija con música, a tu ritmo.', foto: '' },
  ],
  profesionales: [
    { nombre: 'Fer', especialidad: 'Musculación y fuerza', bio: 'Corrige la técnica antes de sumar peso.', foto: U('1577744168855-0391d2ed2b3a', 600) },
    { nombre: 'Agus', especialidad: 'Funcional y musculación', bio: 'Arma rutinas para el que recién arranca.', foto: U('1628935291759-bbaf33a66dc6', 600) },
    { nombre: 'Vicky', especialidad: 'Spinning', bio: 'Clases con vueltas largas y piques cortos.', foto: U('1548690312-e3b507d8c110', 600) },
    { nombre: 'Clara', especialidad: 'Funcional y movilidad', bio: 'Que te muevas bien antes de moverte fuerte.', foto: U('1713201435382-bb915a39be16', 600) }
  ],

  /* --- Grilla semanal: día, hora, actividad, profe y cupo --- */
  clases: [
    { dia: 'lun', hora: '07:30', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'lun', hora: '10:00', tipo: 'Musculación', profe: 'Agus', cupo: 10 },
    { dia: 'lun', hora: '18:00', tipo: 'Funcional', profe: 'Agus', cupo: 16 },
    { dia: 'lun', hora: '19:00', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'lun', hora: '20:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'mar', hora: '07:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'mar', hora: '08:00', tipo: 'Funcional', profe: 'Agus', cupo: 16 },
    { dia: 'mar', hora: '18:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'mar', hora: '19:00', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'mar', hora: '20:00', tipo: 'Musculación', profe: 'Agus', cupo: 10 },
    { dia: 'mie', hora: '07:30', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'mie', hora: '10:00', tipo: 'Funcional', profe: 'Clara', cupo: 14 },
    { dia: 'mie', hora: '19:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'mie', hora: '20:00', tipo: 'Funcional', profe: 'Agus', cupo: 16 },
    { dia: 'jue', hora: '08:00', tipo: 'Funcional', profe: 'Agus', cupo: 16 },
    { dia: 'jue', hora: '18:00', tipo: 'Funcional', profe: 'Clara', cupo: 14 },
    { dia: 'jue', hora: '19:00', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'jue', hora: '20:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'vie', hora: '07:30', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'vie', hora: '18:00', tipo: 'Musculación', profe: 'Agus', cupo: 10 },
    { dia: 'vie', hora: '19:00', tipo: 'Funcional', profe: 'Agus', cupo: 16 },
    { dia: 'vie', hora: '20:00', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 },
    { dia: 'sab', hora: '10:00', tipo: 'Musculación', profe: 'Fer', cupo: 12 },
    { dia: 'sab', hora: '11:15', tipo: 'Spinning', min: 45, profe: 'Vicky', cupo: 14 }
  ],

  /* --- Precios POR MES según cómo paga. El ahorro se calcula solo. Precios de EJEMPLO --- */
  planes: [
    {
      nombre: '2 por semana',
      texto: 'Para arrancar sin exigirte de más.',
      precios: { mensual: 28000, trimestral: 25500, anual: 22000 },
      incluye: ['2 clases por semana a elección', 'Sala de musculación esos días', 'Rutina armada por un profe']
    },
    {
      nombre: '3 por semana',
      texto: 'El ritmo con el que se notan los cambios.',
      precios: { mensual: 34000, trimestral: 31000, anual: 26500 },
      incluye: ['3 clases por semana a elección', 'Sala de musculación esos días', 'Control de técnica y progreso'],
      destacado: true
    },
    {
      nombre: 'Libre',
      texto: 'Todas las clases y la sala, cuando quieras.',
      precios: { mensual: 45000, trimestral: 40500, anual: 35000 },
      incluye: ['Clases sin límite', 'Sala en todo el horario', 'Evaluación física cada 3 meses']
    }
  ],
  preguntas: [
    ['Nunca fui a un gimnasio, ¿puedo ir igual?', 'Sí. En la primera clase el profe te muestra cada ejercicio y arrancás con poco peso.'],
    ['¿Qué llevo a la clase de prueba?', 'Ropa cómoda, zapatillas, una toalla chica y agua.'],
    ['¿Cómo se paga?', 'En el gimnasio, en efectivo o por transferencia. Desde la página no se paga nada.'],
    ['¿Qué pasa si no puedo ir a una clase?', 'Avisanos por WhatsApp y liberamos tu lugar para otra persona.']
  ],
  turnos: { fechasCerradas: ['2026-12-25', '2027-01-01'], anticipacionMinutos: 30, simularOcupados: true },
  reserva: { mensajeFinal: '¿Me confirman? ¡Gracias!' }
};
