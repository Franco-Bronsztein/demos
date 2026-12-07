/* DATOS DEL ESTUDIO DE UÑAS (demo, motor tipo carrito) — cambiar por lo real de cada cliente. */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Opalina Nails', logoTexto: 'Opalina', logoImagen: '', rubro: 'Estudio de uñas', zona: 'Belgrano' },
  seo: {
    titulo: 'Opalina · Estudio de uñas en Belgrano',
    descripcion: 'Armá tu turno de uñas en Belgrano: semipermanente, esculpidas, nail art y pedicura. Elegí lo que querés y reservá online.',
    imagen: U('1607779097040-26e80aa78e66'), sitio: ''
  },
  colores: { fondo: '#f1eef8', tarjeta: '#fcfaff', texto: '#2c2a4a', suave: '#625f84', acento: '#8a6fc0', oscuro: '#2c2a4a' },
  whatsapp: '11 5555-0177',
  direccion: 'Av. Cabildo 2200, Belgrano',
  mapa: '',
  redes: { instagram: '@opalina.nails', tiktok: '' },
  horarios: [['Lunes a viernes', '10 a 20 h'], ['Sábados', '10 a 15 h'], ['Domingos', 'Cerrado']],
  turnos: {
    horas: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'],
    horasPorDia: { sab: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00'] },
    diasCerrados: ['dom'], fechasCerradas: ['2026-12-25', '2027-01-01'],
    diasAMostrar: 365, anticipacionMinutos: 60, simularOcupados: true
  },
  portada: {
    titulo: 'Opalina Nails',
    texto: 'Uñas en Belgrano. Armá tu turno sumando lo que querés: se calcula el tiempo y el precio al instante.',
    lateral: 'Si no sabés qué elegir, mostranos una foto de referencia y te recomendamos forma, largo y color.',
    boton: 'Armar mi turno',
    sello: 'Reservá online · Reservá online · ',
    foto: U('1607779097040-26e80aa78e66', 900),
    fotoTexto: 'Mano con uñas color malva y brillos'
  },
  zonasTitulo: 'Elegí lo que querés',
  zonasTexto: 'Podés sumar varios servicios en el mismo turno: se suman el tiempo y el precio.',
  servicios: [
    { categoria: 'Uñas', nombre: 'Esmaltado semipermanente', duracion: '1 h', precio: 18000 },
    { categoria: 'Uñas', nombre: 'Manicura rusa', duracion: '1 h 15 min', precio: 22000 },
    { categoria: 'Uñas', nombre: 'Esculpidas en gel', duracion: '2 h', precio: 35000 },
    { categoria: 'Uñas', nombre: 'Retiro de material', duracion: '30 min', precio: 8000 },
    { categoria: 'Uñas', nombre: 'Nail art simple', duracion: '30 min', precio: 7000 },
    { categoria: 'Uñas', nombre: 'Nail art con piedras', duracion: '45 min', precio: 12000 },
    { categoria: 'Uñas', nombre: 'Pedicura spa', duracion: '1 h', precio: 20000 },
    { categoria: 'Uñas', nombre: 'Pedicura con semipermanente', duracion: '1 h 15 min', precio: 24000 },
    { categoria: 'Cuidados', nombre: 'Spa de manos con parafina', duracion: '40 min', precio: 14000, detalle: 'Hidratación profunda y masaje. Ideal para manos secas.', foto: U('1610992015762-45dca7fa3a85', 700) },
    { categoria: 'Cuidados', nombre: 'Reparación de uña rota', duracion: '30 min', precio: 6000, detalle: 'Arreglamos una uña partida sin rehacer todo el set.', foto: U('1762373349045-c2decd4ec3f3', 700) },
    { categoria: 'Cuidados', nombre: 'Tratamiento fortalecedor', duracion: '45 min', precio: 13000, detalle: 'Para uñas débiles o que se quiebran.', foto: U('1604654894610-df63bc536371', 700) }
  ],
  otrosTitulo: 'También hacemos',
  cuidados: {
    titulo: 'Antes de tu turno',
    lista: [
      'Vení sin esmalte común si querés semipermanente o esculpidas.',
      'Si tenés material viejo de otro lugar, avisanos: sumamos el retiro.',
      'Traé fotos de referencia del diseño que te gusta.',
      'Si llegás más de 15 minutos tarde, puede que tengamos que reprogramar.'
    ]
  },
  equipoTitulo: 'Equipo',
  cualquieraTexto: ['Cualquiera', 'la primera libre'],
  adicionales: [
    { nombre: 'Diseño por uña', precio: 1500, duracion: '5 min', servicios: ['Esmaltado semipermanente', 'Esculpidas en gel', 'Manicura rusa', 'Pedicura con semipermanente'] },
    { nombre: 'Hidratación con parafina', precio: 5000, duracion: '15 min', servicios: ['Esmaltado semipermanente', 'Manicura rusa', 'Pedicura spa', 'Pedicura con semipermanente'] }
  ],
  politica: 'Si no podés venir, avisanos con 24 h de anticipación así le damos el turno a otra persona.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [
    { nombre: 'Cami', especialidad: 'Manicura y esculpidas', servicios: 'todos' },
    { nombre: 'Lu', especialidad: 'Nail art y cuidados', servicios: ['Nail art simple', 'Nail art con piedras', 'Spa de manos con parafina', 'Reparación de uña rota', 'Tratamiento fortalecedor', 'Esmaltado semipermanente'], dias: ['lun', 'mie', 'vie', 'sab'] }
  ],
  reserva: {
    aviso: 'El resto lo pagás en el estudio.',
    mensajeFinal: '¿Me lo confirman? ¡Gracias!'
  },
  visitanos: { titulo: 'Dónde estamos' }
};
