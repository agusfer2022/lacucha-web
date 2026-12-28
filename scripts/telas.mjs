// Genera los mockups para la tela en 3D: public/tienda/tela-<prenda>-<color>[-lema].webp, con fondo transparente.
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
const fuente = `@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${fs.readFileSync('app/fonts/archivo.woff2').toString('base64')});font-weight:100 900;font-stretch:62% 125%}`;
/** El lema, con la tipografía y el corte de la portada de la web. `ancho` es lo que ocupa "MEJORA". */
const lema = (c, x, y, ancho) => {
  const cuerpo = ancho / 5.68, tinta = c.logo === 'blanco' ? '#f6f3ed' : '#0d0b0b';
  return `<g font-family="Archivo" font-weight="900" font-size="${cuerpo}" letter-spacing="${-cuerpo * .035}" style="font-stretch:125%">${['SE', 'MEJORA', 'O SE', 'MEJORA'].map((t, i) => `<text x="${x}" y="${y + cuerpo * (.72 + i * .84)}" fill="${i < 2 ? tinta : '#ee5630'}">${t}</text>`).join('')}</g>`;
};
const doble = (s) => `${s}<g transform="translate(1000 0) scale(-1 1)">${s}</g>`;

/** Escala y corre un trazo. */
const mover = (d, s, dx, dy) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${(x * s + dx).toFixed(1)},${(y * s + dy).toFixed(1)}`);
const bz = (d) => mover(d, 1.2, 20, -25);
const par = (d) => `${mover(d, 1.25, -92, -131)} ${mover(d, 1.25, 338, -131)}`;
/** Lienzo de 1000 de ancho. La prenda toca el borde de arriba, que es de donde cuelga. */
const prendas = {
  remera: {
    alto: 1000,
    forma: 'M372,14 C392,128 608,128 628,14 L770,72 C842,104 872,150 896,214 L986,428 L842,492 L778,360 C772,560 776,790 786,972 C690,996 310,996 214,972 C224,790 228,560 222,360 L158,492 L14,428 L104,214 C128,150 158,104 230,72 Z',
    fondo: 'M372,14 C420,-2 580,-2 628,14 C608,128 392,128 372,14 Z',
    cuello: 'M372,14 C392,128 608,128 628,14', anchoCuello: 27, espalda: 'M372,14 C420,2 580,2 628,14',
    costuras: doble('<path d="M230,72 C204,170 206,270 222,360"/>'),
    pespuntes: 'M214,944 C310,968 690,968 786,944 M213,952 C310,976 690,976 787,952 ' + 'M26,400 L170,464 M23,408 L166,472 M974,400 L830,464 M977,408 L834,472',
    logo: (c) => logo(`emblema-${c}`, 500, 236, 300), lema: (c) => lema(c, 266, 208, 468),
    pliegues: [['M250,96 C300,250 330,420 318,640', 60, .5], ['M752,100 C700,240 660,400 690,620', 60, .5], ['M236,350 C300,420 350,520 352,700', 46, .8], ['M764,350 C712,430 660,540 640,720', 46, .75], ['M300,980 C312,860 286,760 306,640', 54, .8], ['M452,990 C440,880 470,800 448,690', 50, .55], ['M604,990 C620,880 590,780 612,680', 52, .7], ['M714,980 C700,850 726,760 712,600', 46, .6], ['M130,230 C120,310 90,370 72,430', 34, .7], ['M196,190 C176,290 150,380 128,450', 32, .6], ['M868,230 C884,310 910,370 930,430', 34, .7], ['M806,190 C826,290 850,380 872,450', 32, .6], ['M384,96 C420,170 580,176 620,96', 30, .3], ['M232,330 C200,330 170,350 150,390', 24, .7], ['M768,330 C800,330 830,350 850,390', 24, .7]],
  },
  musculosa: {
    alto: 1120,
    forma: 'M262,6 L352,6 C356,190 404,282 500,282 C596,282 644,190 648,6 L738,6 C740,186 768,316 852,372 C842,600 848,880 860,1092 C740,1118 260,1118 140,1092 C152,880 158,600 148,372 C232,316 260,186 262,6 Z',
    fondo: 'M344,6 C368,92 412,136 500,136 C588,136 632,92 656,6 L648,6 C644,190 596,282 500,282 C404,282 356,190 352,6 Z',
    cuello: 'M352,6 C356,190 404,282 500,282 C596,282 644,190 648,6', anchoCuello: 22, espalda: 'M346,6 C370,94 414,138 500,138 C586,138 630,94 654,6',
    sisa: 'M262,6 C260,186 232,316 148,372 M738,6 C740,186 768,316 852,372',
    pespuntes: 'M141,1062 C260,1088 740,1088 859,1062 M141,1070 C260,1096 740,1096 859,1070',
    logo: (c) => logo(`isotipo-${c}`, 500, 372, 292), lema: (c) => lema(c, 212, 392, 576),
    pliegues: [['M300,40 C296,240 290,420 330,640', 50, .6], ['M700,40 C704,240 716,420 668,640', 50, .6], ['M168,384 C240,460 300,560 296,760', 48, .85], ['M832,384 C756,460 696,580 716,780', 48, .8], ['M230,1100 C250,960 214,860 240,720', 56, .8], ['M384,1110 C372,980 408,880 386,760', 52, .6], ['M560,1110 C578,980 546,860 566,760', 52, .6], ['M760,1100 C742,960 780,860 756,730', 54, .75], ['M380,250 C420,330 580,336 620,250', 34, .4], ['M160,520 C200,560 220,640 214,720', 34, .5], ['M840,520 C800,560 784,640 790,720', 34, .5]],
  },
  buzo: {
    alto: 1000,
    forma: bz('M270,196 C196,210 146,240 124,320 L30,740 L120,766 L196,452 C200,570 198,690 192,812 L608,812 C602,690 600,570 604,452 L680,766 L770,740 L676,320 C654,240 604,210 530,196 C480,240 320,240 270,196 Z'),
    capucha: bz('M262,214 C226,86 306,26 400,26 C494,26 574,86 538,214 C500,262 300,262 262,214 Z'), fondo: bz('M318,206 C286,112 338,72 400,72 C462,72 514,112 482,206 C452,238 348,238 318,206 Z'),
    costuras: `<path d="${bz('M270,196 C222,276 202,360 196,452 M530,196 C578,276 598,360 604,452 M270,196 C320,240 480,240 530,196')}"/>`,
    bandas: ['M192,762 L608,762 L608,812 L192,812 Z', 'M43,682 L136,706 L120,766 L30,740 Z', 'M757,682 L664,706 L680,766 L770,740 Z'].map(bz),
    bolsillo: bz('M290,590 L510,590 L560,762 L240,762 Z'), cordones: bz('M356,232 C352,290 348,320 352,384 M444,232 C448,290 454,320 446,370'),
    logo: (c) => logo(`isotipo-${c}`, 500, 452, 172),
    pliegues: [[bz('M206,440 C250,480 290,520 300,590'), 46, .8], [bz('M594,440 C550,490 520,530 506,600'), 46, .8], [bz('M150,330 C140,440 110,540 80,680'), 40, .8], [bz('M650,330 C664,440 690,540 720,680'), 40, .8], [bz('M120,440 C130,480 120,520 96,560'), 30, .7], [bz('M690,440 C676,480 690,530 712,570'), 30, .7], [bz('M230,760 C240,680 214,620 222,540'), 44, .7], [bz('M574,760 C560,680 590,620 580,540'), 44, .7], [bz('M290,90 C262,130 262,170 280,210'), 30, .8], [bz('M510,90 C538,130 538,170 520,210'), 30, .8]],
  },
  short: {
    alto: 1120,
    forma: 'M210,6 L790,6 C812,220 862,520 896,772 C790,812 640,818 540,796 L500,430 L460,796 C360,818 210,812 104,772 C138,520 188,220 210,6 Z',
    costuras: '<path d="M500,84 L500,430 M204,84 C250,130 262,190 244,280 M796,84 C750,130 738,190 756,280"/>',
    bandas: ['M210,6 L790,6 L798,84 L202,84 Z'], cordones: 'M478,62 C466,130 458,170 468,232 M522,62 C534,140 542,164 530,214',
    pespuntes: 'M109,738 C214,780 360,786 457,764 M891,738 C786,780 640,786 543,764 M108,746 C214,788 360,794 458,772 M892,746 C786,788 640,794 542,772',
    logo: (c) => logo(`isotipo-${c}`, 742, 512, 168),
    pliegues: [['M500,300 C420,340 340,352 250,330', 40, .8], ['M500,300 C580,340 660,352 750,330', 40, .8], ['M490,430 C440,500 420,600 424,740', 46, .8], ['M512,430 C560,500 580,600 576,740', 46, .7], ['M300,100 C290,260 250,420 230,760', 48, .7], ['M700,100 C716,260 740,400 770,500', 46, .6], ['M380,110 C390,240 350,480 340,760', 40, .5], ['M640,110 C620,280 660,480 660,760', 40, .5], ['M160,560 C150,640 160,700 150,760', 34, .6], ['M850,560 C850,640 836,700 850,760', 34, .6]],
  },
  pantalon: {
    alto: 1120,
    forma: 'M280,6 L720,6 C750,150 766,290 756,440 C744,660 728,880 712,1106 L560,1106 C556,860 536,620 500,384 C464,620 444,860 440,1106 L288,1106 C272,880 256,660 244,440 C234,290 250,150 280,6 Z',
    costuras: '<path d="M500,76 L500,384 M270,76 C310,120 322,180 306,262 M730,76 C690,120 678,180 694,262"/>',
    bandas: ['M280,6 L720,6 L732,76 L268,76 Z', 'M284,1044 L440.500,1044 L440,1106 L288,1106 Z', 'M559.500,1044 L716,1044 L712,1106 L560,1106 Z'], cordones: 'M482,56 C470,120 464,160 472,214 M518,56 C530,124 536,150 526,200',
    logo: (c) => logo(`isotipo-${c}`, 672, 330, 130),
    pliegues: [['M500,290 C430,330 350,340 262,322', 36, .8], ['M500,290 C570,330 650,340 738,322', 36, .8], ['M262,580 C320,606 380,606 452,584', 34, .75], ['M738,590 C680,616 620,616 548,592', 34, .75], ['M270,650 C330,640 390,660 446,690', 30, .6], ['M730,660 C670,650 610,670 554,700', 30, .6], ['M340,100 C350,300 330,460 344,560', 40, .5], ['M640,100 C628,300 650,440 640,560', 40, .5], ['M300,900 C350,930 400,930 440,900', 34, .8], ['M700,900 C650,930 600,930 560,900', 34, .8], ['M292,980 C340,1010 390,1010 440,984', 32, .8], ['M708,980 C660,1010 610,1010 560,984', 32, .8], ['M370,720 C360,800 380,860 366,940', 36, .5], ['M630,720 C642,800 620,860 636,940', 36, .5]],
  },
  medias: {
    alto: 1120,
    forma: par('M170,110 L318,110 C322,250 312,380 318,500 C326,560 372,590 420,634 C476,690 440,776 362,770 C300,764 250,706 206,656 C172,616 168,560 174,500 C182,380 172,250 170,110 Z'),
    bandas: ['M170,110 L318,110 L319,176 L172,176 Z'].flatMap((d) => [mover(d, 1.25, -92, -131), mover(d, 1.25, 338, -131)]),
    costuras: `<path d="${par('M356,590 C340,640 350,710 400,762 M176,540 C214,560 236,600 222,672')}"/>`,
    franjas: par('M160,204 L330,204 M160,230 L330,230'),
    logo: (c) => logo(`isotipo-${c}`, 214, 236, 150) + logo(`isotipo-${c}`, 644, 236, 150),
    pliegues: [[par('M180,540 C230,550 280,530 318,500'), 26, .9], [par('M184,580 C240,590 300,560 330,540'), 24, .8], [par('M200,620 C250,620 310,600 350,570'), 22, .7], [par('M200,200 C206,330 196,430 204,520'), 26, .5], [par('M290,200 C284,330 296,430 288,500'), 26, .5], [par('M260,690 C310,700 370,690 420,650'), 26, .6]],
  },
};

const hoja = (p, defs, cuerpo) => `<style>${fuente}*{margin:0}body{background:transparent}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ${p.alto}" width="1000" height="${p.alto}"><defs><clipPath id="f"><path d="${p.forma}"/></clipPath><clipPath id="d"><path d="${p.fondo ?? ''}"/></clipPath>${defs}</defs>${cuerpo}</svg>`;
/** Acanalado: una línea gruesa cortada en rayitas, que quedan siempre perpendiculares al borde. */
const canale = (d, ancho, c, clip) => `<g clip-path="url(#${clip})" fill="none"><path d="${d}" stroke="${c.rib}" stroke-width="${ancho * 2}"/><path d="${d}" stroke="${c.hilo}" stroke-opacity=".55" stroke-width="${ancho * 2}" stroke-dasharray="1.6 3.6"/></g>`;

