import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDownRight, Image as IconoFoto } from 'lucide-react';
import type { Imagen } from '@/data/types';
import { archivo } from '@/lib/archivo';
import { Dibujo, type NombreDibujo } from '@/components/ui/Dibujo';

export function Foto({ img, sizes = '100vw', prioridad = false, className = '', children }: { img: Imagen; sizes?: string; prioridad?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={`foto ${className}`}>
      {img.src
        ? <Image src={archivo(img.src)} unoptimized={!img.src.startsWith('/') || undefined} alt={img.alt} fill sizes={sizes} preload={prioridad} quality={82} style={{ objectPosition: img.foco }} />
        : <div className="ph" aria-hidden><IconoFoto strokeWidth={1.25} /></div>}
      {children}
    </div>
  );
}

/** Foto partida por la diagonal de 45°. La segunda pieza es decorativa para lectores de pantalla. */
export function Corte({ img, sizes = '50vw', prioridad = false, abre = true }: { img: Imagen; sizes?: string; prioridad?: boolean; abre?: boolean }) {
  return (
    <div className={`corte ${abre ? 'abre' : ''}`}>
      <Foto className="pieza pieza-a" img={{ ...img, alt: '' }} sizes={sizes} prioridad={prioridad} />
      <Foto className="pieza pieza-b" img={img} sizes={sizes} prioridad={prioridad} />
    </div>
  );
}

export const Flecha = ({ size = 20 }: { size?: number }) => <ArrowDownRight size={size} strokeWidth={2.6} aria-hidden />;

type Tono = 'principal' | 'tinta' | 'blanco' | 'linea';
export function Boton({ href, tono = 'principal', children }: { href: string; tono?: Tono; children: ReactNode }) {
  const c = `btn ${tono === 'principal' ? '' : `btn-${tono}`}`;
  return href.startsWith('http')
    ? <a className={c} href={href} target="_blank" rel="noopener">{children}</a>
    : <Link className={c} href={href}>{children}</Link>;
}

export function Enlace({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith('http')
    ? <a className="link" href={href} target="_blank" rel="noopener">{children}<Flecha size={18} /></a>
    : <Link className="link" href={href}>{children}<Flecha size={18} /></Link>;
}

export function Cabecera({ titulo, bajada, fondo = 'tinta', larga = false, dibujo, children }: { titulo: ReactNode; bajada?: ReactNode; fondo?: 'tinta' | 'pared'; larga?: boolean; dibujo?: NombreDibujo; children?: ReactNode }) {
  return (
    <header className={`cab ${fondo} ${larga ? 'cab-larga' : ''} ${dibujo ? 'cab-con-dibujo' : ''}`}>
      <div className={`caja ${children ? 'cab-con-foto' : ''}`}>
        <div>
          <h1 className="t-poster">{titulo}</h1>
          {bajada && <p className="cab-bajada t-lead">{bajada}</p>}
        </div>
        {children}
        {dibujo && <Dibujo nombre={dibujo} />}
      </div>
    </header>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
