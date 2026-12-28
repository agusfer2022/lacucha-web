/** Valores del flyer oficial "Conocé nuestros planes de pago". Al actualizarlos, cambiar también la vigencia. */
export const valores = { vigencia: 'noviembre de 2026' };
export const planes = [
  { dias: 2, efectivo: 75000, lista: 83000 },
  { dias: 3, efectivo: 93000, lista: 103000 },
  { dias: 4, efectivo: 107000, lista: 119000 },
  { dias: 5, efectivo: 123000, lista: 136000 },
];

export interface Ejercicio { nombre: string; reps: string; video?: string }
export interface DiaPlan { foco: string; bloques: { series?: number; ejercicios: Ejercicio[] }[] }
const e = (nombre: string, reps: string, video?: string): Ejercicio => ({ nombre, reps, video });

/**
 * Ejemplo real de planilla, sin datos de la persona: no lleva nombre, cargas, fechas ni avances.
 * `video` es el código del short en el canal de YouTube de La Cucha.
 */
export const planEjemplo: DiaPlan[] = [
  { foco: 'Full body', bloques: [
    { series: 3, ejercicios: [e('Pull ups', '6', 'idY58AYCYWI'), e('Sentadilla con barra', '5', 'B23lIDFQOAk')] },
    { series: 3, ejercicios: [e('Peso muerto con trap bar', '5', '4gkkEVisShE'), e('Crunch con brazos extendidos y carga', '8', 'vJq9sqSJZdU'), e('Press plano con mancuernas', '8', '5IUV0F9g8Tg')] },
    { series: 3, ejercicios: [e('Pin pull ups', '5', '_E2sZgLieWo'), e('Giros rusos', '7 por lado', 'VdxWTO3DD_k'), e('Hollow con carga invertida', '10 segundos', 'QqVLd-yOdqc')] },
    { series: 3, ejercicios: [e('Hip thrust', '10', 'rWN5IqccL-Y'), e('Push ups', '8', '68oiADP4ilc'), e('Australian pull ups', '8', 'ff6n01UWjXs')] },
  ] },
  { foco: 'Full body', bloques: [
    { series: 3, ejercicios: [e('Remo con barra', '6', '1NSq2m1W4iQ'), e('Sentadilla a cajón con barra', '8', 'PzU3le4PWzE'), e('Sit ups overhead', '8', 'uT0gUhXviMY')] },
    { series: 3, ejercicios: [e('Aperturas con mancuernas', '6', 'l_Hkd8twMhU'), e('Rodillas al pecho en barra', '6', 'oiPtNWGVfG0')] },
    { series: 3, ejercicios: [e('Remo serrucho en banco', '8 por lado', 'Vbxp_2gLnJk'), e('Fondos en paralelas', '8 a 10', 'UFOcvRevtWY'), e('Peso muerto con trap bar', '4', '4gkkEVisShE')] },
    { series: 3, ejercicios: [e('Elevaciones frontales con disco', '10', 'zuRAfYc7-js'), e('Crunch en polea', '10', 'Sj7Yp_ffDQc'), e('Antebrazo con kettlebell', '10')] },
  ] },
  { foco: 'Cardio', bloques: [
    { series: 3, ejercicios: [e('Press militar con barra', '8', 'dQ4Gai5Uxv4'), e('Crunch en polea', '10', 'Sj7Yp_ffDQc'), e('Press inclinado con mancuernas', '8', 'LwhoAFfd2MI')] },
    { series: 3, ejercicios: [e('Push ups', '6', '68oiADP4ilc'), e('Remo serrucho en banco', '8 por lado', 'Vbxp_2gLnJk')] },
    { series: 3, ejercicios: [e('Curl de bíceps martillo', '10', 'sCZC_0wVYVA'), e('Vuelos laterales', '9', 'JmkFJW6dfh0'), e('Elevaciones frontales con disco', '8 por lado', 'zuRAfYc7-js')] },
    { ejercicios: [e('Saltar la soga', '40 por minuto, 10 minutos', 'bVvjURmabOE')] },
  ] },
];

/** Logros de la planilla. Constancia se cuenta en días de entrenamiento. */
export const constancia = [['Bronce', 25], ['Plata', 75], ['Oro', 150], ['Diamante', 300]] as const;
export const logros = [
  ['Amistad', 'Recomendá a alguien para que empiece a entrenar.'],
  ['Perfeccionista', 'Completá una semana sin atrasos.'],
  ['Continuidad', 'Completá tu primer plan.'],
  ['Matutino', 'Entrená entre las 7 y las 12.'],
  ['Sobre la hora', 'Entrená entre las 21 y las 24.'],
  ['Fin de semana', 'Entrená un sábado o un domingo.'],
] as const;
