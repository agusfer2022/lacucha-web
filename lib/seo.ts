import type { Metadata } from 'next';
import { site } from '@/data/site';
import type { Sede } from '@/data/types';

export const meta = (titulo: string, descripcion: string, ruta: string): Metadata => ({
  title: titulo,
  description: descripcion,
  alternates: { canonical: ruta },
  openGraph: { title: `${titulo} | ${site.nombreLargo}`, description: descripcion, url: ruta, siteName: site.nombreLargo, locale: 'es_AR', type: 'website', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
});

export const sedeJsonLd = (s: Sede) => ({
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  '@id': `${site.url}/sedes/${s.id}#sede`,
  name: `La Cucha ${s.nombre}`,
  url: `${site.url}/sedes/${s.id}`,
  image: `${site.url}/og.png`,
  parentOrganization: { '@type': 'Organization', name: site.nombreLargo, url: site.url, sameAs: [site.instagram.url, site.youtube] },
  address: { '@type': 'PostalAddress', streetAddress: s.direccion, addressLocality: s.localidad, addressRegion: s.region, addressCountry: 'AR' },
  email: site.email,
  ...(s.whatsapp && { telephone: `+${s.whatsapp}` }),
  ...(s.horariosEstado.estado === 'verificado' && {
    openingHoursSpecification: s.horarios.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.diasSchema, opens: h.abre, closes: h.cierra })),
  }),
});
