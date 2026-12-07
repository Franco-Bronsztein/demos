/* Extras comunes de las páginas de tatuajes (Medida Web).
   - Fotos de referencia: el cliente las sube; quedan en el panel (turno o consulta) y en el celu se comparten por WhatsApp.
   - Consultas: los pedidos que no son turno (presupuesto, flash) quedan en el panel → Hoy → "Consultas nuevas".
   - Visor de fotos en grande.
   - Sección final con cuidados, preguntas frecuentes e Instagram (todo sale de datos.js y se edita en el panel). */
window.TatuExtras = (() => {
  const D = window.DATOS || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = String((D.negocio || {}).nombre || 'turnos').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'turnos';
  const KEY = 'agenda-' + slug;
  const css = document.createElement('style');
  css.textContent = `.tx-refs{display:grid;gap:12px;padding:18px;border:1.5px solid color-mix(in oklab,var(--acc) 70%,transparent);border-radius:14px;background:color-mix(in oklab,var(--acc) 10%,transparent)}
.tx-refs .tx-lbl{display:flex;align-items:center;gap:10px;font-weight:600;font-size:1rem;line-height:1.2}.tx-refs .tx-lbl::before{content:'';flex:none;width:34px;height:34px;border-radius:50%;background:var(--acc) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23111' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 8h3l2-3h6l2 3h3v11H4z'/%3E%3Ccircle cx='12' cy='13' r='3.5'/%3E%3C/svg%3E") center/18px no-repeat}
.tx-rl{display:flex;flex-wrap:wrap;gap:10px}.tx-add{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:112px;height:112px;border:2px dashed var(--acc);border-radius:12px;color:var(--acc);cursor:pointer;font-weight:600;font-size:.8rem;text-align:center;line-height:1.2;padding:8px;transition:background .2s,transform .2s}.tx-add b{font-size:1.9rem;line-height:1;font-weight:400}.tx-add:hover{background:color-mix(in oklab,var(--acc) 16%,transparent);transform:translateY(-2px)}.tx-add input{display:none}
.tx-th{position:relative;width:112px;height:112px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 2px var(--acc)}.tx-th img{width:100%;height:100%;object-fit:cover}.tx-th button{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.75);color:#fff;cursor:pointer;font-size:17px;line-height:1}
.tx-refs small{opacity:.75;font-size:.8125rem;line-height:1.4}
.tx-vis{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:20px;background:rgba(5,5,5,.88);opacity:0;pointer-events:none;transition:opacity .25s}.tx-vis.on{opacity:1;pointer-events:auto}.tx-vis figure{margin:0;max-width:min(92vw,980px);display:grid;gap:12px;color:#f1ece4}.tx-vis img{max-height:76vh;width:auto;max-width:100%;border-radius:6px;justify-self:center;transform:scale(.97);transition:transform .35s cubic-bezier(.2,.7,.2,1)}.tx-vis.on img{transform:none}
.tx-vis figcaption{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;font:400 .9rem/1.4 system-ui,sans-serif}.tx-vis figcaption b{font-size:1.05rem}.tx-vis a,.tx-vis .tx-bt{color:#f1ece4;text-decoration:underline;text-underline-offset:3px;background:none;border:0;cursor:pointer;font:inherit;padding:0}.tx-vis .tx-x{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:none;color:#fff;font-size:22px;cursor:pointer}.tx-vis .tx-nav{position:absolute;top:50%;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.3);color:#fff;font-size:22px;cursor:pointer}.tx-vis .tx-p{left:14px}.tx-vis .tx-s{right:14px}
.tx-info .tx-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:clamp(24px,4vw,56px);align-items:start}.tx-info h2{margin:0 0 18px}.tx-info h3{margin:0 0 14px;font-size:1.25rem}.tx-cu{margin:0;padding:0;list-style:none;counter-reset:c;display:grid;gap:10px}.tx-cu li{counter-increment:c;display:grid;grid-template-columns:2rem 1fr;gap:8px;line-height:1.45}.tx-cu li::before{content:counter(c,decimal-leading-zero);opacity:.5;font-variant-numeric:tabular-nums}
.tx-faq details{border-top:1px solid color-mix(in oklab,currentColor 18%,transparent);padding:14px 0}.tx-faq details:last-child{border-bottom:1px solid color-mix(in oklab,currentColor 18%,transparent)}.tx-faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px;font-weight:500}.tx-faq summary::-webkit-details-marker{display:none}.tx-faq summary::after{content:'+';opacity:.6}.tx-faq details[open] summary::after{content:'−'}.tx-faq p{margin:8px 0 0;opacity:.75;line-height:1.5}
.tx-ig{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:clamp(28px,4vw,48px);padding:clamp(20px,3vw,28px);border:1px solid color-mix(in oklab,currentColor 20%,transparent);border-radius:14px;text-decoration:none;color:inherit;transition:border-color .2s,background .2s}.tx-ig:hover{border-color:var(--acc);background:color-mix(in oklab,var(--acc) 8%,transparent)}.tx-ig b{font-size:clamp(1.1rem,2.4vw,1.5rem)}.tx-ig small{display:block;opacity:.7;margin-top:2px}.tx-ig span.tx-ic{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--acc);color:#111;flex:none}.tx-ig svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8}`;
  document.head.appendChild(css);

  /* ---------- fotos de referencia ---------- */
  function achicar(file, max = 900) {
    return new Promise((ok, no) => { if (!file || !/^image\//.test(file.type)) return no();
      const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .72)) }; im.onerror = no; im.src = fr.result }; fr.onerror = no; fr.readAsDataURL(file) });
  }
  function referencias(el, { max = 4, texto = 'Sumá fotos de referencia' } = {}) {
    const fotos = [], archivos = [];
    el.classList.add('tx-refs');
    const pintar = () => {
      el.innerHTML = `<span class="tx-lbl">${esc(texto)}</span><div class="tx-rl">${fotos.map((f, i) => `<span class="tx-th"><img src="${f}" alt="Referencia ${i + 1}"><button type="button" data-q="${i}" aria-label="Quitar foto">×</button></span>`).join('')}${fotos.length < max ? `<label class="tx-add"><b>＋</b>Sumar foto<input type="file" accept="image/*" multiple></label>` : ''}</div><small>Opcional. Ideas, tatuajes que te gustan o la zona donde lo querés: le llegan al estudio con tu pedido. Hasta 4 fotos.</small>`;
      const inp = el.querySelector('input'); if (inp) inp.onchange = async e => { for (const f of [...e.target.files].slice(0, max - fotos.length)) { try { fotos.push(await achicar(f)); archivos.push(f) } catch (x) { } } pintar(); el.dispatchEvent(new Event('change', { bubbles: true })) };
      el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { fotos.splice(+b.dataset.q, 1); archivos.splice(+b.dataset.q, 1); pintar(); el.dispatchEvent(new Event('change', { bubbles: true })) });
    };
    pintar();
    return { fotos: () => fotos.slice(), archivos: () => archivos.slice() };
  }
  /* en el celu: comparte el mensaje + las fotos (el cliente elige WhatsApp). Devuelve true si se pudo. */
  async function compartir(archivos, texto) {
    try { if (archivos.length && navigator.canShare && navigator.canShare({ files: archivos })) { await navigator.share({ files: archivos, text: texto }); return true } } catch (e) { if (e && e.name === 'AbortError') return true }
    return false;
  }
  /* ---------- consultas (pedidos que no son turno) → panel ---------- */
  function guardarConsulta(c) {
    try { const db = JSON.parse(localStorage.getItem(KEY)) || { turnos: [], ajustes: {}, notas: {}, nextId: 1 }; db.consultas = db.consultas || [];
      db.consultas.unshift({ id: Date.now(), creado: new Date().toISOString(), ...c }); db.consultas = db.consultas.slice(0, 60);
      localStorage.setItem(KEY, JSON.stringify(db)); return true } catch (e) { return false }
  }
  /* ---------- visor ---------- */
  let vis, L = [], k = 0;
  function visor(items, i) {
    L = items; k = i || 0;
    if (!vis) { vis = document.createElement('div'); vis.className = 'tx-vis'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true'); document.body.appendChild(vis);
      vis.addEventListener('click', e => { if (e.target === vis || e.target.closest('.tx-x')) cerrar(); if (e.target.closest('.tx-p')) mover(-1); if (e.target.closest('.tx-s')) mover(1); const a = e.target.closest('[data-acc]'); if (a) { const it = L[k]; cerrar(); it.accion && it.accion() } });
      addEventListener('keydown', e => { if (!vis.classList.contains('on')) return; if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1) });
      let x0 = null; vis.addEventListener('pointerdown', e => x0 = e.clientX); vis.addEventListener('pointerup', e => { if (x0 != null && Math.abs(e.clientX - x0) > 50) mover(e.clientX < x0 ? 1 : -1); x0 = null });
    }
    pintarV(); requestAnimationFrame(() => vis.classList.add('on')); document.documentElement.style.overflow = 'hidden';
  }
  function pintarV() { const it = L[k] || {}; vis.innerHTML = `<button class="tx-x" type="button" aria-label="Cerrar">×</button>${L.length > 1 ? '<button class="tx-nav tx-p" type="button" aria-label="Anterior">‹</button><button class="tx-nav tx-s" type="button" aria-label="Siguiente">›</button>' : ''}<figure><img src="${esc(it.foto)}" alt="${esc(it.titulo || '')}"><figcaption>${it.titulo ? `<b>${esc(it.titulo)}</b>` : ''}${it.sub ? `<span>${esc(it.sub)}</span>` : ''}${it.ig ? `<a href="https://www.instagram.com/${esc(String(it.ig).replace('@', ''))}/" target="_blank" rel="noopener">${esc(it.ig.startsWith('@') ? it.ig : '@' + it.ig)}</a>` : ''}${it.accion ? `<button class="tx-bt" type="button" data-acc>${esc(it.accionTxt || 'Quiero algo así')}</button>` : ''}<span style="margin-left:auto;opacity:.6">${k + 1} / ${L.length}</span></figcaption></figure>` }
  function mover(d) { k = (k + d + L.length) % L.length; pintarV() }
  function cerrar() { vis.classList.remove('on'); document.documentElement.style.overflow = '' }
  /* ---------- sección final: cuidados + preguntas + Instagram ---------- */
  const IG = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
  function info() {
    const CU = D.cuidados || [], PQ = D.preguntas || [], ig = (D.redes || {}).instagram;
    if (!CU.length && !PQ.length && !ig) return '';
    return `<section class="sec tx-info" id="info"><div class="wrap"><div class="tx-g">
      ${CU.length ? `<div><h2>Después de tatuarte</h2><ol class="tx-cu">${CU.map(c => `<li>${esc(c)}</li>`).join('')}</ol></div>` : ''}
      ${PQ.length ? `<div><h2>Preguntas frecuentes</h2><div class="tx-faq">${PQ.map(p => `<details><summary>${esc(p[0])}</summary><p>${esc(p[1])}</p></details>`).join('')}</div></div>` : ''}</div>
      ${ig ? `<a class="tx-ig" href="https://www.instagram.com/${esc(String(ig).replace('@', ''))}/" target="_blank" rel="noopener"><div><b>Mirá todos los trabajos en Instagram</b><small>${esc(ig.startsWith('@') ? ig : '@' + ig)} · subimos tatuajes nuevos cada semana</small></div><span class="tx-ic">${IG}</span></a>` : ''}
    </div></section>`;
  }
  function ponerInfo() { const h = info(); if (!h) return; const pie = document.querySelector('footer'); if (pie) pie.insertAdjacentHTML('beforebegin', h); else document.querySelector('main')?.insertAdjacentHTML('beforeend', h) }
  return { referencias, compartir, guardarConsulta, visor, info, ponerInfo, esc };
})();
