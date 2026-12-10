/* Editor de contenido de Medida Web.
   Arma solo un formulario con TODO lo que hay en datos.js (textos, fotos, precios, listas, colores)
   para que el negocio cambie su página sin tocar código. Lo usan los paneles admin/ de las plantillas.
   Guarda los cambios como "ajustes.contenido" (por sección) y la página los aplica arriba de datos.js.
   Uso: EditorContenido.crear({ cont, D, D0, skip, guardar(contenido), restaurar() }) */
window.EditorContenido = (() => {
  const ROT = {
    wod: 'Entrenamiento del día', wodTitulo: 'Título del entrenamiento', wodNota: 'Aclaración del entrenamiento', sesion: 'La clase en bloques', minutos: 'Minutos', principal: 'Acá van los ejercicios del día', llevarTitulo: 'Título de qué traer', llevar: 'Qué traer', salaLibre: 'Sala libre', pistaTitulo: 'Título de la pista', horario: 'Horario', lineas: 'Renglones', planesTitulo: 'Título de planes', clasesTitulo: 'Título de la grilla', profesTitulo: 'Título de profes', pruebaTitulo: 'Clase de prueba', porSemana: 'Veces por semana', incluye: 'Qué incluye', cinta: 'Frase que gira', recorrido: 'Tu recorrido', nota: 'Nota', paso: 'Paso', carnet: 'Carnet',
    productos: 'Productos de la tienda', categorias: 'Categorías de la tienda', categoria: 'Categoría', dibujo: 'Dibujo (si no hay foto)', talles: 'Talles (S, M, L…)', porTalle: 'Precio por talle (vacío = mismo precio)', porTamano: 'Precio por tamaño de perro', agotado: 'Sin stock por ahora', marca: 'Marca', tamanos: 'Tamaños de perro', especies: 'Mascotas', galeria: 'Fotos de la galería', galeriaTitulo: 'Título de la galería', envios: 'Envíos y retiro', tiendaTitulo: 'Título de la tienda', tiendaTexto: 'Texto de la tienda', medidas: 'Cómo medir', accesorios: 'Accesorios para medir', despues: 'Para después del baño', 
    negocio: 'Nombre y logo', seo: 'Google y redes', colores: 'Colores', portada: 'Portada', artistas: 'Tatuadores (nombre, Instagram, estilos)', preguntas: 'Preguntas frecuentes', opiniones: 'Opiniones', precioAviso: 'Aviso de precio orientativo', trabajosTitulo: 'Título de trabajos', estrellas: 'Estrellas', tatuado: 'Ya tatuado', instagram: 'Instagram', referencia: 'Referencia de tamaño', icono: 'Dibujo', trabajos: 'Trabajos',
    zonas: 'Zonas del cuerpo', precios: 'Precios', cuidados: 'Cuidados después de tatuarse', pasos: 'Cómo trabajamos', ocasiones: 'Estilos para elegir',
    vehiculos: 'Zonas de la tabla de precios', servicios: 'Servicios y precios', fotos: 'Fotos', carta: 'Lo que hacemos', cartaTitulo: 'Título de la sección', extras: 'Para sumar', cinta: 'Frase que gira',
    entrega: 'Texto del estudio', horarios: 'Horarios (texto)', semana: 'Horario de cada día', redes: 'Redes', whatsapp: 'WhatsApp', direccion: 'Dirección',
    mapa: 'Link de Google Maps (opcional)', reserva: 'Textos de la reserva', estilosFiltro: 'Filtros de estilos', titulo: 'Título', texto: 'Texto', foto: 'Foto',
    fotoTexto: 'Qué se ve en la foto (para Google)', nombre: 'Nombre', estilos: 'Estilos (filtros de trabajos)', estilo: 'Estilo', artista: 'Quién lo hizo', precio: 'Precio', duracion: 'Duración',
    detalle: 'Detalle', lista: 'Lista', boton: 'Texto del botón', minimo: 'Precio mínimo', logoTexto: 'Logo (texto)', logoImagen: 'Logo (imagen)', rubro: 'Rubro',
    zona: 'Barrio', descripcion: 'Descripción', imagen: 'Imagen al compartir', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', fondo: 'Fondo',
    tarjeta: 'Tarjetas', suave: 'Texto suave', acento: 'Color principal', oscuro: 'Oscuro', etiqueta: 'Etiqueta', aviso: 'Aviso', mensajeFinal: 'Final del mensaje de WhatsApp',
    personas: 'Orden en el contador', destacado: 'Destacado', porVehiculo: 'Precio por zona', sitio: 'Dirección web', lun: 'Lunes', mar: 'Martes', mie: 'Miércoles',
    jue: 'Jueves', vie: 'Viernes', sab: 'Sábado', dom: 'Domingo', lateral: 'Texto al costado', sobre: 'Texto chico arriba'
  };
  const TUPLAS = { preguntas: ['Pregunta', 'Respuesta'], 'pasos.lista': ['Paso', 'Explicación'], horarios: ['Días', 'Horario'], vehiculos: ['Zona', 'Dibujo'] };
  const AYUDA = {
    semana: 'Formato 12:00-20:00. Vacío = cerrado.', personas: 'Número del escalón: 1 es el más chico.',
    porVehiculo: 'Dejá vacío si esa zona no se hace en este estilo.', porTamano: 'Dejá vacío si ese tamaño no se atiende.', porTalle: 'Dejá vacío si cuesta lo mismo en todos los talles.', dibujo: 'Se usa cuando el producto no tiene foto.', 'pasos.fotos': 'Fotos que acompañan los pasos.', colores: 'Tocá el color para cambiarlo.'
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rot = k => ROT[k] || String(k).replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e };
  const esFotoK = k => /^(foto|imagen|logoImagen|video)$/.test(k);
  const esFotoV = v => typeof v === 'string' && /^data:image|images\.unsplash\.com|\.(jpe?g|png|webp|avif|gif)(\?|$)/i.test(v);
  const src = u => !u ? '' : /^(data:|https?:)/.test(u) ? u : '../' + u;
  const gen = p => p.map(x => typeof x === 'number' ? '*' : x).join('.');
  function leerFoto(file, max = 1200) {
    return new Promise((ok, no) => {
      if (!file || !/^image\//.test(file.type)) return no(new Error('No es una imagen'));
      const fr = new FileReader();
      fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .82)) }; im.onerror = no; im.src = fr.result };
      fr.onerror = no; fr.readAsDataURL(file);
    });
  }
  const vacio = v => Array.isArray(v) ? (v.length && Array.isArray(v[0]) ? [] : []) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, vacio(x)])) : typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : '';

  function crear(o) {
    const { cont, D, D0 = D, skip = [], guardar, restaurar, claves = {}, opciones = {}, orden } = o;
    const W = JSON.parse(JSON.stringify(D));
    const TEC = ['negocio', 'whatsapp', 'direccion', 'mapa', 'redes', 'semana', 'horarios', 'colores', 'seo'];
    const keys = orden ? orden.filter(k => W[k] != null && !skip.includes(k)) : Object.keys(W).filter(k => !skip.includes(k) && W[k] != null && typeof W[k] !== 'function').sort((a, b) => TEC.indexOf(a) - TEC.indexOf(b));
    if (!document.getElementById('ec-css')) document.head.appendChild(el('style', null, CSS)).id = 'ec-css';
    cont.innerHTML = '';
    const intro = el('div', 'card ec-intro', `<h2>Textos, fotos y secciones</h2><p class="mut sm">Todo lo que se ve en la página. Abrí una sección, cambiá lo que quieras y tocá <b>Guardar cambios</b>. Podés agregar, quitar y ordenar cada lista.</p>`);
    cont.appendChild(intro);
    keys.forEach(k => {
      const d = el('details', 'card ec-sec'); const s = el('summary', null, `<b>${esc(rot(k))}</b><span class="mut sm">${esc(resumen(W[k]))}</span>`);
      d.appendChild(s); const b = el('div', 'ec-body'); d.appendChild(b);
      if (AYUDA[k]) b.appendChild(el('p', 'mut sm ec-ay', esc(AYUDA[k])));
      nodo(b, W, k, [k]); cont.appendChild(d);
    });
    const bar = el('div', 'ec-bar', `<button class="btn gh" type="button" data-r>Volver a lo original</button><button class="btn" type="button" data-g>Guardar cambios</button>`);
    cont.appendChild(bar);
    bar.querySelector('[data-g]').onclick = () => {
      const c = {}; keys.forEach(k => { if (JSON.stringify(W[k]) !== JSON.stringify(D0[k])) c[k] = W[k] });
      guardar(c);
    };
    bar.querySelector('[data-r]').onclick = () => { if (confirm('¿Volver todos los textos y fotos a como estaban al principio?')) restaurar() };

    function resumen(v) { if (Array.isArray(v)) return v.length + (v.length === 1 ? ' elemento' : ' elementos'); if (v && typeof v === 'object') return ''; return String(v).slice(0, 60) }
    function campo(lbl, ctrl, ay) { const f = el('div', 'fl'); f.appendChild(el('label', null, esc(lbl))); f.appendChild(ctrl); if (ay) f.appendChild(el('small', 'mut ec-ay', esc(ay))); return f }
    function nodo(par, obj, key, path) {
      const v = obj[key], g = gen(path), lbl = typeof key === 'number' ? '' : rot(key);
      if (opciones[g]) { const s = el('select'); opciones[g]().forEach(([val, txt]) => s.appendChild(el('option', null, esc(txt))).value = val); s.value = v; s.onchange = () => obj[key] = s.value; return par.appendChild(campo(lbl, s)) }
      if (typeof v === 'string' && (esFotoK(key) || esFotoV(v) || /(^|\.)fotos\.\*$/.test(g))) return par.appendChild(foto(lbl || 'Foto', obj, key));
      if (typeof v === 'string' && /^#[0-9a-f]{3,8}$/i.test(v)) { const i = el('input'); i.type = 'color'; i.value = v.length === 4 ? '#' + [...v.slice(1)].map(c => c + c).join('') : v.slice(0, 7); i.oninput = () => obj[key] = i.value; return par.appendChild(campo(lbl, i)) }
      if (typeof v === 'string') { const t = v.length > 70 || /texto|descripcion|detalle/i.test(key) ? el('textarea') : el('input'); if (t.tagName === 'TEXTAREA') t.rows = Math.min(5, Math.ceil(v.length / 60) + 1); t.value = v; t.oninput = () => obj[key] = t.value; return par.appendChild(campo(lbl, t, AYUDA[g])) }
      if (typeof v === 'number') { const i = el('input'); i.type = 'number'; i.inputMode = 'numeric'; i.value = v; i.oninput = () => { if (i.value === '') delete obj[key]; else obj[key] = +i.value }; return par.appendChild(campo(lbl, i, AYUDA[g])) }
      if (typeof v === 'boolean') { const w = el('label', 'ec-chk'); const i = el('input'); i.type = 'checkbox'; i.checked = v; i.onchange = () => obj[key] = i.checked; w.append(i, document.createTextNode(' ' + lbl)); return par.appendChild(w) }
      if (Array.isArray(v)) return lista(par, obj, key, path);
      if (v && typeof v === 'object') {
        if (claves[g]) claves[g]().forEach(c => { if (!(c in v)) v[c] = '' });
        const fs = el('fieldset', path.length > 1 ? 'ec-fs' : 'ec-fs ec-raiz'); if (lbl && path.length > 1) fs.appendChild(el('legend', null, esc(lbl))); if (AYUDA[key] && typeof key !== 'number') fs.appendChild(el('p', 'mut sm ec-ay', esc(AYUDA[key])));
        const grid = el('div', 'ec-grid'); fs.appendChild(grid);
        const keysO = claves[g] ? claves[g]() : Object.keys(v);
        keysO.forEach(k => { if (typeof v[k] === 'function') return; if (claves[g]) { const i = el('input'); i.type = 'number'; i.value = v[k] === '' || v[k] == null ? '' : v[k]; i.placeholder = '—'; i.oninput = () => { if (i.value === '') delete v[k]; else v[k] = +i.value }; grid.appendChild(campo(k, i)) } else nodo(grid, v, k, path.concat(k)) });
        return par.appendChild(fs);
      }
    }
    function foto(lbl, obj, key) {
      const f = el('div', 'fl ec-foto');
      f.innerHTML = `<label>${esc(lbl)}</label><div class="ec-fr"><span class="ec-prev">${obj[key] ? `<img src="${esc(src(obj[key]))}" alt="">` : '<i>Sin foto</i>'}</span><div class="ec-fb"><label class="btn gh xs">Cambiar foto<input type="file" accept="image/*" hidden></label><input class="inp ec-url" placeholder="o pegá un link de foto" value="${/^data:/.test(obj[key]) ? '' : esc(obj[key])}"></div></div>`;
      const pv = f.querySelector('.ec-prev'), put = u => { obj[key] = u; pv.innerHTML = u ? `<img src="${esc(src(u))}" alt="">` : '<i>Sin foto</i>' };
      f.querySelector('input[type=file]').onchange = async e => { try { put(await leerFoto(e.target.files[0])); f.querySelector('.ec-url').value = '' } catch (er) { alert('No se pudo leer esa imagen') } };
      f.querySelector('.ec-url').oninput = e => put(e.target.value.trim());
      return f;
    }
    function lista(par, obj, key, path) {
      const box = el('div', 'ec-lista'); par.appendChild(box);
      const lbl = typeof key === 'number' ? '' : rot(key), g = gen(path);
      const pintar = () => {
        const L = obj[key]; box.innerHTML = '';
        if (lbl && path.length > 1) box.appendChild(el('p', 'ec-lt', esc(lbl)));
        if (AYUDA[g]) box.appendChild(el('p', 'mut sm ec-ay', esc(AYUDA[g])));
        const tupla = TUPLAS[g] || (L.length && Array.isArray(L[0]) ? L[0].map((_, i) => 'Dato ' + (i + 1)) : null);
        const plano = !tupla && !(L.length && typeof L[0] === 'object');
        L.forEach((it, i) => {
          const fila = el('div', plano ? 'ec-it ec-plano' : 'ec-it');
          const cab = el('div', 'ec-ic', `<b>${esc(nombreDe(it, i))}</b><span class="ec-ac"><button type="button" class="ico" data-u title="Subir" aria-label="Subir">↑</button><button type="button" class="ico" data-d title="Bajar" aria-label="Bajar">↓</button><button type="button" class="ico ec-x" data-x title="Quitar" aria-label="Quitar">×</button></span>`);
          const cuerpo = el('div', 'ec-grid');
          if (tupla) tupla.forEach((t, j) => { if (opciones[g + '.*.' + j]) nodo(cuerpo, it, j, path.concat(i, j)); else { const x = el(String(it[j] || '').length > 60 ? 'textarea' : 'input'); x.value = it[j] == null ? '' : it[j]; x.oninput = () => it[j] = x.value; cuerpo.appendChild(campo(t, x)) } });
          else if (plano) nodo(cuerpo, L, i, path.concat(i));
          else Object.keys(it).forEach(k => nodo(cuerpo, it, k, path.concat(i, k)));
          if (plano) { fila.append(cuerpo, cab.querySelector('.ec-ac')) } else fila.append(cab, cuerpo);
          fila.querySelector('[data-u]').onclick = () => { if (i) { [L[i - 1], L[i]] = [L[i], L[i - 1]]; pintar() } };
          fila.querySelector('[data-d]').onclick = () => { if (i < L.length - 1) { [L[i + 1], L[i]] = [L[i], L[i + 1]]; pintar() } };
          fila.querySelector('[data-x]').onclick = () => { L.splice(i, 1); pintar() };
          box.appendChild(fila);
        });
        const add = el('button', 'btn gh xs ec-add', '+ Agregar'); add.type = 'button';
        add.onclick = () => { const m = L[0]; L.push(m == null ? '' : Array.isArray(m) ? m.map(x => typeof x === 'string' ? '' : x) : typeof m === 'object' ? vacio(m) : typeof m === 'number' ? 0 : ''); pintar(); const ult = box.querySelectorAll('.ec-it'); const u = ult[ult.length - 1]; if (u) { const f = u.querySelector('input,textarea'); f && f.focus() } };
        box.appendChild(add);
      };
      pintar();
    }
    function nombreDe(it, i) { if (Array.isArray(it)) return it[0] || 'Nuevo'; if (it && typeof it === 'object') return it.nombre || it.titulo || it.estilo || it.texto || 'Elemento ' + (i + 1); return '' }
  }
  const CSS = `.ec-intro{margin-bottom:14px}.ec-sec{margin-bottom:10px;padding:0}.ec-sec>summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:12px;align-items:center;padding:16px 20px}.ec-sec>summary::-webkit-details-marker{display:none}.ec-sec>summary::after{content:'+';font-size:1.3rem;line-height:1;opacity:.6}.ec-sec[open]>summary::after{content:'−'}.ec-sec>summary span{margin-left:auto;text-align:right;max-width:50%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ec-body{padding:0 20px 20px;display:grid;gap:12px}.ec-grid>.ec-lista,.ec-grid>.ec-fs,.ec-grid>.ec-foto{grid-column:1/-1}.ec-it .ec-grid>.ec-foto{grid-column:auto}.ec-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px 14px;align-items:start}.ec-fs{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0}.ec-raiz{border:0;padding:0}.ec-fs legend{font-weight:600;font-size:.84rem;padding:0 6px}
.fl label{display:block;font-size:.8rem;font-weight:500;margin-bottom:4px;color:var(--mut)}.fl input[type=color]{height:44px;padding:4px;cursor:pointer}.ec-ay{margin:2px 0 0;display:block}.ec-chk{display:flex;gap:8px;align-items:center;font-size:.9rem}
.ec-lista{display:grid;gap:8px}.ec-lt{margin:6px 0 0;font-weight:600;font-size:.84rem}.ec-it{border:1px solid var(--line);border-radius:14px;padding:10px 12px;background:color-mix(in srgb,var(--card) 70%,transparent)}.ec-it.ec-plano{display:flex;gap:8px;align-items:end;padding:8px 10px}.ec-it.ec-plano .ec-grid{flex:1;grid-template-columns:1fr}
.ec-ic{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.ec-ic b{font-size:.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ec-ac{display:flex;gap:4px;flex:none}.ec-ac .ico{width:32px;height:32px;font-size:.95rem}.ec-x:hover{color:var(--bad,#a8473f)}.ec-add{justify-self:start}
.ec-fr{display:flex;gap:12px;align-items:center}.ec-prev{width:84px;height:64px;flex:none;border-radius:10px;overflow:hidden;background:var(--tint);display:grid;place-items:center;font-size:.75rem;color:var(--mut)}.ec-prev img{width:100%;height:100%;object-fit:cover}.ec-fb{display:grid;gap:6px;flex:1;min-width:0}.ec-fb .btn{justify-self:start}.ec-url{font-size:.8rem;padding:8px 10px}
.ec-bar{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom));z-index:5;display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;padding:12px;margin-top:14px;border-radius:16px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(8px)}@media(min-width:900px){.ec-bar{bottom:12px}}`;
  return { crear, leerFoto };
})();
