import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { Imagen, Verificable } from '@/data/types';
import { mostrarPendientes } from '@/lib/content';

export function Foto({ img, sizes = '100vw', prioridad = false, className = '', children }: { img: Imagen; sizes?: string; prioridad?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={`foto ${className}`}>
      {img.src
        ? <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={prioridad} quality={82} style={{ objectPosition: img.foco }} />
        : <div className={`ph ph-${img.tono ?? 'ladrillo'}`} aria-hidden>{img.alt && mostrarPendientes && <span className="ph-nota">Foto: {img.alt}</span>}</div>}
      {children}
    </div>
  );
}

/** Foto partida por la diagonal de 45°. La segunda pieza es decorativa para lectores de pantalla. */
export function Corte({ img, sizes = '50vw', prioridad = false, abre = true }: { img: Imagen; sizes?: string; prioridad?: boolean; abre?: boolean }) {
  return (
    <div className={`corte ${abre ? 'abre' : ''}`}>
      <Foto className="pieza pieza-a" img={{ ...img, alt: '', tono: img.tono === 'tinta' ? 'pared' : 'tinta' }} sizes={sizes} prioridad={prioridad} />
      <Foto className="pieza pieza-b" img={img} sizes={sizes} prioridad={prioridad} />
      {!img.src && mostrarPendientes && <span className="ph-nota">Foto: {img.alt}</span>}
    </div>
  );
}

export const Flecha = ({ size = 20 }: { size?: number }) => <ArrowDownRight size={size} strokeWidth={2.6} aria-hidden />;

type Tono = 'rojo' | 'tinta' | 'blanco' | 'linea';
export function Boton({ href, tono = 'rojo', children }: { href: string; tono?: Tono; children: ReactNode }) {
  const c = `btn ${tono === 'rojo' ? '' : `btn-${tono}`}`;
  return href.startsWith('http')
    ? <a className={c} href={href} target="_blank" rel="noopener">{children}</a>
    : <Link className={c} href={href}>{children}</Link>;
}

export function Enlace({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith('http')
    ? <a className="link" href={href} target="_blank" rel="noopener">{children}<Flecha size={18} /></a>
    : <Link className="link" href={href}>{children}<Flecha size={18} /></Link>;
}

/** Marca visible sólo en revisión interna. */
export function Pendiente({ de, children = 'A confirmar' }: { de?: Verificable; children?: ReactNode }) {
  if (!mostrarPendientes || de?.estado === 'verificado') return null;
  return <span className="pendiente" title={de?.fuente}>{children}</span>;
}

export function Cabecera({ titulo, bajada, fondo = 'tinta', larga = false, children }: { titulo: ReactNode; bajada?: ReactNode; fondo?: 'tinta' | 'pared' | 'rojo'; larga?: boolean; children?: ReactNode }) {
  return (
    <header className={`cab ${fondo} ${larga ? 'cab-larga' : ''}`}>
      <div className={`caja ${children ? 'cab-con-foto' : ''}`}>
        <div>
          <h1 className="t-poster">{titulo}</h1>
          {bajada && <p className="cab-bajada t-lead">{bajada}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
