import type { Imagen } from './types';

/**
 * Fotos reales, tomadas de lo que La Cucha ya publicó: Shorts de YouTube, Reels de Instagram y lacuchateam.com.
 * Viven en /public/fotos. Para cambiar una, subir el archivo y actualizar `src`. Sin `src` se ve un placeholder gris.
 */
const f = (archivo: string, alt: string, foco?: string): Imagen => ({ src: `/fotos/${archivo}.webp`, alt, foco });

export const fotos = {
  hero: f('neon-anillas', 'Una mujer colgada de las anillas, al lado del neón que dice Se mejora o se mejora', '50% 46%'),
  comunidad: f('patio-barra', 'Entrenamiento en la barra del patio, con el mural de La Cucha atrás', '50% 60%'),
  patio: f('patio-barra', 'Gente entrenando en la barra del patio, con el mural de La Cucha atrás', '50% 38%'),
  origen: f('vertical-isotipo', 'Una vertical contra la pared negra con el isotipo de La Cucha', '50% 45%'),
  equipo: f('dominada-salon', 'Una mujer haciendo una dominada en el salón', '50% 35%'),
  acondicionamiento: f('disco', 'Un hombre entrenando con un disco', '50% 35%'),
  calistenia: f('ig-Dg7u5Atx7Bb', 'Una mujer con remera de La Cucha, colgada de la barra', '50% 24%'),
  bienestar: f('movilidad-mural', 'Movilidad en el piso, frente al mural', '50% 72%'),
  preparacion: f('landmine', 'Una estocada con empuje de barra', '50% 48%'),
  correccion: f('banco-mancuernas', 'Trabajo con mancuernas en banco, y otra persona entrenando atrás', '50% 62%'),
  detalle: f('tgu', 'Un levantamiento con kettlebell en el patio', '50% 50%'),
  equipamiento: f('bulgara', 'Sentadilla búlgara con una kettlebell sobre la cabeza', '50% 40%'),
  anillas: f('anillas', 'Trabajo de fuerza en las anillas', '50% 50%'),
  colgada: f('patio-colgada', 'Una mujer cabeza abajo en las paralelas del patio', '50% 50%'),
  pelota: f('vertical-pelota', 'Una vertical con pelota, y alguien haciendo dominadas atrás', '50% 50%'),
  oso: f('plancha-oso', 'Plancha de oso en el patio, con el isotipo en la pared', '50% 45%'),
  hollow: f('hollow-disco', 'Abdominales con disco sobre el césped del salón', '50% 40%'),
  salon: f('hero-grupo', 'El salón de Villa Urquiza lleno, con gente entrenando en el césped', '50% 60%'),
  dominadas: f('hero-dominadas', 'Una mujer haciendo dominadas bajo el emblema de La Cucha', '50% 40%'),
  primeraDominada: f('ig-DgXs31Ax4vf', 'Una dominada en la jaula, vista desde abajo', '50% 30%'),
};
