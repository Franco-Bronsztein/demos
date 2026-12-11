/* Panel de comercio de Medida Web (ferreterías y negocios que venden productos, sin turnos).
   Pestañas: Pedidos (lo que llega de la página), Productos (precios, medidas, stock), Proveedores (pedidos por WhatsApp),
   Alquileres (si datos.js tiene "alquiler"), Reporte mensual (armado con los pedidos) y Configuración.
   Todo se guarda en el mismo lugar que lee la página (assets/agenda.js → Store). Para usar una base de datos real
   se cambia Store: este archivo no cambia. No hace falta tocarlo. */
(() => {
  const AG = window.Agenda, D0 = window.DATOS || {};
  let DB = AG.Store.cargar(), D = AG.aplicarAjustes(D0, DB.ajustes);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => typeof n === 'number' && isFinite(n) ? '$' + Math.round(n).toLocaleString('es-AR') : '—';
  const N = D.negocio || {}, nombre = N.nombre || 'Mi negocio';
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const PT = D.palabraTalle || 'medida';
  const acc = (D0.colores || {}).acento; if (/^#[0-9a-f]{3,8}$/i.test(acc || '')) document.documentElement.style.setProperty('--acc', acc);
  const recargar = () => { DB = AG.Store.cargar(); DB.consultas = DB.consultas || []; D = AG.aplicarAjustes(D0, DB.ajustes) };
  const guardar = () => { if (AG.Store.guardar(DB) === false) { toast('No entra más en la memoria del navegador: usá fotos más livianas'); recargar(); return false } D = AG.aplicarAjustes(D0, DB.ajustes); return true };
  const ajustarContenido = (k, v) => { DB.ajustes = DB.ajustes || {}; DB.ajustes.contenido = { ...(DB.ajustes.contenido || {}), [k]: v }; return guardar() };
  let tt; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600) }
  const waLink = (tel, msg) => { const n = AG.waNum(tel); return n ? `https://wa.me/${n}${msg ? '?text=' + encodeURIComponent(msg) : ''}` : '' };
  const dib = k => window.Tienda ? Tienda.dibujo(k || 'tornillo') : '';
  const fecha = s => { const d = new Date(s); return isNaN(d) ? '' : `${DS[d.getDay()].slice(0, 3)} ${d.getDate()}/${d.getMonth() + 1} · ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` };
  const ICO = {
    pedidos: '<path d="M6 3h12l2 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z"/><path d="M4 7h16M9 11h6"/>', productos: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
    proveedores: '<path d="M2 7h11v10H2zM13 10h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', alquileres: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    reporte: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', config: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/>', ok: '<path d="M5 12l5 5L20 7"/>', mas: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/>'
  };
  const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[k] || ''}</svg>`;

  /* ---------- pedidos de ejemplo (solo la primera vez, para que el reporte se vea; se pueden borrar) ---------- */
  function semilla() {
    if (DB.semillaComercio || !D0.pedidosDeEjemplo) return;
    DB.consultas = DB.consultas || [];
    const P = (D.productos || []).filter(p => !p.agotado), nom = ['Laura G.', 'Martín R.', 'Sofía P.', 'Diego L.', 'Ana M.', 'Jorge C.', 'Paula F.', 'Nico B.', 'Carla S.', 'Raúl T.'];
    let z = 7; const r = n => { z = (z * 9301 + 49297) % 233280; return Math.floor(z / 233280 * n) };
    const hoy = new Date();
    for (let k = 0; k < 46 && P.length; k++) {
      const d = new Date(hoy); d.setDate(d.getDate() - r(58) - 1); d.setHours(9 + r(10), r(60)); if (d.getDay() === 0) d.setDate(d.getDate() - 1);
      const its = [...Array(1 + r(3))].map(() => { const p = P[r(P.length)], ts = (p.talles || []).filter(Boolean), t = ts.length ? ts[r(ts.length)] : '', pr = p.porTalle && typeof p.porTalle[t] === 'number' ? p.porTalle[t] : p.precio; return { nombre: p.nombre, categoria: p.categoria || '', talle: t, cant: 1 + r(3), precio: typeof pr === 'number' ? pr : null } });
      const total = its.reduce((a, x) => a + (x.precio || 0) * x.cant, 0), n = nom[r(nom.length)];
      DB.consultas.push({ id: +d + k, creado: d.toISOString(), tipo: 'Pedido de la tienda', nombre: n, whatsapp: '11 5555 01' + String(10 + r(80)), detalle: its.map(x => `${x.cant} × ${x.nombre}${x.talle ? ' (' + PT + ' ' + x.talle + ')' : ''}`), items: its, total, entrega: r(3) ? 'Retiro en el local' : 'Envío a domicilio', estado: 'entregado', ejemplo: true });
    }
    DB.consultas.sort((a, b) => new Date(b.creado) - new Date(a.creado));
    if (!DB.proveedores) DB.proveedores = JSON.parse(JSON.stringify(D0.proveedores || []));
    DB.semillaComercio = true; AG.Store.guardar(DB);
  }

  /* ---------- entrada con clave ---------- */
  const pin = () => String((DB.ajustes || {}).pin || '1234');
  function entrar() {
    $('#app').innerHTML = `<div class="login"><div class="card lg"><p class="marca">${esc(nombre)}</p><h1>Panel del negocio</h1><p class="mut sm">Entrá con tu clave. La de ejemplo es 1234.</p>
      <form id="fPin"><input class="inp" id="pin" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Clave" aria-label="Clave"><button class="btn" type="submit">Entrar</button></form><p class="err" id="pinE"></p></div></div>`;
    $('#fPin').onsubmit = e => { e.preventDefault(); if ($('#pin').value === pin()) { try { sessionStorage.setItem('panel-ok-' + AG.KEY, '1') } catch (x) { } iniciar() } else $('#pinE').textContent = 'Clave incorrecta' };
    $('#pin').focus();
  }

  /* ---------- armazón ---------- */
  const TABS = [['pedidos', 'Pedidos'], ['productos', 'Productos'], ['proveedores', 'Proveedores'], ...(D0.alquiler && D0.alquiler.length ? [['alquileres', 'Alquileres']] : []), ['reporte', 'Reporte'], ['config', 'Configuración']];
  const S = { tab: 'pedidos', fil: 'nuevos', q: '', cat: '', mes: null, cfg: 'negocio', edit: null, aq: 'proximos' };
  function iniciar() {
    semilla(); recargar();
    $('#app').innerHTML = `<div class="adm"><aside class="side"><a class="marca" href="../index.html" title="Ver la página">${esc(nombre)}</a><nav class="tabs">${TABS.map(([k, l]) => `<button type="button" data-tab="${k}">${ic(k)}<span>${l}</span><b class="nb" data-nb="${k}"></b></button>`).join('')}</nav><a class="ver" href="../index.html">Ver la página →</a></aside><main class="main" id="view"></main></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; S.edit = null; render(); scrollTo(0, 0) });
    AG.Store.escuchar(() => { recargar(); render() });
    render();
  }
  function render() {
    $$('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
    const nuevos = (DB.consultas || []).filter(c => !c.ejemplo && estadoDe(c) === 'nuevo').length;
    $$('[data-nb="pedidos"]').forEach(b => b.textContent = nuevos || '');
    ({ pedidos: vPedidos, productos: vProductos, proveedores: vProveedores, alquileres: vAlquileres, reporte: vReporte, config: vConfig })[S.tab]();
  }
  const cab = (t, sub, extra = '') => `<header class="mh"><div><h1>${esc(t)}</h1>${sub ? `<p class="mut">${sub}</p>` : ''}</div>${extra}</header>`;

  /* ---------- PEDIDOS ---------- */
  const estadoDe = c => c.estado || (c.listo ? 'listo' : 'nuevo');
  const EST = { nuevo: 'Nuevo', listo: 'Listo para entregar', entregado: 'Entregado', confirmado: 'Confirmado', devuelto: 'Devuelto', cancelado: 'Cancelado' };
  function vPedidos() {
    const C = (DB.consultas || []).filter(c => c.tipo !== 'Alquiler' || !D0.alquiler);
    const F = { nuevos: c => estadoDe(c) === 'nuevo', listos: c => estadoDe(c) === 'listo', todos: () => true }[S.fil];
    const L = C.filter(F).filter(c => !S.q || JSON.stringify([c.nombre, c.whatsapp, c.detalle, c.tipo]).toLowerCase().includes(S.q.toLowerCase()));
    const cuenta = k => C.filter({ nuevos: c => estadoDe(c) === 'nuevo', listos: c => estadoDe(c) === 'listo', todos: () => true }[k]).length;
    $('#view').innerHTML = cab('Pedidos', 'Lo que te piden desde la página llega acá y por WhatsApp. Respondé, preparalo y marcalo.') +
      `<div class="barra"><div class="chips">${[['nuevos', 'Nuevos'], ['listos', 'Listos'], ['todos', 'Todos']].map(([k, l]) => `<button type="button" class="chip ${S.fil === k ? 'on' : ''}" data-fil="${k}">${l} <b>${cuenta(k)}</b></button>`).join('')}</div><input class="inp search" id="q" type="search" placeholder="Buscar por nombre, producto…" value="${esc(S.q)}"></div>
      ${C.some(c => c.ejemplo) ? `<p class="note">Hay pedidos de ejemplo para ver cómo funciona el reporte. <button class="lnkb" type="button" id="sinEj">Borrar los de ejemplo</button></p>` : ''}
      <div class="peds">${L.length ? L.map(tarjetaPedido).join('') : `<div class="empty card"><p><b>${S.fil === 'nuevos' ? 'No hay pedidos nuevos.' : 'No hay pedidos acá.'}</b></p><p class="mut sm">Cuando alguien arme su lista o pida algo en la página, aparece acá.</p></div>`}</div>`;
    $$('[data-fil]').forEach(b => b.onclick = () => { S.fil = b.dataset.fil; render() });
    $('#q').oninput = e => { S.q = e.target.value; const p = e.target.selectionStart; render(); const q = $('#q'); q.focus(); q.setSelectionRange(p, p) };
    if ($('#sinEj')) $('#sinEj').onclick = () => { recargar(); DB.consultas = DB.consultas.filter(c => !c.ejemplo); guardar(); toast('Listo: se borraron los de ejemplo'); render() };
    accionesPedido();
  }
  function tarjetaPedido(c) {
    const e = estadoDe(c), msg = `Hola ${String(c.nombre || '').split(' ')[0]}! Te escribo de ${nombre} por tu pedido.`;
    return `<article class="ped card ${e}" data-id="${esc(c.id)}"><div class="ped-c"><span class="tipo">${esc(c.tipo || 'Consulta')}</span><span class="mut sm">${fecha(c.creado)}</span><span class="est est-${e}">${EST[e] || e}</span>${c.ejemplo ? '<span class="ej">ejemplo</span>' : ''}</div>
      <p class="ped-n"><b>${esc(c.nombre || 'Sin nombre')}</b>${c.whatsapp ? ` <span class="mut">· ${esc(c.whatsapp)}</span>` : ''}</p>
      <ul class="ped-l">${(c.detalle || []).filter(x => !/^Total aprox/.test(x)).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="ped-p">${c.total != null ? `<b class="tot">${plata(c.total)}</b>` : '<span></span>'}<div class="acts">${waLink(c.whatsapp) ? `<a class="btn wa xs" href="${esc(waLink(c.whatsapp, msg))}" target="_blank" rel="noopener">${ic('wa')}Responder</a>` : ''}
        ${e === 'nuevo' ? `<button class="btn xs" type="button" data-est="listo">${ic('ok')}Listo</button>` : e === 'listo' ? `<button class="btn xs" type="button" data-est="entregado">${ic('ok')}Entregado</button><button class="btn gh xs" type="button" data-est="nuevo">Volver</button>` : `<button class="btn gh xs" type="button" data-est="nuevo">Volver a nuevo</button>`}
        <button class="btn gh xs ic" type="button" data-borrar aria-label="Borrar pedido">${ic('x')}</button></div></div></article>`;
  }
  function accionesPedido() {
    $$('.ped [data-est]').forEach(b => b.onclick = () => { recargar(); const c = DB.consultas.find(x => String(x.id) === b.closest('.ped').dataset.id); if (!c) return; c.estado = b.dataset.est; c.listo = c.estado !== 'nuevo'; guardar(); toast(EST[c.estado]); render() });
    $$('.ped [data-borrar]').forEach(b => b.onclick = () => { if (!confirmar('¿Borrar este pedido?')) return; recargar(); DB.consultas = DB.consultas.filter(x => String(x.id) !== b.closest('.ped').dataset.id); guardar(); toast('Pedido borrado'); render() });
  }
  const confirmar = t => (window.__sinConfirmar ? true : window.confirm(t));

  /* ---------- PRODUCTOS ---------- */
  const prods = () => JSON.parse(JSON.stringify(D.productos || []));
  const cats = () => (D.categorias && D.categorias.length ? D.categorias : [...new Set((D.productos || []).map(p => p.categoria).filter(Boolean))]);
  function vProductos() {
    const P = prods(), L = P.map((p, i) => ({ ...p, i })).filter(p => (!S.cat || p.categoria === S.cat) && (!S.q2 || p.nombre.toLowerCase().includes(S.q2.toLowerCase())));
    const sin = P.filter(p => p.agotado).length, rep = P.filter(p => p.reponer).length;
    $('#view').innerHTML = cab('Productos', `Todo lo que tenés en la página: ${P.length} productos${sin ? ` · ${sin} sin stock` : ''}${rep ? ` · ${rep} para reponer` : ''}.`, `<button class="btn" type="button" id="pNuevo">${ic('mas')}Agregar producto</button>`) +
      `<div class="barra"><div class="chips desl"><button type="button" class="chip ${!S.cat ? 'on' : ''}" data-pc="">Todos</button>${cats().map(c => `<button type="button" class="chip ${S.cat === c ? 'on' : ''}" data-pc="${esc(c)}">${esc(c)}</button>`).join('')}</div><input class="inp search" id="q2" type="search" placeholder="Buscar producto…" value="${esc(S.q2 || '')}"></div>
      <div class="prs">${L.map(p => filaProd(p)).join('') || '<p class="mut">No hay productos con ese filtro.</p>'}</div>`;
    $$('[data-pc]').forEach(b => b.onclick = () => { S.cat = b.dataset.pc; render() });
    $('#q2').oninput = e => { S.q2 = e.target.value; const k = e.target.selectionStart; render(); const q = $('#q2'); q.focus(); q.setSelectionRange(k, k) };
    $('#pNuevo').onclick = () => { const P2 = prods(); P2.unshift({ nombre: 'Producto nuevo', categoria: S.cat || cats()[0] || '', precio: 0, porTalle: {}, talles: [], dibujo: 'tornillo', foto: '', detalle: '', agotado: false }); ajustarContenido('productos', P2); S.edit = 0; S.q2 = ''; render(); toast('Producto agregado: completalo') };
    $$('.pr').forEach(f => {
      const i = +f.dataset.i, upd = (fn, msg) => { const P2 = prods(); fn(P2[i]); if (ajustarContenido('productos', P2)) { toast(msg || 'Guardado'); } };
      f.querySelector('[data-precio]').onchange = e => upd(p => p.precio = Math.max(0, +e.target.value || 0), 'Precio actualizado');
      f.querySelectorAll('[data-pt]').forEach(x => x.onchange = () => upd(p => { p.porTalle = p.porTalle || {}; if (x.value === '') delete p.porTalle[x.dataset.pt]; else p.porTalle[x.dataset.pt] = Math.max(0, +x.value) }, 'Precio actualizado'));
      f.querySelector('[data-stock]').onchange = e => { upd(p => p.agotado = !e.target.checked, e.target.checked ? 'Con stock' : 'Marcado sin stock'); render() };
      f.querySelector('[data-rep]').onchange = e => { upd(p => p.reponer = e.target.checked, e.target.checked ? 'Anotado para pedir al proveedor' : 'Sacado de la lista para reponer'); render() };
      f.querySelector('[data-edit]').onclick = () => { S.edit = S.edit === i ? null : i; render() };
      const fe = f.querySelector('.pr-ed');
      if (fe) {
        fe.querySelector('[data-guardar]').onclick = () => {
          const v = k => fe.querySelector(`[name="${k}"]`).value.trim(), ts = v('talles').split(',').map(x => x.trim()).filter(Boolean);
          upd(p => { p.nombre = v('nombre') || p.nombre; p.detalle = v('detalle'); p.categoria = v('categoria'); p.dibujo = v('dibujo'); p.foto = v('foto'); p.talles = ts; p.porTalle = Object.fromEntries(Object.entries(p.porTalle || {}).filter(([k]) => ts.includes(k))) }, 'Producto guardado'); S.edit = null; render();
        };
        fe.querySelector('[data-quitar]').onclick = () => { if (!confirmar('¿Quitar este producto de la página?')) return; const P2 = prods(); P2.splice(i, 1); ajustarContenido('productos', P2); S.edit = null; toast('Producto quitado'); render() };
        fe.querySelector('[data-subir]').onchange = async e => { const fl = e.target.files[0]; if (!fl) return; try { const u = await EditorContenido.leerFoto(fl, 900); fe.querySelector('[name="foto"]').value = u; toast('Foto lista: tocá Guardar') } catch (x) { toast('No se pudo leer la foto') } };
      }
    });
  }
  function filaProd(p) {
    const ts = (p.talles || []).filter(Boolean), ab = S.edit === p.i;
    return `<article class="pr card ${p.agotado ? 'agot' : ''} ${ab ? 'ab' : ''}" data-i="${p.i}"><div class="pr-f">
      <span class="pr-im">${p.foto ? `<img src="${esc(/^(data:|https?:)/.test(p.foto) ? p.foto : '../' + p.foto)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${dib(p.dibujo)}</span>
      <div class="pr-t"><b>${esc(p.nombre)}</b><span class="mut sm">${esc(p.categoria || '')}${p.agotado ? ' · <em class="bad">Sin stock</em>' : ''}${p.reponer ? ' · <em class="rep">Para reponer</em>' : ''}</span></div>
      <label class="fl pr-p"><span>Precio</span><input class="inp" type="number" min="0" step="100" inputmode="numeric" value="${+p.precio || 0}" data-precio aria-label="Precio de ${esc(p.nombre)}"></label>
      <div class="pr-tg"><label class="tog"><input type="checkbox" data-stock ${p.agotado ? '' : 'checked'}><span>Hay stock</span></label>
      <label class="tog"><input type="checkbox" data-rep ${p.reponer ? 'checked' : ''}><span>Reponer</span></label></div>
      <button class="btn gh xs ic" type="button" data-edit aria-label="Editar ${esc(p.nombre)}" aria-expanded="${ab}">${ic('lapiz')}</button></div>
      ${ts.length > 1 ? `<div class="pr-m"><span class="mut sm">Precio por ${esc(PT)}:</span>${ts.map(t => `<label class="fl"><span>${esc(t)}</span><input class="inp" type="number" min="0" step="100" inputmode="numeric" value="${p.porTalle && p.porTalle[t] != null ? p.porTalle[t] : ''}" placeholder="${+p.precio || 0}" data-pt="${esc(t)}"></label>`).join('')}</div>` : ''}
      ${ab ? `<div class="pr-ed"><div class="fgrid">
        <label class="fl"><span>Nombre</span><input class="inp" name="nombre" value="${esc(p.nombre)}"></label>
        <label class="fl"><span>Categoría</span><select class="inp" name="categoria">${cats().map(c => `<option ${c === p.categoria ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
        <label class="fl wide"><span>Detalle</span><input class="inp" name="detalle" value="${esc(p.detalle || '')}"></label>
        <label class="fl wide"><span>${esc(PT.charAt(0).toUpperCase() + PT.slice(1))}s (separadas por coma; vacío = una sola)</span><input class="inp" name="talles" value="${esc(ts.join(', '))}"></label>
        <label class="fl"><span>Dibujo (si no hay foto)</span><select class="inp" name="dibujo">${(window.DIBUJOS || []).map(k => `<option ${k === p.dibujo ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
        <label class="fl"><span>Foto (link o subir)</span><input class="inp" name="foto" value="${esc(p.foto || '')}" placeholder="https://…"></label>
        <label class="fl"><span>Subir foto</span><input class="inp" type="file" accept="image/*" data-subir></label></div>
        <div class="acts"><button class="btn" type="button" data-guardar>${ic('ok')}Guardar</button><button class="btn gh" type="button" data-quitar>Quitar producto</button></div></div>` : ''}</article>`;
  }

  /* ---------- PROVEEDORES ---------- */
  function vProveedores() {
    DB.proveedores = DB.proveedores || JSON.parse(JSON.stringify(D0.proveedores || []));
    const PV = DB.proveedores, P = prods(), rep = P.filter(p => p.reponer || p.agotado);
    $('#view').innerHTML = cab('Proveedores', 'Anotá a quién le comprás y armá el pedido por WhatsApp con lo que te falta.', `<button class="btn" type="button" id="pvNuevo">${ic('mas')}Agregar proveedor</button>`) +
      (rep.length ? `<div class="card falta"><b>Para reponer (${rep.length})</b><p class="mut sm">${rep.map(p => esc(p.nombre) + (p.agotado ? ' (sin stock)' : '')).join(' · ')}</p><p class="mut sm">Marcá "Reponer" en Productos y aparecen acá y en el pedido de cada proveedor.</p></div>` : '') +
      `<div class="pvs">${PV.map((v, i) => `<article class="pv card" data-v="${i}">${S.pv === i ? formProv(v) : `<div class="pv-c"><div><h3>${esc(v.nombre)}</h3><p class="mut sm">${esc([].concat(v.trae || []).join(', '))}${v.visita ? ' · pasa los ' + esc(v.visita) : ''}</p>${v.nota ? `<p class="sm">${esc(v.nota)}</p>` : ''}</div>
        <div class="acts"><button class="btn xs" type="button" data-armar>${ic('wa')}Armar pedido</button><button class="btn gh xs ic" type="button" data-pved aria-label="Editar">${ic('lapiz')}</button></div></div>`}
        ${S.arma === i ? armarPedido(v, P) : ''}</article>`).join('') || '<div class="empty card"><p><b>Todavía no cargaste proveedores.</b></p></div>'}</div>
      ${(DB.pedidosProv || []).length ? `<h2 class="h2">Últimos pedidos a proveedores</h2><div class="card"><ul class="hist">${DB.pedidosProv.slice(0, 8).map(h => `<li><span class="mut sm">${fecha(h.fecha)}</span><b>${esc(h.proveedor)}</b><span class="sm">${esc(h.items.join(' · '))}</span></li>`).join('')}</ul></div>` : ''}`;
    $('#pvNuevo').onclick = () => { PV.push({ nombre: 'Proveedor nuevo', whatsapp: '', trae: [], visita: '', nota: '' }); S.pv = PV.length - 1; guardar(); render() };
    $$('.pv').forEach(el => {
      const i = +el.dataset.v;
      const ed = el.querySelector('[data-pved]'); if (ed) ed.onclick = () => { S.pv = i; S.arma = null; render() };
      const ar = el.querySelector('[data-armar]'); if (ar) ar.onclick = () => { S.arma = S.arma === i ? null : i; render() };
      const fg = el.querySelector('[data-pvg]'); if (fg) fg.onclick = () => { const v = k => el.querySelector(`[name="${k}"]`).value.trim(); Object.assign(PV[i], { nombre: v('nombre') || 'Proveedor', whatsapp: v('whatsapp'), visita: v('visita'), nota: v('nota'), trae: [...el.querySelectorAll('[name="trae"]:checked')].map(x => x.value) }); S.pv = null; guardar(); toast('Proveedor guardado'); render() };
      const fq = el.querySelector('[data-pvq]'); if (fq) fq.onclick = () => { if (!confirmar('¿Borrar este proveedor?')) return; PV.splice(i, 1); S.pv = null; guardar(); render() };
      const fc = el.querySelector('[data-pvc]'); if (fc) fc.onclick = () => { S.pv = null; render() };
      const env = el.querySelector('[data-enviar]');
      if (env) env.onclick = () => {
        const its = [...el.querySelectorAll('[data-cant]')].map(x => ({ n: +x.value || 0, p: x.dataset.nom, t: x.dataset.t })).filter(x => x.n > 0);
        if (!its.length) return toast('Poné cuántos querés de cada uno');
        const v = PV[i], lineas = its.map(x => `${x.n} × ${x.p}${x.t ? ' (' + x.t + ')' : ''}`);
        const msg = [`Hola ${v.nombre}! Te paso un pedido para ${nombre}:`, '', ...lineas.map(l => '• ' + l), '', '¿Me confirmás precio y cuándo llega? ¡Gracias!'].join('\n');
        DB.pedidosProv = [{ fecha: new Date().toISOString(), proveedor: v.nombre, items: lineas }, ...(DB.pedidosProv || [])].slice(0, 40);
        const P2 = prods(); its.forEach(x => { const p = P2.find(q => q.nombre === x.p); if (p) p.reponer = false }); DB.ajustes = DB.ajustes || {}; DB.ajustes.contenido = { ...(DB.ajustes.contenido || {}), productos: P2 };
        guardar(); const l = waLink(v.whatsapp, msg); window.__waProv = msg; if (l) window.open(l, '_blank', 'noopener'); toast('Pedido armado: se abrió WhatsApp'); S.arma = null; render();
      };
    });
  }
  function formProv(v) {
    return `<div class="fgrid"><label class="fl"><span>Nombre</span><input class="inp" name="nombre" value="${esc(v.nombre)}"></label><label class="fl"><span>WhatsApp</span><input class="inp" name="whatsapp" type="tel" value="${esc(v.whatsapp || '')}"></label>
      <label class="fl"><span>Qué día pasa o entrega</span><input class="inp" name="visita" value="${esc(v.visita || '')}" placeholder="Ej: martes"></label><label class="fl"><span>Nota</span><input class="inp" name="nota" value="${esc(v.nota || '')}" placeholder="Ej: pedido mínimo $100.000"></label>
      <fieldset class="fl wide trae"><span>Qué te trae</span><div class="chips">${cats().map(c => `<label class="chip chk"><input type="checkbox" name="trae" value="${esc(c)}" ${[].concat(v.trae || []).includes(c) ? 'checked' : ''}>${esc(c)}</label>`).join('')}</div></fieldset></div>
      <div class="acts"><button class="btn" type="button" data-pvg>${ic('ok')}Guardar</button><button class="btn gh" type="button" data-pvc>Cancelar</button><button class="btn gh" type="button" data-pvq>Borrar</button></div>`;
  }
  function armarPedido(v, P) {
    const tr = [].concat(v.trae || []), L = P.filter(p => !tr.length || tr.includes(p.categoria));
    return `<div class="armar"><p class="sm mut">Poné cuántos querés. Lo marcado para reponer ya viene con 1.</p><ul>${L.map(p => { const ts = (p.talles || []).filter(Boolean); return (ts.length ? ts : ['']).map(t => `<li><span>${esc(p.nombre)}${t ? ` <em class="mut">${esc(t)}</em>` : ''}${p.reponer || p.agotado ? ' <em class="rep">reponer</em>' : ''}</span><input class="inp" type="number" min="0" inputmode="numeric" value="${(p.reponer || p.agotado) && (!t || t === ts[0]) ? 1 : 0}" data-cant data-nom="${esc(p.nombre)}" data-t="${esc(t)}" aria-label="Cantidad de ${esc(p.nombre)} ${esc(t)}"></li>`).join('') }).join('')}</ul>
      <button class="btn wa" type="button" data-enviar>${ic('wa')}Mandar pedido por WhatsApp</button></div>`;
  }

  /* ---------- ALQUILERES (si el negocio alquila herramientas) ---------- */
  function vAlquileres() {
    const hoy = AG.iso(new Date()), A = (DB.consultas || []).filter(c => c.tipo === 'Alquiler');
    const F = { proximos: c => !['cancelado', 'devuelto'].includes(estadoDe(c)) && (c.hasta || c.desde || '') >= hoy, todos: () => true }[S.aq];
    const L = A.filter(F).sort((a, b) => String(a.desde).localeCompare(String(b.desde)));
    $('#view').innerHTML = cab('Alquileres', 'Los pedidos de alquiler de la página. Confirmalos, y al volver la herramienta marcala como devuelta. Si cancelás uno, esos días quedan libres en la página.') +
      `<div class="barra"><div class="chips">${[['proximos', 'Activos y próximos'], ['todos', 'Todos']].map(([k, l]) => `<button type="button" class="chip ${S.aq === k ? 'on' : ''}" data-aq="${k}">${l}</button>`).join('')}</div></div>
      <div class="peds">${L.length ? L.map(c => { const e = estadoDe(c); return `<article class="ped card ${e}" data-id="${esc(c.id)}"><div class="ped-c"><span class="tipo">${esc(c.herramienta || 'Alquiler')}</span><span class="est est-${e}">${EST[e] || e}</span></div>
        <p class="ped-n"><b>${esc(c.nombre || '')}</b> <span class="mut">· ${esc(c.whatsapp || '')}</span></p><ul class="ped-l">${(c.detalle || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="ped-p">${c.total != null ? `<b class="tot">${plata(c.total)}</b>` : '<span></span>'}<div class="acts">${waLink(c.whatsapp) ? `<a class="btn wa xs" href="${esc(waLink(c.whatsapp, `Hola ${String(c.nombre || '').split(' ')[0]}! Te escribo de ${nombre} por el alquiler de ${c.herramienta || 'la herramienta'}.`))}" target="_blank" rel="noopener">${ic('wa')}Responder</a>` : ''}
        ${e === 'nuevo' ? `<button class="btn xs" type="button" data-est="confirmado">${ic('ok')}Confirmar</button>` : ''}${['nuevo', 'confirmado'].includes(e) ? `<button class="btn xs" type="button" data-est="devuelto">Devuelta</button><button class="btn gh xs" type="button" data-est="cancelado">Cancelar</button>` : `<button class="btn gh xs" type="button" data-est="nuevo">Reabrir</button>`}</div></div></article>` }).join('') : '<div class="empty card"><p><b>No hay alquileres acá.</b></p><p class="mut sm">Cuando alguien pida una herramienta desde la página, aparece acá.</p></div>'}</div>`;
    $$('[data-aq]').forEach(b => b.onclick = () => { S.aq = b.dataset.aq; render() });
    accionesPedido();
  }

  /* ---------- REPORTE MENSUAL (todo sale de los pedidos que cargó cada negocio) ---------- */
  function vReporte() {
    const ahora = new Date(); if (!S.mes) S.mes = [ahora.getFullYear(), ahora.getMonth()];
    const [y, m] = S.mes, ant = m === 0 ? [y - 1, 11] : [y, m - 1];
    const vale = c => estadoDe(c) !== 'cancelado';
    const del = ([yy, mm]) => (DB.consultas || []).filter(c => { const d = new Date(c.creado); return vale(c) && d.getFullYear() === yy && d.getMonth() === mm });
    const C = del(S.mes), CA = del(ant);
    const tot = L => L.reduce((a, c) => a + (+c.total || 0), 0), cli = L => new Set(L.map(c => AG.normTel(c.whatsapp) || c.nombre)).size;
    const vari = (a, b) => b ? `<span class="${a >= b ? 'up' : 'down'}">${a >= b ? '▲' : '▼'} ${Math.abs(Math.round((a - b) / b * 100))}% vs ${MES[ant[1]]}</span>` : '<span class="mut">sin datos del mes anterior</span>';
    const K = [['Pedidos', C.length, CA.length, x => x], ['Total aproximado', tot(C), tot(CA), plata], ['Promedio por pedido', C.length ? tot(C) / C.length : 0, CA.length ? tot(CA) / CA.length : 0, plata], ['Clientes', cli(C), cli(CA), x => x]];
    const items = C.flatMap(c => (c.items || []).map(x => ({ ...x, c })));
    const top = Object.values(items.reduce((o, x) => { const k = x.nombre; o[k] = o[k] || { n: k, cant: 0, plata: 0 }; o[k].cant += x.cant || 1; o[k].plata += (x.precio || 0) * (x.cant || 1); return o }, {})).sort((a, b) => b.cant - a.cant).slice(0, 8);
    const porCat = Object.entries(items.reduce((o, x) => { const k = x.categoria || 'Otros'; o[k] = (o[k] || 0) + (x.precio || 0) * (x.cant || 1); return o }, {})).sort((a, b) => b[1] - a[1]);
    const porTipo = Object.entries(C.reduce((o, c) => { o[c.tipo || 'Consulta'] = (o[c.tipo || 'Consulta'] || 0) + 1; return o }, {})).sort((a, b) => b[1] - a[1]);
    const dias = [1, 2, 3, 4, 5, 6, 0].map(d => [DS[d], C.filter(c => new Date(c.creado).getDay() === d).length]);
    const entrega = C.filter(c => /env/i.test(c.entrega || '')).length;
    const clientes = Object.values(C.reduce((o, c) => { const k = AG.normTel(c.whatsapp) || c.nombre; o[k] = o[k] || { n: c.nombre, w: c.whatsapp, k: 0, p: 0 }; o[k].k++; o[k].p += +c.total || 0; return o }, {})).sort((a, b) => b.p - a.p).slice(0, 6);
    const max = (L, f) => Math.max(1, ...L.map(f));
    const barras = (L, f, lab, val) => `<ul class="bars">${L.map(x => `<li><span>${esc(lab(x))}</span><i style="--w:${Math.round(f(x) / max(L, f) * 100)}%"></i><b>${val(x)}</b></li>`).join('')}</ul>`;
    const resumen = [`Resumen de ${MES[m]} ${y} — ${nombre}`, `Pedidos: ${C.length} (${CA.length} en ${MES[ant[1]]})`, `Total aproximado: ${plata(tot(C))}`, top[0] ? `Lo más pedido: ${top.slice(0, 3).map(x => x.n).join(', ')}` : '', porCat[0] ? `Categoría que más vendió: ${porCat[0][0]}` : ''].filter(Boolean).join('\n');
    $('#view').innerHTML = cab('Reporte mensual', 'Se arma solo con los pedidos que te llegan. Sirve para saber qué reponer y qué se mueve.', `<div class="mesnav"><button class="btn gh xs" type="button" data-m="-1" aria-label="Mes anterior">←</button><b>${MES[m]} ${y}</b><button class="btn gh xs" type="button" data-m="1" aria-label="Mes siguiente">→</button></div>`) +
      `<div class="kpis">${K.map(([t, a, b, f]) => `<div class="kpi card"><span class="mut sm">${t}</span><b>${f(a)}</b>${vari(a, b)}</div>`).join('')}</div>
      ${!C.length ? '<div class="empty card"><p><b>Todavía no hay pedidos este mes.</b></p><p class="mut sm">Cuando lleguen pedidos desde la página, el reporte se completa solo.</p></div>' : `<div class="grid2">
        <div class="card"><h3>Lo más pedido</h3>${top.length ? barras(top, x => x.cant, x => x.n, x => x.cant + ' u.') : '<p class="mut sm">Sin productos.</p>'}</div>
        <div class="card"><h3>Por categoría</h3>${porCat.length ? barras(porCat, x => x[1], x => x[0], x => plata(x[1])) : '<p class="mut sm">Sin datos.</p>'}</div>
        <div class="card"><h3>Qué días te piden más</h3>${barras(dias, x => x[1], x => x[0], x => x[1])}</div>
        <div class="card"><h3>Tipo de pedido</h3>${barras(porTipo, x => x[1], x => x[0], x => x[1])}<p class="mut sm">Con envío: ${entrega} · Retiran en el local: ${C.length - entrega}</p></div>
        <div class="card wide"><h3>Clientes que más compraron</h3><ul class="clis">${clientes.map(c => `<li><b>${esc(c.n || 'Sin nombre')}</b><span class="mut sm">${c.k} pedido${c.k > 1 ? 's' : ''} · ${plata(c.p)}</span>${waLink(c.w) ? `<a class="btn wa xs" href="${esc(waLink(c.w, `Hola ${String(c.n || '').split(' ')[0]}! Gracias por comprar en ${nombre}.`))}" target="_blank" rel="noopener">${ic('wa')}Escribirle</a>` : ''}</li>`).join('')}</ul></div></div>`}
      <div class="acts fin"><a class="btn wa" href="${esc(waLink(D.whatsapp, resumen) || '#')}" target="_blank" rel="noopener">${ic('wa')}Mandarme el resumen</a><button class="btn gh" type="button" id="csv">Descargar para Excel</button></div>`;
    $$('[data-m]').forEach(b => b.onclick = () => { let [yy, mm] = S.mes; mm += +b.dataset.m; if (mm < 0) { mm = 11; yy-- } if (mm > 11) { mm = 0; yy++ } S.mes = [yy, mm]; render() });
    $('#csv').onclick = () => {
      const filas = [['Fecha', 'Tipo', 'Cliente', 'WhatsApp', 'Detalle', 'Entrega', 'Total', 'Estado'], ...C.map(c => [new Date(c.creado).toLocaleString('es-AR'), c.tipo, c.nombre, c.whatsapp, (c.detalle || []).join(' | '), c.entrega || '', c.total || '', EST[estadoDe(c)]])];
      const txt = '﻿' + filas.map(f => f.map(x => `"${String(x == null ? '' : x).replace(/"/g, '""')}"`).join(';')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv' })); a.download = `pedidos-${y}-${String(m + 1).padStart(2, '0')}.csv`; a.click(); window.__csv = txt;
    };
  }

  /* ---------- CONFIGURACIÓN ---------- */
  function vConfig() {
    const sub = [['negocio', 'Negocio'], ['horarios', 'Horario de atención'], ['contenido', 'Textos, fotos y secciones'], ['clave', 'Clave del panel']];
    $('#view').innerHTML = cab('Configuración', 'Los cambios se ven en la página al instante.') + `<div class="chips sub">${sub.map(([k, l]) => `<button class="chip ${S.cfg === k ? 'on' : ''}" type="button" data-cfg="${k}">${l}</button>`).join('')}</div><div id="cfg"></div>`;
    $$('[data-cfg]').forEach(b => b.onclick = () => { S.cfg = b.dataset.cfg; render() });
    ({ negocio: cfgNegocio, horarios: cfgHorarios, contenido: cfgContenido, clave: cfgClave })[S.cfg]();
  }
  function cfgNegocio() {
    const c = (DB.ajustes || {}).contenido || {};
    $('#cfg').innerHTML = `<div class="card"><div class="fgrid"><label class="fl"><span>WhatsApp donde te llegan los pedidos</span><input class="inp" id="nW" type="tel" value="${esc(D.whatsapp || '')}"></label>
      <label class="fl"><span>Dirección</span><input class="inp" id="nD" value="${esc(D.direccion || '')}"></label><label class="fl"><span>Instagram</span><input class="inp" id="nI" value="${esc((D.redes || {}).instagram || '')}"></label>
      <label class="fl"><span>Envíos a domicilio</span><select class="inp" id="nE"><option value="1" ${(D.envios || {}).envio !== false ? 'selected' : ''}>Sí, hago envíos</option><option value="0" ${(D.envios || {}).envio === false ? 'selected' : ''}>No, solo retiro</option></select></label></div>
      <div class="acts"><button class="btn" type="button" id="nG">${ic('ok')}Guardar</button></div></div>`;
    $('#nG').onclick = () => { DB.ajustes = DB.ajustes || {}; DB.ajustes.whatsapp = $('#nW').value.trim(); DB.ajustes.contenido = { ...c, direccion: $('#nD').value.trim(), redes: { ...(D.redes || {}), instagram: $('#nI').value.trim() }, envios: { ...(D.envios || {}), envio: $('#nE').value === '1' } }; if (guardar()) toast('Datos del negocio guardados') };
  }
  function cfgHorarios() {
    const H = JSON.parse(JSON.stringify(D.horarios || []));
    const pintar = () => { $('#cfg').innerHTML = `<div class="card"><p class="mut sm">Así se muestra el horario en la página.</p><div class="hrs">${H.map((h, i) => `<div class="hr"><input class="inp" data-h="${i}" data-k="0" value="${esc(h[0])}" aria-label="Días"><input class="inp" data-h="${i}" data-k="1" value="${esc(h[1])}" aria-label="Horario"><button class="btn gh xs ic" type="button" data-hq="${i}" aria-label="Quitar">${ic('x')}</button></div>`).join('')}</div>
      <div class="acts"><button class="btn gh" type="button" id="hA">${ic('mas')}Agregar fila</button><button class="btn" type="button" id="hG">${ic('ok')}Guardar</button></div></div>`;
      $$('[data-h]').forEach(x => x.oninput = () => H[+x.dataset.h][+x.dataset.k] = x.value);
      $$('[data-hq]').forEach(b => b.onclick = () => { H.splice(+b.dataset.hq, 1); pintar() });
      $('#hA').onclick = () => { H.push(['', '']); pintar() };
      $('#hG').onclick = () => { DB.ajustes = DB.ajustes || {}; DB.ajustes.horarios = H.filter(h => h[0] || h[1]); if (guardar()) toast('Horario guardado') };
    }; pintar();
  }
  function cfgContenido() {
    const solo = window.CONTENIDO_SOLO || ['portada'], skip = Object.keys(D).filter(k => !solo.includes(k));
    EditorContenido.crear({ cont: $('#cfg'), D, D0, skip, orden: solo,
      opciones: { 'productos.*.dibujo': () => (window.DIBUJOS || []).map(k => [k, k]), 'productos.*.categoria': () => cats().map(k => [k, k]), 'alquiler.*.dibujo': () => (window.DIBUJOS || []).map(k => [k, k]) },
      guardar: c => { DB.ajustes = DB.ajustes || {}; DB.ajustes.contenido = { ...(DB.ajustes.contenido || {}), ...c }; if (guardar()) toast('Página actualizada') },
      restaurar: () => { DB.ajustes = DB.ajustes || {}; DB.ajustes.contenido = {}; if (guardar()) { toast('Volvió a lo original'); render() } } });
  }
  function cfgClave() {
    $('#cfg').innerHTML = `<div class="card"><p class="mut sm">La clave para entrar a este panel.</p><div class="fgrid"><label class="fl"><span>Clave nueva</span><input class="inp" id="k1" type="password" inputmode="numeric"></label><label class="fl"><span>Repetila</span><input class="inp" id="k2" type="password" inputmode="numeric"></label></div><div class="acts"><button class="btn" type="button" id="kG">Cambiar clave</button></div></div>`;
    $('#kG').onclick = () => { const a = $('#k1').value.trim(); if (a.length < 4) return toast('Usá al menos 4 números'); if (a !== $('#k2').value.trim()) return toast('Las claves no coinciden'); DB.ajustes = DB.ajustes || {}; DB.ajustes.pin = a; if (guardar()) toast('Clave cambiada') };
  }

  let ok = false; try { ok = sessionStorage.getItem('panel-ok-' + AG.KEY) === '1' } catch (e) { }
  if (ok) iniciar(); else entrar();
  window.__panel = { S, render, recargar, get DB() { return DB } };
})();
