import medidas from '@/data/ilustraciones.json';

export type NombreDibujo = keyof typeof medidas;

/** Qué personaje muestra cada disciplina. */
export const dibujoDe: Record<string, NombreDibujo> = { calistenia: 'dominada', acondicionamiento: 'barra', 'bienestar-y-salud': 'bandas', 'preparacion-fisica': 'salto' };

/**
 * Cucho y Cucha, los personajes de La Cucha, recortados de sus piezas publicadas.
 * Para cambiarlos por los originales alcanza con pisar el archivo en public/ilustraciones y su medida en data/ilustraciones.json.
 * Acompañan al texto, que ya dice lo mismo: por eso van sin texto alternativo.
 */
export function Dibujo({ nombre, className = '' }: { nombre: NombreDibujo; className?: string }) {
  const [w, h] = medidas[nombre];
  return (
    <span className={`dibujo ${className}`} data-dibujo={nombre} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/ilustraciones/${nombre}.webp`} alt="" width={w} height={h} loading="lazy" decoding="async" />
    </span>
  );
}
