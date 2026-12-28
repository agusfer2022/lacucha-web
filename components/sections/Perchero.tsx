'use client';
import dynamic from 'next/dynamic';
import { useState, useSyncExternalStore } from 'react';
import { coloresTela, telas } from '@/data/merch';
import type { Prenda } from '@/data/types';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

// La tela usa WebGL: se carga aparte y sólo en el navegador.
const ClothImage = dynamic(() => import('@/components/media/ClothImage'), { ssr: false });

const colores = ['negra', 'blanca'] as const;
const ancho = '(min-width: 48rem)';
const escuchar = (f: () => void) => { const m = matchMedia(ancho); m.addEventListener('change', f); return () => m.removeEventListener('change', f); };
const estampas = [['lema', 'Lema'], ['logo', 'Logo']] as const;
const TAMANO = 0.86;

export function Perchero({ prendas }: { prendas: Prenda[] }) {
  const [elegida, setElegida] = useState(prendas[0].id);
  // En el celular se monta sólo la elegida.
  const todas = useSyncExternalStore(escuchar, () => matchMedia(ancho).matches, () => false);
  const actual = prendas.some((p) => p.id === elegida) ? elegida : prendas[0].id;
  return (
    <div className="perchero">
      {prendas.length > 1 && <div className="filtros perchero-tipo" role="group" aria-label="Prenda">{prendas.map((p) => <button key={p.id} aria-pressed={p.id === actual} onClick={() => setElegida(p.id)}>{p.nombre}</button>)}</div>}
      {prendas.map((p, i) => <Colgada key={p.id} p={p} inicial={colores[i % 2]} visible={p.id === actual} montada={todas || p.id === actual} />)}
    </div>
  );
}

function Colgada({ p, inicial, visible, montada }: { p: Prenda; inicial: (typeof colores)[number]; visible: boolean; montada: boolean }) {
  const [color, setColor] = useState(inicial);
  const [estampa, setEstampa] = useState<'lema' | 'logo'>(telas[p.id].lema ? 'lema' : 'logo');
  const { clips: [a, b], alto, lema } = telas[p.id];
  const nombre = p.nombre.toLowerCase(), g = p.genero ?? 'f';
  const [la, esta] = { m: ['el', 'este'], f: ['la', 'esta'], fp: ['las', 'estas'] }[g];
  const aire = (alto * (1 - TAMANO)) / 2 / TAMANO; // del caño al borde de la prenda, en unidades del mockup
  return (
    <article className="colgada" data-visible={visible || undefined}>
      <div className="colgada-escena">
        {montada && <ClothImage image={`${process.env.NEXT_PUBLIC_BASE ?? ''}/tienda/tela-${p.id}-${color}${estampa === 'lema' ? '-lema' : ''}.webp`} size={TAMANO} flutter={0.3} alt={`${p.nombre} ${coloresTela[color][g]} con ${estampa === 'lema' ? 'la frase Se mejora o se mejora' : 'el logo de La Cucha'}, diseño de muestra`} style={{ height: '100%' }} />}
        <svg className="colgada-gancho" viewBox={`0 0 1000 ${aire}`} aria-hidden>
          <g fill="none" stroke="#0d0b0b" strokeWidth="9" strokeLinecap="round"><path d={`M500 ${aire - 26} V34 C500 4 540 -8 548 16`} /><path d={`M${a - 34} ${aire - 26} H${b + 34}`} /></g>
          {[a, b].map((x) => <rect key={x} x={x - 17} y={aire - 38} width="34" height="58" fill="#0d0b0b" />)}
        </svg>
      </div>
      <div className="colgada-pie">
        <div><h3 className="t-l">{p.nombre}</h3>{!!p.precio && <p className="t-m">${p.precio.toLocaleString('es-AR')}</p>}</div>
        {lema && <div className="filtros" role="group" aria-label={`Estampa: ${nombre}`}>{estampas.map(([e, t]) => <button key={e} aria-pressed={e === estampa} onClick={() => setEstampa(e)}>{t}</button>)}</div>}
        <div className="filtros" role="group" aria-label={`Color: ${nombre}`}>{colores.map((c) => <button key={c} aria-pressed={c === color} onClick={() => setColor(c)}>{coloresTela[c][g][0].toUpperCase() + coloresTela[c][g].slice(1)}</button>)}</div>
        <a className="link" href={canal(getSedes()[0], `¡Hola! Quiero consultar por ${la} ${nombre} ${coloresTela[color][g]} con ${estampa === 'lema' ? 'la frase' : 'el logo'} de La Cucha.`).url} target="_blank" rel="noopener">Consultá por {esta} {nombre}</a>
      </div>
    </article>
  );
}
