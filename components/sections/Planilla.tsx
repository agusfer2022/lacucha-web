'use client';
import { useState } from 'react';
import { Play } from '@/components/ui/iconos';
import { planEjemplo } from '@/data/planes';

/** La planilla de entrenamiento, día por día. Cada ejercicio abre su video en el canal de La Cucha. */
export function Planilla() {
  const [d, setD] = useState(0);
  const dia = planEjemplo[d];
  return (
    <div className="planilla">
      <div className="planilla-dias" role="group" aria-label="Elegí un día">
        {planEjemplo.map((x, n) => <button key={n} aria-pressed={n === d} onClick={() => setD(n)}><strong>Día {n + 1}</strong><span>{x.foco}</span></button>)}
      </div>
      <div className="planilla-hoja" key={d} role="region" aria-label={`Día ${d + 1}, ${dia.foco}`}>
        {dia.bloques.map((b, n) => {
          const letra = 'ABCD'[n];
          return (
            <section key={letra}>
              <h3><b>{letra}</b>{b.series && <span>{b.series} series</span>}</h3>
              <ul>{b.ejercicios.map((x, k) => {
                const fila = <><i>{letra}{k + 1}</i><strong>{x.nombre}</strong><span>{/^[\d a]+$/.test(x.reps) ? `${x.reps} reps` : x.reps}</span></>;
                return <li key={k}>{x.video ? <a href={`https://www.youtube.com/shorts/${x.video}`} target="_blank" rel="noopener" aria-label={`${x.nombre}, ${x.reps}. Ver el video en YouTube`}>{fila}<em><Play fill="currentColor" size={14} aria-hidden /></em></a> : <div>{fila}</div>}</li>;
              })}</ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
