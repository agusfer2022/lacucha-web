import medidas from '@/data/ilustraciones.json';

export type NombreDibujo = keyof typeof medidas;

/**
 * Cucho y Cucha, dibujados en scripts/ilustraciones.mjs.
 * Son dos cuadros de la misma escena: al alternarlos, el trazo se mueve como en un dibujo a mano.
 * Acompañan al texto, que ya dice lo mismo: por eso van sin texto alternativo.
 */
export function Dibujo({ nombre, className = '' }: { nombre: NombreDibujo; className?: string }) {
  const [w, h] = medidas[nombre];
  return (
    <span className={`dibujo ${className}`} data-dibujo={nombre} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {[1, 2].map((c) => <img key={c} src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/ilustraciones/${nombre}-${c}.webp`} alt="" width={w} height={h} loading="lazy" decoding="async" />)}
    </span>
  );
}
