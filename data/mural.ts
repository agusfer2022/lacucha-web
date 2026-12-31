import type { NombreDibujo } from '@/components/ui/Dibujo';
import type { Imagen } from './types';

/**
 * El mural de mascotas. Para sumar uno: guardar la foto en /public/fotos y agregar { foto, nombre }.
 * Las que tienen `ejemplo` son fotos de archivo (Pexels, uso libre): se reemplazan por mascotas reales de La Cucha.
 * Inicio muestra las primeras diez; /mural, todas.
 */
export type PiezaMural =
  | { tipo: 'foto'; foto: Imagen; nombre: string; ejemplo?: true }
  | { tipo: 'dibujo'; dibujo: NombreDibujo; nombre: string }
  | { tipo: 'nota'; texto: string }
  | { tipo: 'libre' };

export const mural: PiezaMural[] = [
  { tipo: 'nota', texto: 'Pet friendly' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-cachorro.webp', alt: 'Cachorro blanco y negro' }, nombre: 'Primera clase' },
  { tipo: 'libre' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-gato-naranja.webp', alt: 'Gato naranja adulto sentado junto a una ventana' }, nombre: 'Buena postura' },
  { tipo: 'dibujo', dibujo: 'cucho-parado', nombre: 'Cucho' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-gatito-siesta.webp', alt: 'Gatito atigrado durmiendo' }, nombre: 'Día de descanso' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-golden.webp', alt: 'Perro golden adulto con la boca abierta' }, nombre: 'El veterano' },
  { tipo: 'dibujo', dibujo: 'cucha-parada', nombre: 'Cucha' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-conejo.webp', alt: 'Conejo blanco en el pasto' }, nombre: 'Salto al cajón' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-collie.webp', alt: 'Perro blanco y negro adulto mirando a cámara' }, nombre: 'Entrada en calor' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-gatito-gris.webp', alt: 'Gatito gris de ojos claros' }, nombre: 'Recién llegado' },
  { tipo: 'foto', foto: { src: '/fotos/perro-mural.webp', alt: 'El perro rosa pintado en la pared del patio de La Cucha' }, nombre: 'El del patio' },
  { tipo: 'nota', texto: 'Avisale a tu perro que hay lugar' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-gato-gris.webp', alt: 'Gato gris y blanco adulto en una canasta' }, nombre: 'Espera su turno' },
  { tipo: 'foto', ejemplo: true, foto: { src: '/fotos/mascota-salchicha.webp', alt: 'Cachorro negro y marrón sentado' }, nombre: 'Peso mosca' },
];
