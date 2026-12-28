'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { telas } from '@/data/merch';
import type { Prenda } from '@/data/types';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

// La tela usa WebGL: se carga aparte y sólo en el navegador.
const ClothImage = dynamic(() => import('@/components/media/ClothImage'), { ssr: false });

const colores = ['negra', 'blanca'] as const;
const TAMANO = 0.86;

export function Perchero({ prendas }: { prendas: Prenda[] }) {
  const [elegida, setElegida] = useState(prendas[0].id);
  const actual = prendas.some((p) => p.id === elegida) ? elegida : prendas[0].id;
  return (
    <div className="perchero">
      {prendas.length > 1 && <div className="filtros perchero-tipo" role="group" aria-label="Prenda">{prendas.map((p) => <button key={p.id} aria-pressed={p.id === actual} onClick={() => setElegida(p.id)}>{p.nombre}</button>)}</div>}
      {prendas.map((p, i) => <Colgada key={p.id} p={p} inicial={colores[i % 2]} visible={p.id === actual} />)}
    </div>
  );
}

function Colgada({ p, inicial, visible }: { p: Prenda; inicial: (typeof colores)[number]; visible: boolean }) {
  const [color, setColor] = useState(inicial);
  const { clips: [a, b], alto } = telas[p.id];
  const nombre = p.nombre.toLowerCase();
  const aire = (alto * (1 - TAMANO)) / 2 / TAMANO; // del caño al borde de la prenda, en unidades del mockup
  return (
    <article className="colgada" data-visible={visible || undefined}>
      <div className="colgada-escena">
        <ClothImage image={`${process.env.NEXT_PUBLIC_BASE ?? ''}/tienda/tela-${p.id}-${color}.webp`} size={TAMANO} flutter={0.3} alt={`${p.nombre} ${color} con el logo de La Cucha, diseño de muestra`} style={{ height: '100%' }} />
        <svg className="colgada-gancho" viewBox={`0 0 1000 ${aire}`} aria-hidden>
          <g fill="none" stroke="#0d0b0b" strokeWidth="9" strokeLinecap="round"><path d={`M500 ${aire - 26} V34 C500 4 540 -8 548 16`} /><path d={`M${a - 34} ${aire - 26} H${b + 34}`} /></g>
          {[a, b].map((x) => <rect key={x} x={x - 17} y={aire - 38} width="34" height="58" fill="#0d0b0b" />)}
        </svg>
      </div>
      <div className="colgada-pie">
        <div><h3 className="t-l">{p.nombre}</h3>{!!p.precio && <p className="t-m">${p.precio.toLocaleString('es-AR')}</p>}</div>
        <div className="filtros" role="group" aria-label={`Color de la ${nombre}`}>{colores.map((c) => <button key={c} aria-pressed={c === color} onClick={() => setColor(c)}>{c[0].toUpperCase() + c.slice(1)}</button>)}</div>
        <a className="link" href={canal(getSedes()[0], `¡Hola! Quiero consultar por la ${nombre} ${color} de La Cucha.`).url} target="_blank" rel="noopener">Consultá por esta {nombre}</a>
      </div>
    </article>
  );
}
