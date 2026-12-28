import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Dibujo } from '@/components/ui/Dibujo';
import { ArrowRight, WhatsApp } from '@/components/ui/iconos';
import { enlaces, site } from '@/data/site';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

function Fila({ href, titulo, nota, icono }: { href: string; titulo: string; nota?: string; icono?: ReactNode }) {
  const dentro = <><span><strong>{titulo}</strong>{nota && <small>{nota}</small>}</span>{icono ?? <ArrowRight size={20} aria-hidden />}</>;
  return <li>{href.startsWith('/') ? <Link href={href}>{dentro}</Link> : <a href={href} target="_blank" rel="noopener">{dentro}</a>}</li>;
}

/**
 * Reemplazo del Linktree: la página que va en la bio de Instagram. Sin menú ni pie.
 * Regla: un solo bloque de color (la clase de prueba). Todo lo demás es una lista.
 */
export function Links() {
  const sedes = getSedes();
  return (
    <div className="links tinta">
      <header>
        <Logo variante="emblema-blanco" alto={104} decorativo />
        <h1 className="sr-only">{site.nombreLargo}</h1>
        <p>Calistenia y fuerza en Villa Urquiza y Florida.</p>
      </header>
      <a className="links-turno pared" href={enlaces.turnos} target="_blank" rel="noopener">
        <span><strong>Clase de prueba</strong><small>Sacá turno desde acá</small></span>
        <Dibujo nombre="pata" />
      </a>
      <ul>
        <Fila href={canal(sedes[0], '¡Hola! Tengo una duda.').url} titulo="Escribinos" nota="Por WhatsApp" icono={<WhatsApp size={24} />} />
        <Fila href={enlaces.planes} titulo="Planes mensuales" />
        <Fila href={enlaces.talleres} titulo="Próximos talleres" />
        {sedes.map((s) => <Fila key={s.id} href={enlaces.mapas[s.id]} titulo={s.nombre} nota={s.direccion} />)}
        <Fila href="/beneficios" titulo="Beneficios" />
        <Fila href="/tienda" titulo="Tienda" />
        <Fila href="/cuchame" titulo="Cuchame, el podcast" />
      </ul>
      <footer>
        <a href={site.instagram.url} target="_blank" rel="noopener">Instagram</a>
        <a href={enlaces.tiktok} target="_blank" rel="noopener">TikTok</a>
        <a href={site.youtube} target="_blank" rel="noopener">YouTube</a>
        <a href={`mailto:${site.email}`}>Mail</a>
        <Link href="/">La web</Link>
      </footer>
    </div>
  );
}
