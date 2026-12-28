import type { Imagen, Profe } from './types';

const fuente = 'Nombre y apodo: pieza de Instagram de la marca (LC_Profes, 2019). Nacho y Chino también presentan Cuchame #0. Confirmar si sigue en el equipo, rol, formación y sede.';
const base = { especialidades: [], formacion: [], sedes: [], disciplinas: [], estado: 'pendiente', fuente } satisfies Partial<Profe>;
const retrato = (nombre: string): Imagen => ({ alt: `Retrato de ${nombre}` });

export const profes: Profe[] = [
  { ...base, id: 'martin-sampo', nombre: 'Martín Sampó', apodo: 'Perro', retrato: retrato('Martín Sampó') },
  { ...base, id: 'ignacio-trupia', nombre: 'Ignacio Trupia', apodo: 'Nacho', retrato: retrato('Ignacio Trupia') },
  { ...base, id: 'francisco-lee', nombre: 'Francisco Lee', apodo: 'Chino', retrato: retrato('Francisco Lee') },
];

/** Fichas de muestra hasta tener los datos del equipo. Borrarlas al cargar a cada profe. */
export const profesEjemplo: Profe[] = [
  { ...base, id: 'ejemplo-1', ejemplo: true, nombre: 'Nombre y apellido', apodo: 'Apodo', habilidad: 'Verticales', sedes: ['florida'], horarios: 'Lunes a viernes, a la mañana', formacion: ['Título o curso'], instagram: 'usuario', fuente: 'Ejemplo' },
  { ...base, id: 'ejemplo-2', ejemplo: true, nombre: 'Nombre y apellido', apodo: 'Apodo', habilidad: 'Fuerza con barra', sedes: ['villa-urquiza'], horarios: 'Lunes a viernes, a la tarde', formacion: ['Título o curso'], instagram: 'usuario', fuente: 'Ejemplo' },
  { ...base, id: 'ejemplo-3', ejemplo: true, nombre: 'Nombre y apellido', apodo: 'Apodo', habilidad: 'Movilidad', sedes: ['villa-urquiza', 'florida'], horarios: 'Martes, jueves y sábados', formacion: ['Título o curso'], instagram: 'usuario', fuente: 'Ejemplo' },
];
