// Genera los mockups para la tela en 3D: public/tienda/tela-<prenda>-<color>.webp, con fondo transparente.
// Uso: node scripts/telas.mjs   Necesita Playwright y sharp.
// Chromium dibuja dos láminas por prenda (color y relieve) y acá se ilumina el relieve, como en una foto.
// El logo sale de los archivos oficiales de public/logos, sin modificarlo.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const colores = {
  negra: { base: '#1e1d1d', rib: '#191818', dentro: '#0f0e0e', hilo: '#39373a', logo: 'blanco', contraste: 1.1, suma: 46 },
  blanca: { base: '#f4f2ee', rib: '#eeebe6', dentro: '#cfcac2', hilo: '#c9c4bb', logo: 'negro', contraste: .62, suma: 0 },
};
const logo = (nombre, x, y, alto) => {
  const s = fs.readFileSync(`public/logos/${nombre}.svg`, 'utf8');
  const [, , w, h] = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const ancho = (alto * w) / h;
  return s.slice(s.indexOf('<svg')).replace('<svg', `<svg x="${x - ancho / 2}" y="${y}" width="${ancho}" height="${alto}"`);
};
const doble = (s) => `${s}<g transform="translate(1000 0) scale(-1 1)">${s}</g>`;

/** Lienzo de 1000 x 1000. La prenda toca el borde de arriba, que es de donde cuelga. */
const prendas = {
  remera: {
    alto: 1000,
    forma: 'M372,14 C392,128 608,128 628,14 L770,72 C842,104 872,150 896,214 L986,428 L842,492 L778,360 C772,560 776,790 786,972 C690,996 310,996 214,972 C224,790 228,560 222,360 L158,492 L14,428 L104,214 C128,150 158,104 230,72 Z',
    fondo: 'M372,14 C420,-2 580,-2 628,14 C608,128 392,128 372,14 Z',
    cuello: 'M372,14 C392,128 608,128 628,14', anchoCuello: 27, espalda: 'M372,14 C420,2 580,2 628,14',
    costuras: doble('<path d="M230,72 C204,170 206,270 222,360"/>'),
    pespuntes: 'M214,944 C310,968 690,968 786,944 M213,952 C310,976 690,976 787,952 ' + 'M26,400 L170,464 M23,408 L166,472 M974,400 L830,464 M977,408 L834,472',
    logo: (c) => logo(`emblema-${c}`, 500, 236, 300),
    pliegues: [['M250,96 C300,250 330,420 318,640', 60, .5], ['M752,100 C700,240 660,400 690,620', 60, .5], ['M236,350 C300,420 350,520 352,700', 46, .8], ['M764,350 C712,430 660,540 640,720', 46, .75], ['M300,980 C312,860 286,760 306,640', 54, .8], ['M452,990 C440,880 470,800 448,690', 50, .55], ['M604,990 C620,880 590,780 612,680', 52, .7], ['M714,980 C700,850 726,760 712,600', 46, .6], ['M130,230 C120,310 90,370 72,430', 34, .7], ['M196,190 C176,290 150,380 128,450', 32, .6], ['M868,230 C884,310 910,370 930,430', 34, .7], ['M806,190 C826,290 850,380 872,450', 32, .6], ['M384,96 C420,170 580,176 620,96', 30, .3], ['M232,330 C200,330 170,350 150,390', 24, .7], ['M768,330 C800,330 830,350 850,390', 24, .7]],
  },
  musculosa: {
    alto: 1120,
    forma: 'M262,6 L352,6 C356,190 404,282 500,282 C596,282 644,190 648,6 L738,6 C740,186 768,316 852,372 C842,600 848,880 860,1092 C740,1118 260,1118 140,1092 C152,880 158,600 148,372 C232,316 260,186 262,6 Z',
    fondo: 'M344,6 C368,92 412,136 500,136 C588,136 632,92 656,6 L648,6 C644,190 596,282 500,282 C404,282 356,190 352,6 Z',
    cuello: 'M352,6 C356,190 404,282 500,282 C596,282 644,190 648,6', anchoCuello: 22, espalda: 'M346,6 C370,94 414,138 500,138 C586,138 630,94 654,6',
    sisa: 'M262,6 C260,186 232,316 148,372 M738,6 C740,186 768,316 852,372',
    pespuntes: 'M141,1062 C260,1088 740,1088 859,1062 M141,1070 C260,1096 740,1096 859,1070',
    logo: (c) => logo(`isotipo-${c}`, 500, 372, 292),
    pliegues: [['M300,40 C296,240 290,420 330,640', 50, .6], ['M700,40 C704,240 716,420 668,640', 50, .6], ['M168,384 C240,460 300,560 296,760', 48, .85], ['M832,384 C756,460 696,580 716,780', 48, .8], ['M230,1100 C250,960 214,860 240,720', 56, .8], ['M384,1110 C372,980 408,880 386,760', 52, .6], ['M560,1110 C578,980 546,860 566,760', 52, .6], ['M760,1100 C742,960 780,860 756,730', 54, .75], ['M380,250 C420,330 580,336 620,250', 34, .4], ['M160,520 C200,560 220,640 214,720', 34, .5], ['M840,520 C800,560 784,640 790,720', 34, .5]],
  },
};

const hoja = (p, defs, cuerpo) => `<style>*{margin:0}body{background:transparent}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ${p.alto}" width="1000" height="${p.alto}"><defs><clipPath id="f"><path d="${p.forma}"/></clipPath><clipPath id="d"><path d="${p.fondo}"/></clipPath>${defs}</defs>${cuerpo}</svg>`;
/** Acanalado: una línea gruesa cortada en rayitas, que quedan siempre perpendiculares al borde. */
const canale = (d, ancho, c, clip) => `<g clip-path="url(#${clip})" fill="none"><path d="${d}" stroke="${c.rib}" stroke-width="${ancho * 2}"/><path d="${d}" stroke="${c.hilo}" stroke-opacity=".55" stroke-width="${ancho * 2}" stroke-dasharray="1.6 3.6"/></g>`;

