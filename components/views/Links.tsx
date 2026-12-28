import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Redes } from '@/components/ui/Redes';
import { Dibujo } from '@/components/ui/Dibujo';
import { ArrowRight, Headphones, Ubicacion, WhatsApp } from '@/components/ui/iconos';
import { enlaces, site } from '@/data/site';
import { canal, urlLlegar } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

function Fila({ href, titulo, nota, icono }: { href: string; titulo: string; nota?: string; icono?: ReactNode }) {
  const dentro = <><span><strong>{titulo}</strong>{nota && <small>{nota}</small>}</span>{icono ?? <ArrowRight size={20} aria-hidden />}</>;
  return <li>{href.startsWith('/') ? <Link href={href}>{dentro}</Link> : <a href={href} target="_blank" rel="noopener">{dentro}</a>}</li>;
}

const Grupo = ({ titulo, children }: { titulo: string; children: ReactNode }) => <section><h2>{titulo}</h2><ul>{children}</ul></section>;

/**
 * Reemplazo del Linktree: la página que va en la bio de Instagram. Sin menú ni pie.
 * Tres niveles: la clase de prueba en naranja, las sedes en papel y el resto en listas con subtítulo.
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
      <section className="links-sedes" aria-labelledby="links-sedes">
        <h2 id="links-sedes">¿Cómo llego?</h2>
        {sedes.map((s) => (
          <a key={s.id} href={urlLlegar(s.mapsQuery)} target="_blank" rel="noopener" aria-label={`Cómo llegar a ${s.nombre}, ${s.direccion}. Abre Google Maps`}>
            <i><Ubicacion size={26} /></i><strong>{s.nombre}</strong><small>{s.direccion}</small><span>Abrir el mapa</span>
          </a>
        ))}
      </section>
      <Grupo titulo="Para entrenar">
        <Fila href={enlaces.planes} titulo="Planes mensuales" />
        <Fila href={enlaces.talleres} titulo="Próximos talleres" />
        <Fila href={canal(sedes[0], '¡Hola! Tengo una duda.').url} titulo="Escribinos" nota="Por WhatsApp" icono={<WhatsApp size={24} />} />
      </Grupo>
      <Grupo titulo="Para cuchistas">
        <Fila href="/beneficios" titulo="Beneficios" />
        <Fila href="/tienda" titulo="Tienda" />
        <Fila href="/cuchame" titulo="Cuchame, el podcast" nota="Para escuchar en el camino" icono={<Headphones size={24} aria-hidden />} />
      </Grupo>
      <footer><h2>Seguinos</h2><Redes /><Link href="/">Ir a la web</Link></footer>
    </div>
  );
}
