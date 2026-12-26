/* Copia de revisión en un solo HTML. Usar después de `next build`: toma el CSS de ahí. */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const b64 = (f, t) => `data:${t};base64,${readFileSync(f).toString('base64')}`;
const shim = (f) => resolve('preview/shims', f);
const cambios = [[/^next\/link$/, shim('link.tsx')], [/^next\/image$/, shim('image.tsx')], [/^next\/navigation$/, shim('navigation.ts')], [/\/VideoYouTube$/, shim('video.tsx')], [/\/Mapa$/, shim('mapa.tsx')], [/^@\/lib\/query$/, resolve('preview/ruta.ts')]];
const r = await build({
  entryPoints: ['preview/app.tsx'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2022', jsx: 'automatic', charset: 'utf8',
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.NEXT_PUBLIC_MOSTRAR_PENDIENTES': '"1"', 'process.env.NEXT_PUBLIC_BASE': '""', 'process.env.NEXT_PUBLIC_SITE_URL': '""' },
  plugins: [{ name: 'cambios', setup(b) { for (const [filter, path] of cambios) b.onResolve({ filter }, () => ({ path })); } }],
});
let js = r.outputFiles[0].text.replaceAll('</script', '<\\/script');
const dir = '.next/static/chunks/';
let css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(dir + f, 'utf8')).join('');
css = css.replace(/url\([^)]*\.woff2\)/g, `url(${b64('app/fonts/archivo.woff2', 'font/woff2')})`);
const clase = readFileSync(".next/server/app/index.html", "utf8").match(/<html[^>]*class="([^"]+)"/)?.[1];
const logos = Object.fromEntries(['isotipo-blanco', 'emblema-blanco'].map((n) => [`/logos/${n}.svg`, b64(`public/logos/${n}.svg`, 'image/svg+xml')]));
js = js.replace(/src:`\/logos\/\$\{(\w+)\}\.svg`/, (_, v) => `src:${JSON.stringify(logos)}[\`/logos/\${${v}}.svg\`]`);
if (!js.includes('image/svg+xml') || !clase) throw new Error('No se pudo incrustar el logo o la fuente');
mkdirSync('preview/dist', { recursive: true });
writeFileSync('preview/dist/index.html', `<!DOCTYPE html><html lang="es-AR" class="${clase}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>La Cucha Team</title><meta name="claude:search" content="Vista previa del sitio web de La Cucha Team, centro de entrenamiento con sedes en Villa Urquiza y Florida. Tiene inicio, entrenamiento, sedes, profes, el podcast Cuchame, eventos, buscador de beneficios y formulario de contacto. Fondos negros, naranjas y rojos con titulares anchos. Las fotos son placeholders."><meta name="robots" content="noindex"><style>${css}</style></head><body><div id="app"></div><script>${js}</script></body></html>`);
