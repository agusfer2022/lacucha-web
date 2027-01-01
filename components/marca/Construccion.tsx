'use client';
import { useState } from 'react';
import { TRAZO, X, X0, Y0 } from './trazo';

const en = (n: number, desde: number) => desde + n * X;
/** Las dos diagonales que hacen los cuatro cortes: y = m·x + b, tomadas de los vértices del trazo. */
const M = 1.0101;
const diagonal = (b: number, de: number, a: number) => ({ x1: de, y1: M * de + b, x2: a, y2: M * a + b });
const ARRIBA = 372.69 - M * 506.53, ABAJO = 465.97 - M * 506.53;

const capas = [
  ['grilla', 'Grilla', 'Todo el isotipo entra justo en 3 módulos de ancho por 7 de alto. El módulo, X, es el ancho del trazo.'],
  ['cortes', 'Cortes', 'Los cuatro cortes salen de dos diagonales paralelas a 45°. La franja que dejan en el medio mide casi lo mismo que el trazo.'],
  ['puntas', 'Esquinas', 'Seis puntas van apenas redondeadas, con un radio de un doceavo de X. Las demás son rectas.'],
] as const;

export function Construccion() {
  const [capa, setCapa] = useState<(typeof capas)[number][0]>('grilla');
  return (
    <div className="mm-plano">
      <svg viewBox={`${X0 - 2 * X} ${Y0 - X} ${7 * X} ${9 * X}`} role="img" aria-label="Plano del isotipo sobre su grilla de 3 por 7 módulos">
        <path d={TRAZO} className="mm-trazo" />
        {capa === 'grilla' && <g className="mm-guia">
          {[0, 1, 2, 3].map((n) => <line key={`v${n}`} x1={en(n, X0)} x2={en(n, X0)} y1={Y0 - X / 3} y2={en(7, Y0) + X / 3} />)}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => <line key={`h${n}`} y1={en(n, Y0)} y2={en(n, Y0)} x1={X0 - X / 3} x2={en(3, X0) + X / 3} />)}
          {[1, 2, 3].map((n) => <text key={`a${n}`} x={en(n - 0.5, X0)} y={Y0 - X / 2}>X</text>)}
          {[1, 2, 3, 4, 5, 6, 7].map((n) => <text key={`b${n}`} x={X0 - X * 0.75} y={en(n - 0.5, Y0) + 8}>{n}</text>)}
        </g>}
        {capa === 'cortes' && <g className="mm-guia">
          <polygon points={`${X0 - X},${M * (X0 - X) + ARRIBA} ${en(4, X0)},${M * en(4, X0) + ARRIBA} ${en(4, X0)},${M * en(4, X0) + ABAJO} ${X0 - X},${M * (X0 - X) + ABAJO}`} />
          <line {...diagonal(ARRIBA, X0 - X, en(4, X0))} /><line {...diagonal(ABAJO, X0 - X, en(4, X0))} />
          <text x={en(4.3, X0)} y={M * en(4, X0) + (ARRIBA + ABAJO) / 2 + 8}>45°</text>
        </g>}
        {capa === 'puntas' && <g className="mm-guia">{[[446, 310], [635.4, 310.8], [636.6, 499], [443.4, 407.4], [577, 542.6], [445, 768.8]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={X / 3.2} />)}</g>}
      </svg>
      <div className="mm-capas">
        <div role="group" aria-label="Qué mostrar en el plano">{capas.map(([id, t]) => <button type="button" key={id} aria-pressed={capa === id} onClick={() => setCapa(id)}>{t}</button>)}</div>
        <p className="t-m" role="status">{capas.find((c) => c[0] === capa)![2]}</p>
        <dl><div><dt>Ancho</dt><dd>3 X</dd></div><div><dt>Alto</dt><dd>7 X</dd></div><div><dt>Trazo</dt><dd>1 X</dd></div><div><dt>Ángulo</dt><dd>45°</dd></div></dl>
      </div>
    </div>
  );
}
