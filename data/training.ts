import type { Disciplina } from './types';
import { fotos } from './images';

const paraTodos = 'Podés arrancar desde cero. Si ya entrenás, seguís desde donde estás.';

export const disciplinas: Disciplina[] = [
  {
    id: 'acondicionamiento',
    nombre: 'Acondicionamiento',
    bajada: 'Fuerza, pesas y kettlebells',
    resumen: 'Barras, mancuernas, kettlebells y algo de tu propio peso. El favorito de nuestro menú.',
    queEs: 'Un entrenamiento híbrido de verdad. Usás barras, mancuernas y kettlebells, y sumás ejercicios con tu peso corporal para probar un poco de calistenia. ¿Te animás?',
    objetivos: ['Ganar fuerza general', 'Mejorar tu resistencia al esfuerzo', 'Aprender la técnica de los movimientos básicos'],
    beneficios: ['Más fuerza para lo de todos los días', 'Más energía y mejor recuperación entre esfuerzos', 'Confianza para manejar cargas'],
    niveles: paraTodos,
    enfoque: 'Primero la técnica, después la carga. Se progresa de a poco y con alguien mirando cómo te movés.',
    imagen: fotos.acondicionamiento,
    galeria: [fotos.hollow, fotos.kettlebellLado, fotos.estocadaSwing],
  },
  {
    id: 'calistenia',
    nombre: 'Calistenia',
    bajada: 'Tu cuerpo es la carga',
    resumen: 'Desafiás la gravedad con tu propio peso. No hace falta que seas una máquina: se empieza de a poco.',
    queEs: 'Entrenás con tu propio peso corporal, con progresiones para cada etapa. Eso sí: elegir calistenia no quiere decir que en La Cucha te saltees las piernas.',
    objetivos: ['Desarrollar fuerza relativa', 'Ganar control y movilidad', 'Avanzar hacia nuevas habilidades paso a paso'],
    beneficios: ['Mejor control del cuerpo', 'Más movilidad en hombros, cadera y muñecas', 'Logros concretos que podés ver y contar'],
    niveles: paraTodos,
    enfoque: 'Cada movimiento tiene versiones más simples y más difíciles. No hace falta que te salga una dominada para empezar.',
    imagen: fotos.calistenia,
    galeria: [fotos.colgada, fotos.pelota, fotos.dominadaSalon],
  },
  {
    id: 'bienestar-y-salud',
    nombre: 'Bienestar y Salud',
    bajada: 'Moverte mejor, vivir mejor',
    resumen: 'Si nunca entrenaste o hace mucho que no te movés, empezá por acá: más suave y a tu ritmo.',
    queEs: 'En otro lado le dirían Integral Training. Para nosotros, en criollo, es entrenar pensando en tu bienestar general, para que de a poco ganes fuerza y movilidad.',
    objetivos: ['Crear el hábito de entrenar', 'Recuperar movilidad', 'Mejorar tu condición física general'],
    beneficios: ['Moverte con más comodidad', 'Sostener una rutina que disfrutás', 'Sentirte acompañado en el proceso'],
    niveles: paraTodos,
    enfoque: 'Se parte de cómo estás hoy. Si tenés una lesión o una indicación médica, contalo antes de empezar.',
    imagen: fotos.bienestar,
    galeria: [fotos.oso, fotos.espalda, fotos.lagartijaMural],
  },
  {
    id: 'preparacion-fisica',
    nombre: 'Preparación Física',
    bajada: 'Para rendir en tu deporte',
    resumen: 'Para saltar como un canguro, correr como un guepardo y estar fuerte como un toro.',
    queEs: 'Un poco de fuerza, un poco de pliometría y mucha calidad de movimiento. Si hacés un deporte, tu práctica se complementa con un entrenamiento acorde a lo que necesitás.',
    objetivos: ['Desarrollar fuerza y potencia', 'Mejorar saltos, frenos y cambios de ritmo', 'Acompañar la exigencia de tu deporte'],
    beneficios: ['Más potencia en gestos deportivos', 'Mejor calidad de movimiento', 'Una base física que sostiene la temporada'],
    niveles: 'Para quienes ya practican un deporte, a nivel recreativo o competitivo.',
    enfoque: 'Se entrena en función de lo que tu deporte te pide y del momento del año en el que estás.',
    imagen: fotos.preparacion,
    galeria: [fotos.escalera, fotos.fondosCajon, fotos.detalle],
  },
];
