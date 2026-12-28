// QA: rutas, overflow, imágenes, links internos, h1 y errores de consola, en seis anchos.
// Uso: npm run build && npm start, y en otra terminal: npm run qa [-- --fotos]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.QA_URL ?? 'http://localhost:3000';
const fotos = process.argv.includes('--fotos');
const anchos = [1440, 1280, 1024, 768, 390, 375];
const b = await chromium.launch();
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const rutas = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
const links = new Set(); let fallas = 0;
const falla = (...a) => { fallas++; console.log('✗', ...a); };
if (fotos) mkdirSync('qa-shots', { recursive: true });
const revisar = async (w) => {
  const p = await b.newPage({ viewport: { width: w, height: w < 700 ? 844 : 900 }, reducedMotion: 'reduce' });
  let r = '';
  p.on('pageerror', (e) => falla(w, r, 'JS:', e.message));
  p.on('console', (m) => m.type() === 'error' && falla(w, r, 'consola:', m.text()));
  for (r of rutas) {
    const res = await p.goto(base + r, { waitUntil: 'load' });
    if (res.status() !== 200) falla(w, r, res.status());
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((f) => setTimeout(f, 40)); } });
    await p.waitForTimeout(150);
    const d = await p.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      afuera: [...document.querySelectorAll('h1,h2,h3,p,a,button,input,dd')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > innerWidth + 1 || q.left < -1) && !e.closest('.tira,.desliza-lista,.ideas,.filtros,.banda,.saltar,.cuchame-titulo,.panel') && getComputedStyle(e).position !== 'fixed'; }).map((e) => `${e.tagName}:${e.textContent.slice(0, 30)}`),
      pisados: [...document.querySelectorAll('h1,h2,h3')].filter((e) => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect().right > e.getBoundingClientRect().right + 2 && !e.closest('.sr-only') && !e.classList.contains('sr-only') && !e.querySelector('.cuchame-titulo,.sr-only'); }).map((e) => e.textContent.slice(0, 40)),
      h1: document.querySelectorAll('h1').length,
      rotas: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
      links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
      titulo: document.title,
    }));
    if (d.over > 0) falla(w, r, 'overflow', d.over);
    if (d.afuera.length) falla(w, r, 'fuera de pantalla', d.afuera);
    if (d.pisados.length) falla(w, r, 'título más ancho que su columna', d.pisados);
    if (d.h1 !== 1) falla(w, r, 'h1 =', d.h1);
    if (d.rotas.length) falla(w, r, 'imágenes rotas', d.rotas);
    d.links.forEach((l) => links.add(l.split(/[?#]/)[0]));
    if (fotos) { await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(100); await p.screenshot({ path: `qa-shots/${w}${r.replaceAll('/', '_')}.png`, fullPage: true }); }
  }
  await p.close();
};
for (let i = 0; i < anchos.length; i += 3) await Promise.all(anchos.slice(i, i + 3).map(revisar));
// Menú del celular, con las animaciones prendidas: tiene que entrar en pantalla, verse cómo cerrarlo y llevar a cada página.
const menu = async ([w, h]) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const abrir = async () => { await p.click('[aria-label="Abrir menú"]'); await p.waitForTimeout(1100); };
  const tapado = (s) => p.evaluate((q) => { const e = document.querySelector(q), c = e.getBoundingClientRect(); return !e.contains(document.elementFromPoint(c.x + c.width / 2, c.y + c.height / 2)); }, s);
  await p.goto(base); await p.waitForTimeout(900); await p.mouse.wheel(0, 900); await p.waitForTimeout(300); await abrir();
  for (const s of ['.nav-abrir', '.nav-logo']) if (await tapado(s)) falla('menú', w, h, s, 'tapado');
  if (h > 600 && await p.evaluate(() => { const m = document.querySelector('.menu'); return m.scrollHeight > m.clientHeight + 1; })) falla('menú', w, h, 'no entra en pantalla');
  if (fotos) await p.screenshot({ path: `qa-shots/menu-${w}x${h}.png` });
  await p.click('.nav-abrir'); await p.waitForTimeout(500);
  if (await p.locator('.menu').count()) falla('menú', w, h, 'no cierra');
  const destinos = await (await abrir(), p.$$eval('.menu a[href^="/"], .menu a[href*="/lacucha-web"]', (l) => l.map((a) => a.getAttribute('href'))));
  for (const d of new Set(destinos)) {
    if (!await p.locator('.menu').count()) await abrir();
    await p.locator(`.menu a[href="${d}"]`).first().click(); await p.waitForURL((u) => u.pathname === d); await p.waitForTimeout(700);
    if (await p.locator('.menu').count()) falla('menú', d, 'queda abierto');
    if (await p.evaluate(() => scrollY > 5 || document.body.style.overflow || document.querySelector('main').inert)) falla('menú', d, 'no arranca arriba o queda bloqueada');
  }
  await p.close();
};
await Promise.all([[390, 667], [375, 640], [768, 1024], [740, 360]].map(menu));
for (const l of links) { const s = (await fetch(base + l)).status; if (s !== 200) falla('link', l, s); }
await b.close();
console.log(`${rutas.length} rutas × ${anchos.length} anchos, ${links.size} links internos, ${fallas} fallas`);
process.exit(fallas ? 1 : 0);
