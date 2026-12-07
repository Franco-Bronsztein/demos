/* DATOS DEL ESTUDIO DE UÑAS — versión editorial (demo). Cambiar por lo real de cada cliente. */
window.DATOS = {
  negocio: { nombre: 'Noir Nails', logoTexto: 'Noir', logoImagen: '', rubro: 'Estudio de uñas', zona: 'Almagro' },
  seo: {
    titulo: 'Noir · Estudio de uñas en Almagro',
    descripcion: 'Semipermanente, esculpidas, nail art y pedicura en Almagro. Elegí profesional, día y horario y reservá tu turno online en un minuto.',
    imagen: 'https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&w=1200&q=72', sitio: ''
  },
  colores: { fondo: '#f4efe9', tarjeta: '#ebe4db', texto: '#17141a', suave: '#6e6670', acento: '#b5838d', oscuro: '#141116' },
  whatsapp: '11 5555-0145',
  direccion: 'Av. Díaz Vélez 4100, Almagro',
  mapa: '',
  redes: { instagram: '@noir.nails', tiktok: '' },
  horarios: [['Lunes a viernes', '10 a 20 h'], ['Sábados', '10 a 18 h'], ['Domingos', 'Cerrado']],
  turnos: {
    horas: ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'],
    horasPorDia: { sab: ['10:00', '11:30', '13:00', '14:30', '16:00'] },
    diasCerrados: ['dom'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 365, anticipacionMinutos: 30, simularOcupados: true
  },
  portada: {
    titulo: 'Uñas con carácter',
    texto: 'Estudio de uñas en Almagro. Elegí profesional y horario en un minuto.',
    boton: 'Reservar turno',
    foto: 'https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&w=1800&q=72',
    fotoTexto: 'Mano con uñas negras y anillo de plata'
  },
  cinta: ['Semipermanente', 'Esculpidas', 'Nail art', 'Manicura rusa', 'Pedicura', 'Gel'],
  manifiesto: {
    titulo: 'Las uñas se hacen con tiempo.',
    texto: 'Una clienta por vez, sin apuro y sin turnos encimados. Materiales esterilizados en cada turno, diseños a medida y un té mientras esperás.',
    foto: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=72',
    fotoTexto: 'Clienta en la mesa de manicura'
  },
  serviciosTitulo: 'Servicios',
  servicios: [
    { nombre: 'Esmaltado semipermanente', duracion: '60 min', precio: 18000, detalle: 'Preparación, limado y color. Dura hasta 3 semanas', foto: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?auto=format&fit=crop&w=900&q=72' },
    { nombre: 'Manicura rusa', duracion: '75 min', precio: 22000, detalle: 'Cutícula prolija con torno, queda impecable', foto: 'https://images.unsplash.com/photo-1630843599725-32ead7671867?auto=format&fit=crop&w=900&q=72' },
    { nombre: 'Esculpidas en gel', duracion: '2 h', precio: 35000, detalle: 'Largo y forma a elección, con esmaltado', foto: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=900&q=72' },
    { nombre: 'Nail art a medida', duracion: '90 min', precio: 28000, detalle: 'Traé tu referencia y la armamos igual', foto: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=72' },
    { nombre: 'Pedicura spa', duracion: '60 min', precio: 20000, detalle: 'Exfoliación, hidratación y esmaltado', foto: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=72' },
    { nombre: 'Reparación de uña', duracion: '30 min', precio: 6000, detalle: 'Arreglamos una uña rota sin rehacer el set' }
  ],
  adicionales: [
    { nombre: 'Retiro de material', precio: 5000, duracion: '20 min' },
    { nombre: 'Diseño por uña', precio: 1500, duracion: '5 min' }
  ],
  galeriaTitulo: 'Trabajos de la semana',
  galeria: [
    { foto: 'https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&w=800&q=72', texto: 'Negro con detalles plateados' },
    { foto: 'https://images.unsplash.com/photo-1630843599725-32ead7671867?auto=format&fit=crop&w=800&q=72', texto: 'Blanco liso, bien prolijo' },
    { foto: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=800&q=72', texto: 'Malva con brillos' },
    { foto: 'https://images.unsplash.com/photo-1762373349045-c2decd4ec3f3?auto=format&fit=crop&w=800&q=72', texto: 'Francés clásico' },
    { foto: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=72', texto: 'Efecto carey' },
    { foto: 'https://images.unsplash.com/photo-1769687209448-025548dfca8b?auto=format&fit=crop&w=800&q=72', texto: 'Diseño con relieve' }
  ],
  cualquieraTexto: ['Cualquiera', 'la primera libre'],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Cami', especialidad: 'Semipermanente y manicura rusa', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa', 'Reparación de uña'] },
    { nombre: 'Lu', especialidad: 'Esculpidas y nail art', servicios: ['Esculpidas en gel', 'Nail art a medida', 'Esmaltado semipermanente', 'Reparación de uña'] },
    { nombre: 'Sol', especialidad: 'Pedicura y clásicos', servicios: 'todos', dias: ['mar', 'mie', 'jue', 'vie', 'sab'] }
  ],
  reserva: { aviso: 'El resto lo pagás en el local.', mensajeFinal: '¿Me lo confirman? ¡Gracias!' },
  visitanos: { titulo: 'Visitanos', foto: 'https://images.unsplash.com/photo-1769687209448-025548dfca8b?auto=format&fit=crop&w=1200&q=72', fotoTexto: 'Mano con uñas decoradas sosteniendo una planta' }
};
