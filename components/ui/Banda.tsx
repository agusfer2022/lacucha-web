'use client';
import { useState } from 'react';

/** Cinta de texto que corre sola, sin cortes. No frena con el mouse encima; se pausa al tocarla. */
export function Banda({ texto, tono = 'pared' }: { texto: string; tono?: 'pared' | 'tinta' }) {
  const [pausa, setPausa] = useState(false);
  const mitad = (n: number) => <span className="cinta-mitad" key={n}>{Array.from({ length: 4 }, (_, i) => <span key={i}>{texto}</span>)}</span>;
  return (
    <div className={`banda ${tono}`} data-pausa={pausa || undefined}>
      <p className="t-poster" aria-hidden>{[0, 1].map(mitad)}</p>
      <button onClick={() => setPausa((x) => !x)} aria-pressed={pausa} aria-label="Pausar la cinta" />
    </div>
  );
}
