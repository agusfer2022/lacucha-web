'use client';
import { useRef } from 'react';
import { useReducedMotion, useScroll, useTransform, LazyMotion, domAnimation, type MotionValue } from 'motion/react';
import * as m from 'motion/react-m';

/** La frase se enciende palabra por palabra al bajar. Apagada también se lee. */
export function Encendido({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const palabras = texto.split(' ');
  return (
    <LazyMotion features={domAnimation} strict>
      <p ref={ref} className="encendido"><span className="sr-only">{texto}</span><span aria-hidden>{palabras.map((p, i) => <Palabra key={i} p={p} avance={scrollYProgress} rango={[i / palabras.length, (i + 1) / palabras.length]} quieto={!!quieto} />)}</span></p>
    </LazyMotion>
  );
}

function Palabra({ p, avance, rango, quieto }: { p: string; avance: MotionValue<number>; rango: [number, number]; quieto: boolean }) {
  const opacity = useTransform(avance, rango, [0.45, 1]);
  return <><m.span style={quieto ? undefined : { opacity }}>{p}</m.span>{' '}</>;
}
