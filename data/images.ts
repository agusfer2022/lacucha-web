import type { Imagen } from './types';

/**
 * Fotos reales, tomadas de lo que La Cucha ya publicó: Shorts de YouTube, Reels de Instagram y lacuchateam.com.
 * Viven en /public/fotos. Para cambiar una, subir el archivo y actualizar `src`. Sin `src` se ve un placeholder gris.
 */
const f = (archivo: string, alt: string, foco?: string): Imagen => ({ src: `/fotos/${archivo}.webp`, alt, foco });

/** Cada foto se usa en un solo lugar del sitio. Antes de repetir una, sumar otra. */
export const fotos = {
  // Portada
  hero: f('neon-anillas', 'Una mujer colgada de las anillas, al lado del neón que dice Se mejora o se mejora', '50% 46%'),
  emblema: f('hero-grupo', 'Una mujer en la barra, bajo el emblema de La Cucha', '50% 40%'),
  ronda: f('ronda', 'El salón de La Cucha lleno, con cuchistas entrenando sobre el césped', '50% 70%'),
  dominadas: f('hero-dominadas', 'Una mujer haciendo una dominada contra la pared negra', '50% 40%'),
  muralPerro: f('kettlebell-mural', 'Trabajo con kettlebells frente al mural del perro rosa', '100% 24%'),
  // Inicio
  bandas: f('bandas', 'Un hombre tirando de unas bandas, con gente entrenando atrás', '50% 45%'),
  pullover: f('pullover-disco', 'Una mujer en el césped con un disco entre los pies y una banda en las manos', '50% 60%'),
  fitball: f('vertical-fitball', 'Una mujer en vertical, con una pierna apoyada en la pelota', '50% 45%'),
  bancoBrazo: f('banco-brazo', 'Un hombre boca abajo en el banco con una mancuerna, y otra persona entrenando atrás', '50% 45%'),
  giro: f('giro-mural', 'Un giro en el piso, frente al mural del patio', '50% 45%'),
  kettlebell: f('kettlebell-emblema', 'Un hombre con una kettlebell amarilla, bajo el emblema de La Cucha', '50% 40%'),
  osoBrazo: f('oso-brazo', 'Plancha de oso con un brazo estirado, en el patio', '50% 45%'),
  equipo: f('banco-mancuernas', 'Trabajo en banco, y otra persona entrenando atrás', '50% 45%'),
  // Nosotros
  bulgaraKettlebell: f('bulgara-kettlebell', 'Sentadilla búlgara con una kettlebell', '50% 55%'),
  lagartija: f('lagartija-colchoneta', 'Una lagartija sobre la colchoneta, en el patio', '50% 50%'),
  remo: f('remo-landmine', 'Un remo con barra sobre el césped', '50% 45%'),
  origen: f('estocada-lateral', 'Una estocada contra la pared negra con el isotipo de La Cucha', '60% 50%'),
  patioBarra: f('split-colgado', 'Una mujer colgada de la barra del patio', '50% 40%'),
  salonLleno: f('salon-lleno', 'El salón con gente entrenando y los espejos de luz naranja', '50% 60%'),
  mancuernas: f('mancuernas-mural', 'Una mujer con mancuernas frente al mural', '50% 40%'),
  planchaMancuernas: f('plancha-mancuernas', 'Una plancha con mancuernas frente al mural', '50% 45%'),
  fondos: f('fondos-anillas', 'Un hombre trabajando en las anillas', '30% 50%'),
  press: f('press-mural', 'Una mujer con una kettlebell detrás de la cabeza', '50% 35%'),
  superman: f('superman-mural', 'Ejercicio de espalda en el piso, frente al mural', '50% 45%'),
  swing: f('swing-isotipo', 'Un swing con kettlebell frente al isotipo', '50% 45%'),
  seguimiento: f('dominada-banda', 'Una mujer con remera de La Cucha, trabajando en las anillas', '50% 45%'),
  // Disciplinas: portada y galería de cada una
  acondicionamiento: f('disco', 'Un hombre entrenando con un disco', '50% 35%'),
  hollow: f('hollow-disco', 'Abdominales con disco sobre el césped del salón', '50% 40%'),
  kettlebellLado: f('short-dgJVq1fX7nQ', 'Trabajo lateral con una kettlebell amarilla', '50% 45%'),
  estocadaSwing: f('short-2cVDPPkkwow', 'Una estocada con kettlebell en el patio', '50% 50%'),
  calistenia: f('colgado-banda', 'Un hombre en la barra, con una banda de asistencia', '50% 35%'),
  colgada: f('patio-colgada', 'Una mujer cabeza abajo en las paralelas del patio', '50% 50%'),
  pelota: f('vertical-pelota', 'Una vertical con pelota, y alguien haciendo dominadas atrás', '50% 50%'),
  dominadaSalon: f('anillas-l', 'Una dominada en la jaula del salón', '50% 35%'),
  bienestar: f('movilidad-mural', 'Movilidad en el piso, frente al mural', '50% 72%'),
  oso: f('plancha-oso', 'Plancha de oso en el patio, con el isotipo en la pared', '50% 45%'),
  espalda: f('superman-brazos', 'Movilidad de espalda sobre la colchoneta', '50% 50%'),
  lagartijaMural: f('lagartija-mural', 'Una lagartija frente al mural', '50% 45%'),
  preparacion: f('estocada-landmine', 'Una estocada con empuje de barra', '50% 48%'),
  escalera: f('dominada-salon', 'Una mujer haciendo una dominada en el salón', '50% 35%'),
  fondosCajon: f('short-QXVxQEkZQ70', 'Fondos en anillas con los pies en un cajón', '50% 50%'),
  detalle: f('tgu', 'Un levantamiento con kettlebell en el patio', '50% 50%'),
  // Sedes
  fachada: f('fachada-urquiza', 'La entrada de La Cucha en Villa Urquiza', '50% 45%'),
  bulgara: f('bulgara-arriba', 'Sentadilla búlgara con una kettlebell sobre la cabeza', '50% 28%'),
  anillas: f('anillas-colgada', 'Trabajo de fuerza en las anillas', '50% 50%'),
  landmine: f('landmine-rodilla', 'Un empuje de barra con una rodilla en el piso', '50% 45%'),
  patio: f('patio-barra', 'Gente entrenando en la barra del patio, con el mural de La Cucha atrás', '50% 38%'),
  remoMural: f('remo-mural', 'Trabajo con kettlebell frente al mural', '50% 22%'),
  swingMural: f('swing-mural', 'Un swing con kettlebell frente al mural', '50% 45%'),
  vertical: f('vertical-isotipo', 'Una vertical contra la pared negra con el isotipo de La Cucha', '50% 45%'),
  // Beneficios
  estocada: f('estocada-isotipo', 'Una estocada con kettlebell en el patio', '60% 50%'),
};
