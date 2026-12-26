import type { Imagen } from './types';

/**
 * Todas las imágenes son placeholders. `alt` dice qué foto va en cada lugar.
 * Para reemplazar una: subir el archivo a /public/images y completar `src`, por ejemplo '/images/hero.jpg'.
 */
const i = (alt: string, tono: Imagen['tono'], foco?: string): Imagen => ({ alt, tono, foco });

export const fotos = {
  hero: i('Alguien entrenando fuerte, de cuerpo entero', 'pared'),
  comunidad: i('Alumnos charlando después de entrenar', 'pared'),
  origen: i('El garage donde empezó todo', 'ladrillo'),
  salon: i('Vista general del salón', 'ladrillo'),
  equipo: i('El equipo completo de profes', 'pared'),
  acondicionamiento: i('Alguien usando kettlebells o barra', 'ladrillo'),
  calistenia: i('Alguien en la barra o en las anillas', 'pared'),
  bienestar: i('Trabajo de movilidad en el piso', 'cemento'),
  preparacion: i('Un salto o un trabajo de potencia', 'rojo'),
  correccion: i('Un profe corrigiendo la técnica', 'cemento'),
  detalle: i('Detalle de manos y magnesio', 'tinta'),
  equipamiento: i('Barras, discos y mancuernas', 'ladrillo'),
  anillas: i('Anillas y bandas elásticas', 'tinta'),
  grupo: i('Foto grupal al final de una clase', 'rojo'),
  risa: i('Un momento distendido entre series', 'cemento'),
};
