'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Monitor, Smartphone } from 'lucide-react';
import { canalPanel } from './datos';

/** A cuál de los dos lugares pertenece una página. */
export const lugar = (pagina: string) => (pagina.startsWith('/links') ? 'Página de links' : 'Sitio web');

export const LinkVista = ({ pagina, className, children }: { pagina: string; className?: string; children: React.ReactNode }) =>
  <Link className={className} href={`/admin/vista?p=${encodeURIComponent(pagina)}`} prefetch={false}>{children}</Link>;

/** La web al costado del panel, en tamaño celular o compu, achicada para que entre. */
export function Marco({ pagina }: { pagina: string }) {
  const [celu, setCelu] = useState(true);
  const [caja, setCaja] = useState({ w: 0, h: 0 });
  const [inicial] = useState(pagina);
  const [viendo, setViendo] = useState(pagina);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setCaja({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  // Adentro de la vista previa se puede navegar: el cartel dice siempre qué se está viendo.
  useEffect(() => {
    const oir = (e: MessageEvent) => { if (e.origin === location.origin && typeof e.data?.viendo === 'string') setViendo(e.data.viendo); };
    addEventListener('message', oir);
    return () => removeEventListener('message', oir);
  }, []);
  useEffect(() => { setViendo(pagina); const c = canalPanel(); c?.postMessage({ ir: pagina }); c?.close(); }, [pagina]);
  const ancho = celu ? 390 : 1280;
  const e = Math.min(1, caja.w / ancho);
  return (
    <aside className="pn-marco" aria-label="Vista previa">
      <header>
        <p>Estás viendo: <strong>{lugar(viendo)}</strong></p>
        <div role="group" aria-label="Tamaño de la vista previa">
          <button aria-pressed={celu} onClick={() => setCelu(true)}><Smartphone size={18} aria-hidden />Celular</button>
          <button aria-pressed={!celu} onClick={() => setCelu(false)}><Monitor size={18} aria-hidden />Compu</button>
        </div>
        <LinkVista pagina={pagina}>Abrir en grande<ExternalLink size={16} aria-hidden /></LinkVista>
      </header>
      <div ref={ref} className="pn-pantalla">
        {process.env.NEXT_PUBLIC_COPIA
          ? <p>En esta copia, la vista previa se abre aparte.<LinkVista pagina={pagina} className="btn">Ver cómo queda</LinkVista></p>
          : caja.w > 0 && <iframe title="Así queda la web" src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/admin/vista${process.env.NEXT_PUBLIC_BASE ? '/' : ''}?p=${encodeURIComponent(inicial)}`} style={{ width: ancho, height: caja.h / e, transform: `scale(${e})`, marginLeft: Math.max(0, (caja.w - ancho * e) / 2) }} />}
      </div>
    </aside>
  );
}
