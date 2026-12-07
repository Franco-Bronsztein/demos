/* Plantilla "hamburgueseria-noche" de Medida Web: arma la página con datos.js.
   Firmas: una cinta curva que gira con la frase del local y la carta como lista de nombres grandes:
   al pasar el mouse aparece la foto siguiendo al cursor (en el celular, al tocar se abre con la foto).
   Sin pago online: la consulta va por WhatsApp. No hace falta tocar este archivo. */
(() => {
  document.documentElement.classList.add('js');
  const { D, esc, plata, wa, nombre, mapa, ig, colores, estado, consulta, foto } = Local;
  colores({ fondo: '--bg', texto: '--ink', acento: '--acc' });
  const N = D.negocio || {}, P = D.portada || {}, C = D.carta || [], X = D.extras || [];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  document.title = (D.seo || {}).titulo || nombre;
  const est = estado(), hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const logo = N.logoImagen ? `<img src="${esc(N.logoImagen)}" alt="${esc(nombre)}">` : esc(N.logoTexto || nombre);
  const cinta = D.cinta ? (D.cinta + ' ').repeat(3) : '';
  const ESTS = [...new Set(C.map(c => c.estilo).filter(Boolean))], ARTS = [...new Set(C.map(c => c.artista).filter(Boolean))];
  const cant = (k, n) => `<div class="cant" data-k="${k}"><button type="button" data-menos aria-label="Sacar ${esc(n)}">−</button><output>0</output><button type="button" data-mas aria-label="Sumar ${esc(n)}">+</button></div>`;

  document.getElementById('app').innerHTML = `
<header class="nav"><div class="wrap"><a class="logo" href="#top">${logo}</a>${est ? `<p class="estado ${est.abierto ? 'si' : 'no'}">${esc(est.txt)}</p>` : ''}<a class="lnk" href="#carta">Lo que hacemos</a></div></header>
<main id="top">
<section class="hero"><div class="hero-f ph" data-paralaje-img="0.1">${foto(P.foto, P.fotoTexto, true)}</div>
  <div class="wrap hero-t"><h1 data-revela>${esc(P.titulo || nombre)}</h1>${P.texto ? `<p class="lead">${esc(P.texto)}</p>` : ''}<a class="btn" href="#carta">Ver lo que hacemos</a></div>
  ${cinta ? `<svg class="curva" viewBox="0 0 1400 260" preserveAspectRatio="none" aria-hidden="true"><path id="cvP" d="M-100,170 C250,40 520,250 760,150 S1200,40 1500,140" fill="none"/><text><textPath href="#cvP" id="cvT" startOffset="0">${esc(cinta)}</textPath></text></svg>` : ''}
</section>

<section class="sec" id="carta"><div class="wrap">
  <div class="c-cab"><h2 data-revela>${esc(D.cartaTitulo || 'Lo que hacemos')}</h2><p class="mut">${hover ? 'Tocá lo que querés hacerte y se suma a tu pedido. Precios desde.' : 'Tocá lo que querés hacerte y se suma a tu pedido. Precios desde.'}</p></div>
  <ol class="lista">${C.map((c, i) => `<li class="fila${c.tatuado ? ' tatuado' : ''}" data-i="${i}" data-e="${esc(c.estilo || '')}" data-a="${esc(c.artista || '')}">
    <button class="f-btn" type="button" aria-expanded="false" aria-controls="fd${i}"><span class="f-n">${String(i + 1).padStart(2, '0')}</span><span class="f-t">${esc(c.nombre)}</span>${c.tatuado ? '<span class="f-e f-ya">Sin turnos</span>' : c.etiqueta ? `<span class="f-e">${esc(c.etiqueta)}</span>` : '<span class="f-e f-vac" aria-hidden="true"></span>'}<span class="f-p">${plata(c.precio)}</span><span class="f-mas" aria-hidden="true"></span></button>
    <div class="f-det" id="fd${i}"><div class="f-in"><div class="ph f-ph">${foto(c.foto, c.nombre)}</div><p>${esc(c.texto || '')}${c.artista ? `<br><small class="f-a">Dibujo de ${esc(c.artista)}${c.estilo ? ' · ' + esc(c.estilo) : ''}</small>` : ''}</p>${c.tatuado ? '<p class="f-yat">Por ahora no tomamos turnos para esto.</p>' : '<p class="f-ok">✓ Agregado a tu pedido</p>'}</div></div>
  </li>`).join('')}</ol>
  ${X.length ? `<div class="extras"><h3>Sumale</h3><ul>${X.map((x, i) => `<li><button type="button" class="x-bt" data-x="x${i}" aria-pressed="false"><span>${esc(x.nombre)}</span><b>+ ${plata(x.precio)}</b><i aria-hidden="true"></i></button></li>`).join('')}</ul></div>` : ''}
</div></section>
<div class="flota ph" id="flota" aria-hidden="true"></div>

<section class="sec barra-s" id="local"><div class="wrap bs-g">
  <h2 data-revela>El estudio</h2>
  <div>${D.entrega ? `<p class="lead">${esc(D.entrega)}</p>` : ''}${D.direccion ? `<p class="dir">${esc(D.direccion)}</p>` : ''}
    <dl class="horas">${(D.horarios || []).map(h => `<div><dt>${esc(h[0])}</dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl>
    <div class="acts">${mapa ? `<a class="btn" href="${esc(mapa)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}<a class="lnk" href="${wa(`Hola ${nombre}! Quería hacer una consulta.`)}" target="_blank" rel="noopener">WhatsApp</a>${ig ? `<a class="lnk" href="https://www.instagram.com/${esc(ig)}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div></div>
</div></section>
</main>
<footer class="pie"><div class="wrap"><span class="logo">${logo}</span><p>© ${new Date().getFullYear()} ${esc(nombre)} · Precios de referencia, según tamaño y zona.</p></div></footer>
<div class="barra" id="barra" hidden><p><b id="bCant">0</b> <span id="bTxt">elegidos</span> · <span id="bTot">$0</span></p><button class="btn" id="bWa" type="button">Pedir turno</button></div>
<dialog class="pedido" id="pedido" aria-labelledby="pdT"><form method="dialog" class="pd-in"><div class="pd-top"><h2 id="pdT">Pedir turno</h2><button class="pd-x" value="x" aria-label="Cerrar">×</button></div>
  <div class="pd-g"><div class="pd-f">
    <div class="pd-c"><label for="pn">Tu nombre</label><input id="pn" autocomplete="name" placeholder="Cómo te llamás"></div>
    <div class="pd-c"><label for="pt">Tu WhatsApp</label><input id="pt" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 2345 6789"></div>
    <div class="pd-c"><label for="pi">Tu idea (opcional)</label><textarea id="pi" rows="3" placeholder="Ej: una manga japonesa en negro, con olas y flores"></textarea></div>
    <div id="pdRefs"></div></div>
  <aside class="pd-r"><p class="pd-rt">Lo que estás pidiendo</p><div class="pd-res" id="pdRes"></div><p class="pd-tot" id="pdTot"></p>
    <button class="btn" type="button" id="pdOk" disabled>Completá tus datos</button>
    <p class="pd-n">Te respondemos por WhatsApp con presupuesto y días libres. La seña fija la fecha.</p></aside></div></form></dialog>`;

  /* ---------- cinta curva: gira despacio y acelera un poco con el scroll ---------- */
  const tp = $('#cvT');
  if (tp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let o = 0, v = 0, ult = scrollY;
    const paso = () => { const dy = Math.abs(scrollY - ult); ult = scrollY; v = v * .9 + dy * .02; o = (o - .04 - v) % 33.333; tp.setAttribute('startOffset', o + '%'); requestAnimationFrame(paso) };
    requestAnimationFrame(paso);
  }

  /* ---------- carta: foto que sigue al cursor (compu) o fila que se abre (celular) ---------- */
  const fl = $('#flota');
  $$('.fila').forEach(f => {
    const i = +f.dataset.i, b = f.querySelector('.f-btn');
    b.addEventListener('click', () => { if (C[i].tatuado) { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); return } n['c' + i] = n['c' + i] ? 0 : 1; pintar() });
    if (hover) {
      f.addEventListener('mouseenter', () => { fl.innerHTML = foto(C[i].foto, ''); fl.classList.add('ve') });
      f.addEventListener('mouseleave', () => fl.classList.remove('ve'));
    }
  });
  /* la foto sigue al mouse con inercia y se inclina según la velocidad (no queda quieta) */
  if (hover) {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = 0, my = 0, x = 0, y = 0, vx = 0, corre = false;
    const paso = () => { const nx = x + (mx - x) * .14, ny = y + (my - y) * .14; vx = vx * .8 + (nx - x) * .2; x = nx; y = ny;
      fl.style.transform = `translate(${x + 28}px, ${y - 130}px) rotate(${Math.max(-12, Math.min(12, -4 + vx * .9))}deg)`;
      if (fl.classList.contains('ve') || Math.abs(mx - x) > .5) requestAnimationFrame(paso); else corre = false };
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; if (quieto) { fl.style.transform = `translate(${mx + 28}px, ${my - 130}px) rotate(-4deg)`; return } if (!corre && fl.classList.contains('ve')) { if (!x && !y) { x = mx; y = my } corre = true; requestAnimationFrame(paso) } }, { passive: true });
    $$('.fila').forEach(f => f.addEventListener('mouseenter', () => { if (!corre && !quieto) { corre = true; requestAnimationFrame(paso) } }));
  }

  /* ---------- consulta ---------- */
  const n = {};
  function pintar() {
    $$('.cant').forEach(c => c.querySelector('output').textContent = n[c.dataset.k] || 0);
    $$('.fila').forEach(f => { const on = !!n['c' + f.dataset.i]; f.classList.toggle('elegida', on); if (!C[+f.dataset.i].tatuado) { const b = f.querySelector('.f-btn'); b.setAttribute('aria-expanded', on); b.setAttribute('aria-pressed', on) } });
    $$('[data-x]').forEach(x => { const on = !!n[x.dataset.x]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on) });
    const items = [...C.map((c, i) => ({ nombre: c.nombre, cant: n['c' + i] || 0, precio: c.precio })), ...X.map((x, i) => ({ nombre: x.nombre, cant: n['x' + i] || 0, precio: x.precio }))].filter(x => x.cant);
    const k = items.reduce((a, i) => a + i.cant, 0), tot = items.reduce((a, i) => a + i.precio * i.cant, 0);
    $('#barra').hidden = !k; $('#bCant').textContent = k; $('#bTxt').textContent = k === 1 ? 'elegido' : 'elegidos'; $('#bTot').textContent = plata(tot);
    pintar.items = items; document.body.classList.toggle('con-barra', !!k);
  }
  document.addEventListener('click', e => { const xb = e.target.closest('[data-x]'); if (xb) { n[xb.dataset.x] = n[xb.dataset.x] ? 0 : 1; pintar(); return } const m = e.target.closest('[data-mas]'), l = e.target.closest('[data-menos]'); if (m || l) { const k = (m || l).closest('.cant').dataset.k; n[k] = Math.max(0, Math.min(20, (n[k] || 0) + (m ? 1 : -1))); pintar() } });
  /* pedido: nombre, WhatsApp y fotos opcionales → queda en el panel y sale por WhatsApp */
  const dlg = $('#pedido'), REF = TatuExtras.referencias($('#pdRefs'), { texto: '¿Querés sumar fotos? (opcional)' });
  const revisar = () => { const ok = $('#pn').value.trim().length > 1 && $('#pt').value.replace(/\D/g, '').length >= 8; $('#pdOk').disabled = !ok; $('#pdOk').textContent = ok ? 'Enviar por WhatsApp' : 'Completá tus datos' };
  $('#bWa').onclick = () => { const it = pintar.items || []; $('#pdRes').innerHTML = it.map(x => { const c = C.find(y => y.nombre === x.nombre); return `<div class="pd-it">${c && c.foto ? `<span class="pd-ph">${foto(c.foto, '')}</span>` : ''}<span class="pd-nm">${x.cant > 1 ? x.cant + ' × ' : ''}${esc(x.nombre)}</span><b>${plata(x.precio * x.cant)}</b></div>` }).join(''); $('#pdTot').innerHTML = `<span>Desde</span><b>${plata(it.reduce((s, x) => s + x.precio * x.cant, 0))}</b>`; revisar(); dlg.showModal() };
  ['#pn', '#pt'].forEach(x => $(x).addEventListener('input', revisar));
  $('#pdOk').onclick = async () => {
    const it = pintar.items || [], nm = $('#pn').value.trim(), idea = $('#pi').value.trim(), extra = `Soy ${nm}.${idea ? ' Mi idea: ' + idea + '.' : ''}${REF.fotos().length ? ` Te mando ${REF.fotos().length} foto(s) de referencia.` : ''} ¿Qué días tienen turno?`;
    TatuExtras.guardarConsulta({ tipo: 'Pedido de turno', nombre: nm, whatsapp: $('#pt').value.trim(), detalle: it.map(x => `${x.cant > 1 ? x.cant + ' × ' : ''}${x.nombre} — desde ${plata(x.precio * x.cant)}`).concat($('#pi').value.trim() ? ['Idea: ' + $('#pi').value.trim()] : []), refs: REF.fotos() });
    const link = consulta(it, extra), msg = (window.__ultimaConsulta || {}).msg || '';
    if (!(await TatuExtras.compartir(REF.archivos(), msg))) window.open(link, '_blank', 'noopener');
    dlg.close();
  };
  pintar(); TatuExtras.ponerInfo();
  window.__humo = { n, pintar };
})();
