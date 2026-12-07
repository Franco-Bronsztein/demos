/* DATOS DEL ESTUDIO DE UÑAS (demo) — cambiar por lo real de cada cliente. */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Marfil Nails', logoTexto: 'Marfil', logoImagen: '', rubro: 'Estudio de uñas', zona: 'Palermo' },
  seo: {
    titulo: 'Marfil Nails · Manicura, esculpidas y pedicura en Palermo',
    descripcion: 'Semipermanente, esculpidas, nail art y pedicura en Palermo. Mirá precios y reservá tu turno online.',
    imagen: U('1612887390768-fb02affea7a6'), sitio: ''
  },
  colores: { fondo: '#f3efea', tarjeta: '#e8e0d6', texto: '#2e1f17', suave: '#75655a', acento: '#c98f98', oscuro: '#2e1f17' },
  whatsapp: '11 5555-0162',
  direccion: 'Gorriti 4800, Palermo',
  mapa: '',
  redes: { instagram: '@marfil.nails', tiktok: '' },
  horarios: [['Lunes a viernes', '10 a 20 h'], ['Sábados', '10 a 16 h'], ['Domingos', 'Cerrado']],
  turnos: {
    horas: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    horasPorDia: { sab: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'] },
    diasCerrados: ['dom'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 365, anticipacionMinutos: 60, simularOcupados: true
  },
  portada: {
    lineas: ['Manos', 'Nail art', 'Pedicura'],
    texto: 'Un estudio chico en Palermo, con turnos sin apuro y una sola persona que te atiende de principio a fin.',
    boton: 'Reservar turno',
    foto: U('1612887390768-fb02affea7a6', 1000),
    fotoTexto: 'Manos con manicura rosa sobre tela blanca',
    insignia: 'Primer turno -10%'
  },
  tratamientosTitulo: 'Servicios',
  servicios: [
    { categoria: 'Manos', nombre: 'Esmaltado semipermanente', duracion: '1 h', precio: 18000, detalle: 'Preparación, limado y color. Dura hasta 3 semanas.', foto: U('1610992015762-45dca7fa3a85', 700) },
    { categoria: 'Manos', nombre: 'Manicura rusa', duracion: '1 h 15 min', precio: 22000, detalle: 'Cutícula prolija con torno. Queda impecable.' },
    { categoria: 'Manos', nombre: 'Esculpidas en gel', duracion: '2 h', precio: 35000, detalle: 'Largo y forma a elección. Incluye esmaltado.', foto: U('1777287216954-2b4b22bb6bf2', 700) },
    { categoria: 'Manos', nombre: 'Retiro de material', duracion: '30 min', precio: 8000, detalle: 'Sacamos semipermanente o esculpidas sin dañar la uña.' },
    { categoria: 'Nail art', nombre: 'Diseño simple (por mano)', duracion: '30 min', precio: 7000, detalle: 'Líneas, francés, puntos o degradé.', foto: U('1762373349045-c2decd4ec3f3', 700) },
    { categoria: 'Nail art', nombre: 'Diseño con piedras', duracion: '45 min', precio: 12000, detalle: 'Cristales y detalles en relieve.' },
    { categoria: 'Nail art', nombre: 'Diseño a medida', duracion: '1 h', precio: 15000, detalle: 'Traé tu foto de referencia y lo armamos igual.', foto: U('1607779097040-26e80aa78e66', 700) },
    { categoria: 'Pedicura', nombre: 'Pedicura spa', duracion: '1 h', precio: 20000, detalle: 'Exfoliación, hidratación y masaje de pies.' },
    { categoria: 'Pedicura', nombre: 'Pedicura con semipermanente', duracion: '1 h 15 min', precio: 24000, detalle: 'Pedicura completa y esmaltado que dura semanas.' }
  ],
  visita: {
    titulo: 'Cómo es la primera vez',
    pasos: [
      ['Charlamos', 'Nos contás qué estilo querés y miramos el estado de tus uñas.'],
      ['Elegimos el diseño', 'Forma, largo y color. Si traés una foto, mejor.'],
      ['Reservás cuando quieras', 'Sacás el turno acá o por WhatsApp y listo.']
    ]
  },
  cualquieraTexto: ['Cualquiera', 'la primera libre'],
  adicionales: [
    { nombre: 'Diseño por uña', precio: 1500, duracion: '5 min', servicios: ['Esmaltado semipermanente', 'Esculpidas en gel', 'Manicura rusa', 'Pedicura con semipermanente'] },
    { nombre: 'Hidratación con parafina', precio: 5000, duracion: '15 min', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa', 'Pedicura con semipermanente'] }
  ],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Cami', especialidad: 'Manicura y esculpidas', servicios: 'todos' },
    { nombre: 'Lu', especialidad: 'Nail art y pedicura', servicios: ['Diseño simple (por mano)', 'Diseño con piedras', 'Diseño a medida', 'Pedicura spa', 'Pedicura con semipermanente'], dias: ['mar', 'jue', 'sab'] }
  ],
  regalo: {
    titulo: 'Regalá un turno',
    texto: 'Una tarjeta para quien quieras, para usar en cualquier servicio. Elegí el monto y te la mandamos por WhatsApp.',
    montos: [18000, 30000, 45000]
  },
  reserva: {
    aviso: 'El resto lo pagás en el estudio.',
    mensajeFinal: '¿Me lo confirman? ¡Gracias!'
  },
  visitanos: {
    titulo: 'Visitanos',
    foto: U('1632345031435-8727f6897d53', 1000),
    fotoTexto: 'Clienta con las manos en la mesa de manicura'
  },
};
