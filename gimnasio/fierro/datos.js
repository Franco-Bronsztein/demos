/* =====================================================================
   DATOS DEL GIMNASIO — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga, queda un fondo liso.
   Todo es de EJEMPLO: negocio, profes, horarios, cupos y precios.
   Esta página no toma reservas: la clase de prueba y los planes salen por WhatsApp.
   No hay pago online.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Fierro', logoTexto: 'FIERRO', logoImagen: '', rubro: 'Gimnasio', zona: 'Boedo' },
  seo: {
    titulo: 'Fierro · Gimnasio en Boedo',
    descripcion: 'Gimnasio en Boedo: musculación, funcional y spinning. Mirá la semana completa, armá tu plan y probá sin cargo.',
    imagen: U('1581009146145-b5ef050c2e1e', 1200),
    sitio: ''
  },

  /* --- 60% fondo · 30% secundario · 10% acento --- */
  colores: { fondo: '#ffca0a', tarjeta: '#ffffff', texto: '#12100c', suave: '#4a4232', acento: '#12100c', oscuro: '#12100c' },
  whatsapp: '11 5555-0639',
  direccion: 'Av. Boedo 1150, Boedo',
  mapa: '',
  redes: { instagram: '@fierro.boedo' },
  horarios: [['Lunes a viernes', '7 a 22 h'], ['Sábados', '9 a 13 h'], ['Domingos', 'Cerrado']],
  portada: {
    titulo: 'Acá se viene a levantar.',
    texto: 'Musculación, funcional y spinning en Boedo, con profes que te miran la técnica. Probá una clase gratis.',
    foto: U('1581009146145-b5ef050c2e1e', 1200),
    fotoTexto: 'Persona entrenando con mancuernas'
  },
  horaTitulo: '¿A qué hora podés?',
  barraTitulo: 'Cargá tu plan',
  zonasTitulo: 'Qué hay adentro',
  profesTitulo: 'Los que saben',
  zonas: [
    { nombre: 'Peso libre', texto: 'Barras, discos, racks y mancuernas. Para progresar de a poco y bien.', foto: U('1534438327276-14e5300c3a48', 1200) },
    { nombre: 'Máquinas', texto: 'Para arrancar con el movimiento guiado, sin miedo a hacerlo mal.', foto: U('1540497077202-7c8a3999166f', 1200) },
    { nombre: 'Bicis y funcional', texto: 'La sala de spinning y el piso de funcional, con sogas y kettlebells.', foto: U('1760031670160-4da44e9596d0', 1200) }
  ],

  /* --- Actividades (el color se usa en la grilla y en el panel) --- */
  servicios: [
    { nombre: 'Musculación', duracion: '1 h', color: '#ffca0a', detalle: 'Sala con profe: rutina armada y corrección de técnica.', foto: '' },
    { nombre: 'Funcional', duracion: '1 h', color: '#d63a12', detalle: 'Fuerza y resistencia con el cuerpo, kettlebells y sogas.', foto: '' },
    { nombre: 'Spinning', duracion: '45 min', color: '#1447c2', detalle: 'Bici fija con música, a tu ritmo.', foto: '' }
  ],
  profesionales: [
    { nombre: 'Fer', especialidad: 'Musculación y fuerza', bio: 'Corrige la técnica antes de sumar peso.', foto: U('1646072507419-9f836f8d3f67', 800) },
    { nombre: 'Agus', especialidad: 'Funcional y musculación', bio: 'Arma rutinas para el que recién arranca.', foto: U('1758875568932-0eefd3e60090', 800) },
    { nombre: 'Vicky', especialidad: 'Spinning', bio: 'Clases con vueltas largas y piques cortos.', foto: U('1628935291759-bbaf33a66dc6', 800) },
    { nombre: 'Clara', especialidad: 'Funcional y movilidad', bio: 'Que te muevas bien antes de moverte fuerte.', foto: U('1704223523169-52feeed90365', 800) }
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
      incluye: ['2 clases por semana a elección', 'Sala de musculación esos días', 'Rutina armada por un profe'],
      porSemana: 2
    },
    {
      nombre: '3 por semana',
      texto: 'El ritmo con el que se notan los cambios.',
      precios: { mensual: 34000, trimestral: 31000, anual: 26500 },
      incluye: ['3 clases por semana a elección', 'Sala de musculación esos días', 'Control de técnica y progreso'],
      destacado: true,
      porSemana: 3
    },
    {
      nombre: 'Libre',
      texto: 'Todas las clases y la sala, cuando quieras.',
      precios: { mensual: 45000, trimestral: 40500, anual: 35000 },
      incluye: ['Clases sin límite', 'Sala en todo el horario', 'Evaluación física cada 3 meses'],
      porSemana: 6
    }
  ],
  preguntas: [
    ['Nunca fui a un gimnasio, ¿puedo ir igual?', 'Sí. En la primera clase el profe te muestra cada ejercicio y arrancás con poco peso.'],
    ['¿Qué llevo a la clase de prueba?', 'Ropa cómoda, zapatillas, una toalla chica y agua.'],
    ['¿Cómo se paga?', 'En el gimnasio, en efectivo o por transferencia. Desde la página no se paga nada.'],
    ['¿Hay que reservar lugar?', 'Para la clase de prueba sí: escribinos y te esperamos.']
  ],
  turnos: { fechasCerradas: ['2026-12-25', '2027-01-01'] }
};
