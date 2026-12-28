import { Instagram, Mail, TikTok, WhatsApp, YouTube } from './iconos';
import { enlaces, site } from '@/data/site';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

/** Todas las redes de La Cucha, en un solo lugar. */
export function Redes({ sinWhatsApp }: { sinWhatsApp?: boolean }) {
  const redes = [
    { nombre: 'WhatsApp', url: canal(getSedes()[0], '¡Hola! Quiero hacer una consulta.').url, Icono: WhatsApp },
    { nombre: 'Instagram', url: site.instagram.url, Icono: Instagram },
    { nombre: 'TikTok', url: enlaces.tiktok, Icono: TikTok },
    { nombre: 'YouTube', url: site.youtube, Icono: YouTube },
    { nombre: 'Mail', url: `mailto:${site.email}`, Icono: Mail },
  ].slice(sinWhatsApp ? 1 : 0);
  return <ul className="redes" aria-label="Redes de La Cucha">{redes.map(({ nombre, url, Icono }) => <li key={nombre}><a href={url} aria-label={nombre} title={nombre} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener' })}><Icono size={26} /></a></li>)}</ul>;
}
