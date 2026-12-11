/* Tienda de Medida Web (pet shop y comercios con productos). No hace falta tocar este archivo.
   - Lee datos.js: productos (nombre, categoria, precio, porTalle, talles, dibujo, foto, detalle, agotado), categorias, envios, preguntas.
   - Dibujos de productos (si no hay foto): bozal, hueso, correa, collar, arnes, cama, comedero, pelota, alimento, premio, cepillo, abrigo, soga, shampoo, rascador, piedras;
     ferretería: martillo, destornillador, taladro, llave, pinza, metro, nivel, tornillo, tarugo, pintura, rodillo, pincel, foco, enchufe, cinta, canilla,
     arandela, silicona, candado, cerradura, bisagra, sierra, guantes, escalera, hidrolavadora, amoladora, rotomartillo, llavecopia, lija, manguera, mecha.
   - datos.palabraTalle: cómo se llama el talle en el rubro (ej. 'medida'). agregar(i, talle, cant, extra): 'extra' es un detalle libre (ej. el color).
   - "Tu lista": no es un carrito ni se paga. Se arma la lista y se consulta por WhatsApp; la consulta queda en el panel
     (Hoy → Consultas nuevas). Para conectar una base de datos, se cambia solo la función enviar().
   - Lo usa cada página con su propio diseño: Tienda.cajon() monta el botón flotante y la ventana de la lista. */
