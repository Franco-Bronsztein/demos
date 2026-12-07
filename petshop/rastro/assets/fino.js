/* fino.js — detalles de movimiento "premium" de Medida Web. Cada plantilla elige cuáles usa poniendo atributos en su HTML:
   data-revela   → el título aparece palabra por palabra al entrar en pantalla
   data-magnetico → el botón se corre un poquito hacia el mouse (solo compu)
   data-paralaje="0.15" → la foto se mueve más lento que el scroll (data-paralaje-img="0.12" en el contenedor: se aplica a su <img>)
   data-dibuja   → un <svg> cuyos <path> se dibujan según cuánto scrolleaste esa sección
   data-estira   → el elemento (ej: el logo gigante del pie) se estira al llegar al final
   Con "reducir movimiento" activado en el celular, todo queda quieto y visible. Es el mismo archivo en todas: un arreglo se copia a las demás. */
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $$ = s => [...document.querySelectorAll(s)];
  function iniciar() {
    /* títulos palabra por palabra */
    $$('[data-revela]:not([data-listo])').forEach(el => {
      el.dataset.listo = '1';
      if (quieto) return;
      const pal = el.textContent.trim().split(/\s+/);
      el.setAttribute('aria-label', el.textContent.trim());
      el.innerHTML = pal.map((p, i) => `<span class="rv" aria-hidden="true"><span style="--d:${i * 55}ms">${p.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</span></span>`).join(' ');
      el.classList.add('rv-on');
      new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { el.classList.add('rv-ve'); io.disconnect() } }), { rootMargin: '0px 0px -12% 0px' }).observe(el);
    });
    /* botones magnéticos */
    if (hover && !quieto) $$('[data-magnetico]:not([data-listo]), .hero .btn:not([data-listo])').forEach(b => {
      b.dataset.listo = '1';
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .28}px` });
      b.addEventListener('pointerleave', () => b.style.translate = '');
    });
  }
  /* scroll: paralaje, dibujo y estiramiento (todo con transform, un solo rAF) */
  let pend = false;
  function scroll() {
    pend = false; const H = innerHeight;
    [...$$('[data-paralaje]'), ...$$('[data-paralaje-img] img')].forEach(el => { const r = (el.dataset.paralaje ? el : el.parentElement).getBoundingClientRect(); if (r.bottom < -200 || r.top > H + 200) return; const k = parseFloat(el.dataset.paralaje || el.parentElement.closest('[data-paralaje-img]').dataset.paralajeImg) || .12; el.style.transform = `translate3d(0, ${((r.top + r.height / 2) - H / 2) * -k}px, 0) scale(${1 + k})` });
    $$('[data-dibuja]').forEach(svg => { const r = svg.getBoundingClientRect(), p = Math.min(1, Math.max(0, (H * .85 - r.top) / (r.height + H * .35))); svg.querySelectorAll('path').forEach(pa => { if (!pa._l) { pa._l = pa.getTotalLength(); pa.style.strokeDasharray = pa._l } pa.style.strokeDashoffset = pa._l * (1 - p) }) });
    $$('[data-estira]').forEach(el => { const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (H - r.top) / H)); el.style.transform = `scaleY(${.55 + p * .45})` });
  }
  const pedir = () => { if (!pend) { pend = true; requestAnimationFrame(scroll) } };
  window.Fino = { iniciar, scroll: pedir };
  if (!quieto) { addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir) }
  const arrancar = () => { iniciar(); if (!quieto) pedir(); else $$('[data-dibuja] path').forEach(p => p.style.strokeDashoffset = 0) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else requestAnimationFrame(arrancar);
})();
