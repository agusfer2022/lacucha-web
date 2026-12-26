import type { Imagen } from './types';

/**
 * Todas las imágenes son placeholders. `alt` dice qué foto va en cada lugar.
 * Para reemplazar una: subir el archivo a /public/images y completar `src`, por ejemplo '/images/hero.jpg'.
 */
const i = (alt: string): Imagen => ({ alt });

export const fotos = {
  hero: i('Alguien entrenando fuerte, de cuerpo entero'),
  comunidad: i('Alumnos charlando después de entrenar'),
  origen: i('El garage donde empezó todo'),
  salon: i('Vista general del salón'),
  equipo: i('El equipo completo de profes'),
  acondicionamiento: i('Alguien usando kettlebells o barra'),
  calistenia: i('Alguien en la barra o en las anillas'),
  bienestar: i('Trabajo de movilidad en el piso'),
  preparacion: i('Un salto o un trabajo de potencia'),
  correccion: i('Un profe corrigiendo la técnica'),
  detalle: i('Detalle de manos y magnesio'),
  equipamiento: i('Barras, discos y mancuernas'),
  anillas: i('Anillas y bandas elásticas'),
  grupo: i('Foto grupal al final de una clase'),
  risa: i('Un momento distendido entre series'),
};
