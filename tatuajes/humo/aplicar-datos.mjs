// Copia título, descripción y vista previa (WhatsApp, Instagram, Google) de datos.js al <head> de index.html.
// La página ya los pone sola al cargar, pero WhatsApp y Facebook leen el HTML sin ejecutarlo.
// Correr después de editar datos.js:   node aplicar-datos.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const dir = dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(dir, 'datos.js'), 'utf8'), ctx);
const D = ctx.window.DATOS;
if (!D) throw new Error('datos.js no define window.DATOS');

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const N = D.negocio || {}, S = D.seo || {};
const titulo = S.titulo || `${N.nombre || ''} · ${N.rubro || ''}`;
const sitio = (S.sitio || '').replace(/\/$/, '');
const ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: N.nombre, description: S.descripcion,
  ...(D.direccion ? { address: { '@type': 'PostalAddress', streetAddress: D.direccion, addressCountry: 'AR' } } : {}),
  ...(S.imagen ? { image: S.imagen } : {}), ...(sitio ? { url: sitio } : {}) };

const bloque = `<!-- DATOS:inicio (lo escribe aplicar-datos.mjs con lo de datos.js; no editar a mano) -->
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(S.descripcion)}">
<meta name="theme-color" content="${esc((D.colores || {}).fondo || '#ffffff')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(S.descripcion)}">
${S.imagen ? `<meta property="og:image" content="${esc(S.imagen)}">\n` : ''}${sitio ? `<link rel="canonical" href="${esc(sitio)}/">\n` : ''}<script type="application/ld+json">${JSON.stringify(ld)}</script>
<!-- DATOS:fin -->`;

const f = join(dir, 'index.html');
writeFileSync(f, readFileSync(f, 'utf8').replace(/<!-- DATOS:inicio[\s\S]*?<!-- DATOS:fin -->/, bloque));
console.log(`Listo: index.html actualizado para "${N.nombre}".`);
