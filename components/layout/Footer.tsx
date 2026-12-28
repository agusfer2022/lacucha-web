import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { WhatsApp } from '@/components/ui/iconos';
import { nav, site } from '@/data/site';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

export function Footer() {
  return (
    <footer className="tinta pie">
      <div className="caja pie-grid">
        <Link href="/" aria-label="La Cucha, ir al inicio"><Logo variante="isotipo-blanco" alto={64} decorativo /></Link>
        <nav aria-label="Pie de página">
          <ul>{[...nav, { href: '/contacto', label: 'Contacto' }].map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        {getSedes().map((s) => (
          <address key={s.id} className="not-italic">
            <Link href={`/sedes/${s.id}`} className="font-bold">{s.nombre}</Link>
            <p>{s.direccion}<br />{s.localidad === s.nombre ? s.region : s.localidad}</p>
          </address>
        ))}
      </div>
      <div className="caja mt-14 flex flex-wrap items-center justify-between gap-4 t-chico">
        <a className="font-semibold py-2 inline-flex items-center gap-2" href={canal(getSedes()[0], '¡Hola! Quiero hacer una consulta.').url} target="_blank" rel="noopener"><WhatsApp size={20} /> WhatsApp</a>
        <a className="font-semibold py-2" href={site.instagram.url} target="_blank" rel="noopener">Instagram: @{site.instagram.usuario}</a>
        <a className="font-semibold py-2" href={site.youtube} target="_blank" rel="noopener">Cuchame en YouTube</a>
        <a className="font-semibold py-2" href={`mailto:${site.email}`}>{site.email}</a>
        <p>{site.lemaSecundario}.</p>
      </div>
    </footer>
  );
}