const color = (p, c, estampa) => hoja(p, `<pattern id="canal" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M2,0 V6" stroke="${c.hilo}" stroke-opacity=".7" stroke-width="1.8"/></pattern>`, `
  ${p.capucha ? `<path d="${p.capucha}" fill="${c.base}"/>` : ''}${p.fondo ? `<path d="${p.fondo}" fill="${c.dentro}"/>${p.espalda ? canale(p.espalda, 17, c, 'd') : `<path d="${p.fondo}" fill="none" stroke="${c.hilo}" stroke-width="5" stroke-dasharray="7 4"/>`}` : ''}
  <g clip-path="url(#f)">
    <rect width="1000" height="${p.alto}" fill="${c.base}"/>
    ${p.cuello ? `<path d="${p.cuello}" fill="none" stroke="${c.hilo}" stroke-width="${p.anchoCuello * 2 + 16}" stroke-dasharray="6 4"/>
    <path d="${p.cuello}" fill="none" stroke="${c.base}" stroke-width="${p.anchoCuello * 2 + 12}"/>
    ${canale(p.cuello, p.anchoCuello, c, 'f')}` : ''}${p.bolsillo ? `<path d="${p.bolsillo}" fill="${c.base}" stroke="${c.hilo}" stroke-width="4"/>` : ''}
    ${(p.bandas ?? []).map((d) => `<path d="${d}" fill="${c.rib}"/><path d="${d}" fill="url(#canal)" stroke="${c.hilo}" stroke-width="3"/>`).join('')}${p.franjas ? `<path d="${p.franjas}" stroke="${c.logo === 'blanco' ? '#f6f3ed' : '#0d0b0b'}" stroke-width="14"/>` : ''}${p.sisa ? canale(p.sisa, 17, c, 'f') : ''}
    <g fill="none" stroke="${c.hilo}" stroke-width="2.4">${p.costuras ?? ''}<path d="${p.pespuntes ?? ''}" stroke-dasharray="7 4" stroke-width="1.8"/></g>
    ${estampa === 'lema' ? p.lema(c) : p.logo(c.logo)}
  </g>${p.cordones ? `<g fill="none" stroke-linecap="round"><path d="${p.cordones}" stroke="#000" stroke-opacity=".3" stroke-width="13" transform="translate(4 6)"/><path d="${p.cordones}" stroke="${c.logo === 'blanco' ? '#f1ede6' : '#fffdf9'}" stroke-width="10"/><path d="${p.cordones}" stroke="#8a837a" stroke-opacity=".5" stroke-width="10" stroke-dasharray="1.5 5" stroke-linecap="butt"/></g>` : ''}`);

