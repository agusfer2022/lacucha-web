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

/** `nota` explica cada sección en el menú. `comunidad` la agrupa en el desplegable de escritorio. */
export interface ItemNav { href: string; label: string; nota: string; comunidad?: boolean }

export const nav: ItemNav[] = [
  { href: '/entrenamiento', label: 'Entrenamiento', nota: 'Cuatro disciplinas' },
  { href: '/sedes', label: 'Sedes', nota: 'Urquiza y Florida' },
  { href: '/profes', label: 'Profes', nota: 'Quiénes te guían', comunidad: true },
  { href: '/nosotros', label: 'Nosotros', nota: 'Cómo empezó todo', comunidad: true },
  { href: '/cuchame', label: 'Cuchame', nota: 'Nuestro podcast', comunidad: true },
  { href: '/eventos', label: 'Eventos', nota: 'Talleres y encuentros', comunidad: true },
  { href: '/beneficios', label: 'Beneficios', nota: 'Descuentos para vos' },
  { href: '/remeras', label: 'Remeras', nota: 'Las de ahora y de antes' },
];
