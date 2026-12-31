import { fotos } from './images';
import type { Hito } from './types';

/**
 * Línea de tiempo de Nosotros. Sólo hechos publicados por La Cucha. Faltan los años: al cargar `anio` aparecen solos.
 * A confirmar: si la foto de Florida es de Florida, y en qué momento empezó Cuchame.
 */
export const historia: Hito[] = [
  {
    titulo: 'Un garage',
    texto: 'El origen: el garage de una casa, poco equipo y mucha constancia.',
    dibujo: { nombre: 'cucha-dedo', fondo: 'pared' },
    frase: { texto: 'Se mejora o se mejora.' },
  },
  { titulo: 'Florida', texto: 'El barrio donde la comunidad se hizo grande. Vinieron por la barra y se quedaron por la gente.', foto: fotos.patioBarra },
  {
    titulo: 'Villa Urquiza',
    texto: 'Cuando Florida quedó chico, llegó la segunda sede. La misma cucha, ahora también en la Ciudad.',
    foto: fotos.salonLleno,
    frase: { texto: 'Avisale a tu perro que hay lugar.' },
  },
  {
    titulo: 'Cuchame',
    texto: 'Las charlas entre series se hicieron podcast. Nos sentamos a escuchar a gente que hace otras cosas.',
    foto: { src: '/fotos/ig-Df7Wnaupr5t.webp', alt: 'Pablo Antonietti charlando en Cuchame', foco: '50% 30%' },
    frase: { texto: 'De amigos a socios, de socios a hermanos.', autor: 'Chino y Nacho, en el capítulo 0 de Cuchame' },
  },
  { titulo: 'Hoy', texto: 'Dos sedes y la misma idea: que tengas ganas de entrenar. Lo que sigue lo escribimos con vos.', dibujo: { nombre: 'cucho-dedo', fondo: 'tinta' } },
];
