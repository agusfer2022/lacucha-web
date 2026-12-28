import { planes } from './planes';
import { enlaces } from './site';
import { sedes } from './locations';

/** Motivos del formulario. Cada opción rápida escribe el mensaje; si tiene `info`, la responde en el momento. */
export interface Info { texto: string; link?: { label: string; href: string } }
export interface Rapida { label: string; mensaje: string; info?: Info }
export interface Motivo { id: string; label: string; nota: string; pregunta: string; ejemplo: string; inicio: string; rapidas: Rapida[] }

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`;
const horas = sedes[1].horarios.map((h) => `${h.dias.toLowerCase()} de ${h.abre} a ${h.cierra}`).join(' y ');

export const motivos: Motivo[] = [
  {
    id: 'prueba', label: 'Clase de prueba', nota: 'Quiero conocer La Cucha', pregunta: '¿Entrenaste antes?', ejemplo: 'Ej.: prefiero ir a la mañana', inicio: 'Quiero coordinar una clase de prueba',
    rapidas: [
      { label: 'Nunca entrené', mensaje: 'Nunca entrené.', info: { texto: 'Perfecto, podés arrancar desde cero.' } },
      { label: 'Hace mucho que no', mensaje: 'Hace mucho que no entreno.', info: { texto: 'Volvés de a poco y con alguien mirando cómo te movés.' } },
      { label: 'Ya entreno', mensaje: 'Ya entreno.', info: { texto: 'Genial, seguís desde donde estás.' } },
    ],
  },
  {
    id: 'consulta', label: 'Una consulta', nota: 'Horarios, valores y más', pregunta: '¿Qué querés saber?', ejemplo: 'Ej.: ¿puedo ir a las dos sedes?', inicio: 'Tengo una consulta',
    rapidas: [
      { label: 'Horarios', mensaje: 'Quiero saber los horarios de clases.', info: { texto: `Abrimos de ${horas}.`, link: { label: 'Ver las sedes', href: '/sedes' } } },
      { label: 'Valores', mensaje: 'Quiero saber los valores.', info: { texto: `Desde ${pesos(planes[0].efectivo)} por mes en efectivo, ${planes[0].dias} veces por semana.`, link: { label: 'Ver todos los planes', href: '/planes' } } },
      { label: 'Qué entrenamiento elegir', mensaje: 'No sé qué entrenamiento va conmigo.', info: { texto: 'Hay cuatro disciplinas y en todas podés arrancar desde cero.', link: { label: 'Comparar disciplinas', href: '/entrenamiento' } } },
    ],
  },
  {
    id: 'eventos', label: 'Eventos y talleres', nota: 'Quiero participar', pregunta: '¿Qué necesitás?', ejemplo: 'Ej.: ¿hay talleres de verticales?', inicio: 'Escribo por los eventos y talleres',
    rapidas: [
      { label: 'Próximos talleres', mensaje: 'Quiero saber cuáles son los próximos talleres.', info: { texto: 'Los próximos talleres están publicados en una ficha.', link: { label: 'Ver talleres', href: enlaces.talleres } } },
      { label: 'Cómo anotarme', mensaje: 'Quiero saber cómo anotarme.' },
    ],
  },
  {
    id: 'marca', label: 'Marca o colaboración', nota: 'Quiero proponer algo', pregunta: '¿Qué te gustaría hacer?', ejemplo: 'Ej.: tengo un local de comida saludable en Florida', inicio: 'Les escribo por una colaboración',
    rapidas: [
      { label: 'Ofrecer un beneficio', mensaje: 'Quiero ofrecer un beneficio para cuchistas.' },
      { label: 'Hacer un evento', mensaje: 'Quiero proponer un evento.' },
    ],
  },
];
