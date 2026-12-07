/* Plantilla "tatuajes" de Medida Web: arma la página con datos.js.
   Firmas: galería con filtro por estilo y por artista, y la consulta con una silueta del cuerpo (frente y espalda)
   donde se toca la zona, una regla para el tamaño y la idea. Sin pago online: va por WhatsApp. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const { D, esc, wa, nombre, mapa, ig, colores, estado, foto } = Local;
  colores({ fondo: '--bg', texto: '--ink', acento: '--acc' });
  const N = D.negocio || {}, P = D.portada || {}, AR = D.artistas || [], TR = D.trabajos || [], PR = D.precios || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  document.title = (D.seo || {}).titulo || nombre;
  const est = estado(), ESTILOS = (D.estilos && D.estilos.length) ? D.estilos : [...new Set(AR.flatMap(a => a.estilos || []).concat(TR.map(t => t.estilo)))];
  /* ---------- silueta realista: cuerpo + zonas separadas por lado (los nombres salen de datos.zonas) ---------- */
  const ZL = (D.zonas || []).map(String);
  const nrm = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const BASES = ['antebrazo', 'brazo', 'hombro', 'pecho', 'costilla', 'abdomen', 'espalda alta', 'espalda baja', 'nuca', 'mano', 'muslo', 'pantorrilla', 'tobillo', 'cuello', 'omoplato'];
  const clave = z => { const n = nrm(z); const b = BASES.find(x => n.includes(x)) || (n.includes('espalda') ? 'espalda alta' : null); const l = /izq/.test(n) ? 'i' : /der/.test(n) ? 'd' : ''; return b ? { b, l } : null };
  const espejo = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${+(200 - x).toFixed(1)} ${y}`);
  /* formas del lado izquierdo del dibujo (x < 100) */
  const F = {
    torso: 'M 88 63 C 80 67 70 69 65 76 C 61 83 63 93 68 101 C 71 116 74 132 76 150 C 76 164 71 178 70 194 C 70 202 72 208 74 213 L 126 213 C 128 208 130 202 130 194 C 129 178 124 164 124 150 C 126 132 129 116 132 101 C 137 93 139 83 135 76 C 130 69 120 67 112 63 Z',
    cuello: 'M 91 50 C 92 56 92 60 88 64 L 112 64 C 108 60 108 56 109 50 Z',
    brazo: 'M 66 77 C 58 79 54 88 53 98 C 51 114 51 132 52 150 L 65 150 C 66 133 68 117 70 104 C 71 93 71 83 66 77 Z',
    hombro: 'M 58 80 C 62 74 72 72 79 75 C 78 84 73 92 64 96 C 57 95 55 86 58 80 Z',
    antebrazo: 'M 52 152 C 50 170 47 190 46 210 L 57 212 C 59 194 62 172 65 152 Z',
    mano: 'M 46 212 C 42 220 40 232 43 244 C 46 249 52 249 54 243 C 56 233 57 222 57 213 Z',
    muslo: 'M 74 211 C 72 237 74 263 78 290 L 98 290 C 99 264 100 238 100 213 Z',
    pantorrilla: 'M 78 292 C 75 316 77 344 80 372 L 94 372 C 96 344 99 316 98 292 Z',
    tobillo: 'M 80 374 L 80 391 C 75 397 75 404 82 406 L 96 406 C 98 400 96 392 94 386 L 94 374 Z',
    pecho: 'M 68 82 C 80 75 120 75 132 82 L 131 108 C 117 116 83 116 69 108 Z',
    costilla: 'M 69 110 C 78 114 88 116 99 117 L 99 150 L 76 150 C 74 136 72 122 69 110 Z',
    abdomen: 'M 77 151 L 123 151 C 124 168 128 186 128 206 L 72 206 C 72 186 76 168 77 151 Z',
    'espalda alta': 'M 67 80 C 80 73 120 73 133 80 L 130 128 L 70 128 Z',
    'espalda baja': 'M 71 130 L 129 130 C 126 156 128 182 129 206 L 71 206 C 72 182 74 156 71 130 Z',
    omoplato: 'M 74 88 C 82 86 92 88 96 94 L 94 118 C 86 120 78 116 74 110 Z',
    nuca: 'M 91 50 C 92 56 92 60 88 64 L 112 64 C 108 60 108 56 109 50 Z'
  };
  const PARES = ['brazo', 'hombro', 'antebrazo', 'mano', 'muslo', 'pantorrilla', 'tobillo', 'costilla', 'omoplato'];
  /* qué zona de datos corresponde a cada forma (b + lado). En el frente, el lado izquierdo del dibujo es el derecho de la persona */
  const zonaDe = (b, ladoPersona) => ZL.find(z => { const c = clave(z); return c && c.b === b && (!c.l || c.l === ladoPersona) });
  const forma = (b, d, ladoPersona) => { const z = zonaDe(b, ladoPersona); return z ? `<path class="zona" d="${d}" data-z="${esc(z)}"><title>${esc(z)}</title></path>` : '' };
  const vistaSVG = frente => {
    const piel = ['torso', 'brazo', 'antebrazo', 'mano', 'muslo', 'pantorrilla', 'tobillo'].map(k => PARES.includes(k) ? `<path d="${F[k]}"/><path d="${espejo(F[k])}"/>` : `<path d="${F[k]}"/>`).join('');
    const izqD = frente ? 'd' : 'i', derD = frente ? 'i' : 'd';
    const tronco = frente ? ['pecho', 'costilla', 'abdomen', 'cuello'] : ['espalda alta', 'espalda baja', 'omoplato', 'nuca'];
    const zs = ['hombro', 'brazo', 'antebrazo', 'mano', 'muslo', 'pantorrilla', 'tobillo'].concat(tronco).map(b => PARES.includes(b) ? forma(b, F[b], izqD) + forma(b, espejo(F[b]), derD) : forma(b, F[b], '')).join('');
    const detalle = frente
      ? 'M 80 72 C 88 76 94 76 99 74 M 120 72 C 112 76 106 76 101 74 M 74 104 C 84 112 94 112 99 108 M 126 104 C 116 112 106 112 101 108 M 100 116 L 100 196 M 88 136 C 94 138 106 138 112 136 M 89 156 C 94 158 106 158 111 156 M 90 176 C 95 178 105 178 110 176 M 84 300 C 88 304 92 304 95 300 M 116 300 C 112 304 108 304 105 300'
      : 'M 100 64 L 100 206 M 78 92 C 84 104 90 112 96 116 M 122 92 C 116 104 110 112 104 116 M 84 196 C 92 202 108 202 116 196 M 100 206 L 100 213 M 84 284 C 88 288 92 288 95 284 M 116 284 C 112 288 108 288 105 284';
    return `<g class="cuerpo">${piel}<ellipse cx="100" cy="31" rx="17" ry="21"/><path d="${F.cuello}"/></g>
      <g class="zonas">${zs}</g><path class="detalle" d="${detalle}"/>${frente ? '' : '<path class="detalle" d="M 86 20 C 92 14 108 14 114 20"/>'}`;
  };
  const Z = new Set(ZL);
  /* lista de zonas agrupada por parte del cuerpo */
  const GR = [['Brazos y manos', ['antebrazo', 'brazo', 'hombro', 'mano']], ['Pecho y torso', ['pecho', 'costilla', 'abdomen', 'cuello']], ['Espalda', ['espalda alta', 'espalda baja', 'omoplato', 'nuca']], ['Piernas', ['muslo', 'pantorrilla', 'tobillo']]];
  const GRUPOS = GR.map(([g, bs]) => [g, ZL.filter(z => { const c = clave(z); return c && bs.includes(c.b) })]);
  const otras = ZL.filter(z => !GRUPOS.some(([, L]) => L.includes(z))); if (otras.length) GRUPOS.push(['Otras', otras]);
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a>${est ? `<p class="estado ${est.abierto ? 'si' : 'no'}">${esc(est.txt)}</p>` : ''}<a class="lnk" href="#consulta">Consultar</a></div></header>
<main id="top">
<section class="hero"><div class="hero-f ph" data-paralaje-img="0.12">${foto(P.foto, P.fotoTexto, true)}</div>
  <div class="wrap hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1><div class="hero-pie">${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}<a class="btn" href="#consulta">Armar mi consulta</a></div></div></section>

<section class="sec" id="trabajos"><div class="wrap">
  <div class="tr-cab"><h2 data-revela>Trabajos</h2><div class="filtros"><div class="chips" role="group" aria-label="Estilo"><button type="button" data-f="" aria-pressed="true">Todos</button>${ESTILOS.map(e => `<button type="button" data-f="${esc(e)}" aria-pressed="false">${esc(e)}</button>`).join('')}</div>${AR.length > 1 ? `<div class="chips" role="group" aria-label="Tatuador">${AR.map(a => `<button type="button" data-ver="${esc(a.nombre)}" aria-pressed="false">${esc(a.nombre)}</button>`).join('')}</div>` : ''}</div></div>
  <div class="grilla" id="grilla">${TR.map((t, i) => `<figure class="tr" data-i="${i}" data-estilo="${esc(t.estilo)}" data-artista="${esc(t.artista)}" tabindex="0" role="button" aria-label="Ver ${esc(t.estilo)} de ${esc(t.artista)} en grande"><div class="ph">${foto(t.foto, `Tatuaje ${t.estilo} de ${t.artista}`)}</div><figcaption><span>${esc(t.estilo)}</span><b>${esc(t.artista)}</b></figcaption></figure>`).join('')}</div>
  <p class="vacio" id="vacio" hidden>Todavía no subimos trabajos de ese estilo.</p>
</div></section>


<section class="sec consulta" id="consulta"><div class="wrap cs-g">
  <div class="cs-cuerpo"><div class="cs-lista"><div class="vista" role="group" aria-label="Vista"><button type="button" data-v="frente" aria-pressed="true">Frente</button><button type="button" data-v="espalda" aria-pressed="false">Espalda</button></div>
    <div class="zonas-l" role="group" aria-label="Zonas">${GRUPOS.map(([g, L]) => L.length ? `<p class="zg">${g}</p>${L.map(z => `<button type="button" data-z="${esc(z)}" aria-pressed="false"><i aria-hidden="true"></i>${esc(z)}</button>`).join('')}` : '').join('')}</div></div>
    <div class="cs-sil">
    <svg class="silueta" viewBox="20 6 160 404" role="group" aria-label="Silueta: tocá la zona"><defs><linearGradient id="pielG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="pg1"/><stop offset=".5" class="pg2"/><stop offset="1" class="pg1"/></linearGradient></defs><g id="sFrente">${vistaSVG(true)}</g><g id="sEspalda" hidden>${vistaSVG(false)}</g></svg>
    <p class="lado-nota">Frente: tu derecha queda a la izquierda del dibujo.</p>
    </div></div>
  <div class="cs-f">
    <h2 data-revela>Tu próximo tatuaje</h2>
    <p class="mut">Tocá una o varias zonas en el cuerpo (o en la lista) y contanos tu idea. El tamaño y el estilo los vemos juntos con tus fotos de referencia.</p>
    <div class="elegida" id="zTxt">Zonas: <b>todavía no elegiste</b></div>
    <div class="campo"><label for="art">¿Con alguien en especial?</label><select id="art"><option value="">Quien esté libre</option>${AR.map(a => `<option>${esc(a.nombre)}</option>`).join('')}</select></div>
    <div class="campo"><label for="idea">Tu idea</label><textarea id="idea" rows="3" placeholder="Ej: una rama de olivo fina que siga la línea del antebrazo"></textarea></div>
    <div id="refs"></div>
    <div class="dos-c"><div class="campo"><label for="cn">Tu nombre</label><input id="cn" autocomplete="name"></div><div class="campo"><label for="ct">Tu WhatsApp</label><input id="ct" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div></div>
    <a class="btn" id="cWa" target="_blank" rel="noopener" href="#" aria-disabled="true">Elegí la zona</a>
    <p class="aviso">Te respondemos con presupuesto y fechas libres. Desde el celular, las fotos se mandan junto con el mensaje.</p>
  </div>
</div></section>

<section class="sec precios"><div class="wrap pc-g">
  <div><h2 data-revela>Precios</h2>${PR.minimo ? `<p class="grande">${esc(PR.minimo)}</p>` : ''}${PR.texto ? `<p class="mut">${esc(PR.texto)}</p>` : ''}</div>
</div></section>
</main>
<footer class="pie"><div class="wrap pie-g"><div><p class="pie-nom" data-estira>${esc(N.logoTexto || nombre)}</p></div>
  <div class="pie-d">${D.direccion ? `<p>${esc(D.direccion)}</p>` : ''}${(D.horarios || []).map(h => `<p><span>${esc(h[0])}</span> ${esc(h[1])}</p>`).join('')}
    <p class="pie-a">${mapa ? `<a class="lnk" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}<a class="lnk" href="${wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a></p></div></div></footer>`;

  /* ---------- galería ---------- */
  const fg = { e: '', a: '' };
  function filtrar() { let n = 0; $$('.tr').forEach(t => { const v = (!fg.e || t.dataset.estilo === fg.e) && (!fg.a || t.dataset.artista === fg.a); t.hidden = !v; if (v) n++ }); $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === fg.e && !fg.a)); $$('[data-ver]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ver === fg.a)); $('#vacio').hidden = !!n }
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-f]'), v = e.target.closest('[data-ver]');
    if (f) { fg.e = f.dataset.f; fg.a = ''; filtrar() }
    if (v) { fg.a = fg.a === v.dataset.ver ? '' : v.dataset.ver; fg.e = ''; filtrar() }
    const t = e.target.closest('.tr'); if (t) abrirTrabajo(t)
  });

  function abrirTrabajo(el) {
    const vis = $$('.tr:not([hidden])'), items = vis.map(f => { const t = TR[+f.dataset.i], a = AR.find(x => x.nombre === t.artista) || {};
      return { foto: String(t.foto).replace(/w=\d+/, 'w=1400'), titulo: t.estilo, sub: 'Por ' + t.artista, ig: a.instagram, accionTxt: 'Quiero algo así', accion: () => { if (a.nombre) $('#art').value = a.nombre; const idea = $('#idea'); if (!idea.value.trim()) idea.value = `Algo en estilo ${t.estilo}, como uno de los trabajos de ${t.artista}.`; pintar(); $('#consulta').scrollIntoView({ behavior: 'smooth' }) } } });
    TatuExtras.visor(items, vis.indexOf(el));
  }
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tr')) abrirTrabajo(e.target) });

  /* ---------- consulta ---------- */
  const st = { z: [] };
  const REF = TatuExtras.referencias($('#refs'));
  function pintar() {
    $$('[data-z]').forEach(el => { const on = st.z.includes(el.dataset.z); el.classList.toggle('on', on); if (el.tagName === 'BUTTON') el.setAttribute('aria-pressed', on) });
    $('#zTxt').innerHTML = `${st.z.length > 1 ? 'Zonas' : 'Zona'}: <b>${st.z.length ? st.z.map(esc).join(', ') : 'todavía no elegiste'}</b>`;
    const nm = $('#cn').value.trim(), b = $('#cWa'), tel = $('#ct').value.replace(/\D/g, ''), falta = !st.z.length ? 'Elegí la zona' : nm.length < 2 ? 'Completá tu nombre' : tel.length < 8 ? 'Completá tu WhatsApp' : '';
    b.setAttribute('aria-disabled', !!falta); b.textContent = falta || 'Pedir presupuesto por WhatsApp';
    const msg = [`Hola ${nombre}! Quiero presupuesto para un tatuaje:`, '', `• ${st.z.length > 1 ? 'Zonas' : 'Zona'}: ${st.z.join(', ')}`, $('#art').value ? `• Con: ${$('#art').value}` : null, $('#idea').value.trim() ? `• Idea: ${$('#idea').value.trim()}` : null, `• Nombre: ${nm}`, REF.fotos().length ? `• Fotos de referencia: ${REF.fotos().length} (te las mando por acá)` : null, '', '¿Qué fecha tienen? ¡Gracias!'].filter(Boolean).join('\n');
    b.href = falta ? '#' : wa(msg); if (!falta) window.__ultimaConsulta = { msg };
  }
  const verVista = k => { $$('[data-v]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === k)); $('#sFrente').toggleAttribute('hidden', k !== 'frente'); $('#sEspalda').toggleAttribute('hidden', k === 'frente') };
  const cs = $('#consulta');
  cs.addEventListener('click', e => {
    const z = e.target.closest('[data-z]'), v = e.target.closest('[data-v]');
    if (z) { const n = z.dataset.z, k = st.z.indexOf(n); if (k >= 0) st.z.splice(k, 1); else st.z.push(n); const fr = $(`#sFrente [data-z="${CSS.escape(n)}"]`), es = $(`#sEspalda [data-z="${CSS.escape(n)}"]`); if (k < 0 && z.tagName === 'BUTTON' && (fr || es)) verVista(fr ? 'frente' : 'espalda'); pintar() }
    if (v) verVista(v.dataset.v)
    const w = e.target.closest('#cWa'); if (w && w.getAttribute('aria-disabled') === 'true') e.preventDefault();
    else if (w) { /* queda en el panel (Hoy → Consultas nuevas) con las fotos; en el celu se comparten por WhatsApp */
      TatuExtras.guardarConsulta({ tipo: 'Presupuesto', nombre: $('#cn').value.trim(), whatsapp: $('#ct').value.trim(), detalle: [`Zonas: ${st.z.join(', ')}`, $('#art').value ? `Con: ${$('#art').value}` : '', $('#idea').value.trim() ? `Idea: ${$('#idea').value.trim()}` : ''].filter(Boolean), refs: REF.fotos() });
      if (REF.archivos().length && navigator.canShare && navigator.canShare({ files: REF.archivos() })) { e.preventDefault(); TatuExtras.compartir(REF.archivos(), (window.__ultimaConsulta || {}).msg || '') } }
  });
  cs.addEventListener('input', pintar); cs.addEventListener('change', pintar);
  filtrar(); pintar(); TatuExtras.ponerInfo();
  window.__tinta = { st, fg };
})();
