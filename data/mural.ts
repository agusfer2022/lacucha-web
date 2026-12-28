import type { NombreDibujo } from '@/components/ui/Dibujo';
import type { Imagen } from './types';

/**
 * El mural de perros. Para sumar uno: guardar la foto en /public/fotos y agregar { foto, nombre }.
 * Los dibujos y los lugares libres ocupan el espacio hasta tener fotos reales.
 */
export type PiezaMural =
  | { tipo: 'foto'; foto: Imagen; nombre: string }
  | { tipo: 'dibujo'; dibujo: NombreDibujo; nombre: string }
  | { tipo: 'nota'; texto: string }
  | { tipo: 'libre' };

export const mural: PiezaMural[] = [
  { tipo: 'nota', texto: 'Pet friendly' },
  { tipo: 'dibujo', dibujo: 'pata', nombre: 'Cucha' },
  { tipo: 'libre' },
  { tipo: 'dibujo', dibujo: 'correr', nombre: 'Cucho' },
  { tipo: 'foto', foto: { src: '/fotos/perro-mural.webp', alt: 'El perro rosa pintado en la pared del patio de La Cucha' }, nombre: 'El del patio' },
  { tipo: 'dibujo', dibujo: 'hueso', nombre: 'El premio' },
  { tipo: 'nota', texto: 'Avisale a tu perro que hay lugar' },
  { tipo: 'dibujo', dibujo: 'mate', nombre: 'Entre series' },
  { tipo: 'libre' },
  { tipo: 'dibujo', dibujo: 'ronda', nombre: 'Los de siempre' },
];
