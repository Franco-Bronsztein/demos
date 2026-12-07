/* DATOS DEL ESTUDIO DE UÑAS — versión consultorio (demo). Cambiar por lo real de cada cliente. */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Nácar Nail Lab', logoTexto: 'Nácar', logoImagen: '', rubro: 'Estudio de uñas', zona: 'Recoleta' },
  seo: {
    titulo: 'Nácar · Estudio de uñas en Recoleta',
    descripcion: 'Semipermanente, esculpidas, nail art y pedicura en Recoleta. Conocé cada servicio, su precio y pedí tu turno online.',
    imagen: U('1610992015762-45dca7fa3a85'), sitio: ''
  },
  colores: { fondo: '#f1ecf1', tarjeta: '#e6dde6', texto: '#2b1f33', suave: '#6c5d73', acento: '#8b5e8f', oscuro: '#2a1f33' },
  whatsapp: '11 5555-0188',
  direccion: 'Av. Santa Fe 1800, local 12, Recoleta',
  mapa: '',
  redes: { instagram: '@nacar.nails', tiktok: '' },
  horarios: [['Lunes a viernes', '10 a 20 h'], ['Sábados', '10 a 15 h'], ['Domingos', 'Cerrado']],
  turnos: {
    horas: ['10:00', '10:40', '11:20', '12:00', '12:40', '14:00', '14:40', '15:20', '16:00', '16:40', '17:20', '18:00', '18:40'],
    horasPorDia: { sab: ['10:00', '10:40', '11:20', '12:00', '12:40', '13:20'] },
    diasCerrados: ['dom'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 365, anticipacionMinutos: 120, simularOcupados: true
  },
  portada: {
    titulo: 'Uñas sanas, bien hechas.',
    texto: 'Manicura, esculpidas y nail art en Recoleta. Primero miramos el estado de tus uñas, después te decimos qué te conviene.',
    boton: 'Pedir turno',
    foto: U('1612887390768-fb02affea7a6', 1800),
    fotoTexto: 'Manos con manicura rosa sobre tela blanca'
  },
  claves: [
    ['Materiales esterilizados', 'Cada herramienta se esteriliza antes de cada clienta.'],
    ['Precio antes de empezar', 'Sabés cuánto sale todo antes de sentarte.'],
    ['Turnos en la semana', 'Lunes a sábado, con recordatorio por WhatsApp.']
  ],
  tratamientosTitulo: 'Servicios',
  servicios: [
    { nombre: 'Esmaltado semipermanente', duracion: '1 h', precio: 18000, sesiones: 'Cada 3 semanas', detalle: 'Preparación, limado y color. Dura hasta 3 semanas sin saltarse.', foto: U('1610992015762-45dca7fa3a85', 900) },
    { nombre: 'Manicura rusa', duracion: '1 h 15 min', precio: 22000, sesiones: 'Cada 3 a 4 semanas', detalle: 'Cutícula trabajada con torno. Queda prolija y el esmalte dura más.', foto: U('1630843599725-32ead7671867', 900) },
    { nombre: 'Esculpidas en gel', duracion: '2 h', precio: 35000, sesiones: 'Relleno cada 3 semanas', detalle: 'Largo y forma a elección. Se rellenan en vez de rehacer.', foto: U('1777287216954-2b4b22bb6bf2', 900) },
    { nombre: 'Nail art a medida', duracion: '1 h 30 min', precio: 28000, sesiones: 'Una', detalle: 'Diseño a mano, piedras o efectos. Traé tu foto de referencia.', foto: U('1607779097040-26e80aa78e66', 900) },
    { nombre: 'Tratamiento fortalecedor', duracion: '45 min', precio: 13000, sesiones: '3 a 4, una por semana', detalle: 'Para uñas débiles o que se parten. Se nota desde la segunda sesión.', foto: U('1762373349045-c2decd4ec3f3', 900) }
  ],
  medica: {
    titulo: 'Quién te atiende',
    nombre: 'Cami Ruiz',
    texto: 'Manicura profesional. Atiende en Nácar desde que abrió y hace cada servicio ella misma.',
    matricula: 'Formación en manicura rusa y esculpidas',
    firma: 'Cami Ruiz',
    foto: U('1769687209448-025548dfca8b', 700)
  },
  cualquieraTexto: null,
  adicionales: [
    { nombre: 'Retiro de material anterior', precio: 5000, duracion: '20 min', servicios: 'todos' },
    { nombre: 'Diseño por uña', precio: 1500, duracion: '5 min', servicios: ['Esmaltado semipermanente', 'Esculpidas en gel', 'Manicura rusa'] },
    { nombre: 'Hidratación con parafina', precio: 5000, duracion: '15 min', servicios: ['Esmaltado semipermanente', 'Manicura rusa'] }
  ],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [{ nombre: 'Cami', especialidad: 'Manicura profesional', servicios: 'todos' }],
  visita: {
    titulo: 'Tu primer turno',
    pasos: [
      ['Pedís turno', 'Acá o por WhatsApp.'],
      ['Miramos tus uñas', 'Charlamos sobre lo que querés y vemos cómo están.'],
      ['Elegimos el diseño', 'Forma, largo y color. Con tu foto, mejor.'],
      ['Seguimiento', 'Te escribimos a las 3 semanas para el relleno o el retiro.']
    ]
  },
  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      ['¿Cuánto dura el semipermanente?', 'Hasta 3 semanas si te cuidás las manos. Si se levanta antes, avisanos.'],
      ['¿Cómo pago?', 'Transferencia o efectivo, el día del turno.'],
      ['¿Me arruinan las uñas?', 'No, si se retira bien. El retiro lo hacemos nosotras, sin arrancar.'],
      ['¿Puedo cancelar?', 'Sí, avisanos por WhatsApp con 24 horas.']
    ]
  },
  reserva: { aviso: 'El resto lo pagás el día del turno, en efectivo o transferencia.', mensajeFinal: '¿Me lo confirman? ¡Gracias!' },
  visitanos: { titulo: 'Cómo llegar' }
};
