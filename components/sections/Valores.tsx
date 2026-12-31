'use client';
import { useState } from 'react';
import { Dibujo, type NombreDibujo } from '@/components/ui/Dibujo';

const valores: { palabra: string; dibujo: NombreDibujo; titulo: string; texto: string }[] = [
  { palabra: 'Constancia', dibujo: 'barra', titulo: 'La constancia le gana a la motivación.', texto: 'Venir un día sin ganas también cuenta.' },
  { palabra: 'Progreso', dibujo: 'dominada', titulo: 'Tu progreso se compara con vos.', texto: 'Con quien eras hace un mes, con nadie más.' },
  { palabra: 'Movimiento', dibujo: 'bandas', titulo: 'Moverse se aprende.', texto: 'Preguntá, probá y equivocate tranquilo.' },
  { palabra: 'Disfrute', dibujo: 'salto', titulo: 'Disfrutarlo es parte del plan.', texto: 'Lo que te gusta, lo sostenés.' },
];

/** Cada valor es una palabra enorme: al elegirla se ensancha, cuenta lo suyo y cambia el dibujo. */
export function Valores() {
  const [i, setI] = useState(0);
  return (
    <div className="valores">
      <ul>
        {valores.map((v, n) => (
          <li key={v.palabra} data-activo={n === i || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setI(n); }}>
            <h3><button aria-expanded={n === i} aria-controls={`valor-${n}`} onClick={() => setI(n)}>{v.palabra}</button></h3>
            <div id={`valor-${n}`} className="valor-texto" inert={n !== i}><p><strong>{v.titulo}</strong> {v.texto}</p></div>
          </li>
        ))}
      </ul>
      <div className="valores-dibujo" aria-hidden>{valores.map((v, n) => <span key={n} data-activo={n === i || undefined}><Dibujo nombre={v.dibujo} /></span>)}</div>
    </div>
  );
}
