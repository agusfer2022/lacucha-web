import type { MetadataRoute } from 'next';
import { nav, site } from '@/data/site';
import { getDisciplinas, getSedes } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => (n.href === '/' ? '' : n.href)), '/contacto', ...getSedes().map((s) => `/sedes/${s.id}`), ...getDisciplinas().map((d) => `/entrenamiento/${d.id}`)].map((r) => ({ url: `${site.url}${r}` }));
}
