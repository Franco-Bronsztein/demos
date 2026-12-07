/* DATOS DEL ESTUDIO DE UÑAS — versión clásica con tarjeta de sellos (demo). Cambiar por lo real de cada cliente. */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Dalia Nails', logoTexto: 'Dalia', logoImagen: '', rubro: 'Estudio de uñas', zona: 'Villa Crespo' },
  seo: { titulo: 'Dalia Nails · Manicura y esculpidas en Villa Crespo', descripcion: 'Estudio de uñas en Villa Crespo. Semipermanente, esculpidas y pedicura. Sacá tu turno online y sumá sellos en tu tarjeta.', imagen: U('1769687209448-025548dfca8b'), sitio: '' },
  colores: { fondo: '#f6ece6', tarjeta: '#fcf6f1', texto: '#2c1a1d', suave: '#7a6266', acento: '#a8505c', oscuro: '#2c1a1d' },
  whatsapp: '11 5555-0418',
  direccion: 'Av. Corrientes 5100, Villa Crespo',
  mapa: '',
  redes: { instagram: '@dalia.nails' },
  horarios: [['Martes a viernes', '10 a 20 h'], ['Sábados', '10 a 17 h'], ['Domingo y lunes', 'Cerrado']],
  turnos: {
    horas: ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'],
    horasPorDia: { sab: ['10:00', '11:30', '13:00', '14:30', '16:00'] },
    diasCerrados: ['dom', 'lun'], fechasCerradas: ['2026-12-25'], diasAMostrar: 365, anticipacionMinutos: 30, simularOcupados: true
  },
  portada: {
    sobre: 'Estudio de uñas · Villa Crespo',
    titulo: 'Uñas lindas, sin apuro.',
    texto: 'Un estudio chico y cálido: semipermanente, esculpidas y pedicura con el tiempo que haga falta. Reservá y no esperes.',
    boton: 'Reservar turno',
    foto: U('1769687209448-025548dfca8b', 1800),
    fotoTexto: 'Mano con uñas decoradas sosteniendo una planta'
  },
  servicios: [
    { nombre: 'Esmaltado semipermanente', categoria: 'Manos', duracion: '1 h', precio: 18000, detalle: 'Preparación, limado y color. Dura hasta 3 semanas.' },
    { nombre: 'Manicura rusa', categoria: 'Manos', duracion: '1 h 15 min', precio: 22000, detalle: 'Cutícula prolija con torno.' },
    { nombre: 'Esculpidas en gel', categoria: 'Manos', duracion: '2 h', precio: 35000, detalle: 'Largo y forma a elección, con esmaltado.' },
    { nombre: 'Pedicura spa', categoria: 'Pies', duracion: '1 h', precio: 20000, detalle: 'Exfoliación, hidratación y masaje.' },
    { nombre: 'Pedicura con semipermanente', categoria: 'Pies', duracion: '1 h 15 min', precio: 24000, detalle: 'Completa, con color que dura semanas.' },
    { nombre: 'Nail art a medida', categoria: 'Diseño', duracion: '1 h 30 min', precio: 28000, detalle: 'Con tu foto de referencia.' }
  ],
  adicionales: [{ nombre: 'Retiro de material', precio: 5000, duracion: '20 min' }],
  cualquieraTexto: ['La primera libre', 'cualquiera de las dos'],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Dalia', especialidad: 'Esculpidas y nail art', servicios: 'todos' },
    { nombre: 'Meli', especialidad: 'Manicura y pedicura', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa', 'Pedicura con semipermanente'] }
  ],
  tarjeta: { sellos: 6, premio: 'El 7.º esmaltado va de regalo', texto: 'Cada turno que reservás desde acá suma un sello. Mostrá la tarjeta en el estudio.' },
  galeria: [
    { foto: U('1632345031435-8727f6897d53', 900), texto: 'La mesa de manicura' },
    { foto: U('1607779097040-26e80aa78e66', 900), texto: 'Malva con brillos' },
    { foto: U('1630843599725-32ead7671867', 900), texto: 'Blanco liso' },
    { foto: U('1604654894611-6973b376cbde', 900), texto: 'Negro y plata' }
  ],
  galeriaTitulo: 'El estudio',
  reserva: { aviso: 'El resto lo pagás en el estudio, en efectivo o transferencia.', mensajeFinal: '¿Me lo confirman? ¡Gracias!' }
};
