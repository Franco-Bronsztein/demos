/* Tiras de días: mes visible (se puede elegir), flechas para ir de mes en mes, arrastrar con el mouse
   en la compu y salto automático al día elegido. Se activa sola en las tiras de días de la página.
   En los calendarios por mes también se puede deslizar el dedo (o el mouse) para pasar de mes. */
(function () {
  const TIRAS = '#days, #rDias, #oDia, #tDias, #dias';
  const CALS = { '#mG': ['#mA', '#mS'], '#cal': ['#calA', '#calS'] };
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const may = s => s.charAt(0).toUpperCase() + s.slice(1);
  const lento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = `.dz-bar{display:flex;align-items:center;gap:6px;margin:0 0 10px}.dz-bar[hidden]{display:none}
.dz-m{position:relative;flex:1;min-width:0;display:flex}
.dz-m select{-webkit-appearance:none;appearance:none;max-width:100%;border:0;border-radius:999px;background-color:transparent;color:inherit;font:inherit;font-weight:600;font-size:1rem;padding:6px 26px 6px 4px;cursor:pointer;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 13px) 55%,calc(100% - 8px) 55%;background-size:5px 5px;background-repeat:no-repeat}
.dz-m select:hover{background-color:color-mix(in srgb,currentColor 8%,transparent)}.dz-m option{color:#222;background:#fff}
.dz-b{flex:none;width:40px;height:40px;display:grid;place-items:center;padding:0;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 28%,transparent);background:transparent;color:inherit;font:400 1.3rem/1 system-ui,sans-serif;cursor:pointer;transition:background-color .2s,opacity .2s,transform .15s}
.dz-b:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.dz-b:active:not(:disabled){transform:scale(.92)}.dz-b:disabled{opacity:.28;cursor:default}
.dz-tira{cursor:grab;-webkit-user-select:none;user-select:none}.dz-tira button:disabled{pointer-events:none}
.dz-tira.dz-arr{cursor:grabbing;scroll-snap-type:none!important;scroll-behavior:auto!important}.dz-tira.dz-arr *{pointer-events:none}
#mG,#cal{touch-action:pan-y}
@media (hover:none){.dz-tira{cursor:auto}}`;
  document.head.appendChild(css);

  function mejorar(el) {
    if (el.dataset.dz) return; el.dataset.dz = '1'; el.classList.add('dz-tira');
    const bar = document.createElement('div'); bar.className = 'dz-bar'; bar.hidden = true;
    bar.innerHTML = '<label class="dz-m"><select aria-label="Elegí el mes"></select></label><button type="button" class="dz-b" aria-label="Mes anterior">‹</button><button type="button" class="dz-b" aria-label="Mes siguiente">›</button>';
    el.parentNode.insertBefore(bar, el);
    const sel = bar.querySelector('select'), [ant, sig] = bar.querySelectorAll('.dz-b');
    const items = () => [...el.querySelectorAll('[data-f]')];
    const mes = x => x.dataset.f.slice(0, 7);
    const x0 = x => x.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    const pos = x => { const p = x.previousElementSibling; return x0(p && !p.hasAttribute('data-f') ? p : x) };
    const ir = x => el.scrollTo({ left: Math.max(0, pos(x) - 6), behavior: lento ? 'auto' : 'smooth' });
    const visible = () => { const L = items(), a = el.scrollLeft + 14; return L.find(x => x0(x) + x.offsetWidth > a) || L[0] };
    let meses = '', guard = 0, ultimo = '';
    function marcar() {
      const v = visible(); if (!v || !el.offsetParent) { bar.hidden = !v; return }
      bar.hidden = false;
      const ms = [...new Set(items().map(mes))], k = ms.join();
      if (k !== meses) { meses = k; sel.innerHTML = ms.map(m => `<option value="${m}">${may(MES[+m.slice(5) - 1])} ${m.slice(0, 4)}</option>`).join('') }
      sel.value = mes(v);
      ant.disabled = el.scrollLeft < 4; sig.disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    }
    function salto(dir) {
      const L = items(), v = visible(); if (!v) return;
      const m = mes(v), ms = [...new Set(L.map(mes))], k = ms.indexOf(m);
      if (dir < 0) { const pri = L.find(x => mes(x) === m); if (pos(pri) < el.scrollLeft - 12) return ir(pri); if (k > 0) ir(L.find(x => mes(x) === ms[k - 1])); else el.scrollTo({ left: 0, behavior: 'smooth' }); return }
      if (k < ms.length - 1) ir(L.find(x => mes(x) === ms[k + 1])); else el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    }
    ant.onclick = () => salto(-1); sig.onclick = () => salto(1);
    sel.onchange = () => { const x = items().find(x => mes(x) === sel.value); if (x) ir(x) };
    function seguir() {
      let e = el.querySelector('[data-f][aria-pressed="true"], [data-f].on, [data-f] input:checked'); if (e && !e.hasAttribute('data-f')) e = e.closest('[data-f]');
      const f = e ? e.dataset.f : '';
      if (f && f !== ultimo) { const a = x0(e); if (a < el.scrollLeft || a + e.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = Math.max(0, a - el.clientWidth / 2 + e.offsetWidth / 2) }
      ultimo = f;
    }
    new MutationObserver(() => { if (el.scrollLeft === 0 && guard > 0) el.scrollLeft = guard; seguir(); marcar() }).observe(el, { childList: true });
    let raf = 0; el.addEventListener('scroll', () => { guard = el.scrollLeft; if (!raf) raf = requestAnimationFrame(() => { raf = 0; marcar() }) }, { passive: true });
    addEventListener('resize', marcar);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[0].isIntersecting) { seguir(); marcar() } }).observe(el);
    /* arrastrar con el mouse */
    let ini = null, movio = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; ini = { x: e.clientX, s: el.scrollLeft }; movio = false });
    addEventListener('pointermove', e => { if (!ini) return; const dx = e.clientX - ini.x; if (!movio && Math.abs(dx) > 6) { movio = true; el.classList.add('dz-arr') } if (movio) el.scrollLeft = ini.s - dx });
    addEventListener('pointerup', () => { if (!ini) return; ini = null; if (movio) { el.classList.remove('dz-arr'); setTimeout(() => { movio = false }, 0) } });
    el.addEventListener('click', e => { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false } }, true);
    seguir(); marcar();
  }
  /* calendario por mes: deslizar para pasar de mes */
  function deslizarMes(el, [a, s]) {
    if (el.dataset.dz) return; el.dataset.dz = '1';
    let ini = null, hizo = false;
    el.addEventListener('pointerdown', e => { ini = { x: e.clientX, y: e.clientY }; hizo = false });
    el.addEventListener('pointerup', e => {
      if (!ini) return; const dx = e.clientX - ini.x, dy = e.clientY - ini.y; ini = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { const b = document.querySelector(dx < 0 ? s : a); if (b && !b.disabled) { hizo = true; b.click() } }
    });
    el.addEventListener('pointercancel', () => { ini = null });
    el.addEventListener('click', e => { if (hizo) { e.preventDefault(); e.stopPropagation(); hizo = false } }, true);
  }
  function buscar() {
    document.querySelectorAll(TIRAS).forEach(mejorar);
    Object.keys(CALS).forEach(k => { const e = document.querySelector(k); if (e) deslizarMes(e, CALS[k]) });
  }
  new MutationObserver(buscar).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buscar); else buscar();
})();
