/* Extras de la página (Medida Web):
   - logo animado al cargar (una vez por visita)
   - cursor propio en la compu
   - barra fija "Reservar" en el celular
   - WhatsApp flotante con globo "¿Te ayudo?"
   - agregar el turno al calendario (Google en Android, Apple en iPhone)
   Va después de datos.js y antes de app.js. Toma los colores y letras de cada página. */
(function () {
  const D = window.DATOS || {}, N = D.negocio || {};
  const lento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nombre = N.logoTexto || N.nombre || '';
  const css = document.createElement('style'); css.id = 'extras-pagina';
  css.textContent = `
:root{--x-a:var(--acc,#8a6f5a);--x-i:var(--ink,#1b1a17);--x-b:var(--bg,#fff);--x-d:var(--deep,var(--x-i));--x-o:var(--on,#fff);--x-f:var(--display,var(--serif,Georgia,serif))}
/* logo animado */
.xload{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:var(--x-b);color:var(--x-i);transition:opacity .6s cubic-bezier(.6,0,.2,1),transform .7s cubic-bezier(.7,0,.2,1)}
.xload.fuera{opacity:0;transform:translateY(-3%);pointer-events:none}
.xload-c{display:grid;justify-items:center;gap:18px;padding:24px;text-align:center}
.xload-n{font:400 clamp(2rem,7vw,3.6rem)/1 var(--x-f);letter-spacing:.04em;display:flex;flex-wrap:wrap;justify-content:center}
.xload-n span{display:inline-block;opacity:0;transform:translateY(.45em);filter:blur(6px);animation:xl-in .7s cubic-bezier(.2,.7,.2,1) forwards}
.xload-n .esp{width:.3em}
.xload-l{width:min(180px,40vw);height:1.5px;background:color-mix(in srgb,var(--x-i) 14%,transparent);overflow:hidden;border-radius:2px}
.xload-l i{display:block;height:100%;width:100%;background:var(--x-a);transform:scaleX(0);transform-origin:left;animation:xl-l 1.1s .25s cubic-bezier(.6,0,.2,1) forwards}
.xload img{max-width:160px;max-height:90px;opacity:0;animation:xl-in .8s forwards}
@keyframes xl-in{to{opacity:1;transform:none;filter:none}}@keyframes xl-l{to{transform:scaleX(1)}}
/* cursor */
.xcur,.xcur-r{position:fixed;left:0;top:0;z-index:2147482000;pointer-events:none;border-radius:50%;opacity:0;transition:opacity .25s}
.xcur{width:7px;height:7px;margin:-3.5px 0 0 -3.5px;background:var(--x-a)}
.xcur-r{width:34px;height:34px;margin:-17px 0 0 -17px;border:1.5px solid color-mix(in srgb,var(--x-a) 70%,transparent);transition:opacity .25s,width .25s,height .25s,margin .25s,background-color .25s,border-color .25s}
html.xc-on .xcur,html.xc-on .xcur-r{opacity:1}
html.xc-sobre .xcur-r{width:56px;height:56px;margin:-28px 0 0 -28px;background:color-mix(in srgb,var(--x-a) 14%,transparent);border-color:transparent}
html.xc-baja .xcur-r{width:24px;height:24px;margin:-12px 0 0 -12px}
html.xc-on,html.xc-on *{cursor:none!important}
html.xc-on input,html.xc-on textarea,html.xc-on select,html.xc-on [contenteditable]{cursor:auto!important}
/* barra fija para reservar (celular) */
.xbar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 18px;border-radius:999px;background:var(--x-d);color:var(--x-o);box-shadow:0 18px 40px -16px rgba(0,0,0,.45);transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.7,.2,1)}
.xbar.ver{transform:none}
.xbar p{flex:1;min-width:0;margin:0;font-size:.82rem;line-height:1.25;opacity:.9;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.xbar p b{display:block;font-size:.95rem;opacity:1}
.xbar button{flex:none;min-height:46px;padding:0 22px;border:0;border-radius:999px;background:var(--x-o);color:var(--x-d);font:600 .95rem/1 inherit;font-family:inherit}
.xbar button:active{transform:scale(.96)}
@media (min-width:761px){.xbar{display:none}}
@media (max-width:760px){.xpie{padding-bottom:calc(92px + env(safe-area-inset-bottom))!important}.riel{transition:transform .35s cubic-bezier(.2,.7,.2,1),opacity .3s!important}.riel.xno{transform:translateY(170%)!important;opacity:0;pointer-events:none}}
/* WhatsApp flotante con globo */
.xwa{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:61;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 14px 30px -10px rgba(0,0,0,.4);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.xwa svg,.wa-fab svg{width:28px;height:28px}
.xwa:hover{transform:scale(1.06)}
.wa-fab,.xwa{transition:transform .35s,translate .35s cubic-bezier(.2,.7,.2,1)!important;translate:0 calc(var(--x-sube,0px) * -1)}
.xglobo{position:fixed;right:16px;z-index:62;bottom:calc(84px + env(safe-area-inset-bottom) + var(--x-sube,0px));max-width:240px;padding:12px 34px 12px 14px;border-radius:18px 18px 4px 18px;background:#fff;color:#1b1a17;font:500 .9rem/1.35 system-ui,sans-serif;box-shadow:0 18px 40px -14px rgba(0,0,0,.35);cursor:pointer;opacity:0;transform:translateY(8px) scale(.96);transform-origin:bottom right;transition:opacity .35s,transform .35s cubic-bezier(.2,.7,.2,1);pointer-events:none}
.xglobo.ver{opacity:1;transform:none;pointer-events:auto}
.xglobo small{display:block;margin-top:2px;color:#5b5b57;font-weight:400}
.xglobo button{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;border-radius:50%;background:#f0efec;color:#444;font-size:.9rem;line-height:1;cursor:pointer}
.xglobo::after{content:"";position:absolute;right:16px;bottom:-6px;width:12px;height:12px;background:#fff;transform:rotate(45deg);border-radius:2px}
/* agregar al calendario */
.xcal{display:grid;justify-items:center;gap:8px;width:100%;margin:6px 0}
.xcal>span{font-size:.85rem;opacity:.75}
.xcal>div{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.xcal button{display:inline-flex;align-items:center;gap:6px;min-height:42px;padding:0 16px;border:1px solid color-mix(in srgb,currentColor 30%,transparent);border-radius:999px;background:transparent;color:inherit;font:500 .88rem/1 inherit;font-family:inherit;cursor:pointer}
.xcal button:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
/* quedan pocos turnos */
.pocos{display:block;margin-top:1px;font-style:normal;font-size:.62rem;font-weight:700;line-height:1.1;letter-spacing:.02em;color:var(--x-a);white-space:nowrap}
[aria-pressed="true"] .pocos,.on .pocos,label:has(input:checked) .pocos{color:inherit;opacity:.9}
.mc,.cal-c{position:relative}
.mc .pocos,.cal-c .pocos{position:absolute;top:1px;right:1px;display:grid;place-items:center;min-width:17px;height:17px;margin:0;padding:0 4px;border-radius:99px;background:var(--x-d);color:var(--x-o);font-size:.62rem}
.pocos-ley{margin:8px 0 0;font-size:.78rem;opacity:.7}
.pocos-ley i{display:inline-grid;place-items:center;min-width:17px;height:17px;margin-right:4px;border-radius:99px;background:var(--x-d);color:var(--x-o);font-style:normal;font-size:.62rem;font-weight:700}
@media (prefers-reduced-motion:reduce){.xload,.xbar,.xglobo{transition:none}}`;
  document.head.appendChild(css);

  /* ---------- logo animado al cargar ---------- */
  let primera = true; try { primera = !sessionStorage.getItem('xload') ; sessionStorage.setItem('xload', '1') } catch (e) {}
  if (primera && !lento && nombre && document.body) {
    const L = document.createElement('div'); L.className = 'xload'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = `<div class="xload-c">${N.logoImagen ? `<img src="${N.logoImagen}" alt="">` : ''}<div class="xload-n">${[...nombre].map((c, i) => c === ' ' ? '<span class="esp"></span>' : `<span style="animation-delay:${(i * .045).toFixed(3)}s">${c.replace(/[&<>]/g, '')}</span>`).join('')}</div><div class="xload-l"><i></i></div></div>`;
    document.body.appendChild(L);
    const t0 = Date.now(), sacar = () => { L.classList.add('fuera'); setTimeout(() => L.remove(), 800) };
    const listo = () => setTimeout(sacar, Math.max(0, 1300 - (Date.now() - t0)));
    if (document.readyState === 'complete') listo(); else addEventListener('load', listo, { once: true });
    setTimeout(sacar, 2600);
  }

  /* ---------- agregar al calendario ---------- */
  const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = () => /Android/i.test(navigator.userAgent);
  const utc = (fecha, hora, mas = 0) => { const [y, m, d] = fecha.split('-').map(Number), [H, M] = String(hora).split(':').map(Number); return new Date(Date.UTC(y, m - 1, d, H + 3, M + mas)).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z' };  /* Argentina = UTC-3 */
  function datosEvento(r) {
    const neg = (window.DATOS || {}).negocio || {}, nom = neg.nombre || nombre || 'Turno';
    return { titulo: `${r.servicio} · ${nom}`, ini: utc(r.fecha, r.hora), fin: utc(r.fecha, r.hora, r.dur || 60), lugar: (window.DATOS || {}).direccion || nom,
      det: [r.profesional ? 'Con ' + r.profesional : '', 'Turno reservado desde la página.', 'Si no podés venir, avisá por WhatsApp.'].filter(Boolean).join('\n') };
  }
  const Calendario = {
    google(r) { const e = datosEvento(r); return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.titulo)}&dates=${e.ini}/${e.fin}&details=${encodeURIComponent(e.det)}&location=${encodeURIComponent(e.lugar)}` },
    ics(r) {
      const e = datosEvento(r), esc = s => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
      return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Medida Web//Turnos//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:${r.id || Date.now()}-${e.ini}@turnos`, 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + e.ini, 'DTEND:' + e.fin, 'SUMMARY:' + esc(e.titulo), 'DESCRIPTION:' + esc(e.det), 'LOCATION:' + esc(e.lugar), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(e.titulo), 'TRIGGER:-PT2H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    },
    agregar(r, tipo) {
      if (!r) return false;
      if (tipo === 'google') { window.open(Calendario.google(r), '_blank', 'noopener'); return true }
      const txt = Calendario.ics(r);
      if (ios()) { location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(txt); return true }
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar;charset=utf-8' })); a.download = 'turno.ics'; document.body.appendChild(a); a.click(); a.remove(); return true;
    },
    html() {
      const g = '<button type="button" data-xcal="google">📅 Google Calendar</button>', a = '<button type="button" data-xcal="ics"> Calendario de iPhone</button>';
      return `<div class="xcal"><span>Agregalo a tu calendario</span><div>${ios() ? a + g : android() ? g + a : g + a}</div></div>`;
    }
  };
  window.Calendario = Calendario;
  document.addEventListener('click', e => { const b = e.target.closest('[data-xcal]'); if (!b) return; if (Calendario.agregar(window.__ultimaReserva, b.dataset.xcal)) { b.textContent = '✓ Listo'; } });

  /* ---------- lo que necesita la página ya armada ---------- */
  function iniciar() {
    const AG = window.Agenda, DD = AG ? AG.aplicarAjustes(window.DATOS || {}, (AG.Store.cargar() || {}).ajustes) : (window.DATOS || {});
    const $ = s => document.querySelector(s);
    const tel = AG ? AG.waNum(DD.whatsapp) : String(DD.whatsapp || '').replace(/\D/g, '');

    /* WhatsApp flotante */
    let fab = $('.wa-fab');
    if (!fab && tel) {
      fab = document.createElement('a'); fab.className = 'xwa'; fab.target = '_blank'; fab.rel = 'noopener'; fab.setAttribute('aria-label', 'Escribinos por WhatsApp');
      fab.href = `https://wa.me/${tel}?text=${encodeURIComponent(`Hola ${N.nombre || ''}! Tengo una consulta`)}`;
      fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
      document.body.appendChild(fab);
    }
    if (fab) {
      let visto = false; try { visto = !!sessionStorage.getItem('xglobo') } catch (e) {}
      if (!visto) {
        const g = document.createElement('div'); g.className = 'xglobo'; g.setAttribute('role', 'status');
        g.innerHTML = `¿Te ayudo con tu turno? 💬<small>Escribinos y te respondemos al toque.</small><button type="button" aria-label="Cerrar">×</button>`;
        document.body.appendChild(g);
        const cerrar = () => { g.classList.remove('ver'); try { sessionStorage.setItem('xglobo', '1') } catch (e) {} setTimeout(() => g.remove(), 400) };
        g.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') return cerrar(); fab.click(); cerrar() });
        setTimeout(() => { if (!document.querySelector('dialog[open]')) g.classList.add('ver') }, 6000);
        setTimeout(cerrar, 20000);
      }
    }

    /* barra fija para reservar en el celular */
    const destino = $('[data-reservar]') || $('a[href="#reservar"]') || $('a[href="#turnos"]') || $('a[href="#zonas"]');
    const seccion = destino && destino.getAttribute('href') ? $(destino.getAttribute('href')) : null;
    let bar = null;
    if (destino) {
      bar = document.createElement('div'); bar.className = 'xbar';
      bar.innerHTML = '<p></p><button type="button">Reservar</button>';
      document.body.appendChild(bar);
      bar.querySelector('button').onclick = () => { if (destino.hasAttribute('data-reservar')) destino.click(); else if (seccion) seccion.scrollIntoView({ behavior: lento ? 'auto' : 'smooth', block: 'start' }); else destino.click() };
    }
    /* al llegar al pie, la barra se esconde y el pie deja lugar al botón de WhatsApp */
    const pie = $('footer') || $('.pie'); let enPie = false;
    if (pie) { pie.classList.add('xpie'); if ('IntersectionObserver' in window) new IntersectionObserver(es => { enPie = es[0].isIntersecting; mirar() }, { threshold: 0 }).observe(pie) }
    let enSeccion = false;
    if (seccion && 'IntersectionObserver' in window) new IntersectionObserver(es => { enSeccion = es[0].isIntersecting; mirar() }, { threshold: .08 }).observe(seccion);
    function texto() {
      const e = $('#prox') || $('#next'); let t = e ? e.textContent.trim() : '';
      if (t && !/^pr[oó]xim/i.test(t)) t = 'Próximo turno: ' + t;
      const [a, ...b] = (t || 'Turnos online').split(':'); return t ? `<b>${a}</b>${b.join(':').trim()}` : `<b>${N.nombre || 'Turnos online'}</b>Reservá en un minuto`;
    }
    function mirar() {
      const dialogo = !!document.querySelector('dialog[open]');
      const otra = [...document.querySelectorAll('.barra')].find(x => !x.hidden && x.offsetParent);
      const riel = $('.riel'), rielAbajo = !!(riel && innerWidth <= 760 && riel.getBoundingClientRect().top > innerHeight * .5);
      if (riel) riel.classList.toggle('xno', rielAbajo && enPie);
      const mostrar = bar && innerWidth <= 760 && scrollY > innerHeight * .6 && !enSeccion && !enPie && !dialogo && !otra && !rielAbajo;
      if (bar) { if (mostrar && !bar.classList.contains('ver')) bar.querySelector('p').innerHTML = texto(); bar.classList.toggle('ver', !!mostrar) }
      const sube = mostrar ? bar.offsetHeight + 10 : otra ? otra.getBoundingClientRect().height + 14 : 0;
      document.documentElement.style.setProperty('--x-sube', sube + 'px');
    }
    addEventListener('scroll', () => requestAnimationFrame(mirar), { passive: true }); addEventListener('resize', mirar); setInterval(mirar, 700); mirar();

    /* cursor propio (solo con mouse) */
    if (!lento && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const p = document.createElement('div'), r = document.createElement('div'); p.className = 'xcur'; r.className = 'xcur-r';
      document.body.append(r, p);
      let x = -100, y = -100, rx = -100, ry = -100, vivo = false;
      const SOBRE = 'a,button,label,select,summary,[role="button"],[role="radio"],[data-t],[data-d],[data-h],.day,.mc,.cal-c,.slot,.rc,.tu-dia';
      addEventListener('mousemove', e => {
        x = e.clientX; y = e.clientY; p.style.transform = `translate(${x}px,${y}px)`;
        const H = document.documentElement, off = !!document.querySelector('dialog[open]');
        H.classList.toggle('xc-on', !off && innerWidth > 900);
        H.classList.toggle('xc-sobre', !!(e.target.closest && e.target.closest(SOBRE)));
        if (!vivo) { vivo = true; rx = x; ry = y; requestAnimationFrame(seguir) }
      }, { passive: true });
      const seguir = () => { rx += (x - rx) * .2; ry += (y - ry) * .2; r.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(seguir) };
      document.addEventListener('mouseleave', () => document.documentElement.classList.remove('xc-on'));
      addEventListener('mousedown', () => document.documentElement.classList.add('xc-baja'));
      addEventListener('mouseup', () => document.documentElement.classList.remove('xc-baja'));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else setTimeout(iniciar, 0);
})();
