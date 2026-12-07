/* DATOS DEL NEGOCIO — versión UÑAS (demo). Cambiar por lo real de cada cliente. */
window.DATOS = {
  negocio: { nombre: 'Pétalo Nails', logoTexto: 'PÉTALO', logoImagen: '', logoConTexto: false, rubro: 'Estudio de uñas', zona: 'Villa Crespo' },
  seo: {
    titulo: 'Pétalo · Estudio de uñas en Villa Crespo',
    descripcion: 'Semipermanente, manicura rusa, esculpidas y pedicura en Villa Crespo. Reservá tu turno online en un minuto.',
    imagen: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?auto=format&fit=crop&w=1200&q=70', sitio: ''
  },
  colores: { fondo: '#f6efe9', tarjeta: '#fcf8f4', texto: '#3a2420', suave: '#7d6a64', acento: '#c58a84', oscuro: '#4a2e2b', estrellas: '#b89a6a' },
  whatsapp: '11 5555-0188',
  direccion: 'Av. Corrientes 5400, Villa Crespo',
  mapa: '',
  redes: { instagram: '@petalo.nails', facebook: '', tiktok: '' },
  botonWhatsappFlotante: true,
  horarios: [['Lunes a viernes', '10 a 20 h'], ['Sábados', '10 a 17 h'], ['Domingos', 'Cerrado']],
  turnos: {
    horas: ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '18:30'],
    horasPorDia: { sab: ['10:00', '11:30', '13:00', '14:30', '16:00'] },
    diasCerrados: ['dom'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 365, anticipacionMinutos: 60, simularOcupados: true
  },
  portada: {
    etiqueta: 'Estudio de uñas · Villa Crespo',
    titulo: 'Uñas lindas,', destacado: 'sin vueltas.',
    texto: 'Semipermanente, manicura rusa, esculpidas y nail art con turnos online. Elegí servicio, profesional y horario en menos de un minuto.',
    foto: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?auto=format&fit=crop&w=1000&q=72',
    fotoTexto: 'Manos con manicura rosa',
    boton: 'Reservar mi turno', botonSecundario: 'Ver servicios',
    confianza: { numero: '4,9 ★', texto: 'más de 900 clientas contentas' },
    promo: { numero: '-10%', texto: 'en tu primer turno' }
  },
  reserva: {
    menu: 'Reservar', etiqueta: 'Turnos online', titulo: 'Reservá en', destacado: 'cuatro pasos.',
    texto: 'Sin llamadas ni esperas. Elegís todo acá y nos llega tu turno por WhatsApp para confirmarlo.',
    aviso: '💅 El resto lo pagás en el local.',
    mensajeFinal: '¿Me lo confirman? ¡Gracias!'
  },
  servicios: [
    { nombre: 'Esmaltado semipermanente', duracion: '60 min', precio: 18000, foto: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?auto=format&fit=crop&w=200&q=70' },
    { nombre: 'Manicura rusa',            duracion: '75 min', precio: 22000, foto: 'https://images.unsplash.com/photo-1762373349045-c2decd4ec3f3?auto=format&fit=crop&w=200&q=70' },
    { nombre: 'Esculpidas en gel',        duracion: '2 h',    precio: 35000, foto: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=200&q=70' },
    { nombre: 'Pedicura spa',             duracion: '60 min', precio: 20000, foto: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=200&q=70' },
    { nombre: 'Nail art personalizado',   duracion: '90 min', precio: 28000, foto: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=200&q=70' }
  ],
  cualquieraTexto: ['Cualquiera', 'la primera libre'],
  adicionales: [
    { nombre: 'Retiro de material anterior', precio: 5000, duracion: '20 min', servicios: 'todos' },
    { nombre: 'Diseño por uña', precio: 1500, duracion: '5 min', servicios: ['Esmaltado semipermanente', 'Esculpidas en gel', 'Manicura rusa'] },
    { nombre: 'Hidratación con parafina', precio: 5000, duracion: '15 min', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa'] }
  ],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Cami', especialidad: 'Semipermanente y manicura rusa', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa'] },
    { nombre: 'Lu',   especialidad: 'Esculpidas y nail art', servicios: ['Esculpidas en gel', 'Nail art personalizado'], dias: ['mar', 'mie', 'jue', 'vie', 'sab'] },
    { nombre: 'Sol',  especialidad: 'Pedicura', servicios: ['Pedicura spa', 'Esmaltado semipermanente'] }
  ],
  seccionServicios: {
    menu: 'Servicios', etiqueta: 'Servicios', titulo: 'Un diseño para', destacado: 'cada mano.',
    texto: 'Productos de calidad, materiales esterilizados y profesionales con años de experiencia.',
    tarjetas: [
      { titulo: 'Manos',    texto: 'Semipermanente, manicura rusa y esculpidas', foto: 'https://images.unsplash.com/photo-1762373349045-c2decd4ec3f3?auto=format&fit=crop&w=900&q=70' },
      { titulo: 'Nail art', texto: 'Diseños a mano, piedras y efectos',          foto: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=700&q=70' },
      { titulo: 'Pedicura', texto: 'Spa de pies con exfoliación y esmaltado',    foto: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=70' }
    ]
  },
  opiniones: {
    menu: 'Opiniones', etiqueta: 'Opiniones', titulo: 'Lo que dicen', destacado: 'nuestras clientas.',
    lista: [
      { texto: 'Reservé desde el celular en un minuto y me confirmaron enseguida. El semipermanente me duró tres semanas perfecto.', nombre: 'Agustina L.', detalle: 'Esmaltado semipermanente', estrellas: 5 },
      { texto: 'El lugar es hermoso y súper prolijo. Lu hizo exactamente el diseño que le mostré.', nombre: 'Romina S.', detalle: 'Nail art personalizado', estrellas: 5 },
      { texto: 'Me encanta elegir profesional y ver los horarios libres sin tener que escribir ni llamar.', nombre: 'Belén F.', detalle: 'Manicura rusa', estrellas: 5 }
    ]
  },
  visitanos: {
    menu: 'Visitanos', etiqueta: 'Visitanos', titulo: 'Av. Corrientes 5400,', destacado: 'Villa Crespo.',
    foto: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=70', fotoTexto: 'Clienta en el estudio de uñas'
  }
};