const color = (p, c) => hoja(p, '', `
  <path d="${p.fondo}" fill="${c.dentro}"/>${canale(p.espalda, 17, c, 'd')}
  <g clip-path="url(#f)">
    <rect width="1000" height="${p.alto}" fill="${c.base}"/>
    <path d="${p.cuello}" fill="none" stroke="${c.hilo}" stroke-width="${p.anchoCuello * 2 + 16}" stroke-dasharray="6 4"/>
    <path d="${p.cuello}" fill="none" stroke="${c.base}" stroke-width="${p.anchoCuello * 2 + 12}"/>
    ${canale(p.cuello, p.anchoCuello, c, 'f')}${p.sisa ? canale(p.sisa, 17, c, 'f') : ''}
    <g fill="none" stroke="${c.hilo}" stroke-width="2.4">${p.costuras ?? ''}<path d="${p.pespuntes}" stroke-dasharray="7 4" stroke-width="1.8"/></g>
    ${p.logo(c.logo)}
  </g>`);

const relieve = (p) => hoja(p, `<filter id="b12" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
  <filter id="arruga" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0065 .0032" numOctaves="4" seed="23"/><feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"/></filter>`, `
  <rect width="1000" height="${p.alto}" fill="#777"/><rect width="1000" height="${p.alto}" filter="url(#arruga)" opacity=".62"/>
  <g filter="url(#b12)" fill="none" stroke-linecap="round">${p.pliegues.map(([d, w, f]) => `<path d="${d}" stroke="#fff" stroke-opacity="${f * .62}" stroke-width="${w * .55}"/><path d="${d}" stroke="#000" stroke-opacity="${f * .4}" stroke-width="${w * .5}" transform="translate(${w * .8} 6)"/>`).join('')}</g>`);
/** Bordes y costuras, con relieve fino. */
const costuras = (p) => hoja(p, '', `<rect width="1000" height="${p.alto}" fill="#000"/><path d="${p.forma}" fill="#999"/>
  <g clip-path="url(#f)" fill="none"><path d="${p.cuello}" stroke="#fff" stroke-width="${p.anchoCuello * 2}"/>${p.sisa ? `<path d="${p.sisa}" stroke="#fff" stroke-width="34"/>` : ''}<g stroke="#444" stroke-width="5">${p.costuras ?? ''}<path d="${p.pespuntes}" stroke-width="3"/></g></g>`);

/** Desenfoque de caja, tres pasadas: casi gaussiano y sin escalones. */
function suavizar(a, w, h, r) {
  let o = a;
  for (let k = 0; k < 3; k++) for (const [paso, n, lineas, salto] of [[1, w, h, w], [w, h, w, 1]]) {
    const s = new Float32Array(o.length);
    for (let l = 0; l < lineas; l++) {
      const i0 = l * salto; let t = 0;
      const en = (i) => o[i0 + Math.max(0, Math.min(n - 1, i)) * paso];
      for (let i = -r; i <= r; i++) t += en(i);
      for (let i = 0; i < n; i++) { s[i0 + i * paso] = t / (2 * r + 1); t += en(i + r + 1) - en(i - r); }
    }
    o = s;
  }
  return o;
}
const azar = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

const b = await chromium.launch();
const pag = await b.newPage({ viewport: { width: 1000, height: 1120 }, deviceScaleFactor: 1.25 });
const foto = async (html, alto) => {
  await pag.setViewportSize({ width: 1000, height: alto }); await pag.setContent(html);
  const { data, info } = await sharp(await pag.screenshot({ omitBackground: true })).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
};
for (const [n, p] of Object.entries(prendas)) {
  const g = await foto(relieve(p), p.alto), f = await foto(costuras(p), p.alto);
  const { w, h } = g, gris = (x) => Float32Array.from({ length: w * h }, (_, i) => x.data[i * 4]);
  const G = suavizar(gris(g), w, h, 4), F = suavizar(gris(f), w, h, 2), B = suavizar(gris(f), w, h, 12);
  for (const [cn, c] of Object.entries(colores)) {
    const { data } = await foto(color(p, c), p.alto);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!data[i * 4 + 3]) continue;
      const e = (A, dx, dy) => A[Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))];
      const pend = (A, k) => [(e(A, 1, 0) - e(A, -1, 0)) * k, (e(A, 0, 1) - e(A, 0, -1)) * k];
      const [a1, b1] = pend(G, .125), [a2, b2] = pend(F, .014), [a3, b3] = pend(B, .022);
      const nx = -(a1 + a2 + a3), ny = -(b1 + b2 + b3), l = Math.hypot(nx, ny, 1);
      // Luz de arriba a la izquierda. Vale 0 en la tela plana, para no cambiarle el color.
      const luz = Math.max(-.6, Math.min(.55, (nx * -.52 + ny * -.5 + .69) / l / .69 - 1)) * c.contraste + (azar(i) - .5) * .022;
      for (let k = 0; k < 3; k++) data[i * 4 + k] = Math.max(0, Math.min(255, data[i * 4 + k] * (1 + luz) + luz * c.suma * (data[i * 4 + k] < 120 ? 1 : 0)));
    }
    await sharp(data, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 86, alphaQuality: 100 }).toFile(`public/tienda/tela-${n}-${cn}.webp`);
  }
}
await b.close();
