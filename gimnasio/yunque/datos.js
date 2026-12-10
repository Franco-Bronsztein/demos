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
  negocio: { nombre: 'Yunque Gym', logoTexto: 'YUNQUE', logoImagen: '', rubro: 'Gimnasio y spinning', zona: 'Flores' },
  seo: {
    titulo: 'Yunque · Gimnasio y spinning en Flores',
    descripcion: 'Gimnasio en Flores: musculación, funcional y spinning. Mirá los lugares libres y reservá tu clase de prueba gratis.',
    imagen: U('1517836357463-d25dfeac3438', 1200),
    sitio: ''
  },

  /* --- 60% fondo · 30% secundario · 10% acento --- */
  colores: { fondo: '#17181a', tarjeta: '#222427', texto: '#eceae4', suave: '#a9a8a2', acento: '#ff5a14', oscuro: '#0e0f10' },
  whatsapp: '11 5555-0644',
  direccion: 'Av. Rivadavia 7000, Flores',
  mapa: '',
  redes: { instagram: '@yunque.gym' },
  horarios: [['Lunes a jueves', '7 a 22 h'], ['Viernes', '7 a 21 h'], ['Sábados', '9 a 13 h'], ['Domingos', 'Cerrado']],
  portada: {
    titulo: 'Fierro, técnica y gente que empuja.',
    texto: 'Musculación, funcional y spinning con profe en Flores. La primera clase no se paga.',
    foto: U('1517836357463-d25dfeac3438', 1400),
    fotoTexto: 'Persona a punto de levantar una barra'
  },
  cinta: 'Clase de prueba gratis · Musculación · Funcional · Spinning ·',
  clasesTitulo: 'La semana',
  planesTitulo: 'Los planes',
  profesTitulo: 'Quién te entrena',

  /* --- Actividades (el color se usa en la grilla y en el panel) --- */
  servicios: [
    { nombre: 'Funcional', duracion: '1 h', color: '#3dc3ff', detalle: 'Fuerza y resistencia con el cuerpo, kettlebells y sogas.', foto: '' },
    { nombre: 'Musculación', duracion: '1 h', color: '#ff5a14', detalle: 'Sala con profe: rutina armada y corrección de técnica.', foto: '' },
    { nombre: 'Spinning', duracion: '45 min', color: '#ffd23d', detalle: 'Bici fija con música, a tu ritmo.', foto: '' },
  ],
  profesionales: [
    { nombre: 'Fer', especialidad: 'Musculación y fuerza', bio: 'Corrige la técnica antes de sumar peso.', foto: U('1758875568932-0eefd3e60090', 700) },
    { nombre: 'Agus', especialidad: 'Funcional y musculación', bio: 'Arma rutinas para el que recién arranca.', foto: U('1548690312-e3b507d8c110', 700) },
    { nombre: 'Vicky', especialidad: 'Spinning', bio: 'Clases con vueltas largas y piques cortos.', foto: U('1603503363848-6952525df449', 700) },
    { nombre: 'Clara', especialidad: 'Funcional y movilidad', bio: 'Que te muevas bien antes de moverte fuerte.', foto: U('1713201435382-bb915a39be16', 700) }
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
