import { fotos } from './images';
import type { Horario, Sede } from './types';

const horariosPublicados: Horario[] = [
  { dias: 'Lunes a viernes', diasSchema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '07:00', cierra: '21:30' },
  { dias: 'Sábados', diasSchema: ['Saturday'], abre: '09:00', cierra: '14:00' },
];
const horariosEstado = { estado: 'verificado', fuente: 'lacuchateam.com, 26/12/2026.' } as const;
/** El sitio publica un único número para las dos sedes. */
const whatsapp = '541124814797';
const disciplinasEstado = { estado: 'pendiente', fuente: 'Confirmar qué disciplinas se dictan en cada sede.' } as const;

export const sedes: Sede[] = [
  {
    id: 'villa-urquiza',
    nombre: 'Villa Urquiza',
    zona: 'Ciudad de Buenos Aires',
    direccion: 'Av. Álvarez Thomas 2759',
    localidad: 'Villa Urquiza',
    region: 'CABA',
    intro: 'La segunda casa de La Cucha, sobre Álvarez Thomas. Calistenia y fuerza en la Ciudad.',
    mapsQuery: 'Av. Álvarez Thomas 2759, C1430 CABA, Argentina',
    horarios: [...horariosPublicados, { dias: 'Feriados', diasSchema: ['PublicHolidays'], abre: '09:00', cierra: '17:00' }],
    horariosEstado,
    disciplinas: ['acondicionamiento', 'calistenia', 'bienestar-y-salud', 'preparacion-fisica'],
    disciplinasEstado,
    whatsapp,
    // La primera va en la tarjeta; la segunda abre la página de la sede; el resto, en su galería.
    fotos: [fotos.fachada, fotos.bulgara, fotos.anillas, fotos.landmine],
  },
  {
    id: 'florida',
    nombre: 'Florida',
    zona: 'Vicente López, zona norte',
    direccion: 'Aristóbulo del Valle 2572',
    localidad: 'Florida, Vicente López',
    region: 'Buenos Aires',
    intro: 'El barrio donde creció La Cucha, en zona norte.',
    mapsQuery: 'Aristóbulo del Valle 2572, Florida, Vicente López, Buenos Aires, Argentina',
    horarios: horariosPublicados,
    horariosEstado,
    disciplinas: ['acondicionamiento', 'calistenia', 'bienestar-y-salud', 'preparacion-fisica'],
    disciplinasEstado,
    whatsapp,
    // A confirmar: que el patio del mural sea el de Florida.
    fotos: [fotos.patio, fotos.remoMural, fotos.swingMural, fotos.vertical],
  },
];
