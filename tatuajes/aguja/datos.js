/* =====================================================================
   DATOS DEL ESTUDIO DE TATUAJES (tabla zona × estilo) — lo único que se cambia para cada cliente.
   "vehiculos" = zonas del cuerpo (dibujo: muneca, antebrazo, brazo, espalda, pierna, costillas).
   "servicios" = estilos, con precio por zona (porVehiculo). Si una zona no se hace en un estilo, no la pongas.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Aguja Studio', logoTexto: 'AGUJA', logoImagen: '', rubro: 'Estudio de tatuajes', zona: 'Villa Devoto' },
  seo: { titulo: 'Aguja · Estudio de tatuajes en Villa Devoto, turnos online', descripcion: 'Tatuajes en Villa Devoto: fine line, blackwork, realismo y color. Elegí la zona y el estilo, mirá el precio y reservá tu sesión.', imagen: U('1565058379802-bbe93b2f703a'), sitio: '' },

  /* --- Negro tinta, hueso y un dorado viejo --- */
  colores: { fondo: '#0e0d0c', tarjeta: '#1a1816', texto: '#f1ebe1', suave: '#a69c8e', acento: '#d4a24c' },

  whatsapp: '11 5555-0822',
  direccion: 'Av. Francisco Beiró 5000, Villa Devoto',
  mapa: '',
  redes: { instagram: '@aguja.studio' },
  horarios: [['Martes a sábado', '12 a 20 h'], ['Domingo y lunes', 'Cerrado']],

  turnos: {
    horas: ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
    horasPorDia: {},
    diasCerrados: ['dom', 'lun'], fechasCerradas: ['2026-12-25'], diasAMostrar: 60, anticipacionMinutos: 120, simularOcupados: true
  },

  portada: { titulo: 'Sabés el precio antes de sentarte.', texto: 'Elegí la zona y el estilo, mirá cuánto sale y reservá. Sin presupuestos eternos por mensaje.', foto: U('1565058379802-bbe93b2f703a', 1800), fotoTexto: 'Tatuador trabajando sobre un brazo' },

  vehiculos: [['Muñeca', 'muneca'], ['Antebrazo', 'antebrazo'], ['Brazo', 'brazo'], ['Costillas', 'costillas'], ['Espalda', 'espalda'], ['Pierna', 'pierna']],

  servicios: [
    { nombre: 'Fine line', duracion: '1 h 30 min', detalle: 'Líneas finas, botánica y lettering.', porVehiculo: { 'Muñeca': 35000, 'Antebrazo': 55000, 'Brazo': 70000, 'Costillas': 75000, 'Espalda': 90000, 'Pierna': 70000 } },
    { nombre: 'Blackwork', duracion: '2 h 30 min', detalle: 'Negro sólido, geometría y ornamental.', porVehiculo: { 'Muñeca': 45000, 'Antebrazo': 85000, 'Brazo': 110000, 'Costillas': 120000, 'Espalda': 150000, 'Pierna': 110000 }, destacado: true },
    { nombre: 'Realismo', duracion: '4 h', detalle: 'Retratos y naturaleza en negro y grises.', porVehiculo: { 'Antebrazo': 140000, 'Brazo': 170000, 'Costillas': 180000, 'Espalda': 220000, 'Pierna': 170000 } },
    { nombre: 'Color', duracion: '3 h', detalle: 'Tradicional y neotradicional a color.', porVehiculo: { 'Muñeca': 50000, 'Antebrazo': 95000, 'Brazo': 125000, 'Espalda': 170000, 'Pierna': 125000 } }
  ],
  adicionales: [{ nombre: 'Diseño exclusivo (no se repite)', precio: 15000, duracion: '15 min' }, { nombre: 'Kit de cuidado', precio: 8000, duracion: '5 min' }],
  cualquieraTexto: null,
  politica: 'Si no podés venir, avisanos con 48 h de anticipación. Si no, la seña no se devuelve.',
  pagos: { alias: '', titular: '', sena: 30 },
  profesionales: [{ nombre: 'Nico', servicios: 'todos' }, { nombre: 'Cami', servicios: ['Fine line', 'Realismo'] }],
  fotos: [U('1597852075234-fd721ac361d3', 1000), U('1562379825-415aea84ebcf', 1000)],
  precioAviso: 'El precio final lo cerramos al ver tu idea: depende del tamaño y del detalle.',
  opinionesTitulo: 'Lo que dicen',
  opiniones: [
    { texto: 'Vi el precio antes de escribir y fue exactamente eso. Nico es un genio con el blackwork.', nombre: 'Martín S.', detalle: 'Blackwork en antebrazo', estrellas: 5 },
    { texto: 'Reservé desde el celu, mandé la foto de referencia y el día del turno ya tenían el diseño listo.', nombre: 'Agustina L.', detalle: 'Fine line en costillas', estrellas: 5 },
    { texto: 'Súper prolijo, todo descartable y te explican el cuidado paso a paso.', nombre: 'Belén F.', detalle: 'Realismo en brazo', estrellas: 5 }
  ],
  cuidados: ['Dejá el film 2 a 3 horas', 'Lavá con agua tibia y jabón neutro', 'Crema cicatrizante 3 veces al día', 'Nada de sol ni pileta por 2 semanas'],
  preguntas: [
    ['¿El precio de la tabla es el final?', 'Es orientativo. Lo cerramos cuando vemos tu idea y la zona exacta, antes de la sesión.'],
    ['¿Duele mucho?', 'Depende de la zona. Costillas y pies duelen más; antebrazo y muslo, menos.'],
    ['¿Desde qué edad se puede?', 'Desde los 18. Entre 16 y 17, con autorización firmada y un adulto presente.'],
    ['¿Cómo pago?', 'Seña del 30% para fijar la fecha y el resto el día de la sesión.']
  ],
  reserva: { aviso: 'Precio orientativo: lo cerramos al ver tu referencia. La seña se descuenta del total.', mensajeFinal: '¿Me lo confirman? Les mando la referencia. ¡Gracias!' }
};