window.Tienda = (() => {
  const D = window.DATOS || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => typeof n === 'number' ? '$' + n.toLocaleString('es-AR') : String(n == null ? '' : n);
  const nombre = (D.negocio || {}).nombre || 'el local', PT = D.palabraTalle || 'talle', PTM = PT.charAt(0).toUpperCase() + PT.slice(1);
  const slug = String(nombre).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnos';
  const KEY = 'agenda-' + slug, KL = 'lista-' + slug;
  /* lo que el negocio cambió desde el panel (Textos, fotos y secciones) se aplica arriba de datos.js */
  try { const db = JSON.parse(localStorage.getItem(KEY)), c = db && db.ajustes && db.ajustes.contenido; if (c) ['productos', 'categorias', 'envios', 'tiendaTitulo', 'tiendaTexto', 'preguntas', 'despues', 'accesorios'].forEach(k => { if (c[k] != null) D[k] = JSON.parse(JSON.stringify(c[k])) }) } catch (e) { }
  const P = (D.productos || []).map((p, i) => ({ ...p, i }));
  const tel = String(D.whatsapp || '').replace(/\D/g, '').replace(/^0/, '').replace(/^(\d{2,4})15/, '$1');
  const num = tel ? (tel.startsWith('54') ? tel : '549' + tel) : '';
  const wa = msg => num ? `https://wa.me/${num}?text=${encodeURIComponent(msg)}` : '#';

  /* ---------- dibujos (línea, con un detalle en el color de acento) ---------- */
  const G = {
    bozal: '<path d="M14 26c0-8 8-13 18-13s18 5 18 13v10c0 10-8 17-18 17S14 46 14 36z"/><path d="M14 30h36M14 40h36M24 14v38M40 14v38"/><path class="ac" d="M8 22c6-6 14-9 24-9s18 3 24 9"/>',
    hueso: '<path d="M18 26a7 7 0 1 1 8-8l12 12a7 7 0 1 1 8 8 7 7 0 1 1-8 8L26 34a7 7 0 1 1-8-8z" transform="rotate(0)"/><path class="ac" d="M24 24l16 16"/>',
    correa: '<circle cx="18" cy="18" r="7"/><path d="M23 23c10 10 6 22 18 28"/><path class="ac" d="M41 51l7-4 5 6-7 4z"/><path d="M12 12l-3-3"/>',
    collar: '<ellipse cx="32" cy="30" rx="20" ry="10"/><ellipse cx="32" cy="30" rx="15" ry="6"/><circle class="ac" cx="32" cy="46" r="6"/><path d="M32 40v-4"/>',
    arnes: '<path d="M16 20c6 4 26 4 32 0M14 34c8 6 28 6 36 0"/><path d="M20 20l-4 28M44 20l4 28"/><path class="ac" d="M24 24h16v8H24z"/><circle cx="32" cy="16" r="3"/>',
    cama: '<path d="M6 40c0-10 12-16 26-16s26 6 26 16v4c0 4-12 8-26 8S6 48 6 44z"/><path class="ac" d="M14 40c0-5 8-8 18-8s18 3 18 8"/>',
    comedero: '<path d="M8 36h48l-6 14H14z"/><ellipse class="ac" cx="32" cy="36" rx="18" ry="4"/><path d="M22 22c2-6 6-6 8 0M36 22c2-6 6-6 8 0"/>',
    pelota: '<circle cx="32" cy="34" r="17"/><path class="ac" d="M17 28c10 4 20 4 30 0M17 40c10-4 20-4 30 0"/><path d="M46 14l4-4"/>',
    alimento: '<path d="M18 14h28l4 8v30H14V22z"/><path d="M14 22h36"/><path class="ac" d="M26 36a6 6 0 0 0 12 0c0-4-6-8-6-8s-6 4-6 8z"/><path d="M24 14v-4h16v4"/>',
    premio: '<path d="M16 18h32v32a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z"/><path d="M16 26h32"/><path class="ac" d="M26 38a3 3 0 1 1 3-3l6 6a3 3 0 1 1 3 3 3 3 0 1 1-3 3l-6-6a3 3 0 1 1-3-3z"/><path d="M20 18l2-6h20l2 6"/>',
    cepillo: '<rect x="12" y="14" width="40" height="16" rx="6"/><path class="ac" d="M16 30v8M22 30v8M28 30v8M34 30v8M40 30v8M46 30v8"/><path d="M32 30v20"/>',
    abrigo: '<path d="M14 18l10-6h16l10 6-4 28c-10 4-18 4-28 0z"/><path d="M24 12c2 6 14 6 16 0"/><path class="ac" d="M20 30h24"/>',
    soga: '<path d="M10 32c8-8 16 8 24 0s16 8 20 0"/><circle class="ac" cx="9" cy="32" r="5"/><circle class="ac" cx="55" cy="32" r="5"/>',
    shampoo: '<path d="M22 22h20v30a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z"/><path d="M28 22v-6h8v6M30 16v-4h10"/><circle class="ac" cx="32" cy="38" r="5"/>',
    rascador: '<path d="M10 54h44"/><rect x="26" y="14" width="12" height="40"/><path class="ac" d="M26 22h12M26 30h12M26 38h12M26 46h12"/><rect x="18" y="8" width="28" height="6" rx="2"/>',
    piedras: '<path d="M16 16h32l-2 38H18z"/><circle class="ac" cx="26" cy="38" r="3"/><circle class="ac" cx="36" cy="44" r="3"/><circle class="ac" cx="34" cy="32" r="3"/><path d="M16 22h32"/>',
    /* ferretería */
    martillo: '<path d="M12 14h26l8 5v5H38l-3-3H12z"/><path d="M28 21v31a3 3 0 0 0 6 0V21"/><path class="ac" d="M28 40h6M28 46h6"/>',
    destornillador: '<path class="ac" d="M37 7l20 20-9 9-20-20z"/><path d="M32 32L13 51"/><path d="M13 51l-5 5"/><path d="M42 12l10 10"/>',
    taladro: '<path d="M10 20h30a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H26"/><path d="M26 34l-4 16h10l2-16"/><path class="ac" d="M46 27h12"/><path d="M18 52h18v4H18zM16 20v14"/>',
    llave: '<path d="M22 8a10 10 0 0 0-8 15 10 10 0 0 0 12 4l20 24a4 4 0 0 0 6-5L28 22a10 10 0 0 0-3-13l-3 7-5-1z"/><path class="ac" d="M44 46l3 3"/>',
    pinza: '<path d="M24 8c4 0 6 6 7 14l1 5 1-5c1-8 3-14 7-14"/><path d="M30 28L21 56M34 28l9 28"/><circle class="ac" cx="32" cy="28" r="3"/>',
    metro: '<rect x="8" y="16" width="34" height="34" rx="8"/><circle cx="25" cy="33" r="7"/><path class="ac" d="M42 40h16v6H42M48 40v3M53 40v3"/>',
    nivel: '<rect x="6" y="25" width="52" height="15" rx="3"/><rect class="ac" x="25" y="28" width="14" height="9" rx="4.5"/><path d="M12 25v15M52 25v15"/><circle cx="32" cy="32.5" r="1.5"/>',
    tornillo: '<path d="M21 10h22l-4 8H25z"/><path d="M27 18v30l5 8 5-8V18"/><path class="ac" d="M27 24l10 4M27 32l10 4M27 40l10 4"/>',
    tarugo: '<path d="M25 10h14v38l-7 8-7-8z"/><path class="ac" d="M25 20l-4 3M39 20l4 3M25 30l-4 3M39 30l4 3M25 40l-4 3M39 40l4 3"/><path d="M32 14v32"/>',
    pintura: '<path d="M16 20h32v30a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z"/><ellipse cx="32" cy="20" rx="16" ry="4"/><path d="M16 22c0-16 32-16 32 0"/><path class="ac" d="M16 32h32v10H16z"/>',
    rodillo: '<rect class="ac" x="8" y="10" width="38" height="14" rx="7"/><path d="M46 17h6v12H32v8"/><path d="M29 37h6v19h-6z"/>',
    pincel: '<path class="ac" d="M24 8h16v15H24z"/><path d="M22 23h20v8H22z"/><path d="M28 31h8l-1 23h-6z"/>',
    foco: '<path d="M32 8a16 16 0 0 0-9 29c2 2 3 4 3 7h12c0-3 1-5 3-7A16 16 0 0 0 32 8z"/><path d="M26 49h12M28 54h8"/><path class="ac" d="M27 31l5-7 5 7"/>',
    enchufe: '<rect x="6" y="20" width="42" height="20" rx="4"/><circle class="ac" cx="16" cy="30" r="3"/><circle class="ac" cx="27" cy="30" r="3"/><circle class="ac" cx="38" cy="30" r="3"/><path d="M48 30c8 0 5 16 12 16"/>',
    cinta: '<circle cx="30" cy="32" r="18"/><circle class="ac" cx="30" cy="32" r="8"/><path d="M48 32h9v9"/>',
    canilla: '<path d="M14 54h28"/><path d="M22 54V34a4 4 0 0 1 4-4h22a6 6 0 0 1 6 6v4"/><path class="ac" d="M28 30V16h14"/><path d="M54 45v3"/>',
    arandela: '<circle cx="24" cy="26" r="11"/><circle cx="24" cy="26" r="4"/><circle class="ac" cx="44" cy="42" r="9"/><circle class="ac" cx="44" cy="42" r="3"/>',
    silicona: '<path d="M12 25h34v15H12z"/><path class="ac" d="M46 29l13 3.5L46 36"/><path d="M12 32.5H5M19 25v15"/>',
    candado: '<path d="M22 28v-8a10 10 0 0 1 20 0v8"/><rect x="14" y="28" width="36" height="26" rx="5"/><circle class="ac" cx="32" cy="39" r="3"/><path class="ac" d="M32 42v5"/>',
    cerradura: '<rect x="20" y="8" width="20" height="48" rx="3"/><circle class="ac" cx="30" cy="22" r="4"/><path class="ac" d="M27 38h6v10h-6z"/><path d="M40 30h7"/>',
    bisagra: '<rect x="10" y="14" width="18" height="36" rx="2"/><rect x="36" y="14" width="18" height="36" rx="2"/><path class="ac" d="M32 11v42"/><circle cx="19" cy="22" r="2"/><circle cx="19" cy="42" r="2"/><circle cx="45" cy="22" r="2"/><circle cx="45" cy="42" r="2"/>',
    sierra: '<path d="M6 42l36-20 6 10-36 20z"/><path class="ac" d="M10 50l3-5 2 3 3-5 2 3 3-5 2 3 3-5 2 3 3-5"/><path d="M42 22l6-8 10 6-4 12-6 0"/>',
    guantes: '<path d="M20 56V32l-6-8 4-3 6 6V12a3 3 0 0 1 6 0v12V9a3 3 0 0 1 6 0v15V11a3 3 0 0 1 6 0v18l4-6a3 3 0 0 1 5 3l-7 15v15z"/><path class="ac" d="M20 49h24"/>',
    escalera: '<path d="M19 8l-7 48M45 8l7 48"/><path class="ac" d="M18 18h28M16 30h32M14 42h36"/>',
    hidrolavadora: '<rect x="8" y="20" width="26" height="26" rx="6"/><circle cx="14" cy="50" r="4"/><circle cx="28" cy="50" r="4"/><path class="ac" d="M34 32c10 0 6 14 15 12"/><path d="M49 44l8-4v-9M14 20v-6h14v6"/>',
    amoladora: '<path d="M8 30h24a6 6 0 0 1 0 12H8a6 6 0 0 1 0-12z"/><circle class="ac" cx="45" cy="36" r="12"/><circle cx="45" cy="36" r="3"/><path d="M34 22l6 4"/>',
    rotomartillo: '<path d="M6 22h36a6 6 0 0 1 6 6 6 6 0 0 1-6 6H22"/><path d="M22 34l-4 18h10l2-18"/><path class="ac" d="M48 28h12"/><path d="M38 34l6 11"/>',
    llavecopia: '<circle cx="18" cy="32" r="11"/><circle cx="18" cy="32" r="3"/><path class="ac" d="M29 29h29v6h-4v6h-5v-6h-4v7h-5v-7h-11"/>',
    lija: '<rect x="10" y="18" width="44" height="28" rx="3"/><path class="ac" d="M18 26h.01M26 32h.01M34 26h.01M42 32h.01M22 38h.01M38 38h.01M46 26h.01"/>',
    manguera: '<circle cx="27" cy="34" r="16"/><circle cx="27" cy="34" r="9"/><path class="ac" d="M43 34h10l5-5"/>',
    mecha: '<path d="M29 6h6v16h-6z"/><path class="ac" d="M29 22l6 5-6 5 6 5-6 5 6 5-3 8-3-8"/>',
    medialuna: '<path d="M6 46C6 28 18 14 32 14s26 14 26 32c-6-2-10-6-12-11-4 7-24 7-28 0-2 5-6 9-12 11z"/><path class="ac" d="M22 21l-3 14M32 17v18M42 21l3 14"/>',
    factura: '<circle cx="32" cy="34" r="21"/><path class="ac" d="M32 34m-3 0a3 3 0 1 1 6 0a7 7 0 1 1-14 0a11 11 0 1 1 22 0"/>',
    baguette: '<g transform="rotate(-35 32 32)"><rect x="4" y="24" width="56" height="16" rx="8"/><path class="ac" d="M17 24l4 16M30 24l4 16M43 24l4 16"/></g>',
    hogaza: '<ellipse cx="32" cy="36" rx="25" ry="17"/><path class="ac" d="M19 29l8 14M30 26l8 15M41 28l6 11"/>',
    lactal: '<rect x="8" y="22" width="48" height="28" rx="12"/><path class="ac" d="M20 22v28M32 22v28M44 22v28"/>',
    miga: '<rect x="8" y="20" width="48" height="28" rx="5"/><path class="ac" d="M8 29h48M8 39h48"/><path d="M14 54h36"/>',
    tarta: '<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="15"/><path class="ac" d="M32 17v30M17 32h30M22 22l20 20M42 22L22 42"/>',
    budin: '<path d="M8 28h48v19a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z"/><path d="M8 28c0-8 10-12 24-12s24 4 24 12"/><circle class="ac" cx="18" cy="37" r="1.6"/><circle class="ac" cx="29" cy="41" r="1.6"/><circle class="ac" cx="39" cy="36" r="1.6"/><circle class="ac" cx="47" cy="41" r="1.6"/>',
    alfajor: '<path d="M12 20c0-5 9-8 20-8s20 3 20 8v4H12z"/><path class="ac" d="M12 24h40v8H12z"/><path d="M12 32h40v4c0 5-9 8-20 8s-20-3-20-8z"/><path d="M18 52h28"/>',
    galletita: '<circle cx="32" cy="32" r="23"/><circle class="ac" cx="23" cy="24" r="2.4"/><circle class="ac" cx="39" cy="22" r="2.4"/><circle class="ac" cx="43" cy="37" r="2.4"/><circle class="ac" cx="28" cy="41" r="2.4"/><circle class="ac" cx="31" cy="31" r="2.4"/>',
    taza: '<path d="M10 26h34v14a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z"/><path d="M44 30h4a6 6 0 0 1 0 12h-6"/><path class="ac" d="M20 14c-2 3 2 5 0 8M29 12c-2 3 2 5 0 8M38 14c-2 3 2 5 0 8"/>',
    rogel: '<path d="M8 26h48v26H8z"/><path class="ac" d="M8 35h48M8 44h48"/><path d="M8 26c4-6 10-6 14 0s10 6 14 0 10-6 14 0 4 4 6 0"/>',
    empanada: '<path d="M8 44c0-15 11-26 24-26s24 11 24 26z"/><path class="ac" d="M12 36c3 3 5 3 8 0s5-3 8 0 5 3 8 0 5-3 8 0 5 3 8 0"/>',
    chipa: '<circle cx="21" cy="40" r="11"/><circle cx="43" cy="40" r="11"/><circle class="ac" cx="32" cy="21" r="11"/>'
  };
  window.DIBUJOS = Object.keys(G);
  const dibujo = (t, cls = '') => `<svg class="td-dib ${cls}" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${G[t] || G.hueso}</svg>`;
  const imagen = (p, eager) => p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" ${eager ? '' : 'loading="lazy"'} onerror="this.outerHTML=Tienda.dibujo('${esc(p.dibujo || 'hueso')}')">` : dibujo(p.dibujo);
  const cats = () => (D.categorias && D.categorias.length ? D.categorias : [...new Set(P.map(p => p.categoria).filter(Boolean))]).filter(c => P.some(p => p.categoria === c));
  const tallesDe = p => (p.talles || []).filter(Boolean);
  const precioDe = (p, t) => p.porTalle && t && typeof p.porTalle[t] === 'number' ? p.porTalle[t] : p.precio;
  const desde = p => { const v = p.porTalle ? Object.values(p.porTalle).filter(x => typeof x === 'number') : []; return v.length ? Math.min(p.precio || Infinity, ...v) : p.precio };
  const precioTxt = p => { const v = p.porTalle ? Object.values(p.porTalle).filter(x => typeof x === 'number') : []; return v.length && v.some(x => x !== p.precio) ? 'desde ' + plata(desde(p)) : plata(p.precio) };

  /* ---------- la lista (queda guardada mientras dura la visita) ---------- */
  let L = []; try { L = JSON.parse(sessionStorage.getItem(KL)) || [] } catch (e) { }
  L = L.filter(x => P[x.i] && !P[x.i].agotado);
  const escuchas = [];
  const guardarL = () => { try { sessionStorage.setItem(KL, JSON.stringify(L)) } catch (e) { } escuchas.forEach(f => f(L)) };
  const clave = (i, t, e) => i + '|' + (t || '') + (e ? '|' + e : '');
  function agregar(i, talle, cant = 1, extra = '') { const p = P[i]; if (!p || p.agotado) return false; const k = clave(i, talle, extra), x = L.find(y => y.k === k); if (x) x.cant = Math.min(99, x.cant + cant); else L.push({ k, i, talle: talle || '', extra: extra || '', cant: Math.min(99, cant) }); guardarL(); return true }
  const cambiar = (k, d) => { const x = L.find(y => y.k === k); if (!x) return; x.cant += d; if (x.cant <= 0) L = L.filter(y => y !== x); guardarL() };
  const quitar = k => { L = L.filter(y => y.k !== k); guardarL() };
  const vaciar = () => { L = []; guardarL() };
  const items = () => L.map(x => ({ ...x, p: P[x.i], precio: precioDe(P[x.i], x.talle) }));
  const cantidad = () => L.reduce((a, x) => a + x.cant, 0);
  const total = () => items().reduce((a, x) => a + (typeof x.precio === 'number' ? x.precio * x.cant : 0), 0);
  const tiene = i => L.some(x => x.i === i);
  const alCambiar = f => escuchas.push(f);

  /* ---------- consulta: queda en el panel y sale por WhatsApp ---------- */
  function guardarConsulta(c) {
    try { const db = JSON.parse(localStorage.getItem(KEY)) || { turnos: [], ajustes: {}, notas: {}, nextId: 1 }; db.consultas = db.consultas || [];
      db.consultas.unshift({ id: Date.now(), creado: new Date().toISOString(), ...c }); db.consultas = db.consultas.slice(0, 60);
      localStorage.setItem(KEY, JSON.stringify(db)); return true } catch (e) { return false }
  }
  const linea = x => `${x.cant > 1 ? x.cant + ' × ' : ''}${x.p.nombre}${x.talle ? ' (' + PT + ' ' + x.talle + ')' : ''}${x.extra ? ', ' + x.extra : ''}${typeof x.precio === 'number' ? ' — ' + plata(x.precio * x.cant) : ''}`;
  function enviar({ nombre: cn = '', whatsapp = '', entrega = '', nota = '' } = {}) {
    const it = items(); if (!it.length) return null;
    const det = it.map(linea), tot = total();
    const msg = [`Hola ${nombre}! Quiero consultar por estos productos:`, '', ...det.map(d => '• ' + d), '', tot ? `Total aproximado: ${plata(tot)}` : null, entrega ? `Entrega: ${entrega}` : null, nota ? `Nota: ${nota}` : null, cn ? `Soy ${cn.trim()}${whatsapp ? ' (' + whatsapp.trim() + ')' : ''}.` : null, '¿Tienen stock? ¡Gracias!'].filter(x => x !== null).join('\n');
    guardarConsulta({ tipo: 'Pedido de la tienda', nombre: cn.trim(), whatsapp: whatsapp.trim(), detalle: [...det, tot ? 'Total aprox.: ' + plata(tot) : '', entrega ? 'Entrega: ' + entrega : '', nota ? 'Nota: ' + nota : ''].filter(Boolean),
      total: tot || null, entrega, items: it.map(x => ({ nombre: x.p.nombre, categoria: x.p.categoria || '', talle: x.talle, cant: x.cant, precio: typeof x.precio === 'number' ? x.precio : null })) });
    const link = wa(msg); window.__ultimaConsulta = { msg, link, items: it }; window.open(link, '_blank', 'noopener');
    return link;
  }
  /* pedido o consulta que no sale de la lista (cortes, pintura preparada, alquiler, servicios del mostrador):
     queda en el panel (Pedidos) y abre WhatsApp con el mensaje armado. "datos" se guarda tal cual (para el panel). */
  function pedido({ tipo = 'Consulta', titulo = '', lineas = [], total = null, nombre: cn = '', whatsapp = '', entrega = '', nota = '', datos = {} } = {}) {
    const msg = [`Hola ${nombre}! ${titulo || 'Quería hacer una consulta:'}`, '', ...lineas.map(l => '• ' + l), '', total != null ? `Total aproximado: ${plata(total)}` : null, entrega ? `Entrega: ${entrega}` : null, nota ? `Nota: ${nota}` : null, cn ? `Soy ${String(cn).trim()}${whatsapp ? ' (' + String(whatsapp).trim() + ')' : ''}.` : null, '¡Gracias!'].filter(x => x !== null).join('\n');
    guardarConsulta({ tipo, nombre: String(cn).trim(), whatsapp: String(whatsapp).trim(), detalle: [...lineas, total != null ? 'Total aprox.: ' + plata(total) : '', entrega ? 'Entrega: ' + entrega : '', nota ? 'Nota: ' + nota : ''].filter(Boolean), total, entrega, ...datos });
    const link = wa(msg); window.__ultimaConsulta = { msg, link }; window.open(link, '_blank', 'noopener'); return link;
  }
  /* campos de nombre, WhatsApp y entrega para los pedidos de cada diseño */
  const datosHTML = (pre, op = {}) => `<div class="td-datos"><div class="td-dos"><label class="td-c"><span>Tu nombre</span><input id="${pre}N" autocomplete="name"></label><label class="td-c"><span>Tu WhatsApp</span><input id="${pre}W" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></label></div>${op.entrega === false ? '' : `<div class="td-ent" role="radiogroup" aria-label="Entrega"><label><input type="radio" name="${pre}E" value="Retiro en el local" checked>Lo retiro en el local</label>${(D.envios || {}).envio !== false ? `<label><input type="radio" name="${pre}E" value="Envío a domicilio">${esc((D.envios || {}).textoEnvio || 'Envío a domicilio')}</label>` : ''}</div>`}</div>`;
  const datosLeer = (raiz, pre) => { const q = s => raiz.querySelector(s), n = (q('#' + pre + 'N') || {}).value || '', w = (q('#' + pre + 'W') || {}).value || '', e = (q(`input[name="${pre}E"]:checked`) || {}).value || ''; return { nombre: n.trim(), whatsapp: w.trim(), entrega: e, ok: n.trim().length > 1 && w.replace(/\D/g, '').length >= 8, falta: n.trim().length < 2 ? 'Completá tu nombre' : w.replace(/\D/g, '').length < 8 ? 'Completá tu WhatsApp' : '' } };
  const consultarUno = (i, talle) => { const p = P[i]; return wa(`Hola ${nombre}! Quería consultar por ${p.nombre}${talle ? ' ' + PT + ' ' + talle : ''} (${plata(precioDe(p, talle))}). ¿Tienen stock?`) };

  /* ---------- botón flotante + ventana de la lista ---------- */
  const CSS = `.td-dib{width:100%;height:100%;display:block}.td-dib .ac{stroke:var(--acc)}
.td-fab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 18px 0 14px;border:0;border-radius:999px;background:var(--ink);color:var(--bg);font:600 .95rem/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 14px 30px -12px rgba(0,0,0,.45);transform:translateY(140%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.td-fab:not(.on){visibility:hidden;transition:transform .35s,visibility 0s .35s}.td-fab.on{transform:none}.td-fab b{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 6px;border-radius:99px;background:var(--acc);color:var(--ink);font-size:.85rem}.td-fab.pop b{animation:tdpop .4s}
@keyframes tdpop{40%{transform:scale(1.35)}}
.td-caj{position:fixed;inset:0 0 0 auto;width:min(440px,100%);height:100%;max-height:none;margin:0 0 0 auto;padding:0;border:0;background:var(--bg);color:var(--ink);box-shadow:-20px 0 50px -20px rgba(0,0,0,.4)}
.td-caj::backdrop{background:rgba(0,0,0,.35)}.td-caj[open]{animation:tdent .35s cubic-bezier(.2,.8,.2,1)}@keyframes tdent{from{transform:translateX(100%)}}
.td-in{display:flex;flex-direction:column;height:100%}.td-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:20px 22px;border-bottom:1px solid color-mix(in oklab,var(--ink) 12%,transparent)}.td-top h2{margin:0;font-size:1.35rem}
.td-x{width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in oklab,var(--ink) 20%,transparent);background:none;color:inherit;font-size:22px;cursor:pointer}
.td-l{flex:1;overflow:auto;padding:8px 22px}.td-it{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid color-mix(in oklab,var(--ink) 10%,transparent)}
.td-im{width:56px;height:56px;border-radius:12px;overflow:hidden;background:var(--card);color:var(--ink);padding:6px}.td-im img{width:100%;height:100%;object-fit:cover;border-radius:8px}
.td-it b{display:block;font-size:.95rem;line-height:1.25}.td-it small{color:var(--mut)}.td-q{display:flex;align-items:center;gap:4px}.td-q button{width:34px;height:34px;border-radius:50%;border:1px solid color-mix(in oklab,var(--ink) 20%,transparent);background:none;color:inherit;font-size:18px;cursor:pointer}.td-q output{min-width:22px;text-align:center;font-weight:600}
.td-vac{padding:40px 0;text-align:center;color:var(--mut)}
.td-f{display:grid;gap:12px;padding:16px 22px calc(18px + env(safe-area-inset-bottom));border-top:1px solid color-mix(in oklab,var(--ink) 12%,transparent);background:var(--card)}
.td-tot{display:flex;justify-content:space-between;align-items:baseline;margin:0;font-weight:600}.td-tot b{font-size:1.3rem}
.td-f input,.td-f select{width:100%;min-height:46px;padding:10px 12px;border:1px solid color-mix(in oklab,var(--ink) 22%,transparent);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:16px}
.td-dos{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.td-ent{display:flex;gap:8px}.td-ent label{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border:1px solid color-mix(in oklab,var(--ink) 22%,transparent);border-radius:10px;cursor:pointer;font-size:.9rem;text-align:center;padding:4px 8px}
.td-ent input{position:absolute;opacity:0;pointer-events:none}.td-ent label:has(input:checked){border-color:var(--ink);background:var(--ink);color:var(--bg)}
.td-ok{min-height:52px;border:0;border-radius:12px;background:var(--acc);color:var(--ink);font:700 1rem/1 inherit;font-family:inherit;cursor:pointer}.td-ok:disabled{opacity:.45;cursor:default}
.td-n{margin:0;font-size:.8rem;color:var(--mut);line-height:1.4}
.td-datos{display:grid;gap:10px}.td-datos .td-dos{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.td-c{display:grid;gap:4px;font-size:.875rem;font-weight:600}.td-c input{width:100%;min-width:0;min-height:48px;padding:0 12px;border:1px solid color-mix(in oklab,var(--ink) 22%,transparent);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:16px;font-weight:400}.td-datos .td-ent{display:flex;gap:8px}.td-datos .td-ent label{flex:1;display:flex;align-items:center;justify-content:center;min-height:44px;padding:4px 8px;border:1px solid color-mix(in oklab,var(--ink) 22%,transparent);border-radius:10px;cursor:pointer;font-size:.9rem;text-align:center}.td-datos .td-ent input{position:absolute;opacity:0;pointer-events:none}.td-datos .td-ent label:has(input:checked){border-color:var(--ink);background:var(--ink);color:var(--bg)}
@media (max-width:480px){.td-datos .td-dos{grid-template-columns:minmax(0,1fr)}}
@media (max-width:420px){.td-dos{grid-template-columns:1fr}}`;
  let caj, fab;
  function css() { if (!document.getElementById('td-css')) { const s = document.createElement('style'); s.id = 'td-css'; s.textContent = CSS; document.head.appendChild(s) } }
  function cajon(op = {}) {
    if (caj) return { abrir };
    css();
    const ENV = D.envios || {};
    fab = document.createElement('button'); fab.type = 'button'; fab.className = 'td-fab' + (op.claseFab ? ' ' + op.claseFab : ''); fab.innerHTML = `<span>${esc(op.boton || 'Tu lista')}</span><b>0</b>`;
    caj = document.createElement('dialog'); caj.className = 'td-caj' + (op.clase ? ' ' + op.clase : ''); caj.setAttribute('aria-labelledby', 'tdT');
    caj.innerHTML = `<div class="td-in"><div class="td-top"><h2 id="tdT">${esc(op.titulo || 'Tu lista')}</h2><button class="td-x" type="button" aria-label="Cerrar">×</button></div><div class="td-l" id="tdL"></div>
      <div class="td-f"><p class="td-tot"><span>Total aproximado</span><b id="tdTot"></b></p>
        <div class="td-dos"><input id="tdN" autocomplete="name" placeholder="Tu nombre" aria-label="Tu nombre"><input id="tdW" type="tel" inputmode="tel" autocomplete="tel" placeholder="Tu WhatsApp" aria-label="Tu WhatsApp"></div>
        <div class="td-ent" role="radiogroup" aria-label="Entrega"><label><input type="radio" name="tdE" value="Retiro en el local" checked>Retiro en el local</label>${ENV.envio !== false ? `<label><input type="radio" name="tdE" value="Envío a domicilio">${esc(ENV.textoEnvio || 'Envío a domicilio')}</label>` : ''}</div>
        <button class="td-ok" type="button" id="tdOk" disabled>Completá tus datos</button>
        <p class="td-n">${esc(ENV.nota || 'No se paga acá: te confirmamos stock y precio por WhatsApp.')}</p></div></div>`;
    document.body.append(fab, caj);
    fab.onclick = abrir;
    caj.querySelector('.td-x').onclick = () => caj.close();
    caj.addEventListener('click', e => { if (e.target === caj) caj.close(); const b = e.target.closest('[data-tdq]'); if (b) cambiar(b.dataset.k, +b.dataset.tdq) });
    const rev = () => { const ok = L.length && caj.querySelector('#tdN').value.trim().length > 1 && caj.querySelector('#tdW').value.replace(/\D/g, '').length >= 8; const b = caj.querySelector('#tdOk'); b.disabled = !ok; b.textContent = !L.length ? 'Tu lista está vacía' : ok ? 'Consultar por WhatsApp' : 'Completá tus datos' };
    caj.addEventListener('input', rev);
    caj.querySelector('#tdOk').onclick = () => { const ent = (caj.querySelector('input[name=tdE]:checked') || {}).value || ''; if (enviar({ nombre: caj.querySelector('#tdN').value, whatsapp: caj.querySelector('#tdW').value, entrega: ent })) { vaciar(); caj.close() } };
    const pintar = () => {
      const it = items(), n = cantidad();
      fab.querySelector('b').textContent = n; fab.classList.toggle('on', n > 0); fab.classList.remove('pop'); void fab.offsetWidth; if (n) fab.classList.add('pop');
      caj.querySelector('#tdL').innerHTML = it.length ? it.map(x => `<div class="td-it"><span class="td-im">${imagen(x.p)}</span><div><b>${esc(x.p.nombre)}</b><small>${x.talle ? PTM + ' ' + esc(x.talle) + ' · ' : ''}${x.extra ? esc(x.extra) + ' · ' : ''}${plata(x.precio)}</small></div><div class="td-q"><button type="button" data-tdq="-1" data-k="${esc(x.k)}" aria-label="Sacar uno">−</button><output>${x.cant}</output><button type="button" data-tdq="1" data-k="${esc(x.k)}" aria-label="Sumar uno">+</button></div></div>`).join('') : `<p class="td-vac">${esc(op.vacio || 'Todavía no sumaste nada.')}</p>`;
      caj.querySelector('#tdTot').textContent = plata(total()); rev();
    };
    alCambiar(pintar); pintar();
    function abrir() { caj.showModal() }
    return { abrir };
  }
  function abrir() { if (caj) caj.showModal() }

  /* ---------- preguntas frecuentes (sale de datos.preguntas) ---------- */
  const preguntas = (titulo = 'Preguntas frecuentes') => (D.preguntas || []).length ? `<div class="td-faq"><h2>${esc(titulo)}</h2>${D.preguntas.map(p => `<details><summary>${esc(p[0])}</summary><p>${esc(p[1])}</p></details>`).join('')}</div>` : '';

  css();
  return { D, P, PT, esc, plata, pedido, datosHTML, datosLeer, wa, nombre, KEY, dibujo, imagen, cats, tallesDe, precioDe, precioTxt, desde, agregar, cambiar, quitar, vaciar, items, cantidad, total, tiene, alCambiar, enviar, consultarUno, guardarConsulta, cajon, abrir, preguntas };
})();
