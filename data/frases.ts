import { fotos } from './images';
import type { Imagen } from './types';

/**
 * Frases que rotan en la portada. Cada grupo es un renglón en escritorio; en el celular, cada parte baja a su propio renglón.
 * El video es opcional, va sin sonido y sale de los Reels de @lacuchateam. La primera frase es el lema y no se cambia.
 */
export interface FrasePortada { renglones: string[][]; foto: Imagen; video?: string }

export const frasesPortada: FrasePortada[] = [
  { renglones: [['Se', 'mejora'], ['o se', 'mejora']], foto: fotos.hero },
  { renglones: [['Entrenar'], ['va a ser'], ['la excusa']], foto: fotos.emblema, video: '/videos/hero-grupo.mp4' },
  { renglones: [['Cuchista'], ['no se nace,'], ['se entrena']], foto: fotos.ronda, video: '/videos/hero-ronda.mp4' },
  { renglones: [['La constancia'], ['le gana a la'], ['motivación']], foto: fotos.dominadas, video: '/videos/hero-dominadas.mp4' },
  { renglones: [['Avisale a'], ['tu perro que'], ['hay lugar']], foto: fotos.muralPerro },
];
