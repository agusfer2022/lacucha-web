import { useSyncExternalStore } from 'react';

/** Ruteo por hash para la copia de revisión: /sedes/florida pasa a #sedes-florida. */
export const rutas = ['/', '/nosotros', '/entrenamiento', '/entrenamiento/acondicionamiento', '/entrenamiento/calistenia', '/entrenamiento/bienestar-y-salud', '/entrenamiento/preparacion-fisica', '/sedes', '/sedes/villa-urquiza', '/sedes/florida', '/profes', '/cuchame', '/eventos', '/beneficios', '/contacto'];
export const aHash = (ruta: string) => `#${ruta === '/' ? 'inicio' : ruta.slice(1).replaceAll('/', '-')}`;

let query = '';
let actual = '/';
const leer = () => { const r = rutas.find((x) => aHash(x) === location.hash); if (r) actual = r; else if (!location.hash) actual = '/'; return actual; };
export const useRuta = () => useSyncExternalStore((f) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, leer);
export const setQuery = (q: string) => { query = q; };
export const leerQuery = () => new URLSearchParams(query);
