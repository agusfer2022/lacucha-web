'use client';
import { useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from '@/components/ui/iconos';

/** Galería horizontal: scroll nativo, botones y teclado. */
export function Tira({ encabezado, etiqueta, children }: { encabezado: ReactNode; etiqueta: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const mover = (s: number) => ref.current?.scrollBy({ left: s * ref.current.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <>
      <div className="caja titulo-fila">
        {encabezado}
        <div className="tira-ctl">
          <button onClick={() => mover(-1)} aria-label="Fotos anteriores"><ArrowLeft /></button>
          <button onClick={() => mover(1)} aria-label="Fotos siguientes"><ArrowRight /></button>
        </div>
      </div>
      <ul ref={ref} className="tira" tabIndex={0} aria-label={etiqueta}>{children}</ul>
    </>
  );
}
