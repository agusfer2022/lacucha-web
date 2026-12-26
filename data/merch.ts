import type { Remera } from './types';

/**
 * Archivo de remeras. Hoy son lugares reservados: faltan las fotos, los años y los nombres.
 * Para cargar una: completar `anio`, `nombre` y `imagen.src`. La página se ordena sola.
 */
const lugar = (id: string, actual = false): Remera => ({ id, actual, imagen: { alt: 'Remera de La Cucha' } });

export const remeras: Remera[] = [
  lugar('actual', true),
  lugar('anterior-1'), lugar('anterior-2'), lugar('anterior-3'), lugar('anterior-4'), lugar('anterior-5'), lugar('anterior-6'),
];
