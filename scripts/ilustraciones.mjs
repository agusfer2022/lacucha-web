// RESPALDO: ilustraciones de la primera versión. El sitio usa hoy las de data/ilustraciones.json.
// Dibuja a Cucho y Cucha y guarda cada escena en public/ilustraciones (dos cuadros por escena: el trazo "respira").
// Uso: node scripts/ilustraciones.mjs [--lamina archivo.png] [escena ...]   Necesita Playwright y sharp.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const N = '#0d0b0b', P = '#f6f1e6', C = '#f0522b', K = 13; // tinta, papel, color, grosor de la línea
// ── Trazos ──
const f = (d, c = N, w = K) => `<path d="${d}" fill="${c}" stroke="${N}" stroke-width="${w}"/>`;
const l = (d, w = K, c = N) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const o = (x, y, rx, ry = rx, c = N, w = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${w ? `stroke="${N}" stroke-width="${w}"` : ''}/>`;
const g = (t, s) => `<g transform="${t}">${s}</g>`;
const esp = (s) => s + g('scale(-1 1)', s);
/** Brazo o pierna: una línea gorda. El filete de papel la despega del cuerpo. */
const tubo = (d, w, c) => l(d, w + 2 * K + 10, P) + l(d, w + 2 * K) + (c === N ? '' : l(d, w, c));
/** Pelitos: x,y,largo,inclinación */
const pelos = (a, c = P) => a.map(([x, y, h = 16, i = 4]) => l(`M${x},${y} l${-i},${h}`, 6, c)).join('');
const piso = (x = 0, y = 402, w = 190) => l(`M${x - w},${y} C${x - w / 2},${y - 3} ${x + w / 2},${y + 4} ${x + w},${y}`, 11) + l(`M${x - w * .55},${y + 15} h${w * .5}`, 8) + l(`M${x + w * .2},${y + 17} h${w * .55}`, 7) + l(`M${x + w + 18},${y + 4} h12`, 8);

// ── Partes ──
const pie = (x, y = 400, s = 1) => g(`translate(${x} ${y}) scale(${s} 1)`, f('M-44,0 C-50,-30 -28,-44 0,-43 C22,-43 32,-26 30,0 Z', P) + l('M-26,-3 v-15', 8) + l('M-8,-3 v-15', 8));
const mano = (x, y, c = P, r = 0) => g(`translate(${x} ${y}) rotate(${r})`, f('M-29,2 C-31,-25 -14,-32 2,-31 C22,-31 31,-18 29,4 C28,25 14,31 -2,30 C-20,30 -28,20 -29,2 Z', c) + l('M-9,-29 v15', 7, c === N ? P : N) + l('M9,-29 v15', 7, c === N ? P : N));
const collar = (c = C) => f('M-52,-14 C-30,6 30,6 52,-14 L55,8 C30,30 -30,30 -55,8 Z', c, 10) + o(0, 34, 15, 15, P, 9);

const boca = { seria: l('M-26,72 C-16,60 16,60 26,72', 9), contenta: l('M-34,52 C-26,72 -6,70 0,56 C6,70 26,72 34,52', 9), nada: '' };
const lengua = f('M-15,64 C-17,100 17,100 15,64 Z', C, 9);
const ojosDe = {
  serio: (c) => esp(o(-37, -14, 21, 19, c === N ? P : N) + o(-33, -10, 9, 10, c === N ? N : P) + l('M-66,-28 L-17,-22', 12, c === N ? N : N) + (c === N ? l('M-62,-38 L-18,-31', 7, P) : l('M-62,-40 L-20,-33', 10))),
  vivo: (c) => esp(o(-37, -14, 20, 22, c === N ? P : N)) + [-1, 1].map((s) => o(s * 37 + 3, -11, c === N ? 11 : 7, c === N ? 13 : 8, c === N ? N : P)).join(''),
  cerrado: (c) => esp(l('M-56,-14 C-48,-2 -28,-2 -20,-14', 10, c === N ? P : N)),
  culpa: (c) => esp(o(-37, -12, 21, 21, c === N ? P : N)) + [-1, 1].map((s) => o(s * 37 + 10, -5, 9, 10, c === N ? N : P)).join('') + esp(l('M-64,-34 L-22,-48', 9, c === N ? P : N)),
};
function cucho({ ojos = 'serio', b = 'seria', r = 0, extra = '' } = {}) {
  return g(`translate(0 -78) rotate(${r})`,
    esp(f('M-86,-34 C-104,-96 -98,-150 -76,-176 C-46,-156 -20,-116 -8,-74 Z', N) + f('M-74,-70 C-82,-104 -80,-128 -72,-142 C-56,-126 -44,-108 -38,-84 Z', C, 0))
    + f('M0,-92 C54,-94 88,-62 92,-14 L108,2 L94,12 L104,34 L84,36 C70,76 36,96 0,96 C-36,96 -70,76 -84,36 L-104,34 L-94,12 L-108,2 L-92,-14 C-88,-62 -54,-94 0,-92 Z')
    + pelos([[-8, -80, 18, 2], [10, -84, 20, -2], [26, -74, 14, -4], [-26, -72, 12, 3], [-80, 12, 12, -5], [80, 12, 12, 5]])
    + `<path d="M0,-2 C36,-4 56,20 54,46 C52,76 28,86 0,86 C-28,86 -52,76 -54,46 C-56,20 -36,-4 0,-2 Z" fill="${P}"/>`
    + f('M-24,14 C-16,6 16,6 24,14 C26,30 10,40 0,40 C-10,40 -26,30 -24,14 Z', N, 6) + l('M-10,17 h9', 5, P)
    + (b === 'lengua' ? lengua + boca.contenta : boca[b]) + ojosDe[ojos](N) + extra);
}
function cucha({ ojos = 'serio', b = 'seria', r = 0, extra = '' } = {}) {
  return g(`translate(0 -74) rotate(${r})`,
    f('M0,-90 C58,-92 90,-56 88,-4 C88,54 48,92 0,92 C-48,92 -88,54 -88,-4 C-90,-56 -58,-92 0,-90 Z', P)
    + `<path d="M10,-34 C22,-56 62,-52 70,-26 C76,4 60,18 40,14 C16,12 2,-14 10,-34 Z" fill="${ojos === 'cerrado' ? C : N}" ${ojos === 'cerrado' ? 'opacity="0"' : ''}/>`
    + esp(f('M-34,-88 C-74,-102 -116,-72 -122,-20 C-126,18 -116,44 -98,48 C-80,48 -76,14 -70,-14 C-66,-42 -54,-60 -30,-68 Z') )
    + pelos([[-100, -40, 20, 4], [-108, -4, 16, 2], [100, -30, 20, -4], [106, 8, 14, -1], [-78, -66, 12, 6]])
    + l('M-9,-72 l3,16', 7) + l('M10,-74 l-2,18', 7)
    + f('M-25,14 C-16,5 16,5 25,14 C27,31 10,42 0,42 C-10,42 -27,31 -25,14 Z', N, 6) + l('M-11,17 h10', 5, P)
    + l('M0,40 v14', 8) + (b === 'lengua' ? lengua + boca.contenta : b === 'canta' ? f('M-24,56 C-20,48 20,48 24,56 C24,88 -24,88 -24,56 Z', N, 6) + o(0, 74, 13, 7, C) : boca[b])
    + (b === 'nada' ? '' : [[-44, 40], [-54, 50], [44, 40], [54, 50]].map(([x, y]) => o(x, y, 4)).join(''))
    + (ojos === 'cerrado' ? ojosDe.cerrado(P) : ojosDe[ojos](P) + l('M-2,0', 1)) + extra);
}
const cola = (s = 1) => g(`scale(${s} 1)`, l('M80,205 C130,205 158,170 146,134', 36));
const troncoNegro = f('M-46,-14 C-96,-8 -128,26 -124,82 L-134,96 L-118,104 C-114,140 -96,164 -90,204 L90,204 C96,164 114,140 118,104 L134,96 L124,82 C128,26 96,-8 46,-14 Z') + pelos([[-62, 34, 26, 8], [-40, 54, 18, 6], [-84, 66, 24, 6], [-20, 66, 14, 3], [-60, 96, 26, 6], [-30, 108, 18, 4], [-84, 116, 14, 2], [62, 34, 26, -8], [40, 54, 18, -6], [84, 66, 24, -6], [20, 72, 14, -3], [60, 96, 26, -6], [30, 108, 18, -4], [84, 116, 14, -2], [0, 100, 16, 0], [-50, 142, 14, 3], [50, 142, 14, -3], [-6, 146, 12, 1]]);
const troncoBlanco = f('M-46,-14 C-90,-8 -112,22 -106,70 C-104,120 -86,160 -86,204 L86,204 C86,160 104,120 106,70 C112,22 90,-8 46,-14 Z', P)
  + f('M-66,-6 C-62,40 -90,56 -101,76 C-100,102 -94,120 -90,138 C-40,148 40,148 90,138 C94,120 100,102 101,76 C90,56 62,40 66,-6 L40,-12 C36,44 -36,44 -40,-12 Z', C) + l('M-70,118 l20,-8', 7) + l('M72,112 l-16,-10', 7) + l('M0,164 v16', 8);
const remera = (c = C) => f('M-46,-14 C-104,-10 -138,22 -152,82 L-104,104 L-94,204 L94,204 L104,104 L152,82 C138,22 104,-10 46,-14 C28,12 -28,12 -46,-14 Z', c) + l('M-104,104 C-106,84 -102,70 -96,58', 8) + l('M104,104 C106,84 102,70 96,58', 8) + l('M-72,186 l26,-16', 7) + l('M70,180 l-18,-20', 7);
const cintura = (c) => f('M-92,186 C-40,194 40,194 92,186 L94,218 C40,226 -40,226 -94,218 Z', c, 10) + [-74, -58, -42, -26, 26, 42, 58, 74].map((x) => l(`M${x},198 v14`, 7, c === N ? P : N)).join('');
const arrugas = (c) => l('M-20,262 L-52,244', 7, c === N ? P : N) + l('M20,262 L54,240', 7, c === N ? P : N) + l('M-22,278 l-34,4', 7, c === N ? P : N) + l('M24,276 l28,6', 7, c === N ? P : N);
const short = (c = C) => f('M-94,212 C-100,250 -108,284 -114,306 C-80,318 -40,318 -14,312 L0,268 L14,312 C40,318 80,318 114,306 C108,284 100,250 94,212 Z', c) + arrugas(c) + cintura(c);
const parado = (c) => esp(tubo('M-60,290 C-62,320 -62,340 -62,372', 34, c)) + (c === N ? pelos([[-70, 326, 14, 0], [-54, 330, 14, 0], [56, 326, 14, 0], [72, 330, 14, 0]]) : '') + pie(-64) + pie(64, 400, -1);
const caido = (c, w = 32) => tubo('M-100,42 C-134,84 -142,140 -130,200', w, c);

const barra = (y, a = 300) => l(`M${-a},${y} H${a}`, 26) + l(`M${-a + 8},${y - 3} H${a - 8}`, 5, P);
const disco = (x, s) => g(`translate(${x} 12) scale(${s} 1)`, f('M0,-104 C22,-104 28,-60 28,0 C28,60 22,104 0,104 C-22,104 -30,60 -30,0 C-30,-60 -22,-104 0,-104 Z', C) + l('M-10,-70 C-16,-30 -16,30 -10,70', 8) + f('M34,-64 C50,-64 54,-34 54,0 C54,34 50,64 34,64 C22,60 22,-60 34,-64 Z', N) + l('M42,-34 v30', 6, P));

// ── Escenas: [ancho, alto, x e y del cuello, dibujo] ──
const busto = (s, k = 1.36, h = 630) => [640, h, 320, 372, g(`scale(${k})`, s)];
const escenas = {
  acondicionamiento: [680, 700, 340, 280, piso(0, 392, 200) + esp(tubo('M-56,236 C-120,206 -164,226 -154,286 C-150,316 -138,336 -138,362', 42, N)) + pie(-142, 390) + pie(142, 390, -1) + pelos([[-150, 262, 18, 2], [-134, 300, 16, -2], [150, 262, 18, -2], [134, 300, 16, 2]])
    + troncoNegro + f('M-94,212 C-130,206 -158,214 -168,232 L-150,292 C-100,296 -50,290 0,262 C50,290 100,296 150,292 L168,232 C158,214 130,206 94,212 Z', C) + arrugas(C) + cintura(C)
    + barra(12, 312) + disco(-232, -1) + disco(232, 1) + esp(tubo('M-100,46 C-140,110 -186,104 -164,30', 34, N)) + mano(-160, 12) + mano(160, 12) + collar() + cucho({ ojos: 'serio' })],
  calistenia: [640, 720, 320, 290, barra(-228, 290) + esp(l('M-262,-228 V-300', 18)) + cola(1) + tubo('M44,280 C60,320 20,340 -10,372', 34, P) + pie(-24, 408) + tubo('M-44,280 C-60,320 -20,340 14,366', 34, P) + pie(34, 404, -1)
    + esp(tubo('M-78,36 C-132,-10 -146,-110 -132,-212', 32, P)) + troncoBlanco + short(N) + mano(-132, -228) + mano(132, -228) + collar(P) + cucha({ ojos: 'vivo', b: 'contenta', r: -5 }) + l('M-196,300 v54', 9) + l('M-222,320 v34', 9) + l('M196,290 v54', 9) + l('M222,316 v34', 9)],
  'bienestar-y-salud': [680, 600, 340, 262, f('M-290,318 C-150,310 150,310 290,318 L300,338 C150,344 -150,344 -300,338 Z', C) + cola(1)
    + troncoBlanco + tubo('M60,226 C150,214 206,262 176,286 C140,304 40,300 -20,298', 40, N) + tubo('M-60,226 C-150,214 -206,262 -176,286 C-140,304 -40,304 30,300', 40, N) + g('translate(62 304) rotate(90)', f('M-22,0 C-24,-34 22,-34 22,0 L18,22 L-18,22 Z', P))
    + esp(tubo('M-92,44 C-150,96 -190,150 -178,214', 30, P)) + mano(-176, 226, P, 180) + mano(176, 226, P, 180) + collar(P) + cucha({ ojos: 'cerrado', b: 'contenta' }) + l('M-196,-110 c-22,-20 6,-44 24,-24', 9) + l('M190,-150 c22,-20 48,6 24,24', 9)],
  'preparacion-fisica': [640, 760, 320, 270, f('M-150,372 L150,372 L156,478 L-156,478 Z', C) + l('M-150,398 H150', 8) + o(0, 432, 30, 12) + l('M-128,418 l20,34', 7) + l('M126,420 l-16,30', 7) + piso(0, 480, 210)
    + cola(1) + esp(tubo('M-58,236 C-128,214 -166,246 -134,290 C-120,308 -106,312 -100,322', 40, N)) + pie(-104, 352) + pie(104, 352, -1) + pelos([[-142, 254, 16, 0], [142, 254, 16, 0]])
    + troncoNegro + f('M-94,212 C-130,206 -152,214 -160,230 L-136,290 C-90,296 -40,288 0,264 C40,288 90,296 136,290 L160,230 C152,214 130,206 94,212 Z', C) + arrugas(C) + cintura(C)
    + esp(tubo('M-104,40 C-180,60 -206,16 -196,-40', 34, N)) + mano(-194, -56, C) + mano(194, -56, C) + collar() + cucho({ ojos: 'vivo', b: 'lengua', r: 5 }) + esp(l('M-222,250 v80', 10) + l('M-252,280 v80', 10) + l('M-282,316 v44', 10))],
  cucha: [680, 640, 340, 430, f('M-256,-150 L-256,220 L256,220 L256,-150 L0,-370 Z', P) + f('M-150,220 V20 C-150,-120 150,-120 150,20 V220 Z', N)
    + f('M0,-412 L320,-140 L286,-100 L0,-340 L-286,-100 L-320,-140 Z', C) + l('M-196,-196 l26,30', 8) + l('M-120,-262 l26,30', 8) + l('M196,-196 l-26,30', 8) + l('M120,-262 l-26,30', 8) + [[-230, -20], [-226, 80], [-232, 160], [206, -30], [212, 90], [204, 170]].map(([x, y]) => l(`M${x},${y} h26`, 7)).join('')
    + g('translate(0 134) scale(1.16)', cucha({ ojos: 'vivo', b: 'lengua', r: -4 })) + mano(-92, 196) + mano(92, 196) + piso(0, 212, 300)],
  ronda: [900, 640, 450, 300, g('translate(-190 0)', tubo('M-92,44 C-160,80 -176,130 -92,176', 30, P) + troncoBlanco + short(N) + mano(-96, 182, P, 90) + tubo('M88,40 C140,40 168,-20 176,-86', 30, P) + collar(P) + cucha({ ojos: 'vivo', b: 'lengua', r: -6 }))
    + g('translate(200 0)', tubo('M92,44 C160,80 176,130 92,176', 32, N) + troncoNegro + short(C) + mano(96, 182, P, -90) + tubo('M-96,40 C-146,40 -172,-20 -180,-86', 32, N) + collar() + cucho({ ojos: 'vivo', b: 'contenta', r: 6 }))
    + mano(-20, -112, P, 14) + mano(26, -112, P, -14) + l('M4,-172 v-40', 11) + l('M-40,-160 l-22,-32', 11) + l('M48,-160 l22,-32', 11)],
  profe: busto(caidoProfe() + collar(P) + cucho({ ojos: 'serio', b: 'nada', r: -3, extra: f('M-8,54 h44 c26,0 26,38 0,38 h-22 c-14,0 -20,-10 -20,-20 Z', P, 9) + o(30, 73, 6) + l('M66,50 l22,-16', 8) + l('M72,72 h26', 8) })),
  cuchame: [640, 640, 310, 390, g('scale(1.4)', remera(C) + collar(P)
    + cucha({ ojos: 'cerrado', b: 'canta', r: -5, extra: l('M-98,-20 C-104,-130 104,-130 98,-20', 34) + l('M-98,-30 C-100,-126 100,-126 98,-30', 10, C) + esp(f('M-88,-44 C-122,-50 -134,-24 -132,4 C-132,34 -116,46 -90,42 Z', C) + l('M-114,-20 v36', 8)) }) + l('M190,260 C196,190 186,120 160,84', 28, P) + l('M190,260 C196,190 186,120 160,84', 14) + g('translate(146 56) rotate(-38) scale(1.25)', l('M-27,2 C-29,-52 29,-52 27,2 C26,34 -26,34 -27,2 Z', 30, P) + f('M-27,2 C-29,-52 29,-52 27,2 C26,34 -26,34 -27,2 Z', N) + `<path d="M-34,8 h68" stroke="${C}" stroke-width="11"/>` + l('M-15,-20 h30', 6, P) + l('M-17,-6 h34', 6, P))) + l('M-230,-190 c-24,10 -24,40 0,50', 10) + l('M-262,-216 c-40,24 -40,80 0,104', 10)],
  excusa: busto(troncoNegro + short(C) + esp(caido(N)) + collar() + cucho({ ojos: 'culpa', b: 'nada', r: 4, extra: f('M-66,56 L62,50 L70,120 L56,136 L42,122 L26,142 L10,124 L-8,144 L-24,126 L-42,142 L-60,124 Z', P, 10) + l('M-44,78 L42,74', 7) + l('M-42,94 L46,90', 7) + l('M-42,110 L-4,108', 7) + `<path d="M-52,36 C-50,70 50,70 52,36 Z" fill="${P}"/>` + l('M-52,56 C-20,66 20,66 52,54', 8) }) + g('translate(-150 20) rotate(-20)', f('M-14,-16 L16,-12 L10,14 L-12,10 Z', P, 8)) + g('translate(156 -20) rotate(30)', f('M-12,-10 L12,-14 L14,12 Z', P, 8))),
  hueso: busto(troncoNegro + short(C) + esp(caido(N)) + collar(P) + cucho({ ojos: 'vivo', b: 'nada', r: -4, extra: f('M-74,54 C-92,28 -122,40 -112,62 C-128,82 -104,102 -78,84 L78,84 C104,102 128,82 112,62 C122,40 92,28 74,54 Z', C) + l('M-50,68 h22', 6) + `<path d="M-46,34 C-46,64 46,64 46,34 Z" fill="${P}"/>` + l('M-48,50 C-20,62 20,62 48,50', 8) })),
  pata: busto(troncoBlanco + short(N) + caido(P, 30) + tubo('M90,42 C150,56 176,0 166,-62', 30, P) + g('translate(168 -92) rotate(12)', f('M-42,6 C-44,-38 -20,-48 4,-47 C32,-46 44,-28 42,8 C40,36 18,44 -2,43 C-26,42 -41,32 -42,6 Z', P) + o(0, 16, 17, 13, C) + o(-22, -8, 7, 9, C) + o(-1, -20, 8, 10, C) + o(21, -9, 7, 9, C)) + collar(P) + cucha({ ojos: 'vivo', b: 'lengua', r: -7 }) + l('M226,-120 c14,16 14,36 4,52', 9) + l('M112,-140 c-10,-6 -14,-14 -14,-24', 9), 1.3),
  remera: [640, 700, 320, 280, piso() + parado(N) + troncoNegro + short(N) + esp(tubo('M-104,40 C-172,70 -186,110 -124,64', 34, N)) + g('translate(0 62) scale(1.06 .98)', f('M-44,-14 L-104,0 L-150,66 L-108,96 L-92,78 L-92,196 L92,196 L92,78 L108,96 L150,66 L104,0 L44,-14 C28,10 -28,10 -44,-14 Z', C) + l('M-92,78 l4,-26', 8) + l('M92,78 l-4,-26', 8) + l('M-66,178 l24,-16', 7) + l('M66,174 l-16,-20', 7) + g('translate(0 100) scale(1.15)', o(0, 14, 19, 15) + o(-25, -8, 8, 10) + o(0, -20, 9, 11) + o(25, -8, 8, 10))) + mano(-108, 64) + mano(108, 64) + cucho({ ojos: 'vivo', b: 'contenta', r: -4 })],
  plato: [820, 420, 320, 250, piso(60, 140, 370) + f('M-196,136 C-220,20 -130,-30 -60,-20 L80,-20 C150,-20 210,40 196,136 Z', P) + l('M190,110 C250,110 270,70 254,34', 36) + g('translate(0 74) scale(1.12)', cucha({ ojos: 'culpa', b: 'seria', r: 7 })) + mano(-118, 118, P, -8) + mano(126, 122, P, 8) + g('translate(372 92)', f('M-70,-30 L70,-30 L98,46 L-98,46 Z', C) + f('M-72,-30 C-60,-48 60,-48 72,-30 C60,-14 -60,-14 -72,-30 Z', N, 9) + g('translate(0 14) scale(.8)', o(0, 12, 15, 11) + o(-20, -4, 7, 8) + o(0, -12, 7, 9) + o(20, -4, 7, 8)))],
  soga: [680, 760, 340, 290, l('M-206,150 C-330,40 -300,-250 0,-256 C300,-250 330,40 206,150', 13, C) + cola(-1) + tubo('M-44,280 C-64,322 -70,336 -58,364', 34, P) + tubo('M44,280 C84,300 90,330 66,352', 34, P) + pie(-62, 392) + pie(70, 380, -1) + esp(tubo('M-90,44 C-142,76 -182,120 -198,142', 30, P)) + troncoBlanco + short(N) + esp(mano(-204, 154)) + collar(P) + cucha({ ojos: 'vivo', b: 'lengua', r: 6 }) + piso(0, 440, 130) + l('M-160,412 l-28,10', 10) + l('M160,412 l28,10', 10)],
  correr: [760, 720, 370, 290, piso(0, 410, 230) + l('M-80,205 C-140,200 -170,170 -166,130', 36) + tubo('M40,270 C110,262 150,290 128,340', 40, N) + g('translate(138 372) rotate(-16)', pie(0, 0, -1)) + tubo('M-44,276 C-60,330 -120,340 -190,320', 40, N) + g('translate(-214 318) rotate(76)', pie(0, 20)) + tubo('M100,44 C176,80 200,60 206,-6', 34, N) + g('rotate(5)', troncoNegro + short(C)) + tubo('M-100,46 C-168,96 -140,150 -76,140', 34, N) + mano(-66, 138, P, 90) + mano(206, -22) + collar() + g('translate(12 0)', cucho({ ojos: 'vivo', b: 'lengua', r: 8 })) + l('M-330,40 h90', 11) + l('M-350,100 h70', 11) + l('M-320,164 h70', 11) + l('M-350,226 h50', 11)],
  mate: busto(remera(P) + tubo('M-128,88 C-172,130 -130,166 -54,130', 32, N) + tubo('M128,88 C172,130 130,166 54,130', 32, N) + collar() + cucho({ ojos: 'cerrado', b: 'nada' }) + g('translate(0 -26)', l('M12,26 L24,112', 20, P) + l('M12,22 L24,112', 11) + f('M-40,112 C-64,150 -52,200 4,200 C60,200 72,150 48,112 Z', C) + f('M-40,112 C-22,96 30,96 48,112 C30,126 -22,126 -40,112 Z', N, 9) + l('M24,92 L26,112', 11) + l('M-22,146 C-28,160 -24,170 -16,178', 8, P)) + mano(-50, 130, P, 80) + mano(58, 130, P, -80) + l('M-176,-40 c-16,-16 16,-26 0,-44', 9) + l('M176,-40 c-16,-16 16,-26 0,-44', 9)),
  duda: busto(troncoBlanco + short(N) + esp(caido(P, 30)) + collar(P) + cucha({ ojos: 'vivo', b: 'seria', r: 16 }) + g('translate(-146 -96) rotate(-10)', l('M-24,-28 C-22,-62 34,-58 28,-22 C24,0 0,0 0,24', 32) + l('M-24,-28 C-22,-62 34,-58 28,-22 C24,0 0,0 0,24', 14, C) + o(0, 56, 10, 10, C, 10)), 1.3),
  mensaje: [400, 400, 200, 200, f('M-150,-110 C-70,-146 90,-146 154,-104 C182,-50 176,40 146,80 C90,108 10,104 -40,98 L-108,156 L-104,88 C-172,70 -178,-60 -150,-110 Z', C) + g('translate(0 -10) scale(2)', o(0, 18, 21, 16) + o(-29, -6, 9, 11) + o(-11, -23, 9, 12) + o(12, -23, 9, 12) + o(30, -6, 9, 11))],
  pesa: [400, 400, 200, 200, l('M-62,-20 C-96,-170 96,-170 62,-20', 54) + l('M-62,-20 C-96,-170 96,-170 62,-20', 26, C) + f('M-66,-40 C-20,-54 20,-54 66,-40 C150,10 142,120 86,154 C40,166 -40,166 -86,154 C-142,120 -150,10 -66,-40 Z') + l('M-88,20 C-108,60 -96,100 -78,118', 11, P) + l('M-62,0 l-8,8', 10, P) + g('translate(6 62) scale(1.5)', o(0, 14, 19, 14, P) + o(-25, -8, 8, 10, P) + o(-9, -22, 8, 11, P) + o(11, -22, 8, 11, P) + o(27, -8, 8, 10, P)) + piso(0, 164, 150)],
};
function caidoProfe() {
  return remera(C) + tubo('M-134,96 C-170,140 -130,196 -70,190', 32, N) + tubo('M130,92 C186,122 200,70 182,20', 32, N) + g('translate(178 -58)', l('M0,-40 v-12', 18) + o(0, 0, 38, 38, P, 12) + l('M0,2 L0,-18', 7) + l('M0,2 L13,9', 7)) + mano(180, 2);
}

/** Línea despareja y falta de tinta, como un sello. El borde de papel lo despega de cualquier fondo. */
const filtro = (s) => `<filter id="t" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${s}" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="11" xChannelSelector="R" yChannelSelector="G" result="b"/>
<feTurbulence type="fractalNoise" baseFrequency=".19" numOctaves="2" seed="${s + 7}" result="c"/><feDisplacementMap in="b" in2="c" scale="7" xChannelSelector="G" yChannelSelector="R" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".35 .22" numOctaves="3" seed="4" result="e"/><feColorMatrix in="e" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  26 0 0 0 -18.7" result="h"/><feComposite in="d" in2="h" operator="out" result="tinta"/>
<feGaussianBlur in="d" stdDeviation="6"/><feColorMatrix values="0 0 0 0 ${0xf6 / 255}  0 0 0 0 ${0xf1 / 255}  0 0 0 0 ${0xe6 / 255}  0 0 0 40 -2.4" result="base"/>
<feMerge><feMergeNode in="base"/><feMergeNode in="tinta"/></feMerge></filter>`;
const svg = ([w, h, x, y, s], semilla) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${filtro(semilla)}</defs><g filter="url(#t)" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(${x} ${y})">${s}</g></g></svg>`;

const args = process.argv.slice(2), il = args.indexOf('--lamina'), lamina = il >= 0 ? args.splice(il, 2)[1] : null;
const nombres = args.length ? args : Object.keys(escenas), dir = new URL('../public/ilustraciones/', import.meta.url).pathname;
fs.mkdirSync(dir, { recursive: true });
const nav = await chromium.launch(), pag = await nav.newPage({ deviceScaleFactor: 1.25, viewport: { width: 1000, height: 800 } });
for (const n of nombres) for (const c of [1, 2]) {
  await pag.setContent(`<style>body{margin:0}svg{display:block}</style>${svg(escenas[n], c * 3)}`);
  await sharp(await pag.locator('svg').screenshot({ omitBackground: true })).webp({ quality: 62, alphaQuality: 60, effort: 6 }).toFile(`${dir}${n}-${c}.webp`);
}
if (lamina) {
  const fondos = ['#efeeec', '#0d0b0b', '#f0522b', '#e5100a'];
  const h = nombres.map((n, i) => `<div style="background:${fondos[(i + (i >> 2)) % 4]}"><img src="data:image/webp;base64,${fs.readFileSync(`${dir}${n}-1.webp`, 'base64')}"></div>`).join('');
  await pag.setViewportSize({ width: 1200, height: 900 });
  await pag.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}div{height:330px;padding:20px 20px 0;display:flex;box-sizing:border-box}img{width:100%;height:100%;object-fit:contain;object-position:bottom}</style>${h}`);
  await pag.waitForTimeout(300); await pag.screenshot({ path: lamina, fullPage: true });
}
await nav.close();
fs.writeFileSync(new URL('../data/ilustraciones-anteriores.json', import.meta.url), JSON.stringify(Object.fromEntries(Object.entries(escenas).map(([n, [w, h]]) => [n, [w, h]]))) + '\n');