const relieve = (p) => hoja(p, `<filter id="b12" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="13"/></filter>
  <filter id="arruga" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0065 .0032" numOctaves="4" seed="23"/><feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"/></filter>`, `
  <rect width="1000" height="${p.alto}" fill="#777"/><rect width="1000" height="${p.alto}" filter="url(#arruga)" opacity=".62"/>
  <g filter="url(#b12)" fill="none" stroke-linecap="round">${p.pliegues.map(([d, w, f]) => `<path d="${d}" stroke="#fff" stroke-opacity="${f * .62}" stroke-width="${w * .55}"/><path d="${d}" stroke="#000" stroke-opacity="${f * .4}" stroke-width="${w * .5}" transform="translate(${w * .8} 6)"/>`).join('')}</g>`);
/** Bordes y costuras, con relieve fino. */
const costuras = (p) => hoja(p, '', `<rect width="1000" height="${p.alto}" fill="#000"/>${p.capucha ? `<path d="${p.capucha}" fill="#777"/><path d="${p.fondo}" fill="#222"/>` : ''}<path d="${p.forma}" fill="#999"/>
  <g clip-path="url(#f)" fill="none">${p.cuello ? `<path d="${p.cuello}" stroke="#fff" stroke-width="${p.anchoCuello * 2}"/>` : ''}${p.bolsillo ? `<path d="${p.bolsillo}" fill="#c4c4c4"/>` : ''}${(p.bandas ?? []).map((d) => `<path d="${d}" fill="#d8d8d8"/>`).join('')}${p.sisa ? `<path d="${p.sisa}" stroke="#fff" stroke-width="34"/>` : ''}<g stroke="#444" stroke-width="5">${p.costuras ?? ''}<path d="${p.pespuntes ?? ''}" stroke-width="3"/></g></g>`);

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
  await pag.setViewportSize({ width: 1000, height: alto }); await pag.setContent(html); await pag.evaluate(() => document.fonts.ready);
  const { data, info } = await sharp(await pag.screenshot({ omitBackground: true })).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
};
for (const [n, p] of Object.entries(prendas)) {
  const g = await foto(relieve(p), p.alto), f = await foto(costuras(p), p.alto);
  const { w, h } = g, gris = (x) => Float32Array.from({ length: w * h }, (_, i) => x.data[i * 4]);
  const G = suavizar(gris(g), w, h, 4), F = suavizar(gris(f), w, h, 2), B = suavizar(gris(f), w, h, 12);
  for (const [cn, c] of Object.entries(colores)) for (const estampa of p.lema ? ['logo', 'lema'] : ['logo']) {
    const { data } = await foto(color(p, c, estampa), p.alto);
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
    await sharp(data, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 86, alphaQuality: 100 }).toFile(`public/tienda/tela-${n}-${cn}${estampa === 'lema' ? '-lema' : ''}.webp`);
  }
}
await b.close();
