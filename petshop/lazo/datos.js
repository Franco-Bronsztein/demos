/* =====================================================================
   DATOS DEL PET SHOP — lo único que se cambia para cada cliente.
   Guardá y recargá la página para ver los cambios. Después: node aplicar-datos.mjs
   Fotos: links de Unsplash (o 'assets/foto.jpg'). Si una foto no carga, queda un fondo liso.
   Los productos sin foto se ven con un dibujo. Todo es de EJEMPLO.
   El panel (admin/) usa estos mismos datos: desde ahí se cambian precios, productos, fotos y textos.
   ===================================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

window.DATOS = {
  negocio: { nombre: 'Lazo Pet Store', logoTexto: 'lazo', logoImagen: '', rubro: 'Pet shop', zona: 'Palermo' },
  seo: { titulo: 'Lazo · Pet shop en Palermo: bozales, collares y arneses a medida', descripcion: 'Medí a tu perro y encontrá el talle justo de bozal, collar o arnés. Pet shop en Palermo con baño y peluquería canina.', imagen: U('1534361960057-19889db9621e'), sitio: '' },

  /* --- Hueso, negro y azul cobalto --- */
  colores: { fondo: '#f5f2ea', tarjeta: '#ffffff', texto: '#141414', suave: '#66625a', acento: '#2546d8' },

  whatsapp: '11 5555-0722',
  direccion: 'Gorriti 4800, Palermo',
  mapa: '',
  redes: { instagram: '@lazo.petstore' },
  horarios: [['Lunes a sábado', '10 a 20 h'], ['Domingos', '11 a 15 h']],

  turnos: {
    horas: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
    horasPorDia: { dom: ['11:00', '12:00', '13:00'] },
    diasCerrados: [], fechasCerradas: ['2026-12-25'], diasAMostrar: 60, anticipacionMinutos: 60, simularOcupados: true
  },

  portada: { titulo: 'El talle justo, sin probar diez bozales.', texto: 'Medí a tu perro con un centímetro, te decimos qué talle va y te mostramos lo que hay. Lo consultás por WhatsApp y lo retirás o te lo llevamos.', foto: U('1534361960057-19889db9621e', 1400), fotoTexto: 'Perro paseando con su correa' },

  /* --- Medí a tu perro: qué se mide para cada accesorio y qué talle corresponde (en cm).
     "dibujo" une el accesorio con los productos que tienen ese mismo dibujo. --- */
  accesorios: [
    { nombre: 'Bozal', dibujo: 'bozal', medida: 'Largo del hocico', como: 'Desde la punta de la nariz hasta 1 cm abajo de los ojos.', min: 3, max: 14, valor: 8, talles: [['XS', 3, 5], ['S', 5, 7], ['M', 7, 9], ['L', 9, 11], ['XL', 11, 14]] },
    { nombre: 'Collar', dibujo: 'collar', medida: 'Contorno del cuello', como: 'Alrededor del cuello, donde va el collar, dejando pasar dos dedos.', min: 18, max: 60, valor: 34, talles: [['XS', 18, 25], ['S', 25, 32], ['M', 32, 40], ['L', 40, 50], ['XL', 50, 60]] },
    { nombre: 'Arnés', dibujo: 'arnes', medida: 'Contorno del pecho', como: 'La parte más ancha del pecho, justo detrás de las patas de adelante.', min: 30, max: 95, valor: 55, talles: [['S', 30, 45], ['M', 45, 60], ['L', 60, 78], ['XL', 78, 95]] }
  ],

  /* --- Baño y peluquería. "porTamano" = precio según el tamaño del perro (vacío = mismo precio). Precios de EJEMPLO --- */
  servicios: [
    { nombre: 'Baño', categoria: 'Peluquería', duracion: '1 h', precio: 15000, porTamano: { Chico: 15000, Mediano: 19000, Grande: 25000 }, detalle: 'Baño, secado, corte de uñas y perfume.', foto: '' },
    { nombre: 'Baño y corte', categoria: 'Peluquería', duracion: '1 h 30 min', precio: 21000, porTamano: { Chico: 21000, Mediano: 27000, Grande: 34000 }, detalle: 'Baño completo y corte de raza o a gusto.', foto: '' },
    { nombre: 'Deslanado', categoria: 'Peluquería', duracion: '1 h 30 min', precio: 24000, porTamano: { Chico: 24000, Mediano: 30000, Grande: 38000 }, detalle: 'Saca el pelo muerto: ideal en el cambio de estación.', foto: '' },
    { nombre: 'Corte de uñas', categoria: 'Peluquería', duracion: '20 min', precio: 5000, porTamano: {}, detalle: 'Sin turno largo: entra y sale.', foto: '' }
  ],
  adicionales: [{ nombre: 'Perfume y moño', precio: 2000, duracion: '5 min', servicios: ['Baño', 'Baño y corte'] }, { nombre: 'Limpieza de oídos', precio: 3000, duracion: '10 min', servicios: 'todos' }],
  tamanos: [['Chico', 'hasta 10 kg'], ['Mediano', '10 a 25 kg'], ['Grande', 'más de 25 kg']],
  politica: 'Si no podés venir, avisanos con 3 horas de anticipación.',
  pagos: { alias: '', titular: '', sena: 0 },
  cualquieraTexto: null,
  profesionales: [{ nombre: 'Juli', especialidad: 'Peluquería canina', servicios: 'todos' }],
  tiendaTitulo: 'Todo lo que hay',
  tiendaTexto: 'Sumá a tu lista y consultá todo junto. Te confirmamos stock por WhatsApp.',

  /* --- Tienda. "para": Perro, Gato o Todos. "talles": los que hay (vacío = talle único). "porTalle": precio por talle (vacío = mismo precio).
     "dibujo" se usa si no hay foto (bozal, hueso, correa, collar, arnes, cama, comedero, pelota, alimento, premio, cepillo, abrigo, soga, shampoo, rascador, piedras).
     "agotado: true" lo muestra sin stock. Precios de EJEMPLO. --- */
  categorias: ['Paseo', 'Premios y huesitos', 'Comida', 'Descanso', 'Juguetes', 'Higiene', 'Ropa', 'Gatos'],
  talles: [['XS', 'cuello 20 a 25 cm'], ['S', 'cuello 25 a 32 cm'], ['M', 'cuello 32 a 40 cm'], ['L', 'cuello 40 a 50 cm'], ['XL', 'cuello 50 a 60 cm']],
  productos: [
    { nombre: 'Bozal canasta', categoria: 'Paseo', para: 'Perro', precio: 9800, porTalle: { S: 9800, M: 11200, L: 12900, XL: 14500 }, talles: ['S', 'M', 'L', 'XL'], dibujo: 'bozal', foto: U('1518517560115-018e8de868b5', 800), detalle: 'Deja jadear y tomar agua. Tiras regulables.', agotado: false },
    { nombre: 'Bozal de nylon', categoria: 'Paseo', para: 'Perro', precio: 6500, porTalle: {}, talles: ['XS', 'S', 'M', 'L'], dibujo: 'bozal', foto: U('1714759195069-76e833a55b48', 800), detalle: 'Liviano, para el veterinario o el colectivo.', agotado: false },
    { nombre: 'Correa extensible 5 m', categoria: 'Paseo', para: 'Perro', precio: 18900, porTalle: {}, talles: [], dibujo: 'correa', foto: U('1760615303236-e5923d66a450', 800), detalle: 'Freno con un dedo. Hasta 25 kg.', agotado: false },
    { nombre: 'Correa de cuero trenzado', categoria: 'Paseo', para: 'Perro', precio: 15500, porTalle: {}, talles: [], dibujo: 'correa', foto: U('1708062270853-ee7c66b69f07', 800), detalle: '1,2 m, mosquetón de bronce.', agotado: false },
    { nombre: 'Collar acolchado', categoria: 'Paseo', para: 'Todos', precio: 7900, porTalle: { L: 8900, XL: 9900 }, talles: ['XS', 'S', 'M', 'L', 'XL'], dibujo: 'collar', foto: U('1682969651476-6fb48aba8b03', 800), detalle: 'Con chapita para grabar el nombre.', agotado: false },
    { nombre: 'Arnés antitirones', categoria: 'Paseo', para: 'Perro', precio: 21500, porTalle: { L: 23900, XL: 25900 }, talles: ['S', 'M', 'L', 'XL'], dibujo: 'arnes', foto: U('1581597359121-0f69057e2fb1', 800), detalle: 'Enganche adelante: deja de tirar en el paseo.', agotado: false },
    { nombre: 'Huesitos de cuero x10', categoria: 'Premios y huesitos', para: 'Perro', precio: 5900, porTalle: {}, talles: [], dibujo: 'hueso', foto: U('1568640347023-a616a30bc3bd', 800), detalle: 'Cuero prensado, para morder un buen rato.', agotado: false },
    { nombre: 'Hueso de nylon sabor pollo', categoria: 'Premios y huesitos', para: 'Perro', precio: 8400, porTalle: {}, talles: ['S', 'M', 'L'], dibujo: 'hueso', foto: U('1535294435445-d7249524ef2e', 800), detalle: 'Para los que rompen todo.', agotado: false },
    { nombre: 'Premios de hígado 200 g', categoria: 'Premios y huesitos', para: 'Todos', precio: 4800, porTalle: {}, talles: [], dibujo: 'premio', foto: U('1747577672101-f4cd34bcedd4', 800), detalle: 'Deshidratados, sin conservantes.', agotado: false },
    { nombre: 'Alimento adulto 15 kg', categoria: 'Comida', para: 'Perro', precio: 54000, porTalle: {}, talles: [], dibujo: 'alimento', foto: U('1647616350787-6428e907a7fa', 800), detalle: 'Razas medianas y grandes. Te lo llevamos.', agotado: false },
    { nombre: 'Comedero doble de acero', categoria: 'Comida', para: 'Todos', precio: 12900, porTalle: {}, talles: [], dibujo: 'comedero', foto: U('1679224106783-c21b1841412a', 800), detalle: 'Base de goma, no se desliza.', agotado: false },
    { nombre: 'Cama redonda antidesgarro', categoria: 'Descanso', para: 'Todos', precio: 32000, porTalle: { S: 26000, M: 32000, L: 41000 }, talles: ['S', 'M', 'L'], dibujo: 'cama', foto: U('1581888227599-779811939961', 800), detalle: 'Funda lavable, borde alto para apoyar la cabeza.', agotado: false },
    { nombre: 'Pelota que rebota', categoria: 'Juguetes', para: 'Perro', precio: 4500, porTalle: {}, talles: [], dibujo: 'pelota', foto: U('1599867685938-9d7701a2d1ab', 800), detalle: 'Goma maciza, flota en el agua.', agotado: false },
    { nombre: 'Soga para tirar', categoria: 'Juguetes', para: 'Perro', precio: 5200, porTalle: {}, talles: [], dibujo: 'soga', foto: U('1791209135232-0be355f15c69', 800), detalle: 'Algodón trenzado, limpia los dientes.', agotado: false },
    { nombre: 'Cepillo deslanador', categoria: 'Higiene', para: 'Todos', precio: 11500, porTalle: {}, talles: [], dibujo: 'cepillo', foto: U('1788371106062-79f46942b5f6', 800), detalle: 'Saca el pelo muerto sin lastimar.', agotado: false },
    { nombre: 'Shampoo de avena 500 ml', categoria: 'Higiene', para: 'Todos', precio: 7800, porTalle: {}, talles: [], dibujo: 'shampoo', foto: U('1647002380358-fc70ed2f04e0', 800), detalle: 'Para piel sensible.', agotado: false },
    { nombre: 'Abrigo impermeable', categoria: 'Ropa', para: 'Perro', precio: 19500, porTalle: {}, talles: ['XS', 'S', 'M', 'L'], dibujo: 'abrigo', foto: U('1740235526197-a822a99e2be4', 800), detalle: 'Forrado en polar, abrojo en el pecho.', agotado: true },
    { nombre: 'Piedras sanitarias 4 kg', categoria: 'Gatos', para: 'Gato', precio: 6900, porTalle: {}, talles: [], dibujo: 'piedras', foto: U('1727510153658-643787acb16a', 800), detalle: 'Aglomerantes, sin olor.', agotado: false },
    { nombre: 'Rascador con plataforma', categoria: 'Gatos', para: 'Gato', precio: 38000, porTalle: {}, talles: [], dibujo: 'rascador', foto: U('1636543459630-8975a3548121', 800), detalle: 'Sisal natural, 70 cm de alto.', agotado: false }
  ],
  envios: { envio: true, textoEnvio: 'Envío en el barrio', nota: 'No se paga acá: te confirmamos stock, precio y envío por WhatsApp.' },
  preguntas: [
    ['¿Hacen envíos?', 'Sí, en el barrio y alrededores. Pedí por WhatsApp y te decimos el costo según la zona.'],
    ['¿Cómo sé qué talle de bozal o arnés va?', 'Medí el contorno del cuello y el largo del hocico con un centímetro. Si dudás, vení con tu perro y lo probamos acá.'],
    ['¿Puedo cambiar un producto?', 'Sí, dentro de los 10 días y sin uso, con el ticket.'],
    ['¿Cómo se paga?', 'En el local con efectivo, transferencia o tarjeta. Por WhatsApp, con transferencia.']
  ],
  reserva: { aviso: 'Traé la correa puesta. Te avisamos por WhatsApp cuando está listo.', mensajeFinal: '¿Me lo confirman? ¡Gracias!' }
};
