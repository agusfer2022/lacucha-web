import type { Imagen, Profe } from './types';

const fuente = 'Nombre y apodo: pieza de Instagram de la marca (LC_Profes, 2019). Nacho y Chino también presentan Cuchame #0. Confirmar si sigue en el equipo, rol, formación y sede.';
const base = { especialidades: [], formacion: [], sedes: [], disciplinas: [], estado: 'pendiente', fuente } satisfies Partial<Profe>;
const retrato = (nombre: string): Imagen => ({ alt: `Retrato de ${nombre}`, tono: 'pared' });

export const profes: Profe[] = [
  { ...base, id: 'martin-sampo', nombre: 'Martín Sampó', apodo: 'Perro', retrato: retrato('Martín Sampó') },
  { ...base, id: 'ignacio-trupia', nombre: 'Ignacio Trupia', apodo: 'Nacho', retrato: retrato('Ignacio Trupia') },
  { ...base, id: 'francisco-lee', nombre: 'Francisco Lee', apodo: 'Chino', retrato: retrato('Francisco Lee') },
];
