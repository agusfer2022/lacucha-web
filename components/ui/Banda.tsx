'use client';
import { useRef } from 'react';
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';

/** Franja de texto que avanza con el scroll. No se mueve sola, así no hace falta un botón de pausa. */
export function Banda({ texto }: { texto: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={ref} className="banda pared" aria-hidden><m.p className="t-poster" style={quieto ? undefined : { x }}>{Array.from({ length: 6 }, (_, i) => <span key={i}>{texto}</span>)}</m.p></div>
    </LazyMotion>
  );
}
