import type { ColorId, Prenda, Remera } from './types';

/**
 * Tienda. Los tipos de prenda los confirmó el equipo. Los diseños y colores son de muestra (scripts/prendas.mjs):
 * no hay precios, talles ni stock publicados, y por eso cada botón lleva a consultar.
 */
export const prendas: Prenda[] = [
  { id: 'remera', nombre: 'Remera', genero: 'f', zona: 'arriba', bajada: 'La de todos los días.' },
  { id: 'musculosa', nombre: 'Musculosa', genero: 'f', zona: 'arriba', bajada: 'Hombros libres para colgarte.' },
  { id: 'buzo', nombre: 'Buzo', genero: 'm', zona: 'arriba', bajada: 'Para llegar y para irte.' },
  { id: 'short', nombre: 'Short', genero: 'm', zona: 'abajo', bajada: 'Para bajar hasta el fondo.' },
  { id: 'pantalon', nombre: 'Pantalón', genero: 'm', zona: 'abajo', bajada: 'Para los días de frío.' },
  { id: 'medias', nombre: 'Medias', genero: 'fp', zona: 'pies', bajada: 'Lo último que te sacás.' },
];

export const colores: Record<ColorId, { muestra: string; nombre: Record<NonNullable<Prenda['genero']>, string> }> = {
  negro: { muestra: '#1d1a19', nombre: { m: 'negro', f: 'negra', fp: 'negras' } },
  crudo: { muestra: '#f4eee2', nombre: { m: 'crudo', f: 'cruda', fp: 'crudas' } },
  naranja: { muestra: '#ee5630', nombre: { m: 'naranja', f: 'naranja', fp: 'naranjas' } },
};

/**
 * Archivo de remeras de otros años. Hoy son lugares reservados: faltan las fotos, los años y los nombres.
 * Para cargar una: completar `anio`, `nombre` y `imagen.src`. La página se ordena sola.
 */
const lugar = (id: string): Remera => ({ id, imagen: { alt: 'Remera de La Cucha' } });

export const remeras: Remera[] = [
  lugar('anterior-1'), lugar('anterior-2'), lugar('anterior-3'), lugar('anterior-4'), lugar('anterior-5'), lugar('anterior-6'),
];

/** Mockups para la tela en 3D (scripts/telas.mjs). `clips`: de dónde cuelga, en milésimos del ancho. */
export const telas: Record<string, { clips: [number, number]; alto: number; lema?: boolean }> = {
  remera: { clips: [385, 615], alto: 1000, lema: true },
  musculosa: { clips: [307, 693], alto: 1120, lema: true },
  buzo: { clips: [452, 548], alto: 1000 },
  short: { clips: [260, 740], alto: 1120 },
  pantalon: { clips: [325, 675], alto: 1120 },
  medias: { clips: [213, 643], alto: 1120 },
};
/** Colores de los mockups, por género de la prenda. La clave es el nombre del archivo. */
export const coloresTela = {
  negra: { m: 'negro', f: 'negra', fp: 'negras' },
  blanca: { m: 'blanco', f: 'blanca', fp: 'blancas' },
};
/** Cuelgan las prendas con mockup, salvo que ya tengan una foto real. */
export const cuelga = (p: Prenda) => p.id in telas && !p.foto?.src;
