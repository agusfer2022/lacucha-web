import Link from 'next/link';
import type { ReactNode } from 'react';
import { Foto } from '@/components/ui';
import { Logo } from '@/components/ui/Logo';
import { Redes } from '@/components/ui/Redes';
import { Dibujo } from '@/components/ui/Dibujo';
import { ArrowRight, CalendarDays, Dumbbell, Headphones, Ubicacion, WhatsApp } from '@/components/ui/iconos';
import { avisos, enlaces, site } from '@/data/site';
import { canal, urlLlegar } from '@/lib/contacto';
import { getEpisodios, getSedes } from '@/lib/content';

function Fila({ href, titulo, tag, icono }: { href: string; titulo: string; tag?: string; icono?: ReactNode }) {
  const dentro = <>{icono}<strong>{titulo}{tag && <> <b>{tag}</b></>}</strong><ArrowRight size={20} aria-hidden /></>;
  return <li>{href.startsWith('/') ? <Link href={href}>{dentro}</Link> : <a href={href} target="_blank" rel="noopener">{dentro}</a>}</li>;
}

/**
 * Reemplazo del Linktree: la página que va en la bio de Instagram. Sin menú ni pie.
 * Ordenada por importancia, y cada nivel pesa menos que el anterior: probar una clase, planes y talleres, sedes, Cuchame y el resto.
 */
export function Links() {
  const sedes = getSedes();
  const ultimo = getEpisodios()[0];
  return (
    <div className="links tinta">
      <header>
        <Logo variante="emblema-blanco" alto={92} decorativo />
        <h1 className="sr-only">{site.nombreLargo}</h1>
        <p>Calistenia y fuerza en Villa Urquiza y Florida.</p>
      </header>
      <a className="links-turno pared" href={enlaces.turnos} target="_blank" rel="noopener">
        <span><strong>Clase de prueba</strong><small>Sacá turno desde acá</small></span>
        <Dibujo nombre="cucha-dedo" />
      </a>
      <a className="links-duda" href={canal(sedes[0], '¡Hola! Tengo una duda.').url} target="_blank" rel="noopener"><WhatsApp size={24} /><span>¿Tenés alguna duda? <strong>Escribinos</strong></span></a>
      <section>
        <h2>Para entrenar</h2>
        <ul className="links-fuerte">
          <Fila href={enlaces.planes} titulo="Planes mensuales" icono={<Dumbbell size={24} aria-hidden />} />
          <Fila href={enlaces.talleres} titulo="Próximos talleres" tag={avisos.talleresNuevo ? 'Nuevo' : undefined} icono={<CalendarDays size={24} aria-hidden />} />
        </ul>
      </section>
      <section className="links-sedes">
        <h2>¿Cómo llego?</h2>
        {sedes.map((s) => (
          <a key={s.id} href={urlLlegar(s.mapsQuery)} target="_blank" rel="noopener" aria-label={`Cómo llegar a ${s.nombre}, ${s.direccion}. Abre Google Maps`}>
            <i><Ubicacion size={24} /></i><strong>{s.nombre}</strong><small>{s.direccion}</small><span>Abrir el mapa</span>
          </a>
        ))}
      </section>
      <section>
        <h2>Para escuchar</h2>
        <Link className="links-podcast" href="/cuchame">
          <Foto img={{ ...ultimo.miniatura, alt: '' }} sizes="9rem" />
          <span><strong>Cuchame</strong><small>Podcast, capítulo #{ultimo.numero}</small></span>
          <Headphones size={24} aria-hidden />
        </Link>
      </section>
      <section>
        <h2>Para cuchistas</h2>
        <ul>
          <Fila href="/beneficios" titulo="Beneficios" />
          <Fila href="/tienda" titulo="Tienda" />
        </ul>
      </section>
      <footer><h2>Seguinos</h2><Redes sinWhatsApp /><Link href="/">Ir a la web</Link></footer>
    </div>
  );
}
