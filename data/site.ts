export const site = {
  nombre: 'La Cucha',
  nombreLargo: 'La Cucha Team',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lacuchateam.com',
  lema: 'Se mejora o se mejora',
  lemaSecundario: 'Entrenar va a ser la excusa',
  descripcion:
    'Centro de entrenamiento en Villa Urquiza y Florida, Vicente López. Calistenia, acondicionamiento, preparación física, bienestar y una comunidad que te espera.',
  email: 'lacuchainfo@gmail.com',
  youtube: 'https://www.youtube.com/channel/UCC1w-2nwEvZsrjJo_XXLtVA',
  instagram: { usuario: 'lacuchateam', url: 'https://www.instagram.com/lacuchateam/', dm: 'https://ig.me/m/lacuchateam' },
} as const;

/** Links publicados en linktr.ee/lacuchateam, 27/12/2026. Los usa /links, la página para la bio de Instagram. */
export const enlaces = {
  turnos: 'https://turnito.app/p/lacuchateam',
  planes: 'https://www.canva.com/design/DAF5lKN2CAc/QVf4n8VBKBUr-9DJ7d9cDw/view',
  talleres: 'https://www.canva.com/design/DAGNXqJ5SBU/53YceXl-ZhJz_ePHqRvSWw/view',
  tiktok: 'https://www.tiktok.com/@lacuchateam',
} as const;

/** `nota` explica cada sección en el menú. `comunidad` la agrupa en el desplegable de escritorio. */
export interface ItemNav { href: string; label: string; nota: string; comunidad?: boolean }

export const nav: ItemNav[] = [
  { href: '/', label: 'Inicio', nota: 'La Cucha' },
  { href: '/entrenamiento', label: 'Entrenamiento', nota: 'Cuatro disciplinas' },
  { href: '/planes', label: 'Planes', nota: 'Valores y planilla' },
  { href: '/sedes', label: 'Sedes', nota: 'Urquiza y Florida' },
  { href: '/profes', label: 'Profes', nota: 'Quiénes te guían', comunidad: true },
  { href: '/nosotros', label: 'Nosotros', nota: 'Cómo empezó todo', comunidad: true },
  { href: '/cuchame', label: 'Cuchame', nota: 'Nuestro podcast', comunidad: true },
  { href: '/eventos', label: 'Eventos', nota: 'Talleres y encuentros', comunidad: true },
  { href: '/mural', label: 'Mural', nota: 'Las mascotas de La Cucha', comunidad: true },
  { href: '/beneficios', label: 'Beneficios', nota: 'Para cuchistas' },
  { href: '/tienda', label: 'Tienda', nota: 'Ropa de La Cucha' },
];

/** Botones principales de /links, la página de links para la bio de Instagram. Se editan desde el panel. */
export interface BotonLinks { id: 'turnos' | 'planes' | 'talleres'; texto: string; nota?: string; url: string; nuevo: boolean; oculto: boolean }
export const paginaLinks: { intro: string; botones: BotonLinks[] } = {
  intro: 'Calistenia y fuerza en Villa Urquiza y Florida.',
  botones: [
    { id: 'turnos', texto: 'Clase de prueba', nota: 'Sacá turno desde acá', url: enlaces.turnos, nuevo: false, oculto: false },
    { id: 'planes', texto: 'Planes mensuales', url: enlaces.planes, nuevo: false, oculto: false },
    { id: 'talleres', texto: 'Próximos talleres', url: enlaces.talleres, nuevo: true, oculto: false },
  ],
};

export const avisos = { armarConjunto: false };
