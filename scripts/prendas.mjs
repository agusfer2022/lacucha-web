// Dibuja las prendas de muestra de la tienda en public/tienda/<prenda>-<color>.webp.
// Uso: node scripts/prendas.mjs [--lamina archivo.png]   Necesita Playwright y sharp.
// El logo sale de los archivos oficiales de public/logos, sin modificarlo.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const colores = {
  negro: { base: '#1d1a19', luz: .16, sombra: .55, costura: '#000', logo: 'blanco', rib: '#141211' },
  crudo: { base: '#f4eee2', luz: .6, sombra: .17, costura: '#a79f8f', logo: 'negro', rib: '#ebe4d6' },
  naranja: { base: '#ee5630', luz: .28, sombra: .3, costura: '#a83311', logo: 'negro', rib: '#dd4822' },
};
const logo = (nombre, x, y, alto) => {
  const s = fs.readFileSync(`public/logos/${nombre}.svg`, 'utf8');
  const [, , w, h] = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const ancho = alto * w / h;
  return s.slice(s.indexOf('<svg')).replace('<svg', `<svg x="${x - ancho / 2}" y="${y}" width="${ancho}" height="${alto}"`);
};
const esp = (s) => s + `<g transform="translate(800 0) scale(-1 1)">${s}</g>`;
/** forma, pliegues (d, grosor, claro), costuras y piezas de puño o cintura. Lienzo de 800 x 900. */
const prendas = {
  remera: {
    forma: 'M300,96 C330,146 470,146 500,96 L588,126 C640,146 682,192 706,254 L758,388 L644,440 L606,356 C602,500 604,660 612,806 C540,826 260,826 188,806 C196,660 198,500 194,356 L156,440 L42,388 L94,254 C118,192 160,146 212,126 Z',
    fondo: 'M300,96 C340,72 460,72 500,96 C470,150 330,150 300,96 Z',
    pliegues: [['M200,350 C260,420 300,440 340,560', 34], ['M600,350 C560,440 500,470 470,600', 34], ['M230,790 C250,690 300,640 290,540', 30], ['M560,800 C550,700 500,650 520,560', 28, 1], ['M210,240 C250,300 290,330 330,340', 26, 1], ['M600,230 C560,290 520,320 480,330', 24], ['M110,300 C130,340 140,370 146,420', 22], ['M690,290 C672,340 664,370 656,420', 22]],
    costuras: esp('M212,126 C190,200 188,280 194,356') , rib: ['M300,96 C330,146 470,146 500,96', 20], ruedo: 'M190,786 C262,806 538,806 610,786 M50,372 L160,420 M750,372 L640,420',
    logo: (c) => logo(`emblema-${c}`, 400, 250, 250),
  },
  musculosa: {
    forma: 'M286,84 C292,190 318,250 400,250 C482,250 508,190 514,84 L576,84 C578,210 596,296 650,340 C632,480 636,660 640,806 C560,828 240,828 160,806 C164,660 168,480 150,340 C204,296 222,210 224,84 Z',
    fondo: 'M286,84 C300,170 330,196 400,196 C470,196 500,170 514,84 C508,190 482,250 400,250 C318,250 292,190 286,84 Z',
    pliegues: [['M180,360 C250,420 300,460 330,600', 34], ['M620,360 C560,430 510,480 490,620', 34], ['M210,800 C240,700 290,650 280,560', 30], ['M590,800 C570,700 520,650 530,580', 28, 1], ['M250,240 C270,320 300,360 350,390', 24, 1]],
    rib: ['M286,84 C292,190 318,250 400,250 C482,250 508,190 514,84', 16], ribs2: 'M224,84 C222,210 204,296 150,340 M576,84 C578,210 596,296 650,340', ruedo: 'M162,786 C240,808 560,808 638,786',
    logo: (c) => logo(`isotipo-${c}`, 400, 340, 210),
  },
  buzo: {
    forma: 'M270,196 C196,210 146,240 124,320 L30,740 L120,766 L196,452 C200,570 198,690 192,812 L608,812 C602,690 600,570 604,452 L680,766 L770,740 L676,320 C654,240 604,210 530,196 C480,240 320,240 270,196 Z',
    capucha: 'M262,206 C226,86 306,26 400,26 C494,26 574,86 538,206 C500,262 300,262 262,206 Z', fondo: 'M318,200 C286,112 338,72 400,72 C462,72 514,112 482,200 C452,238 348,238 318,200 Z',
    pliegues: [['M190,440 C240,470 290,480 330,540', 34], ['M610,440 C560,470 520,490 480,540', 34], ['M150,330 C140,440 110,540 80,680', 32], ['M650,330 C664,440 690,540 720,680', 32], ['M160,280 C150,380 130,470 110,560', 20, 1], ['M640,290 C652,380 676,470 694,560', 20, 1], ['M280,250 C300,310 340,340 400,350', 24, 1]],
    costuras: esp('M270,206 C220,280 200,360 196,452'), bandas: ['M192,762 L608,762 L608,812 L192,812 Z', 'M43,682 L136,706 L120,766 L30,740 Z', 'M757,682 L664,706 L680,766 L770,740 Z'],
    bolsillo: 'M290,590 L510,590 L560,762 L240,762 Z', cordones: 'M352,232 C350,290 346,320 350,380 M448,232 C450,290 456,320 448,366',
    logo: (c) => logo(`isotipo-${c}`, 400, 410, 140),
  },
  short: {
    forma: 'M216,150 L584,150 C610,300 650,480 676,650 C590,682 500,678 436,664 L400,420 L364,664 C300,678 210,682 124,650 C150,480 190,300 216,150 Z',
    pliegues: [['M400,300 C340,340 280,350 220,340', 30], ['M400,300 C460,340 520,350 580,340', 30], ['M220,250 C230,400 200,520 190,650', 34], ['M580,250 C570,400 600,520 612,650', 34], ['M300,230 C310,400 290,520 290,660', 22, 1], ['M500,230 C490,400 516,520 516,660', 22, 1]],
    costuras: 'M400,206 L400,420' + ' M206,240 C236,280 240,320 232,380 M594,240 C564,280 560,320 568,380', bandas: ['M216,150 L584,150 L592,206 L208,206 Z'], cordones: 'M384,190 C376,240 370,260 376,300 M416,190 C424,240 430,256 422,290',
    ruedo: 'M130,628 C214,658 302,654 367,642 M670,628 C586,658 498,654 433,642', logo: (c) => logo(`isotipo-${c}`, 560, 470, 110),
  },
  pantalon: {
    forma: 'M246,56 L554,56 C584,180 596,300 586,430 C578,580 564,720 552,856 L444,856 C440,680 424,480 400,330 C376,480 360,680 356,856 L248,856 C236,720 222,580 214,430 C204,300 216,180 246,56 Z',
    pliegues: [['M400,240 C350,280 290,290 230,280', 28], ['M400,240 C450,280 510,290 570,280', 28], ['M240,470 C280,490 320,490 356,470', 26], ['M560,470 C520,490 480,490 444,470', 26], ['M300,200 C310,400 296,600 300,780', 28, 1], ['M500,200 C490,400 506,600 500,780', 28, 1], ['M250,720 C290,740 320,740 350,720', 24], ['M550,720 C510,740 480,740 450,720', 24]],
    costuras: 'M400,110 L400,330 M236,150 C262,190 266,230 258,290 M564,150 C538,190 534,230 542,290', bandas: ['M246,56 L554,56 L562,110 L238,110 Z', 'M242,800 L357,800 L356,856 L248,856 Z', 'M443,800 L558,800 L552,856 L444,856 Z'], cordones: 'M386,96 C378,150 372,170 378,206 M414,96 C422,150 428,164 420,196',
    logo: (c) => logo(`isotipo-${c}`, 512, 330, 90),
  },
  medias: {
    forma: 'M170,110 L318,110 C322,250 312,380 318,500 C326,560 372,590 420,634 C476,690 440,776 362,770 C300,764 250,706 206,656 C172,616 168,560 174,500 C182,380 172,250 170,110 Z M440,150 L588,150 C592,290 582,400 588,500 C596,560 642,590 690,634 C746,690 710,776 632,770 C570,764 520,706 476,656 C442,616 438,560 444,500 C452,400 442,290 440,150 Z',
    pliegues: [['M180,560 C230,560 280,540 316,510', 22], ['M190,610 C240,610 300,580 330,550', 18, 1], ['M450,560 C500,560 550,540 586,510', 22], ['M460,610 C510,610 570,580 600,550', 18, 1], ['M210,200 C206,330 212,430 206,520', 20, 1], ['M480,230 C476,350 482,440 476,520', 20, 1]],
    bandas: ['M170,110 L318,110 L319,180 L172,180 Z', 'M440,150 L588,150 L589,220 L442,220 Z'], franjas: 'M172,206 L319,206 M172,230 L319,230 M442,246 L589,246 M442,270 L589,270', costuras: 'M356,590 C340,640 350,710 400,762 M626,590 C610,640 620,710 670,762',
    logo: (c) => logo(`isotipo-${c}`, 246, 280, 120) + logo(`isotipo-${c}`, 516, 320, 120),
  },
};
const svg = (p, c) => {
  const luces = (p.pliegues ?? []).map(([d, w, claro]) => `<path d="${d}" fill="none" stroke="${claro ? '#fff' : '#000'}" stroke-opacity="${claro ? c.luz : c.sombra * .62}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const costura = (d, extra = '') => d ? `<path d="${d}" fill="none" stroke="${c.costura}" stroke-width="2.5" ${extra}/>` : '';
  const costuras = p.costuras?.startsWith('M') ? costura(p.costuras) : (p.costuras ?? '');
  const canale = (d) => `<path d="${d}" fill="${c.rib}"/><path d="${d}" fill="url(#rib)"/><path d="${d}" fill="none" stroke="${c.costura}" stroke-width="2.5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 900" width="800" height="900">
  <defs>
    <clipPath id="f"><path d="${p.forma}"/></clipPath>
    <filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="15"/></filter>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="tela" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .7" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 .74"/></filter>
    <filter id="arruga" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="3" seed="11"/><feDiffuseLighting surfaceScale="16" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting></filter>
    <pattern id="rib" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M2,0 V7" stroke="#000" stroke-opacity="${c.sombra * .45}" stroke-width="2"/></pattern>
    <linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="${c.sombra * .5}"/><stop offset=".3" stop-color="#fff" stop-opacity="${c.luz * .35}"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${c.sombra * .6}"/></linearGradient>
  </defs>
  <g opacity=".3" filter="url(#s)" transform="translate(10 22)"><path d="${p.forma}"/>${p.capucha ? `<path d="${p.capucha}"/>` : ''}</g>
  ${p.capucha ? `<path d="${p.capucha}" fill="${c.base}"/><path d="${p.capucha}" fill="url(#v)" stroke="${c.costura}" stroke-width="2"/>` : ''}
  ${p.fondo ? `<path d="${p.fondo}" fill="${c.rib}"/><path d="${p.fondo}" fill="#000" fill-opacity="${c.sombra * .9}"/>` : ''}
  <g clip-path="url(#f)">
    <rect width="800" height="900" fill="${c.base}"/>
    <rect width="800" height="900" filter="url(#arruga)" style="mix-blend-mode:${c.logo === 'blanco' ? 'overlay' : 'multiply'}" opacity="${c.logo === 'blanco' ? .55 : c.costura === '#a79f8f' ? .24 : .5}"/>
    <rect width="800" height="900" fill="url(#v)"/>
    <g filter="url(#b)">${luces}<path d="${p.forma}" fill="none" stroke="#000" stroke-opacity="${c.sombra * .8}" stroke-width="26"/></g>
    ${p.bolsillo ? `<path d="${p.bolsillo}" fill="#000" fill-opacity="${c.sombra * .14}" stroke="${c.costura}" stroke-width="3"/>` : ''}
    ${costuras.includes('<') ? costuras : ''}${p.costuras?.startsWith('M') && !p.costuras.includes('<') ? costuras : ''}
    ${(p.bandas ?? []).map(canale).join('')}
    ${p.rib ? `<path d="${p.rib[0]}" fill="none" stroke="${c.rib}" stroke-width="${p.rib[1] * 2}"/><path d="${p.rib[0]}" fill="none" stroke="${c.costura}" stroke-opacity=".7" stroke-width="${p.rib[1] * 2 + 4}" style="mask:none" opacity=".25"/>` : ''}
    ${p.ribs2 ? `<path d="${p.ribs2}" fill="none" stroke="${c.rib}" stroke-width="22"/>` : ''}
    ${p.franjas ? `<path d="${p.franjas}" stroke="${c.logo === 'blanco' ? '#f6f1e6' : '#0d0b0b'}" stroke-width="11"/>` : ''}
    ${costura(p.ruedo, 'stroke-dasharray="7 5" stroke-opacity=".8"')}
    ${p.logo(c.logo)}
    <rect width="800" height="900" filter="url(#tela)" opacity="${c.logo === 'blanco' ? .5 : .16}"/>
  </g>
  ${p.cordones ? `<path d="${p.cordones}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="11" stroke-linecap="round" transform="translate(3 5)"/><path d="${p.cordones}" fill="none" stroke="${c.logo === 'blanco' ? '#f6f1e6' : c.costura === '#a79f8f' ? '#fffaf0' : '#0d0b0b'}" stroke-width="8" stroke-linecap="round"/>` : ''}
  </svg>`;
};
// esp() arma trazos espejados: se guardan ya como SVG.
for (const p of Object.values(prendas)) if (p.costuras?.includes('<g')) { const d = p.costuras.slice(0, p.costuras.indexOf('<g')); p.costuras = ['', ' transform="translate(800 0) scale(-1 1)"'].map((t) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="2.5"${t}/>`).join(''); }

fs.mkdirSync('public/tienda', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 800, height: 900 } });
const hechas = [];
for (const [n, d] of Object.entries(prendas)) for (const [cn, c] of Object.entries(colores)) {
  await p.setContent(`<style>*{margin:0}body{background:transparent}svg{display:block}</style>${svg(d, c)}`);
  const png = await p.screenshot({ omitBackground: true });
  const f = `public/tienda/${n}-${cn}.webp`;
  await sharp(png).webp({ quality: 82 }).toFile(f); hechas.push(png);
}
await b.close();
const i = process.argv.indexOf('--lamina');
if (i > 0) await sharp({ create: { width: 6 * 400, height: 3 * 450, channels: 3, background: '#dcdad8' } }).composite(await Promise.all(hechas.map(async (x, k) => ({ input: await sharp(x).resize(400).toBuffer(), left: Math.floor(k / 3) * 400, top: (k % 3) * 450 })))).png().toFile(process.argv[i + 1]);
