import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Redes } from '@/components/ui/Redes';
import { nav } from '@/data/site';
import { getSedes } from '@/lib/content';

export function Footer() {
  return (
    <footer className="tinta pie">
      <div className="pie-arriba">
        <Link href="/" className="pie-logo" aria-label="La Cucha, ir al inicio"><Logo variante="isotipo-blanco" alto={52} decorativo /></Link>
        {getSedes().map((s) => <address key={s.id}><Link href={`/sedes/${s.id}`}>{s.nombre}</Link><span>{s.direccion}</span></address>)}
        <Redes />
      </div>
      <nav aria-label="Pie de página"><ul>{[...nav, { href: '/contacto', label: 'Contacto' }].map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></nav>
    </footer>
  );
}
