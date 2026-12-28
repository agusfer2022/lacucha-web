import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Banda } from '@/components/ui/Banda';
import { Dibujo } from '@/components/ui/Dibujo';
import { Foto } from '@/components/ui';
import { Instagram, MapPin, MessageCircle, Play } from '@/components/ui/iconos';
import { ImagenPrenda } from '@/components/sections/Tienda';
import { enlaces, site } from '@/data/site';
import { canal } from '@/lib/contacto';
import { getBeneficios, getEpisodios, getSedes } from '@/lib/content';

/** Un bloque de la página de links. `clase` define color y ancho (ver .links en globals.css). */
function Bloque({ href, clase, titulo, nota, children }: { href: string; clase: string; titulo: string; nota?: string; children?: ReactNode }) {
  const dentro = <>{children}<span className="link-texto"><strong>{titulo}</strong>{nota && <span>{nota}</span>}</span></>;
  const props = { className: `link-bloque ${clase}` };
  return <li className={clase.includes('entero') ? 'entero' : undefined}>{href.startsWith('/') ? <Link href={href} {...props}>{dentro}</Link> : <a href={href} target="_blank" rel="noopener" {...props}>{dentro}</a>}</li>;
}

/** Reemplazo del Linktree: la página que va en la bio de Instagram. Sin menú ni pie, pensada para el pulgar. */
export function Links() {
  const sedes = getSedes();
  const ultimo = getEpisodios()[0];
  return (
    <div className="links tinta">
      <header>
        <Logo variante="emblema-blanco" alto={148} decorativo />
        <h1 className="sr-only">{site.nombreLargo}</h1>
        <p className="t-lead">Calistenia y fuerza en Villa Urquiza y Florida.</p>
      </header>
      <Banda texto={site.lema} />
      <ul>
        <Bloque href={enlaces.turnos} clase="rojo entero alto" titulo="Clase de prueba" nota="Sacá turno desde acá"><Dibujo nombre="pata" /></Bloque>
        <Bloque href={canal(sedes[0], '¡Hola! Tengo una duda.').url} clase="blanco entero" titulo="¿Tenés alguna duda?" nota="Escribinos por WhatsApp"><MessageCircle size={34} aria-hidden /></Bloque>
        {sedes.map((s) => <Bloque key={s.id} href={enlaces.mapas[s.id]} clase="papel" titulo={s.nombre} nota={s.direccion}><MapPin size={30} aria-hidden /></Bloque>)}
        <Bloque href={enlaces.planes} clase="pared" titulo="Planes mensuales" />
        <Bloque href={enlaces.talleres} clase="pared" titulo="Próximos talleres" />
        <Bloque href="/cuchame" clase="tinta entero foto-fondo" titulo="Cuchame" nota={`Último capítulo: ${ultimo.invitado}`}><Foto img={{ ...ultimo.miniatura, alt: '' }} sizes="40rem" /><Play size={30} fill="currentColor" aria-hidden /></Bloque>
        <Bloque href="/beneficios" clase="pared entero alto" titulo="Beneficios" nota={`${getBeneficios().length} marcas con descuento`}><Dibujo nombre="hueso" /></Bloque>
        <Bloque href="/tienda" clase="papel entero alto" titulo="Tienda" nota="Armá tu conjunto"><ImagenPrenda prenda="buzo" color="negro" /></Bloque>
        <Bloque href="/sedes" clase="blanco" titulo="Horarios" nota="De las dos sedes" />
        <Bloque href="/" clase="rojo" titulo="La web" nota="Todo La Cucha" />
      </ul>
      <footer>
        <a href={site.instagram.url} target="_blank" rel="noopener"><Instagram size={24} /> Instagram</a>
        <a href={enlaces.tiktok} target="_blank" rel="noopener">TikTok</a>
        <a href={site.youtube} target="_blank" rel="noopener"><Play size={22} aria-hidden /> YouTube</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </div>
  );
}
